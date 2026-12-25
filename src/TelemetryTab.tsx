// Telemetry tab: real OpenF1 historical telemetry (2023+, free, no key).
// Speed / throttle / brake / gear / RPM traces for a selected driver+lap,
// optional second-driver overlay, real sector times, real tyre compounds,
// session weather, and engine sound driven by the real RPM trace.
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LineChart, type ChartSeries } from "./charts";
import { EngineSound } from "./audio";
import { fmtLap, median, type Lang, type RaceData } from "./lib";
import { downloadCsv } from "./csv";
import {
  carDataForLap,
  findRaceSession,
  openF1,
  type Of1CarData,
  type Of1Driver,
  type Of1Lap,
  type Of1Pit,
  type Of1Stint,
  type Of1Weather,
} from "./openf1";

const T = {
  en: {
    title: "Telemetry — OpenF1 (real data)",
    note: "Real car telemetry from the free OpenF1 API (historical sessions from 2023, no account or API key). Real-time data around a live session is paid on OpenF1, so this tab covers finished races only. Traces are sampled at about 3.7 Hz.",
    tooOld: "OpenF1 telemetry starts in 2023. Pick a 2023 or later race to see speed traces, sectors and real tyre compounds.",
    loading: "Loading telemetry…",
    noSession: "No OpenF1 race session found for this race.",
    loadError: "Could not load OpenF1 telemetry. The free API is rate-limited — wait a few seconds and retry.",
    retry: "Retry",
    driver: "Driver",
    compare: "Compare with",
    none: "None",
    lap: "Lap",
    fastestLapOf: "Fastest lap",
    speedTrace: "Speed trace (km/h)",
    throttleBrake: "Throttle / brake (%)",
    gearTrace: "Gear",
    rpmTrace: "RPM",
    xLap: "Seconds into lap",
    topSpeed: "Top speed (lap)",
    sectors: "Sector times — selected lap, all drivers",
    sectorsNote: "Real sector times from OpenF1. Purple = fastest sector of this lap across the field.",
    stints: "Tyre stints — real compounds",
    stintsNote: "Real compound and tyre age from OpenF1 (replaces the unknown compound in the Race tab for 2023+ races).",
    compound: "Compound",
    lapsCol: "Laps",
    ageAtStart: "Tyre age at start",
    weather: "Session weather (OpenF1)",
    air: "Air",
    track: "Track",
    humidity: "Humidity",
    rain: "Rainfall",
    wind: "Wind",
    pit: "Pit stops (OpenF1)",
    stopTime: "Stop (s)",
    laneTime: "Lane (s)",
    soundTitle: "Engine sound from real RPM",
    soundNote: "Synthesized sound, but the pitch follows this lap's real RPM and throttle trace from OpenF1 — not an estimate.",
    playLap: "Play lap sound",
    stopSound: "Stop",
    session: "OpenF1 session",
    driversCol: "Driver",
    lapTime: "Lap time",
    speedTrap: "Speed trap",
    compareTitle: "Two-driver compare — distance overlay + delta",
    compareNote: "Distance is integrated from the real speed trace (speed x time), so both laps align by metres around the lap, not by clock time. Delta = time of driver A minus driver B at the same distance: negative means A is ahead. Sector deltas are exact OpenF1 sector times. Braking zones are contiguous brake-on samples, positioned as % of lap distance — sampled at about 3.7 Hz, so edges are approximate.",
    pickCompare: "Pick a second driver above to see the distance overlay, delta trace, exact sector deltas and braking zones.",
    speedVsDistance: "Speed vs lap distance (%)",
    deltaTrace: "Delta A - B (s) vs lap distance (%)",
    sectorDeltas: "Sector deltas (exact)",
    totalDelta: "Lap delta",
    brakingZones: "Braking zones (% of lap distance)",
    zone: "Zone",
    entrySpeed: "Entry speed",
    csv: "Download telemetry CSV",
  },
  my: {
    title: "Telemetry — OpenF1 (ဒေတာအစစ်)",
    note: "Free OpenF1 API မှ ကား telemetry အစစ်ဖြစ်သည် (2023 နောက်ပိုင်း historical session များ၊ account/API key မလို)။ Live session ပတ်ဝန်းကျင် real-time data က OpenF1 တွင် အခကြေးငွေ ဖြစ်သဖြင့် ဒီ tab က ပြီးဆုံးသော ပြိုင်ပွဲများသာ ပြသည်။ Trace များကို ~3.7 Hz ဖြင့် sample လုပ်ထားသည်။",
    tooOld: "OpenF1 telemetry က 2023 မှ စသည်။ Speed trace၊ sector နှင့် tyre compound အစစ်များ ကြည့်ရန် 2023 သို့မဟုတ် နောက်ပိုင်း ပြိုင်ပွဲ ရွေးပါ။",
    loading: "Telemetry ယူနေသည်…",
    noSession: "ဒီပြိုင်ပွဲအတွက် OpenF1 race session မတွေ့ပါ။",
    loadError: "OpenF1 telemetry မရပါ။ Free API က rate limit ရှိသဖြင့် စက္ကန့်အနည်းငယ် စောင့်ပြီး ပြန်ကြိုးစားပါ။",
    retry: "ပြန်ကြိုးစား",
    driver: "Driver",
    compare: "နှိုင်းယှဉ်ရန်",
    none: "မနှိုင်းယှဉ်",
    lap: "Lap",
    fastestLapOf: "အမြန်ဆုံး lap",
    speedTrace: "Speed trace (km/h)",
    throttleBrake: "Throttle / brake (%)",
    gearTrace: "Gear",
    rpmTrace: "RPM",
    xLap: "Lap အတွင်း စက္ကန့်",
    topSpeed: "အမြင့်ဆုံး အရှိန် (lap)",
    sectors: "Sector အချိန်များ — ရွေးထားသော lap၊ driver အားလုံး",
    sectorsNote: "OpenF1 မှ sector အချိန် အစစ်များ။ ခရမ်းရောင် = ဒီ lap တွင် field တစ်ခုလုံး အမြန်ဆုံး sector။",
    stints: "Tyre stint များ — compound အစစ်",
    stintsNote: "OpenF1 မှ compound နှင့် tyre age အစစ်များ (2023+ ပြိုင်ပွဲများတွင် Race tab က မသိ compound အစား ဒါသုံးနိုင်သည်)။",
    compound: "Compound",
    lapsCol: "Lap များ",
    ageAtStart: "အစတွင် tyre age",
    weather: "Session weather (OpenF1)",
    air: "လေ",
    track: "Track",
    humidity: "စိုထိုင်းဆ",
    rain: "မိုး",
    wind: "လေ",
    pit: "Pit stop များ (OpenF1)",
    stopTime: "Stop (s)",
    laneTime: "Lane (s)",
    soundTitle: "RPM အစစ်မှ engine အသံ",
    soundNote: "အသံက synthesize လုပ်ထားခြင်းဖြစ်သော်လည်း pitch က ဒီ lap ၏ RPM နှင့် throttle trace အစစ် (OpenF1) အတိုင်း လိုက်သည် — ခန့်မှန်းချက် မဟုတ်ပါ။",
    playLap: "Lap အသံ ဖွင့်ရန်",
    stopSound: "ရပ်",
    session: "OpenF1 session",
    driversCol: "Driver",
    lapTime: "Lap အချိန်",
    speedTrap: "Speed trap",
    compareTitle: "Two-driver compare — distance overlay + delta",
    compareNote: "Distance is integrated from the real speed trace (speed x time), so both laps align by metres around the lap, not by clock time. Delta = time of driver A minus driver B at the same distance: negative means A is ahead. Sector deltas are exact OpenF1 sector times. Braking zones are contiguous brake-on samples, positioned as % of lap distance — sampled at about 3.7 Hz, so edges are approximate.",
    pickCompare: "Pick a second driver above to see the distance overlay, delta trace, exact sector deltas and braking zones.",
    speedVsDistance: "Speed vs lap distance (%)",
    deltaTrace: "Delta A - B (s) vs lap distance (%)",
    sectorDeltas: "Sector deltas (exact)",
    totalDelta: "Lap delta",
    brakingZones: "Braking zones (% of lap distance)",
    zone: "Zone",
    entrySpeed: "Entry speed",
    csv: "Download telemetry CSV",
  },
} as const;

const COMPOUND_COLORS: Record<string, string> = {
  SOFT: "#e10600",
  MEDIUM: "#ffd12e",
  HARD: "#f2f0ea",
  INTERMEDIATE: "#2fbf71",
  WET: "#3671c6",
};

function tracePoints(data: Of1CarData[], pick: (d: Of1CarData) => number) {
  if (data.length === 0) return [];
  const t0 = new Date(data[0]?.date ?? "").getTime();
  return data.map((d) => ({ x: (new Date(d.date).getTime() - t0) / 1000, y: pick(d) }));
}

interface DistPoint { pct: number; distM: number; timeSec: number; speed: number; throttle: number; brake: number; gear: number; rpm: number }

/**
 * Integrate speed over time to get distance around the lap.
 * Samples start/end mid-lap (first sample up to ~0.3 s after lap start,
 * differing per driver), so anchor to the lap's real start/duration:
 * add the missing head/tail distance and synthetic 0%/100% endpoints.
 * Without this the two drivers' "% of lap" scales drifted ~1% apart,
 * braking zones misaligned by ~50 m and the delta trace peaked at
 * +1.0 s in braking zones while the true lap delta was -0.939 s.
 */
function distancePoints(data: Of1CarData[], lap: Of1Lap | null): DistPoint[] {
  if (data.length === 0) return [];
  const lapStartMs = lap?.date_start ? new Date(lap.date_start).getTime() : NaN;
  const t0 = Number.isFinite(lapStartMs)
    ? lapStartMs
    : new Date(data[0]?.date ?? "").getTime();
  const lapDuration = lap?.lap_duration ?? null;
  const first = data[0] as Of1CarData;
  const last = data[data.length - 1] as Of1CarData;
  const headSec = Math.max(0, (new Date(first.date).getTime() - t0) / 1000);
  const lastSec = (new Date(last.date).getTime() - t0) / 1000;
  const tailSec = lapDuration !== null ? Math.max(0, lapDuration - lastSec) : 0;
  let dist = (first.speed / 3.6) * headSec;
  const raw = data.map((d, i) => {
    const timeSec = (new Date(d.date).getTime() - t0) / 1000;
    if (i > 0) {
      const prev = data[i - 1] as Of1CarData;
      const dt = timeSec - (new Date(prev.date).getTime() - t0) / 1000;
      dist += ((prev.speed + d.speed) / 2 / 3.6) * Math.max(0, dt);
    }
    return { distM: dist, timeSec, speed: d.speed, throttle: d.throttle, brake: d.brake, gear: d.n_gear, rpm: d.rpm };
  });
  const total = dist + (last.speed / 3.6) * tailSec;
  const points = raw.map((r) => ({ ...r, pct: total > 0 ? (r.distM / total) * 100 : 0 }));
  if (lapDuration !== null && total > 0) {
    points.unshift({ pct: 0, distM: 0, timeSec: 0, speed: first.speed, throttle: first.throttle, brake: first.brake, gear: first.n_gear, rpm: first.rpm });
    points.push({ pct: 100, distM: total, timeSec: lapDuration, speed: last.speed, throttle: last.throttle, brake: last.brake, gear: last.n_gear, rpm: last.rpm });
  }
  return points;
}

function timeAtPct(points: DistPoint[], pct: number): number | null {
  if (points.length === 0) return null;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1] as DistPoint;
    const b = points[i] as DistPoint;
    if (b.pct >= pct) {
      const span = b.pct - a.pct;
      const f = span > 0 ? (pct - a.pct) / span : 0;
      return a.timeSec + f * (b.timeSec - a.timeSec);
    }
  }
  return points[points.length - 1]?.timeSec ?? null;
}

interface BrakeZone { startPct: number; endPct: number; entrySpeed: number; minSpeed: number }
function brakingZones(points: DistPoint[]): BrakeZone[] {
  const zones: BrakeZone[] = [];
  let start: DistPoint | null = null;
  let minSpeed = Infinity;
  for (const pt of points) {
    if (pt.brake > 0) {
      if (!start) { start = pt; minSpeed = pt.speed; }
      minSpeed = Math.min(minSpeed, pt.speed);
    } else if (start) {
      zones.push({ startPct: start.pct, endPct: pt.pct, entrySpeed: start.speed, minSpeed });
      start = null;
    }
  }
  if (start) {
    const last = points[points.length - 1] as DistPoint;
    zones.push({ startPct: start.pct, endPct: last.pct, entrySpeed: start.speed, minSpeed });
  }
  return zones.filter((z) => z.endPct - z.startPct > 0.05);
}

export function TelemetryTab({ race, lang }: { race: RaceData; lang: Lang }) {
  const t = T[lang];
  const { season, date, locality, country } = race.race;

  const sessionQ = useQuery({
    queryKey: ["openf1-session", season, date],
    queryFn: () => findRaceSession(season, date, locality, country),
    enabled: season >= 2023,
    staleTime: Infinity,
  });
  const session = sessionQ.data ?? null;
  const sk = session?.session_key;

  const bundleQ = useQuery({
    queryKey: ["openf1-bundle", sk],
    enabled: sk !== undefined,
    staleTime: Infinity,
    queryFn: async () => {
      const [drivers, laps, stints, weather, pits] = await Promise.all([
        openF1<Of1Driver>(`drivers?session_key=${sk}`),
        openF1<Of1Lap>(`laps?session_key=${sk}`),
        openF1<Of1Stint>(`stints?session_key=${sk}`),
        openF1<Of1Weather>(`weather?session_key=${sk}`),
        openF1<Of1Pit>(`pit?session_key=${sk}`),
      ]);
      return { drivers, laps, stints, weather, pits };
    },
  });
  const bundle = bundleQ.data;

  const winnerCode = race.results[0]?.driver.code;
  const runnerUpCode = race.results[1]?.driver.code;
  const [driverNum, setDriverNum] = useState<number | null>(null);
  const [compareNum, setCompareNum] = useState<number | null>(null);
  const [lapNum, setLapNum] = useState<number | null>(null);

  const driverByNum = useMemo(() => {
    const m = new Map<number, Of1Driver>();
    for (const d of bundle?.drivers ?? []) m.set(d.driver_number, d);
    return m;
  }, [bundle]);

  const activeDriver =
    driverNum ??
    bundle?.drivers.find((d) => d.name_acronym === winnerCode)?.driver_number ??
    bundle?.drivers[0]?.driver_number ??
    null;

  const lapsOf = (num: number | null) =>
    (bundle?.laps ?? [])
      .filter((l) => l.driver_number === num && l.lap_duration !== null)
      .sort((a, b) => a.lap_number - b.lap_number);
  const myLaps = lapsOf(activeDriver);
  const fastest = myLaps.reduce<Of1Lap | null>(
    (best, l) => (best === null || (l.lap_duration ?? 1e9) < (best.lap_duration ?? 1e9) ? l : best),
    null,
  );
  const activeLapNum = lapNum ?? fastest?.lap_number ?? myLaps[0]?.lap_number ?? null;
  const activeLap = myLaps.find((l) => l.lap_number === activeLapNum) ?? null;
  const effectiveCompareNum =
    compareNum ??
    bundle?.drivers.find((d) => d.name_acronym === runnerUpCode && d.driver_number !== activeDriver)
      ?.driver_number ??
    null;
  const compareLap =
    effectiveCompareNum !== null
      ? lapsOf(effectiveCompareNum).find((l) => l.lap_number === activeLapNum) ??
        lapsOf(effectiveCompareNum).reduce<Of1Lap | null>(
          (best, l) => (best === null || (l.lap_duration ?? 1e9) < (best.lap_duration ?? 1e9) ? l : best),
          null,
        )
      : null;

  const carQ = useQuery({
    queryKey: ["openf1-car", sk, activeDriver, activeLapNum],
    enabled: sk !== undefined && activeDriver !== null && activeLap !== null,
    staleTime: Infinity,
    queryFn: () => carDataForLap(sk as number, activeDriver as number, activeLap as Of1Lap),
  });
  const compareCarQ = useQuery({
    queryKey: ["openf1-car", sk, effectiveCompareNum, compareLap?.lap_number],
    enabled: sk !== undefined && effectiveCompareNum !== null && compareLap !== null,
    staleTime: Infinity,
    queryFn: () => carDataForLap(sk as number, effectiveCompareNum as number, compareLap as Of1Lap),
  });

  // Engine sound from the real RPM trace.
  const engineRef = useRef<EngineSound | null>(null);
  const playRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const stopSound = () => {
    if (playRef.current !== null) cancelAnimationFrame(playRef.current);
    playRef.current = null;
    engineRef.current?.stop();
    setPlaying(false);
  };
  useEffect(() => () => { stopSound(); engineRef.current?.dispose(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const playLapSound = () => {
    const data = carQ.data ?? [];
    if (data.length === 0) return;
    if (!engineRef.current) engineRef.current = new EngineSound();
    const engine = engineRef.current;
    engine.start();
    setPlaying(true);
    const t0 = new Date(data[0]?.date ?? "").getTime();
    const started = performance.now();
    const step = () => {
      const elapsed = (performance.now() - started) / 1000;
      let cur: Of1CarData | undefined;
      for (const d of data) {
        if ((new Date(d.date).getTime() - t0) / 1000 <= elapsed) cur = d;
        else break;
      }
      if (!cur || elapsed > (activeLap?.lap_duration ?? 0) + 0.5) {
        stopSound();
        return;
      }
      engine.setDrive({
        rpm: cur.rpm,
        gear: cur.n_gear,
        throttle: cur.throttle / 100,
        replaySpeed: 1,
      });
      playRef.current = requestAnimationFrame(step);
    };
    playRef.current = requestAnimationFrame(step);
  };

  if (season < 2023) {
    return (
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-3 max-w-3xl text-[var(--dim)]">{t.tooOld}</p>
      </section>
    );
  }
  if (sessionQ.isPending || (session && bundleQ.isPending)) {
    return <p className="py-10 text-[var(--dim)]">{t.loading}</p>;
  }
  if (sessionQ.isError || bundleQ.isError) {
    return (
      <div className="py-10">
        <p className="text-[var(--dim)]">{t.loadError}</p>
        <button type="button" className="text-link font-bold" onClick={() => { void sessionQ.refetch(); void bundleQ.refetch(); }}>
          {t.retry}
        </button>
      </div>
    );
  }
  if (!session || !bundle) return <p className="py-10 text-[var(--dim)]">{t.noSession}</p>;

  const colorOf = (num: number | null) => {
    const c = num !== null ? driverByNum.get(num)?.team_colour : undefined;
    return c ? `#${c}` : "#f2f0ea";
  };
  const codeOf = (num: number | null) =>
    (num !== null ? driverByNum.get(num)?.name_acronym : undefined) ?? "—";

  const mkSeries = (pick: (d: Of1CarData) => number): ChartSeries[] => {
    const out: ChartSeries[] = [
      { id: "a", code: codeOf(activeDriver), color: colorOf(activeDriver), points: tracePoints(carQ.data ?? [], pick) },
    ];
    if (effectiveCompareNum !== null && (compareCarQ.data?.length ?? 0) > 0) {
      out.push({
        id: "b",
        code: codeOf(effectiveCompareNum),
        color: colorOf(effectiveCompareNum) === colorOf(activeDriver) ? "#f2f0ea" : colorOf(effectiveCompareNum),
        points: tracePoints(compareCarQ.data ?? [], pick),
      });
    }
    return out;
  };
  const topSpeed = Math.max(0, ...(carQ.data ?? []).map((d) => d.speed));
  const distA = distancePoints(carQ.data ?? [], activeLap);
  const distB = distancePoints(compareCarQ.data ?? [], compareLap);
  const deltaPoints =
    distA.length > 0 && distB.length > 0
      ? Array.from({ length: 101 }, (_, pct) => {
          const ta = timeAtPct(distA, pct);
          const tb = timeAtPct(distB, pct);
          return { x: pct, y: ta !== null && tb !== null ? ta - tb : null };
        })
      : [];
  const sectorDelta =
    activeLap && compareLap
      ? [0, 1, 2].map((i) => {
          const a = [activeLap.duration_sector_1, activeLap.duration_sector_2, activeLap.duration_sector_3][i];
          const b = [compareLap.duration_sector_1, compareLap.duration_sector_2, compareLap.duration_sector_3][i];
          return a !== null && a !== undefined && b !== null && b !== undefined ? a - b : null;
        })
      : [];
  const lapDelta =
    activeLap?.lap_duration != null && compareLap?.lap_duration != null
      ? activeLap.lap_duration - compareLap.lap_duration
      : null;
  const zonesA = brakingZones(distA);
  const zonesB = brakingZones(distB);
  const fmtDelta = (v: number | null) =>
    v === null ? "—" : `${v >= 0 ? "+" : "-"}${Math.abs(v).toFixed(3)}`;

  const sectorRows = bundle.laps
    .filter((l) => l.lap_number === activeLapNum && l.lap_duration !== null)
    .sort((a, b) => (a.lap_duration ?? 1e9) - (b.lap_duration ?? 1e9));
  const bestSector = [0, 1, 2].map((i) =>
    Math.min(
      ...sectorRows
        .map((l) => [l.duration_sector_1, l.duration_sector_2, l.duration_sector_3][i] ?? Infinity),
    ),
  );

  const wx = bundle.weather.filter((w) => w.track_temperature > 0);
  const wxFirst = wx[0];
  const stintRows = bundle.stints
    .filter((s) => s.driver_number === activeDriver)
    .sort((a, b) => a.stint_number - b.stint_number);
  const pitRows = bundle.pits
    .filter((p) => p.driver_number === activeDriver)
    .sort((a, b) => a.lap_number - b.lap_number);

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.note}</p>
        <p className="tnum mt-2 text-sm text-[var(--dim)]">
          {t.session}: {session.circuit_short_name} · {session.date_start.slice(0, 10)} · #{session.session_key}
        </p>

        <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="flex flex-col">
            <span className="eyebrow">{t.driver}</span>
            <select
              className="u-select font-bold"
              aria-label={t.driver}
              value={activeDriver ?? ""}
              onChange={(e) => { setDriverNum(Number(e.target.value)); setLapNum(null); stopSound(); }}
            >
              {bundle.drivers.map((d) => (
                <option key={d.driver_number} value={d.driver_number}>
                  {d.name_acronym} — {d.full_name} ({d.team_name})
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col">
            <span className="eyebrow">{t.compare}</span>
            <select
              className="u-select font-bold"
              aria-label={t.compare}
              value={effectiveCompareNum ?? ""}
              onChange={(e) => setCompareNum(e.target.value === "" ? null : Number(e.target.value))}
            >
              <option value="">{t.none}</option>
              {bundle.drivers
                .filter((d) => d.driver_number !== activeDriver)
                .map((d) => (
                  <option key={d.driver_number} value={d.driver_number}>
                    {d.name_acronym} — {d.full_name}
                  </option>
                ))}
            </select>
          </label>
          <label className="flex flex-col">
            <span className="eyebrow">{t.lap}</span>
            <select
              className="u-select tnum font-bold"
              aria-label={t.lap}
              value={activeLapNum ?? ""}
              onChange={(e) => { setLapNum(Number(e.target.value)); stopSound(); }}
            >
              {myLaps.map((l) => (
                <option key={l.lap_number} value={l.lap_number}>
                  {l.lap_number} — {l.lap_duration !== null ? fmtLap(l.lap_duration) : "—"}
                  {fastest && l.lap_number === fastest.lap_number ? ` (${t.fastestLapOf})` : ""}
                </option>
              ))}
            </select>
          </label>
          {activeLap && (
            <p className="tnum flex flex-wrap items-baseline gap-x-4 gap-y-1 pb-1">
              <span className="eyebrow mr-2">{codeOf(activeDriver)} {t.lap} {activeLap.lap_number}</span>
              <span className="text-xl font-bold">
                {activeLap.lap_duration !== null ? fmtLap(activeLap.lap_duration) : "—"}
              </span>
              {topSpeed > 0 && (
                <span className="text-[var(--dim)]">
                  {t.topSpeed} <span className="font-bold text-[var(--text)]">{topSpeed} km/h</span>
                </span>
              )}
              {compareLap && (
                <span className="text-[var(--dim)]">
                  {codeOf(effectiveCompareNum)} {t.lap} {compareLap.lap_number}{" "}
                  <span className="font-bold text-[var(--text)]">
                    {compareLap.lap_duration !== null ? fmtLap(compareLap.lap_duration) : "—"}
                  </span>
                </span>
              )}
            </p>
          )}
        </div>

        {carQ.isPending && <p className="py-6 text-[var(--dim)]">{t.loading}</p>}
        {carQ.isError && <p className="py-6 text-[var(--dim)]">{t.loadError}</p>}
        {(carQ.data?.length ?? 0) > 0 && (
          <div className="mt-4 space-y-8">
            <div>
              <div className="eyebrow">{t.speedTrace}</div>
              <LineChart series={mkSeries((d) => d.speed)} yFormat={(v) => `${Math.round(v)}`} xLabel={t.xLap} ariaLabel={t.speedTrace} height={220} />
            </div>
            <div>
              <div className="eyebrow">{t.throttleBrake}</div>
              <LineChart
                series={[
                  ...mkSeries((d) => d.throttle),
                  { id: "brake", code: "BRK", color: "#e10600", points: tracePoints(carQ.data ?? [], (d) => d.brake) },
                ]}
                yFormat={(v) => `${Math.round(v)}%`}
                xLabel={t.xLap}
                ariaLabel={t.throttleBrake}
                height={160}
              />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className="eyebrow">{t.gearTrace}</div>
                <LineChart series={mkSeries((d) => d.n_gear)} yFormat={(v) => `${Math.round(v)}`} xLabel={t.xLap} ariaLabel={t.gearTrace} height={150} />
              </div>
              <div>
                <div className="eyebrow">{t.rpmTrace}</div>
                <LineChart series={mkSeries((d) => d.rpm)} yFormat={(v) => `${Math.round(v / 1000)}k`} xLabel={t.xLap} ariaLabel={t.rpmTrace} height={150} />
              </div>
            </div>
            <div className="rule pt-3">
              <div className="flex flex-wrap items-center gap-4">
                <span className="eyebrow">{t.soundTitle}</span>
                <button
                  type="button"
                  className="driver-toggle font-bold"
                  aria-pressed={playing}
                  onClick={() => (playing ? stopSound() : playLapSound())}
                >
                  {playing ? t.stopSound : t.playLap}
                </button>
              </div>
              <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.soundNote}</p>
            </div>
          </div>
        )}
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.compareTitle}</h3>
        <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.compareNote}</p>
        {effectiveCompareNum === null || !compareLap ? (
          <p className="mt-3 text-[var(--dim)]">{t.pickCompare}</p>
        ) : (
          <>
            <p className="tnum mt-3">
              <span className="font-bold">{codeOf(activeDriver)}</span> {t.lap} {activeLap?.lap_number}{" "}
              {activeLap?.lap_duration != null ? fmtLap(activeLap.lap_duration) : "—"}
              {"  vs  "}
              <span className="font-bold">{codeOf(effectiveCompareNum)}</span> {t.lap} {compareLap.lap_number}{" "}
              {compareLap.lap_duration != null ? fmtLap(compareLap.lap_duration) : "—"}
              {lapDelta !== null && (
                <span className="ml-3 font-bold" style={{ color: lapDelta < 0 ? "var(--good)" : "var(--accent)" }}>
                  {t.totalDelta} {fmtDelta(lapDelta)}s
                </span>
              )}
            </p>
            {sectorDelta.length === 3 && (
              <div className="mt-3 overflow-x-auto">
                <div className="eyebrow">{t.sectorDeltas} ({codeOf(activeDriver)} − {codeOf(effectiveCompareNum)})</div>
                <table className="timing-table mt-1 text-sm sm:text-base">
                  <thead>
                    <tr><th>S1</th><th className="text-right">S2</th><th className="text-right">S3</th><th className="text-right">{t.totalDelta}</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      {sectorDelta.map((d, i) => (
                        <td key={i} className="tnum text-right font-bold" style={{ color: d !== null && d < 0 ? "var(--good)" : "var(--accent)" }}>
                          {fmtDelta(d)}s
                        </td>
                      ))}
                      <td className="tnum text-right font-bold" style={{ color: lapDelta !== null && lapDelta < 0 ? "var(--good)" : "var(--accent)" }}>
                        {fmtDelta(lapDelta)}s
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            {distA.length > 0 && distB.length > 0 && (
              <div className="mt-5 space-y-8">
                <div>
                  <div className="eyebrow">{t.speedVsDistance}</div>
                  <LineChart
                    series={[
                      { id: "da", code: codeOf(activeDriver), color: colorOf(activeDriver), points: distA.map((d) => ({ x: d.pct, y: d.speed })) },
                      { id: "db", code: codeOf(effectiveCompareNum), color: colorOf(effectiveCompareNum) === colorOf(activeDriver) ? "#f2f0ea" : colorOf(effectiveCompareNum), points: distB.map((d) => ({ x: d.pct, y: d.speed })) },
                    ]}
                    yFormat={(v) => `${Math.round(v)}`}
                    xLabel="% lap"
                    ariaLabel={t.speedVsDistance}
                    height={220}
                  />
                </div>
                <div>
                  <div className="eyebrow">{t.deltaTrace}</div>
                  <LineChart
                    series={[{ id: "delta", code: `${codeOf(activeDriver)}−${codeOf(effectiveCompareNum)}`, color: "#e10600", points: deltaPoints }]}
                    yFormat={(v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}s`}
                    xLabel="% lap"
                    ariaLabel={t.deltaTrace}
                    height={180}
                  />
                </div>
                <div className="grid gap-8 lg:grid-cols-2">
                  {[
                    { code: codeOf(activeDriver), zones: zonesA },
                    { code: codeOf(effectiveCompareNum), zones: zonesB },
                  ].map(({ code, zones }) => (
                    <div key={code}>
                      <div className="eyebrow">{t.brakingZones} — {code} ({zones.length})</div>
                      <div className="overflow-x-auto">
                      <table className="timing-table mt-1 text-sm">
                        <thead>
                          <tr><th>{t.zone}</th><th className="text-right">% lap</th><th className="text-right">{t.entrySpeed}</th><th className="text-right">Min</th></tr>
                        </thead>
                        <tbody>
                          {zones.map((z, i) => (
                            <tr key={i}>
                              <td className="tnum text-[var(--dim)]">{i + 1}</td>
                              <td className="tnum text-right">{z.startPct.toFixed(1)}–{z.endPct.toFixed(1)}%</td>
                              <td className="tnum text-right">{Math.round(z.entrySpeed)} km/h</td>
                              <td className="tnum text-right">{Math.round(z.minSpeed)} km/h</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="text-link font-bold"
                  onClick={() =>
                    downloadCsv(
                      `f1-telemetry-${race.race.season}-${race.race.round}-${codeOf(activeDriver)}-vs-${codeOf(effectiveCompareNum)}.csv`,
                      ["driver", "lap", "distance_pct", "distance_m", "time_sec", "speed_kmh", "throttle_pct", "brake", "gear", "rpm"],
                      [
                        ...distA.map((d) => [codeOf(activeDriver), activeLap?.lap_number ?? "", d.pct.toFixed(2), d.distM.toFixed(1), d.timeSec.toFixed(3), d.speed, d.throttle, d.brake, d.gear, d.rpm]),
                        ...distB.map((d) => [codeOf(effectiveCompareNum), compareLap.lap_number, d.pct.toFixed(2), d.distM.toFixed(1), d.timeSec.toFixed(3), d.speed, d.throttle, d.brake, d.gear, d.rpm]),
                      ],
                    )
                  }
                >
                  {t.csv}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.sectors}</h3>
        <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.sectorsNote}</p>
        <div className="mt-3 overflow-x-auto">
          <table className="timing-table text-sm sm:text-base">
            <thead>
              <tr>
                <th>{t.driversCol}</th>
                <th className="text-right">S1</th>
                <th className="text-right">S2</th>
                <th className="text-right">S3</th>
                <th className="text-right">{t.lapTime}</th>
                <th className="hidden text-right sm:table-cell">{t.speedTrap}</th>
              </tr>
            </thead>
            <tbody>
              {sectorRows.map((l) => {
                const secs = [l.duration_sector_1, l.duration_sector_2, l.duration_sector_3];
                return (
                  <tr key={l.driver_number} style={l.driver_number === activeDriver ? { background: "var(--panel-2)" } : undefined}>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="team-bar" style={{ background: colorOf(l.driver_number) }} />
                        <span className="font-bold">{codeOf(l.driver_number)}</span>
                      </span>
                    </td>
                    {secs.map((s, i) => (
                      <td
                        key={i}
                        className="tnum text-right"
                        style={s !== null && s === bestSector[i] ? { color: "#b388ff", fontWeight: 700 } : undefined}
                      >
                        {s !== null ? s.toFixed(3) : "—"}
                      </td>
                    ))}
                    <td className="tnum text-right font-bold">
                      {l.lap_duration !== null ? fmtLap(l.lap_duration) : "—"}
                    </td>
                    <td className="tnum hidden text-right text-[var(--dim)] sm:table-cell">
                      {l.st_speed !== null ? `${l.st_speed} km/h` : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="serif text-2xl font-bold">{t.stints} — {codeOf(activeDriver)}</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">{t.stintsNote}</p>
          <div className="overflow-x-auto">
          <table className="timing-table mt-3 text-sm sm:text-base">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.compound}</th>
                <th className="text-right">{t.lapsCol}</th>
                <th className="text-right">{t.ageAtStart}</th>
              </tr>
            </thead>
            <tbody>
              {stintRows.map((s) => (
                <tr key={s.stint_number}>
                  <td className="tnum text-[var(--dim)]">{s.stint_number}</td>
                  <td>
                    <span className="flex items-center gap-2 font-bold">
                      <span
                        className="inline-block h-3.5 w-3.5 flex-none rounded-full border"
                        style={{ background: COMPOUND_COLORS[s.compound] ?? "#8a8d8f", borderColor: "var(--border)" }}
                      />
                      {s.compound}
                    </span>
                  </td>
                  <td className="tnum text-right">{s.lap_start}–{s.lap_end}</td>
                  <td className="tnum text-right">{s.tyre_age_at_start}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {pitRows.length > 0 && (
            <>
              <div className="eyebrow mt-6">{t.pit}</div>
              <div className="overflow-x-auto">
              <table className="timing-table mt-2 text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="text-right">{t.lap}</th>
                    <th className="text-right">{t.stopTime}</th>
                    <th className="text-right">{t.laneTime}</th>
                  </tr>
                </thead>
                <tbody>
                  {pitRows.map((p, i) => (
                    <tr key={i}>
                      <td className="tnum text-right">{p.lap_number}</td>
                      <td className="tnum text-right font-bold">{p.stop_duration?.toFixed(1) ?? "—"}</td>
                      <td className="tnum text-right">{p.lane_duration?.toFixed(3) ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </>
          )}
        </div>
        <div>
          <h3 className="serif text-2xl font-bold">{t.weather}</h3>
          {wxFirst ? (
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4">
              {[
                [t.air, `${wxFirst.air_temperature.toFixed(1)} °C`],
                [t.track, `${wxFirst.track_temperature.toFixed(1)} °C`],
                [t.humidity, `${wxFirst.humidity.toFixed(0)}%`],
                [t.rain, `${Math.max(...wx.map((w) => w.rainfall)) > 0 ? "yes" : "no"}`],
                [t.wind, `${(median(wx.map((w) => w.wind_speed)) ?? 0).toFixed(1)} m/s`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd className="tnum text-xl font-bold sm:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-[var(--dim)]">—</p>
          )}
        </div>
      </section>
    </div>
  );
}
