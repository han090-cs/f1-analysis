// Pure analysis computations over a race bundle. Everything here derives
// from real Jolpica lap/pit/qualifying/results data; estimates (fuel
// correction, overtake count, neutralisation periods, driver rating) are
// labelled as such in the UI with their method stated.
import { median, regress, type DriverSeries, type RaceData } from "./lib";

export function quantile(xs: number[], q: number): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  const vlo = s[lo] ?? 0;
  const vhi = s[hi] ?? vlo;
  return vlo + (vhi - vlo) * (pos - lo);
}

export function mean(xs: number[]): number | null {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
}

export function stdDev(xs: number[]): number | null {
  if (xs.length < 2) return null;
  const m = mean(xs) ?? 0;
  return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / xs.length);
}

export function pearson(pairs: { x: number; y: number }[]): number | null {
  if (pairs.length < 3) return null;
  const mx = mean(pairs.map((p) => p.x)) ?? 0;
  const my = mean(pairs.map((p) => p.y)) ?? 0;
  let sxy = 0, sxx = 0, syy = 0;
  for (const p of pairs) {
    sxy += (p.x - mx) * (p.y - my);
    sxx += (p.x - mx) ** 2;
    syy += (p.y - my) ** 2;
  }
  if (sxx === 0 || syy === 0) return null;
  return sxy / Math.sqrt(sxx * syy);
}

// ---------- pace & consistency ----------

export interface PaceRow {
  driverId: string;
  code: string;
  name: string;
  constructorId: string;
  finish: number;
  grid: number;
  medianClean: number;
  fuelCorrectedMedian: number;
  sd: number | null;
  iqr: number | null;
  q1: number;
  q3: number;
  p5: number;
  p95: number;
  n: number;
}

/**
 * Median clean-lap pace per driver. Clean laps (from buildSeries) exclude
 * lap 1, pit laps and out-laps, and laps slower than 107% of the driver's
 * own median. Fuel-corrected median subtracts an assumed fuel penalty of
 * `fuelRate` seconds per lap of fuel still on board (estimate).
 */
export function paceRows(
  race: RaceData,
  series: Map<string, DriverSeries>,
  fuelRate: number,
): PaceRow[] {
  const totalLaps = Math.max(0, ...race.results.map((r) => r.laps));
  const rows: PaceRow[] = [];
  for (const r of race.results) {
    const s = series.get(r.driver.driverId);
    if (!s || s.medianClean === null || s.cleanLaps.length < 5) continue;
    const times = s.cleanLaps.map((c) => c.timeSec);
    const corrected = s.cleanLaps.map(
      (c) => c.timeSec - fuelRate * Math.max(0, totalLaps - c.lap),
    );
    const q1 = quantile(times, 0.25);
    const q3 = quantile(times, 0.75);
    rows.push({
      driverId: r.driver.driverId,
      code: r.driver.code,
      name: r.driver.name,
      constructorId: r.driver.constructorId,
      finish: r.position,
      grid: r.grid,
      medianClean: s.medianClean,
      fuelCorrectedMedian: median(corrected) ?? s.medianClean,
      sd: stdDev(times),
      iqr: q1 !== null && q3 !== null ? q3 - q1 : null,
      q1: q1 ?? s.medianClean,
      q3: q3 ?? s.medianClean,
      p5: quantile(times, 0.05) ?? s.medianClean,
      p95: quantile(times, 0.95) ?? s.medianClean,
      n: times.length,
    });
  }
  return rows.sort((a, b) => a.medianClean - b.medianClean);
}

// ---------- stint degradation (all drivers) ----------

export interface StintRow {
  driverId: string;
  code: string;
  constructorId: string;
  finish: number;
  stintIndex: number;
  fromLap: number;
  toLap: number;
  slope: number;
  fuelAdjustedSlope: number;
  r2: number;
  n: number;
  medianLap: number | null;
}

export function stintRangesOf(s: DriverSeries, totalLaps: number): [number, number][] {
  const cuts = [...s.pitLaps].sort((a, b) => a - b).filter((l) => l >= 1 && l < totalLaps);
  const ranges: [number, number][] = [];
  let start = 1;
  for (const cut of cuts) {
    ranges.push([start, cut]);
    start = cut + 1;
  }
  ranges.push([start, totalLaps]);
  return ranges.filter(([a, b]) => b >= a);
}

export function stintRows(
  race: RaceData,
  series: Map<string, DriverSeries>,
  fuelRate: number,
): StintRow[] {
  const rows: StintRow[] = [];
  for (const r of race.results) {
    const s = series.get(r.driver.driverId);
    if (!s) continue;
    stintRangesOf(s, Math.max(r.laps, 1)).forEach(([a, b], i) => {
      const pts = s.cleanLaps.filter((c) => c.lap >= a && c.lap <= b);
      const reg = regress(
        pts.map((p) => p.lap),
        pts.map((p) => p.timeSec),
      );
      if (!reg || pts.length < 6) return;
      rows.push({
        driverId: r.driver.driverId,
        code: r.driver.code,
        constructorId: r.driver.constructorId,
        finish: r.position,
        stintIndex: i + 1,
        fromLap: a,
        toLap: b,
        slope: reg.slope,
        // Observed slope = tyre wear − fuel-burn benefit, so the tyre-only
        // estimate adds the assumed fuel rate back.
        fuelAdjustedSlope: reg.slope + fuelRate,
        r2: reg.r2,
        n: pts.length,
        medianLap: median(pts.map((p) => p.timeSec)),
      });
    });
  }
  return rows;
}

// ---------- undercut / overcut pit-window swings ----------

export interface UndercutEvent {
  attackerCode: string;
  attackerConstructorId: string;
  attackerPitLap: number;
  defenderCode: string;
  defenderConstructorId: string;
  defenderPitLap: number;
  gapBefore: number; // attacker behind defender, lap before attacker pits
  gapAfter: number; // attacker relative to defender after both have pitted
  swing: number; // gapBefore − gapAfter; positive = attacker gained
}

/**
 * Pairs where the attacker pits first while within 6s behind the defender,
 * and the defender pits within the next 6 laps. The swing is the computed
 * gap change across the pit window — it includes pace and traffic, so it is
 * not a pure undercut effect.
 */
export function undercutEvents(
  race: RaceData,
  series: Map<string, DriverSeries>,
): UndercutEvent[] {
  const cumAt = (id: string, lap: number): number | null => {
    const s = series.get(id);
    if (!s || lap < 1) return null;
    return s.cumulative[lap - 1] ?? null;
  };
  const events: UndercutEvent[] = [];
  for (const a of race.results) {
    const sa = series.get(a.driver.driverId);
    if (!sa) continue;
    for (const pa of sa.pitLaps) {
      for (const b of race.results) {
        if (b.driver.driverId === a.driver.driverId) continue;
        const sb = series.get(b.driver.driverId);
        if (!sb) continue;
        for (const pb of sb.pitLaps) {
          if (pb <= pa || pb > pa + 6) continue;
          const aBefore = cumAt(a.driver.driverId, pa - 1);
          const bBefore = cumAt(b.driver.driverId, pa - 1);
          const aAfter = cumAt(a.driver.driverId, pb + 1);
          const bAfter = cumAt(b.driver.driverId, pb + 1);
          if (aBefore === null || bBefore === null || aAfter === null || bAfter === null) continue;
          const gapBefore = aBefore - bBefore;
          if (gapBefore <= 0 || gapBefore >= 6) continue;
          const gapAfter = aAfter - bAfter;
          events.push({
            attackerCode: a.driver.code,
            attackerConstructorId: a.driver.constructorId,
            attackerPitLap: pa,
            defenderCode: b.driver.code,
            defenderConstructorId: b.driver.constructorId,
            defenderPitLap: pb,
            gapBefore,
            gapAfter,
            swing: gapBefore - gapAfter,
          });
        }
      }
    }
  }
  // One event per attacker stop: keep the defender they were closest to.
  const byStop = new Map<string, UndercutEvent>();
  for (const e of events) {
    const key = `${e.attackerCode}:${e.attackerPitLap}`;
    const prev = byStop.get(key);
    if (!prev || e.gapBefore < prev.gapBefore) byStop.set(key, e);
  }
  return [...byStop.values()].sort((x, y) => Math.abs(y.swing) - Math.abs(x.swing));
}

// ---------- pit strategy & durations ----------

export interface PitStats {
  strategyCounts: { stops: number; drivers: number }[];
  stopLapHistogram: { fromLap: number; toLap: number; count: number }[];
  durations: number[];
  durationMin: number | null;
  durationMedian: number | null;
  durationMean: number | null;
  durationMax: number | null;
  durationHistogram: { fromSec: number; count: number }[];
  /** Estimated total time loss per driver: (in-lap + out-lap) − 2× median
   * clean lap. The stop itself falls between those two timed laps, so
   * counting only the pit lap understated loss to ~3 s per stop. */
  lossRows: {
    code: string;
    constructorId: string;
    stops: number;
    totalDuration: number;
    estLoss: number;
  }[];
}

export function pitStats(race: RaceData, series: Map<string, DriverSeries>): PitStats {
  const stopsByDriver = new Map<string, typeof race.pitStops>();
  for (const p of race.pitStops) {
    const arr = stopsByDriver.get(p.driverId) ?? [];
    arr.push(p);
    stopsByDriver.set(p.driverId, arr);
  }
  const strategy = new Map<number, number>();
  for (const r of race.results) {
    const n = stopsByDriver.get(r.driver.driverId)?.length ?? 0;
    strategy.set(n, (strategy.get(n) ?? 0) + 1);
  }
  const totalLaps = Math.max(0, ...race.results.map((r) => r.laps));
  const bin = 5;
  const stopLapHistogram: PitStats["stopLapHistogram"] = [];
  for (let from = 1; from <= totalLaps; from += bin) {
    const to = Math.min(totalLaps, from + bin - 1);
    stopLapHistogram.push({
      fromLap: from,
      toLap: to,
      count: race.pitStops.filter((p) => p.lap >= from && p.lap <= to).length,
    });
  }
  const durations = race.pitStops
    .map((p) => p.durationSec)
    .filter((d): d is number => d !== null)
    .sort((a, b) => a - b);
  const durationHistogram: PitStats["durationHistogram"] = [];
  if (durations.length) {
    const lo = Math.floor(durations[0] ?? 0);
    const hi = Math.floor(durations[durations.length - 1] ?? lo);
    for (let s = lo; s <= hi; s++) {
      durationHistogram.push({
        fromSec: s,
        count: durations.filter((d) => d >= s && d < s + 1).length,
      });
    }
  }
  const lossRows: PitStats["lossRows"] = [];
  for (const r of race.results) {
    const stops = stopsByDriver.get(r.driver.driverId) ?? [];
    if (stops.length === 0) continue;
    const s = series.get(r.driver.driverId);
    if (!s || s.medianClean === null) continue;
    const medianClean = s.medianClean;
    const estLoss = stops.reduce((acc, p) => {
      let loss = 0;
      for (const lap of [p.lap, p.lap + 1]) {
        const lapTime = s.lapTimes.get(lap);
        if (lapTime !== undefined) loss += Math.max(0, lapTime - medianClean);
      }
      return acc + loss;
    }, 0);
    lossRows.push({
      code: r.driver.code,
      constructorId: r.driver.constructorId,
      stops: stops.length,
      totalDuration: stops.reduce((a, p) => a + (p.durationSec ?? 0), 0),
      estLoss,
    });
  }
  lossRows.sort((a, b) => a.estLoss - b.estLoss);
  return {
    strategyCounts: [...strategy.entries()]
      .map(([stops, drivers]) => ({ stops, drivers }))
      .sort((a, b) => a.stops - b.stops),
    stopLapHistogram,
    durations,
    durationMin: durations[0] ?? null,
    durationMedian: median(durations),
    durationMean: mean(durations),
    durationMax: durations[durations.length - 1] ?? null,
    durationHistogram,
    lossRows,
  };
}

// ---------- qualifying ----------

export interface QualiRow {
  code: string;
  name: string;
  constructorId: string;
  position: number;
  bestSec: number;
  gapToPole: number;
  gapPct: number;
}

export function qualiRows(race: RaceData): QualiRow[] {
  const withBest = race.qualifying.filter(
    (q): q is typeof q & { bestSec: number } => q.bestSec !== null,
  );
  if (withBest.length === 0) return [];
  // Official qualifying order, gap to the P1 driver's time. Sorting by
  // best-of-Q1/Q2/Q3 mixed sessions and could reorder vs the grid.
  const pole =
    withBest.find((q) => q.position === 1)?.bestSec ??
    Math.min(...withBest.map((q) => q.bestSec));
  return withBest
    .map((q) => ({
      code: q.driver.code,
      name: q.driver.name,
      constructorId: q.driver.constructorId,
      position: q.position,
      bestSec: q.bestSec,
      gapToPole: q.bestSec - pole,
      gapPct: ((q.bestSec - pole) / pole) * 100,
    }))
    .sort((a, b) => a.position - b.position);
}

export function gridFinish(race: RaceData): {
  pairs: { code: string; constructorId: string; grid: number; finish: number }[];
  r: number | null;
} {
  const pairs = race.results
    .filter((r) => r.grid > 0)
    .map((r) => ({
      code: r.driver.code,
      constructorId: r.driver.constructorId,
      grid: r.grid,
      finish: r.position,
    }));
  return { pairs, r: pearson(pairs.map((p) => ({ x: p.grid, y: p.finish }))) };
}

// ---------- race story ----------

export interface RaceStory {
  /** Sum of lap-to-lap position gains (estimate — includes pit/DNF effects). */
  totalPositionGains: number;
  gainsByDriver: { code: string; constructorId: string; gains: number }[];
  /** Inferred slow periods: field median lap >107% of race median. */
  slowPeriods: { fromLap: number; toLap: number; fieldMedianSec: number }[];
  fieldMedianLap: number | null;
  closestBattles: {
    aheadCode: string;
    behindCode: string;
    constructorId: string;
    lapsWithin1s: number;
    fromLap: number;
    toLap: number;
    avgGap: number;
  }[];
}

export function raceStory(race: RaceData, series: Map<string, DriverSeries>): RaceStory {
  const maxLap = Math.max(0, ...race.laps.map((l) => l.lap));
  let totalPositionGains = 0;
  const gainsByDriver: RaceStory["gainsByDriver"] = [];
  for (const r of race.results) {
    const s = series.get(r.driver.driverId);
    if (!s) continue;
    let gains = 0;
    for (let lap = 2; lap <= maxLap; lap++) {
      const prev = s.positions.get(lap - 1);
      const cur = s.positions.get(lap);
      if (prev !== undefined && cur !== undefined && prev > cur) gains += prev - cur;
    }
    totalPositionGains += gains;
    gainsByDriver.push({
      code: r.driver.code,
      constructorId: r.driver.constructorId,
      gains,
    });
  }
  gainsByDriver.sort((a, b) => b.gains - a.gains);

  // Field median lap per lap (lap 1-2 excluded: start chaos).
  const fieldMedianByLap = new Map<number, number>();
  for (let lap = 3; lap <= maxLap; lap++) {
    const times: number[] = [];
    for (const s of series.values()) {
      const t = s.lapTimes.get(lap);
      if (t !== undefined) times.push(t);
    }
    const m = median(times);
    if (m !== null && times.length >= 5) fieldMedianByLap.set(lap, m);
  }
  const fieldMedianLap = median([...fieldMedianByLap.values()]);
  const slowPeriods: RaceStory["slowPeriods"] = [];
  if (fieldMedianLap !== null) {
    let run: { fromLap: number; toLap: number; secs: number[] } | null = null;
    for (let lap = 3; lap <= maxLap + 1; lap++) {
      const m = fieldMedianByLap.get(lap);
      const slow = m !== undefined && m > fieldMedianLap * 1.07;
      if (slow && m !== undefined) {
        if (run && lap === run.toLap + 1) {
          run.toLap = lap;
          run.secs.push(m);
        } else {
          if (run) slowPeriods.push({ fromLap: run.fromLap, toLap: run.toLap, fieldMedianSec: median(run.secs) ?? fieldMedianLap });
          run = { fromLap: lap, toLap: lap, secs: [m] };
        }
      } else if (run) {
        slowPeriods.push({ fromLap: run.fromLap, toLap: run.toLap, fieldMedianSec: median(run.secs) ?? fieldMedianLap });
        run = null;
      }
    }
  }

  // Closest battles: adjacent positions with computed gap < 1.0s.
  const battleMap = new Map<
    string,
    { aheadCode: string; behindCode: string; constructorId: string; laps: number[]; gaps: number[] }
  >();
  for (let lap = 2; lap <= maxLap; lap++) {
    const order = race.results
      .map((r) => ({ r, pos: series.get(r.driver.driverId)?.positions.get(lap) }))
      .filter((x): x is { r: (typeof race.results)[number]; pos: number } => x.pos !== undefined)
      .sort((a, b) => a.pos - b.pos);
    for (let i = 0; i + 1 < order.length; i++) {
      const ahead = order[i];
      const behind = order[i + 1];
      if (!ahead || !behind) continue;
      const cumA = series.get(ahead.r.driver.driverId)?.cumulative[lap - 1];
      const cumB = series.get(behind.r.driver.driverId)?.cumulative[lap - 1];
      if (cumA === undefined || cumB === undefined) continue;
      const gap = cumB - cumA;
      if (gap < 0 || gap >= 1.0) continue;
      const key = `${ahead.r.driver.driverId}>${behind.r.driver.driverId}`;
      let entry = battleMap.get(key);
      if (!entry) {
        entry = {
          aheadCode: ahead.r.driver.code,
          behindCode: behind.r.driver.code,
          constructorId: behind.r.driver.constructorId,
          laps: [],
          gaps: [],
        };
        battleMap.set(key, entry);
      }
      entry.laps.push(lap);
      entry.gaps.push(gap);
    }
  }
  const closestBattles = [...battleMap.values()]
    .filter((b) => b.laps.length >= 3)
    .map((b) => ({
      aheadCode: b.aheadCode,
      behindCode: b.behindCode,
      constructorId: b.constructorId,
      lapsWithin1s: b.laps.length,
      fromLap: Math.min(...b.laps),
      toLap: Math.max(...b.laps),
      avgGap: mean(b.gaps) ?? 0,
    }))
    .sort((a, b) => b.lapsWithin1s - a.lapsWithin1s || a.avgGap - b.avgGap)
    .slice(0, 6);

  return { totalPositionGains, gainsByDriver, slowPeriods, fieldMedianLap, closestBattles };
}

// ---------- driver rating (app's own metric) ----------

export interface RatingRow {
  code: string;
  constructorId: string;
  finish: number;
  paceScore: number; // 0-100 percentile of median clean pace
  consistencyScore: number; // 0-100 percentile of IQR (lower = better)
  gainScore: number; // 0-100 from places gained, clamped −5..+10
  placesGained: number | null;
  rating: number; // 0.5·pace + 0.25·consistency + 0.25·gain
}

function percentileScore(values: number[], v: number, lowerBetter: boolean): number {
  if (values.length <= 1) return 100;
  const better = values.filter((x) => (lowerBetter ? x < v : x > v)).length;
  const equal = values.filter((x) => x === v).length;
  const rank = better + (equal - 1) / 2;
  return 100 * (1 - rank / (values.length - 1));
}

export function driverRatings(race: RaceData, pace: PaceRow[]): RatingRow[] {
  const medians = pace.map((p) => p.medianClean);
  const iqrs = pace.map((p) => p.iqr ?? Number.POSITIVE_INFINITY);
  return pace
    .map((p) => {
      const result = race.results.find((r) => r.driver.driverId === p.driverId);
      const placesGained = result && result.grid > 0 ? result.grid - result.position : null;
      const paceScore = percentileScore(medians, p.medianClean, true);
      const consistencyScore = percentileScore(iqrs, p.iqr ?? Number.POSITIVE_INFINITY, true);
      const gainScore =
        placesGained === null
          ? 50
          : (Math.min(10, Math.max(-5, placesGained)) + 5) / 15 * 100;
      return {
        code: p.code,
        constructorId: p.constructorId,
        finish: p.finish,
        paceScore,
        consistencyScore,
        gainScore,
        placesGained,
        rating: 0.5 * paceScore + 0.25 * consistencyScore + 0.25 * gainScore,
      };
    })
    .sort((a, b) => b.rating - a.rating);
}
