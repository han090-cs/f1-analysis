// OpenF1 free historical telemetry (2023+, no account / API key).
// CORS is open, so the browser fetches directly. Free rate limit is
// 3 req/s, 30 req/min — this client self-throttles to one request per
// 450ms and caches immutable historical responses in memory.
// Real-time data (around a live session) is paid on OpenF1; this app only
// reads historical sessions and labels that in the UI.
const BASE = "https://api.openf1.org/v1";

const cache = new Map<string, unknown>();
let queue: Promise<unknown> = Promise.resolve();
let lastAt = 0;

async function throttledFetch(url: string): Promise<Response> {
  const run = async () => {
    const wait = Math.max(0, lastAt + 450 - Date.now());
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastAt = Date.now();
    return fetch(url, { headers: { accept: "application/json" } });
  };
  const p = queue.then(run, run);
  queue = p.catch(() => undefined);
  return p;
}

/** GET an OpenF1 list endpoint. 404 {"detail":"No results found."} -> []. */
export async function openF1<T>(path: string): Promise<T[]> {
  const hit = cache.get(path);
  if (hit) return hit as T[];
  // Query strings are built manually by callers: OpenF1 needs literal
  // `date>=...` keys (an encoded key 404s — verified 2026-12-24).
  let res = await throttledFetch(`${BASE}/${path}`);
  if (res.status === 429) {
    await new Promise((r) => setTimeout(r, 3000));
    res = await throttledFetch(`${BASE}/${path}`);
  }
  if (res.status === 404) {
    cache.set(path, []);
    return [];
  }
  if (!res.ok) throw new Error(`OpenF1 ${res.status}`);
  const data = (await res.json()) as T[];
  const list = Array.isArray(data) ? data : [];
  cache.set(path, list);
  return list;
}

export interface Of1Session {
  session_key: number;
  meeting_key: number;
  circuit_short_name: string;
  country_name: string;
  location: string;
  date_start: string;
  session_name: string;
  year: number;
}
export interface Of1Driver {
  driver_number: number;
  name_acronym: string;
  full_name: string;
  team_name: string;
  team_colour: string;
}
export interface Of1Lap {
  driver_number: number;
  lap_number: number;
  date_start: string | null;
  lap_duration: number | null;
  duration_sector_1: number | null;
  duration_sector_2: number | null;
  duration_sector_3: number | null;
  i1_speed: number | null;
  i2_speed: number | null;
  st_speed: number | null;
  is_pit_out_lap: boolean;
}
export interface Of1Stint {
  driver_number: number;
  stint_number: number;
  lap_start: number;
  lap_end: number;
  compound: string;
  tyre_age_at_start: number;
}
export interface Of1Pit {
  driver_number: number;
  lap_number: number;
  stop_duration: number | null;
  lane_duration: number | null;
}
export interface Of1Weather {
  date: string;
  air_temperature: number;
  track_temperature: number;
  humidity: number;
  rainfall: number;
  wind_speed: number;
  pressure: number;
}
export interface Of1CarData {
  date: string;
  speed: number;
  throttle: number;
  brake: number;
  n_gear: number;
  rpm: number;
  drs: number | null;
}

/** Find the OpenF1 Race session for a Jolpica race (match by date, then place). */
export async function findRaceSession(
  season: number,
  raceDate: string,
  locality: string,
  country: string,
): Promise<Of1Session | null> {
  if (season < 2023) return null;
  const sessions = await openF1<Of1Session>(`sessions?year=${season}&session_name=Race`);
  const byDate = sessions.filter((s) => s.date_start.startsWith(raceDate));
  if (byDate.length === 1) return byDate[0] ?? null;
  const pool = byDate.length > 1 ? byDate : sessions;
  const loc = locality.toLowerCase();
  const ctry = country.toLowerCase();
  return (
    pool.find(
      (s) =>
        s.circuit_short_name.toLowerCase().includes(loc) ||
        s.location.toLowerCase().includes(loc) ||
        s.country_name.toLowerCase() === ctry,
    ) ?? null
  );
}

/** car_data for one driver over one lap window (never whole-session/all drivers). */
export async function carDataForLap(
  sessionKey: number,
  driverNumber: number,
  lap: Of1Lap,
): Promise<Of1CarData[]> {
  if (!lap.date_start || !lap.lap_duration) return [];
  const start = new Date(lap.date_start);
  const end = new Date(start.getTime() + lap.lap_duration * 1000);
  const iso = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "");
  const path =
    `car_data?session_key=${sessionKey}&driver_number=${driverNumber}` +
    `&date>=${iso(start)}&date<${iso(end)}`;
  return openF1<Of1CarData>(path);
}
