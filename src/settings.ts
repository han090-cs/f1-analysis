// Shared user settings (localStorage, this device only). Settings page
// and Drive mode read/write the same record so toggles stay in sync.
export type RacingLineLevel = "full" | "braking" | "minimal";
/** Frame-rate cap for Drive 3D. "auto" = 30 on phones (battery
 *  saver), 60 elsewhere; an explicit 30/60 always wins over auto. */
export type FpsCap = "auto" | 30 | 60;
/** Touch steering control: left/right pads, or a draggable
 *  on-screen steering wheel (proportional). Persisted. */
export type SteerMode = "buttons" | "wheel";

export interface F1Settings {
  units: "kmh" | "mph";
  sound: boolean;
  volume: number; // 0..1
  quality: "auto" | "high" | "medium" | "low";
  fpsCap: FpsCap;
  /** Battery saver (Drive 3D thermal): null = auto (ON on phones,
   *  off elsewhere). On = 30 fps auto cap, 1.0x pixel ratio,
   *  shadows off/low, fewer particles, no ratio step-up. */
  batterySaver: boolean | null;
  mirror: boolean | null; // null = auto (off on phones)
  coach: boolean;
  coachVoice: boolean;
  // Driving assists + feel (Drive mode; same record as Settings page)
  racingLine: boolean;
  racingLineLevel: RacingLineLevel;
  steerSensitivity: number; // 0.6..1.6
  steerMode: SteerMode;
  throttleCurve: number; // exponent 0.6..1.8 (lower = sharper)
  brakeCurve: number; // exponent 0.6..1.8 (lower = sharper)
  fovEffect: boolean; // speed-sensitive field of view (3D)
  cameraHeight: number; // multiplier 0.7..1.6 (3D chase)
  cameraDistance: number; // multiplier 0.7..1.5 (3D chase)
  // Immersion (2026-12-25): cockpit/helmet, haptics, spatial audio,
  // camera shake, coach/engineer voice volume.
  haptics: boolean;
  spatialSound: boolean; // off by default (headphones recommended)
  helmetView: boolean; // visor edges + rain drops in cockpit cam
  cameraShake: number; // 0..1.5 multiplier (0 = off)
  coachVolume: number; // 0..1 speech volume
  startSequence: boolean; // driver walk-up intro (skippable)
}

const KEY = "f1-settings";
const DEFAULTS: F1Settings = {
  units: "kmh",
  sound: false,
  volume: 0.8,
  quality: "auto",
  fpsCap: "auto",
  batterySaver: null,
  mirror: null,
  coach: true,
  coachVoice: false,
  racingLine: true,
  racingLineLevel: "full",
  // 2026-12-25 driving-feel polish defaults (Ko Han: all areas needed
  // a bit more): slightly keener steering, sharper initial pedal bite,
  // a touch closer/lower chase camera.
  steerSensitivity: 1.05,
  steerMode: "buttons",
  throttleCurve: 0.92,
  brakeCurve: 0.9,
  fovEffect: true,
  cameraHeight: 0.96,
  cameraDistance: 0.94,
  haptics: true,
  spatialSound: false,
  helmetView: true,
  cameraShake: 1,
  coachVolume: 0.9,
  startSequence: true,
};

const clampNum = (v: unknown, lo: number, hi: number, fallback: number): number =>
  typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : fallback;

function sanitize(s: F1Settings): F1Settings {
  const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);
  return {
    units: s.units === "mph" ? "mph" : "kmh",
    sound: bool(s.sound, DEFAULTS.sound),
    quality: ["auto", "high", "medium", "low"].includes(s.quality) ? s.quality : DEFAULTS.quality,
    fpsCap: s.fpsCap === 30 || s.fpsCap === 60 ? s.fpsCap : "auto",
    batterySaver: s.batterySaver === true || s.batterySaver === false ? s.batterySaver : null,
    mirror: s.mirror === true || s.mirror === false ? s.mirror : null,
    coach: bool(s.coach, DEFAULTS.coach),
    coachVoice: bool(s.coachVoice, DEFAULTS.coachVoice),
    racingLine: bool(s.racingLine, DEFAULTS.racingLine),
    fovEffect: bool(s.fovEffect, DEFAULTS.fovEffect),
    volume: clampNum(s.volume, 0, 1, DEFAULTS.volume),
    racingLineLevel: ["full", "braking", "minimal"].includes(s.racingLineLevel)
      ? s.racingLineLevel
      : DEFAULTS.racingLineLevel,
    steerSensitivity: clampNum(s.steerSensitivity, 0.6, 1.6, DEFAULTS.steerSensitivity),
    steerMode: s.steerMode === "wheel" ? "wheel" : "buttons",
    throttleCurve: clampNum(s.throttleCurve, 0.6, 1.8, DEFAULTS.throttleCurve),
    brakeCurve: clampNum(s.brakeCurve, 0.6, 1.8, DEFAULTS.brakeCurve),
    cameraHeight: clampNum(s.cameraHeight, 0.7, 1.6, DEFAULTS.cameraHeight),
    cameraDistance: clampNum(s.cameraDistance, 0.7, 1.5, DEFAULTS.cameraDistance),
    haptics: bool(s.haptics, DEFAULTS.haptics),
    spatialSound: bool(s.spatialSound, DEFAULTS.spatialSound),
    helmetView: bool(s.helmetView, DEFAULTS.helmetView),
    cameraShake: clampNum(s.cameraShake, 0, 1.5, DEFAULTS.cameraShake),
    coachVolume: clampNum(s.coachVolume, 0, 1, DEFAULTS.coachVolume),
    startSequence: bool(s.startSequence, DEFAULTS.startSequence),
  };
}

export function loadSettings(): F1Settings {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const stored = JSON.parse(raw) as Partial<F1Settings>;
      // Untouched pre-polish defaults (all 1.00) adopt the new feel
      // defaults; any slider the user actually moved is kept as-is.
      const untouched = stored.steerSensitivity === 1 && stored.throttleCurve === 1
        && stored.brakeCurve === 1 && stored.cameraHeight === 1 && stored.cameraDistance === 1;
      if (stored.haptics === undefined) {
        try { stored.haptics = window.localStorage.getItem("f1-haptics") !== "0"; } catch { /* keep default */ }
      }
      return sanitize(untouched
        ? { ...DEFAULTS, ...stored, steerSensitivity: DEFAULTS.steerSensitivity, throttleCurve: DEFAULTS.throttleCurve, brakeCurve: DEFAULTS.brakeCurve, cameraHeight: DEFAULTS.cameraHeight, cameraDistance: DEFAULTS.cameraDistance }
        : { ...DEFAULTS, ...stored });
    }
    // Migrate older single-purpose keys.
    const mirror = window.localStorage.getItem("f1-mirror");
    const coach = window.localStorage.getItem("f1-coach");
    const coachVoice = window.localStorage.getItem("f1-coach-voice");
    let haptics = true;
    try { haptics = window.localStorage.getItem("f1-haptics") !== "0"; } catch { /* default on */ }
    return {
      ...DEFAULTS,
      haptics,
      mirror: mirror === null ? null : mirror === "1",
      coach: coach !== "0",
      coachVoice: coachVoice === "1",
    };
  } catch {
    return DEFAULTS;
  }
}

export function saveSettings(patch: Partial<F1Settings>): F1Settings {
  const next = sanitize({ ...loadSettings(), ...patch });
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    if (patch.mirror !== undefined && patch.mirror !== null) {
      window.localStorage.setItem("f1-mirror", patch.mirror ? "1" : "0");
    } else if (patch.mirror === null) {
      // Auto: clear the legacy key so migration cannot resurrect it.
      window.localStorage.removeItem("f1-mirror");
    }
    if (patch.coach !== undefined) window.localStorage.setItem("f1-coach", patch.coach ? "1" : "0");
    if (patch.coachVoice !== undefined) {
      window.localStorage.setItem("f1-coach-voice", patch.coachVoice ? "1" : "0");
    }
    if (patch.haptics !== undefined) window.localStorage.setItem("f1-haptics", patch.haptics ? "1" : "0");
  } catch { /* storage unavailable */ }
  return next;
}

/** Phone = coarse pointer + small short side (same test Drive3D
 *  uses; a Xiaomi 14 in landscape is ~915x412 CSS px). */
export function isPhoneLike(): boolean {
  try {
    return window.matchMedia?.("(pointer: coarse)").matches === true
      && Math.min(window.screen.width, window.screen.height) <= 820;
  } catch {
    return false;
  }
}

/** Battery saver resolved for this device: explicit on/off wins,
 *  auto (null) is ON on phones — sustained 3D at display rate
 *  heated Ko Han's Xiaomi 14 after a short session (2026-12-25). */
export function effectiveBatterySaver(s: F1Settings): boolean {
  return s.batterySaver ?? isPhoneLike();
}

/** Frame-rate cap resolved for this device. Explicit 30/60 wins;
 *  auto follows battery saver (30) else 60. Never uncapped: a
 *  120 Hz phone panel must not render the 3D scene at 120 fps. */
export function effectiveFpsCap(s: F1Settings): 30 | 60 {
  if (s.fpsCap === 30 || s.fpsCap === 60) return s.fpsCap;
  return effectiveBatterySaver(s) ? 30 : 60;
}
