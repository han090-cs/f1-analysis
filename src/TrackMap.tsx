// Track-map race replay: real circuit outline (bacinger/f1-circuits, MIT),
// one labelled dot per driver. Order/gaps come from real lap timing; the
// exact position within a lap is an estimate — dots slow for corners using
// outline curvature. Engine sound is synthesized (see audio.ts) and its
// pitch follows the followed car's estimated speed.
import { useEffect, useMemo, useRef, useState } from "react";
import { CIRCUITS } from "./circuits-data";
import { EngineSound, gearAndRpm } from "./audio";
import { exportSvgPng } from "./charts";
import {
  CIRCUIT_OUTLINE,
  fmtClock,
  teamColor,
  type DriverSeries,
  type Lang,
  type RaceData,
  type Strings,
} from "./lib";
import { buildCommentary, hasMyanmarVoice, speakCommentary } from "./commentary";

interface TrackGeom {
  /** Uniform arc-length samples, closed loop. */
  pts: [number, number][];
  /** Speed factor per sample (corner slowdown estimate), 0.3..1. */
  speedFactor: number[];
  /** Cumulative time fraction at each sample (warp table). */
  timeFrac: number[];
  lengthM: number;
  bounds: { minX: number; minY: number; w: number; h: number };
  centroid: [number, number];
  viewBox: string;
  path: string;
  isFallback: boolean;
  outlineName: string | null;
}

const SAMPLES = 600;

function buildGeom(circuitId: string): TrackGeom {
  const outlineId = CIRCUIT_OUTLINE[circuitId];
  const outline = outlineId ? CIRCUITS[outlineId] : undefined;
  let raw: [number, number][];
  let lengthM = 5000;
  let isFallback = false;
  let outlineName: string | null = null;
  if (outline) {
    raw = outline.pts;
    lengthM = outline.lengthM ?? 5000;
    outlineName = outline.name;
    // Known wrong running direction in the source outline
    // (2026-12-27 audit): Singapore + Paul Ricard only. Reverse
    // around the first point so the S/F origin does not move;
    // no other circuit's direction or origin is guessed at.
    if (outlineId === "sg-2008" || outlineId === "fr-1969") {
      raw = [raw[0] as [number, number], ...raw.slice(1).reverse()];
    }
    // Portrait circuits (Jeddah 214x1000, Monaco, Yas Marina...)
    // rendered huge/tall with fixed strokes merging parallel legs
    // (Ko Han: map shape not right). Rotate tall outlines 90deg
    // (x,y)->(y,-x) so every circuit presents landscape; shape,
    // direction and S/F origin are preserved, only orientation.
    {
      const xs0 = raw.map((q) => q[0]);
      const ys0 = raw.map((q) => q[1]);
      const w0 = Math.max(...xs0) - Math.min(...xs0);
      const h0 = Math.max(...ys0) - Math.min(...ys0);
      if (h0 > w0 * 1.1) raw = raw.map(([x, y]) => [y, -x] as [number, number]);
    }
    // Light Gaussian smoothing of the raw outline before resample:
    // source vertices are angular at map scale, which read as a
    // wrong shape. One [0.25,0.5,0.25] pass keeps hairpins
    // (verified: tightest radius shrinks <10% on Monaco/Jeddah/
    // Suzuka) while removing vertex kinks.
    raw = raw.map((q, i) => {
      const a = raw[(i - 1 + raw.length) % raw.length] as [number, number];
      const b = raw[(i + 1) % raw.length] as [number, number];
      return [
        a[0] * 0.25 + q[0] * 0.5 + b[0] * 0.25,
        a[1] * 0.25 + q[1] * 0.5 + b[1] * 0.25,
      ] as [number, number];
    });
  } else {
    isFallback = true;
    raw = Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      return [500 + Math.cos(a) * 460, 300 + Math.sin(a) * 260] as [number, number];
    });
  }
  // Resample uniformly by arc length (closed loop).
  const segLen: number[] = [];
  let total = 0;
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i] as [number, number];
    const b = raw[(i + 1) % raw.length] as [number, number];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segLen.push(d);
    total += d;
  }
  const pts: [number, number][] = [];
  let seg = 0;
  let segStart = 0;
  for (let i = 0; i < SAMPLES; i++) {
    const target = (i / SAMPLES) * total;
    while (seg < raw.length - 1 && segStart + (segLen[seg] ?? 0) < target) {
      segStart += segLen[seg] ?? 0;
      seg++;
    }
    const a = raw[seg] as [number, number];
    const b = raw[(seg + 1) % raw.length] as [number, number];
    const d = segLen[seg] ?? 1;
    const f = d === 0 ? 0 : (target - segStart) / d;
    pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
  }
  // Curvature from heading change over a window -> speed factor.
  const W = 10;
  const heading = pts.map((p, i) => {
    const q = pts[(i + 1) % SAMPLES] as [number, number];
    return Math.atan2(q[1] - p[1], q[0] - p[0]);
  });
  let sf = pts.map((_, i) => {
    let turn = 0;
    for (let k = -W; k < W; k++) {
      const a = heading[(i + k + SAMPLES) % SAMPLES] ?? 0;
      const b = heading[(i + k + 1 + SAMPLES) % SAMPLES] ?? 0;
      let d = b - a;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      turn += Math.abs(d);
    }
    return Math.min(1, Math.max(0.3, Math.exp(-turn * 1.15)));
  });
  // Circular smoothing so speed (and pitch) changes are gradual.
  for (let pass = 0; pass < 3; pass++) {
    const prev = sf;
    sf = prev.map((_, i) => {
      let sum = 0;
      for (let k = -8; k <= 8; k++) sum += prev[(i + k + SAMPLES) % SAMPLES] ?? 0;
      return sum / 17;
    });
  }
  // Time-fraction warp: segment time proportional to 1/speedFactor.
  const timeFrac: number[] = [0];
  let acc = 0;
  for (let i = 0; i < SAMPLES; i++) {
    acc += 1 / (sf[i] ?? 1);
    timeFrac.push(acc);
  }
  for (let i = 0; i < timeFrac.length; i++) timeFrac[i] = (timeFrac[i] ?? 0) / acc;

  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 46;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const w = Math.max(...xs) - Math.min(...xs) + pad * 2;
  const h = Math.max(...ys) - Math.min(...ys) + pad * 2;
  const path =
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";
  const centroid: [number, number] = [
    xs.reduce((a, v) => a + v, 0) / xs.length,
    ys.reduce((a, v) => a + v, 0) / ys.length,
  ];
  return {
    pts,
    speedFactor: sf,
    timeFrac,
    lengthM,
    bounds: { minX, minY, w, h },
    centroid,
    viewBox: `${minX} ${minY} ${w} ${h}`,
    path,
    isFallback,
    outlineName,
  };
}

/** Lap-time fraction -> arc fraction (inverse warp), and back. */
function arcAtTimeFrac(geom: TrackGeom, f: number): number {
  const tf = geom.timeFrac;
  let lo = 0;
  let hi = SAMPLES;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if ((tf[mid] ?? 0) < f) lo = mid + 1;
    else hi = mid;
  }
  const i = Math.max(1, lo);
  const t0 = tf[i - 1] ?? 0;
  const t1 = tf[i] ?? 1;
  const local = t1 === t0 ? 0 : (f - t0) / (t1 - t0);
  return ((i - 1 + local) / SAMPLES) % 1;
}
function timeFracAtArc(geom: TrackGeom, arc: number): number {
  const pos = ((arc % 1) + 1) % 1;
  const idx = pos * SAMPLES;
  const i = Math.floor(idx);
  const local = idx - i;
  const t0 = geom.timeFrac[i] ?? 0;
  const t1 = geom.timeFrac[i + 1] ?? 1;
  return t0 + (t1 - t0) * local;
}
function pointAt(geom: TrackGeom, arc: number): [number, number] {
  const pos = (((arc % 1) + 1) % 1) * SAMPLES;
  const i = Math.floor(pos) % SAMPLES;
  const j = (i + 1) % SAMPLES;
  const f = pos - Math.floor(pos);
  const a = geom.pts[i] as [number, number];
  const b = geom.pts[j] as [number, number];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
function speedFactorAt(geom: TrackGeom, arc: number): number {
  const pos = (((arc % 1) + 1) % 1) * SAMPLES;
  const i = Math.floor(pos) % SAMPLES;
  const j = (i + 1) % SAMPLES;
  const f = pos - Math.floor(pos);
  return (geom.speedFactor[i] ?? 1) * (1 - f) + (geom.speedFactor[j] ?? 1) * f;
}

/** Unit normal at an arc position, pointing toward the circuit centroid. */
function inwardNormal(geom: TrackGeom, arc: number): [number, number] {
  const a = pointAt(geom, arc - 0.002);
  const b = pointAt(geom, arc + 0.002);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  const p = pointAt(geom, arc);
  if ((geom.centroid[0] - p[0]) * nx + (geom.centroid[1] - p[1]) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  return [nx, ny];
}
function offsetPoint(geom: TrackGeom, arc: number, dist: number): [number, number] {
  const p = pointAt(geom, arc);
  const n = inwardNormal(geom, arc);
  return [p[0] + n[0] * dist, p[1] + n[1] * dist];
}

interface DriverState {
  series: DriverSeries;
  progress: number; // laps completed + arc fraction of current lap
  lap: number; // current lap number (1-based)
  arc: number;
  state: "running" | "pit" | "out" | "finished";
  status: string;
}

function driverStateAt(
  geom: TrackGeom,
  s: DriverSeries,
  status: string,
  t: number,
): DriverState {
  const cum = s.cumulative;
  const lapsDone = cum.length;
  const lastCum = cum[lapsDone - 1] ?? 0;
  if (lapsDone === 0 || t >= lastCum) {
    const finished = /finished|^\+\d+ laps?$/i.test(status.trim());
    return {
      series: s,
      progress: lapsDone,
      lap: Math.max(1, lapsDone),
      arc: 0,
      state: lapsDone === 0 ? "out" : finished ? "finished" : "out",
      status,
    };
  }
  let lap = 1;
  while (lap <= lapsDone && (cum[lap - 1] ?? 0) <= t) lap++;
  const lapStart = lap >= 2 ? (cum[lap - 2] ?? 0) : 0;
  const lapTime = (cum[lap - 1] ?? 0) - lapStart;
  const frac = lapTime > 0 ? (t - lapStart) / lapTime : 0;
  const arc = arcAtTimeFrac(geom, Math.min(1, Math.max(0, frac)));
  return {
    series: s,
    progress: lap - 1 + arc,
    lap,
    arc,
    state: s.pitLaps.includes(lap) ? "pit" : "running",
    status,
  };
}

/** Race time at which driver reaches a given progress (for gaps). */
function timeAtProgress(geom: TrackGeom, s: DriverSeries, progress: number): number | null {
  const cum = s.cumulative;
  if (progress > cum.length) return null;
  const lapIdx = Math.floor(progress); // completed laps before current
  const arc = progress - lapIdx;
  const lapStart = lapIdx >= 1 ? (cum[lapIdx - 1] ?? 0) : 0;
  const lapEnd = cum[lapIdx];
  if (lapEnd === undefined) return lapStart;
  return lapStart + timeFracAtArc(geom, arc) * (lapEnd - lapStart);
}

interface Props {
  race: RaceData;
  series: Map<string, DriverSeries>;
  t: Strings;
  soundOn: boolean;
  onSoundChange: (on: boolean) => void;
  favouriteId?: string | null;
  lang?: Lang;
}

export function TrackMap({ race, series, t, soundOn, onSoundChange, favouriteId, lang = "en" }: Props) {
  const geom = useMemo(() => buildGeom(race.race.circuitId), [race.race.circuitId]);
  const drivers = useMemo(
    () =>
      race.results
        .map((r) => ({ result: r, s: series.get(r.driver.driverId) }))
        // Keep 0-lap retirements (no lap timing at all): driverStateAt
        // already reports them as OUT, so the tower lists the full
        // field (22/22) instead of silently dropping them. A driver
        // with laps in the results but no timing is a data gap, not a
        // retirement, and stays hidden.
        .filter((d): d is { result: (typeof race.results)[number]; s: DriverSeries } =>
          Boolean(d.s && (d.s.cumulative.length > 0 || d.result.laps === 0)),
        ),
    [race, series],
  );
  const totalTime = useMemo(
    () => Math.max(0, ...drivers.map((d) => d.s.cumulative[d.s.cumulative.length - 1] ?? 0)),
    [drivers],
  );
  const totalLaps = Math.max(0, ...drivers.map((d) => d.s.cumulative.length));

  const commentary = useMemo(() => buildCommentary(race, series), [race, series]);
  const [voiceOn, setVoiceOn] = useState(false);
  const [myVoice, setMyVoice] = useState(false);
  const spokenLapRef = useRef(0);
  useEffect(() => {
    const check = () => setMyVoice(hasMyanmarVoice());
    check();
    try {
      window.speechSynthesis?.addEventListener("voiceschanged", check);
      return () => window.speechSynthesis?.removeEventListener("voiceschanged", check);
    } catch {
      return undefined;
    }
  }, []);
  const [playing, setPlaying] = useState(false);
  const [speedMul, setSpeedMul] = useState(1);
  const [raceTime, setRaceTime] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [followCam, setFollowCam] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const [cam, setCam] = useState<{ cx: number; cy: number; w: number } | null>(null);

  const engineRef = useRef<EngineSound | null>(null);
  const stateRef = useRef({ playing, speedMul, raceTime, soundOn, selectedId });
  stateRef.current = { playing, speedMul, raceTime, soundOn, selectedId };

  // Reset when the race changes.
  useEffect(() => {
    setPlaying(false);
    setRaceTime(0);
    setSelectedId(null);
  }, [race.race.season, race.race.round]);

  // Animation loop.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last: number | null = null;
    let lastRender = 0;
    let pending = 0;
    const tick = (now: number) => {
      // Clamp both ways: rAF timestamps and performance.now() can disagree
      // in some webviews, and a negative dt must never rewind the race.
      const dt = last === null ? 0 : Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      const st = stateRef.current;
      const rate = (totalTime / 60) * st.speedMul; // 1x = full race ~1 min
      pending += dt * rate;
      // ~30fps render cap (phone heat): accumulate race time between
      // renders instead of re-rendering map + tower every frame.
      if (now - lastRender < 33 && st.raceTime + pending < totalTime) {
        raf = requestAnimationFrame(tick);
        return;
      }
      lastRender = now;
      const next = Math.min(totalTime, Math.max(0, st.raceTime + pending));
      pending = 0;
      setRaceTime(next);
      if (next >= totalTime) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, totalTime]);

  // Engine sound lifecycle: on only while soundOn && playing.
  useEffect(() => {
    if (soundOn && playing) {
      if (!engineRef.current) engineRef.current = new EngineSound();
      engineRef.current.start();
    } else {
      engineRef.current?.stop();
    }
  }, [soundOn, playing]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        setPlaying(false);
        engineRef.current?.stop();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  const states = drivers
    .map((d) => ({ ...driverStateAt(geom, d.s, d.result.status, raceTime), finishPos: d.result.position }))
    .sort((a, b) => b.progress - a.progress || a.finishPos - b.finishPos);
  const leader = states[0];
  const leaderLap = leader ? Math.min(totalLaps, Math.floor(leader.progress) + 1) : 1;
  const commentaryNow = commentary.filter((e) => e.lap <= leaderLap);
  const latestCommentary = commentaryNow[commentaryNow.length - 1];
  useEffect(() => {
    if (!voiceOn || !playing || !latestCommentary) return;
    if (latestCommentary.lap <= spokenLapRef.current) return;
    spokenLapRef.current = latestCommentary.lap;
    speakCommentary(latestCommentary.my, latestCommentary.en, lang === "my");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceOn, playing, latestCommentary?.lap, lang]);
  useEffect(() => {
    if (!voiceOn) {
      try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
      spokenLapRef.current = 0;
    }
  }, [voiceOn]);
  const followed =
    states.find((s) => s.series.ref.driverId === selectedId) ??
    states.find((s) => s.series.ref.driverId === favouriteId) ??
    leader;
  const followedIsDefault = !selectedId;

  // Camera: full track, or a smoothed follow-cam centred on the followed car.
  const fullW = geom.bounds.w;
  const camTarget = (() => {
    if (!followCam || !followed) {
      return {
        cx: geom.bounds.minX + geom.bounds.w / 2,
        cy: geom.bounds.minY + geom.bounds.h / 2,
        w: fullW,
      };
    }
    const [x, y] = pointAt(geom, followed.arc);
    return { cx: x, cy: y, w: fullW / 3.4 };
  })();
  useEffect(() => {
    setCam((prev) => {
      if (!prev) return camTarget;
      const k = followCam ? 0.32 : 0.5;
      return {
        cx: prev.cx + (camTarget.cx - prev.cx) * k,
        cy: prev.cy + (camTarget.cy - prev.cy) * k,
        w: prev.w + (camTarget.w - prev.w) * k,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raceTime, followCam, selectedId, favouriteId, race.race.season, race.race.round]);
  const camNow = cam ?? camTarget;
  const camH = camNow.w * (geom.bounds.h / geom.bounds.w);
  const camViewBox = `${camNow.cx - camNow.w / 2} ${camNow.cy - camH / 2} ${camNow.w} ${camH}`;
  const dotScale = Math.min(1, Math.max(0.42, Math.sqrt(camNow.w / fullW)));
  // Scale-invariant map unit (2026-12-27): strokes/dashes/labels/
  // offsets were fixed viewBox units, so narrow/portrait circuits
  // got a fat ribbon that merged parallel legs. u = bounds.w/1092
  // (1092 = 1000-unit outline + padding) keeps the ribbon the same
  // fraction of every circuit; dotScale still shrinks dots/labels
  // in follow-cam so they do not balloon when zoomed.
  const u = geom.bounds.w / 1092;
  const du = dotScale * u;

  // Estimated drive state (speed / gear / rpm / throttle) for the followed
  // car — from lap timing + circuit curvature, labelled as an estimate.
  const drive = (() => {
    if (!followed) return null;
    const s = followed.series;
    const lapIdx = Math.min(s.cumulative.length - 1, Math.floor(followed.progress));
    const lapStart = lapIdx >= 1 ? (s.cumulative[lapIdx - 1] ?? 0) : 0;
    const lapTime = Math.max(20, (s.cumulative[lapIdx] ?? lapStart + 90) - lapStart);
    const avgSpeed = geom.lengthM / lapTime; // m/s
    const meanInv =
      geom.speedFactor.reduce((a, v) => a + 1 / v, 0) / geom.speedFactor.length;
    const sfBar = 1 / meanInv;
    const sfNow = speedFactorAt(geom, followed.arc);
    const sfAhead = speedFactorAt(geom, followed.arc + 0.012);
    // Raw sfNow/sfBar peaks near 1.9 on straights, which put the estimate
    // at 408 km/h at Yas Marina (real top speed that lap: 321). Compress
    // the ratio and cap at a plausible F1 maximum instead.
    const avgKmh = avgSpeed * 3.6;
    let speedKmh = Math.min(
      345,
      avgKmh * 1.65,
      avgKmh * Math.pow(sfNow / sfBar, 0.62),
    );
    // Throttle estimate: rising speed factor ahead = accelerating out of a
    // corner; falling = braking / lift-off.
    let throttle = Math.min(
      1,
      Math.max(0, 0.58 + (sfAhead - sfNow) * 16 + (sfNow - 0.78) * 0.55),
    );
    if (followed.state === "pit" && (followed.arc < 0.05 || followed.arc > 0.95)) {
      // Pit-lane limiter only near the pit entry/exit (arc ~0 = S/F);
      // capping the whole in/out lap at 80 km/h was wrong.
      speedKmh = Math.min(speedKmh, 80);
      throttle = 0.22;
    }
    if (followed.state === "out" || followed.state === "finished") {
      // Stopped / race over: do not keep showing a flying-lap estimate.
      return { speedKmh: 0, gear: 0, rpm: 0, throttle: 0 };
    }
    const { gear, rpm } = gearAndRpm(speedKmh);
    return { speedKmh, gear, rpm, throttle };
  })();

  // Feed estimated speed to the engine sound each render while playing.
  useEffect(() => {
    if (!soundOn || !playing || !drive || !engineRef.current) return;
    engineRef.current.setDrive({
      rpm: drive.rpm,
      gear: drive.gear,
      throttle: drive.throttle,
      replaySpeed: speedMul,
    });
  });

  if (drivers.length === 0 || totalTime === 0) {
    return <p className="py-8 text-[var(--dim)]">{t.noTrackData}</p>;
  }

  // Gap = when this driver reaches the reference car's current progress
  // minus when the reference car reached it. Subtracting raceTime (the
  // old formula) went negative once cars had finished — e.g. "+-84.2" at
  // the end of Abu Dhabi 2026 — and made every interval equal the gap.
  const gapTo = (st: DriverState, ref: DriverState): string => {
    const progressDiff = ref.progress - st.progress;
    if (progressDiff >= 1) return `+${Math.floor(progressDiff)} LAP`;
    const tSt = timeAtProgress(geom, st.series, ref.progress);
    const tRef = timeAtProgress(geom, ref.series, ref.progress);
    if (tSt === null || tRef === null) return "—";
    return `+${Math.max(0, tSt - tRef).toFixed(1)}`;
  };
  const gapText = (st: DriverState, ahead: DriverState | undefined): { gap: string; interval: string } => {
    if (!leader || st === leader) return { gap: "—", interval: "—" };
    if (st.state === "out") return { gap: "—", interval: "—" }; // badge shows OUT
    return {
      gap: gapTo(st, leader),
      interval: ahead && ahead.state !== "out" ? gapTo(st, ahead) : "—",
    };
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">
            {race.race.circuitName} · {race.race.locality}, {race.race.country}
          </div>
          <div className="serif tnum text-3xl leading-tight">
            LAP {leaderLap}
            <span className="text-[var(--dim)]"> / {totalLaps}</span>
            <span className="ml-2 text-lg text-[var(--dim)] sm:ml-4 sm:text-xl">{fmtClock(raceTime)}</span>
          </div>
        </div>
        <div className="text-sm text-[var(--dim)]">
          {t.following}:{" "}
          <span className="font-bold text-[var(--text)]">
            {followed ? followed.series.ref.code : "—"}
            {followedIsDefault && followed === leader ? ` (${t.leader})` : ""}
          </span>
        </div>
      </div>

      <div className="mt-2 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <svg
            ref={svgRef}
            viewBox={camViewBox}
            className="block w-full"
            role="img"
            aria-label={`${race.race.circuitName} track map replay`}
          >
            <path d={geom.path} fill="none" stroke="#e8e4da" strokeWidth={26 * u} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#c8102e" strokeWidth={26 * u} strokeDasharray={`${16 * u} ${16 * u}`} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#26262e" strokeWidth={19 * u} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="var(--border)" strokeWidth={2 * u} strokeDasharray={`${10 * u} ${14 * u}`} />
            {/* Approximate pit lane beside the start/finish straight */}
            <polyline
              points={Array.from({ length: 25 }, (_, i) => {
                const [x, y] = offsetPoint(geom, -0.05 + (i / 24) * 0.1, 30 * u);
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              }).join(" ")}
              fill="none"
              stroke="var(--dim)"
              strokeOpacity={0.65}
              strokeWidth={4 * u}
              strokeDasharray={`${7 * u} ${6 * u}`}
            />
            {(() => {
              const [x, y] = offsetPoint(geom, 0, 52 * u);
              return (
                <text x={x} y={y} fontSize={19 * u} fill="var(--dim)" textAnchor="middle" fontWeight={700}>
                  PIT LANE
                </text>
              );
            })()}
            {/* Sector markers (estimated thirds) + start/finish line */}
            {[1 / 3, 2 / 3].map((arc) => {
              const [x1, y1] = offsetPoint(geom, arc, -17 * u);
              const [x2, y2] = offsetPoint(geom, arc, 17 * u);
              return (
                <line key={arc} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--dim)" strokeWidth={3.5 * u} strokeOpacity={0.8} />
              );
            })}
            {[
              { arc: 0.018, label: "S1" },
              { arc: 1 / 3 + 0.018, label: "S2" },
              { arc: 2 / 3 + 0.018, label: "S3" },
            ].map(({ arc, label }) => {
              const [x, y] = offsetPoint(geom, arc, -34 * u);
              return (
                <text key={label} x={x} y={y} fontSize={20 * u} fontWeight={700} fill="var(--dim)" textAnchor="middle">
                  {label}
                </text>
              );
            })}
            {(() => {
              const [x1, y1] = offsetPoint(geom, 0, -19 * u);
              const [x2, y2] = offsetPoint(geom, 0, 19 * u);
              const [lx, ly] = offsetPoint(geom, 0, -40 * u);
              return (
                <g>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--clay)" strokeWidth={6 * u} />
                  <text x={lx} y={ly} fontSize={20 * u} fontWeight={700} fill="var(--clay)" textAnchor="middle">
                    S/F
                  </text>
                </g>
              );
            })()}
            {/* Trails behind each dot (followed car longest) */}
            {states.map((st) => {
              if (st.state === "out" || st.progress <= 0.01) return null;
              const isFollowed = followed?.series.ref.driverId === st.series.ref.driverId;
              const steps = isFollowed ? 16 : 7;
              const step = isFollowed ? 0.0032 : 0.0028;
              const pts: string[] = [];
              for (let i = steps; i >= 0; i--) {
                if (st.progress - i * step < 0) continue;
                const [x, y] = pointAt(geom, st.arc - i * step);
                pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
              }
              if (pts.length < 2) return null;
              return (
                <polyline
                  key={`trail-${st.series.ref.driverId}`}
                  points={pts.join(" ")}
                  fill="none"
                  stroke={teamColor(st.series.ref.constructorId)}
                  strokeOpacity={isFollowed ? 0.55 : 0.22}
                  strokeWidth={(isFollowed ? 7 : 5) * du}
                  strokeLinecap="round"
                />
              );
            })}
            {states.map((st) => {
              // 0-lap retirement: tower OUT row only, no dot parked on
              // the start/finish line.
              if (st.state === "out" && st.progress === 0) return null;
              const [x, y] = pointAt(geom, st.arc);
              const color = teamColor(st.series.ref.constructorId);
              const selected = st.series.ref.driverId === selectedId;
              const faded = st.state === "out";
              const r = 13 * du;
              return (
                <g
                  key={st.series.ref.driverId}
                  opacity={faded ? 0.3 : 1}
                  onClick={() =>
                    setSelectedId(selected ? null : st.series.ref.driverId)
                  }
                  style={{ cursor: "pointer" }}
                >
                  <circle cx={x} cy={y} r={30 * du} fill="transparent" />
                  {st.state === "pit" && (
                    <circle cx={x} cy={y} r={21 * du} fill="none" stroke="#b4552d" strokeWidth={3 * du} />
                  )}
                  {selected && (
                    <circle cx={x} cy={y} r={24 * du} fill="none" stroke="var(--text)" strokeWidth={2.5 * du} />
                  )}
                  <circle cx={x} cy={y} r={r} fill={color} stroke="var(--bg)" strokeWidth={3 * du} />
                  <text
                    x={x + 17 * du}
                    y={y + 8 * du}
                    fontSize={25 * du}
                    fontWeight={700}
                    fill="var(--text)"
                    style={{ paintOrder: "stroke", stroke: "var(--bg)", strokeWidth: 5 * du }}
                  >
                    {st.series.ref.code}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-1 text-sm text-[var(--dim)]">{t.tapDriverHint}</p>
          {followed && drive && (
            <div className="rule mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1 pt-2" aria-label={`${followed.series.ref.code} telemetry estimate`}>
              <span className="font-bold">
                <span className="team-bar mr-2" style={{ background: teamColor(followed.series.ref.constructorId) }} />
                {followed.series.ref.code}
              </span>
              <span className="tnum">
                <span className="eyebrow mr-2">{t.estSpeed}</span>
                <span className="text-lg font-bold">{Math.round(drive.speedKmh)}</span> km/h
              </span>
              <span className="tnum">
                <span className="eyebrow mr-2">{t.gear}</span>
                <span className="text-lg font-bold">{drive.gear}</span>
              </span>
              <span className="tnum">
                <span className="eyebrow mr-2">{t.rpm}</span>
                <span className="text-lg font-bold">{Math.round(drive.rpm / 100) * 100}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="eyebrow">{drive.throttle < 0.3 ? t.brake : t.throttle}</span>
                <span className="inline-block h-2 w-24 border" style={{ borderColor: "var(--border)" }}>
                  <span
                    className="block h-full"
                    style={{
                      width: `${Math.round(drive.throttle * 100)}%`,
                      background: drive.throttle < 0.3 ? "var(--clay)" : "var(--good)",
                    }}
                  />
                </span>
              </span>
            </div>
          )}
        <div className="rule mt-4 pt-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
            <button
              type="button"
              className="text-link font-bold"
              aria-label={playing ? t.pause : t.play}
              onClick={() => {
                if (!playing && raceTime >= totalTime) setRaceTime(0);
                setPlaying(!playing);
              }}
            >
              {playing ? t.pause : t.play}
            </button>
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setRaceTime(0);
                setPlaying(true);
              }}
            >
              {t.restart}
            </button>
            <span className="flex flex-wrap items-center gap-1" role="group" aria-label={t.speed}>
              <span className="eyebrow mr-1">{t.slowMo}</span>
              {[0.25, 0.5].map((m) => (
                <button
                  key={m}
                  type="button"
                  className="text-link tnum"
                  aria-pressed={speedMul === m}
                  aria-label={`${t.slowMo} ${m}x`}
                  onClick={() => setSpeedMul(m)}
                >
                  {m}x
                </button>
              ))}
              {[1, 2, 4, 8].map((m) => (
                <button
                  key={m}
                  type="button"
                  className="text-link tnum"
                  aria-pressed={speedMul === m}
                  aria-label={`${t.speed} ${m}x`}
                  onClick={() => setSpeedMul(m)}
                >
                  {m}x
                </button>
              ))}
              <span className="ml-1 hidden text-sm text-[var(--dim)] sm:inline">({t.speedNote})</span>
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.camera}>
              <button
                type="button"
                className="text-link"
                aria-pressed={!followCam}
                onClick={() => setFollowCam(false)}
              >
                {t.cameraFull}
              </button>
              <button
                type="button"
                className="text-link"
                aria-pressed={followCam}
                onClick={() => setFollowCam(true)}
              >
                {t.cameraFollow}
              </button>
            </span>
            <button
              type="button"
              className="text-link text-sm"
              aria-label={`${t.exportPng} — ${race.race.circuitName}`}
              onClick={() => {
                if (svgRef.current)
                  exportSvgPng(svgRef.current, `f1-track-${race.race.season}-${race.race.round}`);
              }}
            >
              {t.exportPng}
            </button>
            <button
              type="button"
              className="text-link ml-auto font-bold"
              aria-pressed={soundOn}
              aria-label={`အသံ / Sound ${soundOn ? t.soundOn : t.soundOff}`}
              onClick={() => onSoundChange(!soundOn)}
            >
              အသံ / Sound — {soundOn ? t.soundOn : t.soundOff}
            </button>
          </div>
          <input
            type="range"
            className="scrub"
            aria-label={t.lap}
            min={0}
            max={totalTime}
            step={0.5}
            value={raceTime}
            onChange={(e) => setRaceTime(Number(e.target.value))}
          />
        </div>
        </div>

        <div aria-label="Live order">
          {states.map((st, i) => {
            const { gap, interval } = gapText(st, states[i - 1]);
            const selected = st.series.ref.driverId === selectedId;
            return (
              <button
                key={st.series.ref.driverId}
                type="button"
                aria-pressed={selected}
                aria-label={`${i + 1} ${st.series.ref.code} ${st.series.ref.name}`}
                onClick={() => setSelectedId(selected ? null : st.series.ref.driverId)}
                className="tower-row flex w-full items-center gap-2 border-b py-1 text-left"
                style={{
                  borderColor: "var(--border)",
                  opacity: st.state === "out" ? 0.45 : 1,
                  fontWeight: selected ? 700 : 400,
                }}
              >
                <span className="tnum w-7 text-[var(--dim)]">{i + 1}</span>
                <span className="team-bar" style={{ background: teamColor(st.series.ref.constructorId) }} />
                <span className="w-11 flex-none font-bold sm:w-12">{st.series.ref.code}</span>
                <span className="tnum ml-auto w-16 whitespace-nowrap text-right text-sm text-[var(--dim)] sm:w-20">{interval}</span>
                <span className="tnum w-16 whitespace-nowrap text-right sm:w-20">{gap}</span>
                <span className="w-10 flex-none text-right text-sm font-bold sm:w-12" style={{ color: "var(--clay)" }}>
                  {st.state === "pit" ? t.pit : st.state === "out" ? t.out : ""}
                </span>
              </button>
            );
          })}
          <div className="mt-1 flex gap-2 text-xs text-[var(--dim)]">
            <span className="ml-auto w-16 text-right sm:w-20">{t.interval}</span>
            <span className="w-16 text-right sm:w-20">{t.gapToLeader}</span>
            <span className="w-10 flex-none sm:w-12" />
          </div>
        </div>
      </div>

      <div className="rule-strong mt-4 px-3 py-3" style={{ background: "var(--panel)" }} aria-label="Commentary">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="eyebrow">{lang === "my" ? "ရှင်းလင်းချက် (Commentary)" : "Commentary"}</span>
          <button
            type="button"
            className="text-link font-bold"
            aria-pressed={voiceOn}
            aria-label={lang === "my" ? "မြန်မာ အသံရှင်းလင်းချက်" : "Voice commentary"}
            onClick={() => setVoiceOn(!voiceOn)}
          >
            {lang === "my" ? "အသံ" : "Voice"} — {voiceOn ? t.soundOn : t.soundOff}
          </button>
          <span className="text-xs text-[var(--dim)]">
            {myVoice
              ? lang === "my"
                ? "ဒီ device မှာ မြန်မာ TTS voice ရှိသည်။"
                : "Myanmar TTS voice found on this device."
              : lang === "my"
                ? "ဒီ device မှာ မြန်မာ TTS voice မရှိသေးပါ — စာသား ticker ပြထားသည် (voice က English fallback ဖြစ်နိုင်သည်)။"
                : "No Myanmar TTS voice on this device — text ticker shown (voice may fall back to English)."}
          </span>
        </div>
        <div className="mt-2 space-y-1" aria-live="polite">
          {commentaryNow.slice(-3).map((e, i, arr) => (
            <p
              key={`${e.lap}-${e.en}`}
              className={i === arr.length - 1 ? "font-bold" : "text-[var(--dim)]"}
            >
              {lang === "my" ? e.my : e.en}
            </p>
          ))}
          {commentaryNow.length === 0 && (
            <p className="text-[var(--dim)]">
              {lang === "my" ? "Replay စရန် Play နှိပ်ပါ။" : "Press Play to start the replay commentary."}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-1 text-sm text-[var(--dim)]">
        <p>{t.trackNote}</p>
        <p>{t.sectorNote}</p>
        <p>{t.soundNote}</p>
        <p>{t.slowMoNote}</p>
        <p>
          {geom.isFallback ? t.ovalFallback : `${t.outlineCredit}${geom.outlineName ? ` — ${geom.outlineName}` : ""}`}
        </p>
      </div>
    </div>
  );
}
