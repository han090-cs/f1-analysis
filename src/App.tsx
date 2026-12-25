import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { LineChart, type ChartSeries } from "./charts";
import { TrackMap } from "./TrackMap";
import { ChampionshipWhatIf, GuidePanel, HighlightsLink } from "./quality";
import { downloadCsv } from "./csv";
// Heavy tabs are lazy chunks: ML payload (Prediction/Simulator), Three.js
// (Drive/Game), telemetry, analysis, profiles and weekend load on demand,
// keeping first load to the track map + race shell.
const AnalysisTab = lazy(() => import("./AnalysisTab").then((m) => ({ default: m.AnalysisTab })));
const PredictionTab = lazy(() => import("./PredictionTab").then((m) => ({ default: m.PredictionTab })));
const DriveMode = lazy(() => import("./DriveMode").then((m) => ({ default: m.DriveMode })));
const WindTunnelTab = lazy(() => import("./WindTunnelTab").then((m) => ({ default: m.WindTunnelTab })));
const TelemetryTab = lazy(() => import("./TelemetryTab").then((m) => ({ default: m.TelemetryTab })));
const WeekendTab = lazy(() => import("./WeekendTab").then((m) => ({ default: m.WeekendTab })));
const ProfilesTab = lazy(() => import("./ProfilesTab").then((m) => ({ default: m.ProfilesTab })));
const GameTab = lazy(() => import("./GameTab").then((m) => ({ default: m.GameTab })));
const SimTab = lazy(() => import("./SimTab").then((m) => ({ default: m.SimTab })));
const ExploreTab = lazy(() => import("./ExploreTab").then((m) => ({ default: m.ExploreTab })));
const MoreTab = lazy(() => import("./MoreTab").then((m) => ({ default: m.MoreTab })));
import { MOMENTS } from "./moments";
import {
  STR,
  buildSeries,
  loadErrorText,
  fmtLap,
  regress,
  teamColor,
  type DriverSeries,
  type Lang,
  type RaceData,
  type SeasonData,
  type Strings,
} from "./lib";

type Tab = "race" | "track" | "telemetry" | "analysis" | "prediction" | "drive" | "wind" | "game" | "simulator" | "compare" | "season" | "weekend" | "profiles" | "moments" | "explore" | "more";
// Season list follows the calendar year: a new season appears
// automatically when Jolpica publishes it, no app update needed.
const CURRENT_YEAR = Math.max(2026, new Date().getFullYear());
const SEASONS = Array.from({ length: CURRENT_YEAR - 1950 + 1 }, (_, i) => CURRENT_YEAR - i);

export function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return window.localStorage.getItem("f1-lang") === "my" ? "my" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (next: Lang) => {
    setLangState(next);
    try { window.localStorage.setItem("f1-lang", next); } catch { /* ignore */ }
  };
  const t: Strings = STR[lang];
  useEffect(() => {
    document.documentElement.lang = lang === "my" ? "my" : "en";
  }, [lang]);
  const [tab, setTab] = useState<Tab>("track");
  const [searchQ, setSearchQ] = useState("");
  const [profileDriver, setProfileDriver] = useState<string | null>(null);
  const [profileTeam, setProfileTeam] = useState<string | null>(null);
  const [exploreCircuit, setExploreCircuit] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem("f1-guide-seen") !== "1";
    } catch {
      return true;
    }
  });
  const closeGuide = () => {
    setGuideOpen(false);
    try { window.localStorage.setItem("f1-guide-seen", "1"); } catch { /* ignore */ }
  };
  const [seasonSel, setSeasonSel] = useState<number | null>(null);
  const [roundSel, setRoundSel] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [favouriteId, setFavouriteId] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem("f1-favourite-driver");
    } catch {
      return null;
    }
  });
  const setFavourite = (id: string | null) => {
    setFavouriteId(id);
    try {
      if (id) window.localStorage.setItem("f1-favourite-driver", id);
      else window.localStorage.removeItem("f1-favourite-driver");
    } catch {
      /* storage unavailable */
    }
  };
  const queryClient = useQueryClient();
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);
  const [isOffline, setIsOffline] = useState(() => typeof navigator !== "undefined" && !navigator.onLine);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    // Service worker only where a same-scope sw.js can exist (static
    // Vercel/GitHub Pages export). Inside the Space iframe it is skipped.
    try {
      if (
        "serviceWorker" in navigator &&
        window.location.protocol === "https:" &&
        !window.location.pathname.includes("/spaces/")
      ) {
        void navigator.serviceWorker.register("./sw.js").then((reg) => {
          // Pick up a new release promptly instead of running a stale shell.
          void reg.update().catch(() => undefined);
        }).catch(() => undefined);
        // If a new worker takes over a page that was controlled by an old
        // one, reload once so index + hashed chunks match the deployment.
        if (navigator.serviceWorker.controller) {
          let reloaded = false;
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            if (reloaded) return;
            reloaded = true;
            try {
              if (window.sessionStorage.getItem("f1-sw-reloaded") === "1") return;
              window.sessionStorage.setItem("f1-sw-reloaded", "1");
            } catch { /* ignore */ }
            window.location.reload();
          });
        }
      }
    } catch { /* ignore */ }
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const latest = useQuery({ queryKey: ["latest"], queryFn: ({ signal }) => api.latestRace({ signal }), retry: false });
  const season = seasonSel ?? latest.data?.season ?? CURRENT_YEAR;

  const seasonQ = useQuery<SeasonData>({
    queryKey: ["season", season],
    queryFn: ({ signal }) => api.getSeason({ season, force: false, signal }),
    retry: false,
    // Fallback: if the "latest race" lookup fails (Jolpica rate-limit /
    // network), still load the current season instead of leaving the
    // track map blank forever.
    enabled: latest.isSuccess || latest.isError || seasonSel !== null,
    placeholderData: () => {
      try {
        const raw = window.localStorage.getItem("f1-offline-season");
        const parsed = raw ? (JSON.parse(raw) as SeasonData) : undefined;
        return parsed?.season === season ? parsed : undefined;
      } catch {
        return undefined;
      }
    },
  });
  const seasonData = seasonQ.data;
  const defaultRound =
    seasonSel === null && latest.data
      ? latest.data.round
      : seasonData
        ? Math.max(1, seasonData.completedRounds || seasonData.races.length)
        : 1;
  const round = roundSel ?? defaultRound;

  const raceQ = useQuery<RaceData>({
    queryKey: ["race", season, round],
    queryFn: ({ signal }) => api.getRace({ season, round, force: false, signal }),
    retry: false,
    enabled: Boolean(seasonData),
    placeholderData: () => {
      try {
        const raw = window.localStorage.getItem("f1-offline-race");
        const parsed = raw ? (JSON.parse(raw) as RaceData) : undefined;
        return parsed?.race.season === season && parsed.race.round === round ? parsed : undefined;
      } catch {
        return undefined;
      }
    },
  });
  const race = raceQ.data;

  const refresh = useMutation({
    mutationFn: async () => {
      const settled = await Promise.allSettled([
        api.getSeason({ season, force: true }),
        api.getRace({ season, round, force: true }),
        api.getSeasonAnalysis({ season, force: true }),
      ]);
      const failed = settled.find(
        (r): r is PromiseRejectedResult => r.status === "rejected",
      );
      if (failed) throw failed.reason;
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["season", season] });
      void queryClient.invalidateQueries({ queryKey: ["race", season, round] });
      void queryClient.invalidateQueries({ queryKey: ["season-analysis", season] });
    },
  });

  useEffect(() => {
    try {
      if (seasonData) window.localStorage.setItem("f1-offline-season", JSON.stringify(seasonData));
      if (race) window.localStorage.setItem("f1-offline-race", JSON.stringify(race));
    } catch { /* storage full/unavailable */ }
  }, [seasonData, race]);
  const series = useMemo(() => (race ? buildSeries(race) : new Map<string, DriverSeries>()), [race]);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => {
    if (race) {
      const top = race.results.slice(0, 5).map((r) => r.driver.driverId);
      if (
        favouriteId &&
        race.results.some((r) => r.driver.driverId === favouriteId) &&
        !top.includes(favouriteId)
      ) {
        top.push(favouriteId);
      }
      setSelected(top);
    }
  }, [race?.race.season, race?.race.round]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleDriver = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 8 ? prev : [...prev, id],
    );

  const winner = race?.results[0];
  const fastest = race?.results.find((r) => r.fastestLapRank === 1);
  const totalLaps = race ? Math.max(0, ...race.results.map((r) => r.laps)) : 0;

  const tabs: { id: Tab; label: string }[] = [
    { id: "track", label: t.tabTrack },
    { id: "race", label: t.tabRace },
    { id: "telemetry", label: t.tabTelemetry },
    { id: "analysis", label: t.tabAnalysis },
    { id: "prediction", label: t.tabPrediction },
    { id: "drive", label: t.tabDrive },
    { id: "wind", label: lang === "my" ? "လေစမ်းခန်း" : "Wind Tunnel" },
    { id: "game", label: lang === "my" ? "ဂိမ်း" : "Game" },
    { id: "simulator", label: lang === "my" ? "စမ်းသပ်ခန်း" : "Simulator" },
    { id: "compare", label: t.tabCompare },
    { id: "season", label: t.tabSeason },
    { id: "weekend", label: t.tabWeekend },
    { id: "profiles", label: t.tabProfiles },
    { id: "moments", label: t.tabMoments },
    { id: "explore", label: lang === "my" ? "လေ့လာရန်" : "Explore" },
    { id: "more", label: lang === "my" ? "ဆက်တင်" : "Settings" },
  ];

  // Global keyboard shortcuts (listed in Settings & more).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA");
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "?") { setTab("more"); window.scrollTo({ top: 0 }); return; }
      if (e.key === "[" || e.key === "]") {
        const ids = tabs.map((x) => x.id);
        const idx = ids.indexOf(tab);
        const next = ids[(idx + (e.key === "]" ? 1 : -1) + ids.length) % ids.length] as Tab;
        setTab(next);
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  // Drive/Game/Simulator (and Settings) need no race API data, so they
  // must be reachable before/without it — first load, offline, API down
  // (audit defect 2). The tab bar and their content live OUTSIDE the
  // {race && ...} block, in one fixed position so Drive/Game do not
  // remount when race data arrives mid-session.
  const isOfflineTab = tab === "drive" || tab === "wind" || tab === "game" || tab === "simulator" || tab === "more";
  // Loading vs error are mutually exclusive. isLoading (pending AND
  // fetching), not isPending: a query disabled while its predecessor
  // failed (raceQ waits on seasonData) stays isPending forever, which
  // used to render "Loading data…" above the error/Retry block. An
  // error is also held back while a fallback query is still fetching
  // (latest fails -> season loads anyway), so exactly one shows.
  const isLoadingAny = latest.isLoading || seasonQ.isLoading || raceQ.isLoading;
  const isErrorAny = latest.isError || seasonQ.isError || raceQ.isError;
  // Skeleton watchdog: the api layer deadlines every load at ~15 s,
  // but if anything still hangs past that, swap the skeleton for an
  // error + Retry instead of spinning forever.
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  useEffect(() => {
    if (!isLoadingAny) {
      setLoadTimedOut(false);
      return;
    }
    const id = window.setTimeout(() => setLoadTimedOut(true), 15_000);
    return () => window.clearTimeout(id);
  }, [isLoadingAny, season, round]);
  const loadError = seasonQ.error ?? raceQ.error ?? latest.error;
  const showLoadError = !isOfflineTab && (loadTimedOut || (isErrorAny && !isLoadingAny));
  const retryAll = async () => {
    setLoadTimedOut(false);
    await queryClient.cancelQueries({ queryKey: ["latest"] });
    await queryClient.cancelQueries({ queryKey: ["season", season] });
    await queryClient.cancelQueries({ queryKey: ["race", season, round] });
    void latest.refetch();
    void seasonQ.refetch();
    void raceQ.refetch();
  };
  const fallbackSeason: SeasonData = {
    season, races: [], driverStandings: [], constructorStandings: [],
    pointsProgression: [], completedRounds: 0,
    fetchedAt: new Date(0).toISOString(),
    status: { state: "idle", lastSuccessAt: null },
  };
  const tabBarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    // Keep the selected tab visible inside the swipeable row without
    // scrolling the page itself (scrollIntoView would jump on load).
    const bar = tabBarRef.current;
    const btn = bar?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!bar || !btn) return;
    const left = btn.offsetLeft - bar.clientWidth / 2 + btn.clientWidth / 2;
    bar.scrollTo({ left: Math.max(0, left) });
  }, [tab]);
  const pickTab = (id: Tab) => {
    setTab(id);
    // Sticky phone tab bar: if the user switched from deep in a long
    // tab, bring the new tab's start up under the bar instead of
    // leaving them mid-page. At the top of the page, don't jump.
    const bar = tabBarRef.current;
    if (bar && bar.getBoundingClientRect().top <= 0 && window.scrollY > bar.offsetTop) {
      window.scrollTo({ top: bar.offsetTop });
    }
  };
  const tabBar = (
    <nav ref={tabBarRef} className="tabbar mt-3" role="tablist" aria-label="Sections">
      {tabs.map((tb) => (
        <button
          key={tb.id}
          type="button"
          role="tab"
          aria-selected={tab === tb.id}
          aria-current={tab === tb.id ? "page" : undefined}
          className="text-tab"
          onClick={() => pickTab(tb.id)}
        >
          {tb.label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        {/* Masthead */}
        <div className="checker" aria-hidden="true" />
        <header className="pt-4">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
            <div>
              <div className="eyebrow">{t.eyebrow}</div>
              <h1 className="serif whitespace-nowrap text-[24px] font-bold leading-none tracking-wide min-[400px]:text-[27px] sm:text-3xl">{t.title}<span style={{ color: "var(--accent)" }}>.</span></h1>
            </div>
            <div className="ml-auto flex flex-wrap items-center justify-end gap-x-1 gap-y-0 sm:gap-2">
              <button
                type="button"
                className="text-link whitespace-nowrap"
                style={{ lineHeight: 1.9 }}
                aria-label={lang === "my" ? "Guide ဖွင့်ရန်" : "Open guide"}
                onClick={() => setGuideOpen(true)}
              >
                {lang === "my" ? "Guide" : "Guide"}
              </button>
              <button
                type="button"
                className="text-link whitespace-nowrap"
                style={{ lineHeight: 1.9 }}
                aria-label={lang === "my" ? "Switch to English" : "မြန်မာဘာသာ ပြောင်းရန်"}
                onClick={() => setLang(lang === "my" ? "en" : "my")}
              >
                {lang === "my" ? "ENGLISH" : "မြန်မာ"}
              </button>
              <button
                type="button"
                className="text-link"
                disabled={refresh.isPending}
                onClick={() => refresh.mutate()}
              >
                {refresh.isPending ? t.refreshing : t.refresh}
              </button>
              {installPrompt && (
                <button
                  type="button"
                  className="text-link font-bold"
                  aria-label={lang === "my" ? "App install လုပ်ရန်" : "Install app"}
                  onClick={() => void installPrompt.prompt()}
                >
                  {lang === "my" ? "Install" : "Install app"}
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
            <label className="flex flex-col">
              <span className="eyebrow">{t.season}</span>
              <select
                className="u-select tnum text-lg font-bold"
                aria-label={t.season}
                value={season}
                onChange={(e) => {
                  setSeasonSel(Number(e.target.value));
                  setRoundSel(null);
                }}
              >
                {SEASONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-w-0 flex-1 basis-44 flex-col">
              <span className="eyebrow">{t.race}</span>
              <select
                className="u-select text-lg font-bold"
                aria-label={t.race}
                value={round}
                onChange={(e) => setRoundSel(Number(e.target.value))}
              >
                {(seasonData?.races ?? []).map((r) => (
                  <option key={r.round} value={r.round}>
                    {r.round}. {r.raceName}
                    {r.completed ? "" : ` (${t.notYet})`}
                  </option>
                ))}
              </select>
            </label>
            <div className="relative flex min-w-0 flex-1 basis-52 flex-col">
              <span className="eyebrow">{lang === "my" ? "ရှာဖွေရန် (driver/team/circuit)" : "Search driver / team / circuit"}</span>
              <input
                type="search"
                aria-label={lang === "my" ? "ရှာဖွေရန်" : "Search driver, team or circuit"}
                placeholder={lang === "my" ? "ဥပမာ Verstappen, McLaren, Spa…" : "e.g. Verstappen, McLaren, Spa…"}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                className="u-select w-full font-bold"
                style={{ minHeight: 44 }}
              />
              {searchQ.trim().length >= 2 && seasonData && (
                <div className="absolute left-0 top-full z-30 mt-1 w-72 max-w-[86vw] border" style={{ background: "var(--panel-2)", borderColor: "var(--border)" }} role="listbox" aria-label="Search results">
                  {(() => {
                    const q = searchQ.trim().toLowerCase();
                    const hits: { label: string; kind: string; go: () => void }[] = [];
                    for (const d of seasonData.driverStandings) {
                      if (`${d.driver.name} ${d.driver.code}`.toLowerCase().includes(q)) {
                        hits.push({ label: `${d.driver.code} — ${d.driver.name}`, kind: lang === "my" ? "Driver profile" : "Driver profile", go: () => { setProfileDriver(d.driver.driverId); setTab("profiles"); } });
                      }
                    }
                    for (const c of seasonData.constructorStandings) {
                      if (c.constructorName.toLowerCase().includes(q)) {
                        hits.push({ label: c.constructorName, kind: lang === "my" ? "Team profile" : "Team profile", go: () => { setProfileTeam(c.constructorId); setTab("profiles"); } });
                      }
                    }
                    for (const r of seasonData.races) {
                      if (`${r.circuitName} ${r.raceName} ${r.locality} ${r.country}`.toLowerCase().includes(q)) {
                        hits.push({ label: `${r.circuitName} — ${r.raceName}`, kind: lang === "my" ? "Circuit လမ်းညွှန်" : "Circuit guide", go: () => { setExploreCircuit(r.circuitId); setTab("explore"); } });
                      }
                    }
                    if (hits.length === 0) {
                      return <p className="px-3 py-2 text-sm text-[var(--dim)]">{lang === "my" ? "မတွေ့ပါ — ဒီ season ထဲက driver/team/circuit သာ ရှာနိုင်သည်။" : "No match — search covers this season's drivers, teams and circuits."}</p>;
                    }
                    return hits.slice(0, 9).map((h, i) => (
                      <button
                        key={i} type="button" role="option" aria-selected="false"
                        className="block w-full px-3 py-2 text-left hover:underline"
                        style={{ minHeight: 40 }}
                        onClick={() => { h.go(); setSearchQ(""); window.scrollTo({ top: 0 }); }}
                      >
                        <span className="font-bold">{h.label}</span>{" "}
                        <span className="text-xs text-[var(--dim)]">{h.kind}</span>
                      </button>
                    ));
                  })()}
                </div>
              )}
            </div>
          </div>
          {(race?.fetchedAt ?? seasonData?.fetchedAt) && (
            <p className="mt-1 text-sm text-[var(--dim)]">
              {refresh.isPending
                ? (lang === "my" ? "ဒေတာ အသစ်ယူနေသည်…" : "Refreshing…")
                : `${lang === "my" ? "နောက်ဆုံးယူချိန်" : "Last updated"} ${new Date((race?.fetchedAt ?? seasonData?.fetchedAt) as string).toLocaleString(lang === "my" ? "my" : "en")}${Date.now() - new Date((race?.fetchedAt ?? seasonData?.fetchedAt) as string).getTime() > 24 * 3600 * 1000 ? (lang === "my" ? " · stale (အဟောင်း) — Refresh နှိပ်ပါ" : " · stale — press Refresh") : ""}`}
            </p>
          )}
        </header>

        {guideOpen && <GuidePanel lang={lang} onClose={closeGuide} />}

        {isOffline && (
          <p className="mt-3 border px-3 py-2 font-bold" style={{ borderColor: "var(--border)", background: "var(--panel)" }} role="status">
            {lang === "my"
              ? (race || seasonData
                  ? "Offline ဖြစ်နေသည် — နောက်ဆုံး သိမ်းထားသော data ကို ပြထားသည်။ Drive/Game/Simulator က offline ရသည်။"
                  : "Offline ဖြစ်နေသည် — race data ကို တစ်ခါ online ယူရမည်။ Drive/Game/Simulator က offline ရသည်။")
              : (race || seasonData
                  ? "You are offline — showing the last saved data. Drive, Game and Simulator work offline."
                  : "You are offline — race data needs one online load first. Drive, Game and Simulator work offline.")}
          </p>
        )}
        {race && (
          <>
            {/* Race headline + key figures */}
            <section className="rule-strong mt-5 px-3 pt-4 pb-2" style={{ background: "var(--panel)" }}>
              <h2 className="serif text-2xl font-bold leading-snug">
                {race.race.season} {race.race.raceName}
              </h2>
              <p className="mt-1 text-[var(--dim)]">
                {race.race.circuitName} · {race.race.locality}, {race.race.country} ·{" "}
                <span className="tnum">{race.race.date}</span>
              </p>
              <p className="mt-1">
                <HighlightsLink season={race.race.season} raceName={race.race.raceName} lang={lang} />
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-5 sm:gap-x-6 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
                <KeyFigure
                  label={t.winner}
                  value={winner ? winner.driver.name : "—"}
                  sub={winner ? winner.driver.constructorName : undefined}
                  color={winner ? teamColor(winner.driver.constructorId) : undefined}
                />
                <KeyFigure
                  label={t.fastestLap}
                  value={fastest?.fastestLapTime ?? "—"}
                  sub={
                    fastest
                      ? `${fastest.driver.code} · ${t.lap} ${fastest.fastestLapLap ?? "—"}`
                      : undefined
                  }
                  color={fastest ? teamColor(fastest.driver.constructorId) : undefined}
                />
                <KeyFigure label={t.laps} value={String(totalLaps)} />
                <KeyFigure label={t.pitStops} value={String(race.pitStops.length)} />
                <KeyFigure label={t.drivers} value={String(race.results.length)} />
              </dl>
            </section>

          </>
        )}

        {tabBar}
        {isLoadingAny && !loadTimedOut && !race && !isOfflineTab && (
          <div className="py-10" role="status" aria-label={t.loading}>
            <p className="text-center text-[var(--dim)]">{t.loading}</p>
            <div className="mx-auto mt-6 max-w-2xl space-y-3" aria-hidden="true">
              {[92, 78, 86, 64, 74].map((w, i) => (
                <div key={i} className="skeleton-bar" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        )}
        {showLoadError && !race && (
          <div className="py-16 text-center" role="alert">
            <p className="text-[var(--dim)]">
              {loadTimedOut && !loadError ? t.loadTimeout : loadErrorText(t, loadError)}
            </p>
            <button type="button" className="text-link font-bold" onClick={() => void retryAll()}>
              {t.retry}
            </button>
          </div>
        )}
        {showLoadError && race && (
          <div className="data-error mt-3" role="alert">
            <span>
              {loadTimedOut && !loadError ? t.loadTimeout : loadErrorText(t, loadError)}{" "}
              {lang === "my" ? "အဟောင်း data ကို ပြထားသည်။" : "Showing the last loaded data."}
            </span>
            <button type="button" className="text-link font-bold" onClick={() => void retryAll()}>
              {t.retry}
            </button>
          </div>
        )}
        {refresh.isError && !showLoadError && (
          <div className="data-error mt-3" role="alert">
            <span>{loadErrorText(t, refresh.error)}</span>
            <button type="button" className="text-link font-bold" onClick={() => refresh.mutate()}>
              {t.retry}
            </button>
          </div>
        )}

        <div className="pt-6">
          <Suspense fallback={(
            <div className="py-10" role="status" aria-label={t.loading}>
              <p className="text-center text-[var(--dim)]">{t.loading}</p>
              <div className="mx-auto mt-6 max-w-2xl space-y-3" aria-hidden="true">
                {[92, 78, 86].map((w, i) => (
                  <div key={i} className="skeleton-bar" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
          )}>
          {tab === "drive" && <DriveMode race={race ?? null} lang={lang} />}
          {tab === "wind" && <WindTunnelTab lang={lang} />}
          {tab === "game" && <GameTab race={race ?? null} lang={lang} />}
          {tab === "simulator" && <SimTab season={seasonData ?? fallbackSeason} lang={lang} />}
          {tab === "more" && <MoreTab lang={lang} setLang={setLang} />}
          {race && (
            <>
              {tab === "race" && (
                <RaceTab
                  race={race}
                  series={series}
                  selected={selected}
                  onToggleDriver={toggleDriver}
                  favouriteId={favouriteId}
                  onFavourite={setFavourite}
                  t={t}
                  lang={lang}
                />
              )}
              {tab === "track" && (
                <TrackMap race={race} series={series} t={t} soundOn={soundOn} onSoundChange={setSoundOn} favouriteId={favouriteId} lang={lang} />
              )}
              {tab === "analysis" && <AnalysisTab race={race} series={series} lang={lang} />}
              {tab === "prediction" && <PredictionTab lang={lang} race={race} series={series} />}
              {tab === "telemetry" && <TelemetryTab race={race} lang={lang} />}
              {tab === "weekend" && seasonData && <WeekendTab season={seasonData} lang={lang} />}
              {tab === "profiles" && seasonData && <ProfilesTab key={`${profileDriver ?? ""}-${profileTeam ?? ""}`} season={seasonData} lang={lang} initialDriverId={profileDriver} initialConstructorId={profileTeam} />}
              {tab === "explore" && seasonData && <ExploreTab season={seasonData} race={race} lang={lang} initialCircuitId={exploreCircuit} />}
              {tab === "compare" && <CompareTab race={race} series={series} t={t} />}
              {tab === "moments" && (
                <MomentsTab
                  lang={lang}
                  t={t}
                  onOpen={(seasonYear, roundNum, dest) => {
                    setSeasonSel(seasonYear);
                    setRoundSel(roundNum);
                    setTab(dest);
                    window.scrollTo({ top: 0 });
                  }}
                />
              )}
              {tab === "season" && seasonData && (
                <SeasonTab
                  season={seasonData}
                  t={t}
                  lang={lang}
                  onPickRace={(r) => {
                    setRoundSel(r);
                    setTab("race");
                  }}
                />
              )}
            </>
          )}
          </Suspense>
        </div>

        <footer className="rule mt-14 pt-3 text-sm text-[var(--dim)]">
          {lang === "my"
            ? "ဒေတာ: Jolpica/Ergast (CC BY-NC-SA 4.0) · OpenF1 (unofficial, F1 နှင့် မသက်ဆိုင်) · Open-Meteo (CC BY 4.0) · RainViewer radar · Circuit outline: bacinger/f1-circuits (MIT) · 3D car: procedural build · trackside models: Kenney (CC0) · News headlines: BBC Sport / Autosport RSS (link-out) · Highlights: official F1 YouTube link-out သာ · ဒါက unofficial fan project ဖြစ်ပြီး Formula 1၊ FIA သို့မဟုတ် အသင်းများနှင့် မသက်ဆိုင်ပါ။"
            : "Data: Jolpica/Ergast (CC BY-NC-SA 4.0) · OpenF1 (unofficial, not affiliated with F1) · Open-Meteo (CC BY 4.0) · RainViewer radar · Circuit outlines: bacinger/f1-circuits (MIT) · 3D car: procedural build · trackside models: Kenney (CC0) · News headlines: BBC Sport / Autosport RSS (link-out) · Highlights: official F1 YouTube link-out only · Unofficial fan project — not affiliated with Formula 1, the FIA or any team."}
          {race?.fetchedAt && (
            <>
              {" · "}
              {t.asOf}{" "}
              <span className="tnum">{new Date(race.fetchedAt).toLocaleString(lang === "my" ? "my-MM" : "en-GB")}</span>
            </>
          )}
        </footer>
      </main>
    </div>
  );
}

function KeyFigure({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="rule min-w-0 py-2">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-1 flex items-center gap-2 text-base font-bold leading-snug sm:text-lg">
        {color && <span className="team-bar" style={{ background: color }} />}
        <span className="tnum min-w-0 break-words">{value}</span>
      </dd>
      {sub && <dd className="text-sm text-[var(--dim)]">{sub}</dd>}
    </div>
  );
}

function SectionTitle({ children, note }: { children: string; note?: string }) {
  return (
    <div className="mb-3">
      <h3 className="serif text-xl font-bold">{children}</h3>
      {note && <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">{note}</p>}
    </div>
  );
}

// ---------------- Race tab ----------------

function RaceTab({
  race,
  series,
  selected,
  onToggleDriver,
  favouriteId,
  onFavourite,
  t,
  lang,
}: {
  race: RaceData;
  series: Map<string, DriverSeries>;
  selected: string[];
  onToggleDriver: (id: string) => void;
  favouriteId: string | null;
  onFavourite: (id: string | null) => void;
  t: Strings;
  lang: Lang;
}) {
  const [clean, setClean] = useState(true);
  const hasLaps = race.laps.length > 0;
  const maxLap = Math.max(0, ...race.laps.map((l) => l.lap));

  const chartSeries = (pick: (s: DriverSeries, lap: number) => number | null): ChartSeries[] =>
    selected
      .map((id) => series.get(id))
      .filter((s): s is DriverSeries => Boolean(s))
      .map((s) => ({
        id: s.ref.driverId,
        code: s.ref.code,
        color: teamColor(s.ref.constructorId),
        points: Array.from({ length: maxLap }, (_, i) => ({
          x: i + 1,
          y: pick(s, i + 1),
        })),
      }));

  const leaderCum = useMemo(() => {
    const arr: (number | null)[] = [];
    for (let lap = 1; lap <= maxLap; lap++) {
      let best: number | null = null;
      for (const s of series.values()) {
        const c = s.cumulative[lap - 1];
        if (c !== undefined && (best === null || c < best)) best = c;
      }
      arr.push(best);
    }
    return arr;
  }, [series, maxLap]);

  const { lapSeries, gapSeries, posSeries } = useMemo(() => {
    const cleanSets = new Map(
      selected.map((id) => [id, new Set(series.get(id)?.cleanLaps.map((c) => c.lap) ?? [])]),
    );
    return {
      lapSeries: chartSeries((s, lap) => {
        const v = s.lapTimes.get(lap);
        if (v === undefined) return null;
        return !clean || cleanSets.get(s.ref.driverId)?.has(lap) ? v : null;
      }),
      gapSeries: chartSeries((s, lap) => {
        const c = s.cumulative[lap - 1];
        const lead = leaderCum[lap - 1];
        return c === undefined || lead === null || lead === undefined ? null : c - lead;
      }),
      posSeries: chartSeries((s, lap) => s.positions.get(lap) ?? null),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, selected, clean, leaderCum, maxLap]);

  return (
    <div className="space-y-12">
      <section>
        <div className="mb-3 flex flex-wrap items-end gap-x-6 gap-y-2">
          <label className="flex flex-col">
            <span className="eyebrow">{t.favourite}</span>
            <select
              className="u-select font-bold"
              aria-label={t.favourite}
              value={favouriteId ?? ""}
              onChange={(e) => onFavourite(e.target.value || null)}
            >
              <option value="">{t.favouriteNone}</option>
              {race.results.map((r) => (
                <option key={r.driver.driverId} value={r.driver.driverId}>
                  {r.driver.code} — {r.driver.name}
                </option>
              ))}
            </select>
          </label>
          <p className="max-w-md text-sm text-[var(--dim)]">{t.favouriteNote}</p>
        </div>
        <div className="eyebrow mb-2">{t.selectDrivers}</div>
        <div className="chip-row-phone flex flex-wrap gap-2">
          {race.results.map((r) => (
            <button
              key={r.driver.driverId}
              type="button"
              className="driver-toggle"
              aria-pressed={selected.includes(r.driver.driverId)}
              aria-label={`${r.driver.code} ${r.driver.name}`}
              onClick={() => onToggleDriver(r.driver.driverId)}
            >
              <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
              {r.driver.code}
              {favouriteId === r.driver.driverId && (
                <span className="text-xs font-bold" style={{ color: "var(--clay)" }}>
                  {t.favMark}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {!hasLaps && <p className="text-[var(--dim)]">{t.noLapData}</p>}

      {hasLaps && (
        <>
          <section>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <SectionTitle note={t.lapTimesNote}>{t.lapTimes}</SectionTitle>
              <div className="flex gap-1" role="group" aria-label="Clean / Raw">
                <button type="button" className="text-link" aria-pressed={clean} onClick={() => setClean(true)}>
                  {t.clean}
                </button>
                <button type="button" className="text-link" aria-pressed={!clean} onClick={() => setClean(false)}>
                  {t.raw}
                </button>
              </div>
            </div>
            <LineChart series={lapSeries} yFormat={fmtLap} xLabel={t.lap} ariaLabel={t.lapTimes} exportName={`f1-lap-times-${race.race.season}-${race.race.round}`} exportLabel={t.exportPng} />
          </section>

          <section>
            <SectionTitle note={t.gapNote}>{t.gapChart}</SectionTitle>
            <LineChart
              series={gapSeries}
              yFormat={(v) => `+${v.toFixed(0)}s`}
              xLabel={t.lap}
              yMin={0}
              ariaLabel={t.gapChart}
              exportName={`f1-gap-${race.race.season}-${race.race.round}`}
              exportLabel={t.exportPng}
            />
          </section>

          <section>
            <SectionTitle note={t.positionNote}>{t.positionChart}</SectionTitle>
            <LineChart
              series={posSeries}
              yFormat={(v) => `P${Math.round(v)}`}
              xLabel={t.lap}
              reversedY
              ariaLabel={t.positionChart}
              exportName={`f1-positions-${race.race.season}-${race.race.round}`}
              exportLabel={t.exportPng}
            />
          </section>
        </>
      )}

      <Stints race={race} series={series} t={t} />
      <PitAnalysis race={race} series={series} t={t} />
      <PitRanking race={race} t={t} />
      <Degradation race={race} series={series} selected={selected} t={t} />
      <FastestLaps race={race} t={t} />
      <GainLoss race={race} t={t} />
      {race.sprint.length > 0 && <SprintTable race={race} lang={lang} />}
      <ResultsTable race={race} t={t} />
      <section>
        <SectionTitle>{lang === "my" ? "CSV export" : "CSV export"}</SectionTitle>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <button
            type="button"
            className="text-link font-bold"
            onClick={() =>
              downloadCsv(
                `f1-results-${race.race.season}-${race.race.round}.csv`,
                ["season", "round", "race", "position", "driver_code", "driver", "constructor", "grid", "laps", "time_or_status", "points", "fastest_lap", "fastest_lap_lap"],
                race.results.map((r) => [
                  race.race.season, race.race.round, race.race.raceName, r.position, r.driver.code,
                  r.driver.name, r.driver.constructorName, r.grid, r.laps, r.timeText ?? r.status,
                  r.points, r.fastestLapTime ?? "", r.fastestLapLap ?? "",
                ]),
              )
            }
          >
            {lang === "my" ? "Results CSV download" : "Download results CSV"}
          </button>
          <button
            type="button"
            className="text-link font-bold"
            disabled={race.laps.length === 0}
            onClick={() =>
              downloadCsv(
                `f1-laps-${race.race.season}-${race.race.round}.csv`,
                ["season", "round", "race", "lap", "driver_id", "driver_code", "position", "lap_time_sec"],
                race.laps.flatMap((l) =>
                  l.timings.map((tm) => [
                    race.race.season, race.race.round, race.race.raceName, l.lap, tm.driverId,
                    series.get(tm.driverId)?.ref.code ?? tm.driverId, tm.position, tm.timeSec,
                  ]),
                ),
              )
            }
          >
            {lang === "my" ? "Lap times CSV download" : "Download lap times CSV"}
          </button>
          {race.sprint.length > 0 && (
            <button
              type="button"
              className="text-link font-bold"
              onClick={() =>
                downloadCsv(
                  `f1-sprint-${race.race.season}-${race.race.round}.csv`,
                  ["season", "round", "race", "position", "driver_code", "driver", "constructor", "grid", "laps", "time_or_status", "points"],
                  race.sprint.map((r) => [
                    race.race.season, race.race.round, race.race.raceName, r.position, r.driver.code,
                    r.driver.name, r.driver.constructorName, r.grid, r.laps, r.timeText ?? r.status, r.points,
                  ]),
                )
              }
            >
              {lang === "my" ? "Sprint CSV download" : "Download sprint CSV"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function SprintTable({ race, lang }: { race: RaceData; lang: Lang }) {
  return (
    <section>
      <SectionTitle
        note={
          lang === "my"
            ? "Sprint race ရလဒ် အစစ် (Jolpica) — points 8-7-6-5-4-3-2-1။ Sprint qualifying ကို Weekend tab တွင် ကြည့်ပါ။"
            : "Real sprint race result (Jolpica) — points 8-7-6-5-4-3-2-1. Sprint qualifying is in the Weekend tab."
        }
      >
        {lang === "my" ? "Sprint race ရလဒ်" : "Sprint race result"}
      </SectionTitle>
      <><p className="scroll-hint" aria-hidden="true">{STR[lang].scrollHint}</p><div className="table-scroll" tabIndex={0}>
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <tbody>
            {race.sprint.map((r) => (
              <tr key={r.driver.driverId} className="border-b" style={{ borderColor: "var(--border)" }}>
                <td className="tnum py-2 pr-3 text-[var(--dim)]">{r.positionText}</td>
                <td className="py-2 pr-3">
                  <span className="flex items-center gap-2">
                    <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
                    <span className="font-bold">{r.driver.code}</span>
                    <span className="hidden sm:inline">{r.driver.name}</span>
                  </span>
                </td>
                <td className="tnum py-2 pr-3">{r.grid === 0 ? "PL" : `P${r.grid}`}</td>
                <td className="tnum py-2 pr-3">{r.timeText ?? r.status}</td>
                <td className="tnum py-2 text-right font-bold">{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></>
    </section>
  );
}

function stintRanges(s: DriverSeries, totalLaps: number): [number, number][] {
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

function Stints({ race, series, t }: { race: RaceData; series: Map<string, DriverSeries>; t: Strings }) {
  const totalLaps = Math.max(0, ...race.results.map((r) => r.laps));
  if (totalLaps === 0) return null;
  return (
    <section>
      <SectionTitle note={t.stintsNote}>{t.stints}</SectionTitle>
      <div className="space-y-1">
        {race.results.map((r) => {
          const s = series.get(r.driver.driverId);
          if (!s) return null;
          const ranges = stintRanges(s, Math.max(r.laps, 1));
          const color = teamColor(r.driver.constructorId);
          return (
            <div key={r.driver.driverId} className="flex items-center gap-3">
              <span className="w-11 flex-none font-bold sm:w-12">{r.driver.code}</span>
              <div className="flex h-6 flex-1" style={{ width: `${(r.laps / totalLaps) * 100}%` }}>
                {ranges.map(([a, b], i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center overflow-hidden whitespace-nowrap border text-xs"
                    style={{
                      width: `${((b - a + 1) / Math.max(r.laps, 1)) * 100}%`,
                      background: color,
                      opacity: [0.9, 0.62, 0.42, 0.28, 0.2][i] ?? 0.2,
                      borderColor: "var(--bg)",
                      color: "#fff",
                    }}
                    title={`${t.lap} ${a}–${b} · ${t.unknown}`}
                  >
                    {b - a + 1 >= 4 ? `${a}–${b}` : ""}
                  </div>
                ))}
              </div>
              <span className="tnum w-12 flex-none text-right text-xs text-[var(--dim)] sm:w-14 sm:text-sm">
                {r.laps} {t.lap}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PitAnalysis({ race, series, t }: { race: RaceData; series: Map<string, DriverSeries>; t: Strings }) {
  if (race.pitStops.length === 0) {
    return (
      <section>
        <SectionTitle>{t.pitAnalysis}</SectionTitle>
        <p className="text-[var(--dim)]">{t.noPitData}</p>
      </section>
    );
  }
  const byDriver = new Map<string, typeof race.pitStops>();
  for (const p of race.pitStops) {
    const arr = byDriver.get(p.driverId) ?? [];
    arr.push(p);
    byDriver.set(p.driverId, arr);
  }
  return (
    <section>
      <SectionTitle note={t.pitNote}>{t.pitAnalysis}</SectionTitle>
      <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="eyebrow">
              <th className="rule py-2 pr-3 font-normal">{t.drivers}</th>
              <th className="rule py-2 pr-3 font-normal">{t.totalStops}</th>
              <th className="rule py-2 pr-3 font-normal">
                {t.lap} · {t.duration}
              </th>
              <th className="rule py-2 pr-3 text-right font-normal">{t.duration}</th>
              <th className="rule py-2 text-right font-normal">{t.timeLoss}</th>
            </tr>
          </thead>
          <tbody>
            {race.results
              .filter((r) => byDriver.has(r.driver.driverId))
              .map((r) => {
                const stops = byDriver.get(r.driver.driverId) ?? [];
                const s = series.get(r.driver.driverId);
                const totalDur = stops.reduce((a, p) => a + (p.durationSec ?? 0), 0);
                // Same estimate as AnalysisTab's pit time loss: the stop
                // falls between the in-lap (p.lap) and out-lap (p.lap+1),
                // so loss = (in + out) - 2 * median clean lap. The old
                // in-lap-only formula missed the out-lap half. If one
                // lap has no timing (e.g. stop on the final lap), fall
                // back to that single lap minus the median.
                const loss =
                  s && s.medianClean !== null
                    ? stops.reduce((a, p) => {
                        const medianClean = s.medianClean as number;
                        const inLap = s.lapTimes.get(p.lap);
                        const outLap = s.lapTimes.get(p.lap + 1);
                        if (inLap !== undefined && outLap !== undefined) {
                          return a + Math.max(0, inLap + outLap - 2 * medianClean);
                        }
                        const only = inLap ?? outLap;
                        return only === undefined ? a : a + Math.max(0, only - medianClean);
                      }, 0)
                    : null;
                return (
                  <tr key={r.driver.driverId} className="border-b" style={{ borderColor: "var(--border)" }}>
                    <td className="py-2 pr-3">
                      <span className="flex items-center gap-2 font-bold">
                        <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
                        {r.driver.code}
                      </span>
                    </td>
                    <td className="tnum py-2 pr-3">{stops.length}</td>
                    <td className="tnum py-2 pr-3 text-[var(--dim)]">
                      {stops
                        .map((p) => `L${p.lap} · ${p.durationSec?.toFixed(1) ?? "—"}s`)
                        .join("  |  ")}
                    </td>
                    <td className="tnum py-2 pr-3 text-right">{totalDur.toFixed(1)}s</td>
                    <td className="tnum py-2 text-right">{loss === null ? "—" : `~${loss.toFixed(1)}s`}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div></>
    </section>
  );
}

function Degradation({
  race,
  series,
  selected,
  t,
}: {
  race: RaceData;
  series: Map<string, DriverSeries>;
  selected: string[];
  t: Strings;
}) {
  const rows: { code: string; color: string; range: string; slope: number; r2: number; n: number }[] = [];
  for (const id of selected) {
    const s = series.get(id);
    const result = race.results.find((r) => r.driver.driverId === id);
    if (!s || !result) continue;
    for (const [a, b] of stintRanges(s, Math.max(result.laps, 1))) {
      const pts = s.cleanLaps.filter((c) => c.lap >= a && c.lap <= b);
      const reg = regress(
        pts.map((p) => p.lap),
        pts.map((p) => p.timeSec),
      );
      if (reg && pts.length >= 6) {
        rows.push({
          code: s.ref.code,
          color: teamColor(s.ref.constructorId),
          range: `${a}–${b}`,
          slope: reg.slope,
          r2: reg.r2,
          n: pts.length,
        });
      }
    }
  }
  if (rows.length === 0) return null;
  return (
    <section>
      <SectionTitle note={t.degradationNote}>{t.degradation}</SectionTitle>
      <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="eyebrow">
              <th className="rule py-2 pr-3 font-normal">{t.drivers}</th>
              <th className="rule py-2 pr-3 font-normal">{t.stintLaps}</th>
              <th className="rule py-2 pr-3 text-right font-normal">{t.slope}</th>
              <th className="rule py-2 text-right font-normal">{t.r2}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
                <td className="py-2 pr-3">
                  <span className="flex items-center gap-2 font-bold">
                    <span className="team-bar" style={{ background: r.color }} />
                    {r.code}
                  </span>
                </td>
                <td className="tnum py-2 pr-3">
                  {r.range} <span className="text-[var(--dim)]">(n={r.n})</span>
                </td>
                <td className="tnum py-2 pr-3 text-right">
                  {r.slope >= 0 ? "+" : ""}
                  {r.slope.toFixed(3)}
                </td>
                <td className="tnum py-2 text-right">{r.r2.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></>
    </section>
  );
}

/**
 * STATUS cell for the results table. A lapped finisher's raw timeText
 * is a seconds gap (e.g. "+25.512") that reads as same-lap; the real
 * classification is "+1 Lap", carried by status (and implied by the
 * laps deficit vs the winner). Retirements keep their status text —
 * only classified finishers get the lap-deficit form.
 */
function resultStatusText(
  r: RaceData["results"][number],
  winnerLaps: number,
): string {
  const lapped = /^\+(\d+) laps?$/i.exec(r.status.trim());
  if (lapped) {
    const n = Number(lapped[1]);
    return `+${n} Lap${n === 1 ? "" : "s"}`;
  }
  if (/^finished$/i.test(r.status.trim()) && r.laps < winnerLaps) {
    const n = winnerLaps - r.laps;
    return `+${n} Lap${n === 1 ? "" : "s"}`;
  }
  return r.timeText ?? r.status;
}

function ResultsTable({ race, t }: { race: RaceData; t: Strings }) {
  const winnerLaps = Math.max(0, ...race.results.map((r) => r.laps));
  return (
    <section>
      <SectionTitle>{t.results}</SectionTitle>
      <><p className="scroll-hint" aria-hidden="true">{t.scrollHint}</p><div className="table-scroll" tabIndex={0}>
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="eyebrow">
              <th className="rule py-2 pr-3 font-normal">#</th>
              <th className="rule py-2 pr-3 font-normal">{t.drivers}</th>
              <th className="rule py-2 pr-3 font-normal">{t.grid}</th>
              <th className="rule py-2 pr-3 font-normal">{t.laps}</th>
              <th className="rule py-2 pr-3 font-normal">{t.status}</th>
              <th className="rule py-2 pr-3 font-normal">{t.fastestLap}</th>
              <th className="rule py-2 text-right font-normal">{t.points}</th>
            </tr>
          </thead>
          <tbody>
            {race.results.map((r) => (
              <tr key={r.driver.driverId} className="border-b" style={{ borderColor: "var(--border)" }}>
                <td className="tnum py-2 pr-3 text-[var(--dim)]">{r.positionText}</td>
                <td className="py-2 pr-3">
                  <span className="flex items-center gap-2">
                    <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
                    <span className="font-bold">{r.driver.code}</span>
                    <span className="hidden sm:inline">{r.driver.name}</span>
                    <span className="hidden text-sm text-[var(--dim)] md:inline">{r.driver.constructorName}</span>
                  </span>
                </td>
                <td className="tnum py-2 pr-3">{r.grid === 0 ? "PL" : r.grid}</td>
                <td className="tnum py-2 pr-3">{r.laps}</td>
                <td className="tnum py-2 pr-3">{resultStatusText(r, winnerLaps)}</td>
                <td className="tnum py-2 pr-3">{r.fastestLapTime ?? "—"}</td>
                <td className="tnum py-2 text-right font-bold">{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></>
    </section>
  );
}

// ---------------- Compare tab ----------------

function CompareTab({ race, series, t }: { race: RaceData; series: Map<string, DriverSeries>; t: Strings }) {
  const teams = new Map<string, typeof race.results>();
  for (const r of race.results) {
    const arr = teams.get(r.driver.constructorId) ?? [];
    arr.push(r);
    teams.set(r.driver.constructorId, arr);
  }
  const qualiByDriver = new Map(race.qualifying.map((q) => [q.driver.driverId, q]));
  return (
    <div className="space-y-12">
      <HeadToHead race={race} series={series} t={t} />
    <section>
      <SectionTitle note={t.compareNote}>{t.compareTitle}</SectionTitle>
      {race.qualifying.length === 0 && <p className="mb-4 text-[var(--dim)]">{t.noQuali}</p>}
      <div className="space-y-0">
        {[...teams.entries()].map(([constructorId, drivers]) => {
          const [a, b] = drivers;
          if (!a) return null;
          const qa = qualiByDriver.get(a.driver.driverId);
          const qb = b ? qualiByDriver.get(b.driver.driverId) : undefined;
          const pa = series.get(a.driver.driverId)?.medianClean ?? null;
          const pb = b ? (series.get(b.driver.driverId)?.medianClean ?? null) : null;
          const cell = (r: (typeof drivers)[number] | undefined, q: typeof qa, pace: number | null) =>
            r ? (
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-bold">
                  <span className="team-bar" style={{ background: teamColor(constructorId) }} />
                  {r.driver.code}
                  <span className="truncate font-normal text-[var(--dim)]">{r.driver.name}</span>
                </div>
                <div className="tnum mt-1 text-sm">
                  {t.qualifying}: {q?.bestSec ? fmtLap(q.bestSec) : "—"}
                  {q ? ` (P${q.position})` : ""}
                </div>
                <div className="tnum text-sm">
                  {t.racePace}: {pace ? fmtLap(pace) : "—"}
                </div>
              </div>
            ) : (
              <div />
            );
          return (
            <div key={constructorId} className="rule py-4">
              <div className="eyebrow mb-2">{a.driver.constructorName}</div>
              <div className="grid grid-cols-2 gap-4">
                {cell(a, qa, pa)}
                {cell(b, qb, pb)}
              </div>
              {b && qa?.bestSec && qb?.bestSec && (
                <p className="tnum mt-2 text-sm text-[var(--dim)]">
                  {t.qualifying} {t.gap}:{" "}
                  <span className="font-bold text-[var(--text)]">
                    {(qa.bestSec < qb.bestSec ? a : b).driver.code} −
                    {Math.abs(qa.bestSec - qb.bestSec).toFixed(3)}s
                  </span>
                  {pa && pb && (
                    <>
                      {" · "}
                      {t.racePace} {t.gap}:{" "}
                      <span className="font-bold text-[var(--text)]">
                        {(pa < pb ? a : b).driver.code} −{Math.abs(pa - pb).toFixed(3)}s
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
    </div>
  );
}

// ---------------- Season tab ----------------

function SeasonTab({
  season,
  t,
  lang,
  onPickRace,
}: {
  season: SeasonData;
  t: Strings;
  lang: Lang;
  onPickRace: (round: number) => void;
}) {
  const pointsSeries: ChartSeries[] = season.pointsProgression.slice(0, 6).map((p) => ({
    id: p.driverId,
    code: p.code,
    color: teamColor(p.constructorId),
    points: p.pointsByRound.map((y, i) => ({ x: i + 1, y })),
  }));
  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <SectionTitle>{`${season.season} ${t.standings}`}</SectionTitle>
          {season.driverStandings.map((s) => (
            <div
              key={s.driver.driverId}
              className="flex items-center gap-3 border-b py-2"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="tnum w-7 text-[var(--dim)]">{s.position}</span>
              <span className="team-bar" style={{ background: teamColor(s.driver.constructorId) }} />
              <span className="font-bold">{s.driver.code}</span>
              <span className="min-w-0 flex-1 truncate text-[var(--dim)]">{s.driver.name}</span>
              <span className="tnum ml-auto text-sm text-[var(--dim)]">
                {s.wins} {t.wins}
              </span>
              <span className="tnum w-14 flex-none text-right text-lg font-bold sm:w-16">{s.points}</span>
            </div>
          ))}
        </section>
        <section>
          <SectionTitle>{`${season.season} ${t.constructorStandings}`}</SectionTitle>
          {season.constructorStandings.map((s) => (
            <div
              key={s.constructorId}
              className="flex items-center gap-3 border-b py-2"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="tnum w-7 text-[var(--dim)]">{s.position}</span>
              <span className="team-bar" style={{ background: teamColor(s.constructorId) }} />
              <span className="min-w-0 flex-1 truncate font-bold">{s.constructorName}</span>
              <span className="tnum ml-auto text-sm text-[var(--dim)]">
                {s.wins} {t.wins}
              </span>
              <span className="tnum w-14 flex-none text-right text-lg font-bold sm:w-16">{s.points}</span>
            </div>
          ))}
        </section>
      </div>

      <ChampionshipWhatIf season={season} lang={lang} />

      {pointsSeries.length > 0 && (
        <section>
          <SectionTitle note={t.pointsNote}>{t.pointsChart}</SectionTitle>
          <LineChart
            series={pointsSeries}
            yFormat={(v) => `${Math.round(v)}`}
            xLabel={t.round}
            yMin={0}
            ariaLabel={t.pointsChart}
            exportName={`f1-points-${season.season}`}
            exportLabel={t.exportPng}
          />
        </section>
      )}

      <section>
        <SectionTitle>{`${season.season} ${t.calendar}`}</SectionTitle>
        <div>
          {season.races.map((r) => (
            <button
              key={r.round}
              type="button"
              disabled={!r.completed}
              onClick={() => onPickRace(r.round)}
              className="flex w-full items-baseline gap-3 border-b py-2 text-left disabled:cursor-default"
              style={{ borderColor: "var(--border)", opacity: r.completed ? 1 : 0.55 }}
              aria-label={`${r.round}. ${r.raceName}`}
            >
              <span className="tnum w-8 flex-none text-[var(--dim)]">{r.round}</span>
              <span className="tnum w-[5.5rem] flex-none text-xs text-[var(--dim)] sm:w-24 sm:text-sm">{r.date}</span>
              <span className="min-w-0 flex-1">
                <span className="font-bold">{r.raceName}</span>{" "}
                <span className="hidden text-sm text-[var(--dim)] min-[480px]:inline">
                  {r.circuitName} · {r.locality}, {r.country}
                </span>
              </span>
              <span className="ml-auto flex-none text-sm">
                {r.completed ? (
                  <>
                    <span className="hidden text-[var(--dim)] sm:inline">{t.winner} </span>
                    <span className="font-bold">{r.winnerCode}</span>
                  </>
                ) : (
                  <span className="text-[var(--dim)]">{t.notYet}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

// ---------------- Extra race sections ----------------

function parseLapTime(text: string | null): number | null {
  if (!text) return null;
  const parts = text.split(":").map(Number);
  if (parts.some((n) => Number.isNaN(n))) return null;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}

function FastestLaps({ race, t }: { race: RaceData; t: Strings }) {
  const rows = race.results
    .map((r) => ({ r, sec: parseLapTime(r.fastestLapTime) }))
    .filter((x): x is { r: (typeof race.results)[number]; sec: number } => x.sec !== null)
    .sort((a, b) => a.sec - b.sec)
    .slice(0, 10);
  if (rows.length === 0) return null;
  const best = rows[0]?.sec ?? 0;
  return (
    <section>
      <SectionTitle note={t.fastestLapsNote}>{t.fastestLapsTable}</SectionTitle>
      <div>
        {rows.map(({ r, sec }, i) => (
          <div
            key={r.driver.driverId}
            className="flex items-center gap-3 border-b py-2"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="tnum w-7 text-[var(--dim)]">{i + 1}</span>
            <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
            <span className="w-12 font-bold">{r.driver.code}</span>
            <span className="hidden truncate text-[var(--dim)] sm:inline">{r.driver.name}</span>
            <span className="tnum ml-auto text-sm text-[var(--dim)]">
              {t.lap} {r.fastestLapLap ?? "—"}
            </span>
            <span className="tnum w-20 flex-none text-right font-bold sm:w-24">{r.fastestLapTime}</span>
            <span className="tnum w-16 flex-none text-right text-sm text-[var(--dim)] sm:w-20">
              {i === 0 ? "—" : `+${(sec - best).toFixed(3)}`}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function GainLoss({ race, t }: { race: RaceData; t: Strings }) {
  const rows = race.results
    .map((r) => ({
      r,
      delta: r.grid === 0 ? null : r.grid - r.position,
    }))
    .sort((a, b) => (b.delta ?? -99) - (a.delta ?? -99));
  const maxAbs = Math.max(1, ...rows.map((x) => Math.abs(x.delta ?? 0)));
  return (
    <section>
      <SectionTitle note={t.gainLossNote}>{t.gainLoss}</SectionTitle>
      <div className="space-y-1">
        {rows.map(({ r, delta }) => (
          <div key={r.driver.driverId} className="flex items-center gap-3">
            <span className="flex w-16 flex-none items-center gap-2 sm:w-24">
              <span className="team-bar" style={{ background: teamColor(r.driver.constructorId) }} />
              <span className="font-bold">{r.driver.code}</span>
            </span>
            <span className="tnum w-16 flex-none text-sm text-[var(--dim)] sm:w-20">
              {r.grid === 0 ? "PL" : `P${r.grid}`} → P{r.position}
            </span>
            <span className="relative h-4 flex-1">
              <span
                className="absolute top-0 h-full"
                style={{
                  left: delta !== null && delta < 0 ? `${50 - (Math.abs(delta) / maxAbs) * 50}%` : "50%",
                  width: delta === null ? 0 : `${(Math.abs(delta) / maxAbs) * 50}%`,
                  background: delta !== null && delta < 0 ? "var(--clay)" : "var(--good)",
                  opacity: 0.85,
                }}
              />
              <span
                className="absolute top-0 h-full w-px"
                style={{ left: "50%", background: "var(--dim)" }}
              />
            </span>
            <span className="tnum w-[4.5rem] flex-none text-right text-sm sm:w-24">
              {delta === null
                ? "PL"
                : delta > 0
                  ? `+${delta} ${t.gained}`
                  : delta < 0
                    ? `${delta} ${t.lost}`
                    : "0"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PitRanking({ race, t }: { race: RaceData; t: Strings }) {
  const byId = new Map(race.results.map((r) => [r.driver.driverId, r]));
  const rows = race.pitStops
    .filter((p) => p.durationSec !== null)
    .sort((a, b) => (a.durationSec ?? 0) - (b.durationSec ?? 0))
    .slice(0, 10);
  if (rows.length === 0) return null;
  return (
    <section>
      <SectionTitle note={t.pitRankingNote}>{t.pitRanking}</SectionTitle>
      <div>
        {rows.map((p, i) => {
          const r = byId.get(p.driverId);
          return (
            <div
              key={`${p.driverId}-${p.stop}-${p.lap}`}
              className="flex items-center gap-3 border-b py-2"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="tnum w-7 text-[var(--dim)]">{i + 1}</span>
              <span
                className="team-bar"
                style={{ background: teamColor(r?.driver.constructorId ?? "") }}
              />
              <span className="w-12 font-bold">{r?.driver.code ?? p.driverId}</span>
              <span className="hidden truncate text-[var(--dim)] sm:inline">
                {r?.driver.constructorName}
              </span>
              <span className="tnum ml-auto text-sm text-[var(--dim)]">
                {t.lap} {p.lap} · {t.stop} {p.stop}
              </span>
              <span className="tnum w-16 flex-none text-right font-bold sm:w-20">
                {p.durationSec?.toFixed(3)}s
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function HeadToHead({
  race,
  series,
  t,
}: {
  race: RaceData;
  series: Map<string, DriverSeries>;
  t: Strings;
}) {
  const ids = race.results.map((r) => r.driver.driverId);
  const [aId, setAId] = useState<string>(ids[0] ?? "");
  const [bId, setBId] = useState<string>(ids[1] ?? "");
  useEffect(() => {
    setAId(ids[0] ?? "");
    setBId(ids[1] ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race.race.season, race.race.round]);
  const maxLap = Math.max(0, ...race.laps.map((l) => l.lap));
  if (maxLap === 0 || ids.length < 2) return null;
  const mk = (id: string): ChartSeries | null => {
    const s = series.get(id);
    if (!s) return null;
    const cleanSet = new Set(s.cleanLaps.map((c) => c.lap));
    return {
      id,
      code: s.ref.code,
      color: teamColor(s.ref.constructorId),
      points: Array.from({ length: maxLap }, (_, i) => ({
        x: i + 1,
        y: cleanSet.has(i + 1) ? (s.lapTimes.get(i + 1) ?? null) : null,
      })),
    };
  };
  const chartSeries = [mk(aId), mk(bId)].filter((x): x is ChartSeries => x !== null);
  const medA = series.get(aId)?.medianClean ?? null;
  const medB = series.get(bId)?.medianClean ?? null;
  const codeOf = (id: string) => series.get(id)?.ref.code ?? id;
  const picker = (value: string, set: (v: string) => void, label: string) => (
    <label className="flex min-w-0 flex-1 basis-36 flex-col">
      <span className="eyebrow">{label}</span>
      <select
        className="u-select font-bold"
        aria-label={label}
        value={value}
        onChange={(e) => set(e.target.value)}
      >
        {race.results.map((r) => (
          <option key={r.driver.driverId} value={r.driver.driverId}>
            {r.driver.code} — {r.driver.name}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <section>
      <SectionTitle note={t.headToHeadNote}>{t.headToHead}</SectionTitle>
      <div className="mb-3 flex flex-wrap items-end gap-x-6 gap-y-2">
        {picker(aId, setAId, `${t.drivers} A`)}
        {picker(bId, setBId, `${t.drivers} B`)}
        {medA !== null && medB !== null && (
          <p className="tnum text-sm text-[var(--dim)]">
            {t.racePace}: {codeOf(aId)} {fmtLap(medA)} · {codeOf(bId)} {fmtLap(medB)} ·{" "}
            {t.vsMedian}{" "}
            <span className="font-bold text-[var(--text)]">
              {medA < medB ? codeOf(aId) : codeOf(bId)} −{Math.abs(medA - medB).toFixed(3)}s
            </span>
          </p>
        )}
      </div>
      <LineChart
        series={chartSeries}
        yFormat={fmtLap}
        xLabel={t.lap}
        ariaLabel={t.headToHead}
        exportName={`f1-head-to-head-${race.race.season}-${race.race.round}`}
        exportLabel={t.exportPng}
      />
    </section>
  );
}

// ---------------- Iconic moments tab ----------------

function MomentsTab({
  lang,
  t,
  onOpen,
}: {
  lang: Lang;
  t: Strings;
  onOpen: (season: number, round: number, dest: "track" | "race") => void;
}) {
  return (
    <section>
      <SectionTitle note={t.momentsNote}>{t.momentsTitle}</SectionTitle>
      <div>
        {MOMENTS.map((m) => (
          <article key={m.id} className="rule py-6">
            <div className="eyebrow tnum">
              {m.season} · {t.round} {m.round}
            </div>
            <h3 className="serif mt-1 text-2xl font-bold leading-snug">
              {lang === "my" ? m.titleMy : m.titleEn}
            </h3>
            <p className="mt-1 text-sm text-[var(--dim)]">{lang === "my" ? m.metaMy : m.metaEn}</p>
            <p className="mt-3 max-w-3xl leading-relaxed">
              {lang === "my" ? m.storyMy : m.storyEn}
            </p>
            <p className="mt-2 max-w-3xl text-[var(--dim)]">
              <span className="font-bold text-[var(--text)]">{t.whyIconic}: </span>
              {lang === "my" ? m.whyMy : m.whyEn}
            </p>
            <div className="mt-3">
              <div className="eyebrow">{t.keyNumbers}</div>
              <ul className="mt-1 space-y-0.5">
                {(lang === "my" ? m.numbersMy : m.numbersEn).map((n) => (
                  <li key={n} className="tnum">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              {m.hasReplay ? (
                <button
                  type="button"
                  className="text-link font-bold"
                  aria-label={`${t.replayThis} — ${lang === "my" ? m.titleMy : m.titleEn}`}
                  onClick={() => onOpen(m.season, m.round, "track")}
                >
                  {t.replayThis} →
                </button>
              ) : (
                <span className="text-sm text-[var(--dim)]">{t.noReplayOld}</span>
              )}
              <button
                type="button"
                className="text-link"
                aria-label={`${t.raceDataBtn} — ${lang === "my" ? m.titleMy : m.titleEn}`}
                onClick={() => onOpen(m.season, m.round, "race")}
              >
                {t.raceDataBtn}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
