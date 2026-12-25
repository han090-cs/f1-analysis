// Shared user settings (localStorage, this device only). Settings page
// and Drive mode read/write the same record so toggles stay in sync.
export type RacingLineLevel = "full" | "braking" | "minimal";

export interface F1Settings {
  units: "kmh" | "mph";
  sound: boolean;
  volume: number; // 0..1
  quality: "auto" | "high" | "medium" | "low";
  mirror: boolean | null; // null = auto (off on phones)
  coach: boolean;
  coachVoice: boolean;
  // Driving assists + feel (Drive mode; same record as Settings page)
  racingLine: boolean;
  racingLineLevel: RacingLineLevel;
  steerSensitivity: number; // 0.6..1.6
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
  mirror: null,
  coach: true,
  coachVoice: false,
  racingLine: true,
  racingLineLevel: "full",
  // 2026-12-25 driving-feel polish defaults (Ko Han: all areas needed
  // a bit more): slightly keener steering, sharper initial pedal bite,
  // a touch closer/lower chase camera.
  steerSensitivity: 1.05,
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
