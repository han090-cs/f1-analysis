// Shared user settings (localStorage, this device only). Settings page
// and Drive mode read/write the same record so toggles stay in sync.
export interface F1Settings {
  units: "kmh" | "mph";
  sound: boolean;
  volume: number; // 0..1
  quality: "auto" | "high" | "medium" | "low";
  mirror: boolean | null; // null = auto (off on phones)
  coach: boolean;
  coachVoice: boolean;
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
};

export function loadSettings(): F1Settings {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<F1Settings>) };
    // Migrate older single-purpose keys.
    const mirror = window.localStorage.getItem("f1-mirror");
    const coach = window.localStorage.getItem("f1-coach");
    const coachVoice = window.localStorage.getItem("f1-coach-voice");
    return {
      ...DEFAULTS,
      mirror: mirror === null ? null : mirror === "1",
      coach: coach !== "0",
      coachVoice: coachVoice === "1",
    };
  } catch {
    return DEFAULTS;
  }
}

export function saveSettings(patch: Partial<F1Settings>): F1Settings {
  const next = { ...loadSettings(), ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    if (patch.mirror !== undefined && patch.mirror !== null) {
      window.localStorage.setItem("f1-mirror", patch.mirror ? "1" : "0");
    }
    if (patch.coach !== undefined) window.localStorage.setItem("f1-coach", patch.coach ? "1" : "0");
    if (patch.coachVoice !== undefined) {
      window.localStorage.setItem("f1-coach-voice", patch.coachVoice ? "1" : "0");
    }
  } catch { /* storage unavailable */ }
  return next;
}
