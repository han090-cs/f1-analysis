// Explore: driver comparison, circuit guide, auto race recap, F1 news
// headlines and a Myanmar/English beginner guide. Real Jolpica data only;
// anything the free data does not carry is labelled unknown, not invented.
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { CIRCUITS } from "./circuits-data";
import { ELO_RATINGS } from "./elo-data";
import { NEWS_SNAPSHOT } from "./news-snapshot";
import { CIRCUIT_OUTLINE, teamColor, type Lang, type RaceData, type SeasonData } from "./lib";

const X = {
  en: {
    title: "Explore",
    compare: "Driver comparison",
    compareNote: "Career totals from Jolpica/Ergast (same source as Profiles), current-season points/wins from the standings, and Elo from the 2014–2026 pairwise rating used by the ML model. P1 starts = grid slot 1 (clean pole counts are not in the free endpoint).",
    driverA: "Driver A", driverB: "Driver B",
    loading: "Loading…", loadError: "Could not load. Jolpica rate-limits bursts — wait a few seconds and retry.", retry: "Retry",
    entries: "Entries", wins: "Wins", podiums: "Podiums", titles: "Titles",
    fastestLaps: "Fastest laps", p1Starts: "P1 starts (poles)", sprintWins: "Sprint wins",
    winRate: "Win rate", elo: "Elo (end 2026)", seasonPoints: "Season points", seasonWins: "Season wins",
    seasons: "Seasons", teams: "Teams",
    sharedTeam: "Shared team(s) in career data", noSharedTeam: "No shared team in career data",
    overlapSeasons: "Overlapping seasons in F1",
    teammateNote: "Jolpica profile data lists teams and seasons separately, so exact teammate years are not shown — shared teams + overlapping seasons only.",
    circuit: "Circuit guide",
    circuitNote: "Length and outline: bacinger/f1-circuits (MIT). Laps, winner and fastest lap: Jolpica for the selected season's race. Official DRS zones, all-time lap records and most corner names are not in the free data — marked unknown below, never invented. Drive mode approximates DRS from the longest fast sections.",
    length: "Length", laps: "Laps (season race)", winner: "Winner (season race)",
    fastestLapRace: "Fastest lap (season race)", lapRecord: "All-time lap record",
    drsZones: "DRS zones", corners: "Famous corners", unknown: "Not in free data",
    raceDate: "Race date", location: "Location", estCorners: "Direction changes (outline estimate)",
    recap: "Race recap (auto)",
    recapNote: "Generated from the selected race's Jolpica data — winner, podium, fastest lap, biggest gainer, pit stops, retirements. Safety-car periods are not in Jolpica data, so they are not claimed.",
    news: "F1 news headlines",
    notYet: "Not raced yet this season",
    newsSnapshot: "Snapshot from free public RSS feeds (headlines + link out only). The feeds send no CORS headers, so browsers cannot fetch them live from this site — this dated snapshot is shown instead and refreshes when the app is rebuilt.",
    snapshotAt: "Snapshot taken",
    guide: "F1 beginner guide — Myanmar + English",
    guideNote: "The basics in plain words, Burmese first, English beside it.",
  },
  my: {
    title: "လေ့လာရန် (Explore)",
    compare: "Driver နှိုင်းယှဉ်ချက်",
    compareNote: "Career စုစုပေါင်းများ Jolpica/Ergast မှ (Profiles နှင့် အရင်းအမြစ် အတူတူ)၊ လက်ရှိ season points/wins က standings မှ၊ Elo က ML model သုံးသော 2014–2026 pairwise rating မှ။ P1 starts = grid နေရာ 1 (pole အရေအတွက် သန့်သန့်က free endpoint တွင် မပါ)။",
    driverA: "Driver A", driverB: "Driver B",
    loading: "ယူနေသည်…", loadError: "မရပါ။ Jolpica က burst ကို rate limit လုပ်သဖြင့် စက္ကန့်အနည်းငယ် စောင့်ပြီး ပြန်ကြိုးစားပါ။", retry: "ပြန်ကြိုးစား",
    entries: "Entries", wins: "နိုင်ပွဲ", podiums: "Podium", titles: "ချန်ပီယံဆု",
    fastestLaps: "Fastest lap", p1Starts: "P1 start (pole)", sprintWins: "Sprint နိုင်ပွဲ",
    winRate: "နိုင်နှုန်း", elo: "Elo (2026 အဆုံး)", seasonPoints: "Season points", seasonWins: "Season နိုင်ပွဲ",
    seasons: "Season များ", teams: "Team များ",
    sharedTeam: "Career data တွင် တူညီသော team", noSharedTeam: "Career data တွင် တူညီသော team မရှိ",
    overlapSeasons: "F1 တွင် ထပ်နေသော season များ",
    teammateNote: "Jolpica profile data က team နှင့် season ကို သီးခြားပြသဖြင့် teammate ဖြစ်ခဲ့သော နှစ်အတိအကျ မပြပါ — တူညီသော team + ထပ်နေသော season သာ ပြသည်။",
    circuit: "Circuit လမ်းညွှန်",
    circuitNote: "အရှည်နှင့် outline: bacinger/f1-circuits (MIT)။ Lap၊ winner၊ fastest lap: ရွေးထားသော season race အတွက် Jolpica။ တရားဝင် DRS zone၊ all-time lap record နှင့် corner နာမည် အများစုက free data တွင် မပါ — အောက်တွင် unknown ဟု မှတ်ထားပြီး တီထွင်မထားပါ။ Drive mode က DRS ကို အရှည်ဆုံး fast section များမှ ခန့်မှန်းသည်။",
    length: "အရှည်", laps: "Lap (season race)", winner: "Winner (season race)",
    fastestLapRace: "Fastest lap (season race)", lapRecord: "All-time lap record",
    drsZones: "DRS zone များ", corners: "နာမည်ကြီး corner များ", unknown: "Free data တွင် မပါ",
    raceDate: "ပြိုင်ပွဲ ရက်စွဲ", location: "နေရာ", estCorners: "လမ်းကြောင်း ပြောင်းလဲမှု (outline ခန့်မှန်း)",
    recap: "ပြိုင်ပွဲ recap (auto)",
    recapNote: "ရွေးထားသော race ၏ Jolpica data မှ ထုတ်ထားသည် — winner၊ podium၊ fastest lap၊ အတက်ဆုံး driver၊ pit stop၊ retirement များ။ Safety-car ကာလများက Jolpica data တွင် မပါသဖြင့် မဖော်ပြပါ။",
    news: "F1 သတင်း ခေါင်းစဉ်များ",
    notYet: "ဒီ season တွင် မပြိုင်ရသေးပါ",
    newsSnapshot: "Free public RSS feed များမှ snapshot (ခေါင်းစဉ် + link-out သာ)။ Feed များက CORS header မပို့သဖြင့် browser က ဒီ site မှ live ယူ၍ မရပါ — ရက်စွဲပါသော snapshot ကို ပြထားပြီး app ပြန် build လုပ်တိုင်း update ဖြစ်သည်။",
    snapshotAt: "Snapshot ယူချိန်",
    guide: "F1 beginner လမ်းညွှန် — မြန်မာ + English",
    guideNote: "အခြေခံများကို ရှင်းရှင်းလင်းလင်း — မြန်မာ အရင်၊ English ဘေးတွင်။",
  },
} as const;

// Well-known public corner names only (widely published circuit facts).
// Circuits not listed here show "not in free data" instead of guesses.
const FAMOUS_CORNERS: Record<string, string[]> = {
  spa: ["La Source", "Eau Rouge / Raidillon", "Pouhon", "Blanchimont", "Bus Stop chicane"],
  suzuka: ["Esses", "Degner", "Hairpin", "Spoon Curve", "130R", "Casio Triangle"],
  silverstone: ["Copse", "Maggotts–Becketts–Chapel", "Stowe", "Club"],
  monaco: ["Sainte Devote", "Casino Square", "Loews Hairpin", "Tunnel", "Swimming Pool", "Rascasse"],
  monza: ["Curva Grande", "Lesmo", "Ascari chicane", "Parabolica (Alboreto)"],
  interlagos: ["Senna S", "Curva do Sol", "Ferradura", "Junção"],
  americas: ["Esses (T3–T6)", "Hairpin (T11)", "Stadium section"],
  catalunya: ["Turn 3", "Turn 9 (Campsa)", "La Caixa"],
  hungaroring: ["Turn 1", "Turn 4", "Turn 11"],
  red_bull_ring: ["Remus (T3)", "Rindt (T10)"],
  zandvoort: ["Tarzanbocht (T1)", "Hugenholtzbocht", "Arie Luyendykbocht"],
  marina_bay: ["Turn 1–3", "Anderson Bridge", "Turn 18"],
  jeddah: ["Turn 13 (banked)", "Turn 27"],
  baku: ["Castle section (T8–T12)", "Turn 1"],
  albert_park: ["Turn 1–2", "Turn 9–10 (fast chicane)"],
  bahrain: ["Turn 1", "Turn 4", "Turn 10"],
  shanghai: ["Turn 1–2 (snail)", "Turn 13"],
  villeneuve: ["Senna corner", "Hairpin (T10)", "Wall of Champions (final chicane)"],
  imola: ["Tamburello", "Villeneuve", "Acque Minerali", "Rivazza"],
  yas_marina: ["Turn 5 hairpin", "Turn 9", "Hotel section"],
  rodriguez: ["Esses", "Stadium (Foro Sol)"],
  miami: ["Turn 1", "Turn 11–16 complex"],
  vegas: ["Sphere section", "Turn 14"],
  losail: ["Turn 1", "Turn 12–14"],
};

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="rule pt-6">
      <h3 className="serif text-2xl font-bold">{title}</h3>
      {note && <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function ExploreTab({
  season, race, lang, initialCircuitId,
}: {
  season: SeasonData;
  race: RaceData;
  lang: Lang;
  initialCircuitId?: string | null;
}) {
  const t = X[lang];
  const drivers = season.driverStandings;
  const [idA, setIdA] = useState<string | null>(null);
  const [idB, setIdB] = useState<string | null>(null);
  // Selections from a previous season (or a search entry) may not exist
  // in this season's standings — fall back instead of a blank select.
  const validId = (id: string | null) =>
    id !== null && drivers.some((d) => d.driver.driverId === id) ? id : null;
  const aId = validId(idA) ?? drivers[0]?.driver.driverId ?? null;
  const bRaw = validId(idB) ?? drivers[1]?.driver.driverId ?? drivers[0]?.driver.driverId ?? null;
  const bId = bRaw === aId ? (drivers.find((d) => d.driver.driverId !== aId)?.driver.driverId ?? bRaw) : bRaw;
  const pickA = (v: string) => { if (v === bId) setIdB(aId); setIdA(v); };
  const pickB = (v: string) => { if (v === aId) setIdA(bId); setIdB(v); };
  const profA = useQuery({
    queryKey: ["driver-profile", aId],
    queryFn: () => api.getDriverProfile({ driverId: aId as string, force: false }),
    enabled: aId !== null, staleTime: Infinity, retry: false,
  });
  const profB = useQuery({
    queryKey: ["driver-profile", bId],
    queryFn: () => api.getDriverProfile({ driverId: bId as string, force: false }),
    enabled: bId !== null, staleTime: Infinity, retry: false,
  });
  const eloOf = (id: string | null) => ELO_RATINGS.find((e) => e.driverId === id)?.elo;
  const standingOf = (id: string | null) => drivers.find((d) => d.driver.driverId === id);
  const rows: { label: string; a: string; b: string }[] = [];
  if (profA.data && profB.data) {
    const A = profA.data, B = profB.data;
    const num = (v: number | undefined) => (v === undefined ? "—" : String(Math.round(v * 10) / 10));
    rows.push(
      { label: t.entries, a: num(A.entries), b: num(B.entries) },
      { label: t.wins, a: num(A.wins), b: num(B.wins) },
      { label: t.podiums, a: num(A.podiums), b: num(B.podiums) },
      { label: t.titles, a: num(A.titles), b: num(B.titles) },
      { label: t.p1Starts, a: num(A.p1Starts), b: num(B.p1Starts) },
      { label: t.fastestLaps, a: num(A.fastestLaps), b: num(B.fastestLaps) },
      { label: `${t.sprintWins} (${t.unknown})`, a: "—", b: "—" },
      { label: t.winRate, a: A.entries ? `${((A.wins / A.entries) * 100).toFixed(1)}%` : "—", b: B.entries ? `${((B.wins / B.entries) * 100).toFixed(1)}%` : "—" },
      { label: t.elo, a: num(eloOf(aId)), b: num(eloOf(bId)) },
      { label: t.seasonPoints, a: num(standingOf(aId)?.points), b: num(standingOf(bId)?.points) },
      { label: t.seasonWins, a: num(standingOf(aId)?.wins), b: num(standingOf(bId)?.wins) },
      { label: t.seasons, a: A.seasons.length ? `${A.seasons[0]}–${A.seasons[A.seasons.length - 1]}` : "—", b: B.seasons.length ? `${B.seasons[0]}–${B.seasons[B.seasons.length - 1]}` : "—" },
      { label: t.teams, a: A.teams.map((x) => x.name).join(" · ") || "—", b: B.teams.map((x) => x.name).join(" · ") || "—" },
    );
  }
  const sharedTeams = profA.data && profB.data
    ? profA.data.teams.filter((x) => profB.data?.teams.some((y) => y.constructorId === x.constructorId)).map((x) => x.name)
    : [];
  const overlap = profA.data && profB.data
    ? profA.data.seasons.filter((y) => profB.data?.seasons.includes(y))
    : [];

  // ---- circuit guide ----
  const circuitRaces = season.races;
  const [circuitRound, setCircuitRound] = useState<number | null>(null);
  useEffect(() => {
    if (initialCircuitId) {
      const hit = circuitRaces.find((r) => r.circuitId === initialCircuitId);
      if (hit) setCircuitRound(hit.round);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCircuitId]);
  const circuitRace =
    circuitRaces.find((r) => r.round === circuitRound) ??
    circuitRaces.find((r) => r.circuitId === race.race.circuitId) ??
    circuitRaces[0];
  const activeCircuitId = circuitRace?.circuitId ?? race.race.circuitId;
  const outline = CIRCUITS[CIRCUIT_OUTLINE[activeCircuitId] ?? ""];
  const circuitRaceQ = useQuery({
    queryKey: ["race", season.season, circuitRace?.round],
    queryFn: () => api.getRace({ season: season.season, round: circuitRace?.round as number, force: false }),
    enabled: Boolean(circuitRace?.completed),
    staleTime: Infinity, retry: false,
  });
  const cr = circuitRaceQ.data;
  const raceState = !circuitRace?.completed
    ? t.notYet
    : circuitRaceQ.isPending
      ? t.loading
      : t.unknown;
  const estCorners = useMemo(() => {
    if (!outline) return null;
    const pts = outline.pts;
    let count = 0;
    let lastPeak = -99;
    for (let i = 0; i < pts.length; i += 2) {
      const a = pts[(i - 6 + pts.length) % pts.length] as [number, number];
      const b = pts[i] as [number, number];
      const c = pts[(i + 6) % pts.length] as [number, number];
      const h1 = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const h2 = Math.atan2(c[1] - b[1], c[0] - b[0]);
      let d = Math.abs(h2 - h1);
      if (d > Math.PI) d = 2 * Math.PI - d;
      if (d > 0.42 && i - lastPeak > 14) { count++; lastPeak = i; }
    }
    return count;
  }, [outline]);
  const outlinePath = useMemo(() => {
    if (!outline) return "";
    const xs = outline.pts.map((p) => p[0]);
    const ys = outline.pts.map((p) => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const w = Math.max(...xs) - minX || 1, h = Math.max(...ys) - minY || 1;
    const sc = 260 / Math.max(w, h);
    const ox = (280 - w * sc) / 2, oy = (280 - h * sc) / 2;
    return outline.pts.map((p, i) => `${i === 0 ? "M" : "L"}${((p[0] - minX) * sc + ox).toFixed(1)},${((p[1] - minY) * sc + oy).toFixed(1)}`).join(" ") + " Z";
  }, [outline]);

  // ---- recap ----
  const recap = useMemo(() => buildRecap(race), [race]);

  // ---- news: dated snapshot only ----
  // BBC/Autosport RSS send no CORS headers (verified 2026-12-25), so a
  // live browser fetch always fails and spams the console on every
  // mount. Show the dated snapshot directly; it refreshes on rebuild.
  const newsFeeds = useMemo(
    () =>
      NEWS_SNAPSHOT.feeds.map((f) => ({
        ...f,
        items: [...new Map(f.items.map((i) => [i.link, i])).values()].sort(
          (x, y) => (Date.parse(y.date) || 0) - (Date.parse(x.date) || 0),
        ),
      })),
    [],
  );
  const fmtNewsDate = (raw: string) => {
    const d = new Date(raw);
    return Number.isNaN(d.getTime())
      ? raw
      : d.toLocaleDateString(lang === "my" ? "my-MM" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  const driverSelect = (label: string, value: string | null, onChange: (v: string) => void) => (
    <label className="flex min-w-0 flex-1 flex-col">
      <span className="eyebrow">{label}</span>
      <select className="u-select text-lg font-bold" aria-label={label} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
        {drivers.map((d) => (
          <option key={d.driver.driverId} value={d.driver.driverId}>
            {d.driver.code} — {d.driver.name} ({d.driver.constructorName})
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="space-y-10">
      <h3 className="serif text-2xl font-bold">{t.title}</h3>

      <Section title={t.compare} note={t.compareNote}>
        <div className="flex flex-wrap gap-4">
          {driverSelect(t.driverA, aId, pickA)}
          {driverSelect(t.driverB, bId, pickB)}
        </div>
        {aId !== null && bId !== null && (profA.isPending || profB.isPending) && (
          <div className="py-6" role="status" aria-label={t.loading}>
            <p className="text-[var(--dim)]">{t.loading}</p>
            <div className="mt-3 space-y-3" aria-hidden="true">
              {[88, 72, 80, 60].map((w, i) => <div key={i} className="skeleton-bar" style={{ width: `${w}%` }} />)}
            </div>
          </div>
        )}
        {(profA.isError || profB.isError) && (
          <p className="py-6 text-[var(--dim)]">{t.loadError}{" "}
            <button type="button" className="text-link font-bold" onClick={() => { void profA.refetch(); void profB.refetch(); }}>{t.retry}</button>
          </p>
        )}
        {profA.data && profB.data && (
          <>
            <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-baseline gap-x-3 gap-y-2 sm:gap-x-8">
              <span />
              {[profA.data, profB.data].map((d, di) => (
                <span key={`${d.driverId}-${di}`} className="text-right">
                  <span className="team-bar mr-2 inline-block" style={{ background: teamColor(standingOf(d.driverId)?.driver.constructorId ?? "") }} />
                  <span className="serif text-xl font-bold sm:text-2xl">{d.code}</span>
                  <span className="block text-sm text-[var(--dim)]">{d.name}</span>
                </span>
              ))}
              {rows.map((r) => {
                const av = parseFloat(r.a), bv = parseFloat(r.b);
                const aWins = Number.isFinite(av) && Number.isFinite(bv) && av > bv;
                const bWins = Number.isFinite(av) && Number.isFinite(bv) && bv > av;
                return [
                  <span key={`${r.label}-l`} className="eyebrow border-t pt-2" style={{ borderColor: "var(--border)" }}>{r.label}</span>,
                  <span key={`${r.label}-a`} className="tnum border-t pt-2 text-right text-lg" style={{ borderColor: "var(--border)", fontWeight: aWins ? 700 : 400, color: aWins ? "var(--good)" : undefined }}>{r.a}</span>,
                  <span key={`${r.label}-b`} className="tnum border-t pt-2 text-right text-lg" style={{ borderColor: "var(--border)", fontWeight: bWins ? 700 : 400, color: bWins ? "var(--good)" : undefined }}>{r.b}</span>,
                ];
              })}
            </div>
            <p className="mt-4 text-[var(--dim)]">
              {sharedTeams.length ? `${t.sharedTeam}: ${sharedTeams.join(" · ")}` : t.noSharedTeam}
              {overlap.length ? ` · ${t.overlapSeasons}: ${overlap[0]}–${overlap[overlap.length - 1]} (${overlap.length})` : ""}
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">{t.teammateNote}</p>
          </>
        )}
      </Section>

      <Section title={t.circuit} note={t.circuitNote}>
        <label className="flex max-w-md flex-col">
          <span className="eyebrow">{t.circuit} — {season.season}</span>
          <select className="u-select text-lg font-bold" aria-label={t.circuit} value={circuitRace?.round ?? ""} onChange={(e) => setCircuitRound(Number(e.target.value))}>
            {circuitRaces.map((r) => (
              <option key={`${r.round}-${r.circuitId}`} value={r.round}>
                R{r.round} {r.circuitName} — {r.raceName}
              </option>
            ))}
          </select>
        </label>
        <div className="mt-4 flex flex-wrap gap-4 sm:gap-6">
          {outline && (
            <svg viewBox="0 0 280 280" className="mx-auto h-48 w-48 flex-none border sm:mx-0 sm:h-56 sm:w-56" style={{ borderColor: "var(--border)", background: "var(--panel)" }} role="img" aria-label={outline.name}>
              <path d={outlinePath} fill="none" stroke="#9b978c" strokeWidth="7" strokeLinejoin="round" />
              <path d={outlinePath} fill="none" stroke="#2b2b31" strokeWidth="4.5" strokeLinejoin="round" />
              <path d={outlinePath} fill="none" stroke="#e8e4da" strokeWidth="1" strokeDasharray="5 5" />
            </svg>
          )}
          <dl className="grid min-w-0 flex-1 basis-60 grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6">
            {[
              [t.location, circuitRace ? `${circuitRace.locality}, ${circuitRace.country}` : t.unknown],
              [t.raceDate, circuitRace?.date ?? t.unknown],
              [t.length, outline?.lengthM ? `${(outline.lengthM / 1000).toFixed(3)} km` : t.unknown],
              [t.laps, cr ? String(Math.max(0, ...cr.results.map((r) => r.laps))) : raceState],
              [t.winner, cr?.results[0] ? `${cr.results[0].driver.name} (${cr.results[0].driver.code})` : raceState],
              [t.fastestLapRace, (() => { const f = cr?.results.find((r) => r.fastestLapRank === 1); return f ? `${f.driver.code} ${f.fastestLapTime ?? ""}` : raceState; })()],
              [t.lapRecord, t.unknown],
              [t.drsZones, t.unknown],
              [t.estCorners, estCorners !== null ? String(estCorners) : t.unknown],
              [t.corners, FAMOUS_CORNERS[activeCircuitId]?.join(" · ") ?? t.unknown],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className="tnum mt-0.5 font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {circuitRace?.completed && circuitRaceQ.isError && (
          <p className="mt-3 text-[var(--dim)]">{t.loadError}{" "}
            <button type="button" className="text-link font-bold" onClick={() => void circuitRaceQ.refetch()}>{t.retry}</button>
          </p>
        )}
      </Section>

      <Section title={`${t.recap} — ${race.race.season} ${race.race.raceName}`} note={t.recapNote}>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="eyebrow">English</div>
            {recap.en.map((p, i) => <p key={i} className="mt-2 leading-relaxed">{p}</p>)}
          </div>
          <div>
            <div className="eyebrow">မြန်မာ</div>
            {recap.my.map((p, i) => <p key={i} className="mt-2 leading-relaxed">{p}</p>)}
          </div>
        </div>
      </Section>

      <Section title={t.news} note={`${t.newsSnapshot} ${t.snapshotAt}: ${NEWS_SNAPSHOT.fetchedAt.slice(0, 10)}`}>
        <div className="grid gap-8 md:grid-cols-2">
          {newsFeeds.map((f) => (
            <div key={f.source}>
              <div className="eyebrow">{f.source}</div>
              <ul className="mt-2 space-y-3">
                {f.items.map((i) => (
                  <li key={i.link}>
                    <a href={i.link} target="_blank" rel="noreferrer" className="font-bold hover:underline" style={{ color: "var(--text)" }}>
                      {i.title}
                    </a>
                    <div className="tnum text-xs text-[var(--dim)]">{fmtNewsDate(i.date)}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t.guide} note={t.guideNote}>
        <div className="space-y-5">
          {GUIDE_TOPICS.map((topic) => (
            <div key={topic.enTitle} className="border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <h4 className="serif text-xl font-bold">{topic.myTitle} <span className="text-[var(--dim)]">— {topic.enTitle}</span></h4>
              <div className="mt-1 grid gap-3 md:grid-cols-2">
                <p className="leading-relaxed">{topic.my}</p>
                <p className="leading-relaxed text-[var(--dim)]">{topic.en}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function buildRecap(race: RaceData): { en: string[]; my: string[] } {
  const results = race.results;
  const winner = results[0];
  const podium = results.slice(0, 3);
  const fastest = results.find((r) => r.fastestLapRank === 1);
  const pole = race.qualifying[0];
  const totalLaps = Math.max(0, ...results.map((r) => r.laps));
  const gainers = results
    .filter((r) => r.grid > 0)
    .map((r) => ({ r, gain: r.grid - r.position }))
    .sort((a, b) => b.gain - a.gain);
  const gainer = gainers[0];
  const retired = results.filter((r) => !/Finished|\+.*Lap|Lapped/i.test(r.status));
  const pitCount = race.pitStops.length;
  const fastestStop = race.pitStops
    .filter((p) => p.durationSec !== null)
    .sort((a, b) => (a.durationSec as number) - (b.durationSec as number))[0];
  const codeOf = (id: string) => results.find((r) => r.driver.driverId === id)?.driver.code ?? id;
  const leadChanges = (() => {
    let prev: string | null = null;
    let changes = 0;
    for (const lap of [...race.laps].sort((a, b) => a.lap - b.lap)) {
      const leader = lap.timings.find((x) => x.position === 1)?.driverId;
      if (leader && prev && leader !== prev) changes++;
      if (leader) prev = leader;
    }
    return changes;
  })();
  if (!winner) return { en: ["No result data for this race yet."], my: ["ဒီပြိုင်ပွဲအတွက် result data မရှိသေးပါ။"] };
  const en = [
    `${winner.driver.name} (${winner.driver.code}, ${winner.driver.constructorName}) won the ${race.race.season} ${race.race.raceName} at ${race.race.circuitName} over ${totalLaps} laps${pole ? `, after ${pole.driver.code} took pole position` : ""}. The podium was completed by ${podium[1] ? `${podium[1].driver.name} (P2)` : "—"}${podium[2] ? ` and ${podium[2].driver.name} (P3)` : ""}.`,
    [
      fastest ? `Fastest lap went to ${fastest.driver.name} (${fastest.fastestLapTime ?? "—"}${fastest.fastestLapLap ? ` on lap ${fastest.fastestLapLap}` : ""}).` : "",
      gainer && gainer.gain > 0 ? `Biggest gainer: ${gainer.r.driver.name}, from P${gainer.r.grid} on the grid to P${gainer.r.position} (+${gainer.gain}).` : "",
      race.laps.length === 0
        ? "Lap-by-lap leader data is not in the free data for this race."
        : leadChanges > 0
          ? `The lead changed hands ${leadChanges} time${leadChanges === 1 ? "" : "s"} in the lap data.`
          : "The same driver led every lap recorded in the lap data.",
    ].filter(Boolean).join(" "),
    [
      pitCount ? `${pitCount} pit stops were recorded${fastestStop ? `; the fastest was ${codeOf(fastestStop.driverId)} at ${(fastestStop.durationSec as number).toFixed(1)}s on lap ${fastestStop.lap}` : ""}.` : "No pit stops are recorded in the data.",
      retired.length
        ? `${retired.length} driver${retired.length === 1 ? "" : "s"} did not finish: ${retired.map((r) => `${r.driver.code} (${r.status})`).join(", ")}.`
        : "Every starter was classified at the finish.",
      "Safety-car periods are not in the free Jolpica data, so they are not reported here.",
    ].join(" "),
  ];
  const my = [
    `${winner.driver.name} (${winner.driver.code}၊ ${winner.driver.constructorName}) က ${race.race.circuitName} တွင် ကျင်းပသော ${race.race.season} ${race.race.raceName} ကို lap ${totalLaps} ပတ်ဖြင့် အနိုင်ရခဲ့သည်${pole ? `။ Pole position ကို ${pole.driver.code} ရခဲ့သည်` : ""}။ Podium ကို ${podium[1] ? `${podium[1].driver.name} (P2)` : "—"}${podium[2] ? ` နှင့် ${podium[2].driver.name} (P3)` : ""} တို့က ပြည့်စုံစေခဲ့သည်။`,
    [
      fastest ? `Fastest lap ကို ${fastest.driver.name} (${fastest.fastestLapTime ?? "—"}${fastest.fastestLapLap ? `၊ lap ${fastest.fastestLapLap}` : ""}) ရခဲ့သည်။` : "",
      gainer && gainer.gain > 0 ? `အတက်ဆုံး driver: ${gainer.r.driver.name} — grid P${gainer.r.grid} မှ P${gainer.r.position} သို့ (+${gainer.gain})။` : "",
      race.laps.length === 0
        ? "Lap အလိုက် ဦးဆောင်သူ data က ဒီပြိုင်ပွဲအတွက် free data တွင် မပါ။"
        : leadChanges > 0
          ? `Lap data အရ ဦးဆောင်သူ ${leadChanges} ကြိမ် ပြောင်းခဲ့သည်။`
          : "Driver တစ်ဦးတည်းက lap data တွင် မှတ်တမ်းရှိသော lap တိုင်း ဦးဆောင်ခဲ့သည်။",
    ].filter(Boolean).join(" "),
    [
      pitCount ? `Pit stop ${pitCount} ကြိမ် မှတ်တမ်းရှိသည်${fastestStop ? `။ အမြန်ဆုံး stop က ${codeOf(fastestStop.driverId)} — lap ${fastestStop.lap} တွင် ${(fastestStop.durationSec as number).toFixed(1)}s` : ""}။` : "Pit stop မှတ်တမ်း မရှိပါ။",
      retired.length
        ? `Driver ${retired.length} ဦး မပြီးဆုံးနိုင်ခဲ့ပါ: ${retired.map((r) => `${r.driver.code} (${r.status})`).join("၊ ")}။`
        : "စတင်သူ အားလုံး finish တွင် အဆင့်သတ်မှတ် ခံရသည်။",
      "Safety-car ကာလများက free Jolpica data တွင် မပါသဖြင့် ဒီတွင် မဖော်ပြပါ။",
    ].join(" "),
  ];
  return { en, my };
}

const GUIDE_TOPICS: { myTitle: string; enTitle: string; my: string; en: string }[] = [
  {
    myTitle: "အလံများ", enTitle: "Flags",
    my: "အဝါအလံ = အန္တရာယ်ရှိသည်၊ အရှိန်လျှော့၊ ကျော်တက်ခွင့် မရှိ။ အနီအလံ = ပြိုင်ပွဲ ရပ်ဆိုင်း။ အစိမ်းအလံ = ပြန်မောင်းနိုင်ပြီ။ အပြာအလံ = နောက်က မြန်သောကား လာနေသည်၊ လမ်းဖယ်ပေးရန်။ အနက်အလံ = driver ကို pit သို့ ပြန်ခေါ် (ဒဏ်ခတ်)။ အဖြူ/အနက် စစ်တုရင်အလံ = ပြိုင်ပွဲ ပြီးဆုံး။",
    en: "Yellow = danger, slow down, no overtaking. Red = race stopped. Green = racing again. Blue = a faster car is lapping you, let it past. Black = driver called to the pits (penalty). Chequered = race finished.",
  },
  {
    myTitle: "DRS", enTitle: "DRS (Drag Reduction System)",
    my: "နောက်ကားက ရှေ့ကားနှင့် ၁ စက္ကန့်အတွင်း နီးနေလျှင် သတ်မှတ် DRS zone ထဲတွင် rear wing အဖုံး ပွင့်ပြီး လေခံနည်း၍ straight တွင် ပိုမြန်လာသည်။ ကျော်တက်ရန် ကူညီသော စနစ်ဖြစ်သည်။ မိုးရွာချိန် သို့မဟုတ် အန္တရာယ်ရှိချိန်တွင် ပိတ်ထားနိုင်သည်။",
    en: "If a car is within 1 second of the car ahead, its rear-wing flap opens in marked DRS zones, cutting drag for more straight-line speed. It exists to help overtaking, and can be disabled in rain or danger.",
  },
  {
    myTitle: "Tyre အမျိုးအစားများ", enTitle: "Tyres",
    my: "အနီ Soft = အမြန်ဆုံး ဒါပေမယ့် မြန်မြန် စားသည်။ အဝါ Medium = အလယ်အလတ်။ အဖြူ Hard = အနှေးဆုံး ဒါပေမယ့် ကြာကြာ ခံသည်။ မိုးရွာလျှင် အစိမ်း Intermediate (ရေနည်းနည်း) နှင့် အပြာ Wet (ရေများ) သုံးသည်။ ခြောက်သော ပြိုင်ပွဲတွင် compound အနည်းဆုံး နှစ်မျိုး သုံးရမည်။",
    en: "Red Soft = fastest but wears quickly. Yellow Medium = balanced. White Hard = slowest but lasts longest. In rain: green Intermediate (light water) and blue Wet (heavy water). In a dry race each driver must use at least two compounds.",
  },
  {
    myTitle: "Points စနစ်", enTitle: "Points",
    my: "ထိပ်ဆုံး ၁၀ ဦး points ရသည်: 25-18-15-12-10-8-6-4-2-1။ Sprint ပြိုင်ပွဲတွင် ထိပ်ဆုံး ၈ ဦး 8-7-6-5-4-3-2-1 ရသည်။ Season အဆုံးတွင် points အများဆုံးသူ ချန်ပီယံ ဖြစ်သည်။",
    en: "The top 10 score: 25-18-15-12-10-8-6-4-2-1. Sprint races pay the top 8: 8-7-6-5-4-3-2-1. Most points at the end of the season wins the championship.",
  },
  {
    myTitle: "Qualifying", enTitle: "Qualifying",
    my: "ပြိုင်ပွဲမတိုင်မီ အမြန်ဆုံး lap ဖြင့် grid အစဉ် သတ်မှတ်သည်။ Q1 နှင့် Q2 တွင် အနှေးဆုံး driver များ ထွက်ရပြီး (ကား ၂၂ စီး grid တွင် တစ်ဆင့်လျှင် ၆ ဦး) Q3 တွင် ကျန် ၁၀ ဦး pole position (P1) အတွက် ပြိုင်သည်။ ရှေ့က စရလျှင် အားသာချက် ကြီးသည်။",
    en: "Before the race, fastest laps set the grid. Q1 and Q2 eliminate the slowest drivers (six per session on the current 22-car grid), and the last 10 fight for pole position (P1) in Q3. Starting at the front is a big advantage.",
  },
  {
    myTitle: "Pit stop", enTitle: "Pit stop",
    my: "Tyre လဲရန် pit lane ထဲ ဝင်ရသည်။ အဖွဲ့က ၂ စက္ကန့်ခန့်တွင် tyre ၄ လုံး လဲပေးနိုင်သော်လည်း pit lane အရှိန်ကန့်သတ်မှုကြောင့် စုစုပေါင်း ၂၀ စက္ကန့်ခန့် ဆုံးရှုံးသည်။ မည်သည့် lap တွင် ဝင်မည်က strategy ၏ အဓိက အစိတ်အပိုင်း ဖြစ်သည်။",
    en: "Cars enter the pit lane to change tyres. The crew can swap all four in about 2 seconds, but the pit-lane speed limit makes the whole stop cost roughly 20 seconds. Choosing when to stop is the heart of strategy.",
  },
  {
    myTitle: "Safety car", enTitle: "Safety car",
    my: "မတော်တဆမှုကြောင့် track မရှင်းနိုင်လျှင် safety car ထွက်လာပြီး အားလုံး ၎င်းနောက် တန်းစီ အရှိန်လျှော့ မောင်းရသည်။ ကားများကြား ကွာဟချက် ပျောက်သွားသဖြင့် pit ဝင်ရန် အခွင့်အရေး ဖြစ်လာတတ်သည်။ Virtual safety car (VSC) တွင်မူ ကားတိုင်း သတ်မှတ် အရှိန်ထက် မကျော်ဘဲ မောင်းရသည်။",
    en: "After an accident, the safety car leads the field at reduced speed while the track is cleared. Gaps disappear, so it is often a cheap moment to pit. Under a Virtual Safety Car (VSC) every car must simply stay above a set lap-time delta.",
  },
  {
    myTitle: "ဒဏ်ခတ်မှုများ", enTitle: "Penalties",
    my: "အများဆုံး ဒဏ်မှာ ၅ သို့မဟုတ် ၁၀ စက္ကန့် time penalty — pit stop တွင် စောင့်ရသည် သို့မဟုတ် finish time တွင် ပေါင်းထည့်သည်။ Track limits ကျော်လျှင် lap time ဖျက်ခံရပြီး ထပ်ခါထပ်ခါ ကျော်လျှင် ဒဏ်ရသည်။ အန္တရာယ်ရှိသော မောင်းနှင်မှုအတွက် drive-through penalty ရနိုင်သည်။",
    en: "The common penalty is 5 or 10 seconds, served at a pit stop or added to the finish time. Exceeding track limits deletes the lap, and repeated offences bring a penalty. Dangerous driving can earn a drive-through penalty.",
  },
];
