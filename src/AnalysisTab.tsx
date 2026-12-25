// Analysis tab: deeper statistics computed from the race bundle (lap, pit,
// qualifying, results) plus season aggregates from the server. Estimates
// are labelled with their method in both languages.
import { useMemo, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import {
  driverRatings,
  gridFinish,
  paceRows,
  pitStats,
  qualiRows,
  raceStory,
  stintRows,
  undercutEvents,
  type PaceRow,
} from "./analysis";
import { STR, fmtLap, loadErrorText, teamColor, type DriverSeries, type Lang, type RaceData } from "./lib";

const A = {
  my: {
    title: "ခွဲခြမ်းစိတ်ဖြာမှု (Analysis)",
    intro:
      "ဒီ tab က ဂဏန်းအားလုံးကို Jolpica/Ergast အစစ်ဒေတာ (lap timing, pit stop, qualifying, results) မှ တွက်ထားသည်။ ခန့်မှန်းချက်ဖြစ်လျှင် နည်းလမ်းကို ရေးပြထားသည် — မခန့်မှန်းသင့်တာကို မခန့်မှန်းပါ။",
    noLap: "ဒီပြိုင်ပွဲအတွက် lap timing မရှိသဖြင့် pace/consistency/story ခွဲခြမ်းမှု မလုပ်နိုင်ပါ။ Qualifying နှင့် season ခွဲခြမ်းမှုကို အောက်မှာ ကြည့်နိုင်သည်။",
    paceTitle: "Pace နှင့် consistency",
    paceNote:
      "Clean lap = lap 1၊ pit ဝင်သည့် lap၊ pit ထွက် lap နှင့် driver ကိုယ်တိုင် median ၏ 107% ထက် နှေးသော lap များ ဖယ်ထားသည်။ Pace rank က clean lap median အစဉ်လိုက်၊ finish နှင့် နှိုင်းကြည့်ပါ။ SD နှင့် IQR နည်းလေ lap အချိန် တည်ငြိမ်လေ ဖြစ်သည်။",
    fuelRate: "Fuel ခန့်မှန်းနှုန်း",
    fuelNote:
      "Fuel-corrected pace က ခန့်မှန်းချက်ဖြစ်သည် — ကျန်နေသော fuel lap တစ်ပတ်စာလျှင် ရွေးထားသော စက္ကန့်နှုန်း နှုတ်ထားသည်။ တရားဝင် ဂဏန်း မဟုတ်ပါ။",
    paceRank: "Pace #",
    driver: "Driver",
    finish: "Finish",
    medianPace: "Median pace",
    gapBest: "အမြန်ဆုံးနှင့် ကွာ",
    fuelCorr: "Fuel-corrected",
    sd: "SD (s)",
    iqr: "IQR (s)",
    cleanN: "Clean lap",
    boxTitle: "Lap အချိန် ပြန့်ကားမှု (box plot)",
    boxNote:
      "Box က Q1–Q3 (အလယ် 50%)၊ အလယ်မျဉ်းက median၊ whisker က 5th–95th percentile ဖြစ်သည်။ Box ကျဉ်းလေ တည်ငြိမ်လေ။",
    stintTitle: "Stint degradation အပြည့်အစုံ",
    stintNote:
      "Driver အားလုံး၏ stint တိုင်း linear regression (clean lap ≥ 6 ရှိသော stint များသာ)။ Slope က lap တစ်ပတ်လျှင် နှေးလာသော စက္ကန့်။ Fuel-adjusted slope က fuel လျော့လာခြင်း အကျိုးကို ပြန်ပေါင်းထားသော tyre-only ခန့်မှန်းချက်။ R² မြင့်လေ မျဉ်းနှင့် ကိုက်ညီလေ။ Tyre compound က free ဒေတာတွင် မပါပါ။",
    stint: "Stint",
    lapsCol: "Lap များ",
    slope: "Slope (s/lap)",
    fuelAdjSlope: "Fuel-adj. slope",
    r2: "R²",
    undercutTitle: "Undercut / overcut — pit window gap အပြောင်းအလဲ",
    undercutNote:
      "အရင် pit ဝင်သူက နောက်မှ pit ဝင်သူ၏ နောက်မှာ 6s အတွင်း ရှိခဲ့ပြီး နောက်လူက 6 lap အတွင်း pit ဝင်သော အတွဲများ။ Swing က pit window တစ်လျှောက် တွက်ထားသော gap အပြောင်းအလဲဖြစ်သည် — pace နှင့် traffic လည်း ပါဝင်သဖြင့် pure undercut အကျိုး မဟုတ်ပါ။ အပေါင်းဆိုလျှင် အရင်ဝင်သူ အကျိုးရသည်။",
    attacker: "အရင် pit ဝင်",
    defender: "နောက်မှ pit ဝင်",
    gapBefore: "မဝင်ခင် gap",
    gapAfter: "နှစ်ဦးလုံး ဝင်ပြီး gap",
    swing: "Swing",
    noUndercut: "ဒီပြိုင်ပွဲမှာ သတ်မှတ်ချက်နှင့် ကိုက်သော pit window အတွဲ မရှိပါ။",
    pitTitle: "Pit strategy နှင့် duration",
    strategy: "Strategy အမျိုးအစား",
    stopUnit: "-stop",
    driverCount: "driver",
    stopLapHist: "Stop lap ဖြန့်ဝေမှု (5 lap အစုလိုက်)",
    durationDist: "Pit duration ဖြန့်ဝေမှု (1s အစုလိုက်)",
    durationStats: "Duration: အနည်းဆုံး {min}s · median {med}s · ပျမ်းမျှ {mean}s · အများဆုံး {max}s (n={n})",
    lossTitle: "Pit time loss — rival များနှင့် နှိုင်းယှဉ်",
    lossNote:
      "Time loss က ခန့်မှန်းချက်ဖြစ်သည် — in-lap နှင့် out-lap အချိန်ပေါင်းမှ median clean lap နှစ်ဆ နှုတ်ထားသည် (stop က ထို lap နှစ်ခုကြားတွင် ရှိသည်)။ Traffic နှင့် safety-car lap များက ပိုများစေနိုင်သည်။ အနည်းဆုံးမှ အစဉ်လိုက်ထားသည်။",
    stops: "Stop",
    totalDuration: "Duration စုစုပေါင်း",
    estLoss: "Time loss ခန့်မှန်း",
    qualiTitle: "Qualifying ခွဲခြမ်းမှု",
    qualiNote: "Pole နှင့် gap (အစစ်ဒေတာ၊ driver တစ်ဦးချင်း အမြန်ဆုံး quali အချိန်)။",
    gapPole: "Pole နှင့် gap",
    noQuali: "Qualifying ဒေတာ မရှိပါ။",
    gridFinishTitle: "Grid နှင့် finish ဆက်စပ်မှု",
    gridFinishNote:
      "အမှတ်တစ်ခုက driver တစ်ဦး (x = grid၊ y = finish)။ Pearson r က 1 နှင့် နီးလေ grid အဆင့်က finish ကို ကြိုပြောနိုင်လေ ဖြစ်သည်။ Pit-lane start (grid 0) များ ဖယ်ထားသည်။",
    correlation: "Pearson r = {r} (n={n})",
    storyTitle: "Race story metrics",
    overtakes: "Position gain စုစုပေါင်း (overtake ခန့်မှန်း)",
    overtakesNote:
      "Lap တစ်ခုမှ နောက်တစ်ခုသို့ အဆင့်တက်မှု အားလုံး ပေါင်းထားသည်။ Pit stop နှင့် DNF ကြောင့် တက်ခြင်းလည်း ပါဝင်သဖြင့် pure overtake အရေအတွက် မဟုတ်ပါ — ခန့်မှန်းချက်သာ ဖြစ်သည်။",
    gains: "အဆင့်တက်မှု",
    slowTitle: "နှေးသော ကာလများ (safety car ဖြစ်နိုင်ခြေ — ခန့်မှန်း)",
    slowNote:
      "Field median lap အချိန်က ပြိုင်ပွဲ median ၏ 107% ထက် ကျော်သော lap များ။ Safety car / VSC / မိုးကြောင့် ဖြစ်နိုင်သည် — free ဒေတာတွင် တရားဝင် မှတ်တမ်း မပါသဖြင့် ခန့်မှန်းချက်သာ ဖြစ်သည်။ Lap 1–2 ဖယ်ထားသည်။",
    slowNone: "သတ်မှတ်ချက်နှင့် ကိုက်သော နှေးကာလ မတွေ့ပါ။",
    fieldMedian: "Field median lap",
    battlesTitle: "အနီးကပ်ဆုံး တိုက်ပွဲများ",
    battlesNote:
      "အဆင့်ကပ်လျက် driver အတွဲများ၏ တွက်ထားသော gap က 1.0s အောက် ရှိခဲ့သော lap အရေအတွက် အများဆုံး အတွဲများ (အနည်းဆုံး 3 lap)။",
    battlePair: "အရှေ့ → အနောက်",
    lapsWithin: "1s အတွင်း lap",
    lapRange: "Lap အပိုင်း",
    avgGap: "ပျမ်းမျှ gap",
    ratingTitle: "Driver rating (app ကိုယ်ပိုင် metric)",
    ratingNote:
      "တရားဝင် rating မဟုတ်ပါ။ Formula: rating = 0.5 × pace percentile + 0.25 × consistency percentile (IQR) + 0.25 × အဆင့်တက်မှု score (−5 မှ +10 ကို 0–100 သို့ ပြောင်းထားသည်)။ Percentile က ဒီပြိုင်ပွဲအတွင်း driver များအကြား နှိုင်းယှဉ်ထားသည်။",
    rating: "Rating",
    paceScore: "Pace score",
    consistencyScore: "Consistency score",
    gainScore: "Gain score",
    places: "အဆင့်တက်/ကျ",
    seasonTitle: "Season ခွဲခြမ်းမှု",
    seasonNote:
      "Season တစ်ခုလုံး results + qualifying မှ တွက်ထားသည်။ Pole က qualifying P1 ဖြစ်သည် (grid penalty မပါ)။ DNF က Finished/+lap/Lapped မဟုတ်သော status အားလုံး ဖြစ်သည်။",
    seasonLoading: "Season ဒေတာ ယူနေသည်…",
    seasonError: "Season ခွဲခြမ်းမှု ဒေတာ မရပါ။",
    starts: "ပြိုင်ပွဲ",
    wins: "နိုင်ပွဲ",
    podiums: "Podium",
    poles: "Pole",
    finishes: "ပြီးဆုံး",
    dnf: "DNF",
    avgFinish: "ပျမ်းမျှ finish",
    avgGrid: "ပျမ်းမျှ grid",
    teammateTitle: "အသင်းတူ head-to-head (season)",
    teammateNote:
      "အသင်းတစ်သင်းစီ အသုံးအများဆုံး driver နှစ်ဦး၊ နှစ်ဦးလုံး ပြိုင်ခဲ့သော အကျော့များတွင်သာ နှိုင်းယှဉ်ထားသည်။ Quali က qualifying အဆင့်၊ race က finish အဆင့် အသာရမှု အကြိမ်ရေ။",
    team: "အသင်း",
    qualiBattle: "Quali",
    raceBattle: "Race",
    compared: "နှိုင်းယှဉ်အကျော့",
    constructorTitle: "အသင်း pace အဆင့် (qualifying)",
    constructorNote:
      "အသင်း၏ ကားနှစ်စီးလုံး qualifying အချိန်များ၏ pole နှင့် gap median (% ဖြင့်) — နည်းလေ မြန်လေ။ Qualifying ဒေတာ မရှိသော season များတွင် ပြမရပါ။",
    medianQualiGap: "Median quali gap",
    samples: "နမူနာ",
    racesCount: "အကျော့ {n} ပွဲ · qualifying {q} ပွဲ",
    expandHint: "ဖွင့်ကြည့်ရန် နှိပ်ပါ",
    scrollHint: "ဇယားကို ဘေးတိုက် ပွတ်ကြည့်ပါ →",
  },
  en: {
    title: "Analysis",
    intro:
      "Every number in this tab is computed from real Jolpica/Ergast data (lap timing, pit stops, qualifying, results). Estimates state their method — nothing is guessed silently.",
    noLap: "No lap timing for this race, so pace/consistency/story analysis is unavailable. Qualifying and season analysis are below.",
    paceTitle: "Pace & consistency",
    paceNote:
      "Clean laps exclude lap 1, pit laps, out-laps, and laps slower than 107% of the driver's own median. Pace rank is by median clean lap — compare it with the finishing position. Lower SD and IQR mean more consistent lap times.",
    fuelRate: "Assumed fuel rate",
    fuelNote:
      "Fuel-corrected pace is an estimate: it subtracts the chosen seconds per lap of fuel still on board. It is not an official figure.",
    paceRank: "Pace #",
    driver: "Driver",
    finish: "Finish",
    medianPace: "Median pace",
    gapBest: "Gap to best",
    fuelCorr: "Fuel-corrected",
    sd: "SD (s)",
    iqr: "IQR (s)",
    cleanN: "Clean laps",
    boxTitle: "Lap-time spread (box plot)",
    boxNote:
      "The box is Q1–Q3 (middle 50%), the centre line is the median, whiskers are the 5th–95th percentile. A narrower box means more consistency.",
    stintTitle: "Stint degradation — all drivers",
    stintNote:
      "Linear regression per stint for every driver (stints with at least 6 clean laps). Slope is seconds lost per lap. Fuel-adjusted slope adds the fuel-burn benefit back — a tyre-only estimate. Higher R² means a better line fit. Tyre compound is not in the free data.",
    stint: "Stint",
    lapsCol: "Laps",
    slope: "Slope (s/lap)",
    fuelAdjSlope: "Fuel-adj. slope",
    r2: "R²",
    undercutTitle: "Undercut / overcut — pit-window gap swings",
    undercutNote:
      "Pairs where the attacker pitted first while within 6s behind the defender, who then pitted within 6 laps. The swing is the computed gap change across the pit window — it includes pace and traffic, so it is not a pure undercut effect. Positive means the early stopper gained.",
    attacker: "Pitted first",
    defender: "Pitted later",
    gapBefore: "Gap before",
    gapAfter: "Gap after both stops",
    swing: "Swing",
    noUndercut: "No pit-window pairs match the criteria in this race.",
    pitTitle: "Pit strategy & durations",
    strategy: "Strategy types",
    stopUnit: "-stop",
    driverCount: "drivers",
    stopLapHist: "Stop-lap distribution (5-lap bins)",
    durationDist: "Pit-duration distribution (1s bins)",
    durationStats: "Duration: min {min}s · median {med}s · mean {mean}s · max {max}s (n={n})",
    lossTitle: "Pit time loss vs rivals",
    lossNote:
      "Time loss is an estimate: in-lap plus out-lap time minus twice the driver's median clean lap (the stop falls between those two timed laps). Traffic and safety-car laps inflate it. Sorted smallest first.",
    stops: "Stops",
    totalDuration: "Total duration",
    estLoss: "Est. time loss",
    qualiTitle: "Qualifying analysis",
    qualiNote: "Gap to pole from each driver's best qualifying time (real data).",
    gapPole: "Gap to pole",
    noQuali: "No qualifying data.",
    gridFinishTitle: "Grid vs finish correlation",
    gridFinishNote:
      "One dot per driver (x = grid, y = finish). Pearson r closer to 1 means grid position predicts the finish better. Pit-lane starts (grid 0) are excluded.",
    correlation: "Pearson r = {r} (n={n})",
    storyTitle: "Race story metrics",
    overtakes: "Total position gains (overtake estimate)",
    overtakesNote:
      "Sum of all lap-to-lap position gains. Pit stops and DNFs also create gains, so this is not a pure overtake count — it is an estimate.",
    gains: "Position gains",
    slowTitle: "Slow periods (possible safety car — inferred)",
    slowNote:
      "Laps where the field median lap time exceeded 107% of the race median. This can mean safety car / VSC / rain — the free data has no official record, so it is an inference only. Laps 1–2 are excluded.",
    slowNone: "No slow period matches the criteria.",
    fieldMedian: "Field median lap",
    battlesTitle: "Closest battles",
    battlesNote:
      "Adjacent-position pairs whose computed gap stayed under 1.0s for the most laps (at least 3 laps).",
    battlePair: "Ahead → behind",
    lapsWithin: "Laps within 1s",
    lapRange: "Lap range",
    avgGap: "Avg gap",
    ratingTitle: "Driver rating (app's own metric)",
    ratingNote:
      "Not an official rating. Formula: rating = 0.5 × pace percentile + 0.25 × consistency percentile (IQR) + 0.25 × places-gained score (−5..+10 mapped to 0–100). Percentiles compare drivers within this race.",
    rating: "Rating",
    paceScore: "Pace score",
    consistencyScore: "Consistency score",
    gainScore: "Gain score",
    places: "Places +/−",
    seasonTitle: "Season analysis",
    seasonNote:
      "Computed from every result and qualifying row of the season. Pole means qualifying P1 (grid penalties not applied). DNF means any status other than Finished / +laps / Lapped.",
    seasonLoading: "Loading season data…",
    seasonError: "Could not load season analysis data.",
    starts: "Starts",
    wins: "Wins",
    podiums: "Podiums",
    poles: "Poles",
    finishes: "Finishes",
    dnf: "DNF",
    avgFinish: "Avg finish",
    avgGrid: "Avg grid",
    teammateTitle: "Teammate head-to-head (season)",
    teammateNote:
      "The two most-used drivers per constructor, compared only in rounds both contested. Quali and race count how often each finished ahead in qualifying / the race.",
    team: "Team",
    qualiBattle: "Quali",
    raceBattle: "Race",
    compared: "Rounds compared",
    constructorTitle: "Constructor pace ranking (qualifying)",
    constructorNote:
      "Median gap to pole across both cars' qualifying times, as % of pole time — lower is faster. Unavailable for seasons without qualifying data.",
    medianQualiGap: "Median quali gap",
    samples: "Samples",
    racesCount: "{n} rounds · qualifying {q} rounds",
    expandHint: "Tap to open",
    scrollHint: "Swipe the table sideways →",
  },
} as const;

type AStrings = { [K in keyof (typeof A)["en"]]: string };

function Title({ children, note }: { children: string; note?: string }) {
  return (
    <div className="mb-3">
      <h3 className="serif text-xl font-bold">{children}</h3>
      {note && <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{note}</p>}
    </div>
  );
}

/** One analysis section as a native <details>: the page was 13,155px
 *  on a phone with every table expanded. Key section(s) default open;
 *  the rest are one tap away, titles + method notes preserved.
 *  Open state is set once on mount (ref) so re-renders — e.g. the
 *  fuel-rate toggle — never slam a section the user opened shut. */
function Collapsible({
  title,
  note,
  hint,
  defaultOpen = false,
  children,
}: {
  title: string;
  note?: string;
  hint: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      className="collapsible-section"
      ref={(el) => {
        if (el && !el.dataset.init) {
          el.dataset.init = "1";
          el.open = defaultOpen;
        }
      }}
    >
      <summary>
        <span className="serif text-xl font-bold">{title}</span>
        <span className="collapsible-hint">{hint}</span>
      </summary>
      <div className="collapsible-body">
        {note && <p className="mb-3 max-w-3xl text-sm text-[var(--dim)]">{note}</p>}
        {children}
      </div>
    </details>
  );
}

function TeamCode({ code, constructorId }: { code: string; constructorId: string }) {
  return (
    <span className="flex items-center gap-2 font-bold">
      <span className="team-bar" style={{ background: teamColor(constructorId) }} />
      {code}
    </span>
  );
}

const thCls = "rule py-2 pr-3 font-normal whitespace-nowrap";
const thRCls = "rule py-2 pr-3 font-normal whitespace-nowrap text-right";
const tdCls = "py-2 pr-3 whitespace-nowrap";
const tdRCls = "tnum py-2 pr-3 whitespace-nowrap text-right";

export function AnalysisTab({
  race,
  series,
  lang,
}: {
  race: RaceData;
  series: Map<string, DriverSeries>;
  lang: Lang;
}) {
  const t: AStrings = A[lang];
  const [fuelRate, setFuelRate] = useState(0.04);
  const hasLaps = race.laps.length > 0;

  const pace = useMemo(() => paceRows(race, series, fuelRate), [race, series, fuelRate]);
  const stints = useMemo(() => stintRows(race, series, fuelRate), [race, series, fuelRate]);
  const undercuts = useMemo(() => undercutEvents(race, series), [race, series]);
  const pits = useMemo(() => pitStats(race, series), [race, series]);
  const quali = useMemo(() => qualiRows(race), [race]);
  const gf = useMemo(() => gridFinish(race), [race]);
  const story = useMemo(() => raceStory(race, series), [race, series]);
  const ratings = useMemo(() => driverRatings(race, pace), [race, pace]);
  const bestMedian = pace[0]?.medianClean ?? 0;

  const seasonQ = useQuery({
    queryKey: ["season-analysis", race.race.season],
    queryFn: ({ signal }) =>
      api.getSeasonAnalysis({ season: race.race.season, force: false, signal }),
    retry: false, // api layer already backs off/retries; see api.ts
  });

  return (
    <div className="space-y-3">
      <section>
        <Title note={t.intro}>{t.title}</Title>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="eyebrow">{t.fuelRate} (s/lap)</span>
          <span className="flex gap-1" role="group" aria-label={t.fuelRate}>
            {[0.03, 0.04, 0.05].map((r) => (
              <button
                key={r}
                type="button"
                className="text-link tnum"
                aria-pressed={fuelRate === r}
                aria-label={`${t.fuelRate} ${r.toFixed(2)}`}
                onClick={() => setFuelRate(r)}
              >
                {r.toFixed(2)}
              </button>
            ))}
          </span>
        </div>
        <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.fuelNote}</p>
      </section>

      {!hasLaps && <p className="text-[var(--dim)]">{t.noLap}</p>}

      {hasLaps && pace.length > 0 && (
        <>
          <Collapsible title={t.paceTitle} note={t.paceNote} hint={t.expandHint} defaultOpen>
            <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="eyebrow">
                    <th className={thCls}>{t.paceRank}</th>
                    <th className={thCls}>{t.driver}</th>
                    <th className={thRCls}>{t.finish}</th>
                    <th className={thRCls}>{t.medianPace}</th>
                    <th className={thRCls}>{t.gapBest}</th>
                    <th className={thRCls}>{t.fuelCorr}</th>
                    <th className={thRCls}>{t.sd}</th>
                    <th className={thRCls}>{t.iqr}</th>
                    <th className={thRCls}>{t.cleanN}</th>
                  </tr>
                </thead>
                <tbody>
                  {pace.map((p, i) => (
                    <tr key={p.driverId} className="border-b" style={{ borderColor: "var(--border)" }}>
                      <td className="tnum py-2 pr-3 text-[var(--dim)]">{i + 1}</td>
                      <td className={tdCls}>
                        <TeamCode code={p.code} constructorId={p.constructorId} />
                      </td>
                      <td className={tdRCls}>P{p.finish}</td>
                      <td className={`${tdRCls} font-bold`}>{fmtLap(p.medianClean)}</td>
                      <td className={tdRCls}>{i === 0 ? "—" : `+${(p.medianClean - bestMedian).toFixed(3)}`}</td>
                      <td className={tdRCls}>{fmtLap(p.fuelCorrectedMedian)}</td>
                      <td className={tdRCls}>{p.sd?.toFixed(3) ?? "—"}</td>
                      <td className={tdRCls}>{p.iqr?.toFixed(3) ?? "—"}</td>
                      <td className={tdRCls}>{p.n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div></>
          </Collapsible>

          <Collapsible title={t.boxTitle} note={t.boxNote} hint={t.expandHint}>
            <BoxPlot rows={pace} ariaLabel={t.boxTitle} />
          </Collapsible>

          {stints.length > 0 && (
            <Collapsible title={t.stintTitle} note={t.stintNote} hint={t.expandHint}>
              <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="eyebrow">
                      <th className={thCls}>{t.driver}</th>
                      <th className={thCls}>{t.stint}</th>
                      <th className={thCls}>{t.lapsCol}</th>
                      <th className={thRCls}>{t.medianPace}</th>
                      <th className={thRCls}>{t.slope}</th>
                      <th className={thRCls}>{t.fuelAdjSlope}</th>
                      <th className={thRCls}>{t.r2}</th>
                      <th className={thRCls}>n</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stints.map((s, i) => (
                      <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
                        <td className={tdCls}>
                          <TeamCode code={s.code} constructorId={s.constructorId} />
                        </td>
                        <td className="tnum py-2 pr-3">{s.stintIndex}</td>
                        <td className="tnum py-2 pr-3">
                          {s.fromLap}–{s.toLap}
                        </td>
                        <td className={tdRCls}>{s.medianLap !== null ? fmtLap(s.medianLap) : "—"}</td>
                        <td className={tdRCls}>
                          {s.slope >= 0 ? "+" : ""}
                          {s.slope.toFixed(3)}
                        </td>
                        <td className={tdRCls}>
                          {s.fuelAdjustedSlope >= 0 ? "+" : ""}
                          {s.fuelAdjustedSlope.toFixed(3)}
                        </td>
                        <td className={tdRCls}>{s.r2.toFixed(2)}</td>
                        <td className={tdRCls}>{s.n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></>
            </Collapsible>
          )}

          <Collapsible title={t.undercutTitle} note={t.undercutNote} hint={t.expandHint}>
            {undercuts.length === 0 ? (
              <p className="text-[var(--dim)]">{t.noUndercut}</p>
            ) : (
              <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="eyebrow">
                      <th className={thCls}>{t.attacker}</th>
                      <th className={thCls}>{t.defender}</th>
                      <th className={thRCls}>{t.gapBefore}</th>
                      <th className={thRCls}>{t.gapAfter}</th>
                      <th className={thRCls}>{t.swing}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {undercuts.slice(0, 12).map((e, i) => (
                      <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
                        <td className={tdCls}>
                          <span className="flex items-center gap-2">
                            <TeamCode code={e.attackerCode} constructorId={e.attackerConstructorId} />
                            <span className="tnum text-sm text-[var(--dim)]">L{e.attackerPitLap}</span>
                          </span>
                        </td>
                        <td className={tdCls}>
                          <span className="flex items-center gap-2">
                            <TeamCode code={e.defenderCode} constructorId={e.defenderConstructorId} />
                            <span className="tnum text-sm text-[var(--dim)]">L{e.defenderPitLap}</span>
                          </span>
                        </td>
                        <td className={tdRCls}>+{e.gapBefore.toFixed(2)}s</td>
                        <td className={tdRCls}>
                          {e.gapAfter <= 0 ? `−${Math.abs(e.gapAfter).toFixed(2)}s` : `+${e.gapAfter.toFixed(2)}s`}
                        </td>
                        <td
                          className={`${tdRCls} font-bold`}
                          style={{ color: e.swing >= 0 ? "var(--good)" : "var(--clay)" }}
                        >
                          {e.swing >= 0 ? "+" : "−"}
                          {Math.abs(e.swing).toFixed(2)}s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></>
            )}
          </Collapsible>
        </>
      )}

      {race.pitStops.length > 0 && (
        <Collapsible title={t.pitTitle} hint={t.expandHint}>
          <div className="eyebrow mb-2">{t.strategy}</div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {pits.strategyCounts.map((s) => (
              <div key={s.stops}>
                <span className="tnum text-2xl font-bold">{s.drivers}</span>{" "}
                <span className="text-[var(--dim)]">
                  {t.driverCount} · {s.stops}
                  {t.stopUnit}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <div className="eyebrow mb-2">{t.stopLapHist}</div>
              <Histogram
                bins={pits.stopLapHistogram.map((b) => ({
                  label: `${b.fromLap}–${b.toLap}`,
                  count: b.count,
                }))}
                ariaLabel={t.stopLapHist}
              />
            </div>
            <div>
              <div className="eyebrow mb-2">{t.durationDist}</div>
              <Histogram
                bins={pits.durationHistogram.map((b) => ({
                  label: `${b.fromSec}s`,
                  count: b.count,
                }))}
                ariaLabel={t.durationDist}
              />
              <p className="tnum mt-2 text-sm text-[var(--dim)]">
                {t.durationStats
                  .replace("{min}", pits.durationMin?.toFixed(3) ?? "—")
                  .replace("{med}", pits.durationMedian?.toFixed(3) ?? "—")
                  .replace("{mean}", pits.durationMean?.toFixed(2) ?? "—")
                  .replace("{max}", pits.durationMax?.toFixed(3) ?? "—")
                  .replace("{n}", String(pits.durations.length))}
              </p>
            </div>
          </div>
          {pits.lossRows.length > 0 && (
            <div className="mt-8">
              <Title note={t.lossNote}>{t.lossTitle}</Title>
              <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="eyebrow">
                      <th className={thCls}>{t.driver}</th>
                      <th className={thRCls}>{t.stops}</th>
                      <th className={thRCls}>{t.totalDuration}</th>
                      <th className={thRCls}>{t.estLoss}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pits.lossRows.map((r) => (
                      <tr key={r.code} className="border-b" style={{ borderColor: "var(--border)" }}>
                        <td className={tdCls}>
                          <TeamCode code={r.code} constructorId={r.constructorId} />
                        </td>
                        <td className={tdRCls}>{r.stops}</td>
                        <td className={tdRCls}>{r.totalDuration.toFixed(1)}s</td>
                        <td className={`${tdRCls} font-bold`}>~{r.estLoss.toFixed(1)}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></>
            </div>
          )}
        </Collapsible>
      )}

      <Collapsible title={t.qualiTitle} note={t.qualiNote} hint={t.expandHint}>
        {quali.length === 0 ? (
          <p className="text-[var(--dim)]">{t.noQuali}</p>
        ) : (
          <div className="space-y-1">
            {quali.map((q) => {
              const maxGap = quali[quali.length - 1]?.gapToPole ?? 1;
              return (
                <div key={q.code} className="flex items-center gap-2 sm:gap-3">
                  <span className="w-14 flex-none sm:w-24">
                    <TeamCode code={q.code} constructorId={q.constructorId} />
                  </span>
                  <span className="tnum w-[4.5rem] flex-none text-sm sm:w-24">{fmtLap(q.bestSec)}</span>
                  <span className="relative h-4 flex-1">
                    <span
                      className="absolute top-0 h-full"
                      style={{
                        left: 0,
                        width: `${maxGap > 0 ? (q.gapToPole / maxGap) * 100 : 0}%`,
                        background: teamColor(q.constructorId),
                        opacity: 0.8,
                      }}
                    />
                  </span>
                  <span className="tnum w-24 flex-none text-right text-sm sm:w-28">
                    {q.gapToPole === 0 ? "POLE" : `+${q.gapToPole.toFixed(3)}s`}
                    <span className="text-[var(--dim)]"> ({q.gapPct.toFixed(2)}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        )}
        {gf.pairs.length >= 3 && (
          <div className="mt-8">
            <Title note={t.gridFinishNote}>{t.gridFinishTitle}</Title>
            <p className="tnum mb-2 font-bold">
              {t.correlation
                .replace("{r}", gf.r !== null ? gf.r.toFixed(3) : "—")
                .replace("{n}", String(gf.pairs.length))}
            </p>
            <Scatter pairs={gf.pairs} ariaLabel={t.gridFinishTitle} />
          </div>
        )}
      </Collapsible>

      {hasLaps && (
        <>
          <Collapsible title={t.storyTitle} hint={t.expandHint}>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <span className="tnum text-3xl font-bold">{story.totalPositionGains}</span>
              <span className="font-bold">{t.overtakes}</span>
            </div>
            <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.overtakesNote}</p>
            <div className="mt-4 space-y-1">
              {story.gainsByDriver.slice(0, 8).map((g) => (
                <div key={g.code} className="flex items-center gap-2 sm:gap-3">
                  <span className="w-14 flex-none sm:w-24">
                    <TeamCode code={g.code} constructorId={g.constructorId} />
                  </span>
                  <span className="relative h-4 flex-1">
                    <span
                      className="absolute top-0 h-full"
                      style={{
                        left: 0,
                        width: `${(g.gains / Math.max(1, story.gainsByDriver[0]?.gains ?? 1)) * 100}%`,
                        background: "var(--accent)",
                        opacity: 0.8,
                      }}
                    />
                  </span>
                  <span className="tnum w-20 flex-none text-right text-sm sm:w-24">
                    {g.gains} {t.gains}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Title note={t.slowNote}>{t.slowTitle}</Title>
              {story.slowPeriods.length === 0 ? (
                <p className="text-[var(--dim)]">{t.slowNone}</p>
              ) : (
                <ul className="space-y-1">
                  {story.slowPeriods.map((p, i) => (
                    <li key={i} className="tnum">
                      Lap {p.fromLap}
                      {p.toLap > p.fromLap ? `–${p.toLap}` : ""} · {t.fieldMedian}{" "}
                      {fmtLap(p.fieldMedianSec)}
                      {story.fieldMedianLap !== null && (
                        <span className="text-[var(--dim)]">
                          {" "}
                          (race median {fmtLap(story.fieldMedianLap)})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {story.closestBattles.length > 0 && (
              <div className="mt-8">
                <Title note={t.battlesNote}>{t.battlesTitle}</Title>
                <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                  <table className="w-full border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="eyebrow">
                        <th className={thCls}>{t.battlePair}</th>
                        <th className={thRCls}>{t.lapsWithin}</th>
                        <th className={thRCls}>{t.lapRange}</th>
                        <th className={thRCls}>{t.avgGap}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {story.closestBattles.map((b, i) => (
                        <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
                          <td className={tdCls}>
                            <span className="flex items-center gap-2">
                              <span className="team-bar" style={{ background: teamColor(b.constructorId) }} />
                              <span className="font-bold">
                                {b.aheadCode} → {b.behindCode}
                              </span>
                            </span>
                          </td>
                          <td className={tdRCls}>{b.lapsWithin1s}</td>
                          <td className={tdRCls}>
                            {b.fromLap}–{b.toLap}
                          </td>
                          <td className={tdRCls}>{b.avgGap.toFixed(2)}s</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div></>
              </div>
            )}
          </Collapsible>

          {ratings.length > 0 && (
            <Collapsible title={t.ratingTitle} note={t.ratingNote} hint={t.expandHint}>
              <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="eyebrow">
                      <th className={thCls}>#</th>
                      <th className={thCls}>{t.driver}</th>
                      <th className={thRCls}>{t.finish}</th>
                      <th className={thRCls}>{t.paceScore}</th>
                      <th className={thRCls}>{t.consistencyScore}</th>
                      <th className={thRCls}>{t.places}</th>
                      <th className={thRCls}>{t.gainScore}</th>
                      <th className={thRCls}>{t.rating}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ratings.map((r, i) => (
                      <tr key={r.code} className="border-b" style={{ borderColor: "var(--border)" }}>
                        <td className="tnum py-2 pr-3 text-[var(--dim)]">{i + 1}</td>
                        <td className={tdCls}>
                          <TeamCode code={r.code} constructorId={r.constructorId} />
                        </td>
                        <td className={tdRCls}>P{r.finish}</td>
                        <td className={tdRCls}>{r.paceScore.toFixed(0)}</td>
                        <td className={tdRCls}>{r.consistencyScore.toFixed(0)}</td>
                        <td className={tdRCls}>
                          {r.placesGained === null
                            ? "PL"
                            : r.placesGained > 0
                              ? `+${r.placesGained}`
                              : String(r.placesGained)}
                        </td>
                        <td className={tdRCls}>{r.gainScore.toFixed(0)}</td>
                        <td className={`${tdRCls} text-lg font-bold`}>{r.rating.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></>
            </Collapsible>
          )}
        </>
      )}

      <Collapsible key={seasonQ.isError ? "season-error" : "season"} title={`${race.race.season} ${t.seasonTitle}`} note={t.seasonNote} hint={t.expandHint} defaultOpen={seasonQ.isError}>
        {seasonQ.isPending && (
          <div role="status" aria-label={t.seasonLoading}>
            <p className="text-[var(--dim)]">{t.seasonLoading}</p>
            <div className="mt-3 max-w-2xl space-y-3" aria-hidden="true">
              {[92, 78, 86].map((w, i) => (
                <div key={i} className="skeleton-bar" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        )}
        {seasonQ.isError && (
          <div role="alert">
            <p className="text-[var(--dim)]">{loadErrorText(STR[lang], seasonQ.error)}</p>
            <button type="button" className="text-link font-bold" onClick={() => void seasonQ.refetch()}>
              {lang === "my" ? "ပြန်ကြိုးစား" : "Retry"}
            </button>
          </div>
        )}
        {seasonQ.data && (
          <>
            <p className="tnum mb-3 text-sm text-[var(--dim)]">
              {t.racesCount
                .replace("{n}", String(seasonQ.data.racesCount))
                .replace("{q}", String(seasonQ.data.qualiRacesCount))}
            </p>
            <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="eyebrow">
                    <th className={thCls}>{t.driver}</th>
                    <th className={thRCls}>{t.starts}</th>
                    <th className={thRCls}>{t.wins}</th>
                    <th className={thRCls}>{t.podiums}</th>
                    <th className={thRCls}>{t.poles}</th>
                    <th className={thRCls}>{t.finishes}</th>
                    <th className={thRCls}>{t.dnf}</th>
                    <th className={thRCls}>{t.avgGrid}</th>
                    <th className={thRCls}>{t.avgFinish}</th>
                  </tr>
                </thead>
                <tbody>
                  {seasonQ.data.drivers.map((d) => (
                    <tr key={d.driver.driverId} className="border-b" style={{ borderColor: "var(--border)" }}>
                      <td className={tdCls}>
                        <span className="flex items-center gap-2">
                          <TeamCode code={d.driver.code} constructorId={d.driver.constructorId} />
                          <span className="hidden font-normal text-[var(--dim)] sm:inline">{d.driver.name}</span>
                        </span>
                      </td>
                      <td className={tdRCls}>{d.starts}</td>
                      <td className={`${tdRCls} font-bold`}>{d.wins}</td>
                      <td className={tdRCls}>{d.podiums}</td>
                      <td className={tdRCls}>{d.poles}</td>
                      <td className={tdRCls}>{d.finishes}</td>
                      <td className={tdRCls}>{d.dnf}</td>
                      <td className={tdRCls}>{d.avgGrid?.toFixed(1) ?? "—"}</td>
                      <td className={tdRCls}>{d.avgFinish?.toFixed(1) ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div></>

            {seasonQ.data.teammates.length > 0 && (
              <div className="mt-10">
                <Title note={t.teammateNote}>{t.teammateTitle}</Title>
                <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                  <table className="w-full border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="eyebrow">
                        <th className={thCls}>{t.team}</th>
                        <th className={thCls}>{t.driver}</th>
                        <th className={thRCls}>{t.qualiBattle}</th>
                        <th className={thRCls}>{t.raceBattle}</th>
                        <th className={thRCls}>{t.compared}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {seasonQ.data.teammates.map((m) => (
                        <tr key={m.constructorId} className="border-b" style={{ borderColor: "var(--border)" }}>
                          <td className={tdCls}>
                            <span className="flex items-center gap-2">
                              <span className="team-bar" style={{ background: teamColor(m.constructorId) }} />
                              <span className="font-bold">{m.constructorName}</span>
                            </span>
                          </td>
                          <td className="tnum py-2 pr-3 whitespace-nowrap">
                            {m.a.code} – {m.b.code}
                          </td>
                          <td className={tdRCls}>
                            {m.qualiCompared > 0 ? `${m.qualiA} – ${m.qualiB}` : "—"}
                          </td>
                          <td className={tdRCls}>
                            {m.raceA} – {m.raceB}
                          </td>
                          <td className={tdRCls}>{m.raceCompared}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div></>
              </div>
            )}

            <div className="mt-10">
              <Title note={t.constructorNote}>{t.constructorTitle}</Title>
              <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="eyebrow">
                      <th className={thCls}>#</th>
                      <th className={thCls}>{t.team}</th>
                      <th className={thRCls}>{t.medianQualiGap}</th>
                      <th className={thRCls}>{t.wins}</th>
                      <th className={thRCls}>{t.podiums}</th>
                      <th className={thRCls}>{t.poles}</th>
                      <th className={thRCls}>{t.dnf}</th>
                      <th className={thRCls}>{t.samples}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {seasonQ.data.constructors.map((c, i) => (
                      <tr key={c.constructorId} className="border-b" style={{ borderColor: "var(--border)" }}>
                        <td className="tnum py-2 pr-3 text-[var(--dim)]">{i + 1}</td>
                        <td className={tdCls}>
                          <span className="flex items-center gap-2">
                            <span className="team-bar" style={{ background: teamColor(c.constructorId) }} />
                            <span className="font-bold">{c.constructorName}</span>
                          </span>
                        </td>
                        <td className={`${tdRCls} font-bold`}>
                          {c.medianQualiGapPct !== null ? `+${c.medianQualiGapPct.toFixed(2)}%` : "—"}
                        </td>
                        <td className={tdRCls}>{c.wins}</td>
                        <td className={tdRCls}>{c.podiums}</td>
                        <td className={tdRCls}>{c.poles}</td>
                        <td className={tdRCls}>{c.dnf}</td>
                        <td className={tdRCls}>{c.qualiSamples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></>
            </div>
          </>
        )}
      </Collapsible>
    </div>
  );
}

// ---------- small charts ----------

function BoxPlot({ rows, ariaLabel }: { rows: PaceRow[]; ariaLabel: string }) {
  const rawLo = Math.min(...rows.map((r) => r.p5));
  const rawHi = Math.max(...rows.map((r) => r.p95));
  const pad = Math.max(0.05, (rawHi - rawLo) * 0.04);
  const lo = rawLo - pad;
  const hi = rawHi + pad;
  const span = Math.max(0.5, hi - lo);
  const pct = (v: number) => Math.min(100, Math.max(0, ((v - lo) / span) * 100));
  return (
    <div role="img" aria-label={ariaLabel} className="space-y-1">
      {rows.map((r) => {
        const color = teamColor(r.constructorId);
        return (
          <div key={r.driverId} className="flex items-center gap-3">
            <span className="w-14 flex-none">
              <TeamCode code={r.code} constructorId={r.constructorId} />
            </span>
            <span className="relative h-5 flex-1">
              <span
                className="absolute top-1/2 h-px -translate-y-1/2"
                style={{ left: `${pct(r.p5)}%`, width: `${pct(r.p95) - pct(r.p5)}%`, background: color, opacity: 0.55 }}
              />
              <span
                className="absolute top-1/2 h-4 -translate-y-1/2 border"
                style={{
                  left: `${pct(r.q1)}%`,
                  width: `${Math.max(0.8, pct(r.q3) - pct(r.q1))}%`,
                  background: color,
                  opacity: 0.35,
                  borderColor: color,
                }}
              />
              <span
                className="absolute top-1/2 h-5 w-[2px] -translate-y-1/2"
                style={{ left: `${pct(r.medianClean)}%`, background: color }}
              />
            </span>
            <span className="tnum w-24 flex-none text-right text-sm">
              {fmtLap(r.medianClean)}
              <span className="text-[var(--dim)]"> ±{r.iqr?.toFixed(2) ?? "—"}</span>
            </span>
          </div>
        );
      })}
      <div className="tnum flex justify-between pl-[68px] pr-[108px] text-xs text-[var(--dim)]">
        <span>{fmtLap(lo)}</span>
        <span>{fmtLap(hi)}</span>
      </div>
    </div>
  );
}

function Histogram({
  bins,
  ariaLabel,
}: {
  bins: { label: string; count: number }[];
  ariaLabel: string;
}) {
  const max = Math.max(1, ...bins.map((b) => b.count));
  return (
    <div role="img" aria-label={ariaLabel}>
      <div className="flex h-28 items-end gap-1">
        {bins.map((b, i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1">
            <span className="tnum text-xs text-[var(--dim)]">{b.count > 0 ? b.count : ""}</span>
            <div
              className="w-full"
              style={{
                height: `${(b.count / max) * 84}px`,
                minHeight: b.count > 0 ? 3 : 1,
                background: b.count > 0 ? "var(--accent)" : "var(--border)",
                opacity: 0.85,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1">
        {bins.map((b, i) => (
          <div key={i} className="tnum min-w-0 flex-1 truncate text-center text-[10px] text-[var(--dim)]">
            {bins.length <= 14 || i % 2 === 0 ? b.label : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function Scatter({
  pairs,
  ariaLabel,
}: {
  pairs: { code: string; constructorId: string; grid: number; finish: number }[];
  ariaLabel: string;
}) {
  const size = 320;
  const m = 34;
  const maxV = Math.max(...pairs.map((p) => Math.max(p.grid, p.finish)), 2);
  const sx = (v: number) => m + ((v - 1) / (maxV - 1)) * (size - m * 2);
  const sy = (v: number) => size - m - ((v - 1) / (maxV - 1)) * (size - m * 2);
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label={ariaLabel}
      className="block"
    >
      <line x1={sx(1)} y1={sy(1)} x2={sx(maxV)} y2={sy(maxV)} stroke="#8a8578" strokeOpacity={0.5} strokeDasharray="4 3" />
      {[1, Math.ceil(maxV / 2), maxV].map((v) => (
        <g key={v}>
          <text x={sx(v)} y={size - 10} textAnchor="middle" fontSize={11} fill="#8a8578" className="tnum">
            {v}
          </text>
          <text x={m - 8} y={sy(v) + 4} textAnchor="end" fontSize={11} fill="#8a8578" className="tnum">
            {v}
          </text>
        </g>
      ))}
      {pairs.map((p) => (
        <g key={p.code}>
          <circle cx={sx(p.grid)} cy={sy(p.finish)} r={4} fill={teamColor(p.constructorId)} fillOpacity={0.85} />
          <text x={sx(p.grid) + 6} y={sy(p.finish) + 3} fontSize={9} fill="#8a8578">
            {p.code}
          </text>
        </g>
      ))}
    </svg>
  );
}
