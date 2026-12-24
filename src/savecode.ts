// Sync without signup: export/import a save code.
// Bundles every f1-* localStorage entry (leaderboard laps, rooms, career,
// custom car, driver name, language, favourite, reminder lead, offline
// cache excluded as it is large and re-fetchable) into one copyable code
// with a checksum. Paste it on another device/browser to restore.
// No account, no cloud, no server — the code IS the sync.

const EXCLUDE = new Set(["f1-offline-season", "f1-offline-race", "f1-guide-seen"]);
const PREFIX = "F1SAVE1.";

function checksum(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function toB64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64Url(code: string): string {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export interface SaveSummary {
  keys: string[];
  laps: number;
  rooms: number;
  careerRound: number | null;
  careerPoints: number | null;
  carTeam: string | null;
  driverName: string | null;
}

export function collectSave(): { code: string; summary: SaveSummary } {
  const data: Record<string, string> = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (!key || !key.startsWith("f1-") || EXCLUDE.has(key)) continue;
    const value = window.localStorage.getItem(key);
    if (value !== null) data[key] = value;
  }
  const payload = JSON.stringify({ v: 1, exportedAt: new Date().toISOString(), data });
  const code = `${PREFIX}${checksum(payload)}.${toB64Url(payload)}`;
  return { code, summary: summarize(data) };
}

function summarize(data: Record<string, string>): SaveSummary {
  const parse = <T,>(key: string): T | null => {
    try { return data[key] ? (JSON.parse(data[key]) as T) : null; } catch { return null; }
  };
  const laps = parse<unknown[]>("f1-laps-v1");
  const rooms = parse<unknown[]>("f1-rooms-v1");
  const career = parse<{ round?: number }>("f1-career-v1");
  const car = parse<{ team?: string }>("f1-custom-car");
  return {
    keys: Object.keys(data).sort(),
    laps: Array.isArray(laps) ? laps.length : 0,
    rooms: Array.isArray(rooms) ? rooms.length : 0,
    careerRound: typeof career?.round === "number" ? career.round : null,
    careerPoints: data["f1-career-points"] ? Number(data["f1-career-points"]) || 0 : null,
    carTeam: car?.team ?? null,
    driverName: data["f1-driver-name"] ?? null,
  };
}

/** Validate a save code without applying it. Throws with a plain reason. */
export function inspectSaveCode(code: string): SaveSummary {
  const trimmed = code.trim().replace(/\s+/g, "");
  if (!trimmed.startsWith(PREFIX)) throw new Error("Not an F1 save code (must start with F1SAVE1.)");
  const rest = trimmed.slice(PREFIX.length);
  const dot = rest.indexOf(".");
  if (dot < 1) throw new Error("Save code is incomplete.");
  const sum = rest.slice(0, dot);
  let payload: string;
  try {
    payload = fromB64Url(rest.slice(dot + 1));
  } catch {
    throw new Error("Save code is damaged (cannot decode). Copy the whole code again.");
  }
  if (checksum(payload) !== sum) throw new Error("Save code checksum mismatch — part of the code is missing or changed.");
  const parsed = JSON.parse(payload) as { v?: number; data?: Record<string, string> };
  if (parsed.v !== 1 || !parsed.data || typeof parsed.data !== "object") {
    throw new Error("Save code format not recognised.");
  }
  return summarize(parsed.data);
}

/** Apply a validated save code (overwrites matching f1-* keys). */
export function applySaveCode(code: string): SaveSummary {
  const summary = inspectSaveCode(code);
  const trimmed = code.trim().replace(/\s+/g, "");
  const payload = fromB64Url(trimmed.slice(PREFIX.length + trimmed.slice(PREFIX.length).indexOf(".") + 1));
  const parsed = JSON.parse(payload) as { data: Record<string, string> };
  for (const [key, value] of Object.entries(parsed.data)) {
    if (!key.startsWith("f1-") || EXCLUDE.has(key) || typeof value !== "string") continue;
    try { window.localStorage.setItem(key, value); } catch { /* storage full */ }
  }
  return summary;
}
