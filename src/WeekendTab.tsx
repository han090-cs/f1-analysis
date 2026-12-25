// Race weekend tab: session schedule + countdown from Jolpica calendar
// times, shown in Myanmar time (UTC+6:30) and the viewer's local time.
// 2027: Jolpica has no 2027 calendar yet (verified empty 2026-12-25), but
// OpenF1 published the 2027 meetings/sessions (verified 2026-12-25:
// 24 GPs + pre-season testing) — fetched live below, no invented dates.
// End-of-2026 Elo outlook stays as the pre-season form guide.
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { teamColor, type Lang, type SeasonData } from "./lib";
import { ELO_RATINGS } from "./elo-data";
import { CircuitWeather, SprintWeekends } from "./quality";
import { openF1 } from "./openf1";

const W = {
  en: {
    title: "Race weekend",
    note: "Session start times from the Jolpica/Ergast calendar. Myanmar time (UTC+6:30) is shown first, then your device time. Historical OpenF1 telemetry is free; live timing during a session is not in the free data.",
    nextSession: "Next session",
    countdown: "Starts in",
    liveNow: "Session window — check live timing on F1 TV / OpenF1 (paid real-time)",
    allDone: "All sessions in this season are complete. The schedule below is the full season record.",
    dateOnly: "Race date (session times not in the free calendar data for this season)",
    myanmar: "Myanmar",
    local: "Your time",
    round: "Round",
    loading: "Loading calendar…",
    loadError: "Could not load the calendar.",
    retry: "Retry",
    outlookTitle: "2027 calendar — published on OpenF1",
    outlookNote:
      "Jolpica has no 2027 calendar yet (its seasons run 1950–2026), but OpenF1 has published the 2027 meetings and session times — fetched live below, nothing invented. If OpenF1 is unreachable, no dates are shown rather than guessing. The Elo table under it is the pre-season form guide (end of 2026), not a race prediction.",
    cal2027Loading: "Loading 2027 calendar from OpenF1…",
    cal2027Error: "2027 calendar could not be loaded from OpenF1 right now — no dates shown rather than guessing.",
    cal2027Note: "Source: OpenF1 meetings/sessions (free). Times in Myanmar time first. Jolpica results/standings for 2027 will appear once its data starts.",
    eloCol: "Elo (end of 2026)",
    driverCol: "Driver",
    reminders: "Race reminders",
    remindersNote:
      "Free reminders, no account: download a calendar file (.ics) with an alarm before every session, or allow browser notifications while this page is open. Push notifications when the app is closed need a paid push server, so they are not faked — the calendar alarm is the reliable option.",
    downloadIcs: "Download calendar (.ics) — all sessions",
    downloadNextIcs: "Download .ics — next session only",
    enableNotify: "Enable notifications (this page open)",
    notifyOn: "Notifications on — you will be reminded before the next session while this page stays open.",
    notifyDenied: "Notifications are blocked in the browser. Use the .ics calendar alarm instead.",
    notifyUnsupported: "This browser does not support notifications. Use the .ics calendar alarm instead.",
    leadTime: "Remind me",
    minutesBefore: "minutes before",
    sessionAware: "Live timing (free-data status)",
    livePaid:
      "A session is in its window now. Real-time timing is paid (OpenF1 real-time needs a sponsor subscription; Jolpica has no live timing), and this app only uses free data — so no live positions are shown rather than faking them. Historical OpenF1 timing/telemetry becomes free about 30 minutes after the session ends; then use the Telemetry tab.",
    unlockIn: "Free telemetry expected in about",
    notLive:
      "No session is live right now. During a session, real-time timing is paid-only (OpenF1 sponsor / F1 TV); this app stays on free data: countdown here, and full timing/telemetry free in the Telemetry tab about 30 minutes after each session ends.",
  },
  my: {
    title: "Race weekend",
    note: "Session စတင်ချိန်များက Jolpica/Ergast calendar မှ ဖြစ်သည်။ မြန်မာအချိန် (UTC+6:30) ကို အရင်ပြပြီး device အချိန်ကို နောက်ပြသည်။ Historical OpenF1 telemetry က free ဖြစ်သော်လည်း session အတွင်း live timing က free data တွင် မပါပါ။",
    nextSession: "နောက် session",
    countdown: "စရန် ကျန်ချိန်",
    liveNow: "Session အချိန်အတွင်း — live timing ကို F1 TV / OpenF1 (paid real-time) တွင် ကြည့်ပါ",
    allDone: "ဒီ season ၏ session အားလုံး ပြီးဆုံးပြီ။ အောက်ကဇယားက season တစ်ခုလုံး မှတ်တမ်းဖြစ်သည်။",
    dateOnly: "ပြိုင်ပွဲရက် (ဒီ season အတွက် session အချိန်များ free calendar data တွင် မပါ)",
    myanmar: "မြန်မာ",
    local: "ကိုယ့်အချိန်",
    round: "အကျော့",
    loading: "Calendar ယူနေသည်…",
    loadError: "Calendar မရပါ။",
    retry: "ပြန်ကြိုးစား",
    outlookTitle: "2027 calendar — OpenF1 မှာ ထွက်ပြီ",
    outlookNote:
      "Jolpica မှာ 2027 calendar မရှိသေးပါ (season 1950–2026 သာ)၊ ဒါပေမယ့် OpenF1 က 2027 meeting နဲ့ session အချိန်တွေ ထုတ်ပြီးပြီ — အောက်မှာ live ယူပြထားသည်၊ မခန့်မှန်းပါ။ OpenF1 မရရင် ရက်စွဲ မပြပါ။ အောက်က Elo ဇယားက pre-season form guide (2026 အဆုံး) သာဖြစ်ပြီး ပြိုင်ပွဲ ခန့်မှန်းချက် မဟုတ်ပါ။",
    cal2027Loading: "OpenF1 ကနေ 2027 calendar ယူနေသည်…",
    cal2027Error: "OpenF1 ကနေ 2027 calendar အခုမရပါ — မခန့်မှန်းဘဲ ရက်စွဲ မပြပါ။",
    cal2027Note: "Source: OpenF1 meetings/sessions (free)။ မြန်မာအချိန် အရင်ပြထားသည်။ Jolpica 2027 result/standing က သူ့ data စမှ ပေါ်မည်။",
    eloCol: "Elo (2026 အဆုံး)",
    driverCol: "Driver",
    reminders: "ပြိုင်ပွဲ သတိပေးချက်များ",
    remindersNote:
      "Free reminder များ၊ account မလို: session တိုင်းမတိုင်မီ alarm ပါသော calendar file (.ics) download လုပ်ပါ၊ သို့မဟုတ် ဒီ page ဖွင့်ထားစဉ် browser notification ခွင့်ပြုပါ။ App ပိတ်ထားစဉ် push notification က paid push server လိုသဖြင့် အတု မလုပ်ပါ — calendar alarm က စိတ်ချရဆုံး ဖြစ်သည်။",
    downloadIcs: "Calendar (.ics) download — session အားလုံး",
    downloadNextIcs: ".ics download — နောက် session သာ",
    enableNotify: "Notification ဖွင့်ရန် (ဒီ page ဖွင့်ထားစဉ်)",
    notifyOn: "Notification ဖွင့်ထားပြီ — ဒီ page ဖွင့်ထားသရွေ့ နောက် session မတိုင်မီ သတိပေးမည်။",
    notifyDenied: "Browser မှာ notification ပိတ်ထားသည်။ .ics calendar alarm ကို သုံးပါ။",
    notifyUnsupported: "ဒီ browser က notification မထောက်ပံ့ပါ။ .ics calendar alarm ကို သုံးပါ။",
    leadTime: "သတိပေးရန်",
    minutesBefore: "မိနစ် အလို",
    sessionAware: "Live timing (free-data အခြေအနေ)",
    livePaid:
      "Session တစ်ခု အချိန်အတွင်း ရောက်နေပြီ။ Real-time timing က paid ဖြစ်သည် (OpenF1 real-time က sponsor subscription လိုသည်၊ Jolpica မှာ live timing မပါ)၊ ဒီ app က free data သာ သုံးသဖြင့် live position အတု မပြပါ။ Historical OpenF1 timing/telemetry က session ပြီးပြီး မိနစ် ၃၀ ခန့်မှာ free ရမည် — အဲဒီအခါ Telemetry tab ကို သုံးပါ။",
    unlockIn: "Free telemetry ရရန် ခန့်မှန်း ကျန်ချိန်",
    notLive:
      "အခု session live မရှိသေးပါ။ Session အတွင်း real-time timing က paid သာ ရသည် (OpenF1 sponsor / F1 TV)၊ ဒီ app က free data မှာပဲ နေသည်: ဒီမှာ countdown၊ session ပြီးပြီး မိနစ် ၃၀ ခန့်မှာ Telemetry tab တွင် timing/telemetry အပြည့် free ရမည်။",
  },
} as const;

function fmtInZone(iso: string, timeZone: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "my" ? "my-MM" : "en-GB", {
    timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

function useNow(stepMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), stepMs);
    return () => clearInterval(id);
  }, [stepMs]);
  return now;
}

interface IcsSession { title: string; startUtc: string; location: string }

function icsEscape(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}
function icsDate(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function downloadIcs(filename: string, sessions: IcsSession[], leadMinutes: number) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//F1 Analysis//Race reminders//EN", "CALSCALE:GREGORIAN"];
  sessions.forEach((s, i) => {
    const start = new Date(s.startUtc);
    const end = new Date(start.getTime() + (s.title.endsWith("Race") ? 3 : 2) * 3600 * 1000);
    lines.push(
      "BEGIN:VEVENT",
      `UID:f1-${start.getTime()}-${i}@f1-analysis`,
      `DTSTAMP:${icsDate(new Date().toISOString())}`,
      `DTSTART:${icsDate(s.startUtc)}`,
      `DTEND:${icsDate(end.toISOString())}`,
      `SUMMARY:${icsEscape(s.title)}`,
      `LOCATION:${icsEscape(s.location)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(s.title)}`,
      `TRIGGER:-PT${leadMinutes}M`,
      "END:VALARM",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}


interface Of1Meeting {
  meeting_key: number;
  meeting_name: string;
  location: string;
  country_name: string;
  circuit_short_name: string;
  date_start: string;
  is_cancelled?: boolean;
}
interface Of1Session2027 {
  meeting_key: number;
  session_name: string;
  date_start: string;
}

/** 2027 calendar from OpenF1 (published; Jolpica has none yet). Live fetch,
 *  honest empty/error states — dates are never invented. */
function Calendar2027({ lang, t }: { lang: Lang; t: Record<keyof (typeof W)["en"], string> }) {
  const q = useQuery({
    queryKey: ["openf1-2027"],
    queryFn: async () => {
      const [meetings, sessions] = await Promise.all([
        openF1<Of1Meeting>("meetings?year=2027"),
        openF1<Of1Session2027>("sessions?year=2027"),
      ]);
      return { meetings: meetings.filter((m) => !m.is_cancelled), sessions };
    },
    staleTime: 6 * 60 * 60 * 1000,
    retry: 1,
  });
  if (q.isPending) return <p className="py-6 text-[var(--dim)]">{t.cal2027Loading}</p>;
  if (q.isError || !q.data || q.data.meetings.length === 0) {
    return (
      <div className="py-6">
        <p className="text-[var(--dim)]">{t.cal2027Error}</p>
        <button type="button" className="text-link font-bold" onClick={() => void q.refetch()}>{t.retry}</button>
      </div>
    );
  }
  const { meetings, sessions } = q.data;
  const gps = meetings.filter((m) => m.meeting_name.includes("Grand Prix"));
  return (
    <div className="mt-4">
      <p className="tnum font-bold">
        {gps.length} Grands Prix · {meetings.length - gps.length} testing · {sessions.length} sessions
      </p>
      <p className="mt-1 text-sm text-[var(--dim)]">{t.cal2027Note}</p>
      <div className="mt-4 space-y-6">
        {meetings.map((m, i) => {
          const mine = sessions
            .filter((s) => s.meeting_key === m.meeting_key)
            .sort((a, b) => a.date_start.localeCompare(b.date_start));
          const raceSession = mine.find((s) => s.session_name === "Race");
          return (
            <div key={m.meeting_key} className="rule pt-3">
              <p className="flex flex-wrap items-baseline gap-x-4">
                <span className="eyebrow">{m.meeting_name.includes("Grand Prix") ? `${t.round} ${gps.indexOf(m) + 1}` : "Testing"}</span>
                <span className="serif text-xl font-bold">{m.meeting_name}</span>
                <span className="text-sm text-[var(--dim)]">
                  {m.circuit_short_name} · {m.location}, {m.country_name}
                </span>
                {raceSession && (
                  <span className="tnum ml-auto font-bold">
                    {fmtInZone(raceSession.date_start, "Asia/Yangon", lang)}
                    <span className="ml-1 text-xs text-[var(--dim)]">{t.myanmar}</span>
                  </span>
                )}
              </p>
              <div className="overflow-x-auto">
              <table className="timing-table mt-2 text-sm sm:text-base">
                <tbody>
                  {mine.map((s) => (
                    <tr key={`${s.session_name}-${s.date_start}`}>
                      <td className={s.session_name === "Race" ? "font-bold" : undefined}>{s.session_name}</td>
                      <td className="tnum text-right">
                        {fmtInZone(s.date_start, "Asia/Yangon", lang)}
                        <span className="ml-1 text-xs text-[var(--dim)]">{t.myanmar}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
              <span className="hidden">{i}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WeekendTab({ season, lang }: { season: SeasonData; lang: Lang }) {
  const t = W[lang];
  const now = useNow();
  const calQ = useQuery({
    queryKey: ["calendar", season.season],
    queryFn: () => api.getCalendar({ season: season.season, force: false }),
    staleTime: 60 * 60 * 1000,
  });
  const weekends = calQ.data?.weekends ?? [];

  const next = useMemo(() => {
    for (const w of weekends) {
      for (const s of w.sessions) {
        const start = new Date(s.startUtc).getTime();
        // Session window: start .. start+3h counts as "now" for the race,
        // 2h for others.
        const windowMs = (s.name === "Race" ? 3 : 2) * 3600 * 1000;
        if (start + windowMs > now) {
          return { weekend: w, session: s, start, live: start <= now };
        }
      }
    }
    return null;
  }, [weekends, now]);

  const countdown = useMemo(() => {
    if (!next || next.live) return null;
    let diff = Math.max(0, Math.floor((next.start - now) / 1000));
    const d = Math.floor(diff / 86400);
    diff -= d * 86400;
    const h = Math.floor(diff / 3600);
    diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = diff - m * 60;
    return `${d > 0 ? `${d}d ` : ""}${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }, [next, now]);

  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [leadMinutes, setLeadMinutes] = useState(() => {
    try { return Number(window.localStorage.getItem("f1-reminder-lead") ?? 30) || 30; } catch { return 30; }
  });
  const [notifyState, setNotifyState] = useState<string | null>(null);
  const allSessions: IcsSession[] = weekends.flatMap((w) =>
    w.sessions.map((s) => ({
      title: `${w.raceName} — ${s.name}`,
      startUtc: s.startUtc,
      location: `${w.circuitName}, ${w.locality}, ${w.country}`,
    })),
  );
  const futureSessions = allSessions.filter((s) => new Date(s.startUtc).getTime() > now);
  const enableNotify = async () => {
    try {
      if (!("Notification" in window)) {
        setNotifyState(t.notifyUnsupported);
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        setNotifyState(t.notifyDenied);
        return;
      }
      setNotifyState(t.notifyOn);
      const upcoming = futureSessions[0];
      if (upcoming) {
        const delay = new Date(upcoming.startUtc).getTime() - leadMinutes * 60000 - Date.now();
        if (delay > 0 && delay < 2147483647) {
          setTimeout(() => {
            try {
              new Notification(upcoming.title, {
                body: `${fmtInZone(upcoming.startUtc, "Asia/Yangon", lang)} (Myanmar) — ${upcoming.location}`,
              });
            } catch { /* ignore */ }
          }, delay);
        }
      }
    } catch {
      setNotifyState(t.notifyUnsupported);
    }
  };

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.title} — {season.season}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.note}</p>
        {calQ.isPending && <p className="py-8 text-[var(--dim)]">{t.loading}</p>}
        {calQ.isError && (
          <div className="py-8">
            <p className="text-[var(--dim)]">{t.loadError}</p>
            <button type="button" className="text-link font-bold" onClick={() => void calQ.refetch()}>
              {t.retry}
            </button>
          </div>
        )}
        {calQ.data && (
          <>
            <div className="rule-strong mt-5 px-3 py-4" style={{ background: "var(--panel)" }}>
              {next ? (
                <>
                  <div className="eyebrow">{t.nextSession}</div>
                  <p className="serif mt-1 text-2xl font-bold">
                    {next.weekend.raceName} — {next.session.name}
                  </p>
                  <p className="mt-1 text-[var(--dim)]">
                    {next.weekend.circuitName} · {next.weekend.locality}, {next.weekend.country}
                  </p>
                  <p className="tnum mt-2">
                    {t.myanmar}: <span className="font-bold">{fmtInZone(next.session.startUtc, "Asia/Yangon", lang)}</span>
                    {localZone !== "Asia/Yangon" && (
                      <>
                        {"  ·  "}{t.local}: <span className="font-bold">{fmtInZone(next.session.startUtc, localZone, lang)}</span>
                      </>
                    )}
                  </p>
                  {next.live ? (
                    <p className="mt-2 font-bold" style={{ color: "var(--accent)" }}>{t.liveNow}</p>
                  ) : (
                    <p className="tnum mt-2">
                      <span className="eyebrow mr-2">{t.countdown}</span>
                      <span className="text-2xl font-bold sm:text-3xl">{countdown}</span>
                    </p>
                  )}
                </>
              ) : (
                <p className="text-[var(--dim)]">{t.allDone}</p>
              )}
            </div>

            <div className="rule mt-6 pt-4">
              <p className="eyebrow">{t.sessionAware}</p>
              <p className="mt-1 max-w-3xl text-[var(--dim)]">
                {next?.live ? t.livePaid : t.notLive}
              </p>
              {next?.live && (
                <p className="tnum mt-1 font-bold">
                  {t.unlockIn}:{" "}
                  {(() => {
                    const unlock = next.start + (next.session.name === "Race" ? 3 : 2) * 3600 * 1000 + 30 * 60000;
                    const mins = Math.max(0, Math.round((unlock - now) / 60000));
                    return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, "0")}m`;
                  })()}
                </p>
              )}
            </div>

            <div className="rule mt-6 pt-4">
              <h4 className="serif text-xl font-bold">{t.reminders}</h4>
              <p className="mt-1 max-w-3xl text-[var(--dim)]">{t.remindersNote}</p>
              <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
                <label className="flex flex-col">
                  <span className="eyebrow">{t.leadTime}</span>
                  <select
                    className="u-select tnum font-bold"
                    aria-label={t.leadTime}
                    value={leadMinutes}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setLeadMinutes(v);
                      try { window.localStorage.setItem("f1-reminder-lead", String(v)); } catch { /* ignore */ }
                    }}
                  >
                    {[10, 30, 60, 180, 1440].map((m) => (
                      <option key={m} value={m}>{m} {t.minutesBefore}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="driver-toggle font-bold"
                  disabled={futureSessions.length === 0}
                  onClick={() => downloadIcs(`f1-${season.season}-sessions.ics`, futureSessions, leadMinutes)}
                >
                  {t.downloadIcs} ({futureSessions.length})
                </button>
                <button
                  type="button"
                  className="driver-toggle"
                  disabled={futureSessions.length === 0}
                  onClick={() => {
                    const first = futureSessions[0];
                    if (first) downloadIcs("f1-next-session.ics", [first], leadMinutes);
                  }}
                >
                  {t.downloadNextIcs}
                </button>
                <button type="button" className="driver-toggle" onClick={() => void enableNotify()}>
                  {t.enableNotify}
                </button>
              </div>
              {notifyState && <p className="mt-2 font-bold" role="status">{notifyState}</p>}
            </div>

            <div className="mt-8 space-y-8">
              {weekends.map((w) => (
                <div key={w.round} className="rule pt-3">
                  <p className="flex flex-wrap items-baseline gap-x-4">
                    <span className="eyebrow">{t.round} {w.round}</span>
                    <span className="serif text-xl font-bold">{w.raceName}</span>
                    <span className="text-sm text-[var(--dim)]">
                      {w.circuitName} · {w.locality}, {w.country}
                    </span>
                  </p>
                  {w.sessions.length === 0 && (
                    <p className="tnum mt-2 text-sm text-[var(--dim)]">
                      {t.dateOnly}: <span className="font-bold text-[var(--text)]">{w.date}</span>
                    </p>
                  )}
                  <div className="overflow-x-auto">
              <table className="timing-table mt-2 text-sm sm:text-base">
                    <tbody>
                      {w.sessions.map((s) => {
                        const start = new Date(s.startUtc).getTime();
                        const isNext = next?.weekend.round === w.round && next.session.name === s.name;
                        return (
                          <tr key={s.name} style={isNext ? { background: "var(--panel-2)" } : undefined}>
                            <td className={s.name === "Race" ? "font-bold" : undefined}>
                              {s.name}
                              {isNext && (
                                <span className="ml-2 text-xs font-bold" style={{ color: "var(--accent)" }}>
                                  {next?.live ? "NOW" : "NEXT"}
                                </span>
                              )}
                            </td>
                            <td className="tnum text-right" style={start < now ? { color: "var(--dim)" } : undefined}>
                              {fmtInZone(s.startUtc, "Asia/Yangon", lang)}
                              <span className="ml-1 text-xs text-[var(--dim)]">{t.myanmar}</span>
                            </td>
                            {localZone !== "Asia/Yangon" && (
                              <td className="tnum hidden text-right text-[var(--dim)] sm:table-cell">
                                {fmtInZone(s.startUtc, localZone, lang)}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <SprintWeekends
        season={season.season}
        sprintRounds={weekends
          .filter((w) => w.sessions.some((x) => x.name === "Sprint"))
          .map((w) => ({ round: w.round, raceName: w.raceName, date: w.date }))}
        lang={lang}
      />

      <CircuitWeather
        places={weekends.map((w) => ({
          round: w.round,
          raceName: w.raceName,
          circuitName: w.circuitName,
          locality: w.locality,
          country: w.country,
          lat: w.lat,
          lon: w.lon,
        }))}
        lang={lang}
      />

      <section>
        <h3 className="serif text-2xl font-bold">{t.outlookTitle}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.outlookNote}</p>
        <Calendar2027 lang={lang} t={t} />
        <div className="mt-3 overflow-x-auto">
          <table className="timing-table text-sm sm:text-base">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.driverCol}</th>
                <th className="text-right">{t.eloCol}</th>
              </tr>
            </thead>
            <tbody>
              {ELO_RATINGS.slice(0, 10).map((r, i) => (
                <tr key={r.driverId}>
                  <td className="tnum text-[var(--dim)]">{i + 1}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="team-bar" style={{ background: teamColor(r.constructorId) }} />
                      <span className="font-bold">{r.code}</span>
                      <span className="hidden text-[var(--dim)] sm:inline">{r.name}</span>
                    </span>
                  </td>
                  <td className="tnum text-right font-bold">{r.elo.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
