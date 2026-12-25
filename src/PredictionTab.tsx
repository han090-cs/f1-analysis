// Prediction tab: real trained ML model (see ml.ts / ml-data.ts).
// Precomputed out-of-sample predictions for every 2026 race, plus a live
// grid what-if for the latest race recomputed in the browser with the
// exported model. Backtest numbers are shown honestly against baselines.
import { useMemo, useState } from "react";
import { median, regress, teamColor, type DriverSeries, type Lang, type RaceData } from "./lib";
import { downloadCsv } from "./csv";
import { downloadShareCard } from "./quality";
import {
  eloRatings,
  latestRaceFeatures,
  latestWeatherFeatures,
  predictField,
  predictWeatherField,
  predictions2026,
  withGrid,
  withWeather,
} from "./ml";

const P = {
  en: {
    title: "Race prediction — ML model",
    intro:
      "A real model trained on Jolpica results + qualifying, 2014–2025 (5,611 driver-race rows, 275 races). Every 2026 prediction below is out-of-sample: the model never saw these races. Features are pre-race only — grid, qualifying gap, recent form, team form, circuit history, experience — so nothing from the race itself leaks in.",
    raceLabel: "2026 race",
    colDriver: "Driver",
    colGrid: "Grid",
    colWin: "Win %",
    colPodium: "Podium %",
    colPredFinish: "Pred. finish",
    colDnf: "DNF risk %",
    colActual: "Actual",
    colDelta: "Actual − pred.",
    deltaNote:
      "Delta = actual finish minus predicted finish. Negative (green) means the driver finished better than the model expected; positive (red) means worse. Win % is normalized to sum to 100% across the field; podium % sums to 300%.",
    winnerPick: "Model's winner pick",
    actualWinner: "Actual winner",
    pickRight: "Pick correct",
    pickWrong: "Pick missed",
    whatIfTitle: "Grid what-if — Abu Dhabi GP 2026 (latest race)",
    whatIfNote:
      "Move any driver to a different grid slot and the exported model recomputes win / podium / finish / DNF live in your browser. Only grid-derived features change (grid, pole, front-row, top-3, 1/grid, grid × quali gap); form and history stay as they were before the race. At the original grid this reproduces the precomputed table exactly.",
    whatIfDriver: "Driver",
    whatIfGrid: "New grid slot",
    resetGrid: "Reset to original grid",
    changed: "changed",
    modelCard: "Model card — honest backtest",
    modelWhat:
      "Win and podium: 0.5 × logistic regression + 0.5 × histogram gradient boosting (200 depth-2 trees). DNF: 0.5 × logistic regression + 0.5 × gradient boosting (300 trees). Finish position: ridge regression. 30 pre-race features. Shipped model trained 2014–2025.",
    backtestTitle: "Backtest: train 2014–2023, test 2024–2026 (71 races)",
    btWinner: "Winner top-1 pick",
    btWinnerModel: "Model 53.5% (38/71)",
    btWinnerBase: "Pole-sitter baseline 59.2% (42/71)",
    btWinnerNote:
      "The model does NOT beat simply picking the pole-sitter for the winner. Its value is the full probability distribution over the field, not the single pick.",
    btLogLoss: "Win log loss 0.096 · Brier 0.029 (normalized). Calibration: predicted 13.8% → actual 13.4%; predicted 49.6% → actual 50.0%.",
    btPodium: "Podium precision@3: model 67.1% = grid top-3 baseline 67.1%. Podium log loss 0.205.",
    btFinish: "Finish position MAE: model 3.15 places vs grid-order baseline 3.27.",
    btDnf: "DNF log loss 0.406 vs constant-rate baseline 0.416 (DNF rate 14.3%).",
    walkTitle: "Walk-forward (retrain each year) 2021–2026, 137 races",
    walkNote:
      "Model top-1 54.7% (75/137) vs pole 56.2% (77/137); model ahead in 2023 (86% vs 64%) and 2026 (70% vs 65%).",
    evalTitle: "Shipped model on 2026 (23 races, out-of-sample)",
    evalNote:
      "Top-1 69.6% (16/23) vs pole 65.2% (15/23); finish MAE 3.35 vs grid 3.55; podium precision@3 63.8% vs grid 59.4%. One season is a small sample — read it with the backtest above.",
    limitsTitle: "Limitations",
    limits:
      "No weather, tyre compound, telemetry or safety-car data exists in the free feed, so none is used. Safety cars and most DNFs are largely unpredictable. Probabilities are model estimates, not certainties — a 40% win chance still loses 60% of the time.",
    dnfMark: "DNF",
  },
  my: {
    title: "ပြိုင်ပွဲ ခန့်မှန်းချက် — ML model",
    intro:
      "Jolpica results + qualifying 2014–2025 ဖြင့် train လုပ်ထားသော model အစစ်ဖြစ်သည် (driver-race row 5,611၊ ပြိုင်ပွဲ 275)။ အောက်က 2026 ခန့်မှန်းချက်အားလုံးက out-of-sample ဖြစ်သည် — model က ဒီပြိုင်ပွဲများကို မမြင်ဖူးပါ။ Feature များက ပြိုင်ပွဲမတိုင်မီ အချက်များသာ (grid၊ qualifying gap၊ form၊ team form၊ circuit history၊ experience) ဖြစ်သဖြင့် ပြိုင်ပွဲအတွင်း အချက်များ leak မဖြစ်ပါ။",
    raceLabel: "2026 ပြိုင်ပွဲ",
    colDriver: "Driver",
    colGrid: "Grid",
    colWin: "နိုင်ခြေ %",
    colPodium: "Podium %",
    colPredFinish: "ခန့်မှန်း finish",
    colDnf: "DNF risk %",
    colActual: "အစစ် finish",
    colDelta: "အစစ် − ခန့်မှန်း",
    deltaNote:
      "Delta = အစစ် finish မှ ခန့်မှန်း finish နှုတ်ထားသည်။ အနှုတ် (အစိမ်း) ဆိုလျှင် model မျှော်လင့်တာထက် ကောင်းအောင် ပြီးခဲ့သည်၊ အပေါင်း (အနီ) ဆိုလျှင် ပိုဆိုးသည်။ Win % က field တစ်ခုလုံး 100% ဖြစ်အောင် normalize လုပ်ထားပြီး podium % က 300% ဖြစ်သည်။",
    winnerPick: "Model ရွေးသော winner",
    actualWinner: "အစစ် winner",
    pickRight: "ရွေးတာ မှန်သည်",
    pickWrong: "ရွေးတာ လွဲသည်",
    whatIfTitle: "Grid what-if — Abu Dhabi GP 2026 (နောက်ဆုံး ပြိုင်ပွဲ)",
    whatIfNote:
      "Driver တစ်ဦးကို grid အခြားနေရာ ပြောင်းကြည့်လျှင် exported model က win / podium / finish / DNF ကို browser အတွင်း live ပြန်တွက်ပေးသည်။ Grid မှ ဆင်းသက်သော feature များသာ ပြောင်းသည် (grid၊ pole၊ front-row၊ top-3၊ 1/grid၊ grid × quali gap)၊ form နှင့် history က ပြိုင်ပွဲမတိုင်မီ အတိုင်းပဲ ဖြစ်သည်။ Original grid တွင် အပေါ်က precomputed table နှင့် အတိအကျ တူသည်။",
    whatIfDriver: "Driver",
    whatIfGrid: "Grid နေရာ အသစ်",
    resetGrid: "Original grid သို့ ပြန်ထား",
    changed: "ပြောင်းထား",
    modelCard: "Model card — backtest အမှန်အတိုင်း",
    modelWhat:
      "Win နှင့် podium: 0.5 × logistic regression + 0.5 × histogram gradient boosting (depth-2 tree 200)။ DNF: 0.5 × logistic regression + 0.5 × gradient boosting (tree 300)။ Finish position: ridge regression။ Pre-race feature 30 ခု။ Shipped model ကို 2014–2025 ဖြင့် train လုပ်ထားသည်။",
    backtestTitle: "Backtest: train 2014–2023၊ test 2024–2026 (ပြိုင်ပွဲ 71)",
    btWinner: "Winner top-1 ရွေးမှု",
    btWinnerModel: "Model 53.5% (38/71)",
    btWinnerBase: "Pole-sitter baseline 59.2% (42/71)",
    btWinnerNote:
      "Winner ရွေးရာတွင် model က pole-sitter ကို ဒီအတိုင်း ရွေးတာကို မနိုင်ပါ။ Model ၏ တန်ဖိုးက ရွေးမှုတစ်ခုတည်း မဟုတ်ဘဲ field တစ်ခုလုံးပေါ် probability distribution ဖြစ်သည်။",
    btLogLoss: "Win log loss 0.096 · Brier 0.029 (normalized)။ Calibration: ခန့်မှန်း 13.8% → အစစ် 13.4%၊ ခန့်မှန်း 49.6% → အစစ် 50.0%။",
    btPodium: "Podium precision@3: model 67.1% = grid top-3 baseline 67.1%။ Podium log loss 0.205။",
    btFinish: "Finish position MAE: model 3.15 နေရာ၊ grid-order baseline 3.27။",
    btDnf: "DNF log loss 0.406၊ constant-rate baseline 0.416 (DNF rate 14.3%)။",
    walkTitle: "Walk-forward (နှစ်တိုင်း ပြန် train) 2021–2026၊ ပြိုင်ပွဲ 137",
    walkNote:
      "Model top-1 54.7% (75/137)၊ pole 56.2% (77/137)။ 2023 (86% vs 64%) နှင့် 2026 (70% vs 65%) တွင် model သာသည်။",
    evalTitle: "Shipped model ၏ 2026 ရလဒ် (ပြိုင်ပွဲ 23၊ out-of-sample)",
    evalNote:
      "Top-1 69.6% (16/23) vs pole 65.2% (15/23)၊ finish MAE 3.35 vs grid 3.55၊ podium precision@3 63.8% vs grid 59.4%။ Season တစ်ခုက sample နည်းသဖြင့် အပေါ်က backtest နှင့် တွဲဖတ်ပါ။",
    limitsTitle: "ကန့်သတ်ချက်များ",
    limits:
      "Free data တွင် weather၊ tyre compound၊ telemetry၊ safety-car အချက် မရှိသဖြင့် မသုံးပါ။ Safety car နှင့် DNF အများစုက ခန့်မှန်းရန် ခက်သည်။ Probability များက model ခန့်မှန်းချက်သာ ဖြစ်သည် — နိုင်ခြေ 40% ဆိုသည်မှာ 60% ရှုံးနိုင်သေးသည်။",
    dnfMark: "DNF",
  },
} as const;

function pct(v: number): string {
  return `${(v * 100).toFixed(2)}%`;
}

export function PredictionTab({ lang, race, series }: { lang: Lang; race: RaceData; series: Map<string, DriverSeries> }) {
  const t = P[lang];
  const races = useMemo(() => {
    const seen = new Map<number, { round: number; raceName: string; date: string }>();
    for (const r of predictions2026) {
      if (!seen.has(r.round)) seen.set(r.round, { round: r.round, raceName: r.raceName, date: r.date });
    }
    return [...seen.values()].sort((a, b) => a.round - b.round);
  }, []);
  const [round, setRound] = useState(23);
  const rows = useMemo(
    () =>
      predictions2026
        .filter((r) => r.round === round)
        .sort((a, b) => b.win_p - a.win_p),
    [round],
  );
  const pick = rows[0];
  const actualWinner = rows.find((r) => r.actual_finish === 1);

  // ---- Grid what-if (latest race, live JS inference) ----
  const [gridOverrides, setGridOverrides] = useState<Record<string, number>>({});
  const whatIf = useMemo(() => {
    const featureRows = latestRaceFeatures.map((r) => {
      const g = gridOverrides[r.driverId];
      return g !== undefined && g !== r.grid ? withGrid(r.features, g) : r.features;
    });
    const preds = predictField(featureRows);
    return latestRaceFeatures
      .map((r, i) => ({ row: r, pred: preds[i] as (typeof preds)[number], grid: gridOverrides[r.driverId] ?? r.grid }))
      .sort((a, b) => b.pred.winP - a.pred.winP);
  }, [gridOverrides]);
  const anyChanged = Object.entries(gridOverrides).some(
    ([id, g]) => latestRaceFeatures.find((r) => r.driverId === id)?.grid !== g,
  );

  const setGrid = (driverId: string, grid: number) => {
    setGridOverrides((prev) => {
      const next = { ...prev };
      // Swapping keeps the grid a permutation: whoever held the slot takes
      // the mover's old slot.
      const mover = latestRaceFeatures.find((r) => r.driverId === driverId);
      const moverOld = next[driverId] ?? mover?.grid ?? grid;
      for (const r of latestRaceFeatures) {
        const cur = next[r.driverId] ?? r.grid;
        if (r.driverId !== driverId && cur === grid) next[r.driverId] = moverOld;
      }
      next[driverId] = grid;
      return next;
    });
  };

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.intro}</p>
        <label className="mt-4 flex flex-col">
          <span className="eyebrow">{t.raceLabel}</span>
          <select
            className="u-select text-lg font-bold"
            aria-label={t.raceLabel}
            value={round}
            onChange={(e) => setRound(Number(e.target.value))}
          >
            {races.map((r) => (
              <option key={r.round} value={r.round}>
                {r.round}. {r.raceName} · {r.date}
              </option>
            ))}
          </select>
        </label>
        {pick && actualWinner && (
          <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span>
              <span className="eyebrow mr-2">{t.winnerPick}</span>
              <span className="font-bold">{pick.code}</span>{" "}
              <span className="tnum text-[var(--dim)]">{pct(pick.win_p)}</span>
            </span>
            <span>
              <span className="eyebrow mr-2">{t.actualWinner}</span>
              <span className="font-bold">{actualWinner.code}</span>
            </span>
            <span
              className="font-bold"
              style={{ color: pick.driverId === actualWinner.driverId ? "var(--good)" : "var(--accent)" }}
            >
              {pick.driverId === actualWinner.driverId ? t.pickRight : t.pickWrong}
            </span>
          </p>
        )}
        <div className="mt-3 overflow-x-auto">
          <table className="timing-table text-sm sm:text-base">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.colDriver}</th>
                <th className="text-right">{t.colGrid}</th>
                <th className="text-right">{t.colWin}</th>
                <th className="hidden text-right sm:table-cell">{t.colPodium}</th>
                <th className="hidden text-right sm:table-cell">{t.colPredFinish}</th>
                <th className="hidden text-right md:table-cell">{t.colDnf}</th>
                <th className="text-right">{t.colActual}</th>
                <th className="text-right">{t.colDelta}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const delta = r.actual_finish - r.pred_finish;
                return (
                  <tr key={r.driverId}>
                    <td className="tnum text-[var(--dim)]">{i + 1}</td>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                        <span className="font-bold">{r.code}</span>
                        <span className="hidden text-[var(--dim)] lg:inline">{r.driverName}</span>
                        <span className="hidden text-sm text-[var(--dim)] md:inline">{r.constructorName}</span>
                      </span>
                    </td>
                    <td className="tnum text-right">{r.grid === 0 ? "PL" : r.grid}</td>
                    <td className="tnum text-right font-bold">{pct(r.win_p)}</td>
                    <td className="tnum hidden text-right sm:table-cell">{pct(r.pod_p)}</td>
                    <td className="tnum hidden text-right sm:table-cell">{r.pred_finish.toFixed(1)}</td>
                    <td className="tnum hidden text-right text-[var(--dim)] md:table-cell">{pct(r.dnf_p)}</td>
                    <td className="tnum text-right">
                      P{r.actual_finish}
                      {r.actual_dnf ? <span className="ml-1 text-xs font-bold text-[var(--accent)]">{t.dnfMark}</span> : null}
                    </td>
                    <td
                      className="tnum text-right font-bold"
                      style={{ color: delta < -0.05 ? "var(--good)" : delta > 0.05 ? "var(--accent)" : "var(--dim)" }}
                    >
                      {delta >= 0 ? "+" : ""}
                      {delta.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 max-w-3xl text-sm text-[var(--dim)]">{t.deltaNote}</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <button
            type="button"
            className="text-link font-bold"
            onClick={() =>
              downloadShareCard({
                title: `2026 ${races.find((r) => r.round === round)?.raceName ?? "Grand Prix"}`,
                subtitle:
                  lang === "my"
                    ? "ML win probability — model estimate (1200x630 share card)"
                    : "ML win probability — model estimate (1200x630 share card)",
                rows: rows.map((r) => ({
                  code: r.code,
                  name: r.driverName,
                  constructorName: r.constructorName,
                  constructorId: r.constructorId,
                  winP: r.win_p,
                  podiumP: r.pod_p,
                })),
                lang,
              })
            }
          >
            {lang === "my" ? "Share card PNG download (1200x630)" : "Download share card PNG (1200x630)"}
          </button>
          <button
            type="button"
            className="text-link font-bold"
            onClick={() =>
              downloadCsv(
                `f1-prediction-2026-${round}.csv`,
                ["round", "race", "driver_code", "driver", "constructor", "grid", "win_pct", "podium_pct", "pred_finish", "dnf_pct", "actual_finish", "actual_dnf"],
                rows.map((r) => [
                  round,
                  races.find((x) => x.round === round)?.raceName ?? "",
                  r.code, r.driverName, r.constructorName, r.grid,
                  (r.win_p * 100).toFixed(2), (r.pod_p * 100).toFixed(2),
                  r.pred_finish.toFixed(2), (r.dnf_p * 100).toFixed(2),
                  r.actual_finish, r.actual_dnf ? 1 : 0,
                ]),
              )
            }
          >
            {lang === "my" ? "Prediction CSV download" : "Download prediction CSV"}
          </button>
        </div>
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.whatIfTitle}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.whatIfNote}</p>
        {anyChanged && (
          <button type="button" className="text-link font-bold" onClick={() => setGridOverrides({})}>
            {t.resetGrid}
          </button>
        )}
        <div className="mt-2 overflow-x-auto">
          <table className="timing-table text-sm sm:text-base">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.colDriver}</th>
                <th>{t.whatIfGrid}</th>
                <th className="text-right">{t.colWin}</th>
                <th className="hidden text-right sm:table-cell">{t.colPodium}</th>
                <th className="hidden text-right sm:table-cell">{t.colPredFinish}</th>
                <th className="hidden text-right md:table-cell">{t.colDnf}</th>
              </tr>
            </thead>
            <tbody>
              {whatIf.map(({ row: r, pred, grid }, i) => (
                <tr key={r.driverId}>
                  <td className="tnum text-[var(--dim)]">{i + 1}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                      <span className="font-bold">{r.code}</span>
                      <span className="hidden text-[var(--dim)] lg:inline">{r.driverName}</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-2">
                      <select
                        className="u-select tnum"
                        aria-label={`${t.whatIfGrid} — ${r.code}`}
                        value={grid}
                        onChange={(e) => setGrid(r.driverId, Number(e.target.value))}
                      >
                        {Array.from({ length: latestRaceFeatures.length }, (_, k) => k + 1).map((g) => (
                          <option key={g} value={g}>
                            P{g}
                          </option>
                        ))}
                      </select>
                      {grid !== r.grid && (
                        <span className="text-xs font-bold text-[var(--accent)]">
                          {t.changed} (P{r.grid})
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="tnum text-right font-bold">{pct(pred.winP)}</td>
                  <td className="tnum hidden text-right sm:table-cell">{pct(pred.podP)}</td>
                  <td className="tnum hidden text-right sm:table-cell">{pred.fin.toFixed(1)}</td>
                  <td className="tnum hidden text-right text-[var(--dim)] md:table-cell">{pct(pred.dnf)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <WeatherEloSection lang={lang} />
      <PitOptimizerSection lang={lang} race={race} series={series} />

      <section>
        <h3 className="serif text-2xl font-bold">{t.modelCard}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.modelWhat}</p>
        <div className="mt-5 space-y-6">
          <div className="rule pt-3">
            <div className="eyebrow">{t.backtestTitle}</div>
            <p className="tnum mt-2 text-lg">
              {t.btWinner}: <span className="font-bold">{t.btWinnerModel}</span>
              {"  ·  "}
              <span className="font-bold">{t.btWinnerBase}</span>
            </p>
            <p className="mt-1 max-w-3xl">{t.btWinnerNote}</p>
            <ul className="mt-2 space-y-1 text-[var(--dim)]">
              <li>{t.btLogLoss}</li>
              <li>{t.btPodium}</li>
              <li>{t.btFinish}</li>
              <li>{t.btDnf}</li>
            </ul>
          </div>
          <div className="rule pt-3">
            <div className="eyebrow">{t.walkTitle}</div>
            <p className="mt-2 max-w-3xl">{t.walkNote}</p>
          </div>
          <div className="rule pt-3">
            <div className="eyebrow">{t.evalTitle}</div>
            <p className="mt-2 max-w-3xl">{t.evalNote}</p>
          </div>
          <div className="rule pt-3">
            <div className="eyebrow">{t.limitsTitle}</div>
            <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.limits}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---- Weather + Elo model section ----
const WE = {
  en: {
    title: "Weather + Elo model — forecast what-if",
    note: "Retrained with Open-Meteo historical weather (275 race days) and driver Elo ratings (pairwise-vs-field, K=32, debut 1500). Honest backtest (train 2014–2023, test 2024–2026): base model top-1 53.5%, finish MAE 3.149; +Elo top-1 54.9%, MAE 3.127 — a clear win; +weather+Elo top-1 53.5%, MAE 3.198 — weather does not clearly help, partly because training used actual race-day weather, not a forecast. Move the forecast sliders and the weather model recomputes the latest race field live; treat it as a sensitivity check, not a better prediction.",
    rain: "Forecast rain (mm, race window)",
    temp: "Forecast temperature (°C)",
    dry: "Dry",
    wet: "Wet",
    colDriver: "Driver",
    colWin: "Win %",
    colDelta: "vs dry",
    colPodium: "Podium %",
    colElo: "Elo",
    eloTitle: "Driver Elo ratings — end of 2026",
    eloNote: "Pairwise-vs-field Elo over 2014–2026 results. Elo alone picks the winner only 31.0% of the time in the backtest — it is a form rating, not a race predictor by itself. Its value is as a model feature (finish MAE 3.149 → 3.127).",
  },
  my: {
    title: "Weather + Elo model — forecast what-if",
    note: "Open-Meteo historical weather (ပြိုင်ပွဲနေ့ 275) နှင့် driver Elo rating (pairwise-vs-field, K=32, debut 1500) ထည့်ပြီး ပြန် train ထားသည်။ Backtest အမှန်အတိုင်း (train 2014–2023, test 2024–2026): base model top-1 53.5%, finish MAE 3.149; +Elo top-1 54.9%, MAE 3.127 — ရှင်းရှင်းသာသည်; +weather+Elo top-1 53.5%, MAE 3.198 — weather က ရှင်းရှင်း မကူညီပါ၊ training တွင် forecast မဟုတ်ဘဲ ပြိုင်ပွဲနေ့ weather အစစ်သုံးခဲ့ခြင်းလည်း အကြောင်းတစ်ခုဖြစ်သည်။ Forecast slider ရွှေ့လျှင် weather model က နောက်ဆုံးပြိုင်ပွဲ field ကို live ပြန်တွက်ပေးသည် — sensitivity စစ်ခြင်းအဖြစ်သာ သုံးပါ၊ ပိုကောင်းသော ခန့်မှန်းချက် မဟုတ်ပါ။",
    rain: "Forecast မိုး (mm, ပြိုင်ပွဲအချိန်)",
    temp: "Forecast အပူချိန် (°C)",
    dry: "ခြောက်",
    wet: "စို",
    colDriver: "Driver",
    colWin: "နိုင်ခြေ %",
    colDelta: "dry နှင့် ကွာ",
    colPodium: "Podium %",
    colElo: "Elo",
    eloTitle: "Driver Elo rating — 2026 အဆုံး",
    eloNote: "2014–2026 ရလဒ်များပေါ် pairwise-vs-field Elo။ Elo တစ်ခုတည်းက backtest တွင် winner ကို 31.0% သာ မှန်အောင် ရွေးနိုင်သည် — form rating ဖြစ်ပြီး ပြိုင်ပွဲ predictor မဟုတ်ပါ။ တန်ဖိုးက model feature အဖြစ် ဖြစ်သည် (finish MAE 3.149 → 3.127)။",
  },
} as const;

function WeatherEloSection({ lang }: { lang: Lang }) {
  const t = WE[lang];
  const [rain, setRain] = useState(0);
  const [temp, setTemp] = useState(26);
  const rows = useMemo(() => {
    const dryPreds = predictWeatherField(
      latestWeatherFeatures.map((r) => withWeather(r.features, 0, temp)),
    );
    const preds = predictWeatherField(
      latestWeatherFeatures.map((r) => withWeather(r.features, rain, temp)),
    );
    return latestWeatherFeatures
      .map((r, i) => ({
        row: r,
        pred: preds[i] as (typeof preds)[number],
        dryWin: (dryPreds[i] as (typeof dryPreds)[number]).winP,
        elo: r.features["elo_pre"] ?? null,
      }))
      .sort((a, b) => b.pred.winP - a.pred.winP);
  }, [rain, temp]);
  return (
    <section>
      <h3 className="serif text-2xl font-bold">{t.title}</h3>
      <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.note}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">
            {t.rain}: <span className="tnum text-[var(--text)]">{rain.toFixed(1)} mm ({rain >= 0.5 ? t.wet : t.dry})</span>
          </span>
          <input
            type="range"
            className="scrub"
            aria-label={t.rain}
            min={0}
            max={10}
            step={0.5}
            value={rain}
            onChange={(e) => setRain(Number(e.target.value))}
          />
        </label>
        <label className="block">
          <span className="eyebrow">
            {t.temp}: <span className="tnum text-[var(--text)]">{temp} °C</span>
          </span>
          <input
            type="range"
            className="scrub"
            aria-label={t.temp}
            min={8}
            max={42}
            step={1}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="timing-table text-sm sm:text-base">
          <thead>
            <tr>
              <th>#</th>
              <th>{t.colDriver}</th>
              <th className="text-right">{t.colWin}</th>
              <th className="text-right">{t.colDelta}</th>
              <th className="hidden text-right sm:table-cell">{t.colPodium}</th>
              <th className="hidden text-right md:table-cell">{t.colElo}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ row: r, pred, dryWin, elo }, i) => {
              const delta = (pred.winP - dryWin) * 100;
              return (
                <tr key={r.driverId}>
                  <td className="tnum text-[var(--dim)]">{i + 1}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                      <span className="font-bold">{r.code}</span>
                      <span className="hidden text-[var(--dim)] lg:inline">{r.driverName}</span>
                    </span>
                  </td>
                  <td className="tnum text-right font-bold">{pct(pred.winP)}</td>
                  <td
                    className="tnum text-right"
                    style={{ color: delta > 0.05 ? "var(--good)" : delta < -0.05 ? "var(--accent)" : "var(--dim)" }}
                  >
                    {delta >= 0 ? "+" : ""}{delta.toFixed(2)}%
                  </td>
                  <td className="tnum hidden text-right sm:table-cell">{pct(pred.podP)}</td>
                  <td className="tnum hidden text-right text-[var(--dim)] md:table-cell">
                    {elo !== null ? elo.toFixed(0) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="rule mt-8 pt-3">
        <div className="eyebrow">{t.eloTitle}</div>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.eloNote}</p>
        <div className="mt-3 grid gap-x-10 sm:grid-cols-2">
          {[eloRatings.slice(0, 11), eloRatings.slice(11, 22)].map((half, hi) => (
            <table key={hi} className="timing-table text-sm sm:text-base">
              <tbody>
                {half.map((r, i) => (
                  <tr key={r.driverId}>
                    <td className="tnum text-[var(--dim)]">{hi * 11 + i + 1}</td>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                        <span className="font-bold">{r.code}</span>
                        <span className="hidden text-[var(--dim)] md:inline">{r.name}</span>
                      </span>
                    </td>
                    <td className="tnum text-right font-bold">{r.elo.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Pit strategy optimizer ----
const PO = {
  en: {
    title: "Pit strategy optimizer",
    note: "Simulation from this race's real lap times: tyre degradation is the pooled slope of clean lap time against tyre age plus an assumed 0.04 s/lap fuel-burn correction (same assumption as the Analysis tab — without it fuel burn masks tyre wear and the model wrongly prefers 0 stops), pit loss is the median real pit-lane time. The model is compound-neutral (soft/medium/hard pace differences are not in the lap-time feed), so when two strategies land within about a second it is a toss-up, not a verdict. Traffic, safety cars and undercut battles are not simulated.",
    noData: "Not enough lap/pit data in this race to simulate strategies.",
    degradation: "Degradation",
    pitLoss: "Pit loss (median lane time)",
    raceLaps: "Race laps",
    strategy: "Strategy",
    bestWindow: "Best pit lap(s)",
    window: "Window (within 1s)",
    totalDelta: "Modelled total vs best",
    stops0: "0 stops",
    stops1: "1 stop",
    stops2: "2 stops",
    caveat:
      "0 stops is shown only as a model comparison — a dry race requires two tyre compounds, so the best legal strategy is 1 or 2 stops.",
    notAllowed: "not allowed",
  },
  my: {
    title: "Pit strategy optimizer",
    note: "ဒီပြိုင်ပွဲ lap time အစစ်များမှ simulation ဖြစ်သည် — tyre degradation က clean lap time နှင့် tyre age ၏ pooled slope ကို fuel-burn correction 0.04 s/lap ပေါင်းထားသည် (Analysis tab နှင့် တူညီသော ယူဆချက်)၊ pit loss က pit-lane အချိန် အစစ် median ဖြစ်သည်။ Model က compound-neutral ဖြစ်သည် (soft/medium/hard pace ကွာခြားချက်က lap-time feed တွင် မပါ)၊ ထို့ကြောင့် strategy နှစ်ခု တစ်စက္ကန့်ခန့်အတွင်း ကွာလျှင် အဖြေမဟုတ်ဘဲ toss-up ဖြစ်သည်။ Traffic၊ safety car နှင့် undercut တိုက်ပွဲများ မပါပါ။",
    noData: "Strategy simulation အတွက် ဒီပြိုင်ပွဲတွင် lap/pit data မလုံလောက်ပါ။",
    degradation: "Degradation",
    pitLoss: "Pit loss (lane time median)",
    raceLaps: "Race lap",
    strategy: "Strategy",
    bestWindow: "အကောင်းဆုံး pit lap",
    window: "Window (1s အတွင်း)",
    totalDelta: "Model စုစုပေါင်း ကွာခြားချက်",
    stops0: "0 stop",
    stops1: "1 stop",
    stops2: "2 stop",
    caveat:
      "0 stop က model နှိုင်းယှဉ်ရန်အတွက်သာ ပြထားသည် — dry race တွင် compound နှစ်မျိုး သုံးရသဖြင့် တရားဝင် အကောင်းဆုံးက 1 stop သို့မဟုတ် 2 stop ဖြစ်သည်။",
    notAllowed: "မရပါ",
  },
} as const;

function PitOptimizerSection({
  lang,
  race,
  series,
}: {
  lang: Lang;
  race: RaceData;
  series: Map<string, DriverSeries>;
}) {
  const t = PO[lang];
  const result = useMemo(() => {
    const totalLaps = Math.max(0, ...race.results.map((r) => r.laps));
    const pitDurations = race.pitStops
      .map((p) => p.durationSec)
      .filter((v): v is number => v !== null);
    const pitLoss = median(pitDurations);
    // Pooled degradation: clean lap time vs tyre age (laps since last stop),
    // each driver centred on their own median to remove car pace.
    const ages: number[] = [];
    const deltas: number[] = [];
    for (const s of series.values()) {
      if (s.medianClean === null) continue;
      const stops = [...s.pitLaps].sort((a, b) => a - b);
      for (const { lap, timeSec } of s.cleanLaps) {
        const lastStop = stops.filter((p) => p < lap).pop() ?? 0;
        ages.push(lap - lastStop);
        deltas.push(timeSec - s.medianClean);
      }
    }
    const reg = regress(ages, deltas);
    if (totalLaps < 20 || pitLoss === null || !reg) return null;
    // Observed slope = tyre wear - fuel-burn benefit; add the assumed
    // fuel rate back (fuel effect depends on lap, not stops, so it
    // cancels between strategies). Uncorrected Abu Dhabi 2026 slope was
    // +0.022 s/lap and the model wrongly crowned 0 stops.
    const deg = Math.max(0, reg.slope + 0.04);
    const base = median(
      [...series.values()].map((s) => s.medianClean).filter((v): v is number => v !== null),
    ) ?? 90;
    const totalFor = (stops: number[]) => {
      let total = stops.length * pitLoss;
      let age = 0;
      for (let lap = 1; lap <= totalLaps; lap++) {
        age += 1;
        total += base + deg * age;
        if (stops.includes(lap)) age = 0;
      }
      return total;
    };
    const bestOf = (nStops: number) => {
      let best: { stops: number[]; total: number } | null = null;
      const all: { stops: number[]; total: number }[] = [];
      if (nStops === 0) {
        const total = totalFor([]);
        return { best: { stops: [] as number[], total }, all: [{ stops: [] as number[], total }] };
      }
      if (nStops === 1) {
        for (let a = 5; a <= totalLaps - 5; a++) {
          const total = totalFor([a]);
          all.push({ stops: [a], total });
          if (!best || total < best.total) best = { stops: [a], total };
        }
      } else {
        for (let a = 5; a <= totalLaps - 12; a++) {
          for (let b = a + 7; b <= totalLaps - 5; b++) {
            const total = totalFor([a, b]);
            all.push({ stops: [a, b], total });
            if (!best || total < best.total) best = { stops: [a, b], total };
          }
        }
      }
      return { best: best as { stops: number[]; total: number }, all };
    };
    const strategies = [0, 1, 2].map((n) => ({ n, ...bestOf(n) }));
    // Best *legal* strategy: dry races require two compounds (0 stops
    // stays in the table only as a model comparison).
    const bestTotal = Math.min(
      ...strategies.filter((s) => s.n >= 1).map((s) => s.best.total),
    );
    return { totalLaps, pitLoss, deg, r2: reg.r2, strategies, bestTotal };
  }, [race, series]);

  return (
    <section>
      <h3 className="serif text-2xl font-bold">
        {t.title} — {race.race.season} {race.race.raceName}
      </h3>
      <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.note}</p>
      {!result ? (
        <p className="mt-3 text-[var(--dim)]">{t.noData}</p>
      ) : (
        <>
          <p className="tnum mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <span><span className="eyebrow mr-2">{t.degradation}</span><span className="font-bold">+{result.deg.toFixed(3)} s/lap</span> <span className="text-[var(--dim)]">(R² {result.r2.toFixed(2)})</span></span>
            <span><span className="eyebrow mr-2">{t.pitLoss}</span><span className="font-bold">{result.pitLoss.toFixed(1)}s</span></span>
            <span><span className="eyebrow mr-2">{t.raceLaps}</span><span className="font-bold">{result.totalLaps}</span></span>
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="timing-table text-sm sm:text-base">
              <thead>
                <tr>
                  <th>{t.strategy}</th>
                  <th>{t.bestWindow}</th>
                  <th className="hidden sm:table-cell">{t.window}</th>
                  <th className="text-right">{t.totalDelta}</th>
                </tr>
              </thead>
              <tbody>
                {result.strategies.map(({ n, best, all }) => {
                  const near = all.filter((a) => a.total <= best.total + 1);
                  const firstLaps = near.map((a) => a.stops[0] ?? 0).filter((v) => v > 0);
                  const window =
                    firstLaps.length > 0
                      ? `${Math.min(...firstLaps)}–${Math.max(...firstLaps)}`
                      : "—";
                  const delta = best.total - result.bestTotal;
                  return (
                    <tr key={n} style={delta === 0 && n >= 1 ? { background: "var(--panel-2)" } : undefined}>
                      <td className="font-bold">{n === 0 ? t.stops0 : n === 1 ? t.stops1 : t.stops2}</td>
                      <td className="tnum">{best.stops.length > 0 ? best.stops.join(" & ") : "—"}</td>
                      <td className="tnum hidden text-[var(--dim)] sm:table-cell">{window}</td>
                      <td className="tnum text-right font-bold" style={{ color: delta === 0 && n >= 1 ? "var(--good)" : undefined }}>
                        {n === 0
                          ? `${delta >= 0 ? "+" : "−"}${Math.abs(delta).toFixed(2)}s (${t.notAllowed})`
                          : delta === 0
                            ? "best"
                            : `+${delta.toFixed(2)}s`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-[var(--dim)]">{t.caveat}</p>
        </>
      )}
    </section>
  );
}
