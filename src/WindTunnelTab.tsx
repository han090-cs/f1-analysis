// Indoor Lab suite — separate indoor test facilities (NOT the circuit):
// Wind Tunnel / Dyno / Suspension Rig / Brake Dyno / Tyre Rig /
// Garage / Weather Radar / Simulator Room, all rendered as one polished
// realistic lab, brick-built car/driver only (no brand
// marks). Every number is a simplified teaching estimate, not real team
// data, not CFD. No external assets: canvas + SVG only.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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

/* Lab canvases redrew the full brick room at 60fps even scrolled
   off-screen (phone heat). Gate every room to ~30fps and skip frames
   while the canvas is outside the viewport; dt-based rooms keep
   their speed, they just draw half as often. */
function makeLabFrameGate(canvas: HTMLCanvasElement) {
  let last = -Infinity;
  return (nowMs: number) => {
    if (nowMs - last < 33) return false;
    last = nowMs;
    const r = canvas.getBoundingClientRect();
    return r.bottom >= 0 && r.top <= window.innerHeight;
  };
}

function Slider({ label, value, min, max, step = 1, unit, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit: string;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="eyebrow">{label}: <span className="tnum font-bold">{value}{unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(ev) => onChange(Number(ev.target.value))} className="scrub w-full" />
    </label>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="min-w-0 border p-2.5 sm:p-3" style={{
      borderColor: "var(--border)", borderRadius: 6,
      backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.18))",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
    }}>
      <div className="eyebrow">{label}</div>
      <div className="tnum mt-1 break-words text-base font-bold leading-snug sm:text-xl">{value}</div>
      {sub ? <div className="mt-0.5 text-xs text-[var(--dim)]">{sub}</div> : null}
    </div>
  );
}

function EraButtons({ eraId, setEraId }: { eraId: string; setEraId: (id: string) => void }) {
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    const btn = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && btn) row.scrollTo({ left: Math.max(0, btn.offsetLeft - row.clientWidth / 2 + btn.clientWidth / 2) });
  }, [eraId]);
  return (
    <div ref={rowRef} className="chip-row-phone mt-3 flex flex-wrap gap-2" role="group" aria-label="Era">
      {ERAS.map((e) => (
        <button key={e.id} type="button" className="driver-toggle" aria-pressed={eraId === e.id}
          onClick={() => setEraId(e.id)}>{e.label}</button>
      ))}
    </div>
  );
}


/* ===================== Realistic lab, brick car =====================
   Style split (Ko Han 2026-12-25): the CAR and DRIVER are generic
   brick-built; the lab itself is realistic — concrete-panel walls,
   polished concrete floor, steel/glass equipment. Studs/seams only
   appear on the car/driver (inBrickCar gate below). No brand marks. */

type Ctx2D = CanvasRenderingContext2D;

const BR = {
  ink: "#14161b",
  seam: "rgba(10,12,16,0.55)",
  wall: "#39414f",
  wallDark: "#2e3541",
  plate: "#232933",
  plateTop: "#2b323d",
  grey: "#8b939f",
  lightGrey: "#c8cdd5",
  white: "#ece9e0",
  black: "#1b1c20",
  tyre: "#17181c",
  red: "#c81e0a",
  yellow: "#f0b400",
  blue: "#1d5fb8",
  teal: "#0e9594",
  green: "#1e8a4c",
  orange: "#e86a10",
  glass: "rgba(150,205,235,0.16)",
  glassEdge: "rgba(190,228,248,0.75)",
  smoke: "rgba(238,244,250,0.85)",
} as const;

/** Lighten (amt>0) or darken (amt<0) a #rrggbb colour, matte-plastic style. */
function shade(hex: string, amt: number): string {
  const m = hex.match(/\d+/g);
  const rgb = hex.startsWith("#")
    ? [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)]
    : m ? m.slice(0, 3).map(Number) : [128, 128, 128];
  const [r, g, b] = rgb.map((v) => clamp(v + amt, 0, 255));
  return `rgb(${r},${g},${b})`;
}

function rrPath(ctx: Ctx2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

/** A single stud seen from the side/front: short cylinder, lit top face. */
function stud(ctx: Ctx2D, cx: number, topY: number, r: number, color: string) {
  const hgt = r * 0.72;
  ctx.fillStyle = shade(color, -34);
  ctx.beginPath();
  ctx.ellipse(cx, topY + hgt, r, r * 0.42, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillRect(cx - r, topY, r * 2, hgt);
  ctx.fillStyle = shade(color, 26);
  ctx.beginPath();
  ctx.ellipse(cx, topY, r, r * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, topY, r * 0.78, r * 0.32, 0, Math.PI * 1.05, Math.PI * 1.75);
  ctx.stroke();
}

let inBrickCar = false;
interface BrickOpts {
  /** Studs along the exposed top face (side view). 0 = smooth tile. */
  studs?: number;
  /** Vertical seam divisions, to read as several bricks in a row. */
  seams?: number;
  radius?: number;
  shadow?: boolean;
}

/** One matte brick / plate / tile with bevel light and a dark seam. */
function brick(ctx: Ctx2D, x: number, y: number, w: number, h: number, color: string, opts: BrickOpts = {}) {
  w = Math.max(2, w);
  h = Math.max(2, h);
  const r = Math.max(0, Math.min(opts.radius ?? 4, h * 0.22, w * 0.4));
  if (opts.shadow !== false) {
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    rrPath(ctx, x + 2, y + 3, w, h, r);
    ctx.fill();
  }
  // Flat matte fill (no per-brick gradient: this runs every frame).
  ctx.fillStyle = color;
  rrPath(ctx, x, y, w, h, r);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  rrPath(ctx, x, y, w, Math.max(3, h * 0.32), r);
  ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  rrPath(ctx, x, y + h * 0.72, w, h * 0.28, r);
  ctx.fill();
  ctx.strokeStyle = BR.seam;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // Top bevel light + bottom shade line: the matte-plastic read.
  ctx.strokeStyle = "rgba(255,255,255,0.38)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + r, y + 1.4);
  ctx.lineTo(x + w - r, y + 1.4);
  ctx.stroke();
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.moveTo(x + r, y + h - 1.4);
  ctx.lineTo(x + w - r, y + h - 1.4);
  ctx.stroke();
  const seams = inBrickCar ? (opts.seams ?? 0) : Math.min(opts.seams ?? 0, 1);
  if (seams > 0) {
    ctx.strokeStyle = BR.seam;
    ctx.lineWidth = 1.6;
    for (let i = 1; i <= seams; i++) {
      const sx = x + (w * i) / (seams + 1);
      ctx.beginPath();
      ctx.moveTo(sx, y + 2);
      ctx.lineTo(sx, y + h - 2);
      ctx.stroke();
    }
  }
  const n = inBrickCar ? (opts.studs ?? 0) : 0;
  if (n > 0) {
    const sr = Math.min(9, (w / n) * 0.3, h * 0.42 + 3);
    for (let i = 0; i < n; i++) {
      stud(ctx, x + ((i + 0.5) * w) / n, y - sr * 0.72, sr, color);
    }
  }
}

/** Printed number tile on the brick car only. Lab labels are HTML
 *  overlays (LabTag) so they stay >=11px on a phone: canvas text at
 *  1100px wide shrinks to ~1/3 on a 360px screen. */
function labelTile(ctx: Ctx2D, x: number, y: number, w: number, h: number, text: string, bg: string = BR.white, fg: string = "#1c1e24") {
  brick(ctx, x, y, w, h, bg, { radius: 3 });
  ctx.fillStyle = fg;
  ctx.font = `700 ${Math.min(h * 0.58, 19)}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/** Realistic lab wall: large concrete/steel panels, panel joints,
 *  vents, cable trunking and subtle grime — no brick courses. */
function brickWall(ctx: Ctx2D, x: number, y: number, w: number, h: number, base: string = BR.wall, courseH = 30, brickW = 92) {
  void courseH; void brickW;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(base, 22)); g.addColorStop(0.55, base); g.addColorStop(1, shade(base, -26));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  const pw = 190, ph = 150;
  ctx.strokeStyle = "rgba(8,10,14,0.55)"; ctx.lineWidth = 2;
  for (let px = x; px <= x + w; px += pw) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke(); }
  for (let py = y; py <= y + h; py += ph) { ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.lineWidth = 1;
  for (let px = x + 2; px <= x + w; px += pw) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke(); }
  // Acoustic perforation dots in upper panels + vents + trunking.
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  for (let px = x + 14; px < x + w - 10; px += 17) for (let py = y + 34; py < y + 96; py += 15) { ctx.beginPath(); ctx.arc(px, py, 2.1, 0, 7); ctx.fill(); }
  for (let vx = x + 60; vx < x + w - 90; vx += 380) {
    ctx.fillStyle = "rgba(10,12,16,0.65)"; ctx.fillRect(vx, y + h * 0.16, 86, 40);
    ctx.fillStyle = "rgba(200,212,224,0.5)";
    for (let i = 0; i < 5; i++) ctx.fillRect(vx + 5, y + h * 0.16 + 5 + i * 7, 76, 3);
  }
  ctx.fillStyle = "rgba(16,19,25,0.8)"; ctx.fillRect(x, y + h - 26, w, 12);
  ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fillRect(x, y + h - 26, w, 2);
  for (let i = 0; i < 40; i++) { const gx = x + ((i * 173) % Math.max(1, Math.floor(w))); const gg = ctx.createLinearGradient(0, y, 0, y + h); gg.addColorStop(0, "rgba(0,0,0,0.10)"); gg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gg; ctx.fillRect(gx, y, 5 + (i % 4) * 3, h * 0.6); }
}

/** Polished concrete lab floor: expansion joints, sheen, safety line. */
function baseplate(ctx: Ctx2D, x: number, y: number, w: number, h: number, color: string = BR.plate) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(color, 26)); g.addColorStop(0.35, shade(color, 6)); g.addColorStop(1, shade(color, -30));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.lineWidth = 2;
  for (let px = x; px <= x + w; px += 170) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px - 26, y + h); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x, y + h * 0.55); ctx.lineTo(x + w, y + h * 0.55); ctx.stroke();
  ctx.fillStyle = "rgba(240,180,0,0.75)"; ctx.fillRect(x, y + 3, w, 4);
  ctx.fillStyle = "rgba(255,255,255,0.07)"; ctx.fillRect(x, y + h * 0.18, w, h * 0.16);
  for (let i = 0; i < 260; i++) { ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.16)"; ctx.fillRect(x + ((i * 211) % Math.max(1, Math.floor(w))), y + ((i * 37) % Math.max(1, Math.floor(h))), 3, 2); }
}

/** Ceiling beam of plates with warm translucent light tiles. */
function ceilingLights(ctx: Ctx2D, W: number, y: number, count: number, warm = true) {
  brick(ctx, 0, y - 16, W, 18, BR.wallDark, { seams: Math.floor(W / 110), radius: 0, shadow: false });
  for (let i = 0; i < count; i++) {
    const lx = W * ((i + 0.5) / count);
    const lw = Math.min(120, W / count - 36);
    // Light cone first, then the tile itself.
    const g = ctx.createLinearGradient(lx, y, lx, y + 300);
    g.addColorStop(0, warm ? "rgba(255,238,196,0.13)" : "rgba(210,232,255,0.12)");
    g.addColorStop(1, "rgba(255,238,196,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(lx - lw / 2, y + 4);
    ctx.lineTo(lx + lw / 2, y + 4);
    ctx.lineTo(lx + lw * 0.95, y + 300);
    ctx.lineTo(lx - lw * 0.95, y + 300);
    ctx.closePath();
    ctx.fill();
    brick(ctx, lx - lw / 2, y, lw, 9, warm ? "#f5e3b0" : "#d7e9f7", { radius: 3, shadow: false });
  }
}

/** Shared room shell: realistic panel wall, ceiling lights, concrete floor.
 *  Static, so it is rendered once to an offscreen plate and blitted —
 *  redrawing the wall per frame would saturate a phone. */
const roomCache = new Map<string, HTMLCanvasElement>();
function brickRoom(ctx: Ctx2D, W: number, H: number, opts: { wall?: string; floorY?: number; lights?: number } = {}) {
  const floorY = opts.floorY ?? H * 0.86;
  const key = `${W}x${H}|${opts.wall ?? ""}|${Math.round(floorY)}|${opts.lights ?? 5}`;
  let plate = roomCache.get(key);
  if (!plate) {
    plate = document.createElement("canvas");
    plate.width = W;
    plate.height = H;
    const c = plate.getContext("2d");
    if (c) {
      c.fillStyle = BR.ink;
      c.fillRect(0, 0, W, H);
      brickWall(c, 0, 0, W, floorY, opts.wall ?? BR.wall);
      const g = c.createRadialGradient(W / 2, H * 0.48, 60, W / 2, H * 0.48, W * 0.62);
      g.addColorStop(0, "rgba(255,244,214,0.10)");
      g.addColorStop(1, "rgba(0,0,0,0.28)");
      c.fillStyle = g;
      c.fillRect(0, 0, W, floorY);
      ceilingLights(c, W, 22, opts.lights ?? 5);
      baseplate(c, 0, floorY, W, H - floorY);
    }
    if (roomCache.size > 12) roomCache.clear();
    roomCache.set(key, plate);
  }
  ctx.drawImage(plate, 0, 0);
  return floorY;
}

/** Transparent steel-framed glass panel (control room / test section). */
function glassPanel(ctx: Ctx2D, x: number, y: number, w: number, h: number, frame: string = BR.lightGrey) {
  ctx.fillStyle = BR.glass;
  ctx.fillRect(x, y, w, h);
  // One soft diagonal sheen, kept faint so contents stay readable.
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y + h);
  ctx.lineTo(x + w * 0.42, y);
  ctx.lineTo(x + w * 0.58, y);
  ctx.lineTo(x + w * 0.28, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  const t = 10;
  brick(ctx, x - t, y - t, w + t * 2, t, frame, { seams: Math.max(1, Math.floor(w / 90)), radius: 2 });
  brick(ctx, x - t, y + h, w + t * 2, t, frame, { seams: Math.max(1, Math.floor(w / 90)), radius: 2 });
  brick(ctx, x - t, y, t, h, frame, { radius: 2 });
  brick(ctx, x + w, y, t, h, frame, { radius: 2 });
  ctx.strokeStyle = BR.glassEdge;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x, y, w, h);
}

/** Brick tyre: tread blocks round the edge, plate rim, hub stud. */
function brickWheel(ctx: Ctx2D, x: number, y: number, r: number, spin: number, hub: string = BR.red, squashX = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(squashX, 1);
  // Tread blocks.
  ctx.fillStyle = shade(BR.tyre, 14);
  const blocks = 18;
  for (let i = 0; i < blocks; i++) {
    const a = spin + (i / blocks) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    rrPath(ctx, -r * 0.13, -r * 1.02, r * 0.26, r * 0.16, 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = BR.tyre;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
  ctx.stroke();
  // Compound ring tile.
  ctx.strokeStyle = hub;
  ctx.lineWidth = r * 0.07;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.63, 0, Math.PI * 2);
  ctx.stroke();
  // Rim plate + spoke bricks.
  ctx.fillStyle = shade(BR.lightGrey, -18);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = BR.seam;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = BR.grey;
  for (let i = 0; i < 5; i++) {
    const a = spin * 1.0 + (i / 5) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    rrPath(ctx, r * 0.1, -r * 0.09, r * 0.36, r * 0.18, 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = shade(hub, 10);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.17, Math.PI * 1.1, Math.PI * 1.7);
  ctx.stroke();
  ctx.restore();
}

/** Seated block-built driver: brick torso, block arms, cylindrical helmet. */
function brickDriver(ctx: Ctx2D, x: number, y: number, s: number, suit: string = BR.blue, helmet: string = BR.yellow) {
  // s = overall seated height in px. Origin at the seat base centre.
  // Leg block reaching forward.
  brick(ctx, x - s * 0.08, y - s * 0.3, s * 0.52, s * 0.24, shade(suit, -26), { radius: 3 });
  // Torso: trapezoid brick with a printed stripe tile.
  ctx.fillStyle = suit;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.24);
  ctx.lineTo(x - s * 0.24, y - s * 0.7);
  ctx.lineTo(x + s * 0.22, y - s * 0.7);
  ctx.lineTo(x + s * 0.3, y - s * 0.24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = BR.seam;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = BR.white;
  ctx.fillRect(x - s * 0.26, y - s * 0.52, s * 0.54, s * 0.11);
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.beginPath();
  ctx.moveTo(x - s * 0.23, y - s * 0.69);
  ctx.lineTo(x + s * 0.21, y - s * 0.69);
  ctx.stroke();
  // Arm blocks angled forward to the wheel.
  ctx.strokeStyle = shade(suit, -14);
  ctx.lineCap = "round";
  ctx.lineWidth = s * 0.17;
  ctx.beginPath();
  ctx.moveTo(x + s * 0.16, y - s * 0.68);
  ctx.lineTo(x + s * 0.58, y - s * 0.44);
  ctx.stroke();
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(x + s * 0.6, y - s * 0.43, s * 0.09, 0, Math.PI * 2);
  ctx.fill();
  // Helmet: cylinder with visor tile and centre stripe.
  const hr = s * 0.25;
  const hx = x - s * 0.02;
  const hy = y - s * 0.78;
  ctx.fillStyle = shade(helmet, -20);
  ctx.fillRect(hx - hr, hy, hr * 2, hr * 0.5);
  ctx.fillStyle = helmet;
  ctx.beginPath();
  ctx.arc(hx, hy, hr, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(hx - hr, hy - 1, hr * 2, hr * 0.52);
  ctx.strokeStyle = BR.seam;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(hx, hy, hr, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = BR.red;
  ctx.fillRect(hx - hr * 0.16, hy - hr, hr * 0.32, hr * 0.72);
  ctx.fillStyle = "#20242e";
  rrPath(ctx, hx + hr * 0.08, hy - hr * 0.34, hr * 0.92, hr * 0.4, 3);
  ctx.fill();
  ctx.fillStyle = "rgba(190,228,248,0.55)";
  ctx.fillRect(hx + hr * 0.2, hy - hr * 0.28, hr * 0.5, hr * 0.1);
}

interface BrickCarOpts {
  cx: number;
  baseY: number; // ground line (tyre contact)
  carW: number; // nose-to-tail length; every part scales from this
  era: EraAero;
  body: string;
  pattern?: string;
  wing?: number; // 0..10 slider
  drs?: boolean;
  spin?: number; // wheel rotation
  flip?: 1 | -1;
  squash?: number; // turntable foreshortening
  driver?: boolean;
  shadow?: boolean;
}

/**
 * The brick F1 car, side elevation, built from stepped plates and bricks.
 * Local space: x from -0.5 (tail) to +0.5 (nose) of carW, y up from ground.
 * Era shapes keep their identity: classic = long bonnet, no wings;
 * modern = stepped nose, halo, airbox fin, front + rear wing plates.
 */
function drawBrickCar(ctx: Ctx2D, o: BrickCarOpts) {
  inBrickCar = true;
  const L = o.carW;
  const e = o.era;
  const body = o.body;
  const dark = shade(body, -52);
  const wr = L * 0.098;
  const fx = L * 0.355;
  const rx = -L * 0.355;
  ctx.save();
  ctx.translate(o.cx, o.baseY);
  ctx.scale((o.flip ?? 1) * (o.squash ?? 1), 1);
  if (o.shadow !== false) {
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 4, L * 0.52, L * 0.026, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const B = (x: number, yTop: number, w: number, h: number, color: string, opts: BrickOpts = {}) =>
    brick(ctx, x, -yTop - h, w, h, color, opts);
  // Floor plate + diffuser steps.
  B(-L * 0.47, L * 0.028, L * 0.9, L * 0.026, BR.black, { seams: 6, radius: 2 });
  for (let i = 0; i < 3; i++) {
    B(-L * (0.47 + i * 0.012), L * (0.045 + i * 0.022), L * 0.055, L * 0.018, BR.grey, { radius: 2 });
  }
  if (e.classic) {
    // Long stepped bonnet, driver at the back, exposed exhausts.
    B(-L * 0.44, L * 0.065, L * 0.88, L * 0.085, body, { seams: 7 });
    B(-L * 0.42, L * 0.15, L * 0.36, L * 0.065, body, { seams: 3, studs: 3 });
    B(-L * 0.04, L * 0.145, L * 0.44, L * 0.055, shade(body, 8), { seams: 4, studs: 4 });
    B(L * 0.39, L * 0.13, L * 0.07, L * 0.085, dark, { radius: 3 }); // grille tile
    ctx.fillStyle = BR.lightGrey;
    for (let i = 0; i < 3; i++) ctx.fillRect(L * 0.408, -L * (0.105 + i * 0.03), L * 0.034, 3);
    ctx.strokeStyle = BR.grey;
    ctx.lineCap = "round";
    ctx.lineWidth = L * 0.014;
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.moveTo(-L * 0.42, -L * (0.085 + i * 0.024));
      ctx.lineTo(L * 0.2, -L * (0.085 + i * 0.024));
      ctx.stroke();
    }
    B(-L * 0.34, L * 0.205, L * 0.24, L * 0.045, BR.black, { radius: 4 }); // cockpit rim
    if (o.driver !== false) brickDriver(ctx, -L * 0.23, -L * 0.19, L * 0.15, BR.white, BR.yellow);
    B(-L * 0.43, L * 0.21, L * 0.065, L * 0.1, dark, { studs: 1 }); // tail / headrest
    ctx.fillStyle = BR.white;
    ctx.beginPath();
    ctx.arc(L * 0.14, -L * 0.115, L * 0.042, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = BR.seam;
    ctx.stroke();
    ctx.fillStyle = "#1c1e24";
    ctx.font = `800 ${L * 0.052}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("1", L * 0.14, -L * 0.112);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  } else {
    // Sidepod bricks (two low courses) + engine cover step.
    B(-L * 0.42, L * 0.045, L * 0.6, L * 0.085, body, { seams: 5 });
    B(-L * 0.4, L * 0.13, L * 0.48, L * 0.065, shade(body, 10), { seams: 4, studs: 4 });
    B(-L * 0.38, L * 0.195, L * 0.32, L * 0.055, body, { seams: 3 });
    B(L * 0.0, L * 0.08, L * 0.12, L * 0.07, BR.black, { radius: 4 }); // sidepod intake
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(L * 0.015, -L * 0.14, L * 0.09, 3);
    // Stepped nose plates tapering down to the front wing.
    B(L * 0.06, L * 0.155, L * 0.2, L * 0.05, body, { seams: 2, studs: 2 });
    B(L * 0.24, L * 0.125, L * 0.18, L * 0.04, shade(body, 10), { seams: 2, studs: 2 });
    B(L * 0.4, L * 0.1, L * 0.1, L * 0.032, body, { studs: 1 });
    // Cockpit opening + driver + halo of small curved bricks.
    B(-L * 0.15, L * 0.23, L * 0.24, L * 0.04, BR.black, { radius: 5 });
    if (o.driver !== false) brickDriver(ctx, -L * 0.04, -L * 0.175, L * 0.16, BR.blue, BR.yellow);
    ctx.strokeStyle = "#26282f";
    ctx.lineCap = "round";
    ctx.lineWidth = L * 0.02;
    ctx.beginPath();
    ctx.arc(-L * 0.015, -L * 0.235, L * 0.088, Math.PI * 1.02, Math.PI * 1.98);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-L * 0.015, -L * 0.235, L * 0.088, Math.PI * 1.15, Math.PI * 1.6);
    ctx.stroke();
    ctx.strokeStyle = "#26282f";
    ctx.lineWidth = L * 0.017;
    ctx.beginPath();
    ctx.moveTo(L * 0.065, -L * 0.28);
    ctx.lineTo(L * 0.08, -L * 0.21);
    ctx.stroke();
    // Airbox brick + shark fin plate to the rear wing.
    B(-L * 0.23, L * 0.265, L * 0.1, L * 0.075, body, { studs: 1 });
    B(-L * 0.205, L * 0.32, L * 0.055, L * 0.038, BR.black, { radius: 3 });
    const rwTop = L * (0.26 + e.wingH * 0.12);
    ctx.fillStyle = shade(body, -14);
    ctx.beginPath();
    ctx.moveTo(-L * 0.19, -L * 0.325);
    ctx.lineTo(-L * 0.44, -(rwTop - L * 0.03));
    ctx.lineTo(-L * 0.44, -L * 0.21);
    ctx.lineTo(-L * 0.19, -L * 0.24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = BR.seam;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Mirror tile on a stalk.
    ctx.strokeStyle = BR.black;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(L * 0.08, -L * 0.23);
    ctx.lineTo(L * 0.115, -L * 0.265);
    ctx.stroke();
    B(L * 0.105, L * 0.265, L * 0.042, L * 0.026, BR.black, { radius: 2 });
    // Front wing: stacked plates + endplate brick.
    B(L * 0.35, L * 0.02, L * 0.18, L * 0.024, BR.black, { seams: 2, radius: 2 });
    B(L * 0.38, L * 0.047, L * 0.15, L * 0.02, shade(body, -6), { seams: 2, radius: 2 });
    B(L * 0.505, L * 0.015, L * 0.02, L * 0.075, body, { radius: 2 });
    // Rear wing: pylon, endplate, main plane + DRS flap (angle = slider).
    B(-L * 0.43, L * 0.17, L * 0.032, rwTop - L * 0.17, BR.black, { radius: 2 });
    B(-L * 0.5, rwTop - L * 0.09, L * 0.022, L * 0.11, body, { radius: 2 });
    const wingA = o.drs ? -0.04 : -(0.14 + (o.wing ?? 5) * 0.038);
    ctx.save();
    ctx.translate(-L * 0.455, -rwTop);
    ctx.rotate(wingA);
    brick(ctx, -L * 0.065, -L * 0.015, L * 0.13, L * 0.03, BR.black, { seams: 1, radius: 2 });
    ctx.restore();
    ctx.save();
    ctx.translate(-L * 0.45, -rwTop + L * 0.04);
    ctx.rotate(o.drs ? 0.32 : wingA * 0.8);
    brick(ctx, -L * 0.055, -L * 0.012, L * 0.11, L * 0.024, shade(body, 6), { radius: 2 });
    ctx.restore();
    // Pattern overlays on the sidepod course.
    if (o.pattern === "stripe") {
      ctx.fillStyle = BR.white;
      ctx.fillRect(-L * 0.4, -L * 0.18, L * 0.46, L * 0.026);
      ctx.fillStyle = BR.black;
      ctx.fillRect(-L * 0.4, -L * 0.15, L * 0.46, L * 0.012);
    } else if (o.pattern === "twotone") {
      B(-L * 0.42, L * 0.045, L * 0.6, L * 0.042, BR.black, { seams: 5, radius: 2 });
    } else if (o.pattern === "carbon") {
      ctx.fillStyle = "rgba(12,12,16,0.88)";
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(-L * 0.32 + i * L * 0.13, -L * 0.165);
        ctx.rotate(-0.45);
        ctx.fillRect(-L * 0.035, -L * 0.011, L * 0.07, L * 0.022);
        ctx.restore();
      }
    }
    labelTile(ctx, L * 0.285, -L * 0.2, L * 0.058, L * 0.048, "1");
  }
  // Wheel-arch trims, then the brick tyres themselves.
  ctx.strokeStyle = shade(body, -40);
  ctx.lineWidth = L * 0.018;
  for (const wx of [fx, rx]) {
    ctx.beginPath();
    ctx.arc(wx, -wr, wr * 1.13, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  brickWheel(ctx, fx, -wr, wr, o.spin ?? 0, body);
  brickWheel(ctx, rx, -wr * 1.03, wr * 1.03, o.spin ?? 0, body);
  ctx.restore();
  inBrickCar = false;
  return { fx: o.cx + (o.flip ?? 1) * fx * (o.squash ?? 1), rx: o.cx + (o.flip ?? 1) * rx * (o.squash ?? 1), wr };
}

/** Steel panel background around SVG rooms. */
const brickPanelStyle: CSSProperties = {
  borderColor: "var(--border)",
  backgroundColor: "#20262f",
  backgroundImage:
    "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(0,0,0,0.22))",
  borderRadius: 8,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 10px 24px rgba(0,0,0,0.35)",
};

const brickCanvasWrap: CSSProperties = {
  borderColor: "var(--border)",
  background: "#14171d",
  borderRadius: 8,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 12px 28px rgba(0,0,0,0.4)",
};

/** HTML label chip over a canvas/SVG scene. x/y are % of the scene box
 *  (so the chip tracks the drawing at any size); dx/dy offset the chip
 *  from its anchor point in CSS px, with a leader line + dot drawn back
 *  to the part it names. Font is real CSS px: 11px minimum on phone. */
function LabTag({ x, y, text, dx = 0, dy = 0, tone = "dark", big = false, plain = false }: {
  x: number; y: number; text: string; dx?: number; dy?: number;
  tone?: "dark" | "light" | "red"; big?: boolean; plain?: boolean;
}) {
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <>
      {len > 6 ? (
        <span aria-hidden="true" style={{
          position: "absolute", left: `${x}%`, top: `${y}%`, width: len, height: 2,
          background: "rgba(238,244,250,0.8)", transform: `rotate(${ang}deg)`,
          transformOrigin: "0 50%", pointerEvents: "none", zIndex: 2,
        }} />
      ) : null}
      {len > 6 ? (
        <span aria-hidden="true" style={{
          position: "absolute", left: `${x}%`, top: `${y}%`, width: 7, height: 7,
          marginLeft: -3.5, marginTop: -3.5, borderRadius: "50%",
          background: "#f2f0ea", border: "2px solid rgba(10,12,16,0.85)",
          pointerEvents: "none", zIndex: 2,
        }} />
      ) : null}
      <span className={big ? "text-xs sm:text-sm" : "text-[10px] sm:text-xs"} style={{
        position: "absolute", left: `calc(${x}% + ${dx}px)`, top: `calc(${y}% + ${dy}px)`,
        transform: "translate(-50%, -50%)", zIndex: 3, pointerEvents: "none",
        whiteSpace: "nowrap", fontWeight: 700, letterSpacing: "0.03em",
        padding: plain ? 0 : "2px 7px", borderRadius: 4,
        color: plain ? "#d5dae2" : tone === "light" ? "#1c1e24" : "#f2f0ea",
        background: plain ? "transparent" : tone === "red" ? "rgba(200,30,10,0.92)" : tone === "light" ? "rgba(236,233,224,0.94)" : "rgba(10,13,18,0.82)",
        border: plain ? "none" : "1px solid rgba(255,255,255,0.38)",
        textShadow: plain ? "0 1px 3px rgba(0,0,0,0.9)" : "none",
        boxShadow: plain ? "none" : "0 2px 8px rgba(0,0,0,0.45)",
      }}>{text}</span>
    </>
  );
}

/** Brushed/painted steel panel: vertical metal gradient, edge light. */
function steelPanel(ctx: Ctx2D, x: number, y: number, w: number, h: number, base = "#5a6472", r = 3) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(base, 42)); g.addColorStop(0.45, base); g.addColorStop(1, shade(base, -42));
  ctx.fillStyle = g;
  rrPath(ctx, x, y, w, h, r);
  ctx.fill();
  ctx.strokeStyle = "rgba(6,8,11,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x + r, y + 1.5); ctx.lineTo(x + w - r, y + 1.5); ctx.stroke();
}

/** Hex-head bolts at the given points. */
function bolts(ctx: Ctx2D, pts: [number, number][], r = 4.5) {
  for (const [bx, by] of pts) {
    ctx.fillStyle = "#2b3038";
    ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(230,238,246,0.55)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(bx, by, r * 0.62, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke();
  }
}

/** Rubber cable / hose run through points (smooth curve, lit top edge). */
function cableRun(ctx: Ctx2D, pts: [number, number][], color = "#14161b", wdt = 6) {
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  };
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = color; ctx.lineWidth = wdt; path(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = Math.max(1.4, wdt * 0.28);
  ctx.save(); ctx.translate(0, -wdt * 0.22); path(); ctx.stroke(); ctx.restore();
}

/** Orange ratchet strap between two anchor points, buckle near x1. */
function ratchetStrap(ctx: Ctx2D, x1: number, y1: number, x2: number, y2: number) {
  ctx.lineCap = "round";
  ctx.strokeStyle = "#8a3c06"; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = "#e86a10"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1 - 2); ctx.lineTo(x2, y2 - 2); ctx.stroke();
  const bx = x1 + (x2 - x1) * 0.3, by = y1 + (y2 - y1) * 0.3;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.atan2(y2 - y1, x2 - x1));
  steelPanel(ctx, -15, -10, 30, 20, "#7c8593", 3);
  ctx.fillStyle = "#22262e"; ctx.fillRect(-9, -3, 18, 6);
  ctx.restore();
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
    const frameGate = makeLabFrameGate(canvas);
    let t = 0;
    interface P { x: number; y: number; lane: number }
    const parts: P[] = Array.from({ length: 220 }, () => ({
      x: 0.14 + Math.random() * 0.62,
      y: 0.33 + Math.floor(Math.random() * 7) * 0.062 + (Math.random() - 0.5) * 0.014,
      lane: Math.random(),
    }));
    let lastMs = 0;
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
      const st = stateRef.current;
      const e = ERAS.find((x) => x.id === st.eraId) ?? (ERAS[8] as EraAero);
      const W = canvas.width;
      const H = canvas.height;
      t += lastMs ? Math.min(0.05, (nowMs - lastMs) / 1000) : 0.016;
      lastMs = nowMs;
      const speedF = st.speedKmh / 250;
      /* ---- Brick test section -------------------------------------------
         Fan on the right blows left, into the car's nose; smoke rake sits
         upstream of the nose, wake trails behind the tail on the left.
         Everything is built on the shared brick module: wall courses,
         pillar stacks, plate ceiling, studded baseplate. */
      const floorY = brickRoom(ctx, W, H, { floorY: H * 0.88, lights: 6 });
      const roadY = H * 0.815; // rolling-road belt top = tyre contact line
      const carCx = W * 0.42;
      const carW = W * 0.48;
      const ridePx = (st.rideMm - 20) * 0.3;
      const carBase = roadY - ridePx;

      // Control room: glass box high on the back wall, brick figures at
      // a desk with monitor tiles, watching the test section.
      const ctrlX = W * 0.032, ctrlY = H * 0.11, ctrlW = W * 0.152, ctrlH = H * 0.205;
      ctx.fillStyle = "#222a35";
      ctx.fillRect(ctrlX, ctrlY, ctrlW, ctrlH);
      brickWall(ctx, ctrlX, ctrlY, ctrlW, ctrlH, "#2c333f", 24, 62);
      // Monitors with tiny graph tiles.
      for (let i = 0; i < 2; i++) {
        const mx = ctrlX + 12 + i * (ctrlW / 2.05);
        brick(ctx, mx, ctrlY + 14, ctrlW / 2.35, ctrlH * 0.34, BR.black, { radius: 3 });
        ctx.strokeStyle = i === 1 ? "#ffb03a" : "#57d98a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let k = 0; k <= 8; k++) {
          const gx = mx + 6 + (k / 8) * (ctrlW / 2.35 - 12);
          const gy = ctrlY + 16 + ctrlH * 0.26 - Math.abs(Math.sin(k * 1.3 + t * 2 + i)) * ctrlH * 0.16;
          if (k === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
        }
        ctx.stroke();
      }
      // Desk plate + two seated brick engineers.
      brick(ctx, ctrlX + 12, ctrlY + ctrlH * 0.66, ctrlW - 24, 10, BR.lightGrey, { seams: 3 });
      brickDriver(ctx, ctrlX + ctrlW * 0.28, ctrlY + ctrlH * 0.99, ctrlH * 0.5, BR.teal, BR.white);
      brickDriver(ctx, ctrlX + ctrlW * 0.7, ctrlY + ctrlH * 0.99, ctrlH * 0.5, BR.orange, BR.blue);
      glassPanel(ctx, ctrlX, ctrlY, ctrlW, ctrlH, BR.lightGrey);

      // Exhaust duct on the left wall: stepped brick vent with slats.
      const ductX = W * 0.032, ductY = H * 0.47, ductW = W * 0.088, ductH = H * 0.3;
      brick(ctx, ductX, ductY, ductW, ductH, BR.wallDark, { seams: 1 });
      for (let i = 0; i < 6; i++) {
        brick(ctx, ductX + 10, ductY + 12 + i * (ductH - 20) / 6, ductW - 20, 9, BR.grey, { radius: 2, shadow: false });
      }

      // Test-section frame: brick pillars + top beam around the car,
      // glass sheen over the opening so it reads as a glazed section.
      const secX = W * 0.2, secY = H * 0.145, secW = W * 0.54, secH = roadY - secY + 6;
      ctx.fillStyle = "rgba(16,20,27,0.34)";
      ctx.fillRect(secX, secY, secW, secH);
      const pillar = (px: number) => {
        for (let py = secY; py < secY + secH - 8; py += 34) {
          brick(ctx, px, py, 30, 31, (Math.round(py / 34) % 2) ? BR.lightGrey : shade(BR.lightGrey, -16), { radius: 3 });
        }
        brick(ctx, px - 4, secY - 14, 38, 14, BR.red, { studs: 1 });
      };
      pillar(secX - 15);
      pillar(secX + secW - 15);
      brick(ctx, secX - 15, secY - 30, secW + 30, 18, BR.lightGrey, { seams: 7, studs: 8 });
      // Airflow direction tiles on the beam.

      // Rolling road: black belt plate on brick plinth, moving tile seams,
      // end rollers with hub studs, hazard-tile skirt.
      const beltX = W * 0.16, beltW = W * 0.62, beltH = H * 0.052;
      brick(ctx, beltX - 14, roadY + beltH, beltW + 28, floorY - roadY - beltH, BR.plate, { seams: 8, radius: 2 });
      for (let i = 0; i < 12; i++) {
        brick(ctx, beltX - 10 + i * (beltW + 20) / 12, roadY + beltH + 6, (beltW + 20) / 12 - 4, 12,
          i % 2 ? BR.yellow : BR.black, { radius: 2, shadow: false });
      }
      ctx.fillStyle = "#191b1f";
      rrPath(ctx, beltX, roadY, beltW, beltH, 6);
      ctx.fill();
      ctx.strokeStyle = BR.seam;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.save();
      rrPath(ctx, beltX, roadY, beltW, beltH, 6);
      ctx.clip();
      const beltOff = (t * st.speedKmh * 1.15) % 54;
      ctx.strokeStyle = "rgba(220,228,238,0.4)";
      ctx.lineWidth = 3;
      for (let x = beltX - beltOff; x < beltX + beltW + 54; x += 54) {
        ctx.beginPath();
        ctx.moveTo(x, roadY + 3);
        ctx.lineTo(x - 13, roadY + beltH - 3);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(beltX, roadY, beltW, 5);
      ctx.restore();
      for (const rxp of [beltX + 4, beltX + beltW - 4]) {
        ctx.fillStyle = BR.grey;
        ctx.beginPath();
        ctx.arc(rxp, roadY + beltH / 2, beltH * 0.42, 0, Math.PI * 2);
        ctx.fill();
        stud(ctx, rxp, roadY + beltH / 2 - 6, 6, BR.lightGrey);
      }

      // Strut mount: ceiling carriage brick, vertical strut, load-cell
      // block, angled brace down to the car's spine.
      const strutX = carCx - carW * 0.1;
      brick(ctx, strutX - 44, secY - 56, 88, 24, BR.grey, { seams: 2, studs: 3 });
      brick(ctx, strutX - 8, secY - 32, 16, carBase - carW * 0.375 - secY + 32, BR.grey, { radius: 3 });
      brick(ctx, strutX - 22, carBase - carW * 0.395, 44, 26, BR.yellow, { seams: 1, radius: 3 });
      ctx.strokeStyle = shade(BR.lightGrey, -10);
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(strutX, carBase - carW * 0.38);
      ctx.lineTo(carCx - carW * 0.2, carBase - carW * 0.3);
      ctx.stroke();

      // Fan: brick ring housing (arc segments), plate blades, hub stud,
      // grille bars, plinth. Blows left into the nose.
      const fanX = W * 0.862, fanY = H * 0.47, fanR = H * 0.262;
      brick(ctx, fanX - fanR * 0.72, fanY + fanR * 0.82, fanR * 1.44, floorY - fanY - fanR * 0.82, BR.plate, { seams: 3 });
      ctx.fillStyle = "#151920";
      ctx.beginPath();
      ctx.arc(fanX, fanY, fanR, 0, Math.PI * 2);
      ctx.fill();
      // Blades: rounded plates, matte blue-grey, motion-blur ghost behind.
      const fanSpin = -t * (2.2 + st.speedKmh / 22);
      for (const ghost of [0.16, 0]) {
        ctx.save();
        ctx.translate(fanX, fanY);
        ctx.rotate(fanSpin + ghost);
        ctx.fillStyle = ghost ? "rgba(120,140,165,0.35)" : "#7d8aa0";
        for (let i = 0; i < 7; i++) {
          ctx.rotate((Math.PI * 2) / 7);
          ctx.save();
          ctx.translate(fanR * 0.55, 0);
          ctx.rotate(0.55);
          rrPath(ctx, -fanR * 0.42, -fanR * 0.17, fanR * 0.84, fanR * 0.34, fanR * 0.14);
          ctx.fill();
          ctx.strokeStyle = BR.seam;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
      // Housing ring built from arc brick segments with seams + studs.
      for (let i = 0; i < 16; i++) {
        const a0 = (i / 16) * Math.PI * 2;
        const a1 = ((i + 0.92) / 16) * Math.PI * 2;
        ctx.strokeStyle = i % 2 ? BR.lightGrey : shade(BR.lightGrey, -22);
        ctx.lineWidth = fanR * 0.17;
        ctx.beginPath();
        ctx.arc(fanX, fanY, fanR * 1.02, a0, a1);
        ctx.stroke();
      }
      ctx.strokeStyle = BR.seam;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(fanX, fanY, fanR * 1.11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(fanX, fanY, fanR * 0.94, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        stud(ctx, fanX + Math.cos(a) * fanR * 1.02, fanY + Math.sin(a) * fanR * 1.02 - 7, 7.5, BR.lightGrey);
      }
      // Grille bars + hub.
      ctx.strokeStyle = "rgba(200,210,222,0.5)";
      ctx.lineWidth = 3;
      for (let i = -2; i <= 2; i++) {
        const gx = fanX + i * fanR * 0.36;
        const half = Math.sqrt(Math.max(0, fanR * fanR - Math.pow(i * fanR * 0.36, 2))) * 0.92;
        ctx.beginPath(); ctx.moveTo(gx, fanY - half); ctx.lineTo(gx, fanY + half); ctx.stroke();
      }
      ctx.fillStyle = BR.red;
      ctx.beginPath(); ctx.arc(fanX, fanY, fanR * 0.17, 0, Math.PI * 2); ctx.fill();
      stud(ctx, fanX, fanY - 8, 9, BR.red);

      // Smoke rake upstream of the nose: vertical brick mast, nozzle tiles.
      const rakeX = carCx + carW * 0.6;
      brick(ctx, rakeX - 7, H * 0.3, 14, roadY - H * 0.3, BR.grey, { radius: 3 });
      brick(ctx, rakeX - 26, roadY - 4, 52, 14, BR.plate, { studs: 2 });
      const rakeRows = 7;
      for (let i = 0; i < rakeRows; i++) {
        const ry = H * 0.33 + i * (roadY - H * 0.4) / (rakeRows - 1);
        brick(ctx, rakeX - 20, ry - 5, 22, 10, BR.yellow, { radius: 2 });
      }

      // The brick car + driver, consistent scale, wheels on the belt.
      drawBrickCar(ctx, {
        cx: carCx, baseY: carBase, carW, era: e, body: BR.red,
        pattern: "stripe", wing: st.wing, drs: st.drs,
        spin: -t * st.speedKmh / 26,
      });

      // Pressure view: soft colour washes over the brickwork.
      if (st.pressure) {
        const blob = (x: number, y: number, r: number, c: string) => {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, c);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        };
        blob(carCx + carW * 0.46, carBase - carW * 0.1, carW * 0.17, "rgba(255,60,40,0.5)");
        blob(carCx, carBase - carW * 0.4, carW * 0.2, "rgba(70,130,255,0.45)");
        blob(carCx, carBase - 4, carW * 0.36, "rgba(70,130,255,0.38)");
        blob(carCx - carW * 0.5, carBase - carW * 0.24, carW * 0.16, "rgba(255,170,40,0.38)");
      }

      /* Smoke streamlines: seeded at the rake rows, flowing right-to-left,
         lifting over nose/cockpit/wing, squeezing under the floor, then
         breaking into a turbulent wake behind the tail. Drawn as dotted
         puffs so they read as smoke, not wire. */
      const flow = (0.0011 + st.speedKmh / 65000) * (0.6 + speedF * 0.4);
      for (const p of parts) {
        p.x -= flow * (0.75 + p.lane * 0.55);
        if (p.x < 0.13) {
          p.x = rakeX / W - 0.015;
          const row = Math.floor(Math.random() * rakeRows);
          p.y = (H * 0.33 + row * (roadY - H * 0.4) / (rakeRows - 1)) / H + (Math.random() - 0.5) * 0.012;
        }
        const px = p.x * W;
        let py = p.y * H;
        const rel = (px - carCx) / carW; // +0.5 nose .. -0.5 tail
        const over = Math.exp(-Math.pow((px - carCx) / (carW * 0.4), 2));
        if (py > H * 0.3 && py < roadY - 6) {
          // Deflect up over the body; strongest near the cockpit/wing.
          const lift = e.classic ? 0.1 : 0.155;
          py -= over * H * lift * clamp((roadY - py) / (H * 0.42), 0, 1);
          // Underfloor stream hugs the belt and speeds through.
          if (py > roadY - H * 0.09) py = roadY - H * 0.045 - over * 4;
          // Mid rows lift over the sidepod instead of through it.
          else if (rel > -0.5 && rel < 0.5 && py > carBase - carW * 0.21) {
            py = carBase - carW * 0.23 - p.lane * 12;
          }
        }
        // Wake turbulence behind the tail (left of the car).
        if (rel < -0.42 && py > H * 0.3 && py < roadY) {
          const wake = clamp((-rel - 0.42) * 2.4, 0, 1);
          py += Math.sin(t * 7 + p.lane * 26 + px * 0.02) * 9 * wake;
        }
        const tint = st.pressure
          ? (over > 0.45 ? "rgba(120,180,255,0.85)" : "rgba(225,235,248,0.45)")
          : "rgba(238,245,252,0.62)";
        ctx.strokeStyle = tint;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        const streak = 16 + speedF * 20 + p.lane * 12;
        ctx.beginPath();
        ctx.moveTo(px + streak, py);
        ctx.lineTo(px, py);
        ctx.stroke();
      }

      // Glass sheen over the whole test section, in front of the smoke.
      ctx.save();
      ctx.beginPath();
      ctx.rect(secX, secY, secW, secH);
      ctx.clip();
      ctx.fillStyle = "rgba(200,232,250,0.05)";
      ctx.beginPath();
      ctx.moveTo(secX + secW * 0.55, secY + secH);
      ctx.lineTo(secX + secW * 0.82, secY);
      ctx.lineTo(secX + secW * 0.94, secY);
      ctx.lineTo(secX + secW * 0.67, secY + secH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = BR.glassEdge;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(secX, secY, secW, secH);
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? `${era.label} ကား wind tunnel ထဲမှာ` : `${era.label} car in the wind tunnel`} />
        <LabTag x={10.5} y={37} text="CONTROL" />
        <LabTag x={37} y={13} text="STRUT" dx={-52} dy={-4} />
        <LabTag x={55} y={15} text={`◀ ${speedKmh} km/h ◀`} big />
        <LabTag x={71} y={25} text="SMOKE RAKE" />
        <LabTag x={47} y={94} text="ROLLING ROAD" />
        <LabTag x={86} y={94} text="FAN" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Slider label={my ? "လေအရှိန်" : "Air speed"} value={speedKmh} min={50} max={350} unit=" km/h" onChange={setSpeedKmh} />
        <Slider label={my ? "Wing ထောင့်" : "Wing angle"} value={wing} min={0} max={10} unit="" onChange={setWing} />
        <Slider label="Ride height" value={rideMm} min={20} max={80} unit=" mm" onChange={setRideMm} />
        <div className="flex flex-wrap items-end gap-2">
          <button type="button" className="driver-toggle" aria-pressed={drs} disabled={eraId === "1950s" || eraId === "1960s"} title={eraId === "1950s" || eraId === "1960s" ? "No rear wing in this era" : undefined} onClick={() => setDrs(!drs)}>DRS {eraId === "1950s" || eraId === "1960s" ? "n/a" : drs ? "OPEN" : "closed"}</button>
          <button type="button" className="driver-toggle" aria-pressed={pressure} onClick={() => setPressure(!pressure)}>
            {my ? `Pressure အရောင် ${pressure ? "ON" : "OFF"}` : `Pressure view ${pressure ? "ON" : "OFF"}`}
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
          <div className="overflow-x-auto">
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
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const dynoRef = useRef({ rpm, throttle, eraId });
  dynoRef.current = { rpm, throttle, eraId };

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


  // Chassis-dyno scene: brick car strapped over steel rollers, cooling
  // fan at the nose, exhaust extraction hose, sensor cables to the
  // control cabinet. Room shell is cached; only car/rollers/fan move.
  useEffect(() => {
    const canvas = sceneRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const frameGate = makeLabFrameGate(canvas);
    let last = performance.now();
    let spin = 0, fanA = 0, t = 0;
    const puffs = Array.from({ length: 14 }, (_, i) => ({ k: i / 14 }));
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
      const st = dynoRef.current;
      const dt = Math.min(0.05, (nowMs - last) / 1000);
      last = nowMs;
      t += dt;
      const e = ERAS.find((x) => x.id === st.eraId) ?? (ERAS[8] as EraAero);
      const load = clamp(st.rpm / 15000, 0, 1);
      spin += dt * (1.5 + st.rpm / 420);
      fanA += dt * (3 + st.rpm / 650);
      const W = canvas.width, H = canvas.height;
      const floorY = brickRoom(ctx, W, H, { floorY: H * 0.88, lights: 5 });
      const carCx = W * 0.455, carW = W * 0.545;
      const vib = Math.sin(t * 68) * load * 1.7;
      const baseY = H * 0.852 + vib;
      const rearX = carCx - carW * 0.355, frontX = carCx + carW * 0.355;

      // Overhead extraction duct + drop hose to the tailpipe (behind car).
      steelPanel(ctx, 28, 34, 300, 44, "#4b5462", 5);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(52 + i * 58, 40, 7, 32); }
      bolts(ctx, [[42, 46], [42, 66], [314, 46], [314, 66]]);
      const tailX = carCx - carW * 0.5, tailY = baseY - carW * 0.045;
      const hose: [number, number][] = [[150, 78], [118, 170], [128, 268], [168, 336], [tailX + 4, tailY]];
      cableRun(ctx, hose, "#3d434e", 30);
      ctx.save(); ctx.setLineDash([5, 9]); cableRun(ctx, hose, "rgba(12,14,18,0.65)", 31); ctx.restore();
      cableRun(ctx, hose, "rgba(200,212,226,0.28)", 5);
      steelPanel(ctx, tailX - 8, tailY - 17, 34, 34, "#79838f", 4); // clamp cuff

      // Control cabinet (left): screen trace, LEDs, vents, castors.
      steelPanel(ctx, 34, 196, 118, 196, "#424b58", 5);
      ctx.fillStyle = "#0d141c"; ctx.fillRect(48, 212, 90, 62);
      ctx.strokeStyle = "#57d98a"; ctx.lineWidth = 2.4; ctx.beginPath();
      for (let k = 0; k <= 10; k++) {
        const gx = 54 + k * 8, gy = 262 - (0.25 + load * 0.65) * (14 + Math.abs(Math.sin(k * 1.4 + t * 3)) * 26);
        if (k === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i === 0 ? "#e10600" : i < 1 + load * 3 ? "#57d98a" : "#39404d";
        ctx.beginPath(); ctx.arc(58 + i * 22, 292, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      for (let i = 0; i < 6; i++) ctx.fillRect(50, 314 + i * 10, 86, 4);
      bolts(ctx, [[44, 206], [142, 206], [44, 382], [142, 382]]);
      for (const wx of [56, 130]) { ctx.fillStyle = "#17181c"; ctx.beginPath(); ctx.arc(wx, 400, 9, 0, Math.PI * 2); ctx.fill(); }
      // Sensor cables: cabinet -> engine bay, cabinet -> exhaust probe.
      cableRun(ctx, [[152, 250], [260, 286], [392, 268], [carCx - carW * 0.12, baseY - carW * 0.24]], "#101216", 5);
      cableRun(ctx, [[152, 330], [210, 372], [tailX + 26, tailY + 8]], "#7a1d12", 4);
      // Floor cable-protector ramp.
      steelPanel(ctx, 158, floorY + 6, 128, 16, "#8a6d14", 4);
      ctx.fillStyle = "rgba(10,10,12,0.75)";
      for (let i = 0; i < 6; i++) ctx.fillRect(166 + i * 21, floorY + 8, 10, 12);

      // Roller bed pit under the rear tyres: twin knurled steel rollers,
      // bearing housings, chequer front lip with hazard stripe.
      const pitX = rearX - 118, pitW = 236, pitY = H * 0.835;
      ctx.fillStyle = "#0c0e12"; ctx.fillRect(pitX, pitY, pitW, H - pitY - 8);
      for (const rx of [rearX - 38, rearX + 38]) {
        const ry = pitY + 40, rr2 = 41;
        const g = ctx.createRadialGradient(rx - 12, ry - 14, 6, rx, ry, rr2);
        g.addColorStop(0, "#aeb7c2"); g.addColorStop(0.65, "#6b7482"); g.addColorStop(1, "#333a44");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(rx, ry, rr2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 2;
        for (let i = 0; i < 18; i++) { // knurl ticks, counter-rotating
          const a = -spin + (i / 18) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(rx + Math.cos(a) * rr2 * 0.86, ry + Math.sin(a) * rr2 * 0.86);
          ctx.lineTo(rx + Math.cos(a) * rr2 * 0.99, ry + Math.sin(a) * rr2 * 0.99);
          ctx.stroke();
        }
        ctx.fillStyle = "#232830"; ctx.beginPath(); ctx.arc(rx, ry, 11, 0, Math.PI * 2); ctx.fill();
        bolts(ctx, [[rx, ry]], 5);
      }
      steelPanel(ctx, pitX - 8, pitY - 4, pitW + 16, 14, "#59636f", 3);
      steelPanel(ctx, pitX - 8, H - 34, pitW + 16, 26, "#454e5a", 3);
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 ? "#14161b" : "#f0b400";
        ctx.save(); ctx.translate(pitX + 4 + i * (pitW / 10), H - 21); ctx.rotate(-0.6);
        ctx.fillRect(-6, -11, 12, 22); ctx.restore();
      }
      bolts(ctx, [[pitX + 6, pitY + 3], [pitX + pitW - 6, pitY + 3]]);

      // Front tyre chocks on the floor plate.
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#20242c";
        ctx.beginPath();
        ctx.moveTo(frontX + dir * 52, floorY + 8);
        ctx.lineTo(frontX + dir * 88, floorY + 8);
        ctx.lineTo(frontX + dir * 52, floorY - 26);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 1.6; ctx.stroke();
      }

      // The brick car + driver, rear tyres driving the rollers.
      drawBrickCar(ctx, {
        cx: carCx, baseY, carW, era: e, body: BR.red, pattern: "stripe", wing: 5, spin,
      });

      // Ratchet straps to floor anchors (over the bodywork line).
      ratchetStrap(ctx, carCx - carW * 0.44, baseY - carW * 0.1, 196, floorY + 4);
      ratchetStrap(ctx, carCx + carW * 0.42, baseY - carW * 0.09, 856, floorY + 4);
      for (const ax of [196, 856]) {
        steelPanel(ctx, ax - 20, floorY + 2, 40, 12, "#59636f", 3);
        bolts(ctx, [[ax - 12, floorY + 8], [ax + 12, floorY + 8]], 3.6);
      }

      // Cooling fan at the nose: steel ring, spinning blades, grille,
      // wheeled stand, short duct cone toward the radiator.
      const fanX = W * 0.862, fanY = H * 0.5, fanR = H * 0.235;
      ctx.strokeStyle = "#39414d"; ctx.lineWidth = 13; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(fanX - 34, fanY + fanR * 0.7); ctx.lineTo(fanX - 62, floorY + 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(fanX + 34, fanY + fanR * 0.7); ctx.lineTo(fanX + 62, floorY + 6); ctx.stroke();
      for (const wx of [fanX - 62, fanX + 62]) { ctx.fillStyle = "#17181c"; ctx.beginPath(); ctx.arc(wx, floorY + 12, 11, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = "rgba(120,140,165,0.16)";
      ctx.beginPath();
      ctx.moveTo(fanX - fanR * 0.92, fanY - fanR * 0.72);
      ctx.lineTo(carCx + carW * 0.52, baseY - carW * 0.16);
      ctx.lineTo(carCx + carW * 0.52, baseY - carW * 0.02);
      ctx.lineTo(fanX - fanR * 0.92, fanY + fanR * 0.72);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#12161d"; ctx.beginPath(); ctx.arc(fanX, fanY, fanR, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(fanX, fanY); ctx.rotate(fanA);
      ctx.fillStyle = "#7d8aa0";
      for (let i = 0; i < 7; i++) {
        ctx.rotate((Math.PI * 2) / 7);
        ctx.save(); ctx.translate(fanR * 0.52, 0); ctx.rotate(0.55);
        rrPath(ctx, -fanR * 0.4, -fanR * 0.16, fanR * 0.8, fanR * 0.32, fanR * 0.13); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.strokeStyle = "#98a2af"; ctx.lineWidth = fanR * 0.13;
      ctx.beginPath(); ctx.arc(fanX, fanY, fanR * 1.02, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(210,220,232,0.55)"; ctx.lineWidth = 2;
      for (const f of [0.38, 0.62, 0.86]) { ctx.beginPath(); ctx.arc(fanX, fanY, fanR * f, 0, Math.PI * 2); ctx.stroke(); }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(fanX, fanY);
        ctx.lineTo(fanX + Math.cos(a) * fanR * 0.94, fanY + Math.sin(a) * fanR * 0.94); ctx.stroke();
      }
      steelPanel(ctx, fanX - 17, fanY - 17, 34, 34, "#59636f", 8);
      bolts(ctx, [[fanX, fanY]], 6);

      // Exhaust puffs, rate/size with throttle + rpm.
      for (const pf of puffs) {
        pf.k += dt * (0.25 + load * 0.9);
        if (pf.k > 1) pf.k -= 1;
        const px = tailX - 6 - pf.k * 74, py = tailY - pf.k * 34;
        ctx.fillStyle = `rgba(210,218,228,${0.3 * (1 - pf.k) * (0.3 + load)})`;
        ctx.beginPath(); ctx.arc(px, py, 5 + pf.k * 17, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={sceneRef} width={1100} height={460} className="block w-full" role="img"
          aria-label={my ? "Dyno roller ပေါ်က ကား" : "Car strapped on the dyno rollers"} />
        <LabTag x={13.5} y={38} text="EXHAUST HOSE" dx={34} dy={0} />
        <LabTag x={8.5} y={63} text="SENSOR CABLES" dx={42} dy={0} />
        <LabTag x={26} y={93} text="ROLLERS" />
        <LabTag x={68} y={90} text="STRAPS" dx={26} dy={0} />
        <LabTag x={83} y={17} text="COOLING FAN" />
      </div>
      <div className="mt-3 grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="border p-3 text-center" style={brickPanelStyle}>
          <svg viewBox="0 0 200 170" className="mx-auto block w-full max-w-[220px]" role="img" aria-label="RPM tachometer">
            <rect x="2" y="2" width="196" height="166" rx="8" fill="#171c24" stroke="#39404d" />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={14 + (i % 2) * 172} cy={14 + Math.floor(i / 2) * 142} r="3.5" fill="#2b3038" stroke="rgba(230,238,246,0.5)" />
            ))}
            <path d="M 25 145 A 82 82 0 1 1 175 145" fill="none" stroke="#39404d" strokeWidth="10" />
            <path d="M 148 62 A 82 82 0 0 1 175 145" fill="none" stroke="#e10600" strokeWidth="10" />
            <g transform={`rotate(${needleA} 100 105)`}>
              <line x1="100" y1="105" x2="100" y2="38" stroke="#ffd12e" strokeWidth="4" />
            </g>
            <circle cx="100" cy="105" r="8" fill="#525b6b" />
            <text x="100" y="140" textAnchor="middle" fill="#f2f0ea" fontSize="17" fontWeight="700">{Math.round(rpm).toLocaleString()}</text>
            <text x="100" y="158" textAnchor="middle" fill="#9b978c" fontSize="12">rpm</text>
          </svg>
          <div className="tnum text-sm">
            <span className="font-bold text-[#e10600]">{Math.round(live.hp)} hp</span>
            {" · "}
            <span className="font-bold text-[#ffd12e]">{Math.round(live.nm)} Nm</span>
          </div>
          <div className="mt-1 text-xs text-[var(--dim)]">{my ? spec.nameMy : spec.name}</div>
        </div>
        <div className="relative overflow-hidden border" style={brickPanelStyle}>
          <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
            aria-label={my ? "Power နဲ့ torque curve" : "Power and torque curves"}>
            <rect x="0" y="0" width={CW} height={CH} fill="#171c24" />
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <line key={f} x1={PL} x2={CW - PR} y1={CH - PB - f * (CH - PT - PB)} y2={CH - PB - f * (CH - PT - PB)} stroke="#2c2c35" strokeWidth="1" />
            ))}
            <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
            <path d={nmPath} fill="none" stroke="#ffd12e" strokeWidth="2.5" />
            <path d={hpPath} fill="none" stroke="#e10600" strokeWidth="3" />
            <line x1={xFor(rpm)} x2={xFor(rpm)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx={xFor(rpm)} cy={yHp(at(rpm).hp / (0.12 + 0.88 * (throttle / 100)))} r="5" fill="#e10600" stroke="#fff" strokeWidth="1.5" />
          </svg>
          <LabTag x={4} y={7} text="hp" plain />
          <LabTag x={96} y={7} text="Nm" plain />
          <LabTag x={7.5} y={95.5} text="0" plain />
          <LabTag x={50} y={95.5} text={my ? "အင်ဂျင် အမြန်နှုန်း (rpm)" : "Engine speed (rpm)"} plain />
          <LabTag x={90} y={95.5} text={`${spec.redline.toLocaleString()} rpm`} plain />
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
    const frameGate = makeLabFrameGate(canvas);
    let t = 0;
    let last = performance.now();
    let lastReadout = 0;
    // Quarter-car state, displacements in metres, up positive.
    let zs = 0, vzs = 0, zu = 0, vzu = 0;
    const hist: { chassis: number; platform: number }[] = [];
    let maxTravel = 0;
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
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
      const floorY = brickRoom(ctx, W, H, { floorY: H * 0.92, lights: 5 });
      const cx = W * 0.5;
      const platformBaseY = H * 0.8;
      const platformY = platformBaseY - yp * pxPerM;
      const wheelR = H * 0.16;
      const wheelY = platformY - wheelR + (yp - zu) * pxPerM * 0.35;
      const chassisBaseY = platformBaseY - wheelR * 2 - 90 - p.rideMm * 0.7;
      const chassisY = chassisBaseY - zs * pxPerM;
      const topY = chassisY + 42, botY = wheelY - 8;
      const springX = cx - 104, dampX = cx + 104;

      /* Steel test frame: box-section columns + crossbeam with end
         plates and bolts, diagonal braces, base plates on floor rails. */
      for (const colX of [W * 0.186, W * 0.789]) {
        steelPanel(ctx, colX, 58, 28, floorY - 58, "#4d5765", 2);
        steelPanel(ctx, colX - 16, floorY - 14, 60, 14, "#3c444f", 2);
        bolts(ctx, [[colX - 6, floorY - 7], [colX + 34, floorY - 7]], 3.6);
      }
      steelPanel(ctx, W * 0.172, 30, W * 0.656, 34, "#576271", 3);
      bolts(ctx, [[W * 0.186 + 14, 47], [W * 0.789 + 14, 47], [cx, 47]], 5);
      ctx.strokeStyle = "#454f5c"; ctx.lineWidth = 11; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(W * 0.2, 118); ctx.lineTo(W * 0.29, 62); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W * 0.8, 118); ctx.lineTo(W * 0.71, 62); ctx.stroke();
      // Floor T-slot rails + hazard border round the rig.
      for (const railY of [floorY + 12, floorY + 30]) {
        ctx.fillStyle = "#22272f"; ctx.fillRect(W * 0.14, railY, W * 0.72, 7);
        ctx.fillStyle = "rgba(220,230,240,0.28)";
        for (let x = W * 0.15; x < W * 0.85; x += 34) ctx.fillRect(x, railY + 2, 14, 3);
      }
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = i % 2 ? "#14161b" : "#f0b400";
        ctx.save(); ctx.translate(W * 0.16 + i * W * 0.0425, H - 9); ctx.rotate(-0.55);
        ctx.fillRect(-7, -8, 14, 16); ctx.restore();
      }

      /* DAQ cabinet (left): live trace screen, status LEDs, vents.
         Hydraulic power unit (right): tank, motor, pressure gauge. */
      steelPanel(ctx, 30, 178, 132, 252, "#424b58", 5);
      ctx.fillStyle = "#0d141c"; ctx.fillRect(44, 194, 104, 78);
      ctx.strokeStyle = "#e10600"; ctx.lineWidth = 2.2; ctx.beginPath();
      hist.slice(-36).forEach((h, k) => {
        const gx = 48 + k * 2.8, gy = 233 - clamp(h.chassis, -30, 30) * 1.1;
        if (k === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      });
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i === 0 ? "#57d98a" : "#39404d";
        ctx.beginPath(); ctx.arc(56 + i * 24, 292, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      for (let i = 0; i < 7; i++) ctx.fillRect(46, 316 + i * 12, 100, 5);
      bolts(ctx, [[40, 188], [152, 188], [40, 420], [152, 420]]);
      steelPanel(ctx, W - 168, 232, 138, 198, "#46505d", 5);
      steelPanel(ctx, W - 150, 196, 102, 40, "#59636f", 9); // motor
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      for (let i = 0; i < 6; i++) ctx.fillRect(W - 142 + i * 16, 200, 6, 32);
      ctx.fillStyle = "#e8e4d8"; ctx.beginPath(); ctx.arc(W - 99, 292, 27, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#22262e"; ctx.lineWidth = 3; ctx.stroke();
      for (let i = 0; i <= 6; i++) {
        const a = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
        ctx.strokeStyle = "#39404d"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W - 99 + Math.cos(a) * 20, 292 + Math.sin(a) * 20);
        ctx.lineTo(W - 99 + Math.cos(a) * 24, 292 + Math.sin(a) * 24);
        ctx.stroke();
      }
      const needleA = Math.PI * 0.75 + clamp(0.35 + maxTravel / 90, 0, 1) * Math.PI * 1.5;
      ctx.strokeStyle = "#c81e0a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(W - 99, 292);
      ctx.lineTo(W - 99 + Math.cos(needleA) * 19, 292 + Math.sin(needleA) * 19); ctx.stroke();
      ctx.fillStyle = "rgba(120,200,160,0.75)"; ctx.fillRect(W - 58, 336, 12, 62); // sight glass
      ctx.strokeStyle = "rgba(0,0,0,0.6)"; ctx.lineWidth = 1.6; ctx.strokeRect(W - 58, 336, 12, 62);
      bolts(ctx, [[W - 158, 242], [W - 40, 242], [W - 158, 420], [W - 40, 420]]);

      /* Hydraulic actuator under the pad: barrel, tie rods, end caps,
         chrome rod, ports and hoses running to the power unit. */
      steelPanel(ctx, cx - 86, floorY - 24, 172, 24, "#3c444f", 3);
      bolts(ctx, [[cx - 70, floorY - 12], [cx + 70, floorY - 12]], 4);
      const barrelTop = platformY + 34;
      steelPanel(ctx, cx - 37, barrelTop, 74, floorY - 24 - barrelTop, "#525c69", 5);
      steelPanel(ctx, cx - 43, barrelTop - 6, 86, 16, "#39414d", 3);
      steelPanel(ctx, cx - 43, floorY - 40, 86, 16, "#39414d", 3);
      ctx.strokeStyle = "#aeb7c2"; ctx.lineWidth = 5;
      for (const tx of [cx - 30, cx + 30]) {
        ctx.beginPath(); ctx.moveTo(tx, barrelTop + 4); ctx.lineTo(tx, floorY - 28); ctx.stroke();
      }
      const rodG = ctx.createLinearGradient(cx - 13, 0, cx + 13, 0);
      rodG.addColorStop(0, "#7c8593"); rodG.addColorStop(0.4, "#eef3f8"); rodG.addColorStop(1, "#6b7482");
      ctx.fillStyle = rodG; ctx.fillRect(cx - 13, platformY + 12, 26, barrelTop - platformY - 6);
      cableRun(ctx, [[cx + 40, barrelTop + 26], [cx + 190, floorY - 46], [W - 196, floorY - 30], [W - 168, 372]], "#14161b", 9);
      cableRun(ctx, [[cx + 40, floorY - 52], [cx + 220, floorY - 18], [W - 190, floorY - 12], [W - 168, 398]], "#5c1610", 8);
      // Machined steel pad the tyre sits on, T-slots + corner bolts.
      steelPanel(ctx, cx - 176, platformY, 352, 17, "#79838f", 3);
      ctx.fillStyle = "rgba(10,12,16,0.55)";
      for (let x = cx - 160; x < cx + 160; x += 40) ctx.fillRect(x, platformY + 6, 22, 4);
      bolts(ctx, [[cx - 162, platformY + 8], [cx + 162, platformY + 8]], 3.6);

      /* Corner hardware behind the wheel: brake disc + caliper,
         machined upright, carbon wishbones, pushrod to a rocker. */
      ctx.fillStyle = "#59636f"; ctx.beginPath(); ctx.arc(cx, wheelY, 47, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.6)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "rgba(10,12,16,0.6)";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 34, wheelY + Math.sin(a) * 34, 3.4, 0, Math.PI * 2); ctx.fill();
      }
      steelPanel(ctx, cx + 26, wheelY - 30, 30, 60, "#a31607", 6);
      steelPanel(ctx, cx - 15, wheelY - 40, 30, 80, "#6b7482", 4);
      ctx.lineCap = "round";
      for (const [ax, ay] of [[cx - 118, chassisY + 48], [cx + 118, chassisY + 48], [cx - 96, chassisY + 66], [cx + 96, chassisY + 66]] as const) {
        ctx.strokeStyle = "#191b20"; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(cx, wheelY - 6); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ax, ay - 3); ctx.lineTo(cx, wheelY - 9); ctx.stroke();
        ctx.fillStyle = "#98a2af"; ctx.beginPath(); ctx.arc(ax, ay, 6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "#22262e"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(cx + 8, wheelY - 34); ctx.lineTo(cx + 150, chassisY + 30); ctx.stroke();
      ctx.fillStyle = "#39414d";
      ctx.beginPath();
      ctx.moveTo(cx + 132, chassisY + 52); ctx.lineTo(cx + 168, chassisY + 52); ctx.lineTo(cx + 150, chassisY + 18);
      ctx.closePath(); ctx.fill();
      bolts(ctx, [[cx + 150, chassisY + 40]], 5);

      // Chassis corner: brick bodywork (car stays brick-built).
      brick(ctx, cx - W * 0.27, chassisY + 2, W * 0.56, 42, BR.red, { seams: 6 });
      brick(ctx, cx - W * 0.24, chassisY - 34, W * 0.44, 38, shade(BR.red, 12), { seams: 5, studs: 5 });
      brick(ctx, cx - W * 0.15, chassisY - 66, W * 0.26, 34, BR.red, { seams: 3, studs: 3 });
      ctx.fillStyle = BR.white;
      ctx.fillRect(cx - W * 0.24, chassisY + 18, W * 0.48, 6);
      brick(ctx, cx - W * 0.305, chassisY - 62, 10, 66, BR.black, { radius: 2 });
      brick(ctx, cx - W * 0.34, chassisY - 70, W * 0.09, 11, BR.black, { radius: 2 });

      /* Coil spring on machined perches with lock rings; damper with
         piggyback reservoir, adjuster dial and chrome rod. */
      const coil = (color: string, wdt: number, off: number) => {
        ctx.strokeStyle = color; ctx.lineWidth = wdt; ctx.lineJoin = "round"; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(springX + off, topY);
        const coils = 7;
        for (let i = 1; i < coils * 2; i++) {
          ctx.lineTo(springX + off + (i % 2 === 0 ? -19 : 19), topY + ((botY - topY) * i) / (coils * 2));
        }
        ctx.lineTo(springX + off, botY); ctx.stroke();
      };
      steelPanel(ctx, springX - 32, topY - 13, 64, 13, "#2b3038", 3);
      steelPanel(ctx, springX - 32, botY, 64, 13, "#2b3038", 3);
      coil("#6e5203", 10, 2); coil(BR.yellow, 7, 0); coil("rgba(255,255,255,0.45)", 2.2, -3);
      steelPanel(ctx, dampX - 32, topY - 13, 64, 13, "#2b3038", 3);
      steelPanel(ctx, dampX - 32, botY, 64, 13, "#2b3038", 3);
      const dampMid = (topY + botY) / 2;
      ctx.strokeStyle = "#d7dee8"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(dampX, topY); ctx.lineTo(dampX, dampMid + 8); ctx.stroke();
      steelPanel(ctx, dampX - 18, dampMid, 36, botY - dampMid, "#1d5fb8", 6);
      steelPanel(ctx, dampX + 22, dampMid + 12, 20, (botY - dampMid) * 0.62, "#39414d", 7);
      cableRun(ctx, [[dampX + 16, dampMid + 16], [dampX + 34, dampMid + 6], [dampX + 32, dampMid + 14]], "#14161b", 5);
      ctx.fillStyle = "#f0b400"; ctx.beginPath(); ctx.arc(dampX, botY - 14, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#6e5203"; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(dampX + Math.cos(a) * 6, botY - 14 + Math.sin(a) * 6);
        ctx.lineTo(dampX + Math.cos(a) * 9.5, botY - 14 + Math.sin(a) * 9.5);
        ctx.stroke();
      }
      // LVDT travel sensor beside the spring + cable to the DAQ cabinet.
      const lvdtX = springX - 56;
      steelPanel(ctx, lvdtX - 7, topY + 6, 14, (botY - topY) * 0.52, "#79838f", 3);
      ctx.strokeStyle = "#d7dee8"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lvdtX, topY + (botY - topY) * 0.52); ctx.lineTo(lvdtX, platformY - 2); ctx.stroke();
      cableRun(ctx, [[lvdtX - 6, topY + 16], [lvdtX - 90, topY + 60], [196, 300], [162, 286]], "#101216", 4);

      // Brick tyre on the pad.
      brickWheel(ctx, cx, wheelY, wheelR, 0.4, BR.red);
      // Displacement graph.
      const GW = graph.width, GH = graph.height;
      gtx.fillStyle = "#171c24"; gtx.fillRect(0, 0, GW, GH);
      gtx.strokeStyle = "#232a34"; gtx.lineWidth = 1;
      for (let gx = 0; gx < GW; gx += 92) { gtx.beginPath(); gtx.moveTo(gx, 0); gtx.lineTo(gx, GH); gtx.stroke(); }
      for (let gy = 0; gy < GH; gy += 47) { gtx.beginPath(); gtx.moveTo(0, gy); gtx.lineTo(GW, gy); gtx.stroke(); }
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={canvasRef} width={1100} height={500} className="block w-full" role="img"
          aria-label={my ? "Suspension rig ပေါ်က ကားထောင့်" : "Car corner on a suspension rig"} />
        <LabTag x={30} y={17} text="CHASSIS" />
        <LabTag x={40.5} y={47} text="SPRING" dx={-58} dy={0} />
        <LabTag x={59.5} y={47} text="DAMPER" dx={62} dy={0} />
        <LabTag x={50} y={86} text="ACTUATOR" dx={86} dy={6} />
        {readout.bottoming ? (
          <LabTag x={50} y={8.5} tone="red" big
            text={my ? "⚠ Bottoming out — travel ကုန်ပြီ!" : "⚠ Bottoming out — out of travel!"} />
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold">
        <span><span aria-hidden="true" className="mr-1.5 inline-block h-1 w-5 align-middle" style={{ background: "#e10600" }} />
          {my ? "ကားကိုယ် လှုပ်မှု (mm)" : "Chassis movement (mm)"}</span>
        <span><span aria-hidden="true" className="mr-1.5 inline-block h-1 w-5 align-middle" style={{ background: "#8a8f9c" }} />
          Actuator (mm)</span>
      </div>
      <div className="mt-1.5 overflow-hidden border" style={brickCanvasWrap}>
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
            {continuous ? (my ? "ဆက်တိုက် လှုပ်နေသည်" : "Continuous shake ON")  : (my ? "ဆက်တိုက် လှုပ် OFF" : "Continuous shake OFF")}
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
    const frameGate = makeLabFrameGate(canvas);
    let last = performance.now();
    let lastHud = 0;
    const sim = simRef.current;
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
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
      const floorY = brickRoom(ctx, W, H, { floorY: H * 0.9, lights: 5 });
      const cx = W * 0.42, cy = H * 0.52, R = H * 0.33;
      // Test stand: brick plinth + upright holding the hub.
      brick(ctx, cx - R * 0.85, floorY - 28, R * 1.7, 28, BR.plate, { seams: 4, studs: 5 });
      brick(ctx, cx - 24, cy, 48, floorY - cy - 28, BR.wallDark, { seams: 1 });
      // Cooling duct built from stepped bricks + airflow arrows.
      const ductW = 30 + p.duct * 0.95;
      for (let i = 0; i < 4; i++) {
        const dx = W * 0.05 + i * W * 0.055;
        const dh = ductW * (1 - i * 0.16);
        brick(ctx, dx, cy - dh / 2, W * 0.058, dh, i % 2 ? BR.grey : shade(BR.grey, -18), { radius: 3 });
      }
      ctx.fillStyle = BR.black;
      ctx.fillRect(W * 0.05 + 4 * W * 0.055 - 6, cy - ductW * 0.19, 12, ductW * 0.38);
      ctx.strokeStyle = "rgba(120,190,255,0.9)";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      const arrowFlow = (nowMs / 8) % 64;
      for (let i = 0; i < 3; i++) {
        const ax = W * 0.07 + ((arrowFlow + i * 64) % 200) * (0.35 + p.duct / 120);
        if (ax > cx - R * 0.72) continue;
        ctx.beginPath(); ctx.moveTo(ax, cy); ctx.lineTo(ax + 28, cy);
        ctx.moveTo(ax + 28, cy); ctx.lineTo(ax + 17, cy - 8);
        ctx.moveTo(ax + 28, cy); ctx.lineTo(ax + 17, cy + 8); ctx.stroke();
      }
      // Brick tyre ring behind the disc, tread blocks round the edge.
      brickWheel(ctx, cx, cy, R * 1.24, sim.spin * 0.6, BR.red);
      // Disc: round plate, drilled stud holes, colour = temperature.
      const heat = clamp((sim.temp - 250) / 800, 0, 1);
      const discCol = heat < 0.35 ? "#454b56" : heat < 0.65 ? "#8a2a18" : heat < 0.85 ? "#d64a12" : "#ffb03a";
      if (heat > 0.3) {
        const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.55);
        g.addColorStop(0, `rgba(255,${Math.round(90 + heat * 90)},30,${0.34 * heat})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, R * 1.55, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = discCol;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = BR.seam;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.97, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sim.spin);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      for (let ring = 0; ring < 3; ring++) {
        const rr2 = R * (0.48 + ring * 0.2);
        const n = 14 + ring * 6;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + ring * 0.4;
          ctx.beginPath(); ctx.arc(Math.cos(a) * rr2, Math.sin(a) * rr2, 5, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Bell plate + spoke bricks.
      ctx.fillStyle = shade(BR.lightGrey, -26);
      ctx.beginPath(); ctx.arc(0, 0, R * 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = BR.grey;
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i / 5) * Math.PI * 2);
        rrPath(ctx, R * 0.1, -R * 0.07, R * 0.28, R * 0.14, 3);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      stud(ctx, cx, cy - 11, 13, BR.red);
      // Caliper: red brick block clamped over the disc edge, with studs.
      const calCol = sim.phase === "braking" ? BR.red : shade(BR.red, -46);
      ctx.fillStyle = calCol;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.08, -0.58, 0.58);
      ctx.arc(cx, cy, R * 0.6, 0.58, -0.58, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = BR.seam;
      ctx.lineWidth = 2;
      ctx.stroke();
      for (const a of [-0.38, 0, 0.38]) {
        stud(ctx, cx + Math.cos(a) * R * 0.85, cy + Math.sin(a) * R * 0.85 - 7, 8, calCol);
      }
      // Sparks while braking hot.
      if (sim.phase === "braking" && sim.temp > 620) {
        ctx.strokeStyle = "rgba(255,190,60,0.9)"; ctx.lineWidth = 2;
        for (let i = 0; i < 14; i++) {
          const sx = cx + R * (0.7 + Math.random() * 0.4);
          const sy = cy + (Math.random() - 0.5) * R * 1.1;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 18 + Math.random() * 30, sy + (Math.random() - 0.5) * 16); ctx.stroke();
        }
      }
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={canvasRef} width={1100} height={500} className="block w-full" role="img"
          aria-label={my ? "Brake dyno ပေါ်က disc" : "Brake disc on the dyno"} />
        <LabTag x={16} y={24} text="COOLING DUCT" />
        <LabTag x={56} y={52} text="CALIPER" dx={46} dy={0} />
        <LabTag x={82} y={16} text={`${Math.round(hud.speed)} km/h`} big />
        <LabTag x={82} y={16} text={hud.phase === "braking" ? "● BRAKING" : hud.phase === "cooling" ? "COOLING…" : "READY"}
          dy={30} tone={hud.phase === "braking" ? "red" : "light"} />
        <LabTag x={82} y={16} text={`STOPS: ${hud.stops}`} dy={58} />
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
        <div className="border p-3 text-center" style={brickPanelStyle}>
          <svg viewBox="0 0 240 248" className="mx-auto block w-full max-w-[240px]" role="img"
            aria-label={my ? `${c.label} တာယာ` : `${c.label} tyre`}>
            <defs>
              <radialGradient id="tyreHeat" cx="50%" cy="50%" r="50%">
                <stop offset="55%" stopColor="rgba(255,90,30,0)" />
                <stop offset="100%" stopColor={`rgba(255,90,30,${0.55 * heatGlow})`} />
              </radialGradient>
            </defs>
            <g transform={`translate(120 118) scale(1 ${squash}) translate(-120 -118)`}>
              {Array.from({ length: 24 }, (_, i) => (
                <rect key={i} x="108" y="12" width="24" height="15" rx="3" fill="#24262c" stroke="rgba(0,0,0,0.6)"
                  transform={`rotate(${i * 15} 120 118)`} />
              ))}
              <circle cx="120" cy="118" r="96" fill="#17181c" stroke="#2c2c35" strokeWidth="3" />
              <circle cx="120" cy="118" r="96" fill="url(#tyreHeat)" />
              <circle cx="120" cy="118" r="80" fill="none" stroke={c.color} strokeWidth="7" />
              <circle cx="120" cy="118" r="52" fill="#1d2129" stroke="#39404d" strokeWidth="3" />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.5;
                return <line key={i} x1="120" y1="118" x2={120 + Math.cos(a) * 48} y2={118 + Math.sin(a) * 48} stroke="#8a8f9c" strokeWidth="6" />;
              })}
              <circle cx="120" cy="118" r="10" fill="#e10600" />
            </g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                <rect x={12 + i * 36} y="214" width="33" height="12" rx="2" fill="#2b323d" stroke="rgba(0,0,0,0.55)" />
                <ellipse cx={28 + i * 36} cy="214" rx="7" ry="3" fill="#39414f" stroke="rgba(0,0,0,0.4)" />
              </g>
            ))}
            <rect x={120 - patchW / 2} y="222" width={patchW} height="7" fill="#ffd12e" />
          </svg>
          <div className="text-xs text-[var(--dim)]">{my ? "အဝါစင်း = Contact patch (မြေထိတဲ့နေရာ)" : "Yellow bar = contact patch"}</div>
          <div className="tnum text-sm">
            <span className="font-bold" style={{ color: c.color }}>{my ? c.labelMy : c.label}</span>
            {" · "}{tempC}°C · {psi.toFixed(1)} psi
          </div>
        </div>
        <div className="relative overflow-hidden border" style={brickPanelStyle}>
          <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
            aria-label={my ? "အပူချိန်အလိုက် grip graph" : "Grip versus temperature graph"}>
            <rect x="0" y="0" width={CW} height={CH} fill="#171c24" />
            <rect x={winL} y={PT} width={Math.max(winR - winL, 0)} height={CH - PT - PB} fill="rgba(46,168,79,0.16)" />
            {[0.5, 1.0, 1.5].map((g) => (
              <line key={g} x1={PL} x2={CW - PR} y1={yFor(g)} y2={yFor(g)} stroke="#2c2c35" strokeWidth="1" />
            ))}
            <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
            <path d={curvePath} fill="none" stroke={c.color} strokeWidth="3" />
            <line x1={xFor(tempC)} x2={xFor(tempC)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx={xFor(tempC)} cy={yFor(grip)} r="6" fill={c.color} stroke="#fff" strokeWidth="1.5" />
          </svg>
          <LabTag x={3.5} y={7} text="μ" plain />
          {[0.5, 1.0, 1.5].map((g) => (
            <LabTag key={g} x={3.5} y={(yFor(g) / CH) * 100} text={g.toFixed(1)} plain />
          ))}
          <LabTag x={((winL + winR) / 2 / CW) * 100} y={9} text="window" plain />
          {[20, 60, 100, 140, 160].map((t) => (
            <LabTag key={t} x={(xFor(t) / CW) * 100} y={95.5} text={`${t}°C`} plain />
          ))}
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
    const frameGate = makeLabFrameGate(canvas);
    let t = 0;
    let last = performance.now();
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
      const st = stateRef.current;
      const e = ERAS.find((x) => x.id === st.eraId) ?? (ERAS[8] as EraAero);
      const col = (CAR_COLOURS.find((c) => c.id === st.colourId) ?? CAR_COLOURS[0] as (typeof CAR_COLOURS)[number]).hex;
      const dt = Math.min(0.05, (nowMs - last) / 1000);
      last = nowMs;
      if (st.spinning) t += dt;
      const W = canvas.width, H = canvas.height;
      // Brick showroom: wall courses, light tiles, studded baseplate.
      const floorY = brickRoom(ctx, W, H, { wall: "#333b48", floorY: H * 0.88, lights: 4 });
      // Back-wall display tiles in team colours.
      const tileCols = [BR.red, BR.blue, BR.yellow, BR.teal, BR.orange, BR.green];
      for (let i = 0; i < 6; i++) {
        brick(ctx, W * 0.07 + i * W * 0.145, H * 0.14, W * 0.11, 20, tileCols[i] as string, { seams: 2, studs: 3 });
      }
      // Turntable: round studded plate on a brick plinth, rim light tiles.
      const cx = W * 0.5, tableY = H * 0.815;
      brick(ctx, cx - W * 0.3, tableY + 16, W * 0.6, floorY - tableY - 16, BR.plate, { seams: 7 });
      ctx.fillStyle = shade(BR.plate, 16);
      ctx.beginPath();
      ctx.ellipse(cx, tableY, W * 0.37, H * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = BR.seam;
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let ring = 0; ring < 3; ring++) {
        const rr2 = W * (0.13 + ring * 0.1);
        const n = 10 + ring * 8;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + t * 0.55 + ring * 0.3;
          stud(ctx, cx + Math.cos(a) * rr2, tableY + Math.sin(a) * H * 0.075 * (rr2 / (W * 0.37)) - 5, 6.5, BR.plate);
        }
      }
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + t * 0.55;
        ctx.fillStyle = i % 2 ? BR.red : BR.yellow;
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(a) * W * 0.355, tableY + Math.sin(a) * H * 0.07, 6, 3.4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Car rotates: foreshorten + flip each half turn, same brick car and
      // driver as the wind tunnel, at showroom scale.
      const turn = Math.cos(t * 0.55);
      const squash = 0.5 + 0.5 * Math.abs(turn);
      const flip = (turn < 0 ? -1 : 1) as 1 | -1;
      drawBrickCar(ctx, {
        cx, baseY: tableY - H * 0.012, carW: W * 0.63, era: e, body: col,
        pattern: st.patternId, wing: 5, spin: 0.3, flip, squash,
      });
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? `${era.label} ကား showroom turntable ပေါ်မှာ` : `${era.label} car on the showroom turntable`} />
        <LabTag x={50} y={93.5} text={era.label.toUpperCase()} big />
      </div>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="eyebrow">{my ? "အရောင်" : "Colour"}: <span className="font-bold">{my ? colour.labelMy : colour.label}</span></div>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Colour">
            {CAR_COLOURS.map((c) => (
              <button key={c.id} type="button" aria-label={c.label} aria-pressed={colourId === c.id}
                onClick={() => setColourId(c.id)}
                className="h-11 w-11 border-2"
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
          <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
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
    const frameGate = makeLabFrameGate(canvas);
    // Fixed rain cells; size/colour scale with intensity.
    const cells = Array.from({ length: 26 }, (_, i) => ({
      a: (i * 2.399) % (Math.PI * 2),
      r: 0.18 + ((i * 37) % 70) / 100,
      s: 0.5 + ((i * 53) % 50) / 50,
    }));
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
      const p = paramsRef.current;
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H * 0.47, R = Math.min(W, H) * 0.4;
      // Brick console: wall, screen bezel of bricks, studded baseplate.
      brickWall(ctx, 0, 0, W, H * 0.9, "#333b48", 28, 84);
      brick(ctx, cx - R - 26, cy - R - 26, R * 2 + 52, R * 2 + 52, BR.black, { seams: 5, radius: 8 });
      baseplate(ctx, 0, H * 0.9, W, H * 0.1);
      ctx.fillStyle = "#12202e"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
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
      // Radar sweep.
      const sweepA = (nowMs / 1400) % (Math.PI * 2);
      ctx.fillStyle = "rgba(120,255,170,0.10)";
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, sweepA - 0.55, sweepA); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(120,255,170,0.8)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepA) * R, cy + Math.sin(sweepA) * R); ctx.stroke();
      ctx.restore();
      // Bezel studs + corner light tiles.
      for (const [sx, sy] of [[cx - R - 14, cy - R - 14], [cx + R + 14, cy - R - 14], [cx - R - 14, cy + R + 14], [cx + R + 14, cy + R + 14]] as const) {
        stud(ctx, sx, sy - 6, 8, BR.grey);
      }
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
        <div className="relative overflow-hidden border" style={brickCanvasWrap}>
          <canvas ref={canvasRef} width={560} height={520} className="block w-full" role="img"
            aria-label={my ? "မိုး radar" : "Rain radar"} />
          <LabTag x={50} y={59} text={my ? "ပြိုင်ကွင်း" : "CIRCUIT"} />
          <LabTag x={50} y={94.5} text="WEATHER RADAR" big />
        </div>
        <div>
          <div className="relative overflow-hidden border" style={brickPanelStyle}>
            <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img"
              aria-label={my ? "နောက် ၆၀ မိနစ် မိုးခန့်မှန်း" : "Rain forecast next 60 minutes"}>
              <rect x={PL} y={yFor(7.5)} width={CW - PL - PR} height={Math.max(yFor(2) - yFor(7.5), 0)} fill="rgba(255,190,40,0.10)" />
              <rect x={PL} y={PT} width={CW - PL - PR} height={Math.max(yFor(7.5) - PT, 0)} fill="rgba(225,60,40,0.10)" />
              <line x1={PL} x2={CW - PR} y1={CH - PB} y2={CH - PB} stroke="#525b6b" strokeWidth="1.5" />
              <path d={line} fill="none" stroke="#5aa0dc" strokeWidth="3" />
              <line x1={xFor(minutesAhead)} x2={xFor(minutesAhead)} y1={PT} y2={CH - PB} stroke="#f2f0ea" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
              <circle cx={xFor(minutesAhead)} cy={yFor(rainAtTime)} r="6" fill="#5aa0dc" stroke="#fff" strokeWidth="1.5" />
            </svg>
            <LabTag x={3} y={9} text="mm/h" plain />
            <LabTag x={93} y={(yFor(7.5) / CH) * 100} text="Wet ≥7.5" dy={-12} plain />
            <LabTag x={93} y={(yFor(2) / CH) * 100} text="Inter ≥2" dy={-12} plain />
            {[0, 15, 30, 45, 60].map((m) => (
              <LabTag key={m} x={(xFor(m) / CW) * 100} y={95} text={`+${m}m`} plain />
            ))}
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
    const frameGate = makeLabFrameGate(canvas);
    const draw = (nowMs: number) => {
      if (!frameGate(nowMs)) { raf = requestAnimationFrame(draw); return; }
      const t = nowMs / 1000;
      const W = canvas.width, H = canvas.height;
      const floorY = brickRoom(ctx, W, H, { wall: "#323a47", floorY: H * 0.88, lights: 4 });
      // Colour light tiles along the ceiling beam + printed poster tile.
      const stripCols = [BR.red, BR.orange, BR.yellow, BR.green, BR.teal, BR.blue];
      for (let i = 0; i < 12; i++) {
        const on = Math.floor(t * 3 + i) % 12 < 8;
        brick(ctx, W * 0.05 + i * W * 0.076, H * 0.055, W * 0.062, 12,
          on ? (stripCols[i % 6] as string) : BR.wallDark, { radius: 3, shadow: false });
      }
      brick(ctx, W * 0.045, H * 0.15, W * 0.115, H * 0.3, BR.white, { seams: 1, studs: 2 });
      // Mini brick car printed on the poster.
      drawBrickCar(ctx, { cx: W * 0.102, baseY: H * 0.415, carW: W * 0.1, era: ERAS[8] as EraAero, body: BR.red, pattern: "stripe", shadow: false });
      // Triple screens in brick bezels, moving track view inside.
      const screen = (x: number, y: number, w: number, h: number, skew: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.transform(1, skew, 0, 1, 0, 0);
        brick(ctx, -10, -10, w + 20, h + 20, BR.black, { seams: 3, radius: 6 });
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
        sky.addColorStop(0, "#7db6e8"); sky.addColorStop(1, "#cfe6f7");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.55);
        ctx.fillStyle = "#3f7a3a"; ctx.fillRect(0, h * 0.55, w, h * 0.45);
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
        // Kerb tiles.
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i % 2 ? BR.white : BR.red;
          ctx.fillRect(w * 0.05 + i * w * 0.04, h * 0.9, w * 0.038, h * 0.06);
          ctx.fillRect(w * 0.83 + i * w * 0.04, h * 0.9, w * 0.038, h * 0.06);
        }
        ctx.restore();
      };
      const sw = W * 0.27, sh = H * 0.4, sy = H * 0.13;
      screen(W * 0.2, sy + H * 0.03, sw * 0.82, sh * 0.9, 0.06);
      screen(W * 0.72, sy + H * 0.03, sw * 0.82, sh * 0.9, -0.06);
      screen(W * 0.365, sy, sw, sh, 0);
      // Rig: brick base frame on the baseplate, bucket seat of bricks,
      // the same block-built driver, turning wheel with dash tiles.
      const cx = W * 0.5;
      brick(ctx, cx - W * 0.19, floorY - 22, W * 0.38, 22, BR.plate, { seams: 6, studs: 7 });
      brick(ctx, cx - W * 0.15, H * 0.72, 18, floorY - H * 0.72 - 22, BR.grey, { radius: 3 });
      brick(ctx, cx + W * 0.12, H * 0.66, 18, floorY - H * 0.66 - 22, BR.grey, { radius: 3 });
      // Bucket seat: stacked black bricks with red stripe tile.
      brick(ctx, cx - W * 0.095, H * 0.52, W * 0.055, H * 0.3, BR.black, { seams: 1, radius: 5 });
      brick(ctx, cx - W * 0.095, H * 0.74, W * 0.15, H * 0.07, BR.black, { seams: 2, radius: 5 });
      ctx.fillStyle = BR.red;
      ctx.fillRect(cx - W * 0.082, H * 0.55, 7, H * 0.2);
      brickDriver(ctx, cx - W * 0.02, H * 0.8, H * 0.27, BR.blue, BR.yellow);
      const wheelX = cx + W * 0.078, wheelY = H * 0.665;
      const steer = Math.sin(t * 1.7) * 0.55;
      ctx.strokeStyle = BR.grey;
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx + W * 0.13, H * 0.68); ctx.lineTo(wheelX, wheelY); ctx.stroke();
      ctx.save(); ctx.translate(wheelX, wheelY); ctx.rotate(steer);
      ctx.strokeStyle = BR.black; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.arc(0, 0, H * 0.078, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-H * 0.078, 0); ctx.lineTo(H * 0.078, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, H * 0.078); ctx.stroke();
      brick(ctx, -20, -16, 40, 32, BR.plate, { radius: 4, shadow: false });
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i < 3 ? "#2ea84f" : i === 3 ? BR.yellow : BR.red;
        ctx.beginPath(); ctx.arc(-14 + i * 7, -8, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      // Pedal box brick + labels.
      brick(ctx, cx + W * 0.115, floorY - H * 0.09, W * 0.055, H * 0.09 - 22, BR.wallDark, { seams: 1, studs: 2 });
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
      <div className="relative mt-3 overflow-hidden border" style={brickCanvasWrap}>
        <canvas ref={canvasRef} width={1100} height={520} className="block w-full" role="img"
          aria-label={my ? "Simulator rig အခန်း" : "Simulator rig room"} />
        <LabTag x={10.2} y={22} text="SIM" tone="red" big />
        <LabTag x={40.5} y={66} text="SEAT" dx={-52} dy={0} />
        <LabTag x={22} y={93.5} text="TRIPLE SCREEN + RIG" />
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
                    background: phase === "lights" && i < lit ? "#e10600" : "#23232b",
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
      <div aria-hidden="true" className="mt-2 h-[3px] max-w-md"
        style={{ background: "linear-gradient(90deg, #c81e0a, #f0b400 55%, #59636f)" }} />
      <p className="mt-1 max-w-3xl text-[var(--dim)]">
        {my
          ? "ပြိုင်ပွဲကွင်း မဟုတ်ပါ — အဆောက်အအုံထဲက စမ်းသပ်ခန်း ၈ ခန်း (lab က အစစ်ပုံစံ၊ ကားနဲ့ driver ကတော့ brick ပုံစံ)။ အခန်းရွေးပြီး စမ်းကြည့်ပါ။ ဂဏန်းအားလုံး simplified estimate သာ ဖြစ်ပြီး အဖွဲ့အစစ်ရဲ့ data မဟုတ်ပါ။"
          : "Not the circuit — eight indoor test rooms: a realistic lab, with a brick-built car and driver. Pick a room and experiment. All numbers are simplified estimates, not real team data."}
      </p>
      <div className="chip-row-phone mt-3 flex flex-wrap gap-2" role="tablist" aria-label={my ? "စမ်းသပ်ခန်းများ" : "Lab rooms"}>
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
