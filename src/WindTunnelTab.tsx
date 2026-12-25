// Indoor Lab suite — separate indoor test facilities (NOT the circuit):
// Wind Tunnel / Dyno / Suspension Rig / Brake Dyno / Tyre Rig /
// Simulator Room. Every number is a simplified teaching estimate,
// not real team data, not CFD. No external assets: canvas + SVG only.
import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "./lib";

interface EraAero { id: string; label: string; downforce: number; dragCdA: number; massKg: number; classic: boolean; wingH: number }
const ERAS: EraAero[] = [
  { id: "1950s", label: "1950s Front-Engine", downforce: 0, dragCdA: 0.72, massKg: 650, classic: true, wingH: 0 },
  { id: "1960s", label: "1960s Cigar", downforce: 5, dragCdA: 0.68, massKg: 600, classic: true, wingH: 0 },
  { id: "1970s", label: "1970s High Wing", downforce: 45, dragCdA: 0.95, massKg: 620, classic: false, wingH: 1.15 },
  { id: "1980s", label: "1980s Turbo", downforce: 60, dragCdA: 1.05, massKg: 620, classic: false, wingH: 0.95 },
  { id: "1990s", label: "1990s Narrow", downforce: 70, dragCdA: 0.92, massKg: 650, classic: false, wingH: 0.9 },
  { id: "2000s", label: "2000s Grooved V10", downforce: 80, dragCdA: 0.98, massKg: 700, classic: false, wingH: 0.85 },
  { id: "2014", label: "2014 Hybrid", downforce: 78, dragCdA: 0.95, massKg: 740, classic: false, wingH: 0.8 },
  { id: "2022", label: "2022 Ground-Effect", downforce: 92, dragCdA: 1.02, massKg: 798, classic: false, wingH: 0.72 },
  { id: "2026", label: "2026 Modern", downforce: 88, dragCdA: 0.9, massKg: 768, classic: false, wingH: 0.7 },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function Slider({ label, value, min, max, step = 1, unit, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit: string;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="eyebrow">{label}: <span className="tnum font-bold">{value}{unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(ev) => onChange(Number(ev.target.value))} className="w-full" />
    </label>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border p-3" style={{ borderColor: "var(--border)" }}>
      <div className="eyebrow">{label}</div>
      <div className="tnum mt-1 text-xl font-bold">{value}</div>
      {sub ? <div className="mt-0.5 text-xs text-[var(--dim)]">{sub}</div> : null}
    </div>
  );
}

function EraButtons({ eraId, setEraId }: { eraId: string; setEraId: (id: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Era">
      {ERAS.map((e) => (
        <button key={e.id} type="button" className="driver-toggle" aria-pressed={eraId === e.id}
          onClick={() => setEraId(e.id)}>{e.label}</button>
      ))}
    </div>
  );
}

/* ============================ Wind Tunnel ============================ */

function WindTunnelRoom({ my, eraId, setEraId }: { my: boolean; eraId: string; setEraId: (id: string) => void }) {
  const [compareId, setCompareId] = useState("1950s");
  const [speedKmh, setSpeedKmh] = useState(250);
  const [wing, setWing] = useState(5);
  const [rideMm, setRideMm] = useState(40);
  const [drs, setDrs] = useState(false);
  const [pressure, setPressure] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ speedKmh, wing, rideMm, drs, pressure, eraId });
  stateRef.current = { speedKmh, wing, rideMm, drs, pressure, eraId };

  const calc = (e: EraAero) => {
    const v = speedKmh / 3.6;
    const wingF = 0.82 + wing * 0.036;
    const rideF = e.downforce > 40 ? Math.max(0.72, 1.12 - rideMm * 0.004) : 1; // ground effect likes it low
    const aeroG = Math.min(4.3, 3.4 * (e.downforce / 88) * wingF * rideF * Math.pow(v / 75, 2) * (drs ? 0.55 : 1));
    const downKg = aeroG * e.massKg;
    const cdA = e.dragCdA * (0.9 + wing * 0.025) * (drs ? 0.78 : 1);
    const dragN = 0.5 * 1.225 * cdA * v * v;
    const powerKw = (dragN * v) / 1000;
    return { aeroG, downKg, dragN, powerKw, ld: dragN > 0 ? (downKg * 9.81) / dragN : 0 };
  };
  const era = ERAS.find((e) => e.id === eraId) ?? (ERAS[8] as EraAero);
  const compare = ERAS.find((e) => e.id === compareId) ?? (ERAS[0] as EraAero);
  const now = useMemo(() => calc(era), [era, speedKmh, wing, rideMm, drs]);
  const cmp = useMemo(() => calc(compare), [compare, speedKmh, wing, rideMm, drs]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    interface P { x: number; y: number; lane: number }
    const parts: P[] = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), lane: Math.random() }));
    const draw = () => {
      const st = stateRef.current;
      const e = ERAS.find((x) => x.id === st.eraId) ?? (ERAS[8] as EraAero);
      const W = canvas.width;
      const H = canvas.height;
      t += 0.016;
      // Indoor lab: dark walls, ceiling lights, tunnel section.
      ctx.fillStyle = "#14171d"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1d2129"; ctx.fillRect(0, H * 0.08, W, H * 0.78);
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 3;
      ctx.strokeRect(W * 0.04, H * 0.08, W * 0.92, H * 0.78);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "rgba(255,240,200,0.85)";
        ctx.fillRect(W * (0.1 + i * 0.15), H * 0.1, W * 0.07, 5);
        ctx.fillStyle = "rgba(255,240,200,0.05)";
        ctx.beginPath(); ctx.moveTo(W * (0.1 + i * 0.15), H * 0.11); ctx.lineTo(W * (0.17 + i * 0.15), H * 0.11);
        ctx.lineTo(W * (0.2 + i * 0.15), H * 0.86); ctx.lineTo(W * (0.07 + i * 0.15), H * 0.86); ctx.fill();
      }
      // Fan at the left (intake) with rotating blades.
      const fanX = W * 0.085, fanY = H * 0.47, fanR = H * 0.3;
      ctx.strokeStyle = "#525b6b"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(fanX, fanY, fanR, 0, Math.PI * 2); ctx.stroke();
      ctx.save(); ctx.translate(fanX, fanY); ctx.rotate(t * (2 + st.speedKmh / 28));
      ctx.fillStyle = "#6b7688";
      for (let i = 0; i < 7; i++) {
        ctx.rotate((Math.PI * 2) / 7);
        ctx.beginPath(); ctx.ellipse(fanR * 0.52, 0, fanR * 0.46, fanR * 0.16, 0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = "#39404d"; ctx.beginPath(); ctx.arc(fanX, fanY, fanR * 0.16, 0, Math.PI * 2); ctx.fill();
      // Rolling road belt under the car.
      const roadY = H * 0.8;
      ctx.fillStyle = "#262b34"; ctx.fillRect(W * 0.2, roadY, W * 0.72, H * 0.055);
      ctx.strokeStyle = "#454e5e"; ctx.lineWidth = 2;
      const beltOff = (t * st.speedKmh * 1.4) % 46;
      for (let x = W * 0.2 - beltOff; x < W * 0.92; x += 46) {
        ctx.beginPath(); ctx.moveTo(x, roadY); ctx.lineTo(x - 12, roadY + H * 0.055); ctx.stroke();
      }
      ctx.fillStyle = "#9b978c"; ctx.font = `600 ${Math.max(11, H * 0.032)}px sans-serif`;
      ctx.fillText(my ? "Rolling road (လှိမ့်လမ်း)" : "Rolling road", W * 0.21, roadY + H * 0.1);
      ctx.fillText(my ? "ပန်ကာ (Fan)" : "Fan", fanX - 18, fanY + fanR + 22);
      // Test rig strut from ceiling.
      const carCx = W * 0.56, carW = W * 0.44, carBase = roadY - 4;
      ctx.strokeStyle = "#525b6b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(carCx - carW * 0.05, H * 0.09); ctx.lineTo(carCx - carW * 0.05, carBase - H * 0.3); ctx.stroke();
      // Car side profile.
      const ridePx = (st.rideMm - 20) * 0.35;
      const y0 = carBase - ridePx;
      const body = "#e10600", dark = "#16161d", stripe = "#f2f0ea";
      const wheel = (x: number, r: number) => {
        ctx.fillStyle = "#0c0c10"; ctx.beginPath(); ctx.arc(x, y0 - r, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#3a3a44"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y0 - r, r * 0.55, 0, Math.PI * 2); ctx.stroke();
        ctx.save(); ctx.translate(x, y0 - r); ctx.rotate(t * st.speedKmh / 9);
        ctx.strokeStyle = "#8a8f9c"; ctx.lineWidth = 3;
        for (let i = 0; i < 5; i++) { ctx.rotate((Math.PI * 2) / 5); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.52, 0); ctx.stroke(); }
        ctx.restore();
      };
      const wr = H * 0.085;
      const fx = carCx + carW * 0.36, rx = carCx - carW * 0.36;
      ctx.fillStyle = body;
      ctx.beginPath();
      if (e.classic) {
        // Front-engine / cigar: long bonnet, driver at the back.
        ctx.moveTo(rx - carW * 0.1, y0 - wr * 0.7);
        ctx.quadraticCurveTo(carCx - carW * 0.12, y0 - H * 0.3, carCx + carW * 0.05, y0 - H * 0.24);
        ctx.quadraticCurveTo(carCx + carW * 0.34, y0 - H * 0.2, fx + carW * 0.13, y0 - wr * 0.8);
        ctx.lineTo(fx + carW * 0.13, y0 - wr * 0.35);
        ctx.lineTo(rx - carW * 0.1, y0 - wr * 0.35);
      } else {
        ctx.moveTo(rx - carW * 0.08, y0 - H * 0.16);
        ctx.quadraticCurveTo(carCx - carW * 0.18, y0 - H * 0.3, carCx - carW * 0.02, y0 - H * 0.3);
        ctx.quadraticCurveTo(carCx + carW * 0.16, y0 - H * 0.22, carCx + carW * 0.3, y0 - H * 0.13);
        ctx.quadraticCurveTo(fx + carW * 0.14, y0 - H * 0.09, fx + carW * 0.15, y0 - wr * 0.45);
        ctx.lineTo(rx - carW * 0.08, y0 - wr * 0.4);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = stripe; ctx.fillRect(carCx - carW * 0.3, y0 - H * 0.185, carW * 0.62, 5);
      // Cockpit + helmet.
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.ellipse(carCx - carW * (e.classic ? 0.16 : 0.04), y0 - H * 0.285, carW * 0.07, H * 0.045, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd12e";
      ctx.beginPath(); ctx.arc(carCx - carW * (e.classic ? 0.16 : 0.04), y0 - H * 0.31, H * 0.038, 0, Math.PI * 2); ctx.fill();
      if (!e.classic) {
        // Front + rear wings (rear wing angle follows wing slider, DRS opens).
        ctx.fillStyle = dark;
        ctx.fillRect(fx + carW * 0.02, y0 - H * 0.075, carW * 0.15, 7);
        const rwY = y0 - H * (0.16 + e.wingH * 0.17);
        ctx.fillRect(rx - carW * 0.1, rwY, 6, y0 - H * 0.14 - rwY);
        ctx.save(); ctx.translate(rx - carW * 0.07, rwY); ctx.rotate(st.drs ? -0.05 : -(0.18 + st.wing * 0.045));
        ctx.fillRect(-carW * 0.055, -4, carW * 0.11, 8); ctx.restore();
        // Airbox.
        ctx.fillStyle = body;
        ctx.beginPath(); ctx.ellipse(carCx - carW * 0.13, y0 - H * 0.335, carW * 0.045, H * 0.04, -0.4, 0, Math.PI * 2); ctx.fill();
      }
      wheel(fx, wr); wheel(rx, wr * 1.04);
      // Pressure view: red = high pressure (front), blue = suction (top/floor).
      if (st.pressure) {
        const blob = (x: number, y: number, r: number, c: string) => {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        };
        blob(fx + carW * 0.13, y0 - H * 0.1, H * 0.16, "rgba(255,60,40,0.55)");
        blob(carCx, y0 - H * 0.34, H * 0.2, "rgba(60,120,255,0.5)");
        blob(carCx, y0 - 6, carW * 0.34, "rgba(60,120,255,0.42)");
        blob(rx - carW * 0.12, y0 - H * 0.2, H * 0.15, "rgba(255,170,40,0.4)");
      }
      // Smoke streamlines: deflect over the body, wake behind.
      const flow = 0.0016 + st.speedKmh / 90000;
      for (const p of parts) {
        p.x += flow * (0.7 + p.lane * 0.6);
        if (p.x > 1) { p.x = 0.14; p.y = 0.12 + Math.random() * 0.68; }
        const px = p.x * W;
        let py = p.y * H;
        const overCar = Math.exp(-Math.pow((px - carCx) / (carW * 0.42), 2));
        if (py > H * 0.42 && py < roadY) py -= overCar * H * 0.13 * (e.classic ? 0.55 : 1);
        if (px > carCx + carW * 0.2 && py > H * 0.35 && py < roadY) py += Math.sin(t * 9 + p.lane * 20) * 3 * overCar;
        const speedTint = st.pressure ? (overCar > 0.45 ? "rgba(110,170,255,0.85)" : "rgba(220,230,245,0.55)") : "rgba(225,235,248,0.6)";
        ctx.strokeStyle = speedTint; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px - 16 - st.speedKmh / 22, py); ctx.lineTo(px, py); ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  const stat = (label: string, a: string, b: string) => (
    <tr className="border-t" style={{ borderColor: "var(--border)" }}>
      <td className="py-1.5 pr-3 text-[var(--dim)]">{label}</td>
      <td className="tnum py-1.5 pr-3 font-bold">{a}</td>
      <td className="tnum py-1.5 text-[var(--dim)]">{b}</td>
    </tr>
  );

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "ပြိုင်ပွဲကွင်း မဟုတ်ပါ — အဆောက်အအုံထဲက သီးခြား စမ်းသပ်ခန်းပါ။ ပန်ကာက လေမှုတ်၊ rolling road လှိမ့်၊ ကားပေါ် လေစီးကြောင်း smoke နဲ့ ကြည့်ရသည်။ ဂဏန်းများက simplified estimate သာ (CFD အစစ် မဟုတ်) — downforce က အရှိန် နှစ်ထပ်ကိန်းနဲ့ တိုးသည်။"
          : "Not the circuit — a separate indoor test facility: fan blowing, rolling road turning, smoke streamlines over the car. Numbers are a simplified estimate (not CFD): downforce grows with speed squared."}
      </p>
      <EraButtons eraId={eraId} setEraId={setEraId} />
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? `${era.label} ကား wind tunnel ထဲမှာ` : `${era.label} car in the wind tunnel`} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Slider label={my ? "လေအရှိန်" : "Air speed"} value={speedKmh} min={50} max={350} unit=" km/h" onChange={setSpeedKmh} />
        <Slider label={my ? "Wing ထောင့်" : "Wing angle"} value={wing} min={0} max={10} unit="" onChange={setWing} />
        <Slider label="Ride height" value={rideMm} min={20} max={80} unit=" mm" onChange={setRideMm} />
        <div className="flex flex-wrap items-end gap-2">
          <button type="button" className="driver-toggle" aria-pressed={drs} onClick={() => setDrs(!drs)}>DRS {drs ? "OPEN" : "closed"}</button>
          <button type="button" className="driver-toggle" aria-pressed={pressure} onClick={() => setPressure(!pressure)}>
            {my ? "Pressure အရောင်" : "Pressure view"}
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">{my ? "နှိုင်းယှဉ်ရန် era" : "Compare with"}</span>
            <select className="u-select" value={compareId} aria-label="Compare era" onChange={(ev) => setCompareId(ev.target.value)}>
              {ERAS.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
            </select>
          </div>
          <table className="mt-2 w-full text-sm">
            <thead>
              <tr>
                <th className="py-1 text-left font-normal text-[var(--dim)]">{speedKmh} km/h</th>
                <th className="py-1 text-left">{era.label}</th>
                <th className="py-1 text-left font-normal text-[var(--dim)]">{compare.label}</th>
              </tr>
            </thead>
            <tbody>
              {stat("Downforce", `${Math.round(now.downKg).toLocaleString()} kg (${now.aeroG.toFixed(2)}g)`, `${Math.round(cmp.downKg).toLocaleString()} kg (${cmp.aeroG.toFixed(2)}g)`)}
              {stat("Drag", `${Math.round(now.dragN).toLocaleString()} N`, `${Math.round(cmp.dragN).toLocaleString()} N`)}
              {stat(my ? "Drag ကျော်ရန် power" : "Power to beat drag", `${Math.round(now.powerKw)} kW`, `${Math.round(cmp.powerKw)} kW`)}
              {stat("L/D (downforce÷drag)", now.ld.toFixed(2), cmp.ld.toFixed(2))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed text-[var(--dim)]">
          {my
            ? "စမ်းကြည့်ပါ: အရှိန် 100 → 300 km/h တင်ရင် downforce ၉ ဆ နီးပါး တိုးလာမယ် (နှစ်ထပ်ကိန်း)။ 1950s ကား ရွေးရင် wing မရှိလို့ downforce သုည — တာယာ grip သက်သက်ပဲ။ Wing ထောင့် တိုးရင် downforce တက်ပေမဲ့ drag လည်း တက်တယ်။ Ride height နိမ့်ရင် ground-effect ကားတွေ ပိုကပ်တယ်။ DRS ဖွင့်ရင် drag ကျပြီး downforce လည်း ကျတယ်။"
            : "Try it: 100 → 300 km/h multiplies downforce ~9x (speed squared). A 1950s car has no wings, so zero downforce — tyre grip only. More wing angle adds downforce and drag. Lower ride height helps ground-effect cars. DRS cuts drag and downforce together."}
        </p>
      </div>
    </div>
  );
}

/* =============================== Dyno =============================== */

interface EngineSpec { name: string; nameMy: string; peakHp: number; redline: number; idle: number; kind: "classic" | "na" | "turbo" | "hybrid"; note: string; noteMy: string }
const ENGINES: Record<string, EngineSpec> = {
  "1950s": { name: "Supercharged / big NA", nameMy: "Supercharger / အင်ဂျင်ကြီး NA", peakHp: 320, redline: 8500, idle: 1500, kind: "classic", note: "Front engine, low revs, torque early.", noteMy: "အင်ဂျင်ရှေ့၊ rev နိမ့်၊ torque စောစောရတယ်။" },
  "1960s": { name: "3.0L V8 / V12 NA", nameMy: "3.0L V8 / V12 NA", peakHp: 400, redline: 10000, idle: 2000, kind: "na", note: "Light cars, power at the top end.", noteMy: "ကားပေါ့၊ power က rev မြင့်မှရတယ်။" },
  "1970s": { name: "3.0L V8 / flat-12 NA", nameMy: "3.0L V8 / flat-12 NA", peakHp: 500, redline: 11500, idle: 2500, kind: "na", note: "The classic V8 scream era begins.", noteMy: "V8 အသံခေတ် စတင်ချိန်။" },
  "1980s": { name: "1.5L Turbo (boost era)", nameMy: "1.5L Turbo (boost ခေတ်)", peakHp: 900, redline: 12000, idle: 3000, kind: "turbo", note: "Huge boost, huge turbo lag — nothing, then everything.", noteMy: "Boost ကြီး၊ turbo lag ကြီး — ဘာမှမလာဘဲ ရုတ်တရက် အကုန်လာတယ်။" },
  "1990s": { name: "3.5/3.0L V10 NA", nameMy: "3.5/3.0L V10 NA", peakHp: 750, redline: 16000, idle: 4000, kind: "na", note: "V10s climb past 16,000 rpm.", noteMy: "V10 တွေ 16,000 rpm ကျော်တက်လာပြီ။" },
  "2000s": { name: "3.0L V10 NA (19k rpm)", nameMy: "3.0L V10 NA (19k rpm)", peakHp: 900, redline: 19000, idle: 4500, kind: "na", note: "Peak scream: ~19,000 rpm, torque only near the top.", noteMy: "အသံအကျယ်ဆုံး: ~19,000 rpm၊ torque က အပေါ်ဆုံးနားမှ။" },
  "2014": { name: "1.6L V6 Turbo Hybrid + ERS", nameMy: "1.6L V6 Turbo Hybrid + ERS", peakHp: 900, redline: 15000, idle: 4000, kind: "hybrid", note: "Electric motor fills the gaps — flat torque from low revs.", noteMy: "Electric motor က ကွက်လပ်ဖြည့် — rev နိမ့်ကတည်းက torque ပြည့်။" },
  "2022": { name: "1.6L V6 Turbo Hybrid + ERS", nameMy: "1.6L V6 Turbo Hybrid + ERS", peakHp: 1000, redline: 15000, idle: 4000, kind: "hybrid", note: "Over 1,000 hp combined, still flat torque.", noteMy: "ပေါင်း 1,000 hp ကျော်၊ torque ပြည့်နေဆဲ။" },
  "2026": { name: "Hybrid ~50/50 electric", nameMy: "Hybrid ~50/50 electric", peakHp: 1000, redline: 15000, idle: 4000, kind: "hybrid", note: "Half the power is electric — instant response.", noteMy: "Power တစ်ဝက် electric — ချက်ချင်း တုံ့ပြန်တယ်။" },
};

function torqueShape(kind: EngineSpec["kind"], x: number): number {
  // x = rpm / redline. Returns relative torque shape (peak ~1).
  if (kind === "turbo") {
    if (x < 0.42) return 0.32 + 0.35 * x; // off-boost: weak
    const boost = 1 / (1 + Math.exp(-(x - 0.55) * 14)); // boost arrives hard
    return (0.45 + 0.62 * boost) * (x > 0.85 ? 1 - (x - 0.85) * 0.9 : 1);
  }
  if (kind === "hybrid") {
    return (0.9 + 0.1 * Math.exp(-Math.pow((x - 0.6) / 0.35, 2))) * (x > 0.88 ? 1 - (x - 0.88) * 1.1 : 1);
  }
  if (kind === "classic") {
    return (0.72 + 0.3 * Math.exp(-Math.pow((x - 0.62) / 0.34, 2))) * (x > 0.85 ? 1 - (x - 0.85) * 1.2 : 1);
  }
  return (0.52 + 0.5 * Math.exp(-Math.pow((x - 0.78) / 0.36, 2))) * (x > 0.92 ? 1 - (x - 0.92) * 1.4 : 1);
}

function engineCurve(spec: EngineSpec) {
  const pts: { rpm: number; hp: number; nm: number }[] = [];
  let rawMax = 0;
  for (let i = 0; i <= 60; i++) {
    const x = 0.12 + (0.88 * i) / 60;
    rawMax = Math.max(rawMax, torqueShape(spec.kind, x) * x);
  }
  for (let i = 0; i <= 60; i++) {
    const x = 0.12 + (0.88 * i) / 60;
    const rpm = x * spec.redline;
    const hp = (spec.peakHp * torqueShape(spec.kind, x) * x) / rawMax;
    const nm = rpm > 0 ? (9550 * hp * 0.7457) / rpm : 0;
    pts.push({ rpm, hp, nm });
  }
  return pts;
}

function DynoRoom({ my, eraId, setEraId }: { my: boolean; eraId: string; setEraId: (id: string) => void }) {
  const spec = ENGINES[eraId] ?? (ENGINES["2026"] as EngineSpec);
  const curve = useMemo(() => engineCurve(spec), [spec]);
  const peakNm = Math.max(...curve.map((p) => p.nm));
  const [throttle, setThrottle] = useState(100);
  const [rpm, setRpm] = useState(spec.idle);
  const [sweeping, setSweeping] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; osc: OscillatorNode; sub: OscillatorNode; gain: GainNode } | null>(null);

  useEffect(() => { setRpm(spec.idle); setSweeping(false); }, [spec]);

  const maxRpm = spec.idle + (spec.redline - spec.idle) * (0.4 + 0.6 * (throttle / 100));
  const at = (r: number) => {
    const x = clamp(r / spec.redline, 0.12, 1);
    const i = clamp(Math.round(((x - 0.12) / 0.88) * 60), 0, 60);
    const p = curve[i] as { rpm: number; hp: number; nm: number };
    const f = 0.12 + 0.88 * (throttle / 100);
    return { hp: p.hp * f, nm: p.nm * f };
  };
  const live = at(rpm);

  const runSweep = () => {
    if (sweeping) return;
    setSweeping(true);
    const start = performance.now();
    const from = spec.idle;
    const to = maxRpm;
    const upMs = 4200 - throttle * 14; // more throttle, faster sweep
    const tick = (nowMs: number) => {
      const el = nowMs - start;
      if (el < upMs) {
        const k = el / upMs;
        setRpm(from + (to - from) * (k * k * (3 - 2 * k)));
        requestAnimationFrame(tick);
      } else if (el < upMs + 700) {
        setRpm(to);
        requestAnimationFrame(tick);
      } else if (el < upMs + 1600) {
        const k = (el - upMs - 700) / 900;
        setRpm(to + (from - to) * k);
        requestAnimationFrame(tick);
      } else {
        setRpm(from);
        setSweeping(false);
      }
    };
    requestAnimationFrame(tick);
  };

  const stopSound = () => {
    const a = audioRef.current;
    if (a) { try { a.osc.stop(); a.sub.stop(); void a.ctx.close(); } catch { /* already closed */ } audioRef.current = null; }
    setSoundOn(false);
  };
  const toggleSound = () => {
    if (soundOn) { stopSound(); return; }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator(); osc.type = "sawtooth";
    const sub = ctx.createOscillator(); sub.type = "square";
    const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 1400;
    const gain = ctx.createGain(); gain.gain.value = 0.0001;
    osc.connect(filter); sub.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    osc.start(); sub.start();
    audioRef.current = { ctx, osc, sub, gain };
    setSoundOn(true);
  };
  useEffect(() => {
    const a = audioRef.current;
    if (!a || !soundOn) return;
    const f = clamp(28 + rpm / 26, 40, 760);
    a.osc.frequency.setTargetAtTime(f, a.ctx.currentTime, 0.03);
    a.sub.frequency.setTargetAtTime(f / 2, a.ctx.currentTime, 0.03);
    a.gain.gain.setTargetAtTime(0.015 + 0.05 * (throttle / 100), a.ctx.currentTime, 0.05);
  }, [rpm, throttle, soundOn]);
  useEffect(() => () => {
    const a = audioRef.current;
    if (a) { try { a.osc.stop(); a.sub.stop(); void a.ctx.close(); } catch { /* noop */ } }
  }, []);

  // Chart geometry (SVG viewBox).
  const CW = 720, CH = 340, PL = 52, PR = 52, PT = 18, PB = 38;
  const xFor = (r: number) => PL + (r / spec.redline) * (CW - PL - PR);
  const yHp = (hp: number) => CH - PB - (hp / (spec.peakHp * 1.12)) * (CH - PT - PB);
  const yNm = (nm: number) => CH - PB - (nm / (peakNm * 1.15)) * (CH - PT - PB);
  const hpPath = curve.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(p.rpm).toFixed(1)},${yHp(p.hp).toFixed(1)}`).join(" ");
  const nmPath = curve.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(p.rpm).toFixed(1)},${yNm(p.nm).toFixed(1)}`).join(" ");
  const needleA = -120 + clamp(rpm / spec.redline, 0, 1) * 240;

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Dyno ဆိုတာ အင်ဂျင်ကို အခန်းထဲမှာ တပ်ပြီး power / torque တိုင်းတဲ့ စမ်းသပ်ခုံပါ။ Era ရွေး၊ throttle ချိန်၊ sweep run ကြည့်ပါ — curve က simplified estimate သာ၊ အဖွဲ့အစစ်ရဲ့ ဂဏန်း မဟုတ်ပါ။"
          : "A dyno bolts the engine to a test bench indoors and measures power and torque. Pick an era, set the throttle, run a sweep — curves are simplified estimates, not real team figures."}
      </p>
      <EraButtons eraId={eraId} setEraId={setEraId} />
      <div className="mt-3 grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="border p-3 text-center" style={{ borderColor: "var(--border)", background: "#14171d" }}>
          <svg viewBox="0 0 200 170" className="mx-auto block w-full max-w-[220px]" role="img" aria-label="RPM tachometer">
            <path d="M 25 145 A 82 82 0 1 1 175 145" fill="none" stroke="#39404d" strokeWidth="10" />
            <path d="M 148 62 A 82 82 0 0 1 175 145" fill="none" stroke="#e10600" strokeWidth="10" />
            <g transform={`rotate(${needleA} 100 105)`}>
              <line x1="100" y1="105" x2="100" y2="38" stroke="#ffd12e" strokeWidth="4" />
            </g>
            <circle cx="100" cy="105" r="8" fill="#525b6b" />
            <text x="100" y="140" textAnchor="middle" fill="#f2f0ea" fontSize="17" fontWeight="700">{Math.round(rpm).toLocaleString()}</text>
            <text x="100" y="158" textAnchor="middle" fill="#9b978c" fontSize="11">rpm</text>
          </svg>
          <div className="tnum text-sm">
            <span className="font-bold text-[#e10600]">{Math.round(live.hp)} hp</span>
            {" · "}
            <span className="font-bold text-[#ffd12e]">{Math.round(live.nm)} Nm</span>
          </div>
          <div className="mt-1 text-xs text-[var(--dim)]">{my ? spec.nameMy : spec.name}</div>
        </div>
        <div className="overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
          <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
            aria-label={my ? "Power နဲ့ torque curve" : "Power and torque curves"}>
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <line key={f} x1={PL} x2={CW - PR} y1={CH - PB - f * (CH - PT - PB)} y2={CH - PB - f * (CH - PT - PB)} stroke="#2c2c35" strokeWidth="1" />
            ))}
            <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
            <path d={nmPath} fill="none" stroke="#ffd12e" strokeWidth="2.5" />
            <path d={hpPath} fill="none" stroke="#e10600" strokeWidth="3" />
            <line x1={xFor(rpm)} x2={xFor(rpm)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx={xFor(rpm)} cy={yHp(at(rpm).hp / (0.12 + 0.88 * (throttle / 100)))} r="5" fill="#e10600" stroke="#fff" strokeWidth="1.5" />
            <text x={PL - 6} y={PT + 4} textAnchor="end" fill="#e10600" fontSize="13" fontWeight="700">hp</text>
            <text x={CW - PR + 6} y={PT + 4} fill="#ffd12e" fontSize="13" fontWeight="700">Nm</text>
            <text x={PL} y={CH - 12} fill="#9b978c" fontSize="12">0</text>
            <text x={CW - PR} y={CH - 12} textAnchor="end" fill="#9b978c" fontSize="12">{spec.redline.toLocaleString()} rpm</text>
            <text x={(PL + CW - PR) / 2} y={CH - 12} textAnchor="middle" fill="#9b978c" fontSize="12">
              {my ? "အင်ဂျင် အမြန်နှုန်း (rpm)" : "Engine speed (rpm)"}
            </text>
          </svg>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Slider label="Throttle" value={throttle} min={10} max={100} unit="%" onChange={setThrottle} />
        <div className="flex flex-wrap items-end gap-2">
          <button type="button" className="driver-toggle" disabled={sweeping} onClick={runSweep}>
            {sweeping ? (my ? "Sweep လုပ်နေသည်…" : "Sweeping…") : (my ? "▶ Sweep run" : "▶ Run sweep")}
          </button>
          <button type="button" className="driver-toggle" aria-pressed={soundOn} onClick={toggleSound}>
            {soundOn ? (my ? "အသံ ပိတ်" : "Sound off") : (my ? "အသံ ဖွင့် (oscillator)" : "Sound on (oscillator)")}
          </button>
        </div>
        <Stat label={my ? "Peak power (estimate)" : "Peak power (estimate)"} value={`${spec.peakHp.toLocaleString()} hp`} sub={my ? `redline ${spec.redline.toLocaleString()} rpm` : `redline ${spec.redline.toLocaleString()} rpm`} />
        <Stat label={my ? "Peak torque (estimate)" : "Peak torque (estimate)"} value={`${Math.round(peakNm).toLocaleString()} Nm`} sub={my ? spec.noteMy : spec.note} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
        {my
          ? "စမ်းကြည့်ပါ: 1980s Turbo ရွေးပြီး sweep run — rev နိမ့်မှာ torque နည်းပြီး boost ဝင်လာမှ ရုတ်တရက် တက်လာမယ် (turbo lag)။ 2026 Hybrid ကတော့ rev နိမ့်ကတည်းက torque ပြည့်နေတယ် — electric motor က ဖြည့်ပေးလို့ပါ။ 2000s V10 က 19,000 rpm အထိ တက်ပြီး power က အပေါ်ဆုံးမှာပဲ ရှိတယ်။"
          : "Try it: sweep the 1980s Turbo — weak torque low down, then boost arrives all at once (turbo lag). The 2026 Hybrid has full torque from low revs because the electric motor fills in. The 2000s V10 revs to 19,000 rpm and only makes power at the very top."}
      </p>
    </div>
  );
}

/* ========================== Suspension Rig ========================== */

function SuspensionRoom({ my }: { my: boolean }) {
  const [spring, setSpring] = useState(110); // N/mm
  const [damperPct, setDamperPct] = useState(45); // % of critical damping
  const [rideMm, setRideMm] = useState(45);
  const [bumpMm, setBumpMm] = useState(20);
  const [freqHz, setFreqHz] = useState(4);
  const [continuous, setContinuous] = useState(true);
  const [readout, setReadout] = useState({ travelMm: 0, bottoming: false });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graphRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({ spring, damperPct, rideMm, bumpMm, freqHz, continuous });
  paramsRef.current = { spring, damperPct, rideMm, bumpMm, freqHz, continuous };
  const impulseRef = useRef(-10); // sim-time of last "hit a bump"
  const impulsePendingRef = useRef(false);

  const mSprung = 170; // kg per corner (estimate)
  const k = spring * 1000;
  const natHz = Math.sqrt(k / mSprung) / (2 * Math.PI);
  const zeta = damperPct / 100;
  const verdict = natHz < 2.5
    ? (my ? "ပျော့ (Soft) — ကား ယိမ်းလွယ်၊ kerb ပေါ် သက်သောင့်သက်သာ" : "Soft — rolls a lot, rides kerbs kindly")
    : natHz < 4.2
      ? (my ? "မျှတ (Balanced)" : "Balanced")
      : (my ? "မာ (Hard / stiff) — F1 ပုံစံ၊ တုံ့ပြန်မြန် ဒါပေမဲ့ ကြမ်းတယ်" : "Hard / stiff — F1-style, sharp response but harsh");
  const damperVerdict = zeta < 0.25
    ? (my ? "Damper နည်းလွန်း — ခုန်နေမယ် (bouncy)" : "Under-damped — will bounce")
    : zeta <= 0.6
      ? (my ? "Damper ထိန်းချုပ်မှု ကောင်း" : "Damper control good")
      : (my ? "Damper များလွန်း — ကြမ်းပြီး grip လျော့နိုင်" : "Over-damped — harsh, can lose grip");

  useEffect(() => {
    const canvas = canvasRef.current;
    const graph = graphRef.current;
    if (!canvas || !graph) return;
    const ctx = canvas.getContext("2d");
    const gtx = graph.getContext("2d");
    if (!ctx || !gtx) return;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    let lastReadout = 0;
    // Quarter-car state, displacements in metres, up positive.
    let zs = 0, vzs = 0, zu = 0, vzu = 0;
    const hist: { chassis: number; platform: number }[] = [];
    let maxTravel = 0;
    const draw = (nowMs: number) => {
      const p = paramsRef.current;
      const dtReal = Math.min(0.05, (nowMs - last) / 1000);
      last = nowMs;
      const kk = p.spring * 1000;
      const cc = 2 * (p.damperPct / 100) * Math.sqrt(kk * mSprung);
      const kt = 260000; // tyre stiffness N/m
      const mu = 18; // unsprung kg
      const steps = 16;
      const dt = dtReal / steps;
      let yp = 0;
      if (impulsePendingRef.current) { impulsePendingRef.current = false; impulseRef.current = t; }
      for (let s = 0; s < steps; s++) {
        t += dt;
        yp = p.continuous ? (p.bumpMm / 1000) * Math.sin(2 * Math.PI * p.freqHz * t) : 0;
        const sinceImpulse = t - impulseRef.current;
        if (sinceImpulse >= 0 && sinceImpulse < 0.45) {
          yp += (p.bumpMm / 1000) * 1.6 * Math.sin((sinceImpulse / 0.45) * Math.PI);
        }
        const fs = kk * (zu - zs) + cc * (vzu - vzs);
        const ft = kt * (yp - zu);
        vzs += (fs / mSprung) * dt; zs += vzs * dt;
        vzu += ((-fs + ft) / mu) * dt; zu += vzu * dt;
      }
      const travelMm = Math.abs(zu - zs) * 1000;
      maxTravel = Math.max(maxTravel * 0.985, travelMm);
      hist.push({ chassis: zs * 1000, platform: yp * 1000 });
      if (hist.length > 240) hist.shift();
      if (nowMs - lastReadout > 250) {
        lastReadout = nowMs;
        setReadout({ travelMm: maxTravel, bottoming: maxTravel > p.rideMm * 0.95 });
      }

      const W = canvas.width, H = canvas.height;
      const pxPerM = 1100; // exaggerated so mm movement is visible
      ctx.fillStyle = "#14171d"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1d2129"; ctx.fillRect(0, H * 0.06, W, H * 0.88);
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 3; ctx.strokeRect(W * 0.03, H * 0.06, W * 0.94, H * 0.88);
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = "rgba(255,240,200,0.85)";
        ctx.fillRect(W * (0.12 + i * 0.18), H * 0.08, W * 0.08, 5);
      }
      const cx = W * 0.5;
      const platformBaseY = H * 0.84;
      const platformY = platformBaseY - yp * pxPerM;
      const wheelR = H * 0.16;
      const wheelY = platformY - wheelR + (yp - zu) * pxPerM * 0.35;
      const chassisBaseY = platformBaseY - wheelR * 2 - 90 - p.rideMm * 0.7;
      const chassisY = chassisBaseY - zs * pxPerM;
      // Hydraulic actuator under the platform.
      ctx.fillStyle = "#39404d"; ctx.fillRect(cx - 26, platformY + 10, 52, H * 0.94 - platformY);
      ctx.fillStyle = "#525b6b"; ctx.fillRect(cx - 90, platformY, 180, 12);
      ctx.fillStyle = "#9b978c"; ctx.font = `600 ${Math.max(11, H * 0.03)}px sans-serif`;
      ctx.fillText(my ? "Hydraulic actuator (လှုပ်ပေးစက်)" : "Hydraulic actuator", cx + 100, platformY + 12);
      // Chassis / body corner.
      ctx.fillStyle = "#e10600";
      ctx.beginPath();
      ctx.moveTo(cx - W * 0.34, chassisY + 34);
      ctx.quadraticCurveTo(cx - W * 0.1, chassisY - 26, cx + W * 0.12, chassisY - 18);
      ctx.quadraticCurveTo(cx + W * 0.3, chassisY - 6, cx + W * 0.36, chassisY + 22);
      ctx.lineTo(cx + W * 0.36, chassisY + 40);
      ctx.lineTo(cx - W * 0.34, chassisY + 40);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f2f0ea"; ctx.fillRect(cx - W * 0.3, chassisY + 16, W * 0.6, 5);
      ctx.fillStyle = "#16161d"; ctx.fillRect(cx - W * 0.36, chassisY - 34, 8, 44); // rear wing hint
      ctx.fillRect(cx - W * 0.4, chassisY - 40, W * 0.09, 8);
      // Spring (zigzag) chassis -> upright.
      const springX = cx - 44;
      const topY = chassisY + 40, botY = wheelY - 6;
      ctx.strokeStyle = "#ffd12e"; ctx.lineWidth = 4; ctx.beginPath();
      const coils = 7;
      ctx.moveTo(springX, topY);
      for (let i = 1; i < coils * 2; i++) {
        ctx.lineTo(springX + (i % 2 === 0 ? -13 : 13), topY + ((botY - topY) * i) / (coils * 2));
      }
      ctx.lineTo(springX, botY); ctx.stroke();
      // Damper (cylinder + rod) beside the spring.
      const dampX = cx + 44;
      ctx.fillStyle = "#2e7fe1"; ctx.fillRect(dampX - 11, (topY + botY) / 2, 22, botY - (topY + botY) / 2);
      ctx.strokeStyle = "#c9ccd4"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(dampX, topY); ctx.lineTo(dampX, (topY + botY) / 2 + 8); ctx.stroke();
      ctx.fillStyle = "#9b978c";
      ctx.fillText(my ? "Spring (စပရင်)" : "Spring", springX - 96, (topY + botY) / 2);
      ctx.fillText("Damper", dampX + 20, (topY + botY) / 2);
      // Suspension arms.
      ctx.strokeStyle = "#8a8f9c"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 70, chassisY + 44); ctx.lineTo(cx, wheelY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 70, chassisY + 44); ctx.lineTo(cx, wheelY); ctx.stroke();
      // Wheel.
      ctx.fillStyle = "#0c0c10"; ctx.beginPath(); ctx.arc(cx, wheelY, wheelR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#3a3a44"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, wheelY, wheelR * 0.58, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#e10600"; ctx.beginPath(); ctx.arc(cx, wheelY, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#8a8f9c"; ctx.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        ctx.beginPath(); ctx.moveTo(cx, wheelY);
        ctx.lineTo(cx + Math.cos(a) * wheelR * 0.55, wheelY + Math.sin(a) * wheelR * 0.55); ctx.stroke();
      }
      // Bump-stop warning flash.
      if (maxTravel > p.rideMm * 0.95) {
        ctx.fillStyle = "rgba(225,6,0,0.9)"; ctx.font = `700 ${Math.max(13, H * 0.038)}px sans-serif`;
        ctx.fillText(my ? "⚠ Bottoming out — travel ကုန်ပြီ!" : "⚠ Bottoming out — out of travel!", W * 0.06, H * 0.16);
      }
      // Displacement graph.
      const GW = graph.width, GH = graph.height;
      gtx.fillStyle = "#14171d"; gtx.fillRect(0, 0, GW, GH);
      gtx.strokeStyle = "#39404d"; gtx.lineWidth = 1;
      gtx.beginPath(); gtx.moveTo(0, GH / 2); gtx.lineTo(GW, GH / 2); gtx.stroke();
      const scale = GH / 2 / 45; // ±45 mm
      const plot = (key: "chassis" | "platform", color: string) => {
        gtx.strokeStyle = color; gtx.lineWidth = 2.5; gtx.beginPath();
        hist.forEach((h, i) => {
          const x = (i / 239) * GW;
          const y = GH / 2 - clamp(h[key], -45, 45) * scale;
          if (i === 0) gtx.moveTo(x, y); else gtx.lineTo(x, y);
        });
        gtx.stroke();
      };
      plot("platform", "#8a8f9c");
      plot("chassis", "#e10600");
      gtx.font = "600 13px sans-serif";
      gtx.fillStyle = "#e10600"; gtx.fillText(my ? "ကားကိုယ် လှုပ်မှု (mm)" : "Chassis movement (mm)", 10, 18);
      gtx.fillStyle = "#8a8f9c"; gtx.fillText(my ? "Actuator (mm)" : "Actuator (mm)", 10, 36);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Suspension rig က ကားရဲ့ ထောင့်တစ်ထောင့် (ဘီးတစ်လုံး) ကို hydraulic actuator ပေါ်တင်ပြီး လှုပ်ခါစမ်းတဲ့ စက်ပါ။ Spring မာလား ပျော့လား၊ damper ထိန်းနိုင်လား ကြည့်ရတယ်။ Quarter-car simplified model သာ ဖြစ်ပါတယ်။"
          : "A suspension rig mounts one corner of the car on a hydraulic actuator and shakes it, to test spring stiffness and damper control. Simplified quarter-car model."}
      </p>
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
        <canvas ref={canvasRef} width={1100} height={500} className="block w-full" role="img"
          aria-label={my ? "Suspension rig ပေါ်က ကားထောင့်" : "Car corner on a suspension rig"} />
      </div>
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
        <canvas ref={graphRef} width={1100} height={190} className="block w-full" role="img"
          aria-label={my ? "Displacement graph" : "Displacement graph"} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Slider label={my ? "Spring rate" : "Spring rate"} value={spring} min={30} max={220} unit=" N/mm" onChange={setSpring} />
        <Slider label={my ? "Damper (critical ရဲ့ %)" : "Damper (% of critical)"} value={damperPct} min={5} max={95} unit="%" onChange={setDamperPct} />
        <Slider label="Ride height" value={rideMm} min={25} max={80} unit=" mm" onChange={setRideMm} />
        <Slider label={my ? "Bump အမြင့်" : "Bump size"} value={bumpMm} min={5} max={40} unit=" mm" onChange={setBumpMm} />
        <Slider label={my ? "Actuator frequency" : "Actuator frequency"} value={freqHz} min={1} max={12} unit=" Hz" onChange={setFreqHz} />
        <div className="flex flex-wrap items-end gap-2">
          <button type="button" className="driver-toggle" aria-pressed={continuous} onClick={() => setContinuous(!continuous)}>
            {continuous ? (my ? "ဆက်တိုက် လှုပ်နေသည်" : "Continuous shake ON") : (my ? "ဆက်တိုက် လှုပ်" : "Continuous shake")}
          </button>
          <button type="button" className="driver-toggle"
            onClick={() => { impulsePendingRef.current = true; }}>
            {my ? "Bump တစ်ချက် ရိုက်" : "Hit one bump"}
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={my ? "Natural frequency (estimate)" : "Natural frequency (estimate)"} value={`${natHz.toFixed(2)} Hz`} sub={verdict} />
        <Stat label={my ? "Damper verdict" : "Damper verdict"} value={`${damperPct}%`} sub={damperVerdict} />
        <Stat label={my ? "Suspension travel (max)" : "Suspension travel (max)"} value={`${readout.travelMm.toFixed(0)} mm`}
          sub={readout.bottoming ? (my ? "⚠ Bottoming out — ride height တင်ပါ / spring မာပါ" : "⚠ Bottoming out — raise ride height or stiffen spring") : (my ? "Travel ကျန်သေးတယ်" : "Travel to spare")} />
        <Stat label={my ? "စမ်းသပ်ချက်" : "Try this"} value={freqHz === Math.round(natHz) ? "≈ resonance!" : `${freqHz} Hz`}
          sub={my ? `Frequency ကို ${natHz.toFixed(1)} Hz (natural) နား ထားရင် resonance ဖြစ်ပြီး အရမ်းခုန်မယ်` : `Set frequency near ${natHz.toFixed(1)} Hz (natural) for resonance — it will bounce hard`} />
      </div>
    </div>
  );
}

/* ============================ Brake Dyno ============================ */

function brakeEffectiveness(tempC: number): number {
  // Carbon brakes: weak cold, best ~400-820°C, fade when overheated.
  if (tempC < 200) return 0.72;
  if (tempC < 400) return 0.72 + ((tempC - 200) / 200) * 0.28;
  if (tempC <= 820) return 1;
  return Math.max(0.6, 1 - ((tempC - 820) / 280) * 0.4);
}

function BrakeRoom({ my }: { my: boolean }) {
  const [duct, setDuct] = useState(50); // cooling duct size %
  const [fromKmh, setFromKmh] = useState(300);
  const [toKmh, setToKmh] = useState(80);
  const [auto, setAuto] = useState(false);
  const [hud, setHud] = useState({ temp: 420, speed: 300, stops: 0, phase: "ready" as string, lastDist: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({ duct, fromKmh, toKmh, auto });
  paramsRef.current = { duct, fromKmh, toKmh, auto };
  const simRef = useRef({ temp: 420, speed: 300, stops: 0, phase: "ready" as "ready" | "braking" | "cooling", dist: 0, lastDist: 0, coolTimer: 0, spin: 0 });
  const brakeNowRef = useRef(false);
  const resetRef = useRef(false);

  const eff = brakeEffectiveness(hud.temp);
  const fadePct = hud.temp > 820 ? Math.round((1 - eff) * 100) : 0;
  const stopDistance = useMemo(() => {
    // Numeric estimate for a stop at the current disc temperature.
    let v = fromKmh / 3.6;
    const vEnd = toKmh / 3.6;
    let d = 0;
    const dt = 0.005;
    while (v > vEnd) {
      const g = (3.1 + (v * 3.6) / 300 * 1.9) * brakeEffectiveness(hud.temp);
      v -= g * 9.81 * dt;
      d += Math.max(v, vEnd) * dt;
    }
    return d;
  }, [fromKmh, toKmh, hud.temp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let last = performance.now();
    let lastHud = 0;
    const sim = simRef.current;
    const draw = (nowMs: number) => {
      const p = paramsRef.current;
      const dtReal = Math.min(0.05, (nowMs - last) / 1000);
      last = nowMs;
      const dt = dtReal * 0.55; // slow motion so the stop is watchable
      if (resetRef.current) {
        resetRef.current = false;
        sim.temp = 420; sim.speed = p.fromKmh; sim.stops = 0; sim.phase = "ready"; sim.lastDist = 0; sim.dist = 0;
      }
      if (brakeNowRef.current && sim.phase !== "braking") {
        brakeNowRef.current = false;
        sim.phase = "braking"; sim.speed = p.fromKmh; sim.dist = 0;
      }
      if (sim.phase === "ready") {
        sim.speed = p.fromKmh;
        if (p.auto) { sim.phase = "braking"; sim.dist = 0; }
      } else if (sim.phase === "braking") {
        const g = (3.1 + (sim.speed / 300) * 1.9) * brakeEffectiveness(sim.temp);
        const vMs = sim.speed / 3.6;
        // Heat in: front disc share of kinetic energy (effective thermal mass).
        sim.temp += (798 * vMs * g * 9.81 * 0.29 * dt) / 2600;
        sim.speed -= g * 9.81 * 3.6 * dt;
        sim.dist += Math.max(sim.speed, 0) / 3.6 * dt;
        if (sim.speed <= p.toKmh) {
          sim.speed = p.toKmh;
          sim.stops += 1;
          sim.lastDist = sim.dist;
          sim.phase = "cooling";
          sim.coolTimer = 0;
        }
      } else {
        // Cooling lap: speed builds back up, duct airflow cools the disc.
        sim.coolTimer += dt;
        sim.speed = Math.min(p.fromKmh, sim.speed + 55 * dt);
        if (p.auto && sim.coolTimer > 4.5) { sim.phase = "braking"; sim.dist = 0; }
        if (!p.auto && sim.coolTimer > 9) sim.phase = "ready";
      }
      // Cooling always applies (duct size + airflow with speed).
      const kCool = 0.012 + (p.duct / 100) * 0.11 * (0.35 + sim.speed / 300);
      sim.temp += (40 - sim.temp) * kCool * dt;
      sim.temp = clamp(sim.temp, 40, 1250);
      sim.spin += (sim.speed / 3.6 / 0.36) * dt * 0.35; // visual spin, slowed
      if (nowMs - lastHud > 120) {
        lastHud = nowMs;
        setHud({ temp: sim.temp, speed: sim.speed, stops: sim.stops, phase: sim.phase, lastDist: sim.lastDist });
      }

      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#14171d"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1d2129"; ctx.fillRect(0, H * 0.06, W, H * 0.88);
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 3; ctx.strokeRect(W * 0.03, H * 0.06, W * 0.94, H * 0.88);
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = "rgba(255,240,200,0.85)";
        ctx.fillRect(W * (0.12 + i * 0.18), H * 0.08, W * 0.08, 5);
      }
      const cx = W * 0.42, cy = H * 0.52, R = H * 0.34;
      // Cooling duct + airflow arrows (bigger duct = bigger arrows).
      const ductW = 26 + p.duct * 0.9;
      ctx.fillStyle = "#39404d";
      ctx.beginPath();
      ctx.moveTo(W * 0.06, cy - ductW); ctx.lineTo(cx - R * 0.55, cy - 26);
      ctx.lineTo(cx - R * 0.55, cy + 26); ctx.lineTo(W * 0.06, cy + ductW);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(110,170,255,0.85)"; ctx.lineWidth = 3;
      const arrowFlow = (nowMs / 9) % 60;
      for (let i = 0; i < 3; i++) {
        const ax = W * 0.1 + ((arrowFlow + i * 60) % 180) * (0.4 + p.duct / 130);
        if (ax > cx - R * 0.6) continue;
        ctx.beginPath(); ctx.moveTo(ax, cy); ctx.lineTo(ax + 26, cy);
        ctx.moveTo(ax + 26, cy); ctx.lineTo(ax + 16, cy - 7);
        ctx.moveTo(ax + 26, cy); ctx.lineTo(ax + 16, cy + 7); ctx.stroke();
      }
      ctx.fillStyle = "#9b978c"; ctx.font = `600 ${Math.max(11, H * 0.03)}px sans-serif`;
      ctx.fillText(my ? "Cooling duct (လေအေးပေးပေါက်)" : "Cooling duct", W * 0.06, cy - ductW - 14);
      // Tyre + disc. Disc colour = temperature.
      ctx.fillStyle = "#0c0c10"; ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2c2c35"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.stroke();
      const heat = clamp((sim.temp - 250) / 800, 0, 1);
      const discCol = heat < 0.35 ? "#3d4149" : heat < 0.65 ? "#8a2a18" : heat < 0.85 ? "#d64a12" : "#ffb03a";
      if (heat > 0.3) {
        const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.5);
        g.addColorStop(0, `rgba(255,${Math.round(90 + heat * 90)},30,${0.35 * heat})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = discCol; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(sim.spin);
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      for (let ring = 0; ring < 3; ring++) {
        const rr = R * (0.45 + ring * 0.22);
        const n = 14 + ring * 6;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + ring * 0.4;
          ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.strokeStyle = "rgba(242,240,234,0.5)"; ctx.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R * 0.4, Math.sin(a) * R * 0.4); ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = "#525b6b"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.16, 0, Math.PI * 2); ctx.fill();
      // Caliper.
      ctx.fillStyle = sim.phase === "braking" ? "#e10600" : "#7a1a12";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.06, -0.55, 0.55);
      ctx.arc(cx, cy, R * 0.62, 0.55, -0.55, true);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f2f0ea"; ctx.font = `700 ${Math.max(11, H * 0.032)}px sans-serif`;
      ctx.fillText("CALIPER", cx + R * 0.66, cy + 5);
      // Sparks while braking hot.
      if (sim.phase === "braking" && sim.temp > 620) {
        ctx.strokeStyle = "rgba(255,190,60,0.9)"; ctx.lineWidth = 2;
        for (let i = 0; i < 14; i++) {
          const sx = cx + R * (0.7 + Math.random() * 0.4);
          const sy = cy + (Math.random() - 0.5) * R * 1.1;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 18 + Math.random() * 30, sy + (Math.random() - 0.5) * 16); ctx.stroke();
        }
      }
      // Speed + phase readout in-canvas.
      ctx.fillStyle = "#f2f0ea"; ctx.font = `700 ${Math.max(16, H * 0.055)}px sans-serif`;
      ctx.fillText(`${Math.round(sim.speed)} km/h`, W * 0.78, H * 0.3);
      ctx.font = `600 ${Math.max(12, H * 0.034)}px sans-serif`;
      ctx.fillStyle = sim.phase === "braking" ? "#e10600" : "#9b978c";
      ctx.fillText(
        sim.phase === "braking" ? (my ? "● ဘရိတ်နင်းနေသည်" : "● BRAKING")
          : sim.phase === "cooling" ? (my ? "အအေးခံနေသည်…" : "Cooling…")
            : (my ? "အဆင်သင့်" : "Ready"),
        W * 0.78, H * 0.38);
      ctx.fillStyle = "#9b978c";
      ctx.fillText(my ? `ရပ်ခဲ့တာ ${sim.stops} ကြိမ်` : `Stops: ${sim.stops}`, W * 0.78, H * 0.46);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  const tempPct = clamp(((hud.temp - 40) / 1160) * 100, 0, 100);
  const zone = hud.temp < 400
    ? (my ? "အေးနေသေးတယ် — carbon brake က ပူမှ ကိုက်တယ်" : "Too cold — carbon brakes need heat to bite")
    : hud.temp <= 820
      ? (my ? "အကောင်းဆုံး အပူချိန်ဇုန် ✓" : "In the sweet spot ✓")
      : (my ? `ပူလွန်းပြီ — fade ${fadePct}% (ဘရိတ် အားလျော့)` : `Overheating — ${fadePct}% fade (braking power dropping)`);

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Brake dyno က ဘရိတ် disc ကို အကြိမ်ကြိမ် ရပ်ခိုင်းပြီး အပူချိန်နဲ့ fade (ပူလွန်းရင် အားလျော့တာ) စမ်းတဲ့ ခုံပါ။ F1 carbon brake က 400–820°C မှာ အကောင်းဆုံးပါ။ Slow-motion နဲ့ ပြထားပြီး ဂဏန်းတွေက simplified estimate ပါ။"
          : "A brake dyno stops the disc again and again to test temperature and fade (power loss when overheated). F1 carbon brakes work best at 400–820°C. Shown in slow motion; numbers are simplified estimates."}
      </p>
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
        <canvas ref={canvasRef} width={1100} height={500} className="block w-full" role="img"
          aria-label={my ? "Brake dyno ပေါ်က disc" : "Brake disc on the dyno"} />
      </div>
      <div className="mt-4">
        <div className="eyebrow">{my ? "Disc အပူချိန်" : "Disc temperature"}: <span className="tnum font-bold">{Math.round(hud.temp)}°C</span> — {zone}</div>
        <div className="relative mt-1 h-4 w-full overflow-hidden border" style={{ borderColor: "var(--border)" }}
          role="img" aria-label={`${Math.round(hud.temp)} degrees Celsius`}>
          <div className="absolute inset-y-0 left-0" style={{ width: "31%", background: "#2e7fe1" }} />
          <div className="absolute inset-y-0" style={{ left: "31%", width: "36%", background: "#2ea84f" }} />
          <div className="absolute inset-y-0" style={{ left: "67%", width: "33%", background: "#e10600" }} />
          <div className="absolute inset-y-0 w-1 bg-white" style={{ left: `calc(${tempPct}% - 2px)` }} />
        </div>
        <div className="tnum mt-1 flex justify-between text-xs text-[var(--dim)]">
          <span>40°C</span><span>400°C</span><span>820°C</span><span>1200°C</span>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Slider label={my ? "Cooling duct အရွယ်" : "Cooling duct size"} value={duct} min={0} max={100} unit="%" onChange={setDuct} />
        <Slider label={my ? "စဘရိတ်အရှိန်" : "Brake from"} value={fromKmh} min={150} max={350} unit=" km/h" onChange={setFromKmh} />
        <Slider label={my ? "အဆုံးအရှိန်" : "Down to"} value={toKmh} min={0} max={150} unit=" km/h" onChange={setToKmh} />
        <div className="flex flex-wrap items-end gap-2">
          <button type="button" className="driver-toggle" onClick={() => { brakeNowRef.current = true; }}>
            {my ? "ဘရိတ် နင်း!" : "Brake now!"}
          </button>
          <button type="button" className="driver-toggle" aria-pressed={auto} onClick={() => setAuto(!auto)}>
            {auto ? (my ? "အကြိမ်ကြိမ် auto: ON" : "Repeated stops: ON") : (my ? "အကြိမ်ကြိမ် auto" : "Repeated stops (auto)")}
          </button>
          <button type="button" className="driver-toggle" onClick={() => { resetRef.current = true; }}>
            {my ? "Reset" : "Reset"}
          </button>
        </div>
        <Stat label={my ? "Fade (အားလျော့)" : "Fade (power loss)"} value={`${fadePct}%`}
          sub={my ? `ဘရိတ် ထိရောက်မှု ${Math.round(eff * 100)}%` : `Braking effectiveness ${Math.round(eff * 100)}%`} />
        <Stat label={my ? `ရပ်ရန် အကွာအဝေး ${fromKmh}→${toKmh} km/h (estimate)` : `Stopping distance ${fromKmh}→${toKmh} km/h (estimate)`}
          value={`${stopDistance.toFixed(0)} m`}
          sub={hud.lastDist > 0 ? (my ? `နောက်ဆုံးရပ်ခဲ့တာ ${hud.lastDist.toFixed(0)} m · စုစုပေါင်း ${hud.stops} ကြိမ်` : `Last stop ${hud.lastDist.toFixed(0)} m · ${hud.stops} stops so far`) : (my ? "ဘရိတ်နင်းကြည့်ပါ" : "Try a stop")} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
        {my
          ? "စမ်းကြည့်ပါ: duct ကို 0% ထားပြီး auto repeated stops ဖွင့်ပါ — disc တဖြည်းဖြည်း ပူလာပြီး 820°C ကျော်ရင် fade တက်လာမယ်၊ ရပ်ရန် အကွာအဝေး ရှည်လာမယ်။ Duct ကြီးဖွင့်ရင် အအေးမြန်ပေမဲ့ တကယ့်ကားမှာတော့ drag ပိုများတယ် — ဒါကြောင့် အဖွဲ့တွေက duct အရွယ်ကို ချိန်ညှိရတယ်။"
          : "Try it: duct at 0% with repeated stops on — the disc climbs past 820°C, fade grows, and stopping distance stretches. A bigger duct cools faster but adds drag on the real car, which is why teams tune duct size carefully."}
      </p>
    </div>
  );
}

/* ============================= Tyre Rig ============================= */

interface Compound { id: string; label: string; labelMy: string; color: string; optTemp: number; width: number; mu: number; optPsi: number }
const COMPOUNDS: Compound[] = [
  { id: "soft", label: "Soft", labelMy: "Soft (အပျော့)", color: "#e10600", optTemp: 115, width: 27, mu: 1.62, optPsi: 22 },
  { id: "medium", label: "Medium", labelMy: "Medium (အလယ်)", color: "#ffd12e", optTemp: 110, width: 34, mu: 1.55, optPsi: 22 },
  { id: "hard", label: "Hard", labelMy: "Hard (အမာ)", color: "#f2f0ea", optTemp: 105, width: 42, mu: 1.47, optPsi: 22.5 },
  { id: "inter", label: "Intermediate", labelMy: "Intermediate (မိုးနည်းနည်း)", color: "#2ea84f", optTemp: 85, width: 30, mu: 1.25, optPsi: 23 },
  { id: "wet", label: "Wet", labelMy: "Wet (မိုးများ)", color: "#2e7fe1", optTemp: 65, width: 28, mu: 1.05, optPsi: 24 },
];

function tyreGrip(c: Compound, tempC: number, psi: number): number {
  const tempF = Math.exp(-Math.pow((tempC - c.optTemp) / c.width, 2));
  const overheat = tempC > c.optTemp + 35 ? Math.max(0.75, 1 - (tempC - c.optTemp - 35) * 0.006) : 1;
  const psiF = clamp(1 - 0.014 * Math.pow(psi - c.optPsi, 2), 0.7, 1);
  return c.mu * tempF * overheat * psiF;
}

function TyreRoom({ my }: { my: boolean }) {
  const [compoundId, setCompoundId] = useState("soft");
  const [tempC, setTempC] = useState(90);
  const [psi, setPsi] = useState(22);
  const c = COMPOUNDS.find((x) => x.id === compoundId) ?? (COMPOUNDS[0] as Compound);
  const grip = tyreGrip(c, tempC, psi);
  const gripPct = Math.round((grip / c.mu) * 100);
  const lateralKg = Math.round(grip * 400); // ~400 kg corner load estimate

  const verdict = tempC < c.optTemp - c.width * 0.7
    ? (my ? "အေးနေသေးတယ် — grip မပြည့်သေး၊ warm-up လိုတယ်" : "Too cold — not gripping yet, needs warm-up")
    : tempC > c.optTemp + c.width * 0.7
      ? (my ? "ပူလွန်းပြီ — grip ကျ၊ တာယာ ပျက်စီးမြန်" : "Overheating — grip falling, tyre degrading fast")
      : (my ? "အကောင်းဆုံး window ထဲမှာ ✓" : "In the sweet window ✓");
  const psiVerdict = Math.abs(psi - c.optPsi) <= 0.7
    ? (my ? "Pressure မှန် ✓" : "Pressure spot on ✓")
    : psi < c.optPsi
      ? (my ? "Pressure နည်း — contact patch ကြီးပေမဲ့ sidewall လှုပ်ပြီး ပူလွယ်" : "Under-inflated — bigger patch but sidewall flexes and overheats")
      : (my ? "Pressure များ — contact patch သေးပြီး grip လျော့" : "Over-inflated — smaller contact patch, less grip");

  // Grip-vs-temp chart (SVG).
  const CW = 720, CH = 320, PL = 48, PR = 20, PT = 18, PB = 38;
  const xFor = (t: number) => PL + ((t - 20) / 140) * (CW - PL - PR);
  const yFor = (g: number) => CH - PB - (g / 1.8) * (CH - PT - PB);
  const curvePath = COMPOUNDS.filter((x) => x.id === compoundId).flatMap(() => {
    const pts: string[] = [];
    for (let t = 20; t <= 160; t += 4) pts.push(`${t === 20 ? "M" : "L"}${xFor(t).toFixed(1)},${yFor(tyreGrip(c, t, psi)).toFixed(1)}`);
    return pts;
  }).join(" ");
  const winL = xFor(c.optTemp - c.width * 0.7);
  const winR = xFor(c.optTemp + c.width * 0.7);
  // Tyre squash: lower pressure = flatter, wider contact patch.
  const squash = clamp(1 - (22 - psi) * 0.012, 0.9, 1.04);
  const patchW = clamp(120 + (22 - psi) * 14, 70, 190);
  const heatGlow = clamp((tempC - 60) / 90, 0, 1);

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Tyre rig က တာယာကို စက်ပေါ်တင် လှိမ့်ပြီး အပူချိန် / pressure အလိုက် grip တိုင်းတဲ့ ခုံပါ။ Compound တိုင်းမှာ အကောင်းဆုံး အပူချိန် window ရှိတယ်။ ဂဏန်းတွေက simplified estimate ပါ။"
          : "A tyre rig rolls the tyre on a test drum and measures grip against temperature and pressure. Every compound has a sweet temperature window. Numbers are simplified estimates."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Compound">
        {COMPOUNDS.map((x) => (
          <button key={x.id} type="button" className="driver-toggle" aria-pressed={compoundId === x.id}
            onClick={() => setCompoundId(x.id)}>
            <span aria-hidden="true" style={{ color: x.color }}>● </span>{my ? x.labelMy : x.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="border p-3 text-center" style={{ borderColor: "var(--border)", background: "#14171d" }}>
          <svg viewBox="0 0 240 240" className="mx-auto block w-full max-w-[240px]" role="img"
            aria-label={my ? `${c.label} တာယာ` : `${c.label} tyre`}>
            <defs>
              <radialGradient id="tyreHeat" cx="50%" cy="50%" r="50%">
                <stop offset="55%" stopColor="rgba(255,90,30,0)" />
                <stop offset="100%" stopColor={`rgba(255,90,30,${0.55 * heatGlow})`} />
              </radialGradient>
            </defs>
            <g transform={`translate(120 118) scale(1 ${squash}) translate(-120 -118)`}>
              <circle cx="120" cy="118" r="96" fill="#0c0c10" stroke="#2c2c35" strokeWidth="3" />
              <circle cx="120" cy="118" r="96" fill="url(#tyreHeat)" />
              <circle cx="120" cy="118" r="80" fill="none" stroke={c.color} strokeWidth="7" />
              <circle cx="120" cy="118" r="52" fill="#1d2129" stroke="#39404d" strokeWidth="3" />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.5;
                return <line key={i} x1="120" y1="118" x2={120 + Math.cos(a) * 48} y2={118 + Math.sin(a) * 48} stroke="#8a8f9c" strokeWidth="6" />;
              })}
              <circle cx="120" cy="118" r="10" fill="#e10600" />
            </g>
            <rect x={120 - patchW / 2} y="222" width={patchW} height="7" fill="#ffd12e" />
            <text x="120" y="240" textAnchor="middle" fill="#9b978c" fontSize="11">
              {my ? "Contact patch (မြေထိတဲ့နေရာ)" : "Contact patch"}
            </text>
          </svg>
          <div className="tnum text-sm">
            <span className="font-bold" style={{ color: c.color }}>{my ? c.labelMy : c.label}</span>
            {" · "}{tempC}°C · {psi.toFixed(1)} psi
          </div>
        </div>
        <div className="overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
          <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
            aria-label={my ? "အပူချိန်အလိုက် grip graph" : "Grip versus temperature graph"}>
            <rect x={winL} y={PT} width={Math.max(winR - winL, 0)} height={CH - PT - PB} fill="rgba(46,168,79,0.16)" />
            {[0.5, 1.0, 1.5].map((g) => (
              <g key={g}>
                <line x1={PL} x2={CW - PR} y1={yFor(g)} y2={yFor(g)} stroke="#2c2c35" strokeWidth="1" />
                <text x={PL - 6} y={yFor(g) + 4} textAnchor="end" fill="#9b978c" fontSize="12">{g.toFixed(1)}</text>
              </g>
            ))}
            <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
            <path d={curvePath} fill="none" stroke={c.color} strokeWidth="3" />
            <line x1={xFor(tempC)} x2={xFor(tempC)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx={xFor(tempC)} cy={yFor(grip)} r="6" fill={c.color} stroke="#fff" strokeWidth="1.5" />
            <text x={PL - 6} y={PT + 4} textAnchor="end" fill="#9b978c" fontSize="12">μ</text>
            <text x={(winL + winR) / 2} y={PT + 14} textAnchor="middle" fill="#2ea84f" fontSize="12" fontWeight="700">
              {my ? "window" : "window"}
            </text>
            {[20, 60, 100, 140, 160].map((t) => (
              <text key={t} x={xFor(t)} y={CH - 14} textAnchor="middle" fill="#9b978c" fontSize="12">{t}°C</text>
            ))}
          </svg>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Slider label={my ? "တာယာ အပူချိန်" : "Tyre temperature"} value={tempC} min={20} max={160} unit="°C" onChange={setTempC} />
        <Slider label={my ? "Pressure" : "Pressure"} value={psi} min={18} max={28} step={0.1} unit=" psi" onChange={(n) => setPsi(Math.round(n * 10) / 10)} />
        <Stat label={my ? "Grip μ (estimate)" : "Grip μ (estimate)"} value={grip.toFixed(2)}
          sub={my ? `peak ရဲ့ ${gripPct}% · ${verdict}` : `${gripPct}% of peak · ${verdict}`} />
        <Stat label={my ? "Peak grip / lateral force" : "Peak grip / lateral force"} value={`μ ${c.mu.toFixed(2)}`}
          sub={my ? `ထောင့်တစ်ထောင့် ~400 kg load မှာ ဘေးတိုက်အား ~${lateralKg} kg · ${psiVerdict}` : `~${lateralKg} kg sideways force at ~400 kg corner load · ${psiVerdict}`} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
        {my
          ? "စမ်းကြည့်ပါ: Soft ကို 60°C မှာထားရင် grip အများကြီး ကျတယ် — ဒါကြောင့် out-lap မှာ တာယာ ပူအောင် လုပ်ရတယ်။ Wet တာယာကတော့ အပူချိန် နိမ့်မှာပဲ အကောင်းဆုံး — မိုးရွာရင် လမ်းက အေးနေလို့ပါ။ Pressure လွန်ရင် contact patch သေးသွားတာ ဘယ်ဘက်ပုံမှာ ကြည့်ပါ။"
          : "Try it: a Soft at 60°C loses most of its grip — that is why drivers warm tyres on the out-lap. The Wet peaks at low temperature because a rainy track is cold. Push pressure too high and watch the contact patch shrink on the left."}
      </p>
    </div>
  );
}

/* =========================== Garage Showroom =========================== */

const CAR_COLOURS = [
  { id: "red", label: "Racing Red", labelMy: "အနီ", hex: "#e10600" },
  { id: "blue", label: "Deep Blue", labelMy: "အပြာ", hex: "#1d4ed8" },
  { id: "green", label: "British Green", labelMy: "အစိမ်း", hex: "#0f7a4d" },
  { id: "orange", label: "Papaya Orange", labelMy: "လိမ္မော်", hex: "#ff7a1a" },
  { id: "silver", label: "Silver", labelMy: "ငွေ", hex: "#c9ccd4" },
  { id: "black", label: "Carbon Black", labelMy: "အမည်း", hex: "#23232b" },
  { id: "yellow", label: "Sun Yellow", labelMy: "အဝါ", hex: "#ffd12e" },
  { id: "teal", label: "Teal", labelMy: "စိမ်းပြာ", hex: "#0e9594" },
];
const CAR_PATTERNS = [
  { id: "plain", label: "Plain", labelMy: "ရိုးရိုး" },
  { id: "stripe", label: "Centre stripe", labelMy: "အလယ်စင်း" },
  { id: "twotone", label: "Two-tone", labelMy: "နှစ်ရောင်" },
  { id: "carbon", label: "Carbon accents", labelMy: "Carbon အကွက်" },
];
// Simplified headline specs per era (estimates for teaching, not team data).
const ERA_SPECS: Record<string, { topKmh: number; zero100: number; gears: string }> = {
  "1950s": { topKmh: 290, zero100: 4.5, gears: "4–5" },
  "1960s": { topKmh: 300, zero100: 3.8, gears: "5–6" },
  "1970s": { topKmh: 320, zero100: 3.2, gears: "5–6" },
  "1980s": { topKmh: 340, zero100: 2.9, gears: "5–6" },
  "1990s": { topKmh: 330, zero100: 2.7, gears: "6–7" },
  "2000s": { topKmh: 350, zero100: 2.5, gears: "7" },
  "2014": { topKmh: 340, zero100: 2.5, gears: "8" },
  "2022": { topKmh: 345, zero100: 2.4, gears: "8" },
  "2026": { topKmh: 350, zero100: 2.4, gears: "8" },
};

function GarageRoom({ my, eraId, setEraId }: { my: boolean; eraId: string; setEraId: (id: string) => void }) {
  const [colourId, setColourId] = useState("red");
  const [patternId, setPatternId] = useState("stripe");
  const [spinning, setSpinning] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ eraId, colourId, patternId, spinning });
  stateRef.current = { eraId, colourId, patternId, spinning };
  const era = ERAS.find((e) => e.id === eraId) ?? (ERAS[8] as EraAero);
  const spec = ENGINES[eraId] ?? (ENGINES["2026"] as EngineSpec);
  const headline = ERA_SPECS[eraId] ?? { topKmh: 350, zero100: 2.4, gears: "8" };
  const colour = CAR_COLOURS.find((c) => c.id === colourId) ?? (CAR_COLOURS[0] as (typeof CAR_COLOURS)[number]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const draw = (nowMs: number) => {
      const st = stateRef.current;
      const e = ERAS.find((x) => x.id === st.eraId) ?? (ERAS[8] as EraAero);
      const col = (CAR_COLOURS.find((c) => c.id === st.colourId) ?? CAR_COLOURS[0] as (typeof CAR_COLOURS)[number]).hex;
      const dt = Math.min(0.05, (nowMs - last) / 1000);
      last = nowMs;
      if (st.spinning) t += dt;
      const W = canvas.width, H = canvas.height;
      // Showroom: wall panels, spotlights, glossy floor.
      ctx.fillStyle = "#101218"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#181c24"; ctx.fillRect(0, 0, W, H * 0.72);
      ctx.strokeStyle = "#262c38"; ctx.lineWidth = 2;
      for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo((W / 8) * i, 0); ctx.lineTo((W / 8) * i, H * 0.72); ctx.stroke(); }
      for (let i = 0; i < 4; i++) {
        const sx = W * (0.16 + i * 0.23);
        ctx.fillStyle = "rgba(255,240,200,0.9)"; ctx.fillRect(sx - 22, 10, 44, 6);
        const g = ctx.createLinearGradient(sx, 16, sx, H * 0.78);
        g.addColorStop(0, "rgba(255,240,200,0.16)"); g.addColorStop(1, "rgba(255,240,200,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(sx - 20, 16); ctx.lineTo(sx + 20, 16);
        ctx.lineTo(sx + W * 0.13, H * 0.78); ctx.lineTo(sx - W * 0.13, H * 0.78); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = "#14171d"; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      // Turntable disc + rim lights.
      const cx = W * 0.5, floorY = H * 0.8;
      ctx.fillStyle = "#222833";
      ctx.beginPath(); ctx.ellipse(cx, floorY, W * 0.36, H * 0.085, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, floorY, W * 0.36, H * 0.085, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + t * 0.5;
        ctx.fillStyle = i % 2 ? "rgba(225,6,0,0.85)" : "rgba(255,209,46,0.85)";
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(a) * W * 0.345, floorY + Math.sin(a) * H * 0.078, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Car on the turntable: horizontal squash simulates the side profile
      // rotating toward/away from the viewer; direction flips each half turn.
      const turn = Math.cos(t * 0.55);
      const squash = 0.32 + 0.68 * Math.abs(turn);
      const flip = turn < 0 ? -1 : 1;
      const carW = W * 0.56 * squash;
      const carBase = floorY - H * 0.02;
      const wr = H * 0.105;
      const y0 = carBase;
      const X = (rel: number) => cx + flip * rel * carW; // rel: -0.5 rear .. +0.5 front
      // Reflection on the glossy floor.
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.beginPath(); ctx.ellipse(cx, floorY + H * 0.05, carW * 0.52, H * 0.045, 0, 0, Math.PI * 2); ctx.fill();
      const wheel = (rel: number, r: number) => {
        const x = X(rel);
        ctx.fillStyle = "#0c0c10"; ctx.beginPath(); ctx.ellipse(x, y0 - r, r * (0.45 + 0.55 * squash), r, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#3a3a44"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(x, y0 - r, r * 0.55 * (0.45 + 0.55 * squash), r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y0 - r, 5, 0, Math.PI * 2); ctx.fill();
      };
      // Body.
      ctx.fillStyle = col;
      ctx.beginPath();
      if (e.classic) {
        ctx.moveTo(X(-0.46), y0 - wr * 0.7);
        ctx.quadraticCurveTo(X(-0.2), y0 - H * 0.34, X(0.02), y0 - H * 0.27);
        ctx.quadraticCurveTo(X(0.3), y0 - H * 0.23, X(0.48), y0 - wr * 0.85);
        ctx.lineTo(X(0.48), y0 - wr * 0.35);
        ctx.lineTo(X(-0.46), y0 - wr * 0.35);
      } else {
        ctx.moveTo(X(-0.44), y0 - H * 0.17);
        ctx.quadraticCurveTo(X(-0.22), y0 - H * 0.34, X(-0.02), y0 - H * 0.34);
        ctx.quadraticCurveTo(X(0.16), y0 - H * 0.25, X(0.3), y0 - H * 0.15);
        ctx.quadraticCurveTo(X(0.44), y0 - H * 0.1, X(0.49), y0 - wr * 0.45);
        ctx.lineTo(X(-0.44), y0 - wr * 0.4);
      }
      ctx.closePath(); ctx.fill();
      // Pattern overlays.
      if (st.patternId === "stripe") {
        ctx.fillStyle = "#f2f0ea";
        ctx.fillRect(Math.min(X(-0.36), X(0.4)), y0 - H * 0.21, Math.abs(X(0.4) - X(-0.36)), 7);
        ctx.fillStyle = "#16161d";
        ctx.fillRect(Math.min(X(-0.36), X(0.4)), y0 - H * 0.21 + 9, Math.abs(X(0.4) - X(-0.36)), 4);
      } else if (st.patternId === "twotone") {
        ctx.fillStyle = "#16161d";
        ctx.beginPath();
        ctx.moveTo(X(-0.44), y0 - H * 0.13);
        ctx.lineTo(X(0.49), y0 - H * 0.1);
        ctx.lineTo(X(0.49), y0 - wr * 0.4);
        ctx.lineTo(X(-0.44), y0 - wr * 0.4);
        ctx.closePath(); ctx.fill();
      } else if (st.patternId === "carbon") {
        ctx.fillStyle = "rgba(10,10,14,0.85)";
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.translate(X(-0.3 + i * 0.16), y0 - H * 0.17);
          ctx.rotate(flip * -0.5);
          ctx.fillRect(-carW * 0.035, -6, carW * 0.07, 12);
          ctx.restore();
        }
      }
      // Cockpit, helmet, halo hint, wings.
      ctx.fillStyle = "#16161d";
      ctx.beginPath(); ctx.ellipse(X(e.classic ? -0.16 : -0.04), y0 - H * 0.325, carW * 0.07, H * 0.05, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd12e";
      ctx.beginPath(); ctx.arc(X(e.classic ? -0.16 : -0.04), y0 - H * 0.355, H * 0.042, 0, Math.PI * 2); ctx.fill();
      if (!e.classic) {
        ctx.strokeStyle = "#16161d"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(X(-0.03), y0 - H * 0.32, carW * 0.09, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        ctx.fillStyle = "#16161d";
        ctx.fillRect(Math.min(X(0.34), X(0.5)), y0 - H * 0.08, Math.abs(X(0.5) - X(0.34)), 8);
        const rwY = y0 - H * (0.18 + e.wingH * 0.19);
        ctx.fillRect(X(-0.44) - 3, rwY, 6, y0 - H * 0.15 - rwY);
        ctx.fillStyle = col;
        ctx.fillRect(Math.min(X(-0.5), X(-0.38)), rwY - 5, Math.abs(X(-0.38) - X(-0.5)), 10);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(X(-0.15), y0 - H * 0.38, carW * 0.045, H * 0.045, flip * -0.4, 0, Math.PI * 2); ctx.fill();
      }
      wheel(0.36, wr); wheel(-0.36, wr * 1.05);
      // Name plate.
      ctx.fillStyle = "rgba(16,18,24,0.85)";
      ctx.fillRect(cx - 150, H * 0.9, 300, 34);
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 2; ctx.strokeRect(cx - 150, H * 0.9, 300, 34);
      ctx.fillStyle = "#f2f0ea"; ctx.font = `700 ${Math.max(13, H * 0.034)}px sans-serif`; ctx.textAlign = "center";
      ctx.fillText(e.label.toUpperCase(), cx, H * 0.9 + 23);
      ctx.textAlign = "left";
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  const bar = (label: string, value: number, max: number, display: string) => (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-[var(--dim)]">{label}</span>
        <span className="tnum font-bold">{display}</span>
      </div>
      <div className="mt-1 h-2.5 w-full" style={{ background: "var(--border)" }}>
        <div className="h-full" style={{ width: `${clamp((value / max) * 100, 2, 100)}%`, background: colour.hex }} />
      </div>
    </div>
  );

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Garage showroom မှာ ကားကို turntable ပေါ်တင်ပြီး era / အရောင် / pattern ပြောင်း ကြည့်နိုင်တယ်။ Spec တွေက simplified estimate ပါ။"
          : "The garage showroom puts the car on a turntable — change era, colour and pattern to preview it. Specs are simplified estimates."}
      </p>
      <EraButtons eraId={eraId} setEraId={setEraId} />
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#101218" }}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? `${era.label} ကား showroom turntable ပေါ်မှာ` : `${era.label} car on the showroom turntable`} />
      </div>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="eyebrow">{my ? "အရောင်" : "Colour"}: <span className="font-bold">{my ? colour.labelMy : colour.label}</span></div>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Colour">
            {CAR_COLOURS.map((c) => (
              <button key={c.id} type="button" aria-label={c.label} aria-pressed={colourId === c.id}
                onClick={() => setColourId(c.id)}
                className="h-10 w-10 border-2"
                style={{ background: c.hex, borderColor: colourId === c.id ? "#f2f0ea" : "var(--border)" }} />
            ))}
          </div>
          <div className="eyebrow mt-4">{my ? "Pattern" : "Pattern"}</div>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pattern">
            {CAR_PATTERNS.map((p) => (
              <button key={p.id} type="button" className="driver-toggle" aria-pressed={patternId === p.id}
                onClick={() => setPatternId(p.id)}>{my ? p.labelMy : p.label}</button>
            ))}
            <button type="button" className="driver-toggle" aria-pressed={spinning} onClick={() => setSpinning(!spinning)}>
              {spinning ? (my ? "Turntable ရပ်" : "Stop turntable") : (my ? "Turntable လှည့်" : "Spin turntable")}
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
            {my ? spec.noteMy : spec.note}{" "}
            {my
              ? "Era ပြောင်းကြည့်ပါ — 1950s က wing မရှိတဲ့ အင်ဂျင်ရှေ့ကား၊ 2026 က halo နဲ့ ground-effect ကား ဖြစ်သွားမယ်။"
              : "Switch eras — the 1950s car is a wingless front-engine machine; the 2026 car gains a halo and ground-effect bodywork."}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="eyebrow">{era.label} — {my ? "spec (estimate)" : "specs (estimates)"}</div>
          {bar(my ? "Power" : "Power", spec.peakHp, 1050, `${spec.peakHp.toLocaleString()} hp`)}
          {bar(my ? "အလေးချိန်" : "Weight", era.massKg, 850, `${era.massKg} kg`)}
          {bar("Downforce", era.downforce, 100, era.downforce === 0 ? (my ? "မရှိ (wing မပါ)" : "none (no wings)") : `${era.downforce}/100`)}
          {bar(my ? "Top speed" : "Top speed", headline.topKmh, 360, `~${headline.topKmh} km/h`)}
          <div className="grid grid-cols-3 gap-3 text-center">
            <Stat label="0–100 km/h" value={`~${headline.zero100.toFixed(1)}s`} />
            <Stat label={my ? "Gear" : "Gears"} value={headline.gears} />
            <Stat label={my ? "အင်ဂျင်" : "Engine"} value={my ? spec.nameMy : spec.name} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====================== Weather Radar Tyre Tool ====================== */

// Deterministic forecast shape: rain builds to a peak then eases off.
function forecastFactor(minutesAhead: number): number {
  const peak = Math.exp(-Math.pow((minutesAhead - 28) / 22, 2));
  return 0.55 + 1.15 * peak;
}

function recommendCompound(rainMmH: number, trackTempC: number, trendUp: boolean, my: boolean): { compound: Compound; reason: string } {
  const byId = (id: string) => COMPOUNDS.find((c) => c.id === id) ?? (COMPOUNDS[1] as Compound);
  if (rainMmH >= 7.5) {
    return { compound: byId("wet"), reason: my ? "မိုး ပြင်းတယ်၊ ရေအိုင်နိုင်တယ် — Wet တာယာက ရေကို အများဆုံး ဖယ်ပေးနိုင်တယ်။" : "Heavy rain, standing water likely — the Wet clears the most water." };
  }
  if (rainMmH >= 2) {
    return { compound: byId("inter"), reason: my ? "လမ်း စိုနေပြီ ဒါပေမဲ့ ရေမအိုင်သေး — Intermediate က အမှန်ဆုံး ရွေးချယ်မှု။" : "Track is wet but no standing water — Intermediate is the right call." };
  }
  if (rainMmH >= 0.5) {
    return trendUp
      ? { compound: byId("inter"), reason: my ? "မိုး စရွာနေပြီး ပိုပြင်းလာမယ် — စောစော Inter တပ်ထားတာ ပိုလုံခြုံတယ်။" : "Rain arriving and building — fit Inters early to be safe." }
      : { compound: byId("medium"), reason: my ? "မိုး နည်းနည်း၊ ခြောက်လာမယ် — slick နဲ့ ထိန်းပြီး drying line စောင့်ပါ။" : "Light rain and drying — stay on slicks and wait for the drying line." };
  }
  if (trackTempC >= 38) {
    return { compound: byId("hard"), reason: my ? "လမ်း ပူနေတယ် — Hard က အပူဒဏ်ခံပြီး ကြာကြာ ခံတယ်။" : "Hot track — the Hard survives the heat and lasts." };
  }
  if (trackTempC <= 22) {
    return { compound: byId("soft"), reason: my ? "လမ်း အေးနေတယ် — Soft က အပူ မြန်မြန်ရပြီး grip ပြည့်တယ်။" : "Cold track — the Soft warms up fast and grips." };
  }
  return { compound: byId("medium"), reason: my ? "ခြောက်သွေ့ပြီး အပူချိန် ပုံမှန် — Medium က grip နဲ့ သက်တမ်း မျှတတယ်။" : "Dry with normal track temperature — Medium balances grip and life." };
}

function WeatherRoom({ my }: { my: boolean }) {
  const [rainMmH, setRainMmH] = useState(3);
  const [minutesAhead, setMinutesAhead] = useState(20);
  const [trackTempC, setTrackTempC] = useState(30);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({ rainMmH, minutesAhead });
  paramsRef.current = { rainMmH, minutesAhead };

  const rainAtTime = Math.round(rainMmH * forecastFactor(minutesAhead) * 10) / 10;
  const trendUp = forecastFactor(minutesAhead + 10) > forecastFactor(minutesAhead);
  const recNow = recommendCompound(rainMmH, trackTempC, forecastFactor(10) > forecastFactor(0), my);
  const recLater = recommendCompound(rainAtTime, trackTempC, trendUp, my);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    // Fixed rain cells; size/colour scale with intensity.
    const cells = Array.from({ length: 26 }, (_, i) => ({
      a: (i * 2.399) % (Math.PI * 2),
      r: 0.18 + ((i * 37) % 70) / 100,
      s: 0.5 + ((i * 53) % 50) / 50,
    }));
    const draw = (nowMs: number) => {
      const p = paramsRef.current;
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46;
      ctx.fillStyle = "#0d141c"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#12202e"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2b4258"; ctx.lineWidth = 2;
      [0.33, 0.66, 1].forEach((f) => { ctx.beginPath(); ctx.arc(cx, cy, R * f, 0, Math.PI * 2); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
      ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
      // Rain cells drift slowly; colour = intensity at selected time.
      const effRain = p.rainMmH * forecastFactor(p.minutesAhead);
      const drift = nowMs / 60000;
      for (const cell of cells) {
        const a = cell.a + drift * 0.7;
        const rr = ((cell.r + drift * 0.35) % 0.95) * R;
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr * 0.92;
        const size = (10 + effRain * 7) * cell.s;
        const col = effRain >= 7.5 ? "rgba(225,60,40,0.55)" : effRain >= 2 ? "rgba(255,190,40,0.5)" : effRain >= 0.5 ? "rgba(60,200,110,0.5)" : "rgba(90,160,220,0.28)";
        if (effRain < 0.15) continue;
        const g = ctx.createRadialGradient(x, y, 0, x, y, size);
        g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
      }
      // Circuit marker at centre.
      ctx.strokeStyle = "#f2f0ea"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 0.2, R * 0.12, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#e10600"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f2f0ea"; ctx.font = "700 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(my ? "ပြိုင်ကွင်း" : "CIRCUIT", cx, cy + R * 0.2 + 16);
      ctx.textAlign = "left";
      // Radar sweep.
      const sweepA = (nowMs / 1400) % (Math.PI * 2);
      ctx.fillStyle = "rgba(120,255,170,0.10)";
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, sweepA - 0.55, sweepA); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(120,255,170,0.8)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepA) * R, cy + Math.sin(sweepA) * R); ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  // Forecast timeline chart (SVG).
  const CW = 720, CH = 220, PL = 44, PR = 16, PT = 16, PB = 32;
  const maxRain = Math.max(10, rainMmH * 1.8);
  const xFor = (m: number) => PL + (m / 60) * (CW - PL - PR);
  const yFor = (r: number) => CH - PB - (r / maxRain) * (CH - PT - PB);
  const line = Array.from({ length: 31 }, (_, i) => {
    const m = i * 2;
    return `${i === 0 ? "M" : "L"}${xFor(m).toFixed(1)},${yFor(rainMmH * forecastFactor(m)).toFixed(1)}`;
  }).join(" ");

  const recCard = (title: string, rain: number, rec: { compound: Compound; reason: string }) => (
    <div className="border p-3" style={{ borderColor: "var(--border)" }}>
      <div className="eyebrow">{title} · {rain.toFixed(1)} mm/h</div>
      <div className="mt-1 flex items-center gap-2 text-xl font-bold">
        <span aria-hidden="true" style={{ color: rec.compound.color }}>●</span>
        {my ? rec.compound.labelMy : rec.compound.label}
      </div>
      <p className="mt-1 text-sm text-[var(--dim)]">{rec.reason}</p>
    </div>
  );

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Weather radar က မိုးတိမ်တွေ ပြိုင်ကွင်းဆီ လာနေတာ ကြည့်ပြီး ဘယ် compound တပ်ရမလဲ ဆုံးဖြတ်တဲ့ tool ပါ။ မိုးပြင်းအား ချိန်ပါ၊ timeline ကို ရွှေ့ပြီး နောက်တစ်နာရီ ခန့်မှန်းချက် ကြည့်ပါ။ Simplified estimate ပါ။"
          : "The weather radar watches rain cells heading for the circuit and calls the tyre compound. Set the rain intensity, scrub the timeline to see the next hour. Simplified estimate."}
      </p>
      <div className="mt-3 grid gap-4 lg:grid-cols-[340px_1fr]">
        <div className="overflow-hidden border" style={{ borderColor: "var(--border)", background: "#0d141c" }}>
          <canvas ref={canvasRef} width={560} height={520} className="block w-full" role="img"
            aria-label={my ? "မိုး radar" : "Rain radar"} />
        </div>
        <div>
          <div className="overflow-hidden border" style={{ borderColor: "var(--border)", background: "#14171d" }}>
            <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
              aria-label={my ? "နောက် ၆၀ မိနစ် မိုးခန့်မှန်း" : "Rain forecast next 60 minutes"}>
              <rect x={PL} y={yFor(7.5)} width={CW - PL - PR} height={Math.max(yFor(2) - yFor(7.5), 0)} fill="rgba(255,190,40,0.10)" />
              <rect x={PL} y={PT} width={CW - PL - PR} height={Math.max(yFor(7.5) - PT, 0)} fill="rgba(225,60,40,0.10)" />
              <text x={CW - PR - 4} y={yFor(7.5) - 5} textAnchor="end" fill="#e10600" fontSize="12" fontWeight="700">Wet ≥7.5</text>
              <text x={CW - PR - 4} y={yFor(2) - 5} textAnchor="end" fill="#ffbe28" fontSize="12" fontWeight="700">Inter ≥2</text>
              <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
              <path d={line} fill="none" stroke="#5aa0dc" strokeWidth="3" />
              <line x1={xFor(minutesAhead)} x2={xFor(minutesAhead)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
              <circle cx={xFor(minutesAhead)} cy={yFor(rainAtTime)} r="6" fill="#5aa0dc" stroke="#fff" strokeWidth="1.5" />
              {[0, 15, 30, 45, 60].map((m) => (
                <text key={m} x={xFor(m)} y={CH - 10} textAnchor="middle" fill="#9b978c" fontSize="12">+{m}m</text>
              ))}
              <text x={PL - 6} y={PT + 4} textAnchor="end" fill="#9b978c" fontSize="12">mm/h</text>
            </svg>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Slider label={my ? "မိုးပြင်းအား (ယခု)" : "Rain intensity (now)"} value={rainMmH} min={0} max={15} step={0.5} unit=" mm/h" onChange={setRainMmH} />
            <Slider label={my ? "Timeline (နောက်)" : "Timeline (ahead)"} value={minutesAhead} min={0} max={60} step={5} unit=" min" onChange={setMinutesAhead} />
            <Slider label={my ? "လမ်း အပူချိန်" : "Track temperature"} value={trackTempC} min={10} max={55} unit="°C" onChange={setTrackTempC} />
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {recCard(my ? "ယခု တပ်ရန်" : "Fit now", rainMmH, recNow)}
        {recCard(my ? `နောက် ${minutesAhead} မိနစ်မှာ` : `In ${minutesAhead} minutes`, rainAtTime, recLater)}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
        {my
          ? "စမ်းကြည့်ပါ: မိုး 3 mm/h ထားပြီး timeline ကို +30 min ရွှေ့ပါ — မိုး ပိုပြင်းလာပြီး Wet လိုလာနိုင်တယ်။ မိုး 0 ထားရင် လမ်း အပူချိန်အလိုက် Soft / Medium / Hard ရွေးပေးမယ်။ အဖွဲ့တွေက radar ကြည့်ပြီး pit stop timing ကို ဒီလိုပဲ ဆုံးဖြတ်ကြတယ်။"
          : "Try it: rain at 3 mm/h, scrub to +30 min — it builds toward Wet territory. Set rain to 0 and track temperature picks Soft / Medium / Hard instead. Teams time pit stops off exactly this radar picture."}
      </p>
    </div>
  );
}

/* ========================== Simulator Room ========================== */

function SimulatorRoom({ my }: { my: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"idle" | "lights" | "go" | "done" | "false">("idle");
  const [lit, setLit] = useState(0);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<number[]>([]);
  const timersRef = useRef<number[]>([]);
  const goAtRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const draw = (nowMs: number) => {
      const t = nowMs / 1000;
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#101218"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#181c24"; ctx.fillRect(0, 0, W, H * 0.78);
      ctx.fillStyle = "#14171d"; ctx.fillRect(0, H * 0.78, W, H * 0.22);
      // LED strip + poster.
      ctx.fillStyle = `hsl(${(t * 40) % 360} 80% 55%)`;
      ctx.fillRect(W * 0.04, H * 0.06, W * 0.92, 5);
      ctx.fillStyle = "#1d2129"; ctx.strokeStyle = "#39404d"; ctx.lineWidth = 2;
      ctx.fillRect(W * 0.05, H * 0.14, W * 0.13, H * 0.3); ctx.strokeRect(W * 0.05, H * 0.14, W * 0.13, H * 0.3);
      ctx.fillStyle = "#e10600"; ctx.font = `700 ${Math.max(12, H * 0.04)}px sans-serif`;
      ctx.fillText("SIM", W * 0.075, H * 0.24);
      ctx.fillStyle = "#9b978c"; ctx.font = `600 ${Math.max(10, H * 0.028)}px sans-serif`;
      ctx.fillText(my ? "လေ့ကျင့်ခန်း" : "PRACTICE", W * 0.065, H * 0.3);
      // Triple screens with a moving track view.
      const screen = (x: number, y: number, w: number, h: number, skew: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.transform(1, skew, 0, 1, 0, 0);
        ctx.fillStyle = "#05070c"; ctx.fillRect(-4, -4, w + 8, h + 8);
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
        sky.addColorStop(0, "#7db6e8"); sky.addColorStop(1, "#cfe6f7");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.55);
        ctx.fillStyle = "#3f7a3a"; ctx.fillRect(0, h * 0.55, w, h * 0.45);
        // Road trapezoid + moving centre dashes.
        ctx.fillStyle = "#2c2c35";
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.55); ctx.lineTo(w * 0.58, h * 0.55);
        ctx.lineTo(w * 0.92, h); ctx.lineTo(w * 0.08, h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f2f0ea";
        for (let i = 0; i < 6; i++) {
          const k = ((i / 6) + (t * 0.9) % (1 / 6)) % 1;
          const yy = h * 0.55 + k * k * h * 0.45;
          const ww = 2 + k * 10;
          ctx.fillRect(w / 2 - ww / 2, yy, ww, 3 + k * 12);
        }
        // Kerbs.
        ctx.fillStyle = "#e10600";
        ctx.fillRect(w * 0.06, h * 0.9, w * 0.1, h * 0.06);
        ctx.fillRect(w * 0.84, h * 0.9, w * 0.1, h * 0.06);
        ctx.restore();
      };
      const sw = W * 0.27, sh = H * 0.4, sy = H * 0.13;
      screen(W * 0.2, sy + H * 0.03, sw * 0.82, sh * 0.9, 0.06);
      screen(W * 0.72, sy + H * 0.03, sw * 0.82, sh * 0.9, -0.06);
      screen(W * 0.365, sy, sw, sh, 0);
      // Rig frame + seat + driver + wheel.
      const cx = W * 0.5, floorY = H * 0.86;
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx - W * 0.17, floorY); ctx.lineTo(cx + W * 0.17, floorY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - W * 0.13, floorY); ctx.lineTo(cx - W * 0.05, H * 0.58); ctx.stroke();
      // Bucket seat.
      ctx.fillStyle = "#23232b";
      ctx.beginPath();
      ctx.moveTo(cx - W * 0.085, floorY);
      ctx.quadraticCurveTo(cx - W * 0.1, H * 0.6, cx - W * 0.055, H * 0.52);
      ctx.lineTo(cx - W * 0.02, H * 0.52);
      ctx.quadraticCurveTo(cx - W * 0.045, H * 0.68, cx - W * 0.01, H * 0.74);
      ctx.lineTo(cx + W * 0.05, H * 0.74);
      ctx.lineTo(cx + W * 0.05, floorY);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e10600"; ctx.fillRect(cx - W * 0.062, H * 0.54, 6, H * 0.16);
      // Driver: helmet + torso + arms to the wheel.
      const wheelX = cx + W * 0.075, wheelY = H * 0.6;
      const steer = Math.sin(t * 1.7) * 0.55;
      ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 13; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx - W * 0.03, H * 0.62); ctx.lineTo(wheelX - 14, wheelY - 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - W * 0.03, H * 0.68); ctx.lineTo(wheelX - 12, wheelY + 16); ctx.stroke();
      ctx.fillStyle = "#1d4ed8";
      ctx.beginPath(); ctx.ellipse(cx - W * 0.035, H * 0.66, W * 0.032, H * 0.09, 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd12e";
      ctx.beginPath(); ctx.arc(cx - W * 0.045, H * 0.53, H * 0.045, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#16161d"; ctx.fillRect(cx - W * 0.045, H * 0.515, W * 0.035, 9); // visor
      // Wheel (turning) + dash lights.
      ctx.save(); ctx.translate(wheelX, wheelY); ctx.rotate(steer);
      ctx.strokeStyle = "#16161d"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(0, 0, H * 0.075, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-H * 0.075, 0); ctx.lineTo(H * 0.075, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, H * 0.075); ctx.stroke();
      ctx.fillStyle = "#23232b"; ctx.fillRect(-16, -13, 32, 26);
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i < 3 ? "#2ea84f" : i === 3 ? "#ffd12e" : "#e10600";
        ctx.beginPath(); ctx.arc(-12 + i * 6, -7, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      // Pedal box.
      ctx.fillStyle = "#39404d"; ctx.fillRect(cx + W * 0.1, floorY - H * 0.07, W * 0.05, H * 0.07);
      ctx.fillStyle = "#9b978c"; ctx.font = `600 ${Math.max(11, H * 0.03)}px sans-serif`;
      ctx.fillText(my ? "Triple screen + rig" : "Triple screen + rig", W * 0.05, H * 0.94);
      ctx.fillText(my ? "ထိုင်ခုံ (seat)" : "Seat", cx - W * 0.16, H * 0.7);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [my]);

  useEffect(() => () => { timersRef.current.forEach((id) => window.clearTimeout(id)); }, []);

  const startTest = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPhase("lights");
    setLit(0);
    setLastMs(null);
    for (let i = 1; i <= 5; i++) {
      timersRef.current.push(window.setTimeout(() => setLit(i), i * 650));
    }
    const holdMs = 5 * 650 + 400 + Math.random() * 1800;
    timersRef.current.push(window.setTimeout(() => {
      setLit(0);
      setPhase("go");
      goAtRef.current = performance.now();
    }, holdMs));
  };

  const tap = () => {
    if (phase === "lights") {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      setPhase("false");
      setLit(0);
    } else if (phase === "go") {
      const ms = Math.round(performance.now() - goAtRef.current);
      setLastMs(ms);
      setAttempts((a) => [ms, ...a].slice(0, 8));
      setPhase("done");
    }
  };

  const rating = lastMs === null ? "" : lastMs < 180
    ? (my ? "အရမ်းမြန် — F1 driver အဆင့် နီးပါး!" : "Lightning — near F1 driver level!")
    : lastMs < 230
      ? (my ? "အရမ်းကောင်း!" : "Excellent!")
      : lastMs < 300
        ? (my ? "ကောင်းတယ် — ဆက်လေ့ကျင့်ပါ" : "Good — keep practising")
        : (my ? "နှေးသေးတယ် — မီးငြိမ်းတာကို စောင့်ကြည့်ပါ" : "A bit slow — watch for the lights going out");
  const best = attempts.length ? Math.min(...attempts) : null;
  const avg = attempts.length ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length) : null;

  return (
    <div>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "Simulator room မှာ driver တွေက triple screen rig နဲ့ track ကို ကြိုလေ့ကျင့်ကြတယ်။ အောက်က reaction test က start မီးငြိမ်းတာနဲ့ ချက်ချင်း ထွက်နိုင်အောင် လေ့ကျင့်တာပါ — F1 driver တွေက ~200 ms ဝန်းကျင်မှာ တုံ့ပြန်နိုင်ကြတယ်။"
          : "In the simulator room drivers rehearse the track on a triple-screen rig. The reaction test below trains your start: tap the instant the lights go out — F1 drivers react in around 200 ms."}
      </p>
      <div className="mt-3 overflow-hidden border" style={{ borderColor: "var(--border)", background: "#101218" }}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? "Simulator rig အခန်း" : "Simulator rig room"} />
      </div>
      <div className="mt-4 border p-4" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="eyebrow">{my ? "Start reaction test" : "Start reaction test"}</div>
            <div className="mt-2 flex gap-2" aria-label={my ? `မီး ${lit} လုံး လင်းနေသည်` : `${lit} lights on`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="inline-block h-9 w-9 rounded-full border"
                  style={{
                    borderColor: "var(--border)",
                    background: phase === "lights" && i < lit ? "#e10600" : phase === "go" ? "#2ea84f" : "#23232b",
                  }} />
              ))}
            </div>
          </div>
          <div className="tnum text-right">
            <div className="text-3xl font-bold">
              {phase === "false" ? (my ? "False start!" : "False start!")
                : lastMs !== null ? `${lastMs} ms`
                  : phase === "go" ? (my ? "နှိပ်!" : "TAP!")
                    : phase === "lights" ? (my ? "စောင့်…" : "Wait…") : "— ms"}
            </div>
            <div className="text-sm text-[var(--dim)]">{rating}</div>
            {best !== null ? (
              <div className="text-sm text-[var(--dim)]">
                {my ? `အကောင်းဆုံး ${best} ms · ပျမ်းမျှ ${avg} ms · ${attempts.length} ကြိမ်` : `Best ${best} ms · average ${avg} ms · ${attempts.length} attempts`}
              </div>
            ) : null}
          </div>
        </div>
        <button type="button" onClick={tap}
          className="mt-4 block w-full border py-8 text-xl font-bold"
          style={{
            borderColor: "var(--border)",
            background: phase === "go" ? "#2ea84f" : phase === "lights" ? "#3a1410" : "var(--bg)",
            color: phase === "go" ? "#fff" : "inherit",
            touchAction: "manipulation",
          }}
          aria-label={my ? "Reaction tap နေရာ" : "Reaction tap area"}>
          {phase === "go" ? (my ? "အခုနှိပ်!" : "TAP NOW!")
            : phase === "lights" ? (my ? "မီးငြိမ်းမှ နှိပ်ပါ…" : "Wait for lights out…")
              : (my ? "ဒီနေရာကို နှိပ်ရန် အဆင်သင့်ပြင်" : "Tap here when the lights go out")}
        </button>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" className="driver-toggle" onClick={startTest} disabled={phase === "lights" || phase === "go"}>
            {attempts.length || phase === "false" ? (my ? "နောက်တစ်ကြိမ်" : "Try again") : (my ? "Test စပါ" : "Start test")}
          </button>
          {attempts.length ? (
            <span className="tnum text-sm text-[var(--dim)]">
              {my ? "နောက်ဆုံးအကြိမ်များ: " : "Recent: "}{attempts.map((a) => `${a}ms`).join(" · ")}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ============================ Indoor Lab ============================ */

type RoomId = "wind" | "dyno" | "suspension" | "brake" | "tyre" | "garage" | "weather" | "sim";
const ROOMS: { id: RoomId; en: string; my: string }[] = [
  { id: "wind", en: "Wind Tunnel", my: "လေခွင်းစမ်းသပ်ခန်း" },
  { id: "dyno", en: "Dyno", my: "Dyno (အင်ဂျင်စမ်း)" },
  { id: "suspension", en: "Suspension Rig", my: "Suspension Rig" },
  { id: "brake", en: "Brake Dyno", my: "Brake Dyno" },
  { id: "tyre", en: "Tyre Rig", my: "Tyre Rig" },
  { id: "garage", en: "Garage Showroom", my: "Garage Showroom" },
  { id: "weather", en: "Weather Radar", my: "မိုး Radar" },
  { id: "sim", en: "Simulator Room", my: "Simulator အခန်း" },
];

export function WindTunnelTab({ lang }: { lang: Lang }) {
  const my = lang === "my";
  const [room, setRoom] = useState<RoomId>("wind");
  const [eraId, setEraId] = useState("2026");
  return (
    <section className="rule pt-5">
      <h3 className="serif text-2xl font-bold">{my ? "အတွင်းပိုင်း စမ်းသပ်ခန်း (Indoor Lab)" : "Indoor Lab"}</h3>
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "ပြိုင်ပွဲကွင်း မဟုတ်ပါ — အဆောက်အအုံထဲက စမ်းသပ်ခန်း ၈ ခန်း။ အခန်းရွေးပြီး စမ်းကြည့်ပါ။ ဂဏန်းအားလုံး simplified estimate သာ ဖြစ်ပြီး အဖွဲ့အစစ်ရဲ့ data မဟုတ်ပါ။"
          : "Not the circuit — eight indoor test rooms. Pick a room and experiment. All numbers are simplified estimates, not real team data."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label={my ? "စမ်းသပ်ခန်းများ" : "Lab rooms"}>
        {ROOMS.map((r) => (
          <button key={r.id} type="button" role="tab" aria-selected={room === r.id}
            className="driver-toggle" aria-pressed={room === r.id} onClick={() => setRoom(r.id)}>
            {my ? r.my : r.en}
          </button>
        ))}
      </div>
      {room === "wind" ? <WindTunnelRoom my={my} eraId={eraId} setEraId={setEraId} /> : null}
      {room === "dyno" ? <DynoRoom my={my} eraId={eraId} setEraId={setEraId} /> : null}
      {room === "suspension" ? <SuspensionRoom my={my} /> : null}
      {room === "brake" ? <BrakeRoom my={my} /> : null}
      {room === "tyre" ? <TyreRoom my={my} /> : null}
      {room === "garage" ? <GarageRoom my={my} eraId={eraId} setEraId={setEraId} /> : null}
      {room === "weather" ? <WeatherRoom my={my} /> : null}
      {room === "sim" ? <SimulatorRoom my={my} /> : null}
    </section>
  );
}
