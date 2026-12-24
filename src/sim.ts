// Championship Monte Carlo, fantasy picker and era comparison.
// All inputs are labelled in the UI: Elo ratings are real (end of 2026,
// from the ML upgrade run); car factors and fantasy prices are illustrative
// assumptions the user can change. Nothing here is a betting product.
import { eloRatings, latestWeatherFeatures, predictWeatherField } from "./ml";

export const GP_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
export const SPRINT_POINTS = [8, 7, 6, 5, 4, 3, 2, 1];

export interface McDriver {
  driverId: string;
  code: string;
  name: string;
  constructorId: string;
  elo: number;
  strength: number;
}

export interface McResult extends McDriver {
  titlePct: number;
  top3Pct: number;
  avgPoints: number;
  avgWins: number;
}

// Illustrative default car factors (Elo points) reflecting 2026 team form:
// Mercedes won both 2026 titles (ANT 442 pts, team 736). User-adjustable.
export const DEFAULT_CAR_FACTOR: Record<string, number> = {
  mercedes: 45,
  mclaren: 25,
  red_bull: 20,
  ferrari: 10,
};

function gumbel(): number {
  const u = Math.min(0.999999, Math.max(0.000001, Math.random()));
  return -Math.log(-Math.log(u));
}
function normal(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Plackett-Luce season simulation: each race ranks drivers by
 * log(w) + Gumbel noise with w = 10^(strength/200) (Gumbel-max trick),
 * a per-season random form effect N(0,45) Elo points, and a flat DNF
 * chance that scores 0. 23 GPs + 6 sprints, current points systems.
 */
export function runMonteCarlo(opts: {
  sims: number;
  carFactor: Record<string, number>;
  dnfPct: number;
  races: number;
  sprints: number;
  startPoints?: Record<string, number>;
}): McResult[] {
  const drivers: McDriver[] = eloRatings.slice(0, 22).map((d) => ({
    ...d,
    strength: d.elo + (opts.carFactor[d.constructorId] ?? 0),
  }));
  const n = drivers.length;
  const titles = new Array<number>(n).fill(0);
  const top3 = new Array<number>(n).fill(0);
  const ptsSum = new Array<number>(n).fill(0);
  const winSum = new Array<number>(n).fill(0);

  for (let s = 0; s < opts.sims; s++) {
    const seasonStrength = drivers.map((d) => d.strength + normal() * 45);
    const points = drivers.map((d) => opts.startPoints?.[d.driverId] ?? 0);
    const wins = new Array<number>(n).fill(0);
    const runEvent = (table: number[], isGp: boolean) => {
      const scored = drivers.map((_, i) => {
        if (Math.random() * 100 < opts.dnfPct) return { i, key: -Infinity };
        return { i, key: ((seasonStrength[i] ?? 1500) / 200) * Math.LN10 + gumbel() };
      });
      scored.sort((a, b) => b.key - a.key);
      scored.forEach((entry, pos) => {
        if (entry.key === -Infinity) return;
        points[entry.i] = (points[entry.i] ?? 0) + (table[pos] ?? 0);
        if (isGp && pos === 0) wins[entry.i] = (wins[entry.i] ?? 0) + 1;
      });
    };
    for (let r = 0; r < opts.races; r++) runEvent(GP_POINTS, true);
    for (let r = 0; r < opts.sprints; r++) runEvent(SPRINT_POINTS, false);
    const order = drivers
      .map((_, i) => i)
      .sort((a, b) => (points[b] ?? 0) - (points[a] ?? 0) || (wins[b] ?? 0) - (wins[a] ?? 0));
    const champ = order[0] ?? 0;
    titles[champ] = (titles[champ] ?? 0) + 1;
    for (const i of order.slice(0, 3)) top3[i] = (top3[i] ?? 0) + 1;
    for (let i = 0; i < n; i++) {
      ptsSum[i] = (ptsSum[i] ?? 0) + (points[i] ?? 0);
      winSum[i] = (winSum[i] ?? 0) + (wins[i] ?? 0);
    }
  }
  return drivers
    .map((d, i) => ({
      ...d,
      titlePct: ((titles[i] ?? 0) / opts.sims) * 100,
      top3Pct: ((top3[i] ?? 0) / opts.sims) * 100,
      avgPoints: (ptsSum[i] ?? 0) / opts.sims,
      avgWins: (winSum[i] ?? 0) / opts.sims,
    }))
    .sort((a, b) => b.titlePct - a.titlePct || b.avgPoints - a.avgPoints);
}

// ---------- Fantasy picker ----------

export interface FantasyDriver {
  driverId: string;
  code: string;
  name: string;
  constructorId: string;
  constructorName: string;
  grid: number;
  winP: number;
  podP: number;
  dnfP: number;
  predFinish: number;
  expected: number;
  price: number;
  value: number;
}

/**
 * Expected fantasy points from the ML distribution for the latest race:
 * finish-position weights from a normal around predicted finish (sd 3.2),
 * with P1 replaced by the model's win probability and P2+P3 scaled to the
 * podium probability, then multiplied by (1 - DNF probability).
 * Prices are an illustrative formula of expected points, not a real game.
 */
export function fantasyDrivers(): FantasyDriver[] {
  const rows = latestWeatherFeatures;
  const preds = predictWeatherField(rows.map((r) => r.features));
  return rows
    .map((r, i) => {
      const p = preds[i] ?? { winP: 0, podP: 0, dnf: 0, fin: 11 };
      const weights: number[] = [];
      for (let pos = 1; pos <= 22; pos++) {
        const z = (pos - p.fin) / 3.2;
        weights.push(Math.exp(-0.5 * z * z));
      }
      const podRest = Math.max(0, p.podP - p.winP);
      const w23 = (weights[1] ?? 0) + (weights[2] ?? 0) || 1;
      weights[0] = p.winP * 10;
      weights[1] = ((weights[1] ?? 0) / w23) * podRest * 10;
      weights[2] = ((weights[2] ?? 0) / w23) * podRest * 10;
      const total = weights.reduce((a, b) => a + b, 0) || 1;
      let expected = 0;
      weights.forEach((w, pos) => {
        expected += (w / total) * (GP_POINTS[pos] ?? 0);
      });
      expected *= 1 - p.dnf;
      const price = Math.round((8 + expected * 1.15) * 2) / 2;
      return {
        driverId: r.driverId,
        code: r.code,
        name: r.driverName,
        constructorId: r.constructorId,
        constructorName: r.constructorName,
        grid: r.grid,
        winP: p.winP,
        podP: p.podP,
        dnfP: p.dnf,
        predFinish: p.fin,
        expected,
        price,
        value: expected / price,
      };
    })
    .sort((a, b) => b.expected - a.expected);
}

export interface FantasyTeam {
  drivers: FantasyDriver[];
  captain: FantasyDriver;
  cost: number;
  expected: number;
}

/** Exhaustive knapsack: best 5 drivers under budget, captain scores 2x. */
export function bestFantasyTeam(drivers: FantasyDriver[], budget: number): FantasyTeam | null {
  let best: FantasyTeam | null = null;
  const n = drivers.length;
  for (let a = 0; a < n; a++)
    for (let b = a + 1; b < n; b++)
      for (let c = b + 1; c < n; c++)
        for (let d = c + 1; d < n; d++)
          for (let e = d + 1; e < n; e++) {
            const team = [drivers[a], drivers[b], drivers[c], drivers[d], drivers[e]].filter(
              (x): x is FantasyDriver => Boolean(x),
            );
            if (team.length < 5) continue;
            const cost = team.reduce((s, x) => s + x.price, 0);
            if (cost > budget) continue;
            const captain = team.reduce((m, x) => (x.expected > m.expected ? x : m), team[0] as FantasyDriver);
            const expected = team.reduce((s, x) => s + x.expected, 0) + captain.expected;
            if (!best || expected > best.expected) best = { drivers: team, captain, cost, expected };
          }
  return best;
}

// ---------- Era comparison ----------
// Verified research numbers (2026-12-24). Pole counts from curated records,
// NOT raw Jolpica qualifying (unreliable pre-1994). Points totals are not
// comparable across eras (different systems) — shown with that warning.
export interface EraDriver {
  name: string;
  era: string;
  entered: number;
  wins: number;
  poles: number;
  podiums: number;
  titles: number;
  pointsSystem: string;
  car: string;
  carWeightKg: number;
  carPowerHp: string;
  powerToWeight: string;
  context: string[];
}

export const ERA_SENNA: EraDriver = {
  name: "Ayrton Senna",
  era: "1988–1994 (McLaren / Williams)",
  entered: 99,
  wins: 35,
  poles: 49,
  podiums: 55,
  titles: 3,
  pointsSystem: "9-6-4-3-2-1 (to 1990), then 10-6-4-3-2-1 — top 6 only",
  car: "McLaren MP4/4 (1988)",
  carWeightKg: 540,
  carPowerHp: "675–685 hp (1.5L turbo, boost-limited)",
  powerToWeight: "≈1.25 hp/kg",
  context: [
    "Manual H-pattern gearbox, no power steering for most of the era, minimal driver aids (active suspension only arrived 1992–93, then banned).",
    "Refuelling banned 1984–1993; races were flat-out on one tank with fragile turbos — mechanical DNFs were common.",
    "Senna's pole rate (49.5% of entries in this window) is the era's defining qualifying stat.",
  ],
};

export const ERA_VERSTAPPEN: EraDriver = {
  name: "Max Verstappen",
  era: "2021–2026 (Red Bull)",
  entered: 137,
  wins: 66,
  poles: 48,
  podiums: 99,
  titles: 4,
  pointsSystem: "25-18-15-12-10-8-6-4-2-1 — top 10, plus sprint points (2021–)",
  car: "Red Bull RB19 (2023)",
  carWeightKg: 798,
  carPowerHp: "≈1,040 hp (1.6L V6 hybrid)",
  powerToWeight: "≈1.30 hp/kg",
  context: [
    "Hybrid power unit, DRS, power steering, paddle shift, and far higher downforce — but cars are ~258 kg heavier than the MP4/4.",
    "Reliability is far higher; a modern champion's win rate is built on finishing almost every race.",
    "Sprint weekends add extra points and wins chances that Senna's era never had.",
  ],
};
