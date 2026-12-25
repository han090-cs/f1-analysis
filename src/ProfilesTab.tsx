// Driver / team career profiles from Jolpica totals endpoints (cached
// server-side). Poles are shown as "P1 starts" (grid/1) because the
// qualifying/1 total is not a pole count — verified 2026-12-24.
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { teamColor, type Lang, type SeasonData } from "./lib";

const P = {
  en: {
    title: "Driver & team profiles",
    note: "Career totals from Jolpica/Ergast. Entries are race starts in the data; P1 starts counts grid slot 1 (the qualifying endpoint does not give a clean pole count). Constructor history splits at rebrands — each team ID is its own record.",
    driver: "Driver",
    team: "Team",
    loading: "Loading profile… (first load fetches career totals, then it is cached)",
    loadError: "Could not load this profile. Jolpica rate-limits bursts — wait a few seconds and retry.",
    retry: "Retry",
    entries: "Entries",
    wins: "Wins",
    podiums: "Podiums",
    fastestLaps: "Fastest laps",
    p1Starts: "P1 starts",
    sprintWins: "Sprint wins",
    titles: "Titles",
    seasons: "Seasons",
    teams: "Teams",
    born: "Born",
    nationality: "Nationality",
    carEntries: "Car entries",
    carPodiums: "Car podiums",
    winRate: "Win rate",
    unknown: "Not in free data",
  },
  my: {
    title: "Driver နှင့် team profile များ",
    note: "Jolpica/Ergast မှ career စုစုပေါင်းများ။ Entries က data ထဲက race start အရေအတွက်၊ P1 starts က grid နေရာ 1 မှ စတင်မှုဖြစ်သည် (qualifying endpoint က pole အရေအတွက် သန့်သန့် မပေးပါ)။ Constructor history က rebrand များတွင် ကွဲသည် — team ID တစ်ခုချင်းက ကိုယ်ပိုင် မှတ်တမ်းဖြစ်သည်။",
    driver: "Driver",
    team: "Team",
    loading: "Profile ယူနေသည်… (ပထမအကြိမ်တွင် career totals ယူပြီး cache သိမ်းထားမည်)",
    loadError: "Profile မရပါ။ Jolpica က burst ကို rate limit လုပ်သဖြင့် စက္ကန့်အနည်းငယ် စောင့်ပြီး ပြန်ကြိုးစားပါ။",
    retry: "ပြန်ကြိုးစား",
    entries: "Entries",
    wins: "နိုင်ပွဲ",
    podiums: "Podium",
    fastestLaps: "Fastest lap",
    p1Starts: "P1 start",
    sprintWins: "Sprint နိုင်ပွဲ",
    titles: "ချန်ပီယံဆု",
    seasons: "Season များ",
    teams: "Team များ",
    born: "မွေးနေ့",
    nationality: "နိုင်ငံ",
    carEntries: "Car entry",
    carPodiums: "Car podium",
    winRate: "နိုင်နှုန်း",
    unknown: "Free data တွင် မပါ",
  },
} as const;

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <div className="tnum text-3xl font-bold leading-tight">{value}</div>
      {sub && <div className="text-sm text-[var(--dim)]">{sub}</div>}
    </div>
  );
}

export function ProfilesTab({ season, lang, initialDriverId, initialConstructorId }: { season: SeasonData; lang: Lang; initialDriverId?: string | null; initialConstructorId?: string | null }) {
  const t = P[lang];
  const drivers = season.driverStandings.map((s) => s.driver);
  const teams = season.constructorStandings;
  const [driverId, setDriverId] = useState<string | null>(initialDriverId ?? null);
  const [constructorId, setConstructorId] = useState<string | null>(initialConstructorId ?? null);
  // A selection carried over from another season may not exist here.
  const activeDriver =
    (driverId !== null && drivers.some((d) => d.driverId === driverId) ? driverId : null) ??
    drivers[0]?.driverId ?? null;
  const activeTeam =
    (constructorId !== null && teams.some((tm) => tm.constructorId === constructorId) ? constructorId : null) ??
    teams[0]?.constructorId ?? null;

  const driverQ = useQuery({
    queryKey: ["driver-profile", activeDriver],
    queryFn: () => api.getDriverProfile({ driverId: activeDriver as string, force: false }),
    enabled: activeDriver !== null,
    staleTime: Infinity, retry: false,
  });
  const teamQ = useQuery({
    queryKey: ["constructor-profile", activeTeam],
    queryFn: () =>
      api.getConstructorProfile({ constructorId: activeTeam as string, force: false }),
    enabled: activeTeam !== null,
    staleTime: Infinity, retry: false,
  });

  const d = driverQ.data;
  const c = teamQ.data;
  const seasonRange = useMemo(() => {
    const fmt = (ys: number[]) =>
      ys.length === 0 ? "—" : ys.length === 1 ? `${ys[0]}` : `${ys[0]}–${ys[ys.length - 1]} (${ys.length})`;
    return { driver: fmt(d?.seasons ?? []), team: fmt(c?.seasons ?? []) };
  }, [d, c]);

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.note}</p>

        <label className="mt-5 flex flex-col">
          <span className="eyebrow">{t.driver} — {season.season}</span>
          <select
            className="u-select text-lg font-bold"
            aria-label={t.driver}
            value={activeDriver ?? ""}
            onChange={(e) => setDriverId(e.target.value)}
          >
            {drivers.map((drv) => (
              <option key={drv.driverId} value={drv.driverId}>
                {drv.code} — {drv.name} ({drv.constructorName})
              </option>
            ))}
          </select>
        </label>

        {activeDriver !== null && driverQ.isPending && (
          <div className="py-6" role="status" aria-label={t.loading}>
            <p className="text-[var(--dim)]">{t.loading}</p>
            <div className="mt-3 space-y-3" aria-hidden="true">
              {[84, 68, 76].map((w, i) => <div key={i} className="skeleton-bar" style={{ width: `${w}%` }} />)}
            </div>
          </div>
        )}
        {driverQ.isError && (
          <div className="py-6">
            <p className="text-[var(--dim)]">{t.loadError}</p>
            <button type="button" className="text-link font-bold" onClick={() => void driverQ.refetch()}>
              {t.retry}
            </button>
          </div>
        )}
        {d && (
          <div className="mt-4">
            <p className="flex flex-wrap items-baseline gap-x-4">
              <span
                className="team-bar"
                style={{ background: teamColor(drivers.find((x) => x.driverId === d.driverId)?.constructorId ?? "") }}
              />
              <span className="serif min-w-0 break-words text-2xl font-bold leading-tight sm:text-3xl">{d.name}</span>
              <span className="tnum text-lg font-bold text-[var(--dim)]">{d.code}</span>
            </p>
            <p className="mt-1 text-[var(--dim)]">
              {t.nationality}: {d.nationality || "—"} · {t.born}: <span className="tnum">{d.dateOfBirth || "—"}</span> ·{" "}
              {t.seasons}: <span className="tnum">{seasonRange.driver}</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              <Stat label={t.entries} value={String(d.entries)} />
              <Stat
                label={t.wins}
                value={String(d.wins)}
                sub={d.entries > 0 ? `${t.winRate} ${((d.wins / d.entries) * 100).toFixed(1)}%` : undefined}
              />
              <Stat label={t.podiums} value={String(d.podiums)} />
              <Stat
                label={t.titles}
                value={String(d.titles)}
                sub={d.titleSeasons.length > 0 ? d.titleSeasons.join(", ") : undefined}
              />
              <Stat label={t.fastestLaps} value={String(d.fastestLaps)} />
              <Stat label={t.p1Starts} value={String(d.p1Starts)} />
              <Stat label={t.sprintWins} value="—" sub={t.unknown} />
              <Stat label={t.teams} value={String(d.teams.length)} sub={d.teams.map((x) => x.name).join(" · ")} />
            </div>
          </div>
        )}
      </section>

      <section className="rule pt-6">
        <label className="flex flex-col">
          <span className="eyebrow">{t.team} — {season.season}</span>
          <select
            className="u-select text-lg font-bold"
            aria-label={t.team}
            value={activeTeam ?? ""}
            onChange={(e) => setConstructorId(e.target.value)}
          >
            {teams.map((tm) => (
              <option key={tm.constructorId} value={tm.constructorId}>
                {tm.constructorName}
              </option>
            ))}
          </select>
        </label>
        {activeTeam !== null && teamQ.isPending && <p className="py-6 text-[var(--dim)]">{t.loading}</p>}
        {teamQ.isError && (
          <div className="py-6">
            <p className="text-[var(--dim)]">{t.loadError}</p>
            <button type="button" className="text-link font-bold" onClick={() => void teamQ.refetch()}>
              {t.retry}
            </button>
          </div>
        )}
        {c && (
          <div className="mt-4">
            <p className="flex flex-wrap items-baseline gap-x-4">
              <span className="team-bar" style={{ background: teamColor(c.constructorId) }} />
              <span className="serif min-w-0 break-words text-2xl font-bold leading-tight sm:text-3xl">{c.name}</span>
            </p>
            <p className="mt-1 text-[var(--dim)]">
              {t.nationality}: {c.nationality || "—"} · {t.seasons}: <span className="tnum">{seasonRange.team}</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              <Stat label={t.carEntries} value={String(c.carEntries)} />
              <Stat label={t.wins} value={String(c.wins)} />
              <Stat label={t.carPodiums} value={String(c.carPodiums)} />
              <Stat label={t.seasons} value={String(c.seasons.length)} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
