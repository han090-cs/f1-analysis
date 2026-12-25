// Standalone data layer for the GitHub Pages build.
// All data comes from the free Jolpica/Ergast API (https://api.jolpi.ca/ergast/f1/)
// fetched directly from the browser — no account, no API key, no server.
// Responses are cached in memory for the session (JSON pages 120 s,
// bundles until force=true refetches them).

const API = "https://api.jolpi.ca/ergast/f1";

export interface DriverRef {
  driverId: string;
  code: string;
  name: string;
  constructorId: string;
  constructorName: string;
}

export interface RaceMeta {
  season: number;
  round: number;
  raceName: string;
  circuitId: string;
  circuitName: string;
  locality: string;
  country: string;
  date: string;
  lat: number | null;
  lon: number | null;
}

export interface RefreshStatus {
  state: "ok" | "idle";
  lastSuccessAt: string | null;
}

// ---------- Ergast fetching ----------


type Json = Record<string, unknown>;

function asObj(v: unknown): Json {
  return typeof v === "object" && v !== null ? (v as Json) : {};
}
function asArr(v: unknown): Json[] {
  return Array.isArray(v) ? v.map(asObj) : [];
}
function asStr(v: unknown): string {
  return typeof v === "string" ? v : "";
}
function asNum(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

/** "1:27.335" / "1:27:36.635" / "21.464" -> seconds, null when unparseable. */
function parseTimeSec(text: string): number | null {
  if (!text) return null;
  const parts = text.split(":").map(Number);
  if (parts.some((p) => !Number.isFinite(p))) return null;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

// --- Jolpica rate-limit gate -------------------------------------------
// Jolpica is a free shared API and answers bursts with HTTP 429 (seen in
// the 2026-12-25 audit: profile/compare views fired dozens of parallel
// requests and most failed). Every request therefore goes through one
// gate: at most 2 in flight, starts spaced >=260 ms apart, identical
// in-flight paths deduped, successes cached for 120 s (absorbs tab
// switches / re-renders and lets a Retry reuse pages already fetched),
// and 429/5xx/network failures retried with exponential backoff +
// jitter honouring Retry-After. A 429 also sets a global cooldown so
// queued requests wait instead of hammering. If a refresh ultimately
// fails but a stale copy exists, the stale copy is served rather than
// erroring the tab.
//
// Timeouts (2026-12-25 audit: skeletons stuck forever): every attempt
// times out after 7 s, every path has a 12 s budget including queue
// wait and backoff, and every bundle load has a 15 s deadline (see
// load()). A Retry-After longer than the remaining budget is NOT slept
// through — a typed rate-limit ApiError is thrown at once so the UI can
// show "rate-limited, wait Ns" with a Retry button instead of a
// skeleton. React Query retries are disabled in the UI for the same
// reason: this layer already retries, and multiplying the two hung
// tabs for minutes.
export type ApiErrorCode = "rate-limit" | "timeout" | "http" | "network";

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | null;
  readonly retryAfterMs: number | null;
  constructor(
    code: ApiErrorCode,
    message: string,
    opts: { status?: number; retryAfterMs?: number } = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = opts.status ?? null;
    this.retryAfterMs = opts.retryAfterMs ?? null;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const MAX_CONCURRENT = 2;
const MIN_START_GAP_MS = 260;
const JSON_CACHE_TTL_MS = 120_000;
const MAX_ATTEMPTS = 3;
const FETCH_TIMEOUT_MS = 7_000;
const FETCH_BUDGET_MS = 12_000;
/** Hard cap for one bundle load; the UI skeleton never outlives this. */
export const LOAD_DEADLINE_MS = 15_000;

let activeRequests = 0;
let nextStartAt = 0;
let cooldownUntil = 0;
let rateLimitUntil = 0;
interface SlotWaiter {
  signal: AbortSignal;
  resolve: (release: () => void) => void;
  reject: (err: Error) => void;
  onAbort: () => void;
}
const slotQueue: SlotWaiter[] = [];
let pumpTimer: ReturnType<typeof setTimeout> | null = null;

function pumpQueue(): void {
  while (activeRequests < MAX_CONCURRENT && slotQueue.length > 0) {
    const earliest = Math.max(nextStartAt, cooldownUntil);
    const wait = earliest - Date.now();
    if (wait > 0) {
      if (pumpTimer === null) {
        pumpTimer = setTimeout(() => {
          pumpTimer = null;
          pumpQueue();
        }, wait);
      }
      return;
    }
    const waiter = slotQueue.shift() as SlotWaiter;
    waiter.signal.removeEventListener("abort", waiter.onAbort);
    if (waiter.signal.aborted) {
      waiter.reject(new DOMException("Aborted", "AbortError"));
      continue;
    }
    activeRequests += 1;
    nextStartAt = Date.now() + MIN_START_GAP_MS;
    let released = false;
    waiter.resolve(() => {
      if (released) return;
      released = true;
      activeRequests -= 1;
      pumpQueue();
    });
  }
}

function acquireSlot(signal: AbortSignal): Promise<() => void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const waiter: SlotWaiter = {
      signal,
      resolve,
      reject,
      onAbort: () => {
        const i = slotQueue.indexOf(waiter);
        if (i >= 0) slotQueue.splice(i, 1);
        reject(new DOMException("Aborted", "AbortError"));
      },
    };
    signal.addEventListener("abort", waiter.onAbort, { once: true });
    slotQueue.push(waiter);
    pumpQueue();
  });
}

function retryAfterMs(res: Response): number | null {
  const raw = res.headers.get("retry-after");
  if (!raw) return null;
  const secs = Number(raw);
  if (Number.isFinite(secs)) return Math.max(0, secs * 1000);
  const when = Date.parse(raw);
  return Number.isFinite(when) ? Math.max(0, when - Date.now()) : null;
}

const jsonCache = new Map<string, { data: Json; at: number }>();
const jsonInFlight = new Map<string, Promise<Json>>();

/** Reject for this caller when its signal aborts; the shared work
 *  keeps running for other callers and still warms the cache. */
function raceAbort<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return promise;
  if (signal.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(new DOMException("Aborted", "AbortError"));
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (v) => { signal.removeEventListener("abort", onAbort); resolve(v); },
      (e) => { signal.removeEventListener("abort", onAbort); reject(e); },
    );
  });
}

async function runFetchJson(path: string, stale: Json | undefined): Promise<Json> {
  const deadlineAt = Date.now() + FETCH_BUDGET_MS;
  const budget = new AbortController();
  const budgetTimer = setTimeout(() => budget.abort(), FETCH_BUDGET_MS);
  let lastErr: Error = new ApiError("network", `Jolpica API request failed for ${path}`);
  try {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const remaining = deadlineAt - Date.now();
      if (remaining <= 250) break;
      // Fail fast instead of queueing behind a long 429 cooldown that
      // cannot finish inside this path's budget.
      const rlWait = rateLimitUntil - Date.now();
      if (rlWait > remaining - 500) {
        lastErr = new ApiError("rate-limit", `Jolpica API 429 for ${path}`, {
          status: 429,
          retryAfterMs: rlWait,
        });
        break;
      }
      let release: (() => void) | null = null;
      let retryWaitMs: number | null = null;
      const attemptCtl = new AbortController();
      const onBudget = () => attemptCtl.abort();
      budget.signal.addEventListener("abort", onBudget, { once: true });
      const attemptTimer = setTimeout(
        () => attemptCtl.abort(),
        Math.min(FETCH_TIMEOUT_MS, remaining),
      );
      try {
        release = await acquireSlot(budget.signal);
        const res = await fetch(`${API}/${path}`, {
          signal: attemptCtl.signal,
          headers: { accept: "application/json" },
        });
        if (res.ok) {
          const data = asObj(await res.json());
          jsonCache.set(path, { data, at: Date.now() });
          return data;
        }
        if (res.status === 429 || res.status >= 500) {
          const backoff = 800 * 2 ** attempt + Math.random() * 400;
          retryWaitMs = Math.max(retryAfterMs(res) ?? 0, backoff);
          lastErr = new ApiError(
            res.status === 429 ? "rate-limit" : "http",
            `Jolpica API ${res.status} for ${path}`,
            { status: res.status, retryAfterMs: retryWaitMs },
          );
          // Honour the cooldown for every queued request (capped so a
          // huge Retry-After cannot wedge the gate for an hour; the
          // next 429 simply re-arms it).
          cooldownUntil = Math.max(cooldownUntil, Date.now() + Math.min(retryWaitMs, 60_000));
          if (res.status === 429) {
            rateLimitUntil = Math.max(rateLimitUntil, Date.now() + retryWaitMs);
          }
        } else {
          throw new ApiError("http", `Jolpica API ${res.status} for ${path}`, {
            status: res.status,
          }); // other 4xx: retrying cannot help
        }
      } catch (err) {
        if (err instanceof ApiError) throw err;
        if (budget.signal.aborted) {
          const wait = rateLimitUntil - Date.now();
          lastErr = wait > 0
            ? new ApiError("rate-limit", `Jolpica API 429 for ${path}`, {
                status: 429,
                retryAfterMs: wait,
              })
            : new ApiError("timeout", `Jolpica request timed out for ${path}`);
          break;
        }
        // Per-attempt timeout or network failure: brief global
        // cooldown, then retry while budget remains.
        const timedOut = attemptCtl.signal.aborted;
        lastErr = new ApiError(
          timedOut ? "timeout" : "network",
          timedOut
            ? `Jolpica request timed out for ${path}`
            : `Jolpica network error for ${path}: ${err instanceof Error ? err.message : String(err)}`,
        );
        retryWaitMs = Math.min(8_000, 600 * 2 ** attempt + Math.random() * 300);
        cooldownUntil = Math.max(cooldownUntil, Date.now() + retryWaitMs);
      } finally {
        clearTimeout(attemptTimer);
        budget.signal.removeEventListener("abort", onBudget);
        release?.();
      }
      if (attempt === MAX_ATTEMPTS - 1 || retryWaitMs === null) break;
      // Not enough budget left to wait AND retry: surface the error
      // (with its Retry-After) now instead of sleeping past the
      // skeleton deadline. The next acquireSlot() waits out the
      // cooldown, so no extra sleep is needed when we do retry.
      if (Date.now() + retryWaitMs > deadlineAt - 500) break;
    }
  } finally {
    clearTimeout(budgetTimer);
    jsonInFlight.delete(path);
  }
  if (stale) return stale; // stale copy beats a dead tab
  throw lastErr;
}

async function fetchJson(path: string, signal: AbortSignal): Promise<Json> {
  const hit = jsonCache.get(path);
  if (hit && Date.now() - hit.at < JSON_CACHE_TTL_MS) return hit.data;
  const flying = jsonInFlight.get(path);
  if (flying) return raceAbort(flying, signal); // dedupe: one request per path
  const promise = runFetchJson(path, hit?.data);
  jsonInFlight.set(path, promise);
  return raceAbort(promise, signal);
}

/**
 * Fetch every page of an Ergast list endpoint. The API caps `limit` at 100
 * rows per page (verified against the laps endpoint), so page with offset
 * until `total` rows are collected. Returns the MRData.RaceTable.Races (or
 * StandingsTable) payloads merged by the caller's extractor.
 */
async function fetchAllPages(
  basePath: string,
  signal: AbortSignal,
): Promise<Json[]> {
  const sep = basePath.includes("?") ? "&" : "?";
  const first = await fetchJson(`${basePath}${sep}limit=100&offset=0`, signal);
  const total = asNum(asObj(first.MRData).total);
  const pages: Json[] = [first];
  const offsets: number[] = [];
  for (let o = 100; o < total; o += 100) offsets.push(o);
  // Pairs only; the rate-limit gate in fetchJson caps real concurrency
  // and spacing regardless of how many callers run in parallel.
  for (let i = 0; i < offsets.length; i += 2) {
    const batch = offsets.slice(i, i + 2);
    const got = await Promise.all(
      batch.map((o) => fetchJson(`${basePath}${sep}limit=100&offset=${o}`, signal)),
    );
    pages.push(...got);
  }
  return pages;
}

function racesOf(page: Json): Json[] {
  return asArr(asObj(asObj(page.MRData).RaceTable).Races);
}

function driverRefOf(row: Json): DriverRef {
  const d = asObj(row.Driver);
  const c = asObj(row.Constructor);
  const family = asStr(d.familyName);
  const code =
    asStr(d.code) ||
    family.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase() ||
    asStr(d.driverId).slice(0, 3).toUpperCase();
  return {
    driverId: asStr(d.driverId),
    code,
    name: `${asStr(d.givenName)} ${family}`.trim(),
    constructorId: asStr(c.constructorId),
    constructorName: asStr(c.name),
  };
}

function raceMetaOf(race: Json): RaceMeta {
  const circuit = asObj(race.Circuit);
  const loc = asObj(circuit.Location);
  return {
    season: asNum(race.season),
    round: asNum(race.round),
    raceName: asStr(race.raceName),
    circuitId: asStr(circuit.circuitId),
    circuitName: asStr(circuit.circuitName),
    locality: asStr(loc.locality),
    country: asStr(loc.country),
    date: asStr(race.date),
    lat: loc.lat !== undefined && loc.lat !== "" ? asNum(loc.lat) : null,
    lon: loc.long !== undefined && loc.long !== "" ? asNum(loc.long) : null,
  };
}

async function fetchSeason(season: number, signal: AbortSignal) {
  const [calendarPage, driverPage, constructorPage, resultPages] =
    await Promise.all([
      fetchJson(`${season}.json?limit=100`, signal),
      fetchJson(`${season}/driverstandings.json?limit=100`, signal).catch(() => ({})),
      fetchJson(`${season}/constructorstandings.json?limit=100`, signal).catch(() => ({})),
      fetchAllPages(`${season}/results.json`, signal).catch(() => [] as Json[]),
    ]);

  // Winners + cumulative race points from the season's results.
  const winnerByRound = new Map<number, { code: string; name: string }>();
  const pointsByDriver = new Map<
    string,
    { code: string; constructorId: string; perRound: Map<number, number> }
  >();
  let completedRounds = 0;
  for (const page of resultPages) {
    for (const race of racesOf(page)) {
      const round = asNum(race.round);
      completedRounds = Math.max(completedRounds, round);
      for (const row of asArr(race.Results)) {
        const ref = driverRefOf(row);
        if (asNum(row.position) === 1) {
          winnerByRound.set(round, { code: ref.code, name: ref.name });
        }
        let entry = pointsByDriver.get(ref.driverId);
        if (!entry) {
          entry = { code: ref.code, constructorId: ref.constructorId, perRound: new Map() };
          pointsByDriver.set(ref.driverId, entry);
        }
        entry.perRound.set(round, (entry.perRound.get(round) ?? 0) + asNum(row.points));
      }
    }
  }

  const races = racesOf(calendarPage).map((race) => {
    const meta = raceMetaOf(race);
    const winner = winnerByRound.get(meta.round);
    return {
      ...meta,
      winnerCode: winner?.code ?? null,
      winnerName: winner?.name ?? null,
      completed: meta.round <= completedRounds && winner !== undefined,
    };
  });
  if (races.length === 0) throw new Error(`No calendar data for ${season}`);

  const standingsLists = (page: Json) =>
    asArr(asObj(asObj(page.MRData).StandingsTable).StandingsLists);
  const driverStandings = asArr(standingsLists(driverPage)[0]?.DriverStandings).map(
    (row) => {
      const constructors = asArr(row.Constructors);
      const ref = driverRefOf({ Driver: row.Driver, Constructor: constructors[0] ?? {} });
      return {
        position: asNum(row.position),
        points: asNum(row.points),
        wins: asNum(row.wins),
        driver: ref,
      };
    },
  );
  const constructorStandings = asArr(
    standingsLists(constructorPage)[0]?.ConstructorStandings,
  ).map((row) => {
    const c = asObj(row.Constructor);
    return {
      position: asNum(row.position),
      points: asNum(row.points),
      wins: asNum(row.wins),
      constructorId: asStr(c.constructorId),
      constructorName: asStr(c.name),
    };
  });

  const pointsProgression = [...pointsByDriver.entries()]
    .map(([driverId, e]) => {
      const pointsByRound: number[] = [];
      let cum = 0;
      for (let r = 1; r <= completedRounds; r++) {
        cum += e.perRound.get(r) ?? 0;
        pointsByRound.push(cum);
      }
      return { driverId, code: e.code, constructorId: e.constructorId, pointsByRound };
    })
    .sort(
      (a, b) =>
        (b.pointsByRound[b.pointsByRound.length - 1] ?? 0) -
        (a.pointsByRound[a.pointsByRound.length - 1] ?? 0),
    );

  return {
    season,
    races,
    driverStandings,
    constructorStandings,
    pointsProgression,
    completedRounds,
  };
}

function sprintRowsOf(pages: Json[]) {
  return pages
    .flatMap(racesOf)
    .flatMap((r) => asArr(r.SprintResults))
    .map((row) => ({
      position: asNum(row.position),
      positionText: asStr(row.positionText),
      grid: asNum(row.grid),
      laps: asNum(row.laps),
      status: asStr(row.status),
      points: asNum(row.points),
      timeText: asStr(asObj(row.Time).time) || null,
      driver: driverRefOf(row),
    }))
    .sort((a, b) => a.position - b.position);
}

async function fetchSprint(season: number, round: number, signal: AbortSignal) {
  const pages = await fetchAllPages(`${season}/${round}/sprint.json`, signal).catch(
    () => [] as Json[],
  );
  const raceRow = pages.flatMap(racesOf)[0];
  return {
    season,
    round,
    raceName: raceRow ? asStr(raceRow.raceName) : "",
    results: sprintRowsOf(pages),
  };
}

async function fetchRace(
  season: number,
  round: number,
  signal: AbortSignal,
) {
  const base = `${season}/${round}`;
  const [resultPages, lapPages, pitPages, qualiPages, sprintPages] = await Promise.all([
    fetchAllPages(`${base}/results.json`, signal),
    fetchAllPages(`${base}/laps.json`, signal).catch(() => [] as Json[]),
    fetchAllPages(`${base}/pitstops.json`, signal).catch(() => [] as Json[]),
    fetchAllPages(`${base}/qualifying.json`, signal).catch(() => [] as Json[]),
    fetchAllPages(`${base}/sprint.json`, signal).catch(() => [] as Json[]),
  ]);

  const raceRow = resultPages.flatMap(racesOf)[0];
  if (!raceRow) throw new Error(`No results for ${season} round ${round}`);
  const race = raceMetaOf(raceRow);

  const results = resultPages
    .flatMap(racesOf)
    .flatMap((r) => asArr(r.Results))
    .map((row) => {
      const fl = asObj(row.FastestLap);
      const flTime = asStr(asObj(fl.Time).time);
      return {
        position: asNum(row.position),
        positionText: asStr(row.positionText),
        grid: asNum(row.grid),
        laps: asNum(row.laps),
        status: asStr(row.status),
        points: asNum(row.points),
        timeText: asStr(asObj(row.Time).time) || null,
        fastestLapRank: fl.rank ? asNum(fl.rank) : null,
        fastestLapLap: fl.lap ? asNum(fl.lap) : null,
        fastestLapTime: flTime || null,
        driver: driverRefOf(row),
      };
    })
    .sort((a, b) => a.position - b.position);

  // Laps arrive split across pages, sometimes mid-lap: merge by lap number.
  const lapMap = new Map<number, Map<string, { driverId: string; timeSec: number; position: number }>>();
  for (const page of lapPages) {
    for (const r of racesOf(page)) {
      for (const lap of asArr(r.Laps)) {
        const n = asNum(lap.number);
        let timings = lapMap.get(n);
        if (!timings) {
          timings = new Map();
          lapMap.set(n, timings);
        }
        for (const t of asArr(lap.Timings)) {
          const sec = parseTimeSec(asStr(t.time));
          if (sec === null) continue;
          timings.set(asStr(t.driverId), {
            driverId: asStr(t.driverId),
            timeSec: sec,
            position: asNum(t.position),
          });
        }
      }
    }
  }
  const laps = [...lapMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([lap, timings]) => ({
      lap,
      timings: [...timings.values()].sort((a, b) => a.position - b.position),
    }));

  const pitStops = pitPages
    .flatMap(racesOf)
    .flatMap((r) => asArr(r.PitStops))
    .map((row) => ({
      driverId: asStr(row.driverId),
      lap: asNum(row.lap),
      stop: asNum(row.stop),
      durationSec: parseTimeSec(asStr(row.duration)),
    }))
    .sort((a, b) => a.lap - b.lap || a.stop - b.stop);

  const qualifying = qualiPages
    .flatMap(racesOf)
    .flatMap((r) => asArr(r.QualifyingResults))
    .map((row) => {
      const q1 = asStr(row.Q1) || null;
      const q2 = asStr(row.Q2) || null;
      const q3 = asStr(row.Q3) || null;
      const secs = [q1, q2, q3]
        .map((q) => (q ? parseTimeSec(q) : null))
        .filter((s): s is number => s !== null);
      return {
        position: asNum(row.position),
        q1,
        q2,
        q3,
        bestSec: secs.length ? Math.min(...secs) : null,
        driver: driverRefOf(row),
      };
    })
    .sort((a, b) => a.position - b.position);

  const sprint = sprintRowsOf(sprintPages);
  return { race, results, laps, pitStops, qualifying, sprint };
}

/**
 * Season-wide analysis aggregates from every race result + qualifying row:
 * win/podium/pole counts, finishes vs DNF (status not Finished/+laps/Lapped),
 * teammate head-to-head (the two most-used drivers per constructor, compared
 * only in rounds both contested), and constructor qualifying pace (median
 * gap to pole, % of pole time, across both cars).
 */
async function fetchSeasonAnalysis(
  season: number,
  signal: AbortSignal,
) {
  const [resultPages, qualiPages] = await Promise.all([
    fetchAllPages(`${season}/results.json`, signal),
    fetchAllPages(`${season}/qualifying.json`, signal).catch(() => [] as Json[]),
  ]);

  // Results arrive split across pages, sometimes mid-race: merge by round,
  // dedupe by driver within a round.
  const resultsByRound = new Map<number, Map<string, Json>>();
  for (const page of resultPages) {
    for (const race of racesOf(page)) {
      const round = asNum(race.round);
      let rows = resultsByRound.get(round);
      if (!rows) {
        rows = new Map();
        resultsByRound.set(round, rows);
      }
      for (const row of asArr(race.Results)) {
        rows.set(asStr(asObj(row.Driver).driverId), row);
      }
    }
  }
  if (resultsByRound.size === 0) throw new Error(`No results data for ${season}`);

  const qualiByRound = new Map<number, Map<string, Json>>();
  for (const page of qualiPages) {
    for (const race of racesOf(page)) {
      const round = asNum(race.round);
      let rows = qualiByRound.get(round);
      if (!rows) {
        rows = new Map();
        qualiByRound.set(round, rows);
      }
      for (const row of asArr(race.QualifyingResults)) {
        rows.set(asStr(asObj(row.Driver).driverId), row);
      }
    }
  }

  const isFinish = (status: string) =>
    status === "Finished" || status === "Lapped" || status.startsWith("+");

  interface DriverAgg {
    driver: DriverRef;
    starts: number;
    wins: number;
    podiums: number;
    poles: number;
    finishes: number;
    dnf: number;
    points: number;
    bestFinish: number | null;
    finishSum: number;
    gridSum: number;
    gridCount: number;
    constructorStarts: Map<string, number>;
  }
  const driverAgg = new Map<string, DriverAgg>();
  const aggFor = (ref: DriverRef): DriverAgg => {
    let a = driverAgg.get(ref.driverId);
    if (!a) {
      a = {
        driver: ref,
        starts: 0, wins: 0, podiums: 0, poles: 0, finishes: 0, dnf: 0,
        points: 0, bestFinish: null, finishSum: 0, gridSum: 0, gridCount: 0,
        constructorStarts: new Map(),
      };
      driverAgg.set(ref.driverId, a);
    }
    return a;
  };

  interface ConstructorAgg {
    constructorId: string;
    constructorName: string;
    starts: number;
    wins: number;
    podiums: number;
    poles: number;
    dnf: number;
    qualiGapPcts: number[];
  }
  const constructorAgg = new Map<string, ConstructorAgg>();
  const cAggFor = (id: string, name: string): ConstructorAgg => {
    let a = constructorAgg.get(id);
    if (!a) {
      a = {
        constructorId: id, constructorName: name,
        starts: 0, wins: 0, podiums: 0, poles: 0, dnf: 0, qualiGapPcts: [],
      };
      constructorAgg.set(id, a);
    }
    return a;
  };

  for (const rows of resultsByRound.values()) {
    for (const row of rows.values()) {
      const ref = driverRefOf(row);
      const a = aggFor(ref);
      const c = cAggFor(ref.constructorId, ref.constructorName);
      const position = asNum(row.position);
      const grid = asNum(row.grid);
      a.driver = ref; // latest team shown for mid-season movers
      a.starts += 1;
      a.constructorStarts.set(
        ref.constructorId,
        (a.constructorStarts.get(ref.constructorId) ?? 0) + 1,
      );
      a.points += asNum(row.points);
      a.finishSum += position;
      if (a.bestFinish === null || position < a.bestFinish) a.bestFinish = position;
      if (grid > 0) {
        a.gridSum += grid;
        a.gridCount += 1;
      }
      c.starts += 1;
      if (position === 1) { a.wins += 1; c.wins += 1; }
      if (position <= 3) { a.podiums += 1; c.podiums += 1; }
      if (isFinish(asStr(row.status))) a.finishes += 1;
      else { a.dnf += 1; c.dnf += 1; }
    }
  }

  const bestQualiSec = (row: Json): number | null => {
    const secs = ["Q1", "Q2", "Q3"]
      .map((k) => parseTimeSec(asStr(row[k])))
      .filter((s): s is number => s !== null);
    return secs.length ? Math.min(...secs) : null;
  };

  for (const rows of qualiByRound.values()) {
    let poleSec: number | null = null;
    for (const row of rows.values()) {
      const sec = bestQualiSec(row);
      if (sec !== null && (poleSec === null || sec < poleSec)) poleSec = sec;
    }
    for (const row of rows.values()) {
      const ref = driverRefOf(row);
      const c = cAggFor(ref.constructorId, ref.constructorName);
      if (asNum(row.position) === 1) {
        aggFor(ref).poles += 1;
        c.poles += 1;
      }
      const sec = bestQualiSec(row);
      if (sec !== null && poleSec !== null && poleSec > 0) {
        c.qualiGapPcts.push(((sec - poleSec) / poleSec) * 100);
      }
    }
  }

  // Teammate pairs: two most-used drivers per constructor (by starts for
  // that constructor), compared only in rounds both contested for it.
  const byConstructor = new Map<string, { ref: DriverRef; starts: number }[]>();
  for (const a of driverAgg.values()) {
    for (const [cid, starts] of a.constructorStarts) {
      const arr = byConstructor.get(cid) ?? [];
      arr.push({ ref: a.driver, starts });
      byConstructor.set(cid, arr);
    }
  }
  const teammates: any[] = [];
  for (const [cid, members] of byConstructor) {
    const sorted = [...members].sort((x, y) => y.starts - x.starts);
    const [mA, mB] = sorted;
    if (!mA || !mB) continue;
    let qualiA = 0, qualiB = 0, qualiCompared = 0;
    let raceA = 0, raceB = 0, raceCompared = 0;
    for (const rows of qualiByRound.values()) {
      const ra = rows.get(mA.ref.driverId);
      const rb = rows.get(mB.ref.driverId);
      if (!ra || !rb) continue;
      if (asStr(asObj(ra.Constructor).constructorId) !== cid) continue;
      if (asStr(asObj(rb.Constructor).constructorId) !== cid) continue;
      qualiCompared += 1;
      if (asNum(ra.position) < asNum(rb.position)) qualiA += 1;
      else if (asNum(rb.position) < asNum(ra.position)) qualiB += 1;
    }
    for (const rows of resultsByRound.values()) {
      const ra = rows.get(mA.ref.driverId);
      const rb = rows.get(mB.ref.driverId);
      if (!ra || !rb) continue;
      if (asStr(asObj(ra.Constructor).constructorId) !== cid) continue;
      if (asStr(asObj(rb.Constructor).constructorId) !== cid) continue;
      raceCompared += 1;
      if (asNum(ra.position) < asNum(rb.position)) raceA += 1;
      else if (asNum(rb.position) < asNum(ra.position)) raceB += 1;
    }
    teammates.push({
      constructorId: cid,
      constructorName: constructorAgg.get(cid)?.constructorName ?? cid,
      a: mA.ref,
      b: mB.ref,
      qualiA, qualiB, qualiCompared,
      raceA, raceB, raceCompared,
    });
  }
  teammates.sort((x, y) => y.raceCompared - x.raceCompared);

  const medianOf = (xs: number[]): number | null => {
    if (xs.length === 0) return null;
    const s = [...xs].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? (s[mid] ?? null) : ((s[mid - 1] ?? 0) + (s[mid] ?? 0)) / 2;
  };

  return {
    season,
    racesCount: resultsByRound.size,
    qualiRacesCount: qualiByRound.size,
    drivers: [...driverAgg.values()]
      .map((a) => ({
        driver: a.driver,
        starts: a.starts,
        wins: a.wins,
        podiums: a.podiums,
        poles: a.poles,
        finishes: a.finishes,
        dnf: a.dnf,
        points: a.points,
        bestFinish: a.bestFinish,
        avgFinish: a.starts ? a.finishSum / a.starts : null,
        avgGrid: a.gridCount ? a.gridSum / a.gridCount : null,
      }))
      .sort((x, y) => y.points - x.points || y.wins - x.wins),
    teammates,
    constructors: [...constructorAgg.values()]
      .map((c) => ({
        constructorId: c.constructorId,
        constructorName: c.constructorName,
        starts: c.starts,
        wins: c.wins,
        podiums: c.podiums,
        poles: c.poles,
        dnf: c.dnf,
        medianQualiGapPct: medianOf(c.qualiGapPcts),
        qualiSamples: c.qualiGapPcts.length,
      }))
      .sort((x, y) => {
        const gx = x.medianQualiGapPct ?? Number.POSITIVE_INFINITY;
        const gy = y.medianQualiGapPct ?? Number.POSITIVE_INFINITY;
        return gx - gy;
      }),
  };
}




type CalendarBundle = { season: number; weekends: (RaceMeta & { sessions: { name: string; startUtc: string }[] })[] };
type DriverProfileBundle = { driverId: string; code: string; name: string; nationality: string; dateOfBirth: string; entries: number; wins: number; podiums: number; fastestLaps: number; p1Starts: number; sprintWins: number; titles: number; titleSeasons: number[]; seasons: number[]; teams: { constructorId: string; name: string }[] };
type ConstructorProfileBundle = { constructorId: string; name: string; nationality: string; carEntries: number; wins: number; carPodiums: number; seasons: number[] };

async function fetchCalendar(season: number, signal: AbortSignal): Promise<CalendarBundle> {
  const page = await fetchJson(`${season}.json?limit=100`, signal);
  const order: [string, string][] = [
    ["FirstPractice", "Practice 1"],
    ["SecondPractice", "Practice 2"],
    ["ThirdPractice", "Practice 3"],
    ["SprintQualifying", "Sprint qualifying"],
    ["Sprint", "Sprint"],
    ["Qualifying", "Qualifying"],
  ];
  const weekends = racesOf(page).map((race) => {
    const sessions: { name: string; startUtc: string }[] = [];
    for (const [key, name] of order) {
      const slot = asObj(race[key]);
      const date = asStr(slot.date);
      const time = asStr(slot.time);
      // Date-only entries (most pre-2000s sessions) have no real start
      // time; inventing midnight UTC showed a fake 06:30 Myanmar start.
      if (date && time) sessions.push({ name, startUtc: `${date}T${time}` });
    }
    const raceDate = asStr(race.date);
    const raceTime = asStr(race.time);
    if (raceDate && raceTime) sessions.push({ name: "Race", startUtc: `${raceDate}T${raceTime}` });
    sessions.sort((a, b) => a.startUtc.localeCompare(b.startUtc));
    return { ...raceMetaOf(race), sessions };
  });
  return { season, weekends };
}

/** MRData.total for a list endpoint (limit=1 keeps payloads tiny). */
async function totalOf(path: string, signal: AbortSignal): Promise<number> {
  // fetchJson already queues, backs off on 429 and retries; a second
  // retry loop here would multiply requests against the rate limit.
  // 404 = endpoint does not exist (e.g. sprint/1 totals).
  try {
    const page = await fetchJson(`${path}?limit=1`, signal);
    return asNum(asObj(page.MRData).total);
  } catch {
    return 0;
  }
}

async function fetchDriverProfile(
  driverId: string,
  signal: AbortSignal,
): Promise<DriverProfileBundle> {
  const base = `drivers/${encodeURIComponent(driverId)}`;
  const infoPage = await fetchJson(`${base}.json?limit=1`, signal);
  const info = asArr(asObj(asObj(infoPage.MRData).DriverTable).Drivers)[0];
  if (!info) throw new Error(`No driver ${driverId}`);
  // Totals endpoints, verified 2026-12-24 (Hamilton: 403/106/70/105/1).
  // Podiums = P1+P2+P3 result totals. Sequential + small delay: Jolpica
  // rate-limits bursts from shared IPs; the bundle is cached afterwards.
  const totalPaths = [
    `${base}/results.json`,
    `${base}/results/1.json`,
    `${base}/results/2.json`,
    `${base}/results/3.json`,
    `${base}/fastest/1/results.json`,
    `${base}/grid/1/results.json`,
  ];
  const totals: number[] = [];
  for (let i = 0; i < totalPaths.length; i += 3) {
    totals.push(...await Promise.all(totalPaths.slice(i, i + 3).map((path) => totalOf(path, signal))));
    await sleep(60);
  }
  totals.push(0); // sprint wins: no totals endpoint in Jolpica (404 verified)
  const [entries = 0, wins = 0, p2 = 0, p3 = 0, fastestLaps = 0, p1Starts = 0, sprintWins = 0] =
    totals;
  const seasonsPage = await fetchJson(`${base}/seasons.json?limit=100`, signal).catch((): Json => ({}));
  const seasons = asArr(asObj(asObj(seasonsPage.MRData).SeasonTable).Seasons)
    .map((s) => asNum(s.season))
    .filter((y) => y > 0)
    .sort((a, b) => a - b);
  const teamsPage = await fetchJson(`${base}/constructors.json?limit=100`, signal).catch((): Json => ({}));
  const teams = asArr(asObj(asObj(teamsPage.MRData).ConstructorTable).Constructors).map((c) => ({
    constructorId: asStr(c.constructorId),
    name: asStr(c.name),
  }));
  // Titles: final standings P1 per season raced (driverstandings/1 total is
  // rounds led, NOT titles — verified). Sequential, cached in the bundle.
  const titleSeasons: number[] = [];
  for (let i = 0; i < seasons.length; i += 4) {
    await Promise.all(seasons.slice(i, i + 4).map(async (year) => {
      try {
        const page = await fetchJson(`${year}/driverstandings.json?limit=1`, signal);
        const lists = asArr(asObj(asObj(page.MRData).StandingsTable).StandingsLists);
        const first = asArr(lists[0]?.DriverStandings)[0];
        if (first && asStr(asObj(first.Driver).driverId) === driverId) titleSeasons.push(year);
      } catch {
        /* skip season on failure; titles may undercount, never overcount */
      }
    }));
    await sleep(80);
  }
  titleSeasons.sort((a, b) => a - b);
  const family = asStr(info.familyName);
  return {
    driverId,
    code: asStr(info.code) || family.slice(0, 3).toUpperCase(),
    name: `${asStr(info.givenName)} ${family}`.trim(),
    nationality: asStr(info.nationality),
    dateOfBirth: asStr(info.dateOfBirth),
    entries,
    wins,
    podiums: wins + p2 + p3,
    fastestLaps,
    p1Starts,
    sprintWins,
    titles: titleSeasons.length,
    titleSeasons,
    seasons,
    teams,
  };
}

async function fetchConstructorProfile(
  constructorId: string,
  signal: AbortSignal,
): Promise<ConstructorProfileBundle> {
  const base = `constructors/${encodeURIComponent(constructorId)}`;
  const infoPage = await fetchJson(`${base}.json?limit=1`, signal);
  const info = asArr(asObj(asObj(infoPage.MRData).ConstructorTable).Constructors)[0];
  if (!info) throw new Error(`No constructor ${constructorId}`);
  const totals: number[] = [];
  for (const path of [
    `${base}/results.json`,
    `${base}/results/1.json`,
    `${base}/results/2.json`,
    `${base}/results/3.json`,
  ]) {
    totals.push(await totalOf(path, signal));
    await sleep(120);
  }
  const [carEntries = 0, wins = 0, p2 = 0, p3 = 0] = totals;
  const seasonsPage = await fetchJson(`${base}/seasons.json?limit=100`, signal).catch((): Json => ({}));
  const seasons = asArr(asObj(asObj(seasonsPage.MRData).SeasonTable).Seasons)
    .map((s) => asNum(s.season))
    .filter((y) => y > 0)
    .sort((a, b) => a - b);
  return {
    constructorId,
    name: asStr(info.name),
    nationality: asStr(info.nationality),
    carEntries,
    wins,
    carPodiums: wins + p2 + p3,
    seasons,
  };
}


// ---------- rooms + leaderboard (standalone: this device only) ----------
// Honest standalone limit: GitHub Pages / Vercel static hosting has no
// backend, so rooms and the leaderboard are stored in this browser's
// localStorage. A room code created here only opens on this device/browser;
// it does not sync to friends' devices (that needs the Space backend or
// another server). Ghost traces, career and laps all stay on-device.

interface LocalRoom { code: string; circuitId: string; circuitName: string; hostName: string; createdAt: string }
interface LocalLap { id: number; circuitId: string; circuitName: string; driverName: string; lapMs: number; roomCode: string | null; trace: string | null; createdAt: string }

function readLocal<T>(key: string, fallback: T): T {
  try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; }
}
function writeLocal(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full */ }
}
const roomsKey = "f1-rooms-v1";
const lapsKey = "f1-laps-v1";

// ---------- client api (same shape the UI used against the server) ----------

const cache = new Map<string, { data: unknown; fetchedAt: string }>();
const loadInFlight = new Map<string, Promise<unknown>>();

type Loaded<T> = T & { fetchedAt: string; status: RefreshStatus };

async function load<T>(
  key: string,
  force: boolean,
  fetcher: (signal: AbortSignal) => Promise<T>,
  callerSignal?: AbortSignal,
): Promise<Loaded<T>> {
  const hit = cache.get(key);
  if (hit && !force) {
    return { ...(hit.data as object), fetchedAt: hit.fetchedAt,
      status: { state: "ok", lastSuccessAt: hit.fetchedAt } as RefreshStatus } as Loaded<T>;
  }
  // Dedupe concurrent identical bundle loads (several tabs ask for the
  // same season/race bundle at once; each duplicate used to refetch).
  // A force refresh joining an in-flight load still gets fresh data:
  // the JSON cache is cleared, so paths not yet fetched refetch.
  if (force) jsonCache.clear(); // explicit refresh must really refetch
  const flying = loadInFlight.get(key) as Promise<Loaded<T>> | undefined;
  if (flying) return raceAbort(flying, callerSignal);
  const ctl = new AbortController();
  let deadlineFired = false;
  const onCallerAbort = () => ctl.abort();
  if (callerSignal?.aborted) ctl.abort();
  else callerSignal?.addEventListener("abort", onCallerAbort, { once: true });
  const timer = setTimeout(() => {
    deadlineFired = true;
    ctl.abort();
  }, LOAD_DEADLINE_MS);
  const promise = (async (): Promise<Loaded<T>> => {
    try {
      const data = await fetcher(ctl.signal);
      const fetchedAt = new Date().toISOString();
      cache.set(key, { data, fetchedAt });
      return { ...(data as object), fetchedAt,
        status: { state: "ok", lastSuccessAt: fetchedAt } as RefreshStatus } as Loaded<T>;
    } catch (err) {
      if (hit) {
        // Stale bundle with its real fetchedAt beats an error tab;
        // the masthead labels it stale instead of pretending fresh.
        return { ...(hit.data as object), fetchedAt: hit.fetchedAt,
          status: { state: "ok", lastSuccessAt: hit.fetchedAt } as RefreshStatus } as Loaded<T>;
      }
      if (deadlineFired) {
        throw new ApiError("timeout", `Loading ${key} timed out after ${LOAD_DEADLINE_MS / 1000}s`);
      }
      throw err;
    } finally {
      clearTimeout(timer);
      callerSignal?.removeEventListener("abort", onCallerAbort);
    }
  })();
  loadInFlight.set(key, promise);
  try {
    return await promise;
  } finally {
    loadInFlight.delete(key);
  }
}

export const api = {
  getSeason: (args: { season: number; force?: boolean; signal?: AbortSignal }) =>
    load(`season:${args.season}`, !!args.force, (sig) => fetchSeason(args.season, sig), args.signal),
  getRace: (args: { season: number; round: number; force?: boolean; signal?: AbortSignal }) =>
    load(`race:${args.season}:${args.round}`, !!args.force, (sig) => fetchRace(args.season, args.round, sig), args.signal),
  getSeasonAnalysis: (args: { season: number; force?: boolean; signal?: AbortSignal }) =>
    load(`season-analysis:${args.season}`, !!args.force, (sig) => fetchSeasonAnalysis(args.season, sig), args.signal),
  getSprint: (args: { season: number; round: number; signal?: AbortSignal }) =>
    load(`sprint:${args.season}:${args.round}`, false, (sig) =>
      fetchSprint(args.season, args.round, sig), args.signal,
    ),
  getCalendar: (args: { season: number; force?: boolean; signal?: AbortSignal }) =>
    load(`calendar:${args.season}`, !!args.force, (sig) => fetchCalendar(args.season, sig), args.signal),
  getDriverProfile: (args: { driverId: string; force?: boolean; signal?: AbortSignal }) =>
    load(`driver-profile:${args.driverId}`, !!args.force, (sig) => fetchDriverProfile(args.driverId, sig), args.signal),
  getConstructorProfile: (args: { constructorId: string; force?: boolean; signal?: AbortSignal }) =>
    load(`constructor-profile:${args.constructorId}`, !!args.force, (sig) => fetchConstructorProfile(args.constructorId, sig), args.signal),
  createRoom: async (args: { circuitId: string; circuitName: string; hostName: string }) => {
    const rooms = readLocal<LocalRoom[]>(roomsKey, []);
    const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let attempt = 0; attempt < 20 && !code; attempt++) {
      const cand = Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
      if (!rooms.some((r) => r.code === cand)) code = cand;
    }
    if (!code) throw new Error("Could not create a room code, try again.");
    rooms.push({ code, circuitId: args.circuitId, circuitName: args.circuitName, hostName: args.hostName, createdAt: new Date().toISOString() });
    writeLocal(roomsKey, rooms);
    return { code, circuitId: args.circuitId, circuitName: args.circuitName, hostName: args.hostName };
  },
  getRoom: async (args: { code: string }) => {
    const code = args.code.trim().toUpperCase();
    const room = readLocal<LocalRoom[]>(roomsKey, []).find((r) => r.code === code);
    if (!room) return { found: false, code, circuitId: null as string | null, circuitName: null as string | null, hostName: null as string | null, laps: [] as { id: number; driverName: string; lapMs: number; trace: string | null; createdAt: string }[] };
    const laps = readLocal<LocalLap[]>(lapsKey, []).filter((l) => l.roomCode === code).sort((a, b) => a.lapMs - b.lapMs).slice(0, 50)
      .map((l) => ({ id: l.id, driverName: l.driverName, lapMs: l.lapMs, trace: l.trace, createdAt: l.createdAt }));
    return { found: true, code, circuitId: room.circuitId as string | null, circuitName: room.circuitName as string | null, hostName: room.hostName as string | null, laps };
  },
  submitLap: async (args: { circuitId: string; circuitName: string; driverName: string; lapMs: number; roomCode?: string | null; trace?: string | null }) => {
    const roomCode = args.roomCode ? args.roomCode.trim().toUpperCase() : null;
    if (roomCode && !readLocal<LocalRoom[]>(roomsKey, []).some((r) => r.code === roomCode)) throw new Error(`Room ${roomCode} not found on this device.`);
    const laps = readLocal<LocalLap[]>(lapsKey, []);
    const id = laps.reduce((m, l) => Math.max(m, l.id), 0) + 1;
    laps.push({ id, circuitId: args.circuitId, circuitName: args.circuitName, driverName: args.driverName, lapMs: args.lapMs, roomCode, trace: args.trace ?? null, createdAt: new Date().toISOString() });
    writeLocal(lapsKey, laps.slice(-2000));
    const rank = laps.filter((l) => l.circuitId === args.circuitId && l.lapMs < args.lapMs).length + 1;
    return { id, rank };
  },
  getLeaderboard: async (args: { circuitId: string }) => {
    const all = readLocal<LocalLap[]>(lapsKey, []).sort((a, b) => a.lapMs - b.lapMs);
    const laps = all.filter((l) => l.circuitId === args.circuitId).slice(0, 30)
      .map((l) => ({ id: l.id, driverName: l.driverName, lapMs: l.lapMs, roomCode: l.roomCode, createdAt: l.createdAt }));
    const byCircuit = new Map<string, { circuitName: string; entries: number; bestMs: number; bestDriver: string }>();
    for (const l of all) {
      const cur = byCircuit.get(l.circuitId);
      if (!cur) byCircuit.set(l.circuitId, { circuitName: l.circuitName, entries: 1, bestMs: l.lapMs, bestDriver: l.driverName });
      else cur.entries += 1;
    }
    return { circuitId: args.circuitId, laps, circuits: [...byCircuit.entries()].map(([circuitId, v]) => ({ circuitId, ...v })).sort((a, b) => b.entries - a.entries) };
  },
  latestRace: async (args: { signal?: AbortSignal }) => {
    const page = await fetchJson(
      "current/last/results.json?limit=1",
      args.signal ?? new AbortController().signal,
    );
    const race = racesOf(page)[0];
    if (!race) throw new Error("No completed race found");
    return { season: asNum(race.season), round: asNum(race.round) };
  },
};

export type ApiResponse<T, K extends keyof T> = T[K] extends (...args: never[]) => unknown ? Awaited<ReturnType<T[K]>> : never;
export type ApiRequest<T, K extends keyof T> = T[K] extends (...args: never[]) => unknown ? Parameters<T[K]>[0] : never;
