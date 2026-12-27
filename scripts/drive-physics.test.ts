// Automated cornering + lap tests for src/drive-physics.ts.
// Run: bun scripts/drive-physics.test.ts   (exit 1 on any failure)
// These drive the exact stepCornering() the game uses, with a simple
// longitudinal model (engine/brake/drag) standing in for DriveMode's.
import {
  maxSteerAngle,
  shapeSteerInput,
  speedLockFactor,
  stepCornering,
  type CorneringEnv,
  type CorneringState,
} from "../src/drive-physics";

let failures = 0;
function check(name: string, ok: boolean, detail: string) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`);
  if (!ok) failures += 1;
}
const DT = 1 / 120;
const env = (patch: Partial<CorneringEnv> = {}): CorneringEnv => ({
  gripG: 1.2, brakeBalance: 56, rain: false, tyreWear: 0,
  offTrack: false, lockup: false, wingGrip: 1.04, ...patch,
});
/** Game-like grip: mechanical base + downforce growing with speed^2. */
const gripAt = (v: number, rain = false) =>
  (1.12 + Math.min(3.1, 3.2 * Math.pow(v / 75, 2))) * (rain ? 0.55 : 1);
const fresh = (v: number): CorneringState => ({
  heading: 0, vx: v, vy: 0, steer: 0, yawRate: 0, slip: 0,
});
const speedOf = (c: CorneringState) => Math.hypot(c.vx, c.vy);

/** Hold a steering demand at constant speed (longitudinal pinned). */
function holdSteer(v: number, steer: number, seconds: number, e = env({ gripG: gripAt(v) }),
  input: { analog?: boolean; throttle?: number; brake?: number } = {}) {
  const car = fresh(v);
  let maxLatG = 0, maxSlip = 0, last = stepCornering(car,
    { steer, analog: input.analog ?? false, sensitivity: 1.05, throttle: input.throttle ?? 0, brake: input.brake ?? 0 }, e, DT);
  for (let t = DT; t < seconds; t += DT) {
    // Pin speed so the corner is measured, not the drag.
    const s = speedOf(car) || 1;
    car.vx *= v / s; car.vy *= v / s;
    last = stepCornering(car,
      { steer, analog: input.analog ?? false, sensitivity: 1.05, throttle: input.throttle ?? 0, brake: input.brake ?? 0 },
      { ...e, gripG: e.gripG }, DT);
    maxLatG = Math.max(maxLatG, last.latG);
    maxSlip = Math.max(maxSlip, Math.abs(car.slip));
  }
  return { car, last, maxLatG, maxSlip, radius: v / Math.max(0.01, Math.abs(car.yawRate)) };
}

// --- Input shaping ---------------------------------------------------
check("analog deadzone", shapeSteerInput(0.02, true) === 0, "2% wheel = 0");
check("analog expo centre", shapeSteerInput(0.3, true) > 0.19 && shapeSteerInput(0.3, true) < 0.24,
  `30% analog -> ${shapeSteerInput(0.3, true).toFixed(3)} (expo 1.18)`);
check("wheel expo answers earlier than analog",
  shapeSteerInput(0.3, true, "wheel") > shapeSteerInput(0.3, true)
  && shapeSteerInput(0.6, true, "wheel") > 0.52,
  `30% wheel -> ${shapeSteerInput(0.3, true, "wheel").toFixed(3)}, 60% wheel -> ${shapeSteerInput(0.6, true, "wheel").toFixed(3)} (expo 1.12)`);
check("analog full", Math.abs(shapeSteerInput(1, true) - 1) < 1e-9, "full wheel = 1");
check("road-wheel lock shrinks with speed", speedLockFactor(300) < 0.15 && speedLockFactor(60) > 0.35
  && maxSteerAngle(300 / 3.6) * 180 / Math.PI < 2.6,
  `300km/h lock ${(maxSteerAngle(300 / 3.6) * 180 / Math.PI).toFixed(1)}deg, 60km/h ${(maxSteerAngle(60 / 3.6) * 180 / Math.PI).toFixed(1)}deg`);

// --- Button tap vs hold (the old darting-nose complaint) -------------
{
  const car = fresh(55); // ~200 km/h
  for (let t = 0; t < 0.12; t += DT)
    stepCornering(car, { steer: 1, analog: false, sensitivity: 1.05, throttle: 0.6, brake: 0 },
      env({ gripG: gripAt(55) }), DT);
  const tapDeg = Math.abs(car.heading) * 180 / Math.PI;
  check("120ms tap at 200km/h is a nudge", tapDeg < 2.2 && car.steer > 0.35 && car.steer < 0.6, `heading change ${tapDeg.toFixed(2)}deg, steer ${car.steer.toFixed(2)}`);
  const held = holdSteer(55, 1, 1.2);
  check("held button reaches near-full lock", held.car.steer > 0.8, `steer ${held.car.steer.toFixed(2)} after 1.2s`);
}
// Turn-in response + release stability (2026-12-27 retune: button
// slew 3.8, centring 3.6, yaw tau cap 0.14, frontCap 0.98).
{
  const turnIn = (kmh: number, analog: boolean, steer: number) => {
    const v = kmh / 3.6; const car = fresh(v); const ys: number[] = [];
    for (let t = 0; t < 2.5; t += DT) {
      const s = speedOf(car) || 1; car.vx *= v / s; car.vy *= v / s;
      stepCornering(car, { steer, analog, steerSource: analog ? "wheel" : undefined, sensitivity: 1.05, throttle: 0.4, brake: 0 },
        env({ gripG: gripAt(v) }), DT);
      ys.push(car.yawRate);
    }
    const settled = ys[ys.length - 1] ?? 0;
    return { t50: ys.findIndex((y) => y >= settled * 0.5) * DT, t90: ys.findIndex((y) => y >= settled * 0.9) * DT, settled };
  };
  const btn120 = turnIn(120, false, 1), btn200 = turnIn(200, false, 1), whl120 = turnIn(120, true, 0.8);
  check("button turn-in 120km/h responsive", btn120.t90 < 0.52 && btn120.t50 < 0.26,
    `t50 ${(btn120.t50 * 1000).toFixed(0)}ms t90 ${(btn120.t90 * 1000).toFixed(0)}ms (was 283/558ms)`);
  check("button turn-in 200km/h responsive", btn200.t90 < 0.46,
    `t50 ${(btn200.t50 * 1000).toFixed(0)}ms t90 ${(btn200.t90 * 1000).toFixed(0)}ms (was 275/575ms)`);
  check("wheel turn-in 120km/h responsive", whl120.t90 < 0.4,
    `t50 ${(whl120.t50 * 1000).toFixed(0)}ms t90 ${(whl120.t90 * 1000).toFixed(0)}ms (was 192/467ms)`);
  // Hold full lock mid-corner, then release: yaw must decay without
  // sign reversal (no snake) and slip must settle near zero.
  const v = 33; const car = fresh(v);
  for (let t = 0; t < 1.2; t += DT) {
    const s = speedOf(car) || 1; car.vx *= v / s; car.vy *= v / s;
    stepCornering(car, { steer: 1, analog: false, sensitivity: 1.05, throttle: 0.4, brake: 0 },
      env({ gripG: gripAt(v) }), DT);
  }
  let prev = car.yawRate, reversals = 0;
  for (let t = 0; t < 1.5; t += DT) {
    const s = speedOf(car) || 1; car.vx *= v / s; car.vy *= v / s;
    stepCornering(car, { steer: 0, analog: false, sensitivity: 1.05, throttle: 0.4, brake: 0 },
      env({ gripG: gripAt(v) }), DT);
    if (Math.sign(car.yawRate) !== Math.sign(prev) && Math.abs(prev) > 0.01) reversals += 1;
    prev = car.yawRate;
  }
  check("release mid-corner does not snake", reversals === 0 && Math.abs(car.slip) < 0.02,
    `yaw reversals ${reversals}, final slip ${(Math.abs(car.slip) * 180 / Math.PI).toFixed(1)}deg`);
  const mid = holdSteer(33, 1, 2.5);
  check("mid-corner full lock not permanently understeering", mid.last.understeer < 0.08,
    `understeer ${mid.last.understeer.toFixed(2)} radius ${mid.radius.toFixed(0)}m`);
}

// --- Steady corners across the speed range ---------------------------
for (const [kmh, rMin, rMax] of [[60, 14, 45], [120, 35, 110], [200, 80, 260], [300, 150, 420]] as const) {
  const v = kmh / 3.6;
  const r = holdSteer(v, 1, 2.5);
  check(`full-lock corner ${kmh}km/h radius`, r.radius > rMin && r.radius < rMax,
    `radius ${r.radius.toFixed(0)}m yaw ${(r.car.yawRate).toFixed(2)}rad/s latG ${r.maxLatG.toFixed(2)} gripG ${gripAt(v).toFixed(2)}`);
  check(`full-lock corner ${kmh}km/h stays in grip budget`, r.maxLatG <= gripAt(v) * 1.15,
    `latG ${r.maxLatG.toFixed(2)} vs grip ${gripAt(v).toFixed(2)}`);
  check(`full-lock corner ${kmh}km/h slip contained`, r.maxSlip < 0.3,
    `max slip ${(r.maxSlip * 180 / Math.PI).toFixed(1)}deg`);
}
// Partial lock = wider, calmer arc (proportional control exists).
{
  const half = holdSteer(33, 0.45, 2.5, env({ gripG: gripAt(33) }), { analog: true });
  const full = holdSteer(33, 1, 2.5);
  check("partial wheel lock turns wider than full", half.radius > full.radius * 1.5,
    `half ${half.radius.toFixed(0)}m vs full ${full.radius.toFixed(0)}m`);
}
// No yaw oscillation after a step input: yaw rate settles monotonic-ish.
{
  const car = fresh(40);
  let prev = 0, reversals = 0, peak = 0;
  for (let t = 0; t < 2; t += DT) {
    const s = speedOf(car) || 1; car.vx *= 40 / s; car.vy *= 40 / s;
    stepCornering(car, { steer: 0.8 * Math.min(1, t / 0.25), analog: true, sensitivity: 1.05, throttle: 0.4, brake: 0 },
      env({ gripG: gripAt(40) }), DT);
    if (t > 0.5 && Math.sign(car.yawRate - prev) < 0 && prev > peak * 0.98) reversals += 1;
    peak = Math.max(peak, car.yawRate); prev = car.yawRate;
  }
  check("yaw settles without oscillation", reversals <= 2 && Math.abs(car.yawRate - peak) < peak * 0.2,
    `peak ${peak.toFixed(3)} settled ${car.yawRate.toFixed(3)} reversals ${reversals}`);
}

// --- Brake-turn balance ----------------------------------------------
{
  const v = 38; // ~137 km/h turn-in
  const coast = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v) }), { analog: true });
  const trail = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v) }), { analog: true, brake: 0.35 });
  const heavy = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v) }), { analog: true, brake: 0.8 });
  check("trail-braking helps turn-in vs coast", trail.car.yawRate >= coast.car.yawRate * 0.99,
    `trail yaw ${trail.car.yawRate.toFixed(3)} coast ${coast.car.yawRate.toFixed(3)}`);
  check("heavy braking pushes wide (understeer)", heavy.car.yawRate < coast.car.yawRate * 0.88
    && heavy.last.gripState === "under",
    `heavy yaw ${heavy.car.yawRate.toFixed(3)} state ${heavy.last.gripState} under ${heavy.last.understeer.toFixed(2)}`);
  const frontBias = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v), brakeBalance: 66 }), { analog: true, brake: 0.8 });
  const rearBias = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v), brakeBalance: 50 }), { analog: true, brake: 0.8 });
  check("front brake bias saturates front sooner", frontBias.last.frontSat > rearBias.last.frontSat,
    `66% frontSat ${frontBias.last.frontSat.toFixed(2)} vs 50% frontSat ${rearBias.last.frontSat.toFixed(2)}`);
  const locked = holdSteer(v, 1, 1.6, env({ gripG: gripAt(v), lockup: true }), { analog: true, brake: 1 });
  check("lock-up kills steering answer", locked.car.yawRate < coast.car.yawRate * 0.6,
    `locked yaw ${locked.car.yawRate.toFixed(3)} coast ${coast.car.yawRate.toFixed(3)}`);
}

// --- Throttle oversteer + counter-steer ------------------------------
{
  const v = 17; // slow corner exit, ~61 km/h
  const gentle = holdSteer(v, 0.8, 1.4, env({ gripG: gripAt(v) }), { analog: true, throttle: 0.3 });
  const floored = holdSteer(v, 0.8, 1.4, env({ gripG: gripAt(v) }), { analog: true, throttle: 1 });
  check("full throttle at slow exit unsettles rear", floored.last.oversteer > gentle.last.oversteer + 0.05,
    `floored over ${floored.last.oversteer.toFixed(2)} gentle ${gentle.last.oversteer.toFixed(2)}`);
  const wet = holdSteer(v, 0.8, 1.4, env({ gripG: gripAt(v, true), rain: true }), { analog: true, throttle: 1 });
  check("wet rear steps out more + turns less", wet.last.oversteer > floored.last.oversteer
    && wet.car.yawRate < floored.car.yawRate,
    `wet over ${wet.last.oversteer.toFixed(2)} yaw ${wet.car.yawRate.toFixed(3)} vs dry over ${floored.last.oversteer.toFixed(2)} yaw ${floored.car.yawRate.toFixed(3)}`);
  // Counter-steer catches: build slip, then steer against it.
  const car = fresh(24);
  for (let t = 0; t < 0.9; t += DT)
    stepCornering(car, { steer: 1, analog: true, sensitivity: 1.05, throttle: 1, brake: 0 },
      env({ gripG: gripAt(24, true), rain: true }), DT);
  const slipBefore = Math.abs(car.slip);
  for (let t = 0; t < 0.9; t += DT)
    stepCornering(car, { steer: -0.7, analog: true, sensitivity: 1.05, throttle: 0.15, brake: 0 },
      env({ gripG: gripAt(24, true), rain: true }), DT);
  check("counter-steer + lift catches slide", Math.abs(car.slip) < slipBefore,
    `slip ${(slipBefore * 180 / Math.PI).toFixed(1)}deg -> ${(Math.abs(car.slip) * 180 / Math.PI).toFixed(1)}deg`);
}

// --- Automated lap: pure-pursuit driver on a synthetic circuit -------
// Circuit: polar radius varies with angle (fast sweepers + a hairpin
// pinch). Half-width 7.5 m like the game's asphalt. The driver brakes
// for curvature ahead and steers at a lookahead point; finishing a
// lap inside the track proves the cornering model is drivable end to
// end, not just in isolated corners.
{
  // Harmonic centreline, ~2.5 km, tightest radius ~43 m (hairpin),
  // fast sweepers elsewhere. R is the mean |dpt/dth| for arc maths.
  const R = (_th: number) => 380;
  const pt = (th: number): [number, number] => [
    430 * Math.cos(th) + 80 * Math.cos(2 * th + 0.5),
    300 * Math.sin(th) + 60 * Math.sin(3 * th),
  ];
  const kappa = (th: number) => {
    const h = 0.01;
    const [x0, y0] = pt(th - h), [x1, y1] = pt(th), [x2, y2] = pt(th + h);
    const a = Math.hypot(x1 - x0, y1 - y0), b = Math.hypot(x2 - x1, y2 - y1), c = Math.hypot(x2 - x0, y2 - y0);
    const area2 = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
    return area2 / Math.max(1e-6, a * b * c) * 2; // signed: + = left
  };
  const car: CorneringState & { x: number; y: number } = {
    ...fresh(30), x: pt(0)[0], y: pt(0)[1],
  };
  car.heading = Math.atan2(pt(0.02)[1] - pt(0)[1], pt(0.02)[0] - pt(0)[0]);
  car.vx = Math.cos(car.heading) * 30; car.vy = Math.sin(car.heading) * 30;
  let theta = 0, maxDev = 0, maxLatG = 0, t = 0, underTime = 0;
  while (theta < Math.PI * 2 && t < 240) {
    const v = speedOf(car);
    // Nearest theta by local search around current progress.
    let best = theta, bestD = Infinity;
    for (let dth = -0.05; dth < 0.12; dth += 0.004) {
      const [px, py] = pt(theta + dth);
      const d = (px - car.x) ** 2 + (py - car.y) ** 2;
      if (d < bestD) { bestD = d; best = theta + dth; }
    }
    theta = Math.max(theta, best);
    if (Math.sqrt(bestD) > 10 && maxDev <= 10) console.log("  dev>10 at t", t.toFixed(1), "theta", theta.toFixed(2), "v", v.toFixed(1), "dev", Math.sqrt(bestD).toFixed(1));
    maxDev = Math.max(maxDev, Math.sqrt(bestD));
    const look = theta + (6 + v * 0.22) / Math.max(60, R(theta));
    const [tx, ty] = pt(look);
    let dh = Math.atan2(ty - car.y, tx - car.x) - car.heading;
    while (dh > Math.PI) dh -= 2 * Math.PI;
    while (dh < -Math.PI) dh += 2 * Math.PI;
    // Target speed from worst curvature in the braking zone ahead.
    let vTarget = 88;
    for (let dth = 0; dth < 0.55; dth += 0.03) {
      const k = Math.abs(kappa(theta + dth));
      const dist = dth * R(theta);
      // Grip itself grows with speed (downforce): solve iteratively
      // instead of assuming fast-corner grip in a hairpin.
      let vCorner = Math.sqrt(1.4 * 9.81 / Math.max(1e-4, k));
      vCorner = Math.sqrt(gripAt(vCorner) * 9.81 / Math.max(1e-4, k)) * 0.78;
      vTarget = Math.min(vTarget, Math.sqrt(vCorner * vCorner + 2 * 8 * dist));
    }
    const throttle = v < vTarget - 1 ? 1 : v < vTarget + 1 ? 0.45 : 0;
    const brake = v > vTarget + 1 ? Math.min(1, (v - vTarget) / 6) : 0;
    const lookDist = Math.hypot(tx - car.x, ty - car.y);
    const deltaNeed = Math.atan2(2 * 3.6 * Math.sin(dh), Math.max(6, lookDist));
    const res = stepCornering(car,
      { steer: Math.max(-1, Math.min(1, deltaNeed / (maxSteerAngle(v) * 1.05))), analog: true, sensitivity: 1.05, throttle, brake },
      env({ gripG: gripAt(v) }), DT);
    maxLatG = Math.max(maxLatG, res.latG / Math.max(0.5, gripAt(v)));
    if (res.gripState === "under") underTime += DT;
    // Longitudinal stand-in: engine, brakes, drag.
    const fx = Math.cos(car.heading), fy = Math.sin(car.heading);
    let fwd = car.vx * fx + car.vy * fy;
    const lat = -car.vx * fy + car.vy * fx;
    fwd += (throttle * Math.min(15, gripAt(v) * 9.81) * Math.max(0, 1 - fwd / 92) - brake * gripAt(v) * 1.35 * 9.81 - fwd * 0.06) * DT;
    car.vx = fx * fwd - fy * lat; car.vy = fy * fwd + fx * lat;
    car.x += car.vx * DT; car.y += car.vy * DT;
    t += DT;
  }
  check("autopilot completes synthetic lap", theta >= Math.PI * 2 && t < 240,
    `lap ${t.toFixed(1)}s progress ${(theta / (2 * Math.PI) * 100).toFixed(0)}%`);
  check("autopilot stays on track (half-width 7.5m)", maxDev < 9.5,
    `max deviation ${maxDev.toFixed(1)}m`);
  check("autopilot lat-g within budget", maxLatG < 1.15,
    `peak latG/grip ${maxLatG.toFixed(2)}, understeer ${underTime.toFixed(1)}s of lap`);
}

console.log(failures === 0 ? "\nALL PASS" : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
