// Prediction tab: real trained ML model (see ml.ts / ml-data.ts).
// Precomputed out-of-sample predictions for every 2026 race, plus a live
// grid what-if for the latest race recomputed in the browser with the
// exported model. Backtest numbers are shown honestly against baselines.
import { useMemo, useState } from "react";
import { teamColor, type Lang } from "./lib";
import {
  latestRaceFeatures,
  predictField,
  predictions2026,
  withGrid,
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

export function PredictionTab({ lang }: { lang: Lang }) {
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
