// Game tab: async multiplayer rooms (room code + ghost lap traces),
// per-circuit lap leaderboard, and career mode championship.
// Multiplayer honesty: real-time racing needs a paid always-on server, so
// this is turn-based ghost racing on the free Space backend — you drive a
// lap, your trace is stored, friends race your ghost whenever they open
// the room. Labelled as async everywhere it appears.
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { CIRCUITS } from "./circuits-data";
import { DriveMode, type CompletedLap, type RivalGhost } from "./DriveMode";
import type { Lang, RaceData } from "./lib";
import { P2PRace, type PeerState, type P2PStatus } from "./p2p";
import { applySaveCode, collectSave, inspectSaveCode } from "./savecode";
import type { RemoteCarState } from "./DriveMode";

const G = {
  en: {
    title: "Game — rooms, leaderboard, career",
    asyncNote:
      "Two ways to race a friend, both free with no account: (1) LIVE P2P below — real-time wheel-to-wheel over a direct WebRTC connection between your browsers, positions sync live; you swap two codes by chat to connect (no server). (2) Async ghost rooms — race stored ghost traces turn-by-turn; standalone limit: rooms/leaderboard/ghosts live on this device only, so ghost room codes do not sync to a friend's device.",
    yourName: "Your driver name",
    circuit: "Circuit",
    createRoom: "Create room",
    joinRoom: "Join room",
    roomCode: "Room code",
    room: "Room",
    host: "Host",
    shareCode: "Room saved on this device. (Standalone: the code does not sync to other devices.)",
    roomLaps: "Room laps",
    noRoomLaps: "No laps yet. Drive below — your first completed lap is submitted automatically.",
    raceGhost: "Race this ghost",
    racingGhost: "Racing ghost",
    clearGhost: "Clear ghost",
    notFound: "Room not found. Check the code.",
    leaderboard: "Leaderboard — best laps per circuit",
    leaderboardNote:
      "Submitted drive-mode laps (arcade physics on the real outline). Your completed laps below are submitted automatically under your driver name; only your best lap of the session per circuit is sent. Standalone: this leaderboard lives on this device only — laps from other devices do not appear here.",
    noLaps: "No laps submitted for this circuit yet — be the first.",
    driver: "Driver",
    lap: "Lap",
    date: "Date",
    entries: "entries",
    submitted: "Lap submitted",
    rank: "leaderboard rank",
    career: "Career mode — championship season",
    careerNote:
      "An 8-round season against 19 AI benchmark drivers. Each round: drive flying laps on the round circuit, then finish the round — your best lap is ranked against the AI benchmark laps (arcade targets derived from circuit length, not real F1 times) and championship points are awarded (25-18-15-...-1). Progress is saved on this device.",
    round: "Round",
    yourBest: "Your best this round",
    driveRound: "Drive this round",
    finishRound: "Finish round & score points",
    needLap: "Complete at least one timed lap first (cross the start/finish line twice).",
    standings: "Championship standings",
    points: "Points",
    resetSeason: "Reset season",
    seasonDone: "Season complete",
    champion: "Champion",
    you: "You",
    lastResult: "Last round",
    finishedP: "finished P",
    driveTitle: "Drive",
    driveNoteRoom: "Driving in room",
    driveNoteFree: "Free drive — laps go to the leaderboard.",
  },
  my: {
    title: "Game — room၊ leaderboard၊ career",
    asyncNote:
      "သူငယ်ချင်းနဲ့ ပြိုင်နည်း ၂ မျိုး၊ နှစ်မျိုးလုံး free၊ account မလို: (1) အောက်က LIVE P2P — browser နှစ်ခုကြား တိုက်ရိုက် WebRTC connection ဖြင့် real-time တစ်ပြိုင်တည်း ပြိုင်၊ position တွေ live sync ဖြစ်သည်၊ connect လုပ်ဖို့ code ၂ ခု chat ကနေ လဲရမည် (server မလို)။ (2) Async ghost room — သိမ်းထားတဲ့ ghost trace တွေကို အလှည့်ကျ ပြိုင်၊ standalone limit: room/leaderboard/ghost က ဒီ device မှာပဲ ရှိသဖြင့် ghost room code က သူငယ်ချင်း device ဆီ sync မဖြစ်ပါ။",
    yourName: "ကိုယ့် driver နာမည်",
    circuit: "Circuit",
    createRoom: "Room ဖွင့်ရန်",
    joinRoom: "Room ဝင်ရန်",
    roomCode: "Room code",
    room: "Room",
    host: "Host",
    shareCode: "Room ကို ဒီ device မှာပဲ သိမ်းထားသည်။ (Standalone: code က အခြား device များဆီ sync မဖြစ်ပါ။)",
    roomLaps: "Room lap များ",
    noRoomLaps: "Lap မရှိသေးပါ။ အောက်မှာ မောင်းပါ — ပထမ ပြီးတဲ့ lap က အလိုအလျောက် တင်ပေးမည်။",
    raceGhost: "ဒီ ghost ကို ပြိုင်ရန်",
    racingGhost: "ပြိုင်နေသော ghost",
    clearGhost: "Ghost ဖြုတ်ရန်",
    notFound: "Room မတွေ့ပါ။ Code ပြန်စစ်ပါ။",
    leaderboard: "Leaderboard — circuit အလိုက် best lap",
    leaderboardNote:
      "တင်ထားသော drive-mode lap များ (circuit outline အစစ်ပေါ် arcade physics)။ အောက်မှာ ပြီးတဲ့ lap များက ကိုယ့် driver နာမည်ဖြင့် အလိုအလျောက် တင်ပေးသည် — session အတွင်း circuit တစ်ခုချင်းရဲ့ best lap သာ ပို့သည်။ Standalone: ဒီ leaderboard က ဒီ device မှာပဲ ရှိသည် — အခြား device က lap များ ဒီမှာ မပေါ်ပါ။",
    noLaps: "ဒီ circuit အတွက် lap မတင်ရသေးပါ — ပထမဆုံး ဖြစ်လိုက်ပါ။",
    driver: "Driver",
    lap: "Lap",
    date: "ရက်စွဲ",
    entries: "ခု",
    submitted: "Lap တင်ပြီး",
    rank: "leaderboard အဆင့်",
    career: "Career mode — championship season",
    careerNote:
      "AI benchmark driver ၁၉ ယောက်နှင့် ၈ အကျော့ season။ အကျော့တိုင်း: circuit ပေါ် flying lap မောင်း၊ ပြီးရင် round ကို ပိတ်ပါ — ကိုယ့် best lap ကို AI benchmark lap များ (circuit အရှည်မှ တွက်ထားသော arcade target၊ F1 အချိန် အစစ် မဟုတ်ပါ) နှင့် နှိုင်းပြီး championship point (25-18-15-...-1) ပေးသည်။ Progress က ဒီ device မှာ သိမ်းထားသည်။",
    round: "အကျော့",
    yourBest: "ဒီအကျော့ ကိုယ့် best",
    driveRound: "ဒီအကျော့ မောင်းရန်",
    finishRound: "Round ပိတ်ပြီး point ယူရန်",
    needLap: "အရင် timed lap တစ်ပတ် ပြီးအောင် မောင်းပါ (start/finish မျဉ်းကို နှစ်ခါ ဖြတ်ပါ)။",
    standings: "Championship အဆင့်ဇယား",
    points: "အမှတ်",
    resetSeason: "Season အစက ပြန်စ",
    seasonDone: "Season ပြီးဆုံး",
    champion: "Champion",
    you: "ကိုယ်",
    lastResult: "နောက်ဆုံး အကျော့",
    finishedP: "P",
    driveTitle: "မောင်းရန်",
    driveNoteRoom: "Room တွင် မောင်းနေသည်",
    driveNoteFree: "Free drive — lap များ leaderboard သို့ သွားမည်။",
  },
} as const;

function fmtMs(ms: number): string {
  const sec = ms / 1000;
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return m > 0 ? `${m}:${s.toFixed(3).padStart(6, "0")}` : s.toFixed(3);
}
function fmtSec(sec: number | null): string {
  return sec === null ? "—" : fmtMs(sec * 1000);
}

const CIRCUIT_OPTIONS = Object.entries(CIRCUITS)
  .map(([id, o]) => ({ id, name: o.name, lengthM: o.lengthM ?? 5000 }))
  .sort((a, b) => a.name.localeCompare(b.name));

// Career season: 8 rounds on well-known outlines.
const CAREER_ROUNDS = [
  "au-1953", "jp-1962", "mc-1929", "gb-1948",
  "be-1925", "it-1922", "br-1940", "ae-2009",
];
const AI_NAMES = [
  "VER", "NOR", "ANT", "RUS", "LEC", "HAM", "PIA", "HAD", "LAW", "GAS",
  "HUL", "SAI", "LIN", "BOR", "BEA", "COL", "CAM", "PER", "ALO",
];
const CAREER_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

interface CareerState {
  round: number; // next round index 0..8
  points: Record<string, number>;
  history: { round: number; circuit: string; position: number; lap: number }[];
}

function loadCareer(): CareerState {
  try {
    const raw = window.localStorage.getItem("f1-career-v1");
    if (raw) return JSON.parse(raw) as CareerState;
  } catch { /* ignore */ }
  return { round: 0, points: {}, history: [] };
}

/** Deterministic AI benchmark laps for a circuit (arcade targets). */
function aiBenchmarks(circuitId: string): { name: string; lap: number }[] {
  const lengthM = CIRCUITS[circuitId]?.lengthM ?? 5000;
  const base = lengthM / 54; // ~194 km/h average arcade pace
  let seed = [...circuitId].reduce((a, c) => a + c.charCodeAt(0) * 31, 7);
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  return AI_NAMES.map((name, i) => ({
    name,
    lap: base * (0.965 + i * 0.0045 + rand() * 0.006),
  })).sort((a, b) => a.lap - b.lap);
}


// ---- Live P2P race (WebRTC, manual code exchange, free/no signup) ----
function P2PPanel({ lang, circuitId, onCircuit, remoteRef, sendRef }: {
  lang: Lang;
  circuitId: string;
  onCircuit: (id: string) => void;
  remoteRef: { current: RemoteCarState | null };
  sendRef: { current: ((s: RemoteCarState) => void) | null };
}) {
  const my = lang === "my";
  const p2pRef = useRef<P2PRace | null>(null);
  const [status, setStatus] = useState<P2PStatus>("idle");
  const [detail, setDetail] = useState("");
  const [myCode, setMyCode] = useState("");
  const [theirCode, setTheirCode] = useState("");
  const [remoteName, setRemoteName] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!p2pRef.current) p2pRef.current = new P2PRace();
  const p2p = p2pRef.current;
  useEffect(() => {
    p2p.onStatus = (s, d) => { setStatus(s); setDetail(d ?? ""); };
    p2p.onRemote = (s: PeerState) => {
      remoteRef.current = { ...s };
      setRemoteName(s.name);
      if (s.circuitId && s.circuitId !== circuitId) onCircuit(s.circuitId);
    };
    sendRef.current = (s) => p2p.sendState({ ...s, number: s.number ?? "" });
    return () => { sendRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [circuitId]);
  useEffect(() => () => { p2p.close(); remoteRef.current = null; }, [p2p, remoteRef]);
  const run = async (fn: () => Promise<string | void>) => {
    setBusy(true);
    try {
      const code = await fn();
      if (typeof code === "string") setMyCode(code);
    } catch (e) {
      setStatus("error");
      setDetail(e instanceof Error ? e.message : String(e));
    } finally { setBusy(false); }
  };
  const statusText = status === "connected"
    ? (my ? `ချိတ်ဆက်ပြီး — ${remoteName ?? "ပြိုင်ဘက်"} နဲ့ live ပြိုင်နေသည်။ အောက်မှာ မောင်း!` : `Connected — racing live vs ${remoteName ?? "your rival"}. Drive below!`)
    : status === "offer-ready" ? (my ? "Offer code ကို သူငယ်ချင်းဆီ ပို့ပါ၊ သူ့ answer code ပြန်ရရင် အောက်မှာ paste လုပ်ပါ။" : "Send this offer code to your friend; paste their answer code back below.")
    : status === "answer-ready" ? (my ? "Answer code ကို host ဆီ ပြန်ပို့ပါ — သူ paste လုပ်တာနဲ့ ချိတ်မည်။" : "Send this answer code back to the host — you connect when they paste it.")
    : status === "connecting" ? (my ? "ချိတ်ဆက်နေသည်…" : "Connecting…")
    : status === "error" ? detail
    : status === "closed" ? (my ? "Connection ပိတ်သွားပြီ။" : "Connection closed.")
    : (my ? "Host အဖြစ် offer code ဖွင့်ပါ၊ သို့မဟုတ် သူငယ်ချင်းရဲ့ offer code paste လုပ်ပါ။" : "Create an offer code as host, or paste a friend's offer code to join.");
  return (
    <div className="rule-strong mt-5 px-3 py-4" style={{ background: "var(--panel)" }} aria-label="Live P2P race">
      <h4 className="serif text-xl font-bold">{my ? "Live P2P race — real-time (free, account မလို)" : "Live P2P race — real-time (free, no signup)"}</h4>
      <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">
        {my
          ? "Browser နှစ်ခုကြား တိုက်ရိုက် WebRTC data channel — position တွေ live sync ဖြစ်သည်၊ paid server မလို။ Signalling က code လဲလှယ်ခြင်း ဖြစ်သည် (Messenger စသည်ဖြင့် ပို့နိုင်သည်)။ STUN က free public server သုံးသည်၊ TURN relay မရှိသဖြင့် strict NAT တချို့ ချိတ်မရနိုင်ပါ — အဲဒီအခါ network ပြောင်းစမ်းပါ။ နှစ်ယောက်လုံး circuit တစ်ခုတည်း ရွေးထားပါ (remote circuit ကို အလိုအလျောက် လိုက်ပြောင်းပေးသည်)။"
          : "Direct WebRTC data channel between the two browsers — positions sync live, no paid server. Signalling is manual code exchange (send the codes by any chat). Free public STUN is used; there is no TURN relay, so some strict-NAT pairs may fail — try another network then. Both drivers use the same circuit (yours auto-switches to the remote driver's circuit)."}
      </p>
      <p className="mt-2 font-bold" role="status" style={{ color: status === "connected" ? "var(--good)" : status === "error" ? "var(--accent)" : undefined }}>{statusText}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="driver-toggle font-bold" disabled={busy} onClick={() => void run(() => p2p.createOffer())}>
          {my ? "၁။ Host — offer code ဖွင့်" : "1. Host — create offer code"}
        </button>
        <button type="button" className="driver-toggle font-bold" disabled={busy || theirCode.trim().length < 10} onClick={() => void run(() => p2p.acceptOffer(theirCode))}>
          {my ? "Join — offer paste ပြီး answer ယူ" : "Join — paste offer, get answer"}
        </button>
        <button type="button" className="driver-toggle font-bold" disabled={busy || theirCode.trim().length < 10} onClick={() => void run(() => p2p.acceptAnswer(theirCode))}>
          {my ? "၂။ Host — answer paste ပြီး ချိတ်" : "2. Host — paste answer & connect"}
        </button>
        {status !== "idle" && (
          <button type="button" className="text-link font-bold" onClick={() => { p2p.close(); remoteRef.current = null; setMyCode(""); setRemoteName(null); }}>
            {my ? "ဖြုတ်ရန်" : "Disconnect"}
          </button>
        )}
      </div>
      {myCode && (
        <label className="mt-3 flex flex-col">
          <span className="eyebrow">{my ? "ကိုယ့် code (copy ပြီး ပို့ပါ)" : "Your code (copy & send)"}</span>
          <textarea className="tnum w-full border p-2 text-xs" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }} rows={3} readOnly value={myCode} aria-label="Your P2P code" onFocus={(e) => e.currentTarget.select()} />
          <button type="button" className="text-link mt-1 self-start font-bold" onClick={() => { void navigator.clipboard?.writeText(myCode).catch(() => undefined); }}>
            {my ? "Code copy" : "Copy code"}
          </button>
        </label>
      )}
      <label className="mt-3 flex flex-col">
        <span className="eyebrow">{my ? "သူငယ်ချင်းရဲ့ code paste" : "Paste friend's code"}</span>
        <textarea className="tnum w-full border p-2 text-xs" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }} rows={3} value={theirCode} onChange={(e) => setTheirCode(e.target.value)} aria-label="Friend's P2P code" placeholder="F1P2P1.…" />
      </label>
    </div>
  );
}

// ---- Save-code sync (no signup) ----
function SaveCodePanel({ lang }: { lang: Lang }) {
  const my = lang === "my";
  const [code, setCode] = useState("");
  const [importText, setImportText] = useState("");
  const [msg, setMsg] = useState("");
  const summaryText = (s: ReturnType<typeof inspectSaveCode>) =>
    `${s.laps} laps · ${s.rooms} rooms · career round ${s.careerRound ?? "—"} · career pts ${s.careerPoints ?? "—"} · ${s.carTeam ?? "—"} · ${s.driverName ?? "—"}`;
  return (
    <div className="mt-5 border px-3 py-4" style={{ borderColor: "var(--border)", background: "var(--panel)" }} aria-label="Save code sync">
      <h4 className="serif text-xl font-bold">{my ? "Save code sync — account မလိုဘဲ device လဲ" : "Save-code sync — move devices, no signup"}</h4>
      <p className="mt-1 max-w-3xl text-sm text-[var(--dim)]">
        {my
          ? "Leaderboard lap၊ room၊ career၊ custom car၊ driver နာမည် အကုန်ကို code တစ်ခုထဲ ထုပ်ပေးသည်။ တခြား device/browser မှာ paste လုပ်ရင် ပြန်ရမည်။ Cloud/account မရှိပါ — code ကိုယ်တိုင်က sync ဖြစ်သည်၊ code ရတဲ့သူက save ကို သုံးနိုင်သဖြင့် ကိုယ်ပိုင်သာ ထားပါ။"
          : "Packs leaderboard laps, rooms, career, custom car and driver name into one code. Paste it on another device/browser to restore. No cloud or account — the code itself is the sync, so keep it private: anyone with the code can load your save."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="driver-toggle font-bold" onClick={() => {
          const { code: c, summary } = collectSave();
          setCode(c);
          setMsg((my ? "Save code ထုတ်ပြီး: " : "Save code created: ") + summaryText(summary));
        }}>
          {my ? "Save code ထုတ်" : "Create save code"}
        </button>
        <button type="button" className="driver-toggle font-bold" disabled={importText.trim().length < 10} onClick={() => {
          try {
            const s = applySaveCode(importText);
            setMsg((my ? "Import ပြီးပြီ — page reload လုပ်မည်: " : "Imported — reloading: ") + summaryText(s));
            window.setTimeout(() => window.location.reload(), 900);
          } catch (e) {
            setMsg(e instanceof Error ? e.message : String(e));
          }
        }}>
          {my ? "Save code import" : "Import save code"}
        </button>
      </div>
      {msg && <p className="mt-2 font-bold" role="status">{msg}</p>}
      {code && (
        <label className="mt-3 flex flex-col">
          <span className="eyebrow">{my ? "ကိုယ့် save code" : "Your save code"}</span>
          <textarea className="tnum w-full border p-2 text-xs" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }} rows={4} readOnly value={code} aria-label="Your save code" onFocus={(e) => e.currentTarget.select()} />
          <button type="button" className="text-link mt-1 self-start font-bold" onClick={() => { void navigator.clipboard?.writeText(code).catch(() => undefined); }}>
            {my ? "Code copy" : "Copy code"}
          </button>
        </label>
      )}
      <label className="mt-3 flex flex-col">
        <span className="eyebrow">{my ? "Save code paste" : "Paste save code"}</span>
        <textarea className="tnum w-full border p-2 text-xs" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }} rows={4} value={importText} onChange={(e) => setImportText(e.target.value)} aria-label="Paste save code" placeholder="F1SAVE1.…" />
      </label>
    </div>
  );
}

export function GameTab({ race, lang }: { race?: RaceData | null; lang: Lang }) {
  const t = G[lang];
  const queryClient = useQueryClient();
  const [name, setNameState] = useState(() => {
    try { return window.localStorage.getItem("f1-driver-name") ?? "Ko Han"; } catch { return "Ko Han"; }
  });
  const setName = (v: string) => {
    setNameState(v);
    try { window.localStorage.setItem("f1-driver-name", v); } catch { /* ignore */ }
  };
  const [circuitId, setCircuitId] = useState("ae-2009");
  const [joinCode, setJoinCode] = useState("");
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [rival, setRival] = useState<RivalGhost | null>(null);
  const [driveCircuit, setDriveCircuit] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const bestSubmittedRef = useRef<Record<string, number>>({});
  const remoteRef = useRef<RemoteCarState | null>(null);
  const sendRef = useRef<((s: RemoteCarState) => void) | null>(null);

  const [career, setCareer] = useState<CareerState>(loadCareer);
  const [careerBest, setCareerBest] = useState<number | null>(null);
  const [careerMsg, setCareerMsg] = useState<string | null>(null);
  const saveCareer = (next: CareerState) => {
    setCareer(next);
    try { window.localStorage.setItem("f1-career-v1", JSON.stringify(next)); } catch { /* ignore */ }
  };
  const careerCircuit = CAREER_ROUNDS[Math.min(career.round, CAREER_ROUNDS.length - 1)] ?? "ae-2009";
  const careerDone = career.round >= CAREER_ROUNDS.length;

  const roomQ = useQuery({
    queryKey: ["room", roomCode],
    queryFn: () => api.getRoom({ code: roomCode ?? "" }),
    enabled: Boolean(roomCode),
  });
  const boardQ = useQuery({
    queryKey: ["leaderboard", circuitId],
    queryFn: () => api.getLeaderboard({ circuitId }),
  });

  const createRoom = useMutation({
    mutationFn: () =>
      api.createRoom({
        circuitId,
        circuitName: CIRCUITS[circuitId]?.name ?? circuitId,
        hostName: name.trim() || "Ko Han",
      }),
    onSuccess: (r) => {
      setRoomCode(r.code);
      setDriveCircuit(r.circuitId);
      setRival(null);
      setStatus(`${t.room} ${r.code} — ${t.shareCode}`);
    },
    onError: (e) => setStatus(e instanceof Error ? e.message : String(e)),
  });
  const joinRoom = useMutation({
    mutationFn: () => api.getRoom({ code: joinCode.trim().toUpperCase() }),
    onSuccess: (r) => {
      if (!r.found) {
        setStatus(t.notFound);
        return;
      }
      setRoomCode(r.code);
      setDriveCircuit(r.circuitId);
      if (r.circuitId) setCircuitId(r.circuitId);
      setStatus(`${t.room} ${r.code} — ${r.circuitName} · ${t.host}: ${r.hostName}`);
    },
    onError: (e) => setStatus(e instanceof Error ? e.message : String(e)),
  });
  const submit = useMutation({
    mutationFn: (lap: CompletedLap) =>
      api.submitLap({
        circuitId: lap.outlineId,
        circuitName: lap.circuitName,
        driverName: name.trim() || "Ko Han",
        lapMs: Math.round(lap.lapTime * 1000),
        roomCode,
        trace: JSON.stringify(lap.samples),
      }),
    onSuccess: (r, lap) => {
      setStatus(`${t.submitted}: ${fmtSec(lap.lapTime)} · ${t.rank} #${r.rank} (${lap.circuitName})`);
      void queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
      void queryClient.invalidateQueries({ queryKey: ["room"] });
    },
    onError: (e) => setStatus(e instanceof Error ? e.message : String(e)),
  });

  const onLapComplete = (lap: CompletedLap) => {
    // Career round best tracking
    if (!careerDone && lap.outlineId === careerCircuit && driveCircuit === careerCircuit) {
      setCareerBest((prev) => (prev === null || lap.lapTime < prev ? lap.lapTime : prev));
    }
    const prevBest = bestSubmittedRef.current[lap.outlineId];
    if (prevBest === undefined || lap.lapTime < prevBest) {
      bestSubmittedRef.current[lap.outlineId] = lap.lapTime;
      submit.mutate(lap);
    }
  };

  const finishCareerRound = () => {
    if (careerBest === null) {
      setCareerMsg(t.needLap);
      return;
    }
    const ai = aiBenchmarks(careerCircuit);
    const field = [...ai, { name: "__YOU__", lap: careerBest }].sort((a, b) => a.lap - b.lap);
    const points = { ...career.points };
    let position = 0;
    field.forEach((entry, i) => {
      const pts = CAREER_POINTS[i] ?? 0;
      if (entry.name === "__YOU__") {
        position = i + 1;
        points["__YOU__"] = (points["__YOU__"] ?? 0) + pts;
      } else {
        points[entry.name] = (points[entry.name] ?? 0) + pts;
      }
    });
    const next: CareerState = {
      round: career.round + 1,
      points,
      history: [
        ...career.history,
        {
          round: career.round + 1,
          circuit: CIRCUITS[careerCircuit]?.name ?? careerCircuit,
          position,
          lap: careerBest,
        },
      ],
    };
    saveCareer(next);
    setCareerBest(null);
    setCareerMsg(
      `${t.lastResult}: ${CIRCUITS[careerCircuit]?.name} — ${t.finishedP}${position} (${fmtSec(careerBest)}, +${CAREER_POINTS[position - 1] ?? 0} pts)`,
    );
    const nextCircuit = CAREER_ROUNDS[next.round];
    if (nextCircuit) setDriveCircuit(nextCircuit);
  };

  const standings = useMemo(() => {
    const rows = [...AI_NAMES, "__YOU__"].map((n) => ({
      name: n === "__YOU__" ? `${name || "Ko Han"} (${t.you})` : n,
      points: career.points[n] ?? 0,
      you: n === "__YOU__",
    }));
    return rows.sort((a, b) => b.points - a.points);
  }, [career.points, name, t.you]);

  const room = roomQ.data;

  return (
    <div className="space-y-12">
      <section>
        <h3 className="serif text-2xl font-bold">{t.title}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.asyncNote}</p>
        <P2PPanel
          lang={lang}
          circuitId={driveCircuit ?? circuitId}
          onCircuit={(id) => { setCircuitId(id); setDriveCircuit(id); }}
          remoteRef={remoteRef}
          sendRef={sendRef}
        />
        <SaveCodePanel lang={lang} />

        <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="flex flex-col">
            <span className="eyebrow">{t.yourName}</span>
            <input
              maxLength={40}
              className="w-44 border-b-2 bg-transparent px-0.5 py-1.5 font-bold outline-none" style={{ borderColor: "var(--border)", color: "var(--text)", minHeight: 44 }}
              aria-label={t.yourName}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="flex flex-col">
            <span className="eyebrow">{t.circuit}</span>
            <select
              className="u-select font-bold"
              aria-label={t.circuit}
              value={circuitId}
              onChange={(e) => {
                setCircuitId(e.target.value);
                setDriveCircuit(e.target.value);
              }}
            >
              {CIRCUIT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="driver-toggle font-bold"
            disabled={createRoom.isPending}
            onClick={() => createRoom.mutate()}
          >
            {t.createRoom}
          </button>
          <label className="flex flex-col">
            <span className="eyebrow">{t.roomCode}</span>
            <input
              maxLength={12}
              className="tnum w-32 border-b-2 bg-transparent px-0.5 py-1.5 font-bold uppercase outline-none" style={{ borderColor: "var(--border)", color: "var(--text)", minHeight: 44 }}
              aria-label={t.roomCode}
              placeholder="ABC123"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            />
          </label>
          <button
            type="button"
            className="driver-toggle font-bold"
            disabled={joinRoom.isPending || joinCode.trim().length < 4}
            onClick={() => joinRoom.mutate()}
          >
            {t.joinRoom}
          </button>
        </div>
        {status && (
          <p className="mt-3 border px-3 py-2 font-bold" style={{ borderColor: "var(--border)", background: "var(--panel)" }} role="status">
            {status}
          </p>
        )}

        {roomCode && room?.found && (
          <div className="rule-strong mt-5 px-3 py-4" style={{ background: "var(--panel)" }}>
            <p className="serif text-2xl font-bold">
              {t.room} <span className="tnum" style={{ color: "var(--accent)" }}>{room.code}</span>
              <span className="ml-3 text-lg text-[var(--dim)]">{room.circuitName} · {t.host}: {room.hostName}</span>
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">{t.shareCode}</p>
            <h4 className="eyebrow mt-4">{t.roomLaps}</h4>
            {room.laps.length === 0 ? (
              <p className="mt-2 text-[var(--dim)]">{t.noRoomLaps}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="timing-table mt-1 text-sm sm:text-base">
                  <thead>
                    <tr><th>#</th><th>{t.driver}</th><th className="text-right">{t.lap}</th><th /></tr>
                  </thead>
                  <tbody>
                    {room.laps.map((l, i) => (
                      <tr key={l.id}>
                        <td className="tnum text-[var(--dim)]">{i + 1}</td>
                        <td className="font-bold">{l.driverName}</td>
                        <td className="tnum text-right font-bold">{fmtMs(l.lapMs)}</td>
                        <td className="text-right">
                          {l.trace && (
                            <button
                              type="button"
                              className="text-link font-bold"
                              aria-label={`${t.raceGhost}: ${l.driverName} ${fmtMs(l.lapMs)}`}
                              onClick={() => {
                                try {
                                  const samples = JSON.parse(l.trace as string) as RivalGhost["samples"];
                                  setRival({ name: l.driverName, best: l.lapMs / 1000, samples });
                                  if (room.circuitId) setDriveCircuit(room.circuitId);
                                } catch { /* bad trace */ }
                              }}
                            >
                              {t.raceGhost}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {rival && (
              <p className="mt-2">
                <span className="font-bold" style={{ color: "#ffd12e" }}>
                  {t.racingGhost}: {rival.name} ({fmtSec(rival.best)})
                </span>
                <button type="button" className="text-link ml-3" onClick={() => setRival(null)}>
                  {t.clearGhost}
                </button>
              </p>
            )}
          </div>
        )}
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.leaderboard}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.leaderboardNote}</p>
        {boardQ.data && boardQ.data.circuits.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {boardQ.data.circuits.map((c) => (
              <button
                key={c.circuitId}
                type="button"
                className="driver-toggle"
                aria-pressed={circuitId === c.circuitId}
                aria-label={`${c.circuitName} leaderboard, ${c.entries} ${t.entries}, best ${fmtMs(c.bestMs)} by ${c.bestDriver}`}
                onClick={() => {
                  setCircuitId(c.circuitId);
                  setDriveCircuit(c.circuitId);
                }}
              >
                {c.circuitName} · <span className="tnum">{fmtMs(c.bestMs)}</span> {c.bestDriver} ({c.entries})
              </button>
            ))}
          </div>
        )}
        <p className="eyebrow mt-4">{CIRCUITS[circuitId]?.name ?? circuitId}</p>
        {boardQ.isPending && <p className="py-4 text-[var(--dim)]">…</p>}
        {boardQ.data && boardQ.data.laps.length === 0 && (
          <p className="py-4 text-[var(--dim)]">{t.noLaps}</p>
        )}
        {boardQ.data && boardQ.data.laps.length > 0 && (
          <div className="overflow-x-auto">
            <table className="timing-table mt-1 text-sm sm:text-base">
              <thead>
                <tr>
                  <th>#</th><th>{t.driver}</th>
                  <th className="text-right">{t.lap}</th>
                  <th className="text-right">{t.room}</th>
                  <th className="text-right">{t.date}</th>
                </tr>
              </thead>
              <tbody>
                {boardQ.data.laps.map((l, i) => (
                  <tr key={l.id} style={i === 0 ? { background: "var(--panel-2)" } : undefined}>
                    <td className="tnum text-[var(--dim)]">{i + 1}</td>
                    <td className="font-bold">{l.driverName}</td>
                    <td className="tnum text-right font-bold">{fmtMs(l.lapMs)}</td>
                    <td className="tnum text-right text-[var(--dim)]">{l.roomCode ?? "—"}</td>
                    <td className="tnum text-right text-[var(--dim)]">{l.createdAt.slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h3 className="serif text-2xl font-bold">{t.career}</h3>
        <p className="mt-2 max-w-3xl text-[var(--dim)]">{t.careerNote}</p>
        {careerDone ? (
          <p className="mt-3 text-lg font-bold">
            {t.seasonDone} — {t.champion}: {standings[0]?.name} ({standings[0]?.points} pts)
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="serif text-xl font-bold">
              {t.round} {career.round + 1} / {CAREER_ROUNDS.length} — {CIRCUITS[careerCircuit]?.name}
            </span>
            <span className="tnum">
              <span className="eyebrow mr-2">{t.yourBest}</span>
              <span className="font-bold">{fmtSec(careerBest)}</span>
            </span>
            <button
              type="button"
              className="driver-toggle font-bold"
              onClick={() => {
                setDriveCircuit(careerCircuit);
                setCircuitId(careerCircuit);
              }}
            >
              {t.driveRound}
            </button>
            <button type="button" className="driver-toggle font-bold" onClick={finishCareerRound}>
              {t.finishRound}
            </button>
          </div>
        )}
        {careerMsg && <p className="mt-2 font-bold" role="status">{careerMsg}</p>}
        {career.history.length > 0 && (
          <p className="tnum mt-2 text-sm text-[var(--dim)]">
            {career.history.map((h) => `R${h.round} ${h.circuit}: P${h.position} (${fmtSec(h.lap)})`).join(" · ")}
          </p>
        )}
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div className="overflow-x-auto">
            <table className="timing-table text-sm sm:text-base">
              <thead>
                <tr><th>#</th><th>{t.driver}</th><th className="text-right">{t.points}</th></tr>
              </thead>
              <tbody>
                {standings.map((r, i) => (
                  <tr key={r.name} style={r.you ? { background: "var(--panel-2)" } : undefined}>
                    <td className="tnum text-[var(--dim)]">{i + 1}</td>
                    <td className={r.you ? "font-bold" : undefined}>{r.name}</td>
                    <td className="tnum text-right font-bold">{r.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <p className="eyebrow">{t.round} {Math.min(career.round + 1, CAREER_ROUNDS.length)} AI benchmark laps</p>
            <p className="tnum mt-2 text-sm text-[var(--dim)]">
              {aiBenchmarks(careerCircuit)
                .slice(0, 5)
                .map((a) => `${a.name} ${fmtSec(a.lap)}`)
                .join(" · ")}
              {" · …"}
            </p>
            <button
              type="button"
              className="text-link mt-4 font-bold"
              onClick={() => {
                saveCareer({ round: 0, points: {}, history: [] });
                setCareerBest(null);
                setCareerMsg(null);
              }}
            >
              {t.resetSeason}
            </button>
          </div>
        </div>
      </section>

      <section className="rule pt-5">
        <h3 className="serif text-2xl font-bold">{t.driveTitle}</h3>
        <p className="mt-1 text-[var(--dim)]">
          {roomCode ? `${t.driveNoteRoom} ${roomCode}.` : t.driveNoteFree}
        </p>
        <div className="mt-4">
          <DriveMode
            race={race}
            lang={lang}
            forceOutlineId={driveCircuit}
            rivalGhost={rival}
            onLapComplete={onLapComplete}
            remoteRef={remoteRef}
            onLocalState={(s) => sendRef.current?.(s)}
          />
        </div>
      </section>
    </div>
  );
}
