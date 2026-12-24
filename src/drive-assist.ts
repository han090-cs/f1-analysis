// Driving assists shared by the 2D and 3D drive views: estimated track
// elevation, curvature-based racing line + braking zones, corner
// detection, own-lap telemetry analysis and AI balance tuning.
//
// Honesty labels: the free circuit outline data has no elevation, so the
// elevation profile is a smooth seeded estimate (relief scaled to a
// plausible range per circuit) — the UI labels it "estimated elevation".
// The racing line / braking colours come from the same curvature pace
// model the AI uses. Arcade assists, not real telemetry.

export interface CornerInfo {
  /** sample index of the apex */
  index: number;
  /** lap fraction 0..1 of the apex */
  arc: number;
  /** apex target speed, km/h */
  apexKmh: number;
  /** +1 / -1 turn direction (sign of heading change) */
  sign: number;
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Plausible total relief (highest minus lowest point, metres) per
// outline id — order-of-magnitude only, hence "estimated". Circuits not
// listed get a seeded 16–46 m.
const RELIEF_M: Record<string, number> = {
  "be-1925": 102, // Spa-Francorchamps
  "at-1969": 65, // Red Bull Ring
  "br-1940": 43, "br-1977": 43, // Interlagos
  "mc-1929": 42, // Monaco
  "us-2012": 41, // COTA
  "jp-1962": 40, // Suzuka
  "hu-1986": 36, // Hungaroring
  "mx-1962": 32, // Mexico City (altitude is high, relief is modest)
  "ca-1978": 18, "au-1953": 16, "es-1991": 30, "pt-2008": 38,
  "tr-2005": 46, "nl-1948": 18, "fr-1960": 22, "de-1932": 34,
  "gb-1948": 11, "it-1922": 12, "it-1953": 12, "bh-2002": 14,
  "cn-2004": 12, "my-1999": 22, "az-2016": 18, "sg-2008": 8,
  "sa-2021": 10, "qa-2004": 12, "ae-2009": 10, "us-2022": 14,
  "us-2023": 10, "us-1956": 16, "ru-2014": 12, "ar-1952": 14,
  "za-1961": 28, "de-1927": 48,
};

export interface ElevationProfile {
  /** metres above the lap's lowest point, per sample */
  elevation: number[];
  /** rise over run (0.05 = 5% uphill), per sample */
  grade: number[];
  relief: number;
}

/** Smooth seeded elevation profile (sum of low harmonics, periodic). */
export function elevationProfile(outlineId: string, samples: number, totalM: number): ElevationProfile {
  const rand = mulberry32(hashSeed(outlineId));
  const relief = RELIEF_M[outlineId] ?? 16 + rand() * 30;
  const harmonics: { k: number; amp: number; phase: number }[] = [];
  for (let k = 1; k <= 5; k++) {
    harmonics.push({ k, amp: (1 / k) * (0.55 + rand() * 0.8), phase: rand() * Math.PI * 2 });
  }
  const raw: number[] = [];
  for (let i = 0; i < samples; i++) {
    const u = (i / samples) * Math.PI * 2;
    let v = 0;
    for (const h of harmonics) v += h.amp * Math.sin(h.k * u + h.phase);
    raw.push(v);
  }
  const lo = Math.min(...raw);
  const hi = Math.max(...raw);
  const span = Math.max(0.001, hi - lo);
  const elevation = raw.map((v) => ((v - lo) / span) * relief);
  const ds = totalM / samples;
  const grade = elevation.map((_, i) => {
    const a = elevation[(i - 3 + samples) % samples] as number;
    const b = elevation[(i + 3) % samples] as number;
    return (b - a) / (6 * ds);
  });
  return { elevation, grade, relief };
}

/** Signed curvature (rad/m) per sample, smoothed. */
export function signedCurvature(pts: [number, number][], totalM: number): number[] {
  const n = pts.length;
  const ds = totalM / n;
  const heading: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i] as [number, number];
    const b = pts[(i + 3) % n] as [number, number];
    heading.push(Math.atan2(b[1] - a[1], b[0] - a[0]));
  }
  const kappa: number[] = [];
  for (let i = 0; i < n; i++) {
    let d = (heading[(i + 4) % n] as number) - (heading[(i - 4 + n) % n] as number);
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    kappa.push(d / (8 * ds));
  }
  return smoothCircular(kappa, 7);
}

export function smoothCircular(values: number[], halfWindow: number): number[] {
  const n = values.length;
  const out = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    let wsum = 0;
    for (let k = -halfWindow; k <= halfWindow; k++) {
      const w = halfWindow + 1 - Math.abs(k);
      sum += (values[(i + k + n) % n] as number) * w;
      wsum += w;
    }
    out[i] = sum / wsum;
  }
  return out;
}

export type LineZone = 0 | 1 | 2; // 0 green (throttle) 1 yellow (lift) 2 red (brake)

export interface RacingLine {
  /** lateral offset from centreline, metres (+ = normal direction) */
  offset: number[];
  zone: LineZone[];
  corners: CornerInfo[];
}

/**
 * Out–in–out racing line + braking-zone colours from curvature.
 * Offset = C·(κ_now·1.5 − κ_ahead·0.95 − κ_behind·0.55): before a corner
 * the ahead term pushes the line to the outside, at the apex the now
 * term pulls it to the inside kerb, on exit the behind term swings it
 * back out. Zone colours come from the braking distance needed to reach
 * the slowest corner speed ahead (cornerSpeed = raw curvature pace).
 */
export function racingLine(
  pts: [number, number][],
  cornerSpeed: number[],
  totalM: number,
): RacingLine {
  const n = pts.length;
  const ds = totalM / n;
  const kappa = signedCurvature(pts, totalM);
  const look = Math.max(6, Math.round(85 / ds)); // ~85 m look-ahead/behind
  const rawOffset: number[] = [];
  for (let i = 0; i < n; i++) {
    const kNow = kappa[i] as number;
    const kAhead = kappa[(i + look) % n] as number;
    const kBehind = kappa[(i - look + n) % n] as number;
    const v = 520 * (kNow * 1.5 - kAhead * 0.95 - kBehind * 0.55);
    rawOffset.push(Math.max(-4.8, Math.min(4.8, v)));
  }
  const offset = smoothCircular(rawOffset, 9).map((v) => Math.max(-4.9, Math.min(4.9, v)));

  // Braking zones: distance to the slowest point ahead vs the distance
  // needed to brake down to it at ~13 m/s².
  const horizon = Math.round(320 / ds);
  const zone: LineZone[] = new Array<LineZone>(n).fill(0);
  for (let i = 0; i < n; i++) {
    const v = cornerSpeed[i] as number;
    let vMin = v;
    let dMin = 0;
    for (let k = 1; k <= horizon; k++) {
      const ahead = cornerSpeed[(i + k) % n] as number;
      if (ahead < vMin) {
        vMin = ahead;
        dMin = k * ds;
      }
    }
    if (v - vMin < 9) continue; // no real braking needed
    // ~22 m/s² matches the arcade brake force + drag, so red starts
    // roughly where the player actually has to brake (near the boards).
    const brakeDist = (v * v - vMin * vMin) / (2 * 22);
    if (dMin <= brakeDist) zone[i] = 2;
    else if (dMin <= brakeDist + 55) zone[i] = 1;
  }

  // Corners: local minima of corner speed, well separated.
  const minima: { i: number; v: number }[] = [];
  for (let i = 0; i < n; i++) {
    const v = cornerSpeed[i] as number;
    if (v > 54) continue;
    let isMin = true;
    for (let k = -10; k <= 10; k++) {
      if ((cornerSpeed[(i + k + n) % n] as number) < v - 0.01) { isMin = false; break; }
    }
    if (isMin) minima.push({ i, v });
  }
  minima.sort((a, b) => a.v - b.v);
  const chosen: { i: number; v: number }[] = [];
  for (const m of minima) {
    if (chosen.length >= 16) break;
    const tooClose = chosen.some((c) => {
      const d = Math.abs(c.i - m.i);
      return Math.min(d, n - d) < n * 0.038;
    });
    if (!tooClose) chosen.push(m);
  }
  chosen.sort((a, b) => a.i - b.i);
  const corners: CornerInfo[] = chosen.map((c) => ({
    index: c.i,
    arc: c.i / n,
    apexKmh: Math.round(c.v * 3.6),
    sign: Math.sign(kappa[c.i] as number) || 1,
  }));
  return { offset, zone, corners };
}

// ---------------- Own-lap telemetry + analysis ----------------

export interface TelemetrySample {
  /** seconds since lap start */
  t: number;
  /** lap fraction 0..1 */
  arc: number;
  speedKmh: number;
  /** 0..1 */
  throttle: number;
  /** 0..1 */
  brake: number;
}

export interface CornerLoss {
  /** 1-based corner number in lap order */
  turn: number;
  apexKmh: number;
  /** seconds lost vs best through this corner window (+ = slower) */
  loss: number;
  /** min-speed difference vs best, km/h (− = slower at apex) */
  minSpeedDelta: number;
  /** brake-onset difference, metres (+ = braked later than best) */
  brakeDeltaM: number | null;
}

export interface LapAnalysis {
  lapTime: number;
  bestTime: number;
  isBest: boolean;
  /** sector losses vs best (3), seconds (+ = slower) */
  sectorLoss: number[];
  corners: CornerLoss[];
  current: TelemetrySample[];
  best: TelemetrySample[];
}

function timeAtArc(samples: TelemetrySample[], arc: number): number | null {
  if (samples.length < 2) return null;
  let prev = samples[0] as TelemetrySample;
  for (let i = 1; i < samples.length; i++) {
    const s = samples[i] as TelemetrySample;
    if (prev.arc <= arc && s.arc >= arc && s.arc > prev.arc) {
      const f = (arc - prev.arc) / (s.arc - prev.arc);
      return prev.t + (s.t - prev.t) * f;
    }
    prev = s;
  }
  return null;
}

function windowStats(
  samples: TelemetrySample[],
  fromArc: number,
  toArc: number,
  totalM: number,
): { time: number; minSpeed: number; brakeArc: number | null } | null {
  const t0 = timeAtArc(samples, fromArc);
  const t1 = timeAtArc(samples, toArc);
  if (t0 === null || t1 === null || t1 <= t0) return null;
  let minSpeed = Infinity;
  let brakeArc: number | null = null;
  for (const s of samples) {
    if (s.arc < fromArc || s.arc > toArc) continue;
    if (s.speedKmh < minSpeed) minSpeed = s.speedKmh;
    if (brakeArc === null && s.brake > 0.35) brakeArc = s.arc;
  }
  void totalM;
  return { time: t1 - t0, minSpeed: minSpeed === Infinity ? 0 : minSpeed, brakeArc };
}

/**
 * Compare a completed lap against the session best lap: sector losses,
 * per-corner time loss / apex speed / braking point. Purely from the
 * player's own recorded samples — no external data.
 */
export function analyzeLap(
  current: TelemetrySample[],
  best: TelemetrySample[],
  lapTime: number,
  bestTime: number,
  corners: CornerInfo[],
  totalM: number,
): LapAnalysis {
  const sectorLoss: number[] = [];
  for (let s = 0; s < 3; s++) {
    const from = s / 3;
    const to = (s + 1) / 3;
    const cur = windowStats(current, Math.max(0.001, from), Math.min(0.999, to), totalM);
    const bst = windowStats(best, Math.max(0.001, from), Math.min(0.999, to), totalM);
    sectorLoss.push(cur && bst ? cur.time - bst.time : 0);
  }
  const halfWin = 130 / totalM; // ±130 m corner window
  const cornerLosses: CornerLoss[] = [];
  corners.forEach((corner, idx) => {
    const from = corner.arc - halfWin;
    const to = corner.arc + halfWin;
    if (from < 0.002 || to > 0.998) return;
    const cur = windowStats(current, from, to, totalM);
    const bst = windowStats(best, from, to, totalM);
    if (!cur || !bst) return;
    cornerLosses.push({
      turn: idx + 1,
      apexKmh: corner.apexKmh,
      loss: cur.time - bst.time,
      minSpeedDelta: cur.minSpeed - bst.minSpeed,
      brakeDeltaM:
        cur.brakeArc !== null && bst.brakeArc !== null
          ? (cur.brakeArc - bst.brakeArc) * totalM
          : null,
    });
  });
  cornerLosses.sort((a, b) => b.loss - a.loss);
  return {
    lapTime,
    bestTime,
    isBest: lapTime <= bestTime + 0.0005,
    sectorLoss,
    corners: cornerLosses,
    current,
    best,
  };
}

/** Resample a trace to `points` evenly spaced by lap fraction (for SVG). */
export function resampleTrace(
  samples: TelemetrySample[],
  points: number,
): { speed: number; throttle: number; brake: number }[] {
  const out: { speed: number; throttle: number; brake: number }[] = [];
  if (samples.length === 0) return out;
  let j = 0;
  for (let i = 0; i < points; i++) {
    const arc = i / (points - 1);
    while (j < samples.length - 2 && (samples[j + 1] as TelemetrySample).arc < arc) j++;
    const a = samples[j] as TelemetrySample;
    const b = samples[Math.min(samples.length - 1, j + 1)] as TelemetrySample;
    const span = b.arc - a.arc;
    const f = span > 0 ? Math.max(0, Math.min(1, (arc - a.arc) / span)) : 0;
    out.push({
      speed: a.speedKmh + (b.speedKmh - a.speedKmh) * f,
      throttle: a.throttle + (b.throttle - a.throttle) * f,
      brake: a.brake + (b.brake - a.brake) * f,
    });
  }
  return out;
}

// ---------------- AI balance ----------------

export type Difficulty = "easy" | "medium" | "hard";

export interface AiBalance {
  /** pace multiplier on the curvature profile */
  pace: number;
  /** 0..1 — how hard AI attack/defend (lane moves, slipstream) */
  aggression: number;
  /** mistake (spin) probability per second while in a slow corner */
  mistakeRate: number;
  /** max rubber-band pace adjustment, fraction (labelled in UI) */
  rubberBand: number;
}

export const AI_BALANCE: Record<Difficulty, AiBalance> = {
  easy: { pace: 0.94, aggression: 0.55, mistakeRate: 0.0016, rubberBand: 0.02 },
  medium: { pace: 0.985, aggression: 0.8, mistakeRate: 0.0008, rubberBand: 0.012 },
  hard: { pace: 1.015, aggression: 1.0, mistakeRate: 0.00035, rubberBand: 0.006 },
};

/**
 * Limited rubber-banding: AI far ahead ease off a touch, AI far behind
 * push a touch, capped at ±cap and fading out beyond ~450 m. Race phase
 * only (caller checks). The cap is shown in the UI — no hidden catch-up.
 */
export function rubberBandFactor(gapM: number, cap: number): number {
  const range = 450;
  if (Math.abs(gapM) >= range || cap <= 0) return 1;
  const f = Math.max(-1, Math.min(1, gapM / 260));
  return 1 - f * cap;
}

/** Tyre grip factor from temperature (°C): optimum window ~95–112. */
export function tyreTempGrip(tempC: number): number {
  if (tempC < 70) return 0.9 + (tempC - 45) * 0.004; // cold: 0.90 → ~1.0
  if (tempC <= 112) return 1;
  return Math.max(0.92, 1 - (tempC - 112) * 0.004); // overheating
}
