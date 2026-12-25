// Quality-of-life features: first-visit guide, championship what-if,
// prediction share card (1200x630 PNG), official highlights link-out,
// circuit weather (Open-Meteo) + rain radar (RainViewer), and complete
// sprint-weekend results. All free data, no account, no API key.
// Honesty labels are part of the UI: estimates, coverage limits and
// empty/locked states are stated rather than hidden.
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { downloadCsv } from "./csv";
import { fmtLap, teamColor, type Lang, type SeasonData } from "./lib";
import { openF1, type Of1Driver, type Of1Lap, type Of1Session } from "./openf1";

// ---------------- First-visit guide ----------------

const GUIDE = {
  en: {
    title: "Welcome to F1 Analysis",
    intro:
      "Free Formula 1 data analysis — no account, no API key. English first, Myanmar toggle at the top. Pick a season and race, then explore the tabs:",
    items: [
      ["Track map", "Race replay on the real circuit outline — play, scrub laps, engine sound. This is the first tab."],
      ["Race", "Lap times, gaps, positions, pit stops, fastest laps and full results, with CSV export."],
      ["Telemetry", "Real OpenF1 speed/throttle/brake traces (2023+), two-driver compare with distance overlay, delta and braking zones."],
      ["Analysis", "Pace, consistency, tyre degradation, undercuts and a transparent driver rating."],
      ["Prediction", "A real ML model with an honest backtest, grid what-if, share card and CSV export."],
      ["Drive / Game", "Drive the circuit in 2D or 3D, ghost rooms and leaderboards (saved on this device only)."],
      ["Simulator", "Championship Monte Carlo, fantasy picker and era comparison."],
      ["Season", "Standings, points chart, calendar — plus a championship what-if calculator."],
      ["Weekend", "Session times in Myanmar time, reminders, sprint results and circuit weather + rain radar."],
      ["Profiles / Moments", "Driver and team profiles, and iconic races explained."],
      ["Explore", "Driver comparison, circuit guide, auto race recap, F1 news headlines and a Myanmar + English beginner guide. Search (top) jumps to any driver, team or circuit."],
    ] as [string, string][],
    honesty:
      "Labels matter here: real data, computed values and estimates are marked as such, and anything the free data cannot show is said plainly instead of faked.",
    start: "Start exploring",
    close: "Close guide",
  },
  my: {
    title: "F1 Analysis မှ ကြိုဆိုပါသည်",
    intro:
      "Free Formula 1 data analysis — account/API key မလိုပါ။ English အရင်ဖြစ်ပြီး အပေါ်မှာ မြန်မာ toggle ရှိသည်။ Season နှင့် ပြိုင်ပွဲ ရွေးပြီး tab များကို ကြည့်ပါ:",
    items: [
      ["Track map", "Circuit outline အစစ်ပေါ်တွင် race replay — play၊ lap scrub၊ engine အသံ။ ဒါက ပထမ tab ဖြစ်သည်။"],
      ["Race", "Lap time၊ gap၊ position၊ pit stop၊ fastest lap နှင့် ရလဒ်အပြည့်၊ CSV export ပါဝင်သည်။"],
      ["Telemetry", "OpenF1 speed/throttle/brake trace အစစ် (2023+)၊ driver နှစ်ဦး နှိုင်းယှဉ် — distance overlay၊ delta၊ braking zone များ။"],
      ["Analysis", "Pace၊ consistency၊ tyre degradation၊ undercut နှင့် ပွင့်လင်းသော driver rating။"],
      ["Prediction", "Backtest အမှန်အတိုင်း ပြထားသော ML model အစစ်၊ grid what-if၊ share card၊ CSV export။"],
      ["Drive / Game", "Circuit ကို 2D/3D မောင်းရန်၊ ghost room နှင့် leaderboard (ဒီ device တွင်သာ သိမ်းသည်)။"],
      ["Simulator", "Championship Monte Carlo၊ fantasy picker၊ era comparison။"],
      ["Season", "Standings၊ points chart၊ calendar — championship what-if calculator ပါဝင်သည်။"],
      ["Weekend", "Session အချိန်များ မြန်မာအချိန်ဖြင့်၊ reminder၊ sprint ရလဒ်နှင့် circuit weather + မိုးရွာ radar။"],
      ["Profiles / Moments", "Driver/team profile များနှင့် iconic race ရှင်းလင်းချက်များ။"],
      ["Explore (လေ့လာရန်)", "Driver နှိုင်းယှဉ်ချက်၊ circuit လမ်းညွှန်၊ auto race recap၊ F1 သတင်း ခေါင်းစဉ်များနှင့် မြန်မာ + English beginner လမ်းညွှန်။ အပေါ်က search ဖြင့် driver/team/circuit သို့ တိုက်ရိုက် သွားနိုင်သည်။"],
    ] as [string, string][],
    honesty:
      "ဒီမှာ label များ အရေးကြီးသည် — data အစစ်၊ တွက်ချက်ထားသောတန်ဖိုးနှင့် ခန့်မှန်းချက်များကို ခွဲပြထားပြီး free data က မပြနိုင်တာကို အတုမလုပ်ဘဲ ပွင့်ပွင့်လင်းလင်း ပြောထားသည်။",
    start: "စတင် ကြည့်ရှုရန်",
    close: "Guide ပိတ်ရန်",
  },
} as const;

export function GuidePanel({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = GUIDE[lang];
  return (
    <section
      className="rule-strong mt-5 px-4 py-4"
      style={{ background: "var(--panel)" }}
      aria-label={t.title}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="serif text-2xl font-bold">{t.title}</h2>
        <button type="button" className="text-link font-bold" aria-label={t.close} onClick={onClose}>
          ✕
        </button>
      </div>
      <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.intro}</p>
      <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {t.items.map(([name, desc]) => (
          <div key={name}>
            <dt className="font-bold">{name}</dt>
            <dd className="text-sm text-[var(--dim)]">{desc}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 max-w-3xl text-sm text-[var(--dim)]">{t.honesty}</p>
      <button type="button" className="driver-toggle mt-3 font-bold" onClick={onClose}>
        {t.start}
      </button>
    </section>
  );
}

// ---------------- Official highlights link-out ----------------

export function HighlightsLink({
  season,
  raceName,
  lang,
}: {
  season: number;
  raceName: string;
  lang: Lang;
}) {
  // Link-out only: a search on the official Formula 1 YouTube channel.
  // No video is embedded or copied (copyright stays with F1).
  const q = encodeURIComponent(`${season} ${raceName} highlights`);
  return (
    <a
      className="text-link font-bold"
      href={`https://www.youtube.com/@Formula1/search?query=${q}`}
      target="_blank"
      rel="noreferrer"
    >
      {lang === "my"
        ? "▶ Official F1 YouTube တွင် highlights ကြည့်ရန် (link-out)"
        : "▶ Watch highlights on the official F1 YouTube channel (link-out)"}
    </a>
  );
}

// ---------------- Championship what-if ----------------

const RACE_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const SPRINT_POINTS = [8, 7, 6, 5, 4, 3, 2, 1];

const WI = {
  en: {
    title: "Championship what-if",
    note: "Give drivers a hypothetical next-race finish (and optionally a sprint finish) and the standings recompute instantly. Points: race 25-18-15-12-10-8-6-4-2-1, sprint 8-7-6-5-4-3-2-1. This is arithmetic on the current standings, not a prediction. Example: the leader on 442 points winning the next race goes to 442 + 25 = 467.",
    driver: "Driver",
    now: "Now",
    raceFinish: "Next race",
    sprintFinish: "Sprint",
    newTotal: "New total",
    newPos: "New pos.",
    none: "—",
    reset: "Reset what-if",
    csv: "Download standings CSV",
  },
  my: {
    title: "Championship what-if",
    note: "Driver များကို နောက် race finish ခန့်မှန်းနေရာ (လိုအပ်လျှင် sprint finish) ပေးကြည့်လျှင် standings က ချက်ချင်း ပြန်တွက်ပေးသည်။ Points: race 25-18-15-12-10-8-6-4-2-1၊ sprint 8-7-6-5-4-3-2-1။ ဒါက လက်ရှိ standings ပေါ် ဂဏန်းတွက်ခြင်းသာဖြစ်ပြီး ခန့်မှန်းချက် မဟုတ်ပါ။ ဥပမာ: 442 မှတ် leader က နောက် race နိုင်လျှင် 442 + 25 = 467 ဖြစ်မည်။",
    driver: "Driver",
    now: "အခု",
    raceFinish: "နောက် race",
    sprintFinish: "Sprint",
    newTotal: "စုစုပေါင်း အသစ်",
    newPos: "အဆင့် အသစ်",
    none: "—",
    reset: "What-if ပြန်စရန်",
    csv: "Standings CSV download",
  },
} as const;

export function ChampionshipWhatIf({ season, lang }: { season: SeasonData; lang: Lang }) {
  const t = WI[lang];
  const [racePick, setRacePick] = useState<Record<string, number>>({});
  const [sprintPick, setSprintPick] = useState<Record<string, number>>({});
  const standings = season.driverStandings;
  if (standings.length === 0) return null;

  const pick = (
    setter: React.Dispatch<React.SetStateAction<Record<string, number>>>,
    driverId: string,
    pos: number,
  ) =>
    setter((prev) => {
      const next = { ...prev };
      // One driver per finishing position: clear whoever held it.
      for (const k of Object.keys(next)) if (next[k] === pos) delete next[k];
      if (pos > 0) next[driverId] = pos;
      else delete next[driverId];
      return next;
    });

  const rows = standings.map((s) => {
    const rp = racePick[s.driver.driverId];
    const sp = sprintPick[s.driver.driverId];
    const gained =
      (rp ? (RACE_POINTS[rp - 1] ?? 0) : 0) + (sp ? (SPRINT_POINTS[sp - 1] ?? 0) : 0);
    return { s, gained, total: s.points + gained };
  });
  const ranked = [...rows].sort((a, b) => b.total - a.total || b.s.wins - a.s.wins);
  const newPosOf = new Map(ranked.map((r, i) => [r.s.driver.driverId, i + 1]));
  const anyPick = Object.keys(racePick).length + Object.keys(sprintPick).length > 0;

  const posSelect = (
    value: number | undefined,
    max: number,
    label: string,
    onChange: (pos: number) => void,
  ) => (
    <select
      className="u-select tnum"
      aria-label={label}
      value={value ?? 0}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      <option value={0}>{t.none}</option>
      {Array.from({ length: max }, (_, i) => i + 1).map((p) => (
        <option key={p} value={p}>
          P{p}
        </option>
      ))}
    </select>
  );

  return (
    <section>
      <h3 className="serif text-xl font-bold">{t.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.note}</p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {anyPick && (
          <button
            type="button"
            className="text-link font-bold"
            onClick={() => {
              setRacePick({});
              setSprintPick({});
            }}
          >
            {t.reset}
          </button>
        )}
        <button
          type="button"
          className="text-link font-bold"
          onClick={() =>
            downloadCsv(
              `f1-standings-${season.season}.csv`,
              ["position", "driver_code", "driver", "constructor", "points", "wins", "whatif_points_gained", "whatif_total", "whatif_position"],
              rows.map(({ s, gained, total }) => [
                s.position,
                s.driver.code,
                s.driver.name,
                s.driver.constructorName,
                s.points,
                s.wins,
                gained,
                total,
                newPosOf.get(s.driver.driverId) ?? "",
              ]),
            )
          }
        >
          {t.csv}
        </button>
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="timing-table text-sm sm:text-base">
          <thead>
            <tr>
              <th>#</th>
              <th>{t.driver}</th>
              <th className="text-right">{t.now}</th>
              <th>{t.raceFinish}</th>
              <th>{t.sprintFinish}</th>
              <th className="text-right">{t.newTotal}</th>
              <th className="text-right">{t.newPos}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ s, gained, total }) => {
              const np = newPosOf.get(s.driver.driverId) ?? s.position;
              return (
                <tr key={s.driver.driverId}>
                  <td className="tnum text-[var(--dim)]">{s.position}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="team-bar" style={{ background: teamColor(s.driver.constructorId) }} />
                      <span className="font-bold">{s.driver.code}</span>
                      <span className="hidden text-[var(--dim)] sm:inline">{s.driver.name}</span>
                    </span>
                  </td>
                  <td className="tnum text-right">{s.points}</td>
                  <td>
                    {posSelect(racePick[s.driver.driverId], 10, `${t.raceFinish} — ${s.driver.code}`, (p) =>
                      pick(setRacePick, s.driver.driverId, p),
                    )}
                  </td>
                  <td>
                    {posSelect(sprintPick[s.driver.driverId], 8, `${t.sprintFinish} — ${s.driver.code}`, (p) =>
                      pick(setSprintPick, s.driver.driverId, p),
                    )}
                  </td>
                  <td className="tnum text-right font-bold">
                    {total}
                    {gained > 0 && <span className="ml-1 text-sm" style={{ color: "var(--good)" }}>+{gained}</span>}
                  </td>
                  <td
                    className="tnum text-right font-bold"
                    style={{ color: np < s.position ? "var(--good)" : np > s.position ? "var(--accent)" : "var(--dim)" }}
                  >
                    P{np}
                    {np !== s.position && (
                      <span className="ml-1 text-xs">
                        ({np < s.position ? "▲" : "▼"}
                        {Math.abs(np - s.position)})
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ---------------- Prediction share card (1200x630 PNG) ----------------

export interface ShareRow {
  code: string;
  name: string;
  constructorName: string;
  constructorId: string;
  winP: number;
  podiumP: number;
}

export function downloadShareCard(opts: {
  title: string;
  subtitle: string;
  rows: ShareRow[];
  lang: Lang;
}): void {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#121110";
  ctx.fillRect(0, 0, W, H);
  // Checker strip
  for (let x = 0; x < W; x += 30) {
    ctx.fillStyle = (x / 30) % 2 === 0 ? "#ede9df" : "#121110";
    ctx.fillRect(x, 0, 30, 15);
    ctx.fillStyle = (x / 30) % 2 === 0 ? "#121110" : "#ede9df";
    ctx.fillRect(x, 15, 30, 15);
  }
  ctx.fillStyle = "#d63c22";
  ctx.fillRect(0, 30, W, 6);
  ctx.fillStyle = "#ede9df";
  ctx.font = "bold 54px Georgia, serif";
  ctx.fillText(opts.title, 60, 120);
  ctx.font = "30px system-ui, sans-serif";
  ctx.fillStyle = "#9a9da3";
  ctx.fillText(opts.subtitle, 60, 168);
  const top = opts.rows.slice(0, 5);
  top.forEach((r, i) => {
    const y = 235 + i * 68;
    ctx.fillStyle = teamColor(r.constructorId);
    ctx.fillRect(60, y - 34, 10, 44);
    ctx.fillStyle = "#ede9df";
    ctx.font = "bold 38px system-ui, sans-serif";
    ctx.fillText(`${i + 1}. ${r.code}`, 92, y);
    ctx.font = "30px system-ui, sans-serif";
    ctx.fillStyle = "#c9ccd1";
    ctx.fillText(r.name, 300, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ede9df";
    ctx.font = "bold 38px system-ui, sans-serif";
    ctx.fillText(`${(r.winP * 100).toFixed(1)}%`, 1010, y);
    ctx.font = "26px system-ui, sans-serif";
    ctx.fillStyle = "#9a9da3";
    ctx.fillText(`podium ${(r.podiumP * 100).toFixed(0)}%`, 1140, y);
    ctx.textAlign = "left";
    // Win bar
    ctx.fillStyle = "#26262e";
    ctx.fillRect(92, y + 12, 1048, 8);
    ctx.fillStyle = "#d63c22";
    ctx.fillRect(92, y + 12, Math.max(4, 1048 * Math.min(1, r.winP)), 8);
  });
  ctx.font = "24px system-ui, sans-serif";
  ctx.fillStyle = "#9a9da3";
  ctx.fillText(
    opts.lang === "my"
      ? "F1 Analysis — ML model ခန့်မှန်းချက် (estimate) · Free data: Jolpica/OpenF1 · Unofficial fan project"
      : "F1 Analysis — ML model estimate, not a certainty · Free data: Jolpica/OpenF1 · Unofficial fan project",
    60,
    H - 36,
  );
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "f1-prediction-share-card.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, "image/png");
}

// ---------------- Circuit weather + rain radar ----------------

export interface CircuitPlace {
  round: number;
  raceName: string;
  circuitName: string;
  locality: string;
  country: string;
  lat: number | null;
  lon: number | null;
}

const WX = {
  en: {
    title: "Circuit weather + rain radar",
    note: "Current conditions and a 3-day outlook at the circuit from Open-Meteo (free, CC BY 4.0). Rain radar tiles from RainViewer — coverage varies by region and a blank tile can mean no rain or no radar coverage there; the frame time is shown so stale data is visible. Weather is a forecast, not a guarantee.",
    circuit: "Circuit",
    temp: "Temperature",
    humidity: "Humidity",
    wind: "Wind",
    rainNow: "Precipitation now",
    rainChance: "Rain chance (next 24h max)",
    loading: "Loading weather…",
    error: "Weather could not be loaded (Open-Meteo free tier may be rate-limited). Try again later — nothing is guessed in its place.",
    radar: "Rain radar (RainViewer)",
    radarFrame: "Radar frame",
    radarError: "Radar frame could not be loaded.",
    radarLink: "Open full radar map",
    noCoords: "No coordinates in the free data for this circuit.",
  },
  my: {
    title: "Circuit weather + မိုးရွာ radar",
    note: "Circuit ရှိ လက်ရှိအခြေအနေနှင့် ၃ ရက် outlook ကို Open-Meteo (free, CC BY 4.0) မှ ယူထားသည်။ မိုးရွာ radar tile များ RainViewer မှ ဖြစ်သည် — coverage က ဒေသအလိုက် ကွာခြားပြီး tile ဗလာဖြစ်ခြင်းက မိုးမရွာတာ သို့မဟုတ် radar coverage မရှိတာ ဖြစ်နိုင်သည်၊ frame အချိန်ကို ပြထားသဖြင့် data ဟောင်းနေလျှင် သိနိုင်သည်။ Weather က forecast သာဖြစ်ပြီး အာမခံချက် မဟုတ်ပါ။",
    circuit: "Circuit",
    temp: "အပူချိန်",
    humidity: "စိုထိုင်းဆ",
    wind: "လေ",
    rainNow: "အခု မိုးရွာနှုန်း",
    rainChance: "မိုးရွာနိုင်ခြေ (နောက် 24h အမြင့်ဆုံး)",
    loading: "Weather ယူနေသည်…",
    error: "Weather မရပါ (Open-Meteo free tier rate limit ဖြစ်နိုင်သည်)။ နောက်မှ ပြန်ကြိုးစားပါ — အစားထိုး မခန့်မှန်းပါ။",
    radar: "မိုးရွာ radar (RainViewer)",
    radarFrame: "Radar frame",
    radarError: "Radar frame မရပါ။",
    radarLink: "Radar map အပြည့် ဖွင့်ရန်",
    noCoords: "ဒီ circuit အတွက် free data တွင် coordinates မပါပါ။",
  },
} as const;

interface OpenMeteo {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    wind_speed_10m?: number;
    time?: string;
  };
  hourly?: { precipitation_probability?: (number | null)[] };
}

function tileXY(lat: number, lon: number, z: number): { x: number; y: number } {
  const n = 2 ** z;
  const x = Math.floor(((lon + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x, y };
}

export function CircuitWeather({ places, lang }: { places: CircuitPlace[]; lang: Lang }) {
  const t = WX[lang];
  const withCoords = places.filter((p) => p.lat !== null && p.lon !== null);
  const [round, setRound] = useState<number | null>(null);
  const place = withCoords.find((p) => p.round === round) ?? withCoords[withCoords.length - 1] ?? null;

  const wxQ = useQuery({
    queryKey: ["open-meteo", place?.lat, place?.lon],
    enabled: place !== null,
    staleTime: 30 * 60 * 1000,
    retry: false,
    queryFn: async (): Promise<OpenMeteo> => {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${place?.lat}&longitude=${place?.lon}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m` +
        `&hourly=precipitation_probability&forecast_days=3&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
      const data = (await res.json()) as OpenMeteo & { error?: boolean; reason?: string };
      if (data.error) throw new Error(data.reason ?? "Open-Meteo error");
      return data;
    },
  });

  const radarQ = useQuery({
    queryKey: ["rainviewer"],
    staleTime: 10 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const res = await fetch("https://api.rainviewer.com/public/weather-maps.json");
      if (!res.ok) throw new Error(`RainViewer ${res.status}`);
      const data = (await res.json()) as {
        host: string;
        radar?: { past?: { time: number; path: string }[] };
      };
      const past = data.radar?.past ?? [];
      const frame = past[past.length - 1];
      if (!frame) throw new Error("No radar frame");
      return { host: data.host, frame };
    },
  });

  if (places.length === 0) return null;
  const cur = wxQ.data?.current;
  const rainChance = Math.max(
    0,
    ...(wxQ.data?.hourly?.precipitation_probability ?? []).slice(0, 24).map((v) => v ?? 0),
  );
  const radar = radarQ.data;
  const tile = place && place.lat !== null && place.lon !== null ? tileXY(place.lat, place.lon, 7) : null;

  return (
    <section>
      <h3 className="serif text-2xl font-bold">{t.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.note}</p>
      {withCoords.length === 0 ? (
        <p className="mt-3 text-[var(--dim)]">{t.noCoords}</p>
      ) : (
        <>
          <label className="mt-3 flex flex-col">
            <span className="eyebrow">{t.circuit}</span>
            <select
              className="u-select font-bold"
              aria-label={t.circuit}
              value={place?.round ?? ""}
              onChange={(e) => setRound(Number(e.target.value))}
            >
              {withCoords.map((p) => (
                <option key={p.round} value={p.round}>
                  {p.round}. {p.raceName} — {p.circuitName}, {p.locality}, {p.country}
                </option>
              ))}
            </select>
          </label>
          {wxQ.isPending && <p className="py-4 text-[var(--dim)]">{t.loading}</p>}
          {wxQ.isError && <p className="py-4 text-[var(--dim)]">{t.error}</p>}
          {cur && (
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-5">
              {[
                [t.temp, cur.temperature_2m !== undefined ? `${cur.temperature_2m.toFixed(1)} °C` : "—"],
                [t.humidity, cur.relative_humidity_2m !== undefined ? `${cur.relative_humidity_2m.toFixed(0)}%` : "—"],
                [t.wind, cur.wind_speed_10m !== undefined ? `${cur.wind_speed_10m.toFixed(0)} km/h` : "—"],
                [t.rainNow, cur.precipitation !== undefined ? `${cur.precipitation.toFixed(1)} mm` : "—"],
                [t.rainChance, `${rainChance.toFixed(0)}%`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd className="tnum text-2xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-5">
            <div className="eyebrow">{t.radar}</div>
            {radarQ.isPending && <p className="py-3 text-[var(--dim)]">{t.loading}</p>}
            {radarQ.isError && <p className="py-3 text-[var(--dim)]">{t.radarError}</p>}
            {radar && tile && place && (
              <>
                <img
                  src={`${radar.host}${radar.frame.path}/512/7/${tile.x}/${tile.y}/2/1_1.png`}
                  alt={`${t.radar} — ${place.circuitName}`}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="mt-2 w-full max-w-md border"
                  style={{ borderColor: "var(--border)", background: "var(--panel)" }}
                />
                <p className="tnum mt-1 text-sm text-[var(--dim)]">
                  {t.radarFrame}: {new Date(radar.frame.time * 1000).toLocaleString(lang === "my" ? "my-MM" : "en-GB")} ·{" "}
                  <a
                    className="text-link"
                    href={`https://www.rainviewer.com/map.html?loc=${place.lat},${place.lon},7`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.radarLink}
                  </a>{" "}
                  · © RainViewer
                </p>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}

// ---------------- Complete sprint weekends ----------------

const SP = {
  en: {
    title: "Sprint weekends — complete results",
    note: "Sprint race results from Jolpica (points 8-7-6-5-4-3-2-1). Sprint qualifying fastest laps come from OpenF1 historical data when available; around a live session OpenF1 locks real-time data behind a sponsor subscription, so an empty sprint-qualifying table is shown honestly rather than filled with guesses.",
    weekend: "Sprint weekend",
    sprintRace: "Sprint race",
    sprintQuali: "Sprint qualifying — fastest lap per driver (OpenF1)",
    qualiEmpty:
      "No sprint-qualifying laps in the free OpenF1 data for this weekend (not published yet, locked around the live session, or no session found). Nothing is invented in its place.",
    loading: "Loading sprint data…",
    error: "Sprint results could not be loaded.",
    driver: "Driver",
    grid: "Grid",
    laps: "Laps",
    time: "Time / status",
    points: "Pts",
    fastest: "Fastest lap",
    csv: "Download sprint CSV",
    none: "No sprint weekends in this season's calendar.",
  },
  my: {
    title: "Sprint weekend များ — ရလဒ်အပြည့်",
    note: "Sprint race ရလဒ်များ Jolpica မှ (points 8-7-6-5-4-3-2-1)။ Sprint qualifying fastest lap များ ရနိုင်လျှင် OpenF1 historical data မှ ယူသည်၊ live session ပတ်ဝန်းကျင်တွင် OpenF1 က real-time data ကို sponsor subscription နောက်တွင် ပိတ်ထားသဖြင့် sprint-qualifying ဇယား ဗလာဖြစ်လျှင် ခန့်မှန်းချက်ဖြင့် မဖြည့်ဘဲ အမှန်အတိုင်း ပြထားသည်။",
    weekend: "Sprint weekend",
    sprintRace: "Sprint race",
    sprintQuali: "Sprint qualifying — driver တစ်ဦးချင်း fastest lap (OpenF1)",
    qualiEmpty:
      "ဒီ weekend အတွက် free OpenF1 data တွင် sprint-qualifying lap မရှိပါ (မထုတ်ပြန်သေး၊ live session ပတ်ဝန်းကျင် ပိတ်ထား၊ သို့မဟုတ် session မတွေ့)။ အစားထိုး မခန့်မှန်းပါ။",
    loading: "Sprint data ယူနေသည်…",
    error: "Sprint ရလဒ် မရပါ။",
    driver: "Driver",
    grid: "Grid",
    laps: "Lap",
    time: "အချိန် / status",
    points: "မှတ်",
    fastest: "Fastest lap",
    csv: "Sprint CSV download",
    none: "ဒီ season calendar တွင် sprint weekend မရှိပါ။",
  },
} as const;

export function SprintWeekends({
  season,
  sprintRounds,
  lang,
}: {
  season: number;
  sprintRounds: { round: number; raceName: string; date: string }[];
  lang: Lang;
}) {
  const t = SP[lang];
  const [round, setRound] = useState<number | null>(null);
  const active = sprintRounds.find((r) => r.round === round) ?? sprintRounds[0] ?? null;

  const sprintQ = useQuery({
    queryKey: ["sprint", season, active?.round],
    enabled: active !== null,
    staleTime: Infinity,
    queryFn: () => api.getSprint({ season, round: active?.round ?? 1 }),
  });

  const qualiQ = useQuery({
    queryKey: ["openf1-sprint-quali", season, active?.round, active?.date],
    enabled: active !== null && season >= 2023,
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const sessions = await openF1<Of1Session>(
        `sessions?year=${season}&session_name=Sprint%20Qualifying`,
      );
      const target = new Date(active?.date ?? "").getTime();
      const near = sessions
        .map((s) => ({ s, diff: Math.abs(new Date(s.date_start).getTime() - target) }))
        .filter((x) => x.diff < 4 * 24 * 3600 * 1000)
        .sort((a, b) => a.diff - b.diff)[0]?.s;
      if (!near) return [];
      const [drivers, laps] = await Promise.all([
        openF1<Of1Driver>(`drivers?session_key=${near.session_key}`),
        openF1<Of1Lap>(`laps?session_key=${near.session_key}`),
      ]);
      const codeOf = new Map(drivers.map((d) => [d.driver_number, d]));
      const best = new Map<number, Of1Lap>();
      for (const l of laps) {
        if (l.lap_duration === null) continue;
        const cur = best.get(l.driver_number);
        if (!cur || (l.lap_duration ?? 1e9) < (cur.lap_duration ?? 1e9)) best.set(l.driver_number, l);
      }
      return [...best.values()]
        .sort((a, b) => (a.lap_duration ?? 1e9) - (b.lap_duration ?? 1e9))
        .map((l) => ({
          code: codeOf.get(l.driver_number)?.name_acronym ?? `#${l.driver_number}`,
          name: codeOf.get(l.driver_number)?.full_name ?? "",
          teamColour: codeOf.get(l.driver_number)?.team_colour ?? "",
          lap: l.lap_number,
          duration: l.lap_duration ?? 0,
        }));
    },
  });

  if (sprintRounds.length === 0) {
    return (
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-2 text-[var(--dim)]">{t.none}</p>
      </section>
    );
  }
  const results = sprintQ.data?.results ?? [];
  const quali = qualiQ.data ?? [];

  return (
    <section>
      <h3 className="serif text-2xl font-bold">{t.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{t.note}</p>
      <label className="mt-3 flex flex-col">
        <span className="eyebrow">{t.weekend}</span>
        <select
          className="u-select font-bold"
          aria-label={t.weekend}
          value={active?.round ?? ""}
          onChange={(e) => setRound(Number(e.target.value))}
        >
          {sprintRounds.map((r) => (
            <option key={r.round} value={r.round}>
              {r.round}. {r.raceName} · {r.date}
            </option>
          ))}
        </select>
      </label>

      <h4 className="serif mt-5 text-xl font-bold">
        {t.sprintRace}
        {active ? ` — ${season} ${active.raceName}` : ""}
      </h4>
      {sprintQ.isPending && <p className="py-3 text-[var(--dim)]">{t.loading}</p>}
      {sprintQ.isError && <p className="py-3 text-[var(--dim)]">{t.error}</p>}
      {results.length > 0 && (
        <>
          <button
            type="button"
            className="text-link font-bold"
            onClick={() =>
              downloadCsv(
                `f1-sprint-${season}-${active?.round}.csv`,
                ["position", "driver_code", "driver", "constructor", "grid", "laps", "time_or_status", "points"],
                results.map((r) => [
                  r.position,
                  r.driver.code,
                  r.driver.name,
                  r.driver.constructorName,
                  r.grid,
                  r.laps,
                  r.timeText ?? r.status,
                  r.points,
                ]),
              )
            }
          >
            {t.csv}
          </button>
          <div className="mt-2 overflow-x-auto">
            <table className="timing-table text-sm sm:text-base">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t.driver}</th>
                  <th className="text-right">{t.grid}</th>
                  <th className="text-right">{t.laps}</th>
                  <th>{t.time}</th>
                  <th className="text-right">{t.points}</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.driver.driverId}>
                    <td className="tnum text-[var(--dim)]">{r.positionText}</td>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
                        <span className="font-bold">{r.driver.code}</span>
                        <span className="hidden text-[var(--dim)] sm:inline">{r.driver.name}</span>
                      </span>
                    </td>
                    <td className="tnum text-right">{r.grid === 0 ? "PL" : r.grid}</td>
                    <td className="tnum text-right">{r.laps}</td>
                    <td className="tnum">{r.timeText ?? r.status}</td>
                    <td className="tnum text-right font-bold">{r.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h4 className="serif mt-6 text-xl font-bold">{t.sprintQuali}</h4>
      {qualiQ.isPending && season >= 2023 && <p className="py-3 text-[var(--dim)]">{t.loading}</p>}
      {(qualiQ.isError || (qualiQ.isSuccess && quali.length === 0) || season < 2023) && (
        <p className="mt-1 max-w-3xl text-[var(--dim)]">{t.qualiEmpty}</p>
      )}
      {quali.length > 0 && (
        <div className="mt-2 overflow-x-auto">
          <table className="timing-table text-sm sm:text-base">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.driver}</th>
                <th className="text-right">{t.laps}</th>
                <th className="text-right">{t.fastest}</th>
                <th className="text-right">Gap</th>
              </tr>
            </thead>
            <tbody>
              {quali.map((q, i) => (
                <tr key={q.code}>
                  <td className="tnum text-[var(--dim)]">{i + 1}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span
                        className="team-bar"
                        style={{ background: q.teamColour ? `#${q.teamColour}` : "var(--dim)" }}
                      />
                      <span className="font-bold">{q.code}</span>
                      <span className="hidden text-[var(--dim)] sm:inline">{q.name}</span>
                    </span>
                  </td>
                  <td className="tnum text-right">{q.lap}</td>
                  <td className="tnum text-right font-bold">{fmtLap(q.duration)}</td>
                  <td className="tnum text-right text-[var(--dim)]">
                    {i === 0 ? "—" : `+${(q.duration - (quali[0]?.duration ?? q.duration)).toFixed(3)}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
