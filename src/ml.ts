// ML race prediction: inference for the exported trained model in
// ml-data.ts. This mirrors the reference inference logic exactly:
//   Win    = 0.5 LogisticRegression + 0.5 HistGradientBoosting
//   Podium = 0.5 LogisticRegression + 0.5 HistGradientBoosting
//   DNF    = 0.5 LogisticRegression + 0.5 GradientBoosting
//   Finish = Ridge regression
// CRITICAL details (verified JS vs Python, max diff 2.8e-17):
//   - HGB leaf values already include the learning rate: do NOT multiply.
//   - GB (DNF) trees DO need the learning_rate multiplier + log-odds prior.
// Features are pre-race only (no leakage). Model trained 2014-2025;
// 2026 predictions are out-of-sample.
import { LATEST_RACE_FEATURES, ML_MODEL, PREDICTIONS_2026 } from "./ml-data";

export interface PredictionRow {
  season: number;
  round: number;
  raceName: string;
  date: string;
  circuitId: string;
  driverId: string;
  code: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
  grid: number;
  actual_finish: number;
  actual_dnf: number;
  win_p: number;
  pod_p: number;
  dnf_p: number;
  pred_finish: number;
}

export interface LatestFeatureRow extends PredictionRow {
  features: Record<string, number | null>;
}

export const predictions2026 = PREDICTIONS_2026 as unknown as PredictionRow[];
export const latestRaceFeatures = LATEST_RACE_FEATURES as unknown as LatestFeatureRow[];

interface TreeNode {
  f: number;
  t: number;
  ml?: number;
  l: number;
  r: number;
  leaf: number;
  v: number;
}
interface LrModel { coef: readonly number[]; intercept: number }
interface HgbModel { baseline: number; trees: readonly (readonly TreeNode[])[] }
interface GbModel { learning_rate: number; prior: number; trees: readonly (readonly TreeNode[])[] }

const model = ML_MODEL as unknown as {
  features: readonly string[];
  medians: Record<string, number>;
  scaler_mean: readonly number[];
  scaler_scale: readonly number[];
  win_lr: LrModel;
  win_hgb: HgbModel;
  pod_lr: LrModel;
  pod_hgb: HgbModel;
  dnf_lr: LrModel;
  dnf_gb: GbModel;
  fin_ridge: LrModel;
  trained_on: string;
};

export const MODEL_TRAINED_ON = model.trained_on;
export const MODEL_FEATURES = model.features;

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

export interface RawPrediction {
  win: number;
  pod: number;
  dnf: number;
  fin: number;
}

/** Predict one driver from a feature vector (reference logic, verbatim). */
export function predictOne(feat: Record<string, number | null>): RawPrediction {
  const x = model.features.map((f) => {
    const v = feat[f];
    return v === null || v === undefined ? (model.medians[f] ?? 0) : v;
  });
  const xs = x.map((v, i) => (v - (model.scaler_mean[i] ?? 0)) / (model.scaler_scale[i] ?? 1));
  const lr = (m: LrModel) =>
    sigmoid(m.intercept + m.coef.reduce((s, c, i) => s + c * (xs[i] ?? 0), 0));
  const hgb = (m: HgbModel) => {
    let raw = m.baseline;
    for (const tree of m.trees) {
      let node = tree[0] as TreeNode;
      while (!node.leaf) {
        const v = feat[model.features[node.f] as string];
        if (v === null || v === undefined) node = tree[node.ml ? node.l : node.r] as TreeNode;
        else node = tree[v <= node.t ? node.l : node.r] as TreeNode;
      }
      raw += node.v; // leaf values already include learning rate
    }
    return sigmoid(raw);
  };
  const gb = (m: GbModel) => {
    let raw = Math.log(m.prior / (1 - m.prior));
    for (const tree of m.trees) {
      let node = tree[0] as TreeNode;
      while (!node.leaf) node = tree[(x[node.f] ?? 0) <= node.t ? node.l : node.r] as TreeNode;
      raw += m.learning_rate * node.v;
    }
    return sigmoid(raw);
  };
  const win = 0.5 * lr(model.win_lr) + 0.5 * hgb(model.win_hgb);
  const pod = 0.5 * lr(model.pod_lr) + 0.5 * hgb(model.pod_hgb);
  const dnf = 0.5 * lr(model.dnf_lr) + 0.5 * gb(model.dnf_gb);
  const fin =
    model.fin_ridge.intercept +
    model.fin_ridge.coef.reduce((s, c, i) => s + c * (xs[i] ?? 0), 0);
  return { win, pod, dnf, fin };
}

export interface NormalizedPrediction extends RawPrediction {
  winP: number; // normalized to sum 1 across the field
  podP: number; // scaled to sum 3, capped at 0.98
}

/** Run the model over a full field and normalize win/podium probabilities. */
export function predictField(
  featureRows: Record<string, number | null>[],
): NormalizedPrediction[] {
  const outs = featureRows.map(predictOne);
  const winSum = outs.reduce((s, o) => s + o.win, 0) || 1;
  const podSum = outs.reduce((s, o) => s + o.pod, 0) || 1;
  return outs.map((o) => ({
    ...o,
    winP: o.win / winSum,
    podP: Math.min((o.pod / podSum) * 3, 0.98),
  }));
}

/**
 * Copy a feature vector with a new grid slot: updates every grid-derived
 * feature exactly as the training pipeline defines them.
 */
export function withGrid(
  feat: Record<string, number | null>,
  grid: number,
): Record<string, number | null> {
  const qgap = feat["qgap_capped"] ?? Math.min(feat["qgap_pct"] ?? 0, 5);
  return {
    ...feat,
    grid_eff: grid,
    pitlane_start: 0,
    pole: grid === 1 ? 1 : 0,
    front_row: grid <= 2 ? 1 : 0,
    top3_grid: grid <= 3 ? 1 : 0,
    inv_grid: 1 / grid,
    grid_x_qgap: grid * qgap,
  };
}

// ---- Weather + Elo model (44 features, trained 2014-2026) ----
// Same ensemble/inference rules as above. Backtest (train 2014-2023,
// test 2024-2026, 71 races): base30 top1 53.5% / finish MAE 3.149;
// +Elo top1 54.9% / MAE 3.127; +weather+Elo top1 53.5% / MAE 3.198.
// Weather alone does not clearly help — shown honestly in the UI.
import { LATEST_WEATHER_FEATURES, WEATHER_ELO_MODEL } from "./ml-upgrade-data";
import { ELO_RATINGS } from "./elo-data";

export interface WeatherFeatureRow {
  season: number;
  round: number;
  raceName: string;
  code: string;
  driverId: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
  grid: number;
  actual_finish: number;
  features: Record<string, number | null>;
}
export const latestWeatherFeatures = LATEST_WEATHER_FEATURES as unknown as WeatherFeatureRow[];
export const eloRatings = ELO_RATINGS as unknown as {
  driverId: string; code: string; name: string; constructorId: string; elo: number;
}[];

const wModel = WEATHER_ELO_MODEL as unknown as typeof model;

function predictOneWith(
  m: typeof model,
  feat: Record<string, number | null>,
): RawPrediction {
  const x = m.features.map((f) => {
    const v = feat[f];
    return v === null || v === undefined ? (m.medians[f] ?? 0) : v;
  });
  const xs = x.map((v, i) => (v - (m.scaler_mean[i] ?? 0)) / (m.scaler_scale[i] ?? 1));
  const lr = (mm: LrModel) =>
    sigmoid(mm.intercept + mm.coef.reduce((s, c, i) => s + c * (xs[i] ?? 0), 0));
  const hgb = (mm: HgbModel) => {
    let raw = mm.baseline;
    for (const tree of mm.trees) {
      let node = tree[0] as TreeNode;
      while (!node.leaf) {
        const v = feat[m.features[node.f] as string];
        if (v === null || v === undefined) node = tree[node.ml ? node.l : node.r] as TreeNode;
        else node = tree[v <= node.t ? node.l : node.r] as TreeNode;
      }
      raw += node.v;
    }
    return sigmoid(raw);
  };
  const gb = (mm: GbModel) => {
    let raw = Math.log(mm.prior / (1 - mm.prior));
    for (const tree of mm.trees) {
      let node = tree[0] as TreeNode;
      while (!node.leaf) node = tree[(x[node.f] ?? 0) <= node.t ? node.l : node.r] as TreeNode;
      raw += mm.learning_rate * node.v;
    }
    return sigmoid(raw);
  };
  return {
    win: 0.5 * lr(m.win_lr) + 0.5 * hgb(m.win_hgb),
    pod: 0.5 * lr(m.pod_lr) + 0.5 * hgb(m.pod_hgb),
    dnf: 0.5 * lr(m.dnf_lr) + 0.5 * gb(m.dnf_gb),
    fin: m.fin_ridge.intercept + m.fin_ridge.coef.reduce((s, c, i) => s + c * (xs[i] ?? 0), 0),
  };
}

export function predictWeatherField(
  featureRows: Record<string, number | null>[],
): NormalizedPrediction[] {
  const outs = featureRows.map((f) => predictOneWith(wModel, f));
  const winSum = outs.reduce((s, o) => s + o.win, 0) || 1;
  const podSum = outs.reduce((s, o) => s + o.pod, 0) || 1;
  return outs.map((o) => ({
    ...o,
    winP: o.win / winSum,
    podP: Math.min((o.pod / podSum) * 3, 0.98),
  }));
}

/**
 * Copy a feature vector with forecast weather: updates every weather-derived
 * feature exactly as the training pipeline defines them (wx_is_wet at
 * >=0.5mm race-window rain; interactions with grid and driver wet delta).
 */
export function withWeather(
  feat: Record<string, number | null>,
  rainMm: number,
  tempC: number,
): Record<string, number | null> {
  const grid = feat["grid_eff"] ?? 10;
  const wet = rainMm >= 0.5 ? 1 : 0;
  const wetDelta = feat["driver_wet_delta"] ?? 0;
  return {
    ...feat,
    wx_precip_day_mm: rainMm,
    wx_precip_race_mm: rainMm,
    wx_temp_start_c: tempC,
    wx_temp_max_c: tempC + 3,
    wx_is_wet: wet,
    wx_wet_x_grid: wet * grid,
    wx_wet_x_driver_delta: wet * wetDelta,
    wx_precip_x_inv_grid: rainMm / grid,
  };
}
