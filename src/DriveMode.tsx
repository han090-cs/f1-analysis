// Drive mode: arcade driving on the real circuit outline (bacinger/
// f1-circuits, MIT). Own-drawn top-down F1 car, customizable livery.
// Physics is an arcade model (acceleration, braking, grip, off-track
// slowdown) — not real telemetry or a real car simulation.
import { useEffect, useMemo, useRef, useState } from "react";
import { CIRCUITS } from "./circuits-data";
import { EngineSound, gearAndRpm } from "./audio";
import { CIRCUIT_OUTLINE, type Lang, type RaceData } from "./lib";

const D = {
  en: {
    title: "Drive",
    note: "Arcade driving simulation on the real circuit shape — not real telemetry or real car physics. Keyboard: WASD / arrow keys. On a phone use the on-screen pedals and steering. Cross the start/finish line to start the lap timer.",
    circuit: "Circuit",
    speed: "Speed",
    gear: "Gear",
    rpm: "RPM",
    lap: "Lap",
    currentLap: "Current lap",
    lastLap: "Last lap",
    bestLap: "Best lap",
    sector: "Sector",
    offTrack: "OFF TRACK",
    onTrack: "On track",
    crossLine: "Cross the line to start timing",
    resetCar: "Reset to track",
    restartLap: "Back to start",
    cameraFollow: "Follow cam",
    cameraFull: "Full track",
    zoom: "Zoom",
    sound: "Engine sound",
    soundOn: "On",
    soundOff: "Off",
    throttle: "Throttle",
    brake: "Brake",
    steerLeft: "Steer left",
    steerRight: "Steer right",
    customTitle: "Your car",
    customNote: "Design your own car — this is the car you drive. Saved on this device.",
    bodyColour: "Body colour",
    stripeColour: "Livery stripe",
    wingColour: "Wing colour",
    wingStyle: "Rear wing style",
    wingStandard: "Standard",
    wingHigh: "High downforce",
    wingLow: "Low drag",
    number: "Driver number",
    teamName: "Team / car name",
    credit: "Circuit outlines: bacinger/f1-circuits (MIT licence)",
    length: "Length",
  },
  my: {
    title: "မောင်းရန် (Drive)",
    note: "Circuit ပုံစံ အစစ်ပေါ်တွင် arcade မောင်းနှင်မှု simulation ဖြစ်သည် — telemetry အစစ် သို့မဟုတ် ကား physics အစစ် မဟုတ်ပါ။ Keyboard: WASD / arrow keys။ ဖုန်းတွင် screen ပေါ်က pedal နှင့် steering ကို သုံးပါ။ Lap timer စရန် start/finish မျဉ်းကို ဖြတ်ပါ။",
    circuit: "Circuit",
    speed: "အရှိန်",
    gear: "Gear",
    rpm: "RPM",
    lap: "Lap",
    currentLap: "လက်ရှိ lap",
    lastLap: "နောက်ဆုံး lap",
    bestLap: "အကောင်းဆုံး lap",
    sector: "Sector",
    offTrack: "TRACK ပြင်ပ",
    onTrack: "Track ပေါ်တွင်",
    crossLine: "Timer စရန် မျဉ်းကို ဖြတ်ပါ",
    resetCar: "Track ပေါ် ပြန်ထား",
    restartLap: "အစသို့ ပြန်သွား",
    cameraFollow: "ကားကို လိုက်ကြည့်",
    cameraFull: "ကွင်းတစ်ခုလုံး",
    zoom: "Zoom",
    sound: "Engine အသံ",
    soundOn: "ဖွင့်ထား",
    soundOff: "ပိတ်ထား",
    throttle: "Throttle",
    brake: "Brake",
    steerLeft: "ဘယ် ကွေ့",
    steerRight: "ညာ ကွေ့",
    customTitle: "ကိုယ့်ကား",
    customNote: "ကိုယ်ပိုင် ကားပုံစံ ဆင်ပါ — ဒီကားနဲ့ပဲ မောင်းရမည်။ ဒီ device မှာ သိမ်းထားသည်။",
    bodyColour: "ကားကိုယ်ထည် အရောင်",
    stripeColour: "Livery stripe အရောင်",
    wingColour: "Wing အရောင်",
    wingStyle: "Rear wing ပုံစံ",
    wingStandard: "ပုံမှန်",
    wingHigh: "High downforce",
    wingLow: "Low drag",
    number: "Driver နံပါတ်",
    teamName: "အသင်း / ကား နာမည်",
    credit: "Circuit ပုံစံ: bacinger/f1-circuits (MIT licence)",
    length: "အရှည်",
  },
} as const;

type WingStyle = "standard" | "high" | "low";
interface CarDesign {
  body: string;
  stripe: string;
  wing: string;
  wingStyle: WingStyle;
  number: string;
  team: string;
}
const DEFAULT_CAR: CarDesign = {
  body: "#e10600",
  stripe: "#f2f0ea",
  wing: "#16161d",
  wingStyle: "standard",
  number: "90",
  team: "HanSis Racing",
};
const SWATCHES = ["#e10600", "#3671c6", "#27a79c", "#f47600", "#ffd12e", "#229971", "#f2f0ea", "#16161d", "#7a1fa2", "#e87ab0"];

/** Own-drawn top-down F1 car. Local coords: x forward, metres, origin centre. */
export function CarShape({ design }: { design: CarDesign }) {
  const { body, stripe, wing, wingStyle, number } = design;
  const tyre = "#111114";
  const carbon = "#23232b";
  const rearWingW = wingStyle === "high" ? 1.15 : wingStyle === "low" ? 0.8 : 1.0;
  const rearWingDepth = wingStyle === "high" ? 0.55 : wingStyle === "low" ? 0.3 : 0.42;
  return (
    <g>
      {/* floor */}
      <path d="M -2.5 -0.62 L 1.1 -0.62 L 1.9 -0.3 L 1.9 0.3 L 1.1 0.62 L -2.5 0.62 Z" fill={carbon} />
      {/* rear tyres */}
      <rect x={-2.45} y={-1.02} width={0.72} height={0.46} rx={0.1} fill={tyre} />
      <rect x={-2.45} y={0.56} width={0.72} height={0.46} rx={0.1} fill={tyre} />
      {/* front tyres */}
      <rect x={1.55} y={-1.0} width={0.66} height={0.42} rx={0.1} fill={tyre} />
      <rect x={1.55} y={0.58} width={0.66} height={0.42} rx={0.1} fill={tyre} />
      {/* sidepods */}
      <path d="M -1.7 -0.78 L 0.55 -0.78 L 1.05 -0.42 L 0.7 -0.3 L -1.5 -0.3 Z" fill={body} />
      <path d="M -1.7 0.78 L 0.55 0.78 L 1.05 0.42 L 0.7 0.3 L -1.5 0.3 Z" fill={body} />
      {/* engine cover + airbox */}
      <path d="M -2.45 -0.3 L -0.2 -0.34 L 0.75 -0.2 L 0.75 0.2 L -0.2 0.34 L -2.45 0.3 Z" fill={body} />
      <ellipse cx={-0.25} cy={0} rx={0.42} ry={0.17} fill={carbon} />
      {/* shark fin */}
      <path d="M -2.45 -0.05 L -0.55 -0.05 L -0.55 0.05 L -2.45 0.05 Z" fill={stripe} />
      {/* cockpit + halo */}
      <ellipse cx={0.55} cy={0} rx={0.62} ry={0.3} fill={carbon} />
      <path d="M 0.05 -0.3 Q 0.75 -0.42 1.15 0 Q 0.75 0.42 0.05 0.3" fill="none" stroke={carbon} strokeWidth={0.11} />
      <circle cx={0.5} cy={0} r={0.19} fill={stripe} />
      {/* nose */}
      <path d="M 0.9 -0.22 L 2.55 -0.09 L 2.75 0 L 2.55 0.09 L 0.9 0.22 Z" fill={body} />
      <path d="M 0.95 -0.07 L 2.6 -0.035 L 2.6 0.035 L 0.95 0.07 Z" fill={stripe} />
      {/* front wing */}
      <rect x={2.45} y={-1.0} width={0.38} height={2.0} rx={0.06} fill={wing} />
      <rect x={2.45} y={-1.0} width={0.14} height={2.0} fill={stripe} opacity={0.85} />
      {/* rear wing */}
      <rect x={-2.85} y={-rearWingW} width={rearWingDepth} height={rearWingW * 2} rx={0.05} fill={wing} />
      <rect x={-2.85} y={-rearWingW} width={0.13} height={rearWingW * 2} fill={stripe} opacity={0.85} />
      <rect x={-2.5} y={-0.07} width={0.35} height={0.14} fill={carbon} />
      {/* number */}
      <text
        x={-1.45}
        y={0.16}
        textAnchor="middle"
        fontSize={0.52}
        fontWeight={700}
        fill={stripe}
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        {number}
      </text>
    </g>
  );
}

interface Geom {
  pts: [number, number][]; // metres
  cum: number[]; // cumulative metres at each sample
  total: number;
  lengthM: number;
  bounds: { minX: number; minY: number; w: number; h: number };
  path: string;
  name: string;
}
const SAMPLES = 900;
const ROAD_HALF = 7.5; // metres

function buildGeom(outlineId: string): Geom | null {
  const outline = CIRCUITS[outlineId];
  if (!outline) return null;
  const raw = outline.pts;
  const segLen: number[] = [];
  let totalRaw = 0;
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i] as [number, number];
    const b = raw[(i + 1) % raw.length] as [number, number];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segLen.push(d);
    totalRaw += d;
  }
  const lengthM = outline.lengthM ?? 5000;
  const scale = lengthM / totalRaw; // metres per outline unit
  const pts: [number, number][] = [];
  let seg = 0;
  let segStart = 0;
  for (let i = 0; i < SAMPLES; i++) {
    const target = (i / SAMPLES) * totalRaw;
    while (seg < raw.length - 1 && segStart + (segLen[seg] ?? 0) < target) {
      segStart += segLen[seg] ?? 0;
      seg++;
    }
    const a = raw[seg] as [number, number];
    const b = raw[(seg + 1) % raw.length] as [number, number];
    const d = segLen[seg] ?? 1;
    const f = d === 0 ? 0 : (target - segStart) / d;
    pts.push([(a[0] + (b[0] - a[0]) * f) * scale, (a[1] + (b[1] - a[1]) * f) * scale]);
  }
  const cum: number[] = [0];
  for (let i = 1; i <= SAMPLES; i++) {
    const a = pts[i - 1] as [number, number];
    const b = pts[i % SAMPLES] as [number, number];
    cum.push((cum[i - 1] ?? 0) + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 60;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  return {
    pts,
    cum,
    total: cum[SAMPLES] ?? lengthM,
    lengthM,
    bounds: { minX, minY, w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2 },
    path: pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z",
    name: outline.name,
  };
}

function pointAtArc(geom: Geom, arc: number): { x: number; y: number; heading: number } {
  const pos = (((arc % 1) + 1) % 1) * SAMPLES;
  const i = Math.floor(pos) % SAMPLES;
  const j = (i + 1) % SAMPLES;
  const f = pos - Math.floor(pos);
  const a = geom.pts[i] as [number, number];
  const b = geom.pts[j] as [number, number];
  return {
    x: a[0] + (b[0] - a[0]) * f,
    y: a[1] + (b[1] - a[1]) * f,
    heading: Math.atan2(b[1] - a[1], b[0] - a[0]),
  };
}

function fmtTime(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return "—";
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return m > 0 ? `${m}:${s.toFixed(3).padStart(6, "0")}` : s.toFixed(3);
}

interface CarState {
  x: number; y: number; heading: number; vx: number; vy: number;
  steer: number; arc: number; nearest: number; offTrack: boolean;
  lapStart: number | null; sectorStart: number | null; sector: number;
  lastLap: number | null; bestLap: number | null;
  sectors: (number | null)[]; lapCount: number;
}

export function DriveMode({ race, lang }: { race: RaceData; lang: Lang }) {
  const t = D[lang];
  const circuitOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const [circuitId, outlineId] of Object.entries(CIRCUIT_OUTLINE)) {
      const o = CIRCUITS[outlineId];
      if (o && !seen.has(outlineId)) seen.set(outlineId, `${o.name} (${circuitId.replace(/_/g, " ")})`);
    }
    return [...seen.entries()].map(([id, label]) => ({ id, label })).sort((a, b) => a.label.localeCompare(b.label));
  }, []);
  const defaultOutline = CIRCUIT_OUTLINE[race.race.circuitId] ?? "ae-2009";
  const [outlineId, setOutlineId] = useState(defaultOutline);
  const geom = useMemo(() => buildGeom(outlineId), [outlineId]);

  const [design, setDesign] = useState<CarDesign>(() => {
    try {
      const saved = window.localStorage.getItem("f1-custom-car");
      if (saved) return { ...DEFAULT_CAR, ...(JSON.parse(saved) as Partial<CarDesign>) };
    } catch { /* ignore */ }
    return DEFAULT_CAR;
  });
  const updateDesign = (patch: Partial<CarDesign>) => {
    setDesign((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem("f1-custom-car", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const [followCam, setFollowCam] = useState(true);
  const [zoomW, setZoomW] = useState(210);
  const [soundOn, setSoundOn] = useState(false);
  const inputRef = useRef({ throttle: false, brake: false, left: false, right: false });
  const engineRef = useRef<EngineSound | null>(null);
  const camRef = useRef<{ cx: number; cy: number; w: number } | null>(null);
  const [, setFrame] = useState(0);
  const nowRef = useRef(0);

  const carRef = useRef<CarState | null>(null);
  const spawn = (g: Geom, arc: number): CarState => {
    const p = pointAtArc(g, arc);
    return {
      x: p.x, y: p.y, heading: p.heading, vx: 0, vy: 0, steer: 0,
      arc, nearest: Math.floor(arc * SAMPLES) % SAMPLES, offTrack: false,
      lapStart: null, sectorStart: null, sector: 0,
      lastLap: null, bestLap: null, sectors: [null, null, null], lapCount: 0,
    };
  };
  if (geom && (!carRef.current || (carRef.current as CarState & { _g?: string })._g !== outlineId)) {
    carRef.current = spawn(geom, 0.992);
    (carRef.current as CarState & { _g?: string })._g = outlineId;
    camRef.current = null;
  }

  // Keyboard controls
  useEffect(() => {
    const set = (code: string, down: boolean): boolean => {
      const inp = inputRef.current;
      if (code === "ArrowUp" || code === "KeyW") inp.throttle = down;
      else if (code === "ArrowDown" || code === "KeyS") inp.brake = down;
      else if (code === "ArrowLeft" || code === "KeyA") inp.left = down;
      else if (code === "ArrowRight" || code === "KeyD") inp.right = down;
      else return false;
      return true;
    };
    const down = (e: KeyboardEvent) => { if (set(e.code, true)) e.preventDefault(); };
    const up = (e: KeyboardEvent) => { if (set(e.code, false)) e.preventDefault(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      inputRef.current = { throttle: false, brake: false, left: false, right: false };
    };
  }, []);

  // Sound lifecycle
  useEffect(() => {
    if (soundOn) {
      if (!engineRef.current) engineRef.current = new EngineSound();
      engineRef.current.start();
    } else {
      engineRef.current?.stop();
    }
  }, [soundOn]);
  useEffect(() => () => { engineRef.current?.dispose(); engineRef.current = null; }, []);

  // Physics loop
  useEffect(() => {
    if (!geom) return;
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      nowRef.current += dt;
      const car = carRef.current;
      if (car && dt > 0) {
        const inp = inputRef.current;
        const speed = Math.hypot(car.vx, car.vy);
        const fx = Math.cos(car.heading);
        const fy = Math.sin(car.heading);
        const fwdSpeed = car.vx * fx + car.vy * fy;
        // Steering: smoothed input, less lock at high speed
        const steerTarget = (inp.left ? -1 : 0) + (inp.right ? 1 : 0);
        car.steer += (steerTarget - car.steer) * Math.min(1, dt * 10);
        const maxYaw = 1.9 / (1 + Math.abs(fwdSpeed) * 0.045);
        if (Math.abs(fwdSpeed) > 0.5) {
          car.heading += car.steer * maxYaw * dt * Math.sign(fwdSpeed) * Math.min(1, Math.abs(fwdSpeed) / 8);
        }
        const nfx = Math.cos(car.heading);
        const nfy = Math.sin(car.heading);
        // Grip: kill lateral velocity (less grip off track / at speed)
        let fwd = car.vx * nfx + car.vy * nfy;
        let lat = -car.vx * nfy + car.vy * nfx;
        const grip = car.offTrack ? 3.2 : 7.5;
        lat *= Math.exp(-grip * dt);
        // Longitudinal forces
        const topSpeed = car.offTrack ? 30 : 92;
        if (inp.throttle) fwd += 16 * Math.pow(Math.max(0, 1 - fwd / topSpeed), 0.7) * dt;
        if (inp.brake) {
          if (fwd > 0.5) fwd -= 17 * dt;
          else fwd = Math.max(-9, fwd - 6 * dt); // reverse
        }
        // Drag + rolling resistance (+ off-track drag)
        fwd -= fwd * (car.offTrack ? 0.55 : 0.12) * dt;
        fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), (car.offTrack ? 6 : 1.6) * dt);
        if (car.offTrack && fwd > topSpeed) fwd = Math.max(topSpeed, fwd - 22 * dt);
        car.vx = nfx * fwd - nfy * lat;
        car.vy = nfy * fwd + nfx * lat;
        car.x += car.vx * dt;
        car.y += car.vy * dt;
        void speed;
        // Nearest centreline sample (windowed search)
        let best = car.nearest;
        let bestD = Infinity;
        for (let k = -60; k <= 60; k++) {
          const idx = ((car.nearest + k) % SAMPLES + SAMPLES) % SAMPLES;
          const p = geom.pts[idx] as [number, number];
          const d = (p[0] - car.x) ** 2 + (p[1] - car.y) ** 2;
          if (d < bestD) { bestD = d; best = idx; }
        }
        const prevArc = car.arc;
        car.nearest = best;
        car.arc = best / SAMPLES;
        car.offTrack = Math.sqrt(bestD) > ROAD_HALF + 1.2;
        // Timing: sector + lap crossings (forward only)
        const nowS = nowRef.current;
        const crossed = (mark: number) =>
          fwd > 2 &&
          ((prevArc < mark && car.arc >= mark && car.arc - prevArc < 0.5) ||
            (mark === 0 && prevArc > 0.9 && car.arc < 0.1));
        if (crossed(0)) {
          if (car.lapStart !== null) {
            const lapTime = nowS - car.lapStart;
            if (lapTime > 20) {
              car.lastLap = lapTime;
              if (car.bestLap === null || lapTime < car.bestLap) car.bestLap = lapTime;
              if (car.sectorStart !== null) car.sectors[2] = nowS - car.sectorStart;
              car.lapCount += 1;
            }
          }
          car.lapStart = nowS;
          car.sectorStart = nowS;
          car.sector = 0;
        } else if (car.lapStart !== null && crossed(1 / 3) && car.sector === 0) {
          if (car.sectorStart !== null) car.sectors[0] = nowS - car.sectorStart;
          car.sectorStart = nowS;
          car.sector = 1;
        } else if (car.lapStart !== null && crossed(2 / 3) && car.sector === 1) {
          if (car.sectorStart !== null) car.sectors[1] = nowS - car.sectorStart;
          car.sectorStart = nowS;
          car.sector = 2;
        }
        // Engine sound from speed
        if (soundOn && engineRef.current) {
          const kmh = Math.abs(fwd) * 3.6;
          const { gear, rpm } = gearAndRpm(kmh);
          engineRef.current.setDrive({
            rpm: inp.throttle && kmh < 5 ? 9500 : rpm,
            gear,
            throttle: inp.throttle ? 1 : inp.brake ? 0.05 : 0.25,
            replaySpeed: 1,
          });
        }
      }
      setFrame((f) => f + 1);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [geom, soundOn]);

  if (!geom || !carRef.current) return <p className="py-8 text-[var(--dim)]">—</p>;
  const car = carRef.current;
  const speedKmh = Math.hypot(car.vx, car.vy) * 3.6;
  const { gear, rpm } = gearAndRpm(speedKmh);
  const currentLap = car.lapStart !== null ? nowRef.current - car.lapStart : null;

  // Camera
  const fullW = geom.bounds.w;
  const target = followCam
    ? { cx: car.x, cy: car.y, w: zoomW }
    : { cx: geom.bounds.minX + geom.bounds.w / 2, cy: geom.bounds.minY + geom.bounds.h / 2, w: fullW };
  if (!camRef.current) camRef.current = target;
  else {
    const k = followCam ? 0.18 : 0.3;
    camRef.current = {
      cx: camRef.current.cx + (target.cx - camRef.current.cx) * k,
      cy: camRef.current.cy + (target.cy - camRef.current.cy) * k,
      w: camRef.current.w + (target.w - camRef.current.w) * k,
    };
  }
  const cam = camRef.current;
  const camH = cam.w * 0.62;
  const viewBox = `${cam.cx - cam.w / 2} ${cam.cy - camH / 2} ${cam.w} ${camH}`;
  const labelScale = Math.max(6, cam.w / 55);

  const resetToTrack = () => {
    const p = pointAtArc(geom, car.arc);
    car.x = p.x; car.y = p.y; car.heading = p.heading;
    car.vx = 0; car.vy = 0;
  };
  const backToStart = () => {
    const fresh = spawn(geom, 0.992);
    (fresh as CarState & { _g?: string })._g = outlineId;
    fresh.bestLap = car.bestLap;
    carRef.current = fresh;
    camRef.current = null;
  };

  const padButton = (
    label: string,
    key: "throttle" | "brake" | "left" | "right",
    symbol: string,
    accent = false,
  ) => (
    <button
      type="button"
      aria-label={label}
      className="flex select-none items-center justify-center border font-bold"
      style={{
        width: 72, height: 72, touchAction: "none",
        background: accent ? "var(--accent)" : "rgba(22,22,29,0.88)",
        color: "#fff", borderColor: "var(--border)",
        fontFamily: "'Barlow Condensed', sans-serif", fontSize: 15, letterSpacing: "0.08em",
      }}
      onPointerDown={(e) => { e.preventDefault(); inputRef.current[key] = true; }}
      onPointerUp={() => { inputRef.current[key] = false; }}
      onPointerLeave={() => { inputRef.current[key] = false; }}
      onPointerCancel={() => { inputRef.current[key] = false; }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {symbol}
    </button>
  );

  const swatchRow = (label: string, value: string, apply: (c: string) => void) => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="eyebrow w-36 flex-none">{label}</span>
      {SWATCHES.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={`${label} ${c}`}
          aria-pressed={value === c}
          onClick={() => apply(c)}
          className="flex-none border"
          style={{
            width: 36, height: 36, minHeight: 36, background: c,
            borderColor: value === c ? "var(--text)" : "var(--border)",
            borderWidth: value === c ? 3 : 1,
          }}
        />
      ))}
      <input
        type="color"
        aria-label={`${label} custom`}
        value={value}
        onChange={(e) => apply(e.target.value)}
        className="flex-none border"
        style={{ width: 44, height: 36, minHeight: 36, background: "var(--panel)", borderColor: "var(--border)", padding: 2 }}
      />
    </div>
  );

  return (
    <div className="space-y-8">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="serif text-2xl font-bold">{t.title} — {geom.name}</h3>
            <p className="tnum text-sm text-[var(--dim)]">
              {t.length} {(geom.lengthM / 1000).toFixed(3)} km · {design.team} #{design.number}
            </p>
          </div>
          <label className="flex min-w-0 max-w-full flex-col">
            <span className="eyebrow">{t.circuit}</span>
            <select
              className="u-select max-w-full font-bold"
              aria-label={t.circuit}
              value={outlineId}
              onChange={(e) => setOutlineId(e.target.value)}
            >
              {circuitOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
        </div>

        {/* HUD */}
        <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1 border-y py-2" style={{ borderColor: "var(--border)", background: "var(--panel)" }}>
          <span className="tnum px-2">
            <span className="text-3xl font-bold">{Math.round(speedKmh)}</span>
            <span className="ml-1 text-sm text-[var(--dim)]">km/h</span>
          </span>
          <span className="tnum"><span className="eyebrow mr-2">{t.gear}</span><span className="text-xl font-bold">{speedKmh < 1 ? "N" : gear}</span></span>
          <span className="tnum hidden sm:inline"><span className="eyebrow mr-2">{t.rpm}</span><span className="font-bold">{Math.round(rpm / 100) * 100}</span></span>
          <span className="tnum"><span className="eyebrow mr-2">{t.currentLap}</span><span className="text-xl font-bold">{currentLap !== null ? fmtTime(currentLap) : t.crossLine}</span></span>
          <span className="tnum"><span className="eyebrow mr-2">{t.lastLap}</span><span className="font-bold">{fmtTime(car.lastLap)}</span></span>
          <span className="tnum"><span className="eyebrow mr-2">{t.bestLap}</span><span className="font-bold" style={{ color: "var(--good)" }}>{fmtTime(car.bestLap)}</span></span>
          <span className="tnum text-sm text-[var(--dim)]">
            S1 {fmtTime(car.sectors[0] ?? null)} · S2 {fmtTime(car.sectors[1] ?? null)} · S3 {fmtTime(car.sectors[2] ?? null)}
          </span>
          <span className="ml-auto px-2 font-bold" style={{ color: car.offTrack ? "var(--accent)" : "var(--dim)" }}>
            {car.offTrack ? t.offTrack : t.onTrack}
          </span>
        </div>

        <div className="relative" style={{ background: "#101216" }}>
          <svg viewBox={viewBox} className="block w-full" style={{ aspectRatio: "1 / 0.62" }} role="img" aria-label={`${geom.name} drive track`}>
            {/* kerbs */}
            <path d={geom.path} fill="none" stroke="#e8e4da" strokeWidth={ROAD_HALF * 2 + 3.4} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#c8102e" strokeWidth={ROAD_HALF * 2 + 3.4} strokeDasharray="14 14" strokeLinejoin="round" />
            {/* asphalt */}
            <path d={geom.path} fill="none" stroke="#26262e" strokeWidth={ROAD_HALF * 2} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#3a3a44" strokeWidth={0.5} strokeDasharray="8 10" />
            {/* sector markers */}
            {[1 / 3, 2 / 3].map((arc, i) => {
              const p = pointAtArc(geom, arc);
              const nx = -Math.sin(p.heading);
              const ny = Math.cos(p.heading);
              return (
                <g key={arc}>
                  <line x1={p.x - nx * ROAD_HALF} y1={p.y - ny * ROAD_HALF} x2={p.x + nx * ROAD_HALF} y2={p.y + ny * ROAD_HALF} stroke="#9b978c" strokeWidth={1.2} />
                  <text x={p.x + nx * (ROAD_HALF + labelScale * 0.7)} y={p.y + ny * (ROAD_HALF + labelScale * 0.7)} fontSize={labelScale} fontWeight={700} fill="#9b978c" textAnchor="middle">
                    S{i + 2}
                  </text>
                </g>
              );
            })}
            {/* start/finish checkered line */}
            {(() => {
              const p = pointAtArc(geom, 0);
              const nx = -Math.sin(p.heading);
              const ny = Math.cos(p.heading);
              const cells = 8;
              return (
                <g>
                  {Array.from({ length: cells }, (_, i) => {
                    const off = -ROAD_HALF + ((i + 0.5) / cells) * ROAD_HALF * 2;
                    return (
                      <rect
                        key={i}
                        x={-1.1}
                        y={-ROAD_HALF / cells}
                        width={2.2}
                        height={(ROAD_HALF * 2) / cells}
                        fill={i % 2 ? "#101014" : "#f2f0ea"}
                        transform={`translate(${p.x + nx * off} ${p.y + ny * off}) rotate(${(p.heading * 180) / Math.PI})`}
                      />
                    );
                  })}
                  <text x={p.x + nx * (ROAD_HALF + labelScale * 0.8)} y={p.y + ny * (ROAD_HALF + labelScale * 0.8)} fontSize={labelScale} fontWeight={700} fill="#f2f0ea" textAnchor="middle">
                    S/F
                  </text>
                </g>
              );
            })()}
            {/* the car */}
            <g transform={`translate(${car.x} ${car.y}) rotate(${(car.heading * 180) / Math.PI}) scale(2.1)`}>
              <CarShape design={design} />
            </g>
          </svg>
          {/* minimap */}
          <svg
            viewBox={`${geom.bounds.minX} ${geom.bounds.minY} ${geom.bounds.w} ${geom.bounds.h}`}
            className="absolute right-2 top-2 hidden w-32 sm:block"
            style={{ background: "rgba(14,14,18,0.75)", border: "1px solid var(--border)" }}
            aria-hidden="true"
          >
            <path d={geom.path} fill="none" stroke="#9b978c" strokeWidth={geom.bounds.w / 90} />
            <circle cx={car.x} cy={car.y} r={geom.bounds.w / 55} fill="var(--accent)" stroke="#fff" strokeWidth={geom.bounds.w / 220} />
          </svg>
          {/* touch controls */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3 pb-safe">
            <div className="pointer-events-auto flex gap-2">
              {padButton(t.steerLeft, "left", "◀")}
              {padButton(t.steerRight, "right", "▶")}
            </div>
            <div className="pointer-events-auto flex gap-2">
              {padButton(t.brake, "brake", "BRAKE")}
              {padButton(t.throttle, "throttle", "GAS", true)}
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <button type="button" className="text-link font-bold" onClick={resetToTrack}>{t.resetCar}</button>
          <button type="button" className="text-link" onClick={backToStart}>{t.restartLap}</button>
          <span className="flex items-center gap-1" role="group" aria-label="Camera">
            <button type="button" className="text-link" aria-pressed={followCam} onClick={() => setFollowCam(true)}>{t.cameraFollow}</button>
            <button type="button" className="text-link" aria-pressed={!followCam} onClick={() => setFollowCam(false)}>{t.cameraFull}</button>
          </span>
          <span className="flex items-center gap-1" role="group" aria-label={t.zoom}>
            <span className="eyebrow">{t.zoom}</span>
            {[140, 210, 320].map((w) => (
              <button key={w} type="button" className="text-link tnum" aria-pressed={zoomW === w} aria-label={`${t.zoom} ${w}`} onClick={() => { setZoomW(w); setFollowCam(true); }}>
                {w === 140 ? "Close" : w === 210 ? "Mid" : "Far"}
              </button>
            ))}
          </span>
          <button
            type="button"
            className="text-link ml-auto font-bold"
            aria-pressed={soundOn}
            aria-label={`${t.sound} ${soundOn ? t.soundOn : t.soundOff}`}
            onClick={() => setSoundOn(!soundOn)}
          >
            {t.sound} — {soundOn ? t.soundOn : t.soundOff}
          </button>
        </div>
        <p className="mt-2 max-w-3xl text-sm text-[var(--dim)]">{t.note}</p>
        <p className="text-sm text-[var(--dim)]">{t.credit} — {geom.name}</p>
      </section>

      {/* Car customizer */}
      <section className="rule pt-5">
        <h3 className="serif text-2xl font-bold">{t.customTitle}</h3>
        <p className="mt-1 text-[var(--dim)]">{t.customNote}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="border" style={{ borderColor: "var(--border)", background: "#101216" }}>
            <svg viewBox="-4.2 -2.1 8.4 4.2" className="block w-full" role="img" aria-label={`${design.team} car preview`}>
              <CarShape design={design} />
            </svg>
            <div className="flex items-baseline justify-between px-3 pb-3">
              <span className="serif text-xl font-bold">{design.team || "—"}</span>
              <span className="tnum text-lg font-bold" style={{ color: "var(--accent)" }}>#{design.number}</span>
            </div>
          </div>
          <div className="space-y-4">
            {swatchRow(t.bodyColour, design.body, (c) => updateDesign({ body: c }))}
            {swatchRow(t.stripeColour, design.stripe, (c) => updateDesign({ stripe: c }))}
            {swatchRow(t.wingColour, design.wing, (c) => updateDesign({ wing: c }))}
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow w-36 flex-none">{t.wingStyle}</span>
              {([
                ["standard", t.wingStandard],
                ["high", t.wingHigh],
                ["low", t.wingLow],
              ] as [WingStyle, string][]).map(([style, label]) => (
                <button
                  key={style}
                  type="button"
                  className="driver-toggle"
                  aria-pressed={design.wingStyle === style}
                  aria-label={`${t.wingStyle}: ${label}`}
                  onClick={() => updateDesign({ wingStyle: style })}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <label className="flex flex-col">
                <span className="eyebrow">{t.number}</span>
                <input
                  className="u-select tnum w-24 text-lg font-bold"
                  aria-label={t.number}
                  inputMode="numeric"
                  maxLength={2}
                  value={design.number}
                  onChange={(e) => updateDesign({ number: e.target.value.replace(/[^0-9]/g, "").slice(0, 2) })}
                />
              </label>
              <label className="flex min-w-0 flex-1 flex-col">
                <span className="eyebrow">{t.teamName}</span>
                <input
                  className="u-select text-lg font-bold"
                  aria-label={t.teamName}
                  maxLength={32}
                  value={design.team}
                  onChange={(e) => updateDesign({ team: e.target.value.slice(0, 32) })}
                />
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
