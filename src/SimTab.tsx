// Simulator tab: championship Monte Carlo, fantasy picker, era comparison.
// Elo ratings are real (end of 2026); car factors and fantasy prices are
// illustrative assumptions, labelled and adjustable. 2026 is complete
// (ANT champion, 442 pts), so the Monte Carlo is a next-season /
// hypothetical tool; start-points inputs also allow in-season use.
import { useMemo, useRef, useState } from "react";
import { teamColor, type Lang, type SeasonData } from "./lib";
import {
  DEFAULT_CAR_FACTOR,
  ERA_SENNA,
  ERA_VERSTAPPEN,
  bestFantasyTeam,
  fantasyDrivers,
  runMonteCarlo,
  type McResult,
} from "./sim";

const S = {
  en: {
    mcTitle: "Championship Monte Carlo simulator",
    mcNote:
      "2026 is complete (Antonelli champion, 442 pts), so this simulates a hypothetical next season: 23 GPs + 6 sprints, Plackett-Luce race rankings from end-of-2026 driver Elo plus an adjustable team car factor, a per-season form swing, and DNF chance. Elo is real data; car factors are illustrative assumptions — move them and re-run to see sensitivity. Not betting advice.",
    sims: "Simulations",
    run: "Run simulation",
    running: "Running…",
    carFactor: "Car factor (Elo pts, illustrative)",
    dnf: "DNF chance per race",
    driver: "Driver",
    titlePct: "Title %",
    top3: "Top-3 %",
    avgPts: "Avg points",
    avgWins: "Avg wins",
    strength: "Strength",
    fantasyTitle: "Fantasy F1 picker (ML probabilities)",
    fantasyNote:
      "Expected points come from the ML model distribution for the latest race (win/podium probabilities, predicted finish, DNF risk). Prices are an illustrative formula of expected points, not a real fantasy game. The picker exhaustively searches every 5-driver team under budget; the captain scores double.",
    budget: "Budget ($m)",
    optimal: "Optimal team",
    captain: "Captain (2x)",
    cost: "Cost",
    expected: "Expected points",
    price: "Price",
    value: "Value (E/$m)",
    win: "Win %",
    podium: "Podium %",
    eraTitle: "Era comparison — Senna vs Verstappen",
    eraNote:
      "Windows chosen for peak dominance: Senna 1988–1994 and Verstappen 2021–2026. Pole counts are curated records (raw qualifying data is unreliable before 1994). Points totals are NOT comparable across eras — the systems differ — so rates per entry are compared instead.",
    entered: "Entries",
    wins: "Wins",
    winRate: "Win rate",
    poles: "Poles",
    poleRate: "Pole rate",
    podiums: "Podiums",
    podiumRate: "Podium rate",
    titles: "Titles",
    pointsSystem: "Points system",
    car: "Reference car",
    weight: "Weight",
    power: "Power",
    ptw: "Power/weight",
    otherTeams: "Other teams are fixed at 0 — only the four above are adjustable.",
    topShown: "Top 12 of 22 drivers shown.",
    staleInputs: "Inputs changed since this run — re-run to update.",
    noTeam: "No 5-driver team fits this budget — raise it.",
    simsWord: "sims",
  },
  my: {
    mcTitle: "Championship Monte Carlo simulator",
    mcNote:
      "2026 ပြီးဆုံးပြီ (Antonelli champion၊ 442 pts)၊ ထို့ကြောင့် ဒါက နောက် season hypothetical simulation ဖြစ်သည်: GP ၂၃ ပွဲ + sprint ၆ ပွဲ၊ 2026 အဆုံး driver Elo + ချိန်ညှိနိုင်သော team car factor မှ Plackett-Luce race ranking၊ season form swing နှင့် DNF chance ပါဝင်သည်။ Elo က data အစစ်၊ car factor က illustrative assumption — ရွှေ့ပြီး ပြန် run ကြည့်ပါ။ Betting advice မဟုတ်ပါ။",
    sims: "Simulation အရေအတွက်",
    run: "Simulation run ရန်",
    running: "Run နေသည်…",
    carFactor: "Car factor (Elo pts၊ illustrative)",
    dnf: "Race တစ်ပွဲ DNF chance",
    driver: "Driver",
    titlePct: "Title %",
    top3: "Top-3 %",
    avgPts: "ပျမ်းမျှ အမှတ်",
    avgWins: "ပျမ်းမျှ နိုင်ပွဲ",
    strength: "Strength",
    fantasyTitle: "Fantasy F1 picker (ML probability)",
    fantasyNote:
      "Expected point များက နောက်ဆုံးပြိုင်ပွဲအတွက် ML model distribution (win/podium probability၊ predicted finish၊ DNF risk) မှ လာသည်။ Price များက expected point ၏ illustrative formula ဖြစ်ပြီး fantasy game အစစ် မဟုတ်ပါ။ Picker က budget အတွင်း 5-driver team အားလုံးကို exhaustive search လုပ်သည်၊ captain က နှစ်ဆ ရသည်။",
    budget: "Budget ($m)",
    optimal: "အကောင်းဆုံး team",
    captain: "Captain (2x)",
    cost: "ကုန်ကျစရိတ်",
    expected: "Expected point",
    price: "Price",
    value: "Value (E/$m)",
    win: "Win %",
    podium: "Podium %",
    eraTitle: "Era comparison — Senna vs Verstappen",
    eraNote:
      "Peak dominance window များ: Senna 1988–1994 နှင့် Verstappen 2021–2026။ Pole အရေအတွက်က curated record ဖြစ်သည် (1994 မတိုင်မီ qualifying data မယုံကြည်ရပါ)။ Points စုစုပေါင်းက era နှစ်ခုကြား နှိုင်းယှဉ်၍ မရပါ — system မတူသဖြင့် entry တစ်ခုချင်း rate များကိုသာ နှိုင်းသည်။",
    entered: "Entries",
    wins: "နိုင်ပွဲ",
    winRate: "Win rate",
    poles: "Pole",
    poleRate: "Pole rate",
    podiums: "Podium",
    podiumRate: "Podium rate",
    titles: "Title",
    pointsSystem: "Points system",
    car: "Reference car",
    weight: "အလေးချိန်",
    power: "Power",
    ptw: "Power/weight",
    otherTeams: "အခြား team များ 0 တွင် ပုံသေထားသည် — အထက်ပါ လေးသင်းသာ ချိန်ညှိနိုင်သည်။",
    topShown: "Driver ၂၂ ဦးအနက် ထိပ်ဆုံး ၁၂ ဦး ပြထားသည်။",
    staleInputs: "ဒီ run နောက်ပိုင်း input များ ပြောင်းသွားသည် — update ရန် ပြန် run ပါ။",
    noTeam: "ဒီ budget နှင့် ကိုက်သော 5-driver team မရှိပါ — budget တိုးပါ။",
    simsWord: "sim",
  },
} as const;

const TEAMS: [string, string][] = [
  ["mercedes", "Mercedes"],
  ["mclaren", "McLaren"],
  ["red_bull", "Red Bull"],
  ["ferrari", "Ferrari"],
];

export function SimTab({ season, lang }: { season: SeasonData; lang: Lang }) {
  const t = S[lang];
  const [sims, setSims] = useState(10000);
  const [carFactor, setCarFactor] = useState<Record<string, number>>({ ...DEFAULT_CAR_FACTOR });
  const [dnfPct, setDnfPct] = useState(5);
  const [results, setResults] = useState<McResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [ranWith, setRanWith] = useState<string | null>(null);
  const [ranKey, setRanKey] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const inputKey = JSON.stringify({ sims, dnfPct, carFactor });

  const run = () => {
    setRunning(true);
    // Let the button paint before the synchronous simulation blocks.
    setTimeout(() => {
      const out = runMonteCarlo({ sims, carFactor, dnfPct, races: 23, sprints: 6 });
      setResults(out);
      setRanWith(
        `${sims.toLocaleString()} ${t.simsWord} · DNF ${dnfPct}% · car ` +
          TEAMS.map(([id, label]) => `${label} ${carFactor[id] ?? 0}`).join(", "),
      );
      setRanKey(inputKey);
      setRunning(false);
      // Audit: results landed below the fold with no feedback.
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }, 30);
  };

  const fantasy = useMemo(() => fantasyDrivers(), []);
  const [budget, setBudget] = useState(100);
  const team = useMemo(() => bestFantasyTeam(fantasy, budget), [fantasy, budget]);
  const champ = season.driverStandings[0];

  const eraRows: [string, string, string][] = [
    [t.entered, String(ERA_SENNA.entered), String(ERA_VERSTAPPEN.entered)],
    [t.wins, String(ERA_SENNA.wins), String(ERA_VERSTAPPEN.wins)],
    [t.winRate, `${((ERA_SENNA.wins / ERA_SENNA.entered) * 100).toFixed(2)}%`, `${((ERA_VERSTAPPEN.wins / ERA_VERSTAPPEN.entered) * 100).toFixed(2)}%`],
    [t.poles, String(ERA_SENNA.poles), String(ERA_VERSTAPPEN.poles)],
    [t.poleRate, `${((ERA_SENNA.poles / ERA_SENNA.entered) * 100).toFixed(2)}%`, `${((ERA_VERSTAPPEN.poles / ERA_VERSTAPPEN.entered) * 100).toFixed(2)}%`],
    [t.podiums, String(ERA_SENNA.podiums), String(ERA_VERSTAPPEN.podiums)],
    [t.podiumRate, `${((ERA_SENNA.podiums / ERA_SENNA.entered) * 100).toFixed(1)}%`, `${((ERA_VERSTAPPEN.podiums / ERA_VERSTAPPEN.entered) * 100).toFixed(1)}%`],
    [t.titles, String(ERA_SENNA.titles), String(ERA_VERSTAPPEN.titles)],
    [t.pointsSystem, ERA_SENNA.pointsSystem, ERA_VERSTAPPEN.pointsSystem],
    [t.car, ERA_SENNA.car, ERA_VERSTAPPEN.car],
    [t.weight, `${ERA_SENNA.carWeightKg} kg`, `${ERA_VERSTAPPEN.carWeightKg} kg`],
    [t.power, ERA_SENNA.carPowerHp, ERA_VERSTAPPEN.carPowerHp],
    [t.ptw, ERA_SENNA.powerToWeight, ERA_VERSTAPPEN.powerToWeight],
  ];

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.mcTitle}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.mcNote}</p>
        {champ && (
          <p className="tnum mt-2 text-sm text-[var(--dim)]">
            {season.season}: {champ.driver.code} {champ.points} pts ·{" "}
            {season.driverStandings.slice(1, 5).map((d) => `${d.driver.code} ${d.points}`).join(" · ")}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="flex flex-col">
            <span className="eyebrow">{t.sims}</span>
            <select
              className="u-select tnum font-bold"
              aria-label={t.sims}
              value={sims}
              onChange={(e) => setSims(Number(e.target.value))}
            >
              {[2000, 10000, 20000].map((n) => (
                <option key={n} value={n}>{n.toLocaleString()}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col">
            <span className="eyebrow">{t.dnf}: <span className="tnum">{dnfPct}%</span></span>
            <input
              type="range"
              className="scrub w-32 sm:w-36"
              aria-label={t.dnf}
              min={0}
              max={15}
              step={1}
              value={dnfPct}
              onChange={(e) => setDnfPct(Number(e.target.value))}
            />
          </label>
          <button type="button" className="driver-toggle font-bold" disabled={running} onClick={run}>
            {running ? t.running : t.run}
          </button>
        </div>
        <p className="eyebrow mt-4">{t.carFactor}</p>
        <div className="mt-1 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {TEAMS.map(([id, label]) => (
            <label key={id} className="flex items-center gap-3">
              <span className="team-bar" style={{ background: teamColor(id) }} />
              <span className="w-20 flex-none font-bold sm:w-24">{label}</span>
              <input
                type="range"
                className="scrub flex-1"
                aria-label={`${t.carFactor} ${label}`}
                min={-60}
                max={90}
                step={5}
                value={carFactor[id] ?? 0}
                onChange={(e) => setCarFactor((prev) => ({ ...prev, [id]: Number(e.target.value) }))}
              />
              <span className="tnum w-10 flex-none text-right font-bold sm:w-12">
                {(carFactor[id] ?? 0) >= 0 ? "+" : ""}{carFactor[id] ?? 0}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-1 text-sm text-[var(--dim)]">{t.otherTeams}</p>
        {results && (
          <div ref={resultsRef}>
            <p className="tnum mt-4 text-sm text-[var(--dim)]">
              {ranWith} · {t.topShown}
              {ranKey !== null && ranKey !== inputKey ? ` ${t.staleInputs}` : ""}
            </p>
            <div className="overflow-x-auto">
              <table className="timing-table mt-1 text-sm sm:text-base">
                <thead>
                  <tr>
                    <th>#</th><th>{t.driver}</th>
                    <th className="text-right">{t.strength}</th>
                    <th className="text-right">{t.titlePct}</th>
                    <th className="text-right">{t.top3}</th>
                    <th className="text-right">{t.avgPts}</th>
                    <th className="text-right">{t.avgWins}</th>
                  </tr>
                </thead>
                <tbody>
                  {results.slice(0, 12).map((r, i) => (
                    <tr key={r.driverId} style={i === 0 ? { background: "var(--panel-2)" } : undefined}>
                      <td className="tnum text-[var(--dim)]">{i + 1}</td>
                      <td>
                        <span className="flex items-center gap-2">
                          <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                          <span className="font-bold">{r.code}</span>
                          <span className="hidden text-[var(--dim)] sm:inline">{r.name}</span>
                        </span>
                        <span
                          className="mt-1 block h-1"
                          style={{
                            width: `${Math.max(1, Math.min(100, r.titlePct))}%`,
                            background: "var(--accent)",
                            minWidth: r.titlePct > 0.05 ? 3 : 0,
                          }}
                          aria-hidden="true"
                        />
                      </td>
                      <td className="tnum text-right text-[var(--dim)]">{Math.round(r.strength)}</td>
                      <td className="tnum text-right font-bold">{r.titlePct.toFixed(2)}%</td>
                      <td className="tnum text-right">{r.top3Pct.toFixed(1)}%</td>
                      <td className="tnum text-right">{r.avgPoints.toFixed(1)}</td>
                      <td className="tnum text-right">{r.avgWins.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.fantasyTitle}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.fantasyNote}</p>
        <label className="mt-4 flex max-w-md items-center gap-3">
          <span className="eyebrow">{t.budget}</span>
          <input
            type="range"
            className="scrub flex-1"
            aria-label={t.budget}
            min={60}
            max={130}
            step={2.5}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
          <span className="tnum font-bold">${budget.toFixed(1)}m</span>
        </label>
        {!team && <p className="mt-4 text-[var(--dim)]">{t.noTeam}</p>}
        {team && (
          <div className="rule-strong mt-4 px-3 py-4" style={{ background: "var(--panel)" }}>
            <p className="eyebrow">{t.optimal}</p>
            <p className="serif mt-1 text-2xl font-bold">
              {team.drivers.map((d) => d.code).join(" · ")}
            </p>
            <p className="tnum mt-1">
              {t.captain}: <span className="font-bold" style={{ color: "var(--accent)" }}>{team.captain.code}</span>
              {"  ·  "}{t.cost}: <span className="font-bold">${team.cost.toFixed(1)}m</span>
              {"  ·  "}{t.expected}: <span className="font-bold">{team.expected.toFixed(2)}</span>
            </p>
            <p className="tnum mt-1 text-sm text-[var(--dim)]">
              {team.drivers
                .map((d) => `${d.code} E${d.expected.toFixed(2)} $${d.price.toFixed(1)}m`)
                .join(" · ")}
            </p>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="timing-table mt-3 text-sm sm:text-base">
            <thead>
              <tr>
                <th>{t.driver}</th>
                <th className="text-right">{t.win}</th>
                <th className="text-right">{t.podium}</th>
                <th className="text-right">E[pts]</th>
                <th className="text-right">{t.price}</th>
                <th className="text-right">{t.value}</th>
              </tr>
            </thead>
            <tbody>
              {fantasy.map((d) => {
                const inTeam = team?.drivers.some((x) => x.driverId === d.driverId);
                return (
                  <tr key={d.driverId} style={inTeam ? { background: "var(--panel-2)" } : undefined}>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="team-bar" style={{ background: teamColor(d.constructorId) }} />
                        <span className="font-bold">{d.code}</span>
                        {team?.captain.driverId === d.driverId && (
                          <span className="text-xs font-bold" style={{ color: "var(--accent)" }}>C</span>
                        )}
                        <span className="hidden text-[var(--dim)] sm:inline">{d.name}</span>
                      </span>
                    </td>
                    <td className="tnum text-right">{(d.winP * 100).toFixed(1)}%</td>
                    <td className="tnum text-right">{(d.podP * 100).toFixed(1)}%</td>
                    <td className="tnum text-right font-bold">{d.expected.toFixed(2)}</td>
                    <td className="tnum text-right">${d.price.toFixed(1)}m</td>
                    <td className="tnum text-right">{d.value.toFixed(3)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.eraTitle}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.eraNote}</p>
        <div className="overflow-x-auto">
          <table className="timing-table mt-3 text-sm sm:text-base">
            <thead>
              <tr>
                <th />
                <th>
                  {ERA_SENNA.name}
                  <span className="block text-xs font-normal normal-case tracking-normal text-[var(--dim)]">{ERA_SENNA.era}</span>
                </th>
                <th>
                  {ERA_VERSTAPPEN.name}
                  <span className="block text-xs font-normal normal-case tracking-normal text-[var(--dim)]">{ERA_VERSTAPPEN.era}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {eraRows.map(([label, a, b]) => (
                <tr key={label}>
                  <td className="text-[var(--dim)]">{label}</td>
                  <td className="tnum font-bold">{a}</td>
                  <td className="tnum font-bold">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          {[ERA_SENNA, ERA_VERSTAPPEN].map((era) => (
            <div key={era.name}>
              <p className="eyebrow">{era.name} — {era.era}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--dim)]">
                {era.context.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
