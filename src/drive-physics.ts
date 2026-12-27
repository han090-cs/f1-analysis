// Cornering core for Drive mode (arcade, but principled).
//
// Why this exists (Ko Han, 2026-12-26: "cornering bad"): the old model
// snapped the steering to full lock in ~0.15 s from a binary touch
// button, applied the yaw instantly with no inertia, then killed the
// lateral velocity at up to ~16/s. The nose darted, the velocity
// followed late, and releasing the button left a lateral slide that
// snapped back — snake, not cornering. Braking and steering also had
// no combined-grip interaction: full brake + full lock turned as well
// as either alone, and full throttle never unsettled the rear.
//
// This module is the single cornering path used by DriveMode and by
// scripts/drive-physics.test.ts (bun), so the automated corner/lap
// tests exercise the exact code the game runs. Longitudinal forces
// (engine, brakes, drag, DRS, flags, pit limiter) stay in DriveMode;
// it passes the previous step's pedal state in, which at 120 Hz is
// indistinguishable from same-step values.
//
// Model, in order:
//  1. Steering input shaping: analog (wheel/gamepad/tilt) gets a small
//     deadzone + expo curve for centre precision; digital buttons get
//     a rate-limited ramp (~0.27 s to full lock, gentler centring) so
//     a tap is a nudge and a hold is a corner. Speed-sensitive lock
//     trims full lock by ~20% at 300 km/h on top of the grip yaw cap.
//  2. Grip budget: yaw is capped by lateral g (gripG, which already
//     includes mechanical + downforce grip from DriveMode). Front and
//     rear axles have separate capacities; braking consumes front
//     grip (friction circle, scaled by brake balance), throttle
//     consumes rear grip. Light trail-braking loads the front and
//     helps turn-in; heavy braking saturates it into understeer.
//  3. Yaw inertia: yaw rate approaches the demand with a time
//     constant instead of teleporting, so turn-in and counter-steer
//     are progressive and catchable.
//  4. Lateral velocity is aligned to the heading at a rate capped by
//     the lateral-accel budget (not an unbounded exponential kill),
//     with part of the scrubbed energy returned to forward speed.
//     Saturation (understeer) scrubs speed and heats tyres upstream.

export interface CorneringState {
  heading: number;
  vx: number;
  vy: number;
  /** Smoothed steering, -1..1 (may exceed slightly at high sensitivity). */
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
  /** User steering sensitivity 0.6..1.6. */
  sensitivity: number;
  /** Throttle pedal 0..1 (previous physics step). */
  throttle: number;
  /** Brake pressure 0..1 (previous physics step). */
  brake: number;
}

export interface CorneringEnv {
  /** Total lateral grip in g (mechanical + aero), from DriveMode. */
  gripG: number;
  /** Front brake balance %, 50..66. */
  brakeBalance: number;
  rain: boolean;
  /** Tyre wear 0..100. */
  tyreWear: number;
  offTrack: boolean;
  /** Front lock-up active (steering answer mostly dies). */
  lockup: boolean;
  /** Setup wing grip factor ~0.9..1.18. */
  wingGrip: number;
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
  yawCap: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Speed-sensitive steering lock: full demand at low speed, ~0.8 of
 *  it at 300 km/h. The grip yaw cap does most of the speed work;
 *  this only calms the last part of travel where a phone button tap
 *  used to dart the nose. */
export function speedLockFactor(speedKmh: number): number {
  return 1 / (1 + Math.max(0, speedKmh - 80) * 0.0011);
}

/** Shape raw steering demand before the ramp: deadzone + expo for
 *  analog sources, identity for digital (the ramp shapes those).
 *  Expo 1.12 wheel / 1.18 gamepad+tilt (2026-12-27, Ko Han:
 *  cornering still bad): the old 1.3 left the first half of wheel
 *  travel nearly dead, so turn-in felt late then sudden. */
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

export function stepCornering(
  car: CorneringState,
  input: CorneringInput,
  env: CorneringEnv,
  dt: number,
): CorneringResult {
  const fx = Math.cos(car.heading);
  const fy = Math.sin(car.heading);
  const fwdSpeed = car.vx * fx + car.vy * fy;
  const vAbs = Math.abs(fwdSpeed);
  const speedKmh = vAbs * 3.6;

  // --- 1. Steering demand + ramp -----------------------------------
  const shaped = shapeSteerInput(input.steer, input.analog, input.steerSource);
  const steerTarget = clamp(
    shaped * input.sensitivity * speedLockFactor(speedKmh),
    -1.15,
    1.15,
  );
  const centring =
    Math.abs(steerTarget) < Math.abs(car.steer) ||
    Math.sign(steerTarget) !== Math.sign(car.steer);
  // Exponential approach capped by a slew rate (2026-12-27 retune,
  // Ko Han: cornering still bad — turn-in t90 was ~560 ms): buttons
  // slew 3.0 -> 3.8/s so a hold reaches lock in ~0.27 s and the car
  // answers while the corner is still there; centring 4.2 -> 3.6/s
  // so releasing mid-corner unwinds progressively instead of
  // snapping straight (snake). A 120 ms tap is still a nudge.
  // Digital approach rate 7.5 -> 9.5 too: the slew shapes the
  // first half of travel, the rate shapes arrival at lock, and
  // 7.5 left the last third crawling (turn-in t90 517 -> 483 ms
  // at 120 km/h in the simulated corner test).
  const rate = centring ? 11 : input.analog ? 14 : 9.5;
  const slew = (centring ? 3.6 : input.analog ? 6.5 : 3.8) * dt;
  const delta = clamp(
    (steerTarget - car.steer) * (1 - Math.exp(-dt * rate)),
    -slew,
    slew,
  );
  car.steer += delta;

  // --- 2. Axle grip budgets (friction circle) ----------------------
  const wearFactor = 1 - env.tyreWear * 0.0015;
  const surfaceFactor = (env.rain ? 0.9 : 1) * (env.offTrack ? 0.72 : 1);
  // frontCap 0.94 -> 0.98 (2026-12-27): full lock sat permanently
  // ~0.07 into understeer, so mid-corner the car pushed wide even
  // at the right speed; the front budget now just contains a
  // committed hold, and only excess lock/brake saturates it.
  const frontCap = 0.98 * Math.min(1.1, env.wingGrip) * wearFactor * surfaceFactor;
  const rearCap = 0.96 * wearFactor * surfaceFactor;
  // Longitudinal usage per axle. Front-biased balance spends more of
  // the front budget under braking; throttle spends the rear budget,
  // most at low speed where traction is the limit.
  // Brake force is roughly constant while lateral grip grows with
  // downforce, so the same pedal spends far more of the friction
  // circle at 100 km/h than at 300 km/h — hence the 1/gripG scale.
  const brakeScale = clamp(1.9 / Math.max(0.6, env.gripG), 0.42, 1.5);
  const frontBrakeUse = Math.min(1.05,
    input.brake * (0.85 + (env.brakeBalance - 50) * 0.02) * brakeScale);
  const rearBrakeUse = Math.min(1.05,
    input.brake * (1.12 - (env.brakeBalance - 50) * 0.02) * brakeScale * 0.8);
  const rearThrottleUse = input.throttle * clamp(1.15 - vAbs / 55, 0.25, 1);
  const rearLongUse = Math.max(rearThrottleUse, rearBrakeUse * 0.65);
  // Trail-braking: light-to-medium brake loads the front tyres and
  // helps rotation; past ~55% pressure the friction circle wins and
  // the car pushes. Front-biased balance strengthens both effects.
  const trail =
    input.brake > 0.15 && input.brake < 0.55 && vAbs > 12
      ? Math.sin((Math.PI * (input.brake - 0.15)) / 0.4) *
        0.07 *
        (0.7 + (env.brakeBalance - 50) * 0.03)
      : 0;
  const frontAvail =
    frontCap * Math.sqrt(Math.max(0.12, 1 - Math.pow(frontBrakeUse * 0.92, 2))) + trail;
  const rearAvail =
    rearCap * Math.sqrt(Math.max(0.15, 1 - Math.pow(rearLongUse * 0.85, 2)));

  const demand = Math.abs(car.steer);
  const understeer = Math.max(0, demand - frontAvail);
  // Rear demand grows with throttle and existing slip; counter-steer
  // (steer against slip) unloads it, which is how a slide is caught.
  const counterSteering =
    Math.sign(car.steer) !== 0 &&
    Math.sign(car.slip) !== 0 &&
    Math.sign(car.steer) !== Math.sign(car.slip);
  const rearDemand =
    demand * (0.55 + rearThrottleUse * 0.62) +
    Math.abs(car.slip) * (counterSteering ? 0.5 : 1.15);
  const oversteer = Math.max(0, rearDemand - rearAvail);

  // --- 3. Yaw demand + inertia -------------------------------------
  const yawCap =
    Math.min(1.5, (env.gripG * 9.81) / Math.max(7, vAbs)) *
    Math.min(1.08, env.wingGrip);
  let desiredYaw = 0;
  if (vAbs > 0.5) {
    const yawAnswer = clamp(1 - understeer * 1.9, 0.34, 1) * (env.lockup ? 0.4 : 1);
    desiredYaw =
      car.steer *
      yawCap *
      yawAnswer *
      Math.sign(fwdSpeed) *
      Math.min(1, vAbs / 5);
    // Rear stepping out adds yaw in the slip direction; the driver's
    // counter-steer demand above is what cancels it.
    if (oversteer > 0.03 && vAbs > 8 && !counterSteering) {
      desiredYaw +=
        Math.sign(car.slip || car.steer) *
        Math.min(0.32, oversteer * 0.5) *
        yawCap *
        Math.sign(fwdSpeed);
    }
  }
  // Yaw inertia tau cap 0.19 -> 0.14 s (2026-12-27): at low/mid
  // grip the nose took ~0.5 s to reach the demanded yaw, reading
  // as understeer on turn-in; 0.14 keeps it progressive, not darting.
  const tau = env.offTrack ? 0.22 : clamp(0.14 - env.gripG * 0.018, 0.08, 0.14);
  car.yawRate += (desiredYaw - car.yawRate) * (1 - Math.exp(-dt / tau));
  car.heading += car.yawRate * dt;

  // --- 4. Lateral velocity alignment, capped by grip ---------------
  const nfx = Math.cos(car.heading);
  const nfy = Math.sin(car.heading);
  let fwd = car.vx * nfx + car.vy * nfy;
  let lat = -car.vx * nfy + car.vy * nfx;
  const latRate = clamp(2.4 + env.gripG * 1.75, 3, 9.5) *
    (env.offTrack ? 0.55 : 1) * (env.rain ? 0.85 : 1);
  const maxLatAccel = env.gripG * 9.81 * (0.55 + 0.45 * Math.min(1, rearAvail));
  const latBefore = lat;
  const dLat =
    Math.sign(lat) *
    Math.min(Math.abs(lat) * (1 - Math.exp(-latRate * dt)), maxLatAccel * dt);
  lat -= dLat;
  if (Math.abs(fwd) > 3) {
    // Part of the scrubbed lateral energy returns as forward speed
    // (velocity rotates toward the heading instead of vanishing).
    const returned =
      ((latBefore * latBefore - lat * lat) / (2 * Math.abs(fwd))) * 0.5;
    fwd += Math.sign(fwd) * Math.min(1.2, Math.max(0, returned));
  }
  // Saturation scrub: pushing the front wide costs speed, as does
  // holding big lock at speed. This is the feedback that teaches
  // braking earlier instead of winding on more lock.
  if (Math.abs(fwd) > 1) {
    const scrub =
      understeer * 6.5 +
      Math.pow(Math.max(0, demand - 0.72), 2) * Math.min(1, vAbs / 40) * 3.2;
    fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), scrub * dt);
  }
  car.vx = nfx * fwd - nfy * lat;
  car.vy = nfy * fwd + nfx * lat;
  car.slip = Math.atan2(lat, Math.max(4, Math.abs(fwd)));

  const gripState: CorneringResult["gripState"] =
    (oversteer > 0.06 && input.throttle > 0.25) || Math.abs(car.slip) > 0.24
      ? "over"
      : understeer > 0.05 || env.lockup
        ? "under"
        : "grip";
  return {
    gripState,
    understeer,
    oversteer,
    latG: Math.abs(car.yawRate * fwdSpeed) / 9.81,
    steerTarget,
    yawCap,
  };
}
