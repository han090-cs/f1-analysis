// Cornering core for Drive mode: Pacejka-lite bicycle model.
//
// Rebuilt 2026-12-27 (Ko Han: "ကွေ့တဲ့အချိန် တော်တော်မကောင်းဖူး",
// then "လိုင်းပေါ်က အချက်အလက်တွေ ကြည့်ပြီး ပြင်" — research first,
// then implement). The previous model was a normalized yaw-rate
// demand with three cascaded lags (steer ramp -> yaw tau -> lateral
// velocity kill). Measured against open-source arcade racers
// (fixed-step bicycle model, slip-angle tire force
// Fy = mu*Fz*sin(C*atan(B*alpha)), friction circle shared between
// longitudinal and lateral force), it had structural faults no
// parameter tweak could fix:
//  - counter-steer sign inverted (slip is opposite steer in a
//    normal corner, so "counter-steering" was true all corner and
//    false while actually catching a slide);
//  - permanent crab angle: steady slip -25deg @40 km/h, -15deg
//    @60, -9.4deg @120 (real tire peak ~5-7deg), so the nose
//    pointed far inside the velocity in every slow corner;
//  - throttle oversteer and trail-braking changed only a label,
//    never the yaw (measured identical yaw at throttle 0/0.5/1);
//  - low-speed tank steering (R = 3.6 m @20 km/h, the wheelbase
//    itself) and full-lock latG exceeding the grip budget.
//
// This module is the single cornering path used by DriveMode and by
// scripts/drive-physics.test.ts (bun), so the automated corner/lap
// tests exercise the exact code the game runs. Longitudinal forces
// (engine, brakes, drag, DRS, flags, pit limiter) stay in DriveMode;
// it passes the previous step's pedal state and longitudinal accel
// in, which at 120 Hz is indistinguishable from same-step values.
//
// Model:
//  1. Steering input shaping: analog (wheel/gamepad/tilt) gets a
//     small deadzone + expo; digital buttons get a single slew
//     (5.2/s to lock, 6.5/s centring/counter-steer) so a tap is a
//     nudge, a hold is a corner, and a reversal is catchable.
//  2. Road-wheel angle delta = steer * deltaMax(v): full lock is a
//     real angle that shrinks with speed, so low speed is bounded
//     by geometry (R >= ~7 m) and high speed by tire saturation.
//  3. Axle slip angles alpha_f / alpha_r from body velocities and
//     yaw rate; Pacejka-lite tire force per axle, peak at ~7.5deg,
//     falling past it — excess lock genuinely stops turning.
//  4. Load transfer from longitudinal accel: braking loads the
//     front (trail-brake rotation is real), throttle loads the
//     rear. Friction circle per axle on real forces: braking and
//     drive force eat the same budget as cornering force.
//  5. Semi-implicit integration of lateral velocity + yaw rate
//     (substepped at low speed). No yaw tau, no lateral kill:
//     velocity direction follows from tire forces, so crab angle
//     is the small physical one and counter-steer works by
//     construction.

export interface CorneringState {
  heading: number;
  vx: number;
  vy: number;
  /** Smoothed steering demand, -1..1. */
  steer: number;
  /** Yaw rate, rad/s, signed like heading change. */
  yawRate: number;
  /** Slip angle of velocity vs heading, rad. */
  slip: number;
}

export interface CorneringInput {
  /** Raw steering demand -1..1 (buttons, wheel, gamepad, tilt, keys). */
  steer: number;
  /** True for proportional sources (wheel/gamepad/tilt). */
  analog: boolean;
  /** Analog source tag: the on-screen wheel gets a gentler expo
   *  (1.12) than gamepad/tilt (1.18) — thumb travel is short, so
   *  the wheel must answer earlier in its travel. */
  steerSource?: "wheel" | "analog";
  /** User steering sensitivity 0.6..1.6 (scales road-wheel lock). */
  sensitivity: number;
  /** Throttle pedal 0..1 (previous physics step). */
  throttle: number;
  /** Brake pressure 0..1 (previous physics step). */
  brake: number;
}

export interface CorneringEnv {
  /** Total lateral grip in g (mechanical + aero), from DriveMode.
   *  This is the tire mu: peak lateral force = gripG * weight. */
  gripG: number;
  /** Front brake balance %, 50..66. */
  brakeBalance: number;
  rain: boolean;
  /** Tyre wear 0..100 (already inside gripG; kept for interface). */
  tyreWear: number;
  offTrack: boolean;
  /** Front lock-up active (front tire force mostly dies). */
  lockup: boolean;
  /** Setup wing grip factor ~0.9..1.18 (already inside gripG via
   *  aero; small direct front-bite effect only). */
  wingGrip: number;
  /** Longitudinal acceleration last step, m/s^2 (+ accel, - brake).
   *  Drives load transfer + friction-circle usage. Optional:
   *  estimated from pedals when absent (tests). */
  longAccel?: number;
}

export interface CorneringResult {
  gripState: "grip" | "under" | "over";
  /** 0 = front axle inside its budget; >0 = saturated (understeer). */
  understeer: number;
  /** 0 = rear axle inside its budget; >0 = stepping out. */
  oversteer: number;
  /** Lateral acceleration actually being used, g. */
  latG: number;
  steerTarget: number;
  /** Road-wheel angle, rad (visual steering + tests). */
  steerAngle: number;
  yawCap: number;
  /** Axle force usage vs available capacity, 0..~1. */
  frontSat: number;
  rearSat: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Bicycle geometry / mass (2026 F1-ish, arcade-tuned Iz).
const WHEELBASE = 3.6;
const A_FRONT = 1.98; // CG to front axle (45% static front load = B/L)
const B_REAR = WHEELBASE - A_FRONT;
const MASS = 798;
const IZ = 1900;
const CG_H = 0.2;
const G = 9.81;

/** Full-lock road-wheel angle at speed v (m/s), rad.
 *  26deg at standstill (R ~7 m), 10.5deg @60 km/h, 5.2deg @120,
 *  2.7deg @200, 1.6deg @300 — matches the radii the old model
 *  produced, but now geometry and tire saturation set them. */
export function maxSteerAngle(speedMs: number): number {
  return 0.46 / (1 + Math.pow(Math.abs(speedMs) / 13, 1.35));
}

/** Back-compat export for older tests/callers: lock trim factor. */
export function speedLockFactor(speedKmh: number): number {
  return maxSteerAngle(speedKmh / 3.6) / 0.46;
}

/** Shape raw steering demand before the slew: deadzone + expo for
 *  analog sources, identity for digital (the slew shapes those). */
export function shapeSteerInput(
  raw: number,
  analog: boolean,
  source: "wheel" | "analog" = "analog",
): number {
  const x = clamp(raw, -1, 1);
  if (!analog) return x;
  const dz = 0.035;
  const a = Math.abs(x);
  if (a <= dz) return 0;
  const scaled = (a - dz) / (1 - dz);
  return Math.sign(x) * Math.pow(scaled, source === "wheel" ? 1.12 : 1.18);
}

/** Pacejka-lite: Fy = mu*Fz*sin(C*atan(B*alpha)), peak ~7.5deg,
 *  gently falling past it so excess lock/slide loses force. */
function tireForce(alpha: number, muFz: number, rear = false): number {
  // Rear curve falls off gentler past peak (C 1.2 vs 1.35): a
  // sliding rear keeps some force so the slide is catchable
  // instead of snapping into a spin.
  return muFz * Math.sin((rear ? 1.2 : 1.35) * Math.atan(16 * alpha));
}

export function stepCornering(
  car: CorneringState,
  input: CorneringInput,
  env: CorneringEnv,
  dt: number,
): CorneringResult {
  const fx0 = Math.cos(car.heading);
  const fy0 = Math.sin(car.heading);
  let u = car.vx * fx0 + car.vy * fy0; // forward speed, body frame
  let w = -car.vx * fy0 + car.vy * fx0; // lateral speed, body frame
  const vAbs = Math.abs(u);

  // --- 1. Steering demand + single slew ----------------------------
  const shaped = shapeSteerInput(input.steer, input.analog, input.steerSource);
  const steerTarget = clamp(shaped, -1, 1);
  const centring =
    Math.abs(steerTarget) < Math.abs(car.steer) ||
    Math.sign(steerTarget) !== Math.sign(car.steer);
  // One slew, no exponential cap in series (the old double filter
  // was half the late-then-sudden feel): buttons reach lock in
  // ~0.19 s, centre/counter in ~0.15 s, analog tracks the thumb.
  const slewRate = centring ? 6.5 : input.analog ? 10 : 4.4;
  car.steer += clamp(steerTarget - car.steer, -slewRate * dt, slewRate * dt);
  const sensitivity = clamp(input.sensitivity, 0.6, 1.6);
  const delta = clamp(
    car.steer * sensitivity * maxSteerAngle(vAbs),
    -0.5,
    0.5,
  );

  // --- 2. Loads, friction circle -----------------------------------
  const mu = Math.max(0.25, env.gripG);
  // Longitudinal accel: DriveMode passes the real previous-step
  // value; tests estimate from pedals (brake ~2.2g max, drive
  // ~1.4g max at full pedal, both scaled by available grip).
  const longAccel = env.longAccel ??
    (input.throttle * Math.min(1.4, mu) * G -
      input.brake * Math.min(2.2, mu * 1.35) * G);
  const transfer = clamp((MASS * longAccel * CG_H) / WHEELBASE, -0.18 * MASS * G, 0.18 * MASS * G);
  const fzFront = Math.max(0.12 * MASS * G, 0.45 * MASS * G - transfer);
  const fzRear = Math.max(0.12 * MASS * G, 0.55 * MASS * G + transfer);
  // Longitudinal force per axle for the friction circle. Braking
  // splits by balance; drive force is rear only. Longitudinal mu
  // is ~1.35x lateral (arcade combined-slip allowance, matching
  // the brake cap in DriveMode), so straight-line braking stays
  // strong while braking-while-turning still saturates.
  const balance = clamp(env.brakeBalance, 50, 66) / 100;
  const brakeForce = Math.max(0, -longAccel) * MASS * (input.brake > 0.02 ? 1 : 0.35);
  const driveForce = Math.max(0, longAccel) * MASS;
  const fxFront = -brakeForce * balance;
  const fxRear = driveForce - brakeForce * (1 - balance);
  const longMuFront = mu * 1.0;
  const longMuRear = mu * 1.25;
  const capFront = Math.sqrt(Math.max(0.25, 1 - Math.pow(clamp(Math.abs(fxFront) / (longMuFront * fzFront), 0, 1), 2)));
  const capRear = Math.sqrt(Math.max(0.25, 1 - Math.pow(clamp(Math.abs(fxRear) / (longMuRear * fzRear), 0, 1), 2)));
  // Wing setup: small front-bite bias (aero load itself is already
  // inside gripG; counting it again at full strength was one of
  // the old model's triple-counts).
  const frontBite = clamp(0.95 + (env.wingGrip - 1) * 0.35, 0.9, 1.02);
  const muFzFront = mu * fzFront * capFront * frontBite * (env.lockup ? 0.22 : 1);
  // Rear stability bias: production/F1 setups run an understeer
  // gradient so trail-braking rotates the car without spinning it
  // (a button is always full lock; the model must forgive that).
  const muFzRear = mu * fzRear * capRear * 1.18;

  // --- 3. Bicycle integration (substepped at low speed) ------------
  const substeps = vAbs < 10 ? 4 : vAbs < 20 ? 2 : 1;
  const h = dt / substeps;
  let alphaF = 0;
  let alphaR = 0;
  let fyFront = 0;
  let fyRear = 0;
  for (let i = 0; i < substeps; i++) {
    const uEff = (u < 0 ? -1 : 1) * Math.max(Math.abs(u), 4);
    alphaF = clamp(delta - Math.atan2(w + A_FRONT * car.yawRate, uEff), -0.35, 0.35);
    alphaR = clamp(-Math.atan2(w - B_REAR * car.yawRate, uEff), -0.35, 0.35);
    fyFront = tireForce(alphaF, muFzFront);
    fyRear = tireForce(alphaR, muFzRear, true);
    const wDot = -u * car.yawRate + (fyFront + fyRear) / MASS;
    const rDot = (A_FRONT * fyFront - B_REAR * fyRear) / IZ - car.yawRate * Math.min(2.6, 1.5 + 7 * Math.max(0, Math.abs(car.slip) - 0.07)) * Math.min(1, vAbs / 15);
    w += wDot * h;
    car.yawRate += rDot * h;
    // Tire scrub: cornering force at a slip angle costs forward
    // speed (power = Fy * alpha * u). This is the feedback that
    // teaches braking earlier instead of winding on more lock.
    if (Math.abs(u) > 2) {
      const scrub = (Math.abs(fyFront * alphaF) + Math.abs(fyRear * alphaR)) / MASS;
      u -= Math.sign(u) * Math.min(Math.abs(u) * 0.5, scrub * h);
    }
  }
  car.heading += car.yawRate * dt;

  // Back to world frame with the new heading.
  const nfx = Math.cos(car.heading);
  const nfy = Math.sin(car.heading);
  car.vx = nfx * u - nfy * w;
  car.vy = nfy * u + nfx * w;
  car.slip = Math.atan2(w, Math.max(4, Math.abs(u)));

  // --- 4. Saturation labels from real axle usage -------------------
  const frontSat = Math.abs(fyFront) / Math.max(1, muFzFront);
  const rearSat = Math.abs(fyRear) / Math.max(1, muFzRear);
  // Saturation only counts as under/oversteer when the slip angle
  // is also past the useful range — full lock at the grip limit
  // with alpha at peak is just cornering hard, not pushing wide.
  const understeer = Math.max(0, frontSat - 0.88) *
    clamp((Math.abs(alphaF) - 0.08) / 0.06, 0, 1);
  const oversteer = Math.max(0, rearSat - 0.8) *
    clamp((Math.abs(alphaR) - 0.08) / 0.06, 0, 1) +
    Math.max(0, Math.abs(car.slip) - 0.12);
  const gripState: CorneringResult["gripState"] =
    (rearSat > 0.93 && Math.abs(alphaR) > 0.12) || Math.abs(car.slip) > 0.22
      ? "over"
      : frontSat > 0.9 && Math.abs(alphaF) > 0.11 && frontSat >= rearSat - 0.05
        ? "under"
        : env.lockup && vAbs > 8
          ? "under"
          : "grip";
  return {
    gripState,
    understeer,
    oversteer,
    latG: Math.abs(car.yawRate * u) / G,
    steerTarget,
    steerAngle: delta,
    yawCap: Math.min(1.5, (mu * G) / Math.max(7, vAbs)),
    frontSat,
    rearSat,
  };
}
