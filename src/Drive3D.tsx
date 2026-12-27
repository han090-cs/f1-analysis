// 3D drive view (Three.js): chase-camera rendering of the same arcade
// physics state the 2D Drive mode simulates. The circuit ribbon is built
// from the real bacinger/f1-circuits outline (MIT). The car is a detailed
// procedural F1 build (2026-12-25 rebuild; the previous Mint CC0 GLB
// read as a toy from the chase camera). Trackside models are Kenney
// CC0 1.0 assets (Racing Kit / Nature Kit, kenney.nl) bundled as GLB in
// src/models/ and lazy-loaded with this chunk; procedural scenery is
// the instant fallback. Liveries are generic recolours — no team
// logos. Arcade visuals with day/sunset/night + rain.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import coneUrl from "./models/cone.glb";
import tyreUrl from "./models/tyre.glb";
import barrierRedUrl from "./models/barrier-red.glb";
import barrierWhiteUrl from "./models/barrier-white.glb";
import fenceUrl from "./models/fence.glb";
import lightPostUrl from "./models/light-post.glb";

// Bun emits each GLB next to this chunk in assets/; resolve against the
// chunk URL so the GitHub Pages /f1-analysis/ subpath works.
const modelUrl = (u: string) => new URL(u, import.meta.url).href;

export type TimeOfDay = "day" | "sunset" | "night";
export type Quality = "auto" | "high" | "medium" | "low";

export interface Drive3DGeom {
  pts: [number, number][];
  total: number;
  name: string;
  /** bacinger outline id (e.g. "mc-1929") when the caller has it;
   *  scenery theming falls back to name keywords without it. */
  outlineId?: string;
  drsZone?: boolean[];
  /** estimated elevation per sample (metres) + grade (rise/run) */
  elevation?: number[];
  grade?: number[];
  /** racing-line assist: lateral offset + zone (0 green 1 yellow 2 red) */
  lineOffset?: number[];
  lineZone?: number[];
  corners?: { index: number; arc: number; apexKmh: number; sign: number }[];
}
export interface Drive3DCar {
  x: number;
  y: number;
  heading: number;
  vx: number;
  vy: number;
  steer?: number;
  steerAngle?: number; // actual road-wheel angle from physics
  offTrack?: boolean;
  drsOpen?: boolean;
  compound?: string;
  arc?: number;
  elevation?: number;
  grade?: number;
  tyreTemp?: number;
  /** front-wing damage 0..100 (drooping wing, smoke, sparks) */
  damage?: number;
}
export interface Drive3DAi {
  arc: number;
  lane: number;
  code: string;
  color: string;
  compound?: string;
  pitTimer?: number;
  /** DRS flap open (DRS train / slipstream battles) */
  drsOpen?: boolean;
  /** physical safety car: distinct livery + flashing roof lights */
  safetyCar?: boolean;
}
/** Generic geometric livery patterns (stripe/wing colours, no team
 *  liveries). "classic" = the era's built-in centre stripe + sweep. */
export type LiveryPattern =
  | "classic" | "twin" | "diagonal" | "retro" | "split" | "chevron";
export const LIVERY_PATTERN_IDS: LiveryPattern[] = [
  "classic", "twin", "diagonal", "retro", "split", "chevron",
];

export interface Drive3DDesign {
  body: string;
  stripe: string;
  wing: string;
  number: string;
  /** livery pattern overlay (default "classic") */
  pattern?: LiveryPattern;
  /** selectable car era (default modern 2026) */
  era?: CarEra;
  /** AI field mixes eras instead of matching the player's era */
  aiMixedEras?: boolean;
  /** driver character colours (generic, no real-driver likeness) */
  driver?: DriverDesign;
}

export type DriverPattern = "stripe" | "split" | "band" | "plain";
export interface DriverDesign {
  helmet: string;
  helmetStripe: string;
  suit: string;
  gloves: string;
  pattern: DriverPattern;
}
export const DEFAULT_DRIVER: DriverDesign = {
  helmet: "#ffd12e", helmetStripe: "#16161d", suit: "#e10600",
  gloves: "#f2f0ea", pattern: "stripe",
};

interface Props {
  geom: Drive3DGeom;
  carRef: { current: Drive3DCar | null };
  aiRef: { current: Drive3DAi[] };
  ghostRef: { current: { samples: { t: number; x: number; y: number; h: number }[]; best: number } | null };
  lapClockRef: { current: number | null };
  design: Drive3DDesign;
  rain: boolean;
  showAi: boolean;
  showGhost: boolean;
  timeOfDay?: TimeOfDay;
  quality?: Quality;
  /** resolved frame-rate cap (30/60, never uncapped) */
  fpsCap?: 30 | 60;
  /** resolved battery saver: 1.0x ratio, shadows off/low, fewer particles */
  batterySaver?: boolean;
  /** pause menu open: stop rendering (photo mode still renders) */
  paused?: boolean;
  brakingRef?: { current: boolean };
  throttleRef?: { current: boolean };
  cameraMode?: "chase" | "cockpit" | "nose" | "tv" | "pod";
  remoteRef?: { current: { name: string; color: string; circuitId: string; x: number; y: number; h: number; ts: number } | null };
  pitTimerRef?: { current: number };
  safetyCarRef?: { current: Drive3DAi | null };
  showMirror?: boolean;
  racingLine?: boolean;
  racingLineLevel?: "full" | "braking" | "minimal";
  fovEffect?: boolean;
  cameraHeight?: number;
  cameraDistance?: number;
  /** camera shake multiplier 0..1.5 (0 = off) */
  cameraShake?: number;
  /** live dash data for the cockpit steering-wheel display */
  dashRef?: { current: { gear: string; speedKmh: number; rpm: number; redline: number; drs: boolean } };
  photoMode?: boolean;
  photoRef?: {
    current: {
      capture: (() => string | null) | null;
      orbit: { az: number; el: number; dist: number };
    };
  };
}

const COMPOUND_RING: Record<string, string> = { soft: "#e10600", medium: "#ffd12e", hard: "#f2f0ea", wet: "#3671c6", inter: "#43b02a", intermediate: "#43b02a" };

interface CarRig {
  group: THREE.Group;
  proc: THREE.Group;
  glbWheels: { wrap: THREE.Group; node: THREE.Object3D; front: boolean }[];
  glbSpin: number;
  colors: { body: string; stripe: string; wing: string; ghost: boolean };
  frontWheels: THREE.Group[];
  extraFront: THREE.Group[];
  extraSpin: THREE.Group[];
  allWheels: THREE.Mesh[];
  steering: THREE.Group;
  /** dynamic forearms (elbow -> glove), follow the wheel */
  forearms: { mesh: THREE.Mesh; elbow: THREE.Vector3; side: number }[];
  wheelR: number;
  wheelCentre: THREE.Vector3;
  /** helmet + torso (hidden in cockpit cam; DOM visor replaces them) */
  driverBody: THREE.Group;
  shiftLights: THREE.MeshStandardMaterial[];
  dash: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; key: string } | null;
  /** front wing group + loose endplate (damage visuals) */
  frontWing: THREE.Group;
  fwFlap: THREE.Mesh | null;
  drsFlap: THREE.Mesh;
  brakeGlow: THREE.MeshStandardMaterial[];
  rainLight: THREE.MeshStandardMaterial;
  compoundRings: THREE.MeshStandardMaterial[];
  scLightMats?: THREE.MeshStandardMaterial[];
}

// ---- Procedural F1 car (2026-12-25 full rebuild) ----
// The Mint GLB body read as a short, thick toy from the chase camera
// (Ko Han's screenshots, twice), so the car is now built from shaped
// lofted bodywork at real F1 proportions: 5.63 m long, 2.00 m wide,
// 3.60 m wheelbase, wide slicks. Player livery + AI colours are
// generic recolours — no team logos.
const pendingRigs = new Set<CarRig>();

type Section = { x: number; w: number; y0: number; y1: number };
function loft(sections: Section[], mat: THREE.Material, parent: THREE.Object3D, ghost: boolean) {
  const SEG = 14;
  const pos: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  sections.forEach((s) => {
    const cy = (s.y0 + s.y1) / 2;
    const hh = Math.max(0.01, (s.y1 - s.y0) / 2);
    for (let i = 0; i < SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      // Superellipse-ish ring: flatter top/bottom, fuller sides.
      const c = Math.cos(a), sn = Math.sin(a);
      const zz = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * s.w;
      const yy = cy + Math.sign(sn) * Math.pow(Math.abs(sn), 0.8) * hh;
      pos.push(s.x, yy, zz);
      uvs.push(s.x * 0.45, (i / SEG) * 2);
    }
  });
  for (let s = 0; s < sections.length - 1; s++) {
    for (let i = 0; i < SEG; i++) {
      const j = (i + 1) % SEG;
      const a = s * SEG + i, b = s * SEG + j, c2 = (s + 1) * SEG + i, d = (s + 1) * SEG + j;
      idx.push(a, c2, b, b, c2, d);
    }
  }
  // End caps (fans to section centres).
  const cap = (s: Section, flip: boolean) => {
    const centre = pos.length / 3;
    pos.push(s.x, (s.y0 + s.y1) / 2, 0);
    uvs.push(s.x * 0.45, 0.5);
    const base = sections.indexOf(s) * SEG;
    for (let i = 0; i < SEG; i++) {
      const j = (i + 1) % SEG;
      if (flip) idx.push(centre, base + j, base + i);
      else idx.push(centre, base + i, base + j);
    }
  };
  cap(sections[0] as Section, true);
  cap(sections[sections.length - 1] as Section, false);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = !ghost;
  parent.add(mesh);
  return mesh;
}

// ---- Era car builder (2026-12-25) ----
// Selectable eras from 1950s front-engine to 2026 modern, all
// procedural with generic recolours (no team logos/liveries).
// Player livery colours + number apply to every era; AI cars use
// their colour + code, in the player's era or a mixed-era field.
// Shared unit geometries / cached materials / cached canvas textures
// keep the 21-car field cheap on phones.
export type CarEra =
  | "1950s" | "1960s" | "1970s" | "1980s" | "1990s"
  | "2000s" | "2014" | "2022" | "2026";
export const CAR_ERA_IDS: CarEra[] = [
  "1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2014", "2022", "2026",
];

interface EraCfg {
  frontX: number; rearX: number; halfW: number;
  tyreRF: number; tyreRR: number; tyreWF: number; tyreWR: number;
  noseTip: number; tailX: number; helmetX: number; helmetY: number;
  bodyHalf: number;
  style: "classic50" | "cigar60" | "wedge70" | "turbo80" | "raised90"
    | "groove00" | "hybrid14" | "ground22" | "active26";
  halo: boolean;
  airbox: "none" | "tall" | "small" | "modern";
  sidepod: "none" | "rad" | "wide" | "narrow" | "undercut" | "sculpted";
  fw: "none" | "small" | "simple" | "standard" | "complex" | "modern" | "active";
  fwW: number;
  rw: "none" | "lip" | "high" | "big" | "standard" | "narrow" | "tall" | "curved" | "active";
  rwW: number; rwY: number;
  floor: "none" | "flat" | "diffuser" | "ground";
  tyre: "tread" | "slick" | "grooved";
  rim: "spoke" | "steel" | "open" | "cover";
  fin: boolean; barge: boolean; beam: boolean; drs: boolean;
  exhaust: "side" | "trumpet" | "rear" | "turbo" | "modern";
  mirrors: "round" | "small" | "modern";
  openFace: boolean; windscreen: boolean; rollbar: boolean;
  gills: boolean; chimneys: boolean;
}
const ERA_BASE: EraCfg = {
  frontX: 1.78, rearX: -1.72, halfW: 0.95,
  tyreRF: 0.35, tyreRR: 0.36, tyreWF: 0.42, tyreWR: 0.5,
  noseTip: 2.78, tailX: -2.82, helmetX: 0.02, helmetY: 0.94, bodyHalf: 0.37,
  style: "active26", halo: true, airbox: "modern", sidepod: "sculpted",
  fw: "active", fwW: 1.9, rw: "active", rwW: 1.02, rwY: 0.98,
  floor: "ground", tyre: "slick", rim: "cover",
  fin: true, barge: false, beam: true, drs: true,
  exhaust: "modern", mirrors: "modern",
  openFace: false, windscreen: false, rollbar: false,
  gills: true, chimneys: false,
};
const ERAS: Record<CarEra, EraCfg> = {
  "2026": { ...ERA_BASE },
  "2022": {
    ...ERA_BASE, style: "ground22", frontX: 1.8, rearX: -1.8, halfW: 1.0,
    tyreRF: 0.36, tyreRR: 0.37, tyreWF: 0.46, tyreWR: 0.55,
    noseTip: 2.82, tailX: -2.9, fw: "modern", fwW: 2.0, rw: "curved", rwW: 1.08,
  },
  "2014": {
    ...ERA_BASE, style: "hybrid14", halo: false, frontX: 1.75, rearX: -1.55, halfW: 0.9,
    tyreRF: 0.33, tyreRR: 0.33, tyreWF: 0.34, tyreWR: 0.4,
    noseTip: 2.72, tailX: -2.78, helmetX: 0.1, helmetY: 0.9, bodyHalf: 0.34,
    sidepod: "undercut", fw: "complex", fwW: 1.65, rw: "tall", rwW: 0.78, rwY: 1.02,
    floor: "diffuser", rim: "open", fin: false, barge: true, beam: false,
    gills: true,
  },
  "2000s": {
    ...ERA_BASE, style: "groove00", halo: false, frontX: 1.7, rearX: -1.3, halfW: 0.9,
    tyreRF: 0.33, tyreRR: 0.35, tyreWF: 0.32, tyreWR: 0.38,
    noseTip: 2.66, tailX: -2.62, helmetX: 0.15, helmetY: 0.88, bodyHalf: 0.32,
    sidepod: "narrow", fw: "standard", fwW: 1.4, rw: "narrow", rwW: 0.8, rwY: 1.0,
    floor: "diffuser", tyre: "grooved", rim: "open", fin: true, barge: true,
    beam: false, drs: false, exhaust: "rear", mirrors: "small",
    gills: false, chimneys: true,
  },
  "1990s": {
    ...ERA_BASE, style: "raised90", halo: false, frontX: 1.65, rearX: -1.25, halfW: 0.9,
    tyreRF: 0.33, tyreRR: 0.35, tyreWF: 0.32, tyreWR: 0.4,
    noseTip: 2.58, tailX: -2.55, helmetX: 0.15, helmetY: 0.9, bodyHalf: 0.33,
    sidepod: "narrow", fw: "standard", fwW: 1.4, rw: "standard", rwW: 0.92, rwY: 0.96,
    floor: "diffuser", rim: "open", fin: false, barge: true, beam: false,
    drs: false, exhaust: "rear", mirrors: "small", gills: false,
  },
  "1980s": {
    ...ERA_BASE, style: "turbo80", halo: false, frontX: 1.6, rearX: -1.2, halfW: 0.98,
    tyreRF: 0.33, tyreRR: 0.37, tyreWF: 0.34, tyreWR: 0.52,
    noseTip: 2.5, tailX: -2.42, helmetX: 0.1, helmetY: 0.92, bodyHalf: 0.34,
    airbox: "small", sidepod: "wide", fw: "simple", fwW: 1.7, rw: "big", rwW: 1.1, rwY: 1.0,
    floor: "flat", rim: "open", fin: false, beam: false, drs: false,
    exhaust: "turbo", mirrors: "small", gills: false,
  },
  "1970s": {
    ...ERA_BASE, style: "wedge70", halo: false, frontX: 1.55, rearX: -1.15, halfW: 0.92,
    tyreRF: 0.33, tyreRR: 0.37, tyreWF: 0.32, tyreWR: 0.48,
    noseTip: 2.42, tailX: -2.1, helmetX: 0.05, helmetY: 0.95, bodyHalf: 0.32,
    airbox: "tall", sidepod: "rad", fw: "small", fwW: 1.55, rw: "high", rwW: 1.05, rwY: 1.18,
    floor: "none", rim: "open", fin: false, beam: false, drs: false,
    exhaust: "rear", mirrors: "small", gills: false,
  },
  "1960s": {
    ...ERA_BASE, style: "cigar60", halo: false, frontX: 1.45, rearX: -1.0, halfW: 0.75,
    tyreRF: 0.33, tyreRR: 0.35, tyreWF: 0.24, tyreWR: 0.3,
    noseTip: 2.18, tailX: -1.88, helmetX: -0.15, helmetY: 0.92, bodyHalf: 0.27,
    airbox: "none", sidepod: "none", fw: "none", fwW: 0, rw: "lip", rwW: 0.7, rwY: 0.78,
    floor: "none", tyre: "tread", rim: "steel", fin: false, beam: false, drs: false,
    exhaust: "trumpet", mirrors: "round", openFace: true, windscreen: true,
    rollbar: true, gills: false,
  },
  "1950s": {
    ...ERA_BASE, style: "classic50", halo: false, frontX: 1.5, rearX: -1.0, halfW: 0.72,
    tyreRF: 0.34, tyreRR: 0.36, tyreWF: 0.19, tyreWR: 0.22,
    noseTip: 2.28, tailX: -1.98, helmetX: -0.55, helmetY: 1.02, bodyHalf: 0.3,
    airbox: "none", sidepod: "none", fw: "none", fwW: 0, rw: "none", rwW: 0, rwY: 0,
    floor: "none", tyre: "tread", rim: "spoke", fin: false, beam: false, drs: false,
    exhaust: "side", mirrors: "round", openFace: true, windscreen: true,
    rollbar: false, gills: false,
  },
};

// Shared geometry / material / texture caches (dispose on unmount is
// safe: three re-uploads on next use).
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitCyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const unitSphere = new THREE.SphereGeometry(1, 20, 14);
const unitPlane = new THREE.PlaneGeometry(1, 1);
const geoCache = new Map<string, THREE.BufferGeometry>();
const matCache = new Map<string, THREE.Material>();
const texCache = new Map<string, THREE.CanvasTexture>();
function cachedGeo(key: string, make: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g;
}
function carCanvas(key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  let tex = texCache.get(key);
  if (!tex) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d") as CanvasRenderingContext2D);
    tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    texCache.set(key, tex);
  }
  return tex;
}
/** Tyre sidewall lettering + tread pattern, wrapped by the lathe UVs
 *  (u = around, v = across the profile: sidewalls near v .14/.86,
 *  tread band near v .43-.57; canvas top is v=1). */
function tyreTexture(kind: EraCfg["tyre"]): THREE.CanvasTexture {
  return carCanvas(`tyre-${kind}`, 1024, 256, (ctx) => {
    ctx.scale(2, 2);
    ctx.fillStyle = "#1d1d22";
    ctx.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 2600; i++) {
      const v = 22 + ((i * 37) % 26);
      ctx.fillStyle = `rgb(${v},${v},${v + 4})`;
      ctx.fillRect((i * 53) % 512, (i * 29) % 128, 2, 2);
    }
    const yOf = (v: number) => (1 - v) * 128;
    // Sidewall lettering both faces (one reads mirrored, as on a real
    // lathe wrap — lettering is generic, no brand).
    ctx.fillStyle = "rgba(232,228,218,0.85)";
    ctx.font = "bold 17px sans-serif";
    ctx.textAlign = "center";
    for (const v of [0.07, 0.93]) {
      for (let i = 0; i < 4; i++) {
        ctx.fillText(kind === "tread" ? "• RACING •" : "• SLICK • F1 •", 64 + i * 128, yOf(v) + 6);
      }
    }
    ctx.strokeStyle = "rgba(232,228,218,0.35)";
    ctx.lineWidth = 2;
    for (const v of [0.13, 0.87]) {
      ctx.beginPath(); ctx.moveTo(0, yOf(v)); ctx.lineTo(512, yOf(v)); ctx.stroke();
    }
    if (kind === "grooved") {
      ctx.fillStyle = "#0c0c0f";
      for (const v of [0.455, 0.485, 0.515, 0.545]) ctx.fillRect(0, yOf(v) - 2, 512, 4);
    } else if (kind === "tread") {
      ctx.strokeStyle = "#0c0c0f";
      ctx.lineWidth = 5;
      for (let i = 0; i < 24; i++) {
        const x = i * (512 / 24);
        ctx.beginPath();
        ctx.moveTo(x, yOf(0.58)); ctx.lineTo(x + 11, yOf(0.5)); ctx.lineTo(x, yOf(0.42));
        ctx.stroke();
      }
    } else {
      // Slick wear band + pickup speckle.
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fillRect(0, yOf(0.57), 512, yOf(0.43) - yOf(0.57));
    }
  });
}
/** Number roundel: accent disc, body-colour ring, bold number/code. */
function roundelTexture(label: string, bg: string, fg: string): THREE.CanvasTexture {
  return carCanvas(`roundel-${label}-${bg}-${fg}`, 512, 512, (ctx) => {
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, 256, 256);
    ctx.beginPath(); ctx.arc(128, 128, 122, 0, 7);
    ctx.fillStyle = bg; ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = fg; ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `900 ${label.length > 2 ? 92 : 138}px sans-serif`;
    ctx.fillText(label, 128, 134);
  });
}

/** Generic brick-built surface: near-white base (tinted by material
 *  colour) with offset brick seams + a soft top highlight per brick.
 *  Matte plastic read comes from roughness + these seams + real
 *  stud geometry on horizontal surfaces. No logos/branding. */
function brickTexture(): THREE.CanvasTexture {
  const tex = carCanvas("brick-seams", 512, 512, (ctx) => {
    ctx.scale(2, 2);
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0, 0, 256, 256);
    const bh = 64, bw = 128;
    for (let r = 0; r < 4; r++) {
      const off = r % 2 ? -bw / 2 : 0;
      for (let c = -1; c < 3; c++) {
        const x = off + c * bw, y = r * bh;
        const grad = ctx.createLinearGradient(0, y, 0, y + bh);
        grad.addColorStop(0, "rgba(255,255,255,0.20)");
        grad.addColorStop(0.18, "rgba(255,255,255,0)");
        grad.addColorStop(0.86, "rgba(0,0,0,0)");
        grad.addColorStop(1, "rgba(0,0,0,0.13)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeStyle = "rgba(0,0,0,0.20)";
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1.5, y + 1.5, bw - 3, bh - 3);
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x + 3, y + 4); ctx.lineTo(x + bw - 3, y + 4); ctx.stroke();
      }
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const AI_DRIVER_PATTERNS: DriverPattern[] = ["stripe", "split", "band", "plain"];
/** Deterministic generic driver colours per AI code (no likeness). */
function aiDriverOf(code: string, color: string): DriverDesign {
  const h = [...code].reduce((acc, ch) => acc + ch.charCodeAt(0) * 7, 0);
  const palette = ["#ffd12e", "#f2f0ea", "#3671c6", "#e10600", "#2fbf71", "#f47600", "#16161d", "#9b5de5"];
  return {
    helmet: palette[h % palette.length] as string,
    helmetStripe: palette[(h + 3) % palette.length] as string,
    suit: color,
    gloves: palette[(h + 5) % palette.length] as string,
    pattern: AI_DRIVER_PATTERNS[h % AI_DRIVER_PATTERNS.length] as DriverPattern,
  };
}

/** Battery-saver paint: standard material instead of clearcoat
 *  physical. Set by Drive3D before building cars; cache keys carry
 *  the flag so toggling saver never serves the wrong shader. The
 *  brick seams/bump and env reflection stay, so the brick look is
 *  unchanged — only the clearcoat lobe goes. */
let paintCheap = false;
function buildCar(
  body: string, stripe: string, wing: string,
  ghost = false, number = "", era: CarEra = "2026",
  pattern: LiveryPattern = "classic",
  driver: DriverDesign = DEFAULT_DRIVER,
): CarRig {
  const E = ERAS[era] ?? ERA_BASE;
  const g = new THREE.Group();
  const proc = new THREE.Group();
  g.add(proc);
  const paint = (color: string, rough = 0.3) => {
    const key = `p-${color}-${rough}-${ghost}-${paintCheap ? "cheap" : "cc"}`;
    let m = matCache.get(key);
    if (!m) {
      m = paintCheap && !ghost
        ? new THREE.MeshStandardMaterial({
            color: new THREE.Color(color), map: brickTexture(), bumpMap: brickTexture(), bumpScale: 0.35,
            roughness: Math.max(0.34, rough), metalness: 0,
            envMapIntensity: 0.7,
          })
        : new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(color), map: brickTexture(), bumpMap: brickTexture(), bumpScale: 0.6,
            roughness: Math.max(0.38, rough), metalness: 0,
            clearcoat: ghost ? 0 : 0.35, clearcoatRoughness: 0.35,
            envMapIntensity: ghost ? 0.3 : 0.55,
            transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
          });
      matCache.set(key, m);
    }
    return m;
  };
  const flat = (color: string, rough = 0.6) => {
    const key = `f-${color}-${rough}-${ghost}`;
    let m = matCache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color), map: brickTexture(), bumpMap: brickTexture(), bumpScale: 0.6,
        roughness: Math.min(0.92, rough + 0.18), metalness: 0,
        envMapIntensity: ghost ? 0.3 : 0.45,
        transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
      });
      matCache.set(key, m);
    }
    return m;
  };
  const bodyMat = paint(body);
  const stripeMat = paint(stripe, 0.36);
  const wingMat = paint(wing, 0.4);
  // Two-tone livery: darker shade of the body for lower bodywork.
  const bodyDark = paint(`#${new THREE.Color(body).multiplyScalar(0.52).getHexString()}`, 0.42);
  const carbon = flat("#141419", 0.55);
  const carbonGloss = paint("#1b1b22", 0.34);
  const darkMetal = flat("#2c2c34", 0.42);
  const chrome = flat("#c8ccd4", 0.22);
  const glassMat = flat("#0a0d14", 0.14);
  const box = (
    w: number, h: number, d: number, x: number, y: number, z: number,
    m: THREE.Material, parent: THREE.Object3D = proc, shadow = true,
  ) => {
    const mesh = new THREE.Mesh(unitBox, m);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow && !ghost;
    parent.add(mesh);
    return mesh;
  };
  const ball = (r: number, x: number, y: number, z: number, m: THREE.Material, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(unitSphere, m);
    mesh.scale.set(r * sx, r * sy, r * sz);
    mesh.position.set(x, y, z);
    mesh.castShadow = !ghost;
    proc.add(mesh);
    return mesh;
  };
  const tube = (a: [number, number, number], b: [number, number, number], r: number, m: THREE.Material, parent: THREE.Object3D = proc) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const mesh = new THREE.Mesh(unitCyl, m);
    mesh.scale.set(r * 2, len, r * 2);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = !ghost;
    parent.add(mesh);
    return mesh;
  };
  /** Flattened aero-faired suspension arm (chord across the airflow). */
  const arm = (a: [number, number, number], b: [number, number, number], chord = 0.1, thick = 0.028) => {
    const dx = b[0] - a[0], dz = b[2] - a[2];
    const len = Math.hypot(dx, dz);
    const mesh = box(len, thick, chord, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, carbon);
    mesh.rotation.y = -Math.atan2(dz, dx);
    mesh.rotation.z = Math.atan2(b[1] - a[1], len);
    return mesh;
  };
  const extrude = (key: string, pts: [number, number][], depth: number, m: THREE.Material, z: number) => {
    const geo = cachedGeo(key, () => {
      const shape = new THREE.Shape();
      pts.forEach(([px, py], i) => (i === 0 ? shape.moveTo(px, py) : shape.lineTo(px, py)));
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    });
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.z = z;
    mesh.castShadow = !ghost;
    proc.add(mesh);
    return mesh;
  };
  const roundel = (x: number, y: number, z: number, size: number, rotY: number, rotX = 0, rotZ = 0) => {
    if (!number) return;
    const key = `rm-${number}-${stripe}-${body}-${ghost}`;
    let m = matCache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        map: roundelTexture(number, stripe, body), transparent: true,
        roughness: 0.4, opacity: ghost ? 0.35 : 1, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2,
      });
      matCache.set(key, m);
    }
    const mesh = new THREE.Mesh(unitPlane, m);
    mesh.scale.set(size, size, 1);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rotX, rotY, rotZ);
    mesh.renderOrder = 2;
    proc.add(mesh);
  };
  // Local axes: +x forward, +y up, z sideways.

  // ---- Floor / diffuser ----
  if (E.floor !== "none") {
    const fw2 = E.halfW - 0.14;
    const floorMesh = extrude(`floor-${era}`, [
      [E.frontX + 0.35, -0.5], [E.frontX + 0.35, 0.5], [0.9, fw2 - 0.04],
      [E.rearX - 0.1, fw2], [E.tailX + 0.05, fw2 - 0.2], [E.tailX + 0.05, -(fw2 - 0.2)],
      [E.rearX - 0.1, -fw2], [0.9, -(fw2 - 0.04)],
    ], 0.045, carbon, 0);
    floorMesh.rotation.x = Math.PI / 2;
    floorMesh.position.y = 0.115;
    if (E.floor === "diffuser" || E.floor === "ground") {
      // Diffuser: upswept panel, vertical strakes, side walls.
      const top = box(0.58, 0.035, 0.98, E.tailX + 0.3, 0.38, 0, carbon);
      top.rotation.z = 0.34;
      const strakes = E.floor === "ground" ? 5 : 4;
      for (let i = 0; i < strakes; i++) {
        const z = (i / (strakes - 1) - 0.5) * 1.05;
        const fin = box(0.52, 0.2, 0.022, E.tailX + 0.28, 0.24, z * 0.88, carbon, proc, false);
        fin.rotation.z = 0.34;
      }
      for (const side of [-1, 1]) {
        const wall = box(0.54, 0.24, 0.03, E.tailX + 0.28, 0.26, side * 0.5, carbon);
        wall.rotation.z = 0.34;
      }
    }
    if (E.floor === "ground") {
      // Floor-edge wing + vertical fences (ground-effect era).
      for (const side of [-1, 1]) {
        const edge = box(1.9, 0.025, 0.17, -0.55, 0.16, side * (E.halfW - 0.1), carbonGloss);
        edge.rotation.x = side * 0.22;
        for (let i = 0; i < 3; i++) {
          const fence = box(0.5, 0.13, 0.02, 0.15 - i * 0.55, 0.13, side * (E.halfW - 0.16), carbon, proc, false);
          fence.rotation.y = side * 0.1;
        }
        const skirtStripe = box(1.9, 0.05, 0.02, -0.55, 0.21, side * (E.halfW - 0.02), stripeMat, proc, false);
        skirtStripe.rotation.x = side * 0.22;
      }
    }
  }

  // ---- Bodywork by era style ----
  const hx = E.helmetX;
  if (E.style === "classic50") {
    // Front engine: long bonnet, grille, cockpit aft, tapered tail.
    loft([
      { x: 2.24, w: 0.2, y0: 0.3, y1: 0.66 },
      { x: 1.9, w: 0.27, y0: 0.26, y1: 0.74 },
      { x: 1.2, w: 0.3, y0: 0.24, y1: 0.78 },
      { x: 0.4, w: 0.32, y0: 0.24, y1: 0.8 },
      { x: -0.2, w: 0.33, y0: 0.24, y1: 0.82 },
    ], bodyMat, proc, ghost);
    loft([
      { x: -0.2, w: 0.33, y0: 0.24, y1: 0.82 },
      { x: -0.95, w: 0.3, y0: 0.26, y1: 0.8 },
      { x: -1.55, w: 0.22, y0: 0.32, y1: 0.7 },
      { x: -1.95, w: 0.1, y0: 0.4, y1: 0.58 },
    ], bodyMat, proc, ghost);
    // Grille: dark oval + chrome surround + centre bar.
    const grille = ball(0.24, 2.26, 0.48, 0, carbon, 0.28, 0.82, 0.95);
    grille.castShadow = false;
    const surround = new THREE.Mesh(cachedGeo("grille-ring", () => new THREE.TorusGeometry(0.23, 0.022, 8, 28)), chrome);
    surround.position.set(2.28, 0.48, 0);
    surround.rotation.y = Math.PI / 2;
    surround.scale.set(1, 0.84, 1);
    proc.add(surround);
    box(0.03, 0.34, 0.035, 2.3, 0.48, 0, chrome, proc, false);
    // Bonnet stripe + louvred bonnet sides + fuel cap + headrest fairing.
    const bs = box(2.1, 0.02, 0.16, 1.05, 0.785, 0, stripeMat, proc, false);
    bs.rotation.z = -0.05;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        box(0.16, 0.018, 0.02, 1.55 - i * 0.24, 0.62, side * 0.305, bodyDark, proc, false);
      }
      roundel(-1.25, 0.58, side * 0.285, 0.42, side > 0 ? 0 : Math.PI);
    }
    ball(0.05, -1.35, 0.76, 0, chrome, 1, 0.5, 1);
    loft([
      { x: -0.78, w: 0.13, y0: 0.74, y1: 0.98 },
      { x: -1.15, w: 0.1, y0: 0.7, y1: 0.88 },
      { x: -1.5, w: 0.05, y0: 0.64, y1: 0.74 },
    ], stripeMat, proc, ghost);
  } else if (E.style === "cigar60") {
    // Slim cigar tube, exposed engine behind the driver.
    loft([
      { x: 2.16, w: 0.13, y0: 0.34, y1: 0.58 },
      { x: 1.7, w: 0.2, y0: 0.28, y1: 0.66 },
      { x: 0.9, w: 0.26, y0: 0.24, y1: 0.74 },
      { x: 0.1, w: 0.29, y0: 0.24, y1: 0.78 },
      { x: -0.55, w: 0.28, y0: 0.26, y1: 0.76 },
    ], bodyMat, proc, ghost);
    loft([
      { x: -0.55, w: 0.27, y0: 0.28, y1: 0.74 },
      { x: -1.25, w: 0.22, y0: 0.32, y1: 0.68 },
      { x: -1.85, w: 0.1, y0: 0.4, y1: 0.56 },
    ], bodyMat, proc, ghost);
    const ns = box(1.9, 0.02, 0.13, 1.15, 0.71, 0, stripeMat, proc, false);
    ns.rotation.z = -0.09;
    // Nose intake mouth.
    ball(0.13, 2.17, 0.45, 0, carbon, 0.3, 0.62, 1.15);
    // Exposed engine: block, cam covers, intake trumpets.
    box(0.62, 0.3, 0.42, -0.92, 0.66, 0, darkMetal);
    for (const side of [-1, 1]) {
      const cam = box(0.58, 0.1, 0.13, -0.92, 0.82, side * 0.16, chrome);
      cam.rotation.x = side * 0.35;
      for (let i = 0; i < 4; i++) {
        tube([-1.12 + i * 0.14, 0.8, side * 0.07], [-1.16 + i * 0.14, 0.95, side * 0.1], 0.032, chrome);
      }
      roundel(0.55, 0.52, side * 0.285, 0.4, side > 0 ? 0 : Math.PI);
    }
  } else {
    // Wedge / raised-nose / modern families share the monocoque core.
    const modern = E.style === "ground22" || E.style === "active26";
    const raised = E.style === "raised90" || E.style === "groove00";
    const wedge = E.style === "wedge70" || E.style === "turbo80";
    if (wedge) {
      // Wide flat wedge nose to the front wing.
      loft([
        { x: E.noseTip, w: 0.34, y0: 0.16, y1: 0.34 },
        { x: 1.9, w: 0.36, y0: 0.2, y1: 0.46 },
        { x: 1.25, w: 0.34, y0: 0.26, y1: 0.62 },
        { x: 0.8, w: 0.32, y0: 0.3, y1: 0.74 },
      ], bodyMat, proc, ghost);
      const ws = box(1.7, 0.02, 0.3, 1.62, 0.535, 0, stripeMat, proc, false);
      ws.rotation.z = -0.24;
      roundel(2.05, 0.44, 0, 0.34, 0, -Math.PI / 2 - 0.24, -Math.PI / 2);
    } else if (E.style === "hybrid14") {
      // Low thumb nose (2014) over a wide complex front wing.
      loft([
        { x: 2.7, w: 0.07, y0: 0.16, y1: 0.3 },
        { x: 2.3, w: 0.1, y0: 0.22, y1: 0.42 },
        { x: 1.8, w: 0.15, y0: 0.34, y1: 0.6 },
        { x: 1.25, w: 0.2, y0: 0.4, y1: 0.7 },
        { x: 0.8, w: 0.27, y0: 0.4, y1: 0.76 },
      ], bodyMat, proc, ghost);
      const ns = box(1.85, 0.022, 0.12, 1.62, 0.635, 0, stripeMat, proc, false);
      ns.rotation.z = -0.2;
      roundel(1.95, 0.545, 0, 0.26, 0, -Math.PI / 2 - 0.2, -Math.PI / 2);
    } else {
      // Raised (90s/00s) or long low modern nose.
      const tipY = raised ? 0.42 : 0.27;
      loft([
        { x: E.noseTip, w: 0.085, y0: tipY - 0.07, y1: tipY + 0.07 },
        { x: 2.3, w: 0.11, y0: tipY - 0.02, y1: tipY + 0.18 },
        { x: 1.8, w: 0.14, y0: 0.34, y1: 0.58 },
        { x: 1.25, w: 0.19, y0: 0.38, y1: 0.68 },
        { x: 0.78, w: 0.27, y0: 0.4, y1: 0.76 },
      ], bodyMat, proc, ghost);
      const ns = box(1.95, 0.024, 0.13, 1.72, raised ? 0.605 : 0.585, 0, stripeMat, proc, false);
      ns.rotation.z = raised ? -0.16 : -0.2;
      const ns2 = box(1.95, 0.02, 0.035, 1.72, raised ? 0.59 : 0.57, 0.085, bodyDark, proc, false);
      ns2.rotation.z = ns.rotation.z;
      roundel(2.0, raised ? 0.575 : 0.535, 0, 0.27, 0, -Math.PI / 2 + ns.rotation.z, -Math.PI / 2);
      if (modern) {
        // Nose vanes / turning vanes under the chassis + pitot + GPS blade.
        for (const side of [-1, 1]) {
          const vane = box(0.42, 0.16, 0.02, 1.05, 0.3, side * 0.3, carbon, proc, false);
          vane.rotation.y = side * 0.4;
          const vane2 = box(0.3, 0.12, 0.02, 0.72, 0.28, side * 0.38, carbon, proc, false);
          vane2.rotation.y = side * -0.3;
        }
        tube([2.05, 0.56, 0], [2.05, 0.72, 0], 0.012, darkMetal);
        tube([2.05, 0.72, 0], [2.22, 0.72, 0], 0.01, darkMetal);
        const gps = box(0.16, 0.07, 0.02, 1.35, 0.72, 0, carbonGloss, proc, false);
        gps.rotation.z = 0.1;
      }
    }
    // Monocoque / cockpit surround.
    loft([
      { x: 0.95, w: E.bodyHalf - 0.07, y0: 0.3, y1: 0.78 },
      { x: 0.45, w: E.bodyHalf - 0.01, y0: 0.26, y1: 0.82 },
      { x: -0.15, w: E.bodyHalf + 0.01, y0: 0.26, y1: 0.84 },
      { x: -0.75, w: E.bodyHalf - 0.03, y0: 0.3, y1: 0.86 },
    ], bodyMat, proc, ghost);
    // Sidepods by era.
    if (E.sidepod !== "none") {
      const podZ = E.sidepod === "wide" ? 0.56 : E.sidepod === "rad" ? 0.52 : 0.5;
      const podW = E.sidepod === "wide" ? 0.3 : E.sidepod === "rad" ? 0.28 : 0.26;
      for (const side of [-1, 1]) {
        const pod = loft([
          { x: 0.72, w: podW - 0.06, y0: 0.3, y1: 0.66 },
          { x: 0.25, w: podW, y0: 0.24, y1: 0.72 },
          { x: -0.45, w: podW - 0.01, y0: 0.24, y1: 0.74 },
          { x: -1.25, w: podW - 0.08, y0: 0.3, y1: 0.7 },
          { x: -1.95, w: 0.11, y0: 0.38, y1: 0.62 },
        ], bodyMat, proc, ghost);
        pod.position.z = side * podZ;
        // Two-tone lower pod (darker shade) + accent sweep stripe.
        const lower = box(2.3, 0.2, 0.02, -0.5, 0.36, side * (podZ + podW - 0.015), bodyDark, proc, false);
        lower.rotation.z = 0.02;
        const sweep = box(1.85, 0.075, 0.02, -0.38, 0.58, side * (podZ + podW - 0.005), stripeMat, proc, false);
        sweep.rotation.z = -0.035;
        // Inlet: shaped black mouth + lip frame + splitter vane.
        const inletH = E.sidepod === "sculpted" ? 0.36 : 0.3;
        const inlet = box(0.1, inletH, podW * 1.25, 0.74, 0.5, side * podZ, carbon);
        inlet.rotation.z = -0.08;
        box(0.05, 0.035, podW * 1.32, 0.76, 0.5 + inletH / 2, side * podZ, stripeMat, proc, false);
        box(0.16, 0.02, 0.03, 0.72, 0.5, side * podZ, carbonGloss, proc, false);
        if (E.sidepod === "rad") {
          // 1970s radiator face: mesh grille lines.
          for (let i = 0; i < 4; i++) {
            box(0.02, 0.02, podW * 1.2, 0.8, 0.4 + i * 0.07, side * podZ, chrome, proc, false);
          }
        }
        // Cooling louvres on the pod top.
        const louvres = modern || E.style === "hybrid14" ? 5 : 3;
        for (let i = 0; i < louvres; i++) {
          const l = box(0.3, 0.016, podW * 1.05, -0.42 - i * 0.19, 0.735, side * podZ, carbon, proc, false);
          l.rotation.z = 0.18;
        }
        if (E.chimneys) {
          const chim = box(0.3, 0.22, 0.05, -0.85, 0.8, side * (podZ + 0.12), carbonGloss, proc, false);
          chim.rotation.z = 0.25;
          const winglet = box(0.34, 0.025, 0.3, -1.35, 0.72, side * (podZ + 0.1), wingMat, proc, false);
          winglet.rotation.z = 0.2;
        }
        roundel(-0.15, 0.5, side * (podZ + podW + 0.02), 0.34, side > 0 ? 0 : Math.PI);
        if (E.barge) {
          const barge = box(0.55, 0.3, 0.025, 0.95, 0.42, side * 0.7, carbon);
          barge.rotation.y = side * 0.35;
          const barge2 = box(0.4, 0.22, 0.02, 0.78, 0.38, side * 0.6, carbonGloss, proc, false);
          barge2.rotation.y = side * 0.5;
        }
        if (modern) {
          // Mirror winglet / sidepod deflector.
          const defl = box(0.4, 0.02, 0.22, 0.55, 0.74, side * (podZ + 0.18), carbonGloss, proc, false);
          defl.rotation.set(side * 0.15, side * -0.25, 0.12);
        }
      }
    }
    // Engine cover + shark fin + airbox.
    loft([
      { x: -0.55, w: 0.3, y0: 0.34, y1: 0.98 },
      { x: -1.2, w: 0.24, y0: 0.36, y1: 0.94 },
      { x: -1.9, w: 0.16, y0: 0.4, y1: 0.84 },
      { x: E.tailX + 0.32, w: 0.1, y0: 0.44, y1: 0.7 },
    ], bodyMat, proc, ghost);
    if (E.fin) {
      extrude(`fin-${era}`, [
        [-0.72, 0.92], [-1.5, 1.02], [E.tailX + 0.4, 0.98],
        [E.tailX + 0.4, 0.68], [-1.4, 0.8], [-0.72, 0.8],
      ], 0.035, stripeMat, -0.0175);
    }
    if (E.gills) {
      // Engine-cover cooling gills, both flanks.
      for (const side of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const gill = box(0.26, 0.018, 0.02, -1.05 - i * 0.24, 0.8 - i * 0.03, side * (0.27 - i * 0.028), carbon, proc, false);
          gill.rotation.z = 0.3;
        }
      }
    }
    if (E.airbox === "tall") {
      // 1970s tall airbox tower.
      loft([
        { x: -0.3, w: 0.14, y0: 0.84, y1: 1.32 },
        { x: -0.58, w: 0.16, y0: 0.82, y1: 1.34 },
        { x: -0.85, w: 0.12, y0: 0.82, y1: 1.18 },
      ], stripeMat, proc, ghost);
      ball(0.15, -0.28, 1.16, 0, carbon, 0.35, 1.05, 0.95);
    } else if (E.airbox === "small") {
      loft([
        { x: -0.4, w: 0.13, y0: 0.84, y1: 1.02 },
        { x: -0.7, w: 0.14, y0: 0.82, y1: 1.0 },
        { x: -0.95, w: 0.11, y0: 0.82, y1: 0.94 },
      ], carbonGloss, proc, ghost);
      ball(0.11, -0.38, 0.94, 0, carbon, 0.35, 0.8, 1.1);
    } else if (E.airbox === "modern") {
      loft([
        { x: -0.32, w: 0.17, y0: 0.86, y1: 1.14 },
        { x: -0.62, w: 0.19, y0: 0.84, y1: 1.16 },
        { x: -0.95, w: 0.15, y0: 0.84, y1: 1.06 },
      ], carbonGloss, proc, ghost);
      // Oval intake mouth + lip + T-cam + camera pods + antennas.
      ball(0.16, -0.3, 1.0, 0, carbon, 0.32, 0.78, 1.05);
      const lip = new THREE.Mesh(cachedGeo("airbox-lip", () => new THREE.TorusGeometry(0.155, 0.018, 8, 26)), stripeMat);
      lip.position.set(-0.31, 1.0, 0);
      lip.rotation.y = Math.PI / 2;
      lip.scale.set(1, 0.8, 1);
      proc.add(lip);
      box(0.2, 0.05, 0.3, -0.55, 1.19, 0, stripeMat, proc, false); // T-cam
      for (const side of [-1, 1]) {
        box(0.16, 0.07, 0.07, -0.48, 1.08, side * 0.24, stripeMat, proc, false);
        tube([-0.7, 1.1, side * 0.1], [-0.78, 1.3, side * 0.12], 0.008, carbon);
      }
    }
  }

  // ---- Cockpit, driver, steering ----
  const cockpitHole = box(0.82, 0.06, 0.44, hx + 0.08, E.openFace ? Math.min(0.8, E.helmetY - 0.14) : E.helmetY - 0.14, 0, carbon);
  cockpitHole.rotation.z = 0.03;
  box(0.34, 0.24, 0.44, hx - 0.4, E.helmetY - 0.12, 0, carbonGloss); // headrest
  // Padded cockpit rim / side bolsters: gives the cockpit camera a
  // framed foreground edge instead of a flat black slab.
  for (const side of [-1, 1]) {
    const bolster = box(0.66, 0.085, 0.09, hx + 0.06, E.helmetY - 0.155, side * 0.275, carbonGloss, proc, false);
    bolster.rotation.z = 0.04;
    bolster.rotation.x = side * -0.18;
  }
  if (E.windscreen) {
    const screen = box(0.03, 0.2, 0.42, hx + 0.52, E.helmetY - 0.02, 0, glassMat, proc, false);
    screen.rotation.z = -0.5;
  }
  if (E.rollbar) {
    tube([hx - 0.42, E.helmetY - 0.18, -0.2], [hx - 0.5, E.helmetY + 0.22, 0], 0.028, chrome);
    tube([hx - 0.42, E.helmetY - 0.18, 0.2], [hx - 0.5, E.helmetY + 0.22, 0], 0.028, chrome);
  }
  // ---- Driver character (customisable helmet/suit/gloves, generic
  // design — no real-driver likeness or logos) ----
  const driverBody = new THREE.Group();
  proc.add(driverBody);
  const suitMat = E.openFace ? flat("#e8e2d4", 0.8) : paint(driver.suit, 0.62);
  const helmetMat = paint(driver.helmet, 0.22);
  const helmetStripeMat = paint(driver.helmetStripe, 0.3);
  const gloveMat = flat(driver.gloves, 0.75);
  const dBall = (r: number, x: number, y: number, z: number, m: THREE.Material, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(unitSphere, m);
    mesh.scale.set(r * sx, r * sy, r * sz);
    mesh.position.set(x, y, z);
    mesh.castShadow = !ghost;
    driverBody.add(mesh);
    return mesh;
  };
  // Brick-figure torso: tapered block + block shoulders (generic
  // toy figure, no likeness/branding).
  {
    const torso = new THREE.Mesh(cachedGeo("brick-torso", () => new THREE.CylinderGeometry(0.19, 0.26, 0.42, 4)), suitMat);
    torso.position.set(hx - 0.08, E.helmetY - 0.32, 0);
    torso.rotation.y = Math.PI / 4;
    torso.scale.set(1.15, 1, 1.35);
    torso.castShadow = !ghost;
    driverBody.add(torso);
  }
  const forearms: CarRig["forearms"] = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Mesh(unitBox, suitMat);
    shoulder.scale.set(0.2, 0.16, 0.16);
    shoulder.position.set(hx - 0.02, E.helmetY - 0.2, side * 0.25);
    shoulder.castShadow = !ghost;
    driverBody.add(shoulder);
    // Upper arm: shoulder -> elbow (static); forearm elbow -> glove is
    // re-aimed every frame so hands stay glued to the turning wheel.
    const elbow: [number, number, number] = [hx + 0.16, E.helmetY - 0.3, side * 0.27];
    tube([hx - 0.02, E.helmetY - 0.22, side * 0.24], elbow, 0.052, suitMat, proc);
    const fore = new THREE.Mesh(unitCyl, suitMat);
    fore.castShadow = !ghost;
    proc.add(fore);
    forearms.push({ mesh: fore, elbow: new THREE.Vector3(...elbow), side });
    // Suit stripe down the arm (pattern accent).
    if (driver.pattern !== "plain" && !E.openFace) {
      tube([hx - 0.02, E.helmetY - 0.18, side * 0.25], [elbow[0], elbow[1] + 0.035, elbow[2]], 0.02, helmetStripeMat, driverBody);
    }
  }
  if (!E.openFace) {
    const chest = box(0.3, 0.16, 0.34, hx + 0.08, E.helmetY - 0.26, 0, helmetStripeMat, driverBody, false);
    chest.rotation.z = 0.35;
    // Harness straps over the suit.
    for (const side of [-1, 1]) {
      const strap = box(0.34, 0.05, 0.07, hx + 0.02, E.helmetY - 0.2, side * 0.1, carbon, driverBody, false);
      strap.rotation.z = 0.5;
    }
  }
  // Helmet: shell + design pattern + visor/tear-off (or open face).
  const helmet = dBall(0.19, hx, E.helmetY, 0, helmetMat, 1.12, 0.98, 0.95);
  helmet.castShadow = !ghost;
  // Brick stud on the helmet crown.
  {
    const stud = new THREE.Mesh(cachedGeo("helmet-stud", () => new THREE.CylinderGeometry(0.062, 0.062, 0.045, 14)), helmetStripeMat);
    stud.position.set(hx - 0.02, E.helmetY + 0.19, 0);
    stud.castShadow = !ghost;
    driverBody.add(stud);
  }
  if (driver.pattern === "stripe" || driver.pattern === "band") {
    const band = new THREE.Mesh(
      cachedGeo("helmet-band", () => new THREE.TorusGeometry(0.185, driver.pattern === "band" ? 0.07 : 0.042, 8, 22, Math.PI)),
      helmetStripeMat,
    );
    band.position.set(hx, E.helmetY, 0);
    band.scale.set(1.12, 0.95, 1.7);
    driverBody.add(band);
  } else if (driver.pattern === "split") {
    // Two-tone split: stripe-colour half-shell cap offset to one side.
    const cap = dBall(0.188, hx, E.helmetY + 0.004, 0.055, helmetStripeMat, 1.12, 0.95, 0.62);
    cap.castShadow = false;
  }
  if (E.openFace) {
    dBall(0.13, hx + 0.1, E.helmetY - 0.04, 0, flat("#c89878", 0.7), 0.85, 0.9, 0.9); // face
    const goggles = box(0.1, 0.07, 0.26, hx + 0.15, E.helmetY + 0.03, 0, glassMat, driverBody, false);
    goggles.rotation.z = -0.1;
    box(0.3, 0.035, 0.34, hx - 0.02, E.helmetY + 0.03, 0, carbon, driverBody, false); // strap
  } else {
    const visor = box(0.16, 0.09, 0.27, hx + 0.15, E.helmetY + 0.03, 0, glassMat, driverBody, false);
    visor.rotation.z = -0.18;
    const tear = box(0.02, 0.025, 0.24, hx + 0.2, E.helmetY + 0.085, 0, flat("#dfe8f2", 0.25), driverBody, false);
    tear.rotation.z = -0.18;
    box(0.14, 0.07, 0.2, hx + 0.14, E.helmetY - 0.11, 0, helmetMat, driverBody, false); // chin bar
  }
  // ---- Steering wheel: group rotates about the column axis (+x).
  // Rim, spokes, hub dash (live canvas), shift lights, buttons and
  // gloves all ride the group — the cockpit view frames it lower
  // centre (see camera code) so it is never cropped on phones.
  const wheelR = E.openFace ? 0.21 : 0.205;
  const wheelCentre = new THREE.Vector3(hx + 0.42, E.helmetY - 0.1, 0);
  const steering = new THREE.Group();
  steering.position.copy(wheelCentre);
  steering.rotation.z = -0.1; // slight column tilt toward the driver
  proc.add(steering);
  const rim = new THREE.Mesh(
    cachedGeo(`steer-${wheelR}`, () => new THREE.TorusGeometry(wheelR, E.openFace ? 0.017 : 0.021, 10, 32)),
    E.openFace ? flat("#5a3a22", 0.6) : carbon,
  );
  rim.rotation.y = Math.PI / 2;
  rim.scale.set(1, 0.84, 1);
  rim.castShadow = !ghost;
  steering.add(rim);
  const shiftLights: THREE.MeshStandardMaterial[] = [];
  let dash: CarRig["dash"] = null;
  if (!E.openFace) {
    // Spokes + hub plate.
    box(0.035, 0.045, wheelR * 1.72, 0, -0.01, 0, carbonGloss, steering, false);
    box(0.035, wheelR * 0.95, 0.05, 0, -wheelR * 0.42, 0, carbonGloss, steering, false);
    box(0.05, 0.125, 0.2, 0.005, 0.01, 0, carbonGloss, steering, false);
    // Live dash screen on the hub, facing the driver (-x).
    const canvas = document.createElement("canvas");
    canvas.width = 384; canvas.height = 240; // drawn at 256x160 coords, scaled 1.5x in the loop
    const dctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    dash = { canvas, ctx: dctx, tex, key: "" };
    const screen = new THREE.Mesh(
      unitPlane,
      new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }),
    );
    screen.scale.set(0.2, 0.125, 1);
    screen.position.set(-0.022, 0.012, 0);
    screen.rotation.y = -Math.PI / 2;
    steering.add(screen);
    // Shift-light row across the top of the hub.
    for (let i = 0; i < 10; i++) {
      const col = i < 5 ? "#2fbf71" : i < 8 ? "#ffd12e" : "#e10600";
      const mat = new THREE.MeshStandardMaterial({
        color: "#1c1c22", emissive: new THREE.Color(col), emissiveIntensity: 0.06, roughness: 0.4,
      });
      const led = new THREE.Mesh(unitSphere, mat);
      led.scale.setScalar(0.0095);
      led.position.set(-0.038, 0.082, (i - 4.5) * 0.0195);
      steering.add(led);
      shiftLights.push(mat);
    }
    // Coloured thumb buttons + rotary dials (generic, no logos).
    const btnCols = ["#e10600", "#ffd12e", "#2fbf71", "#3671c6", "#f47600", "#e8e4da"];
    btnCols.forEach((c, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const btn = new THREE.Mesh(unitSphere, flat(c, 0.45));
      btn.scale.set(0.01, 0.01, 0.013);
      btn.position.set(-0.024, 0.045 - Math.floor(i / 2) * 0.042, side * 0.128);
      steering.add(btn);
    });
    for (const side of [-1, 1]) {
      const dial = new THREE.Mesh(unitCyl, darkMetal);
      dial.scale.set(0.034, 0.02, 0.034);
      dial.rotation.z = Math.PI / 2;
      dial.position.set(-0.02, -0.062, side * 0.075);
      steering.add(dial);
    }
  } else {
    box(0.03, 0.035, wheelR * 1.8, 0, 0, 0, flat("#5a3a22", 0.6), steering, false);
    box(0.03, wheelR * 1.5, 0.035, 0, 0, 0, flat("#5a3a22", 0.6), steering, false);
  }
  tube([hx + 0.52, E.helmetY - 0.14, 0], [hx + 0.74, E.helmetY - 0.26, 0], 0.028, darkMetal);
  for (const side of [-1, 1]) {
    // Glove gripping the rim at 9-and-3 (child of the wheel group:
    // local +z is sideways, so gloves orbit as the wheel turns).
    const glove = new THREE.Mesh(unitSphere, E.openFace ? flat("#7a5a3a", 0.75) : gloveMat);
    glove.scale.set(0.044, 0.062, 0.054);
    glove.rotation.x = side * 0.35;
    glove.position.set(-0.015, 0.035, side * wheelR * 0.94);
    glove.castShadow = !ghost;
    steering.add(glove);
    // Glove cuff in suit colour.
    const cuff = new THREE.Mesh(unitSphere, suitMat);
    cuff.scale.set(0.03, 0.038, 0.033);
    cuff.position.set(-0.07, 0.022, side * wheelR * 0.9);
    steering.add(cuff);
  }
  // Halo with aero fairing blades (2018+ eras only).
  if (E.halo) {
    const pts = [
      new THREE.Vector3(-0.52, 0.84, -0.32), new THREE.Vector3(-0.28, 0.99, -0.46),
      new THREE.Vector3(0.22, 1.03, -0.48), new THREE.Vector3(0.62, 0.97, -0.32),
      new THREE.Vector3(0.78, 0.9, 0), new THREE.Vector3(0.62, 0.97, 0.32),
      new THREE.Vector3(0.22, 1.03, 0.48), new THREE.Vector3(-0.28, 0.99, 0.46),
      new THREE.Vector3(-0.52, 0.84, 0.32),
    ];
    const halo = new THREE.Mesh(
      cachedGeo("halo", () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 42, 0.021, 10)),
      // Body-colour halo: a black tube merged with the black wheel
      // rim into one blob in cockpit view (Ko Han screenshot).
      bodyMat,
    );
    halo.castShadow = !ghost;
    proc.add(halo);
    const pillar = box(0.38, 0.15, 0.035, 0.86, 0.78, 0, bodyMat);
    pillar.rotation.z = -0.62;
  }
  // Mirrors on stalks.
  for (const side of [-1, 1]) {
    const mz = E.openFace ? 0.42 : 0.52;
    tube([hx + 0.62, E.helmetY - 0.14, side * (E.bodyHalf - 0.02)], [hx + 0.7, E.helmetY - 0.04, side * mz], 0.014, carbon);
    if (E.mirrors === "round") {
      const mir = ball(0.055, hx + 0.7, E.helmetY - 0.02, side * (mz + 0.02), chrome, 0.45, 1, 1);
      mir.castShadow = false;
    } else {
      box(0.05, 0.085, 0.16, hx + 0.72, E.helmetY - 0.01, side * (mz + 0.02), bodyMat, proc, false);
      // Mirror glass: bright blue-grey so it reads as a mirror in cockpit.
      box(0.016, 0.07, 0.14, hx + 0.69, E.helmetY - 0.01, side * (mz + 0.02), flat("#a9c4d8", 0.08), proc, false);
    }
  }

  // ---- Front wing (grouped so damage can droop/flap it) ----
  const frontWing = new THREE.Group();
  proc.add(frontWing);
  let fwFlap: THREE.Mesh | null = null;
  if (E.fw !== "none") {
    const fwX = E.noseTip - 0.18;
    const half = E.fwW / 2;
    const elements = E.fw === "small" || E.fw === "simple" ? 2 : E.fw === "standard" ? 3 : 4;
    for (let i = 0; i < elements; i++) {
      const w = E.fwW - i * 0.14;
      const el = box(
        0.5 - i * 0.07, 0.03, w,
        fwX - i * 0.1, 0.09 + i * 0.075, 0,
        i === 0 ? carbonGloss : i === elements - 1 ? stripeMat : wingMat,
        frontWing,
      );
      el.rotation.z = -0.04 + i * 0.17;
    }
    // Footplate: upturned outer ends of the main plane.
    for (const side of [-1, 1]) {
      const foot = box(0.46, 0.025, 0.3, fwX, 0.13, side * (half - 0.12), carbonGloss, frontWing, false);
      foot.rotation.x = side * -0.38;
      if (side === 1) fwFlap = foot; // loose flap when damaged
      // Endplate (shaped) + louvre slats + cascade/outwash winglet.
      frontWing.add(extrude(`fw-ep-${era}`, [
        [fwX - 0.34, 0.05], [fwX + 0.3, 0.05], [fwX + 0.3, 0.28],
        [fwX - 0.05, 0.37], [fwX - 0.34, 0.29],
      ], 0.03, wingMat, side * half - 0.015));
      for (let i = 0; i < 3; i++) {
        const slat = box(0.3, 0.016, 0.02, fwX - 0.02, 0.16 + i * 0.07, side * (half + 0.012), carbon, frontWing, false);
        slat.rotation.z = 0.22;
      }
      if (elements >= 3) {
        const cascade = box(0.26, 0.022, 0.32, fwX - 0.12, 0.36, side * (half - 0.18), carbonGloss, frontWing, false);
        cascade.rotation.set(side * 0.12, side * -0.2, 0.3);
        const dive = box(0.2, 0.02, 0.16, fwX + 0.05, 0.3, side * (half - 0.05), stripeMat, frontWing, false);
        dive.rotation.set(side * 0.3, 0, 0.15);
      }
      tube([fwX, 0.13, side * 0.1], [E.noseTip - 0.05, 0.28, side * 0.05], 0.022, carbon);
    }
  }

  // ---- Rear wing / DRS flap ----
  let drsFlap: THREE.Mesh;
  if (E.rw === "none" || E.rw === "lip") {
    if (E.rw === "lip") {
      const lip = box(0.22, 0.025, E.rwW, E.tailX + 0.08, E.rwY, 0, bodyMat);
      lip.rotation.z = 0.3;
    }
    drsFlap = new THREE.Mesh(unitBox, carbon);
    drsFlap.scale.set(0.001, 0.001, 0.001);
    drsFlap.visible = false;
    proc.add(drsFlap);
  } else {
    const rwX = E.tailX + 0.16;
    if (E.beam) {
      for (let i = 0; i < 2; i++) {
        const beam = box(0.28 - i * 0.05, 0.032, E.rwW * 0.92, rwX + 0.02 - i * 0.07, 0.56 + i * 0.11, 0, carbonGloss);
        beam.rotation.z = 0.3 + i * 0.12;
      }
    }
    const main = box(0.42, 0.04, E.rwW, rwX, E.rwY - 0.08, 0, wingMat);
    main.rotation.z = 0.34;
    // DRS flap: real geometry so the gurney lip child is undistorted.
    // The render loop sets rotation.z (0.08 closed / 0.55 open) on
    // DRS eras; other eras keep this fixed angle (loop only drives
    // the player, whose flap is hidden when the era has no DRS —
    // see drsFlap handling below).
    drsFlap = new THREE.Mesh(
      cachedGeo(`drs-${E.rwW}`, () => new THREE.BoxGeometry(0.36, 0.035, E.rwW)),
      wingMat,
    );
    drsFlap.position.set(rwX - 0.16, E.rwY + 0.04, 0);
    drsFlap.rotation.z = 0.42;
    drsFlap.castShadow = !ghost;
    proc.add(drsFlap);
    const gurney = new THREE.Mesh(unitBox, stripeMat);
    gurney.scale.set(0.02, 0.055, E.rwW);
    gurney.position.set(-0.18, 0.03, 0);
    drsFlap.add(gurney);
    if (!E.drs) {
      // Fixed flap: park the animated reference on a hidden dummy so
      // the DRS input never moves a pre-DRS wing.
      const dummy = new THREE.Mesh(unitBox, carbon);
      dummy.scale.set(0.001, 0.001, 0.001);
      dummy.visible = false;
      proc.add(dummy);
      drsFlap = dummy;
    }
    // Swan-neck / centre pylon + DRS actuator pod.
    tube([rwX + 0.24, 0.66, 0], [rwX, E.rwY - 0.08, 0], 0.045, carbon);
    if (E.drs) box(0.2, 0.12, 0.14, rwX - 0.06, E.rwY - 0.02, 0, carbon, proc, false);
    for (const side of [-1, 1]) {
      extrude(`rw-ep-${era}`, [
        [rwX + 0.3, E.rwY - 0.46], [rwX - 0.32, E.rwY - 0.38], [rwX - 0.32, E.rwY + 0.16],
        [rwX + 0.08, E.rwY + 0.14], [rwX + 0.3, E.rwY - 0.12],
      ], 0.03, bodyMat, side * (E.rwW / 2 + 0.005) - 0.015);
      // Endplate louvres + accent stripe + roundel.
      for (let i = 0; i < 3; i++) {
        const l = box(0.38, 0.018, 0.02, rwX - 0.1, E.rwY - 0.28 + i * 0.09, side * (E.rwW / 2 + 0.028), carbon, proc, false);
        l.rotation.z = 0.25;
      }
      const epStripe = box(0.5, 0.06, 0.015, rwX - 0.02, E.rwY + 0.08, side * (E.rwW / 2 + 0.025), stripeMat, proc, false);
      epStripe.rotation.z = 0.06;
      roundel(rwX - 0.02, E.rwY - 0.08, side * (E.rwW / 2 + 0.034), 0.28, side > 0 ? 0 : Math.PI);
      if (E.rw === "high") {
        // 1970s tall struts from the gearbox.
        tube([E.rearX - 0.55, 0.55, side * 0.18], [rwX - 0.05, E.rwY - 0.1, side * 0.3], 0.03, darkMetal);
      }
    }
  }
  // Exhaust(s) by era.
  if (E.exhaust === "side") {
    for (const side of [-1, 1]) {
      tube([1.5, 0.5, side * 0.3], [-0.6, 0.44, side * 0.36], 0.045, chrome);
      tube([-0.6, 0.44, side * 0.36], [-1.7, 0.5, side * 0.24], 0.05, chrome);
    }
  } else if (E.exhaust === "trumpet") {
    for (const side of [-1, 1]) {
      tube([-0.7, 0.6, side * 0.24], [-1.8, 0.52, side * 0.2], 0.04, chrome);
    }
  } else {
    const ex = new THREE.Mesh(cachedGeo("exhaust", () => new THREE.CylinderGeometry(0.055, 0.068, 0.24, 12)), darkMetal);
    ex.rotation.z = Math.PI / 2;
    ex.position.set(E.tailX + 0.24, 0.62, 0);
    proc.add(ex);
    if (E.exhaust === "modern" || E.exhaust === "turbo") {
      for (const side of [-1, 1]) {
        const waste = new THREE.Mesh(cachedGeo("wastegate", () => new THREE.CylinderGeometry(0.026, 0.03, 0.18, 8)), chrome);
        waste.rotation.z = Math.PI / 2;
        waste.position.set(E.tailX + 0.26, 0.56, side * 0.11);
        proc.add(waste);
      }
    }
    if (E.exhaust === "rear") {
      const ex2 = ex.clone();
      ex2.position.z = 0.14;
      ex.position.z = -0.14;
      proc.add(ex2);
    }
  }
  // Rain / tail light.
  const rainLightMat = new THREE.MeshStandardMaterial({
    color: "#550000", emissive: new THREE.Color("#ff0000"), emissiveIntensity: 0,
    transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
  });
  if (E.floor !== "none") box(0.06, 0.24, 0.13, E.tailX + 0.02, 0.52, 0, rainLightMat, proc, false);
  else ball(0.045, E.tailX + 0.06, 0.55, 0, rainLightMat, 0.6, 1, 1);

  // ---- Wheels, brakes, suspension ----
  const tyreKey = `tyre-mat-${E.tyre}-${ghost}`;
  let tyreMat = matCache.get(tyreKey);
  if (!tyreMat) {
    tyreMat = new THREE.MeshStandardMaterial({
      map: tyreTexture(E.tyre), roughness: 0.72, metalness: 0.02,
      envMapIntensity: ghost ? 0.35 : 0.7,
      transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
    });
    matCache.set(tyreKey, tyreMat);
  }
  const rimMat = flat("#8f96a3", 0.3);
  const frontWheels: THREE.Group[] = [];
  const extraSpin: THREE.Group[] = [];
  const brakeGlow: THREE.MeshStandardMaterial[] = [];
  const compoundRings: THREE.MeshStandardMaterial[] = [];
  const wheelPos: [number, number, boolean][] = [
    [E.frontX, -1, true], [E.frontX, 1, true], [E.rearX, -1, false], [E.rearX, 1, false],
  ];
  for (const [wx, sideSign, isFront] of wheelPos) {
    const radius = isFront ? E.tyreRF : E.tyreRR;
    const width = isFront ? E.tyreWF : E.tyreWR;
    const hw = width / 2;
    const pivot = new THREE.Group();
    pivot.position.set(wx, radius, sideSign * (E.halfW - hw));
    const spin = new THREE.Group();
    pivot.add(spin);
    const tyreGeo = cachedGeo(`tyre-${radius}-${width}`, () => {
      const profile = [
        new THREE.Vector2(radius * 0.52, -hw),
        new THREE.Vector2(radius * 0.86, -hw),
        new THREE.Vector2(radius * 0.985, -hw * 0.82),
        new THREE.Vector2(radius, -hw * 0.45),
        new THREE.Vector2(radius, hw * 0.45),
        new THREE.Vector2(radius * 0.985, hw * 0.82),
        new THREE.Vector2(radius * 0.86, hw),
        new THREE.Vector2(radius * 0.52, hw),
      ];
      return new THREE.LatheGeometry(profile, 40);
    });
    const tyreMesh = new THREE.Mesh(tyreGeo, tyreMat);
    tyreMesh.rotation.x = Math.PI / 2;
    tyreMesh.castShadow = !ghost;
    spin.add(tyreMesh);
    // Rim by era: spoked / steel disc / open spokes / full cover.
    const outerZ = sideSign * (hw + 0.004);
    if (E.rim === "spoke") {
      const rimRing = new THREE.Mesh(
        cachedGeo(`rimring-${radius}`, () => new THREE.TorusGeometry(radius * 0.54, 0.028, 8, 28)),
        chrome,
      );
      rimRing.position.z = outerZ;
      spin.add(rimRing);
      for (let i = 0; i < 12; i++) {
        const spoke = new THREE.Mesh(unitBox, chrome);
        spoke.scale.set(0.012, radius * 1.04, 0.012);
        spoke.position.z = outerZ;
        spoke.rotation.z = (i / 12) * Math.PI * 2;
        spin.add(spoke);
      }
      const spokeHub = new THREE.Mesh(unitSphere, chrome);
      spokeHub.scale.set(0.07, 0.07, 0.05);
      spokeHub.position.z = outerZ;
      spin.add(spokeHub);
    } else {
      const rim = new THREE.Mesh(
        cachedGeo(`rim-${radius}-${width}`, () => new THREE.CylinderGeometry(radius * 0.54, radius * 0.54, width * 0.92, 28)),
        E.rim === "cover" ? carbonGloss : rimMat,
      );
      rim.rotation.x = Math.PI / 2;
      spin.add(rim);
      if (E.rim === "cover") {
        // Wheel cover: accent ring + stripe slash + hub nut.
        const coverRing = new THREE.Mesh(
          cachedGeo(`coverring-${radius}`, () => new THREE.TorusGeometry(radius * 0.4, 0.02, 8, 32)),
          stripeMat,
        );
        coverRing.position.z = outerZ;
        spin.add(coverRing);
        const slash = new THREE.Mesh(unitBox, stripeMat);
        slash.scale.set(0.07, radius * 0.95, 0.02);
        slash.position.z = outerZ;
        spin.add(slash);
      } else {
        for (let i = 0; i < 5; i++) {
          const spoke = new THREE.Mesh(unitBox, E.rim === "steel" ? rimMat : carbonGloss);
          spoke.scale.set(0.07, radius * 1.02, 0.035);
          spoke.position.z = outerZ;
          spoke.rotation.z = (i / 5) * Math.PI * 2;
          spin.add(spoke);
        }
      }
      const hub = new THREE.Mesh(
        cachedGeo("hubnut", () => new THREE.CylinderGeometry(0.062, 0.062, 0.06, 6)),
        stripeMat,
      );
      hub.rotation.x = Math.PI / 2;
      hub.position.z = sideSign * (hw + 0.02);
      spin.add(hub);
    }
    // Compound ring (slick/grooved eras; colour driven by the loop).
    if (E.tyre !== "tread") {
      const ringMat = new THREE.MeshStandardMaterial({
        color: "#ffd12e", roughness: 0.55,
        transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
      });
      const ring = new THREE.Mesh(
        cachedGeo(`ring-${radius}`, () => new THREE.TorusGeometry(radius * 0.8, 0.018, 8, 40)),
        ringMat,
      );
      ring.position.z = sideSign * (hw + 0.002);
      spin.add(ring);
      compoundRings.push(ringMat);
    }
    const glowMat = new THREE.MeshStandardMaterial({
      color: "#1a0500", emissive: new THREE.Color("#ff4400"), emissiveIntensity: 0,
      transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
    });
    const glow = new THREE.Mesh(
      cachedGeo("brakedisc", () => new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16)),
      glowMat,
    );
    glow.rotation.x = Math.PI / 2;
    glow.position.z = sideSign * (hw - 0.05);
    pivot.add(glow);
    brakeGlow.push(glowMat);
    // Brake duct scoop inboard (wing eras; bigger modern front duct).
    if (E.fw !== "none") {
      const duct = box(
        isFront ? 0.36 : 0.28, isFront ? 0.36 : 0.3, 0.14,
        wx + 0.05, radius + 0.02, sideSign * (E.halfW - width - 0.06), carbon,
      );
      duct.rotation.z = -0.06;
      box(0.2, 0.2, 0.03, wx + 0.22, radius + 0.04, sideSign * (E.halfW - width - 0.06), carbonGloss, proc, false);
    }
    proc.add(pivot);
    extraSpin.push(spin);
    if (isFront) frontWheels.push(pivot);
    // Suspension: faired wishbones (modern) / plain arms (classic).
    const hubY = radius, hubZ = sideSign * (E.halfW - width + 0.04);
    const chassisZ = sideSign * (E.bodyHalf - 0.06);
    if (E.openFace) {
      tube([wx + 0.3, hubY + 0.12, chassisZ], [wx, hubY + 0.14, hubZ], 0.024, darkMetal);
      tube([wx - 0.3, hubY + 0.12, chassisZ], [wx, hubY + 0.14, hubZ], 0.024, darkMetal);
      tube([wx + 0.32, hubY - 0.14, chassisZ], [wx, hubY - 0.12, hubZ], 0.024, darkMetal);
      tube([wx - 0.32, hubY - 0.14, chassisZ], [wx, hubY - 0.12, hubZ], 0.024, darkMetal);
    } else {
      arm([wx + 0.34, hubY + 0.15, chassisZ], [wx + 0.04, hubY + 0.17, hubZ]);
      arm([wx - 0.34, hubY + 0.15, chassisZ], [wx - 0.04, hubY + 0.17, hubZ]);
      arm([wx + 0.36, hubY - 0.15, chassisZ], [wx + 0.04, hubY - 0.13, hubZ], 0.11, 0.032);
      arm([wx - 0.36, hubY - 0.15, chassisZ], [wx - 0.04, hubY - 0.13, hubZ], 0.11, 0.032);
      // Pushrod (front) / pullrod (rear) + track rod, faired.
      tube([wx + (isFront ? 0.18 : -0.2), hubY + 0.42, sideSign * 0.24], [wx, hubY + 0.18, hubZ], 0.02, darkMetal);
      tube([wx - 0.3, hubY + 0.02, chassisZ], [wx - 0.06, hubY, hubZ], 0.018, darkMetal);
    }
  }
  // ---- Livery pattern overlay (2026-12-25) ----
  // Generic geometric patterns in the stripe/wing colours laid over
  // the era bodywork (nose/bonnet top, both flanks, engine cover /
  // tail) — no team liveries. "classic" adds nothing: it is the
  // era's built-in centre stripe + sidepod sweep. Panels are thin
  // boxes / clipped extrusions sized to each era family's surfaces
  // so they hug the bodywork instead of floating at the corners,
  // and flank panels sit just inside the number roundels' plane so
  // the number always reads on top of the pattern.
  if (pattern !== "classic") {
    const classicEra = E.style === "classic50" || E.style === "cigar60";
    const wedgeEra = E.style === "wedge70" || E.style === "turbo80";
    const podZ = E.sidepod === "wide" ? 0.56 : E.sidepod === "rad" ? 0.52 : 0.5;
    const podW = E.sidepod === "wide" ? 0.3 : E.sidepod === "rad" ? 0.28 : 0.26;
    const sideZ = classicEra ? 0.3 : podZ + podW - 0.005;
    // Flank extent that keeps clear of the classic-era roundels.
    const sideLen = E.style === "cigar60" ? 1.15 : classicEra ? 1.7 : 2.25;
    const sideX = E.style === "cigar60" ? -0.32 : classicEra ? 0.05 : -0.48;
    const sideY0 = classicEra ? 0.36 : 0.3; // flank band bottom
    const sideY1 = classicEra ? 0.72 : 0.7; // flank band top
    // Nose/bonnet top anchor (centre, height, slope, length).
    const noseX = E.style === "hybrid14" ? 1.5 : classicEra ? 1.1 : wedgeEra ? 1.62 : 1.68;
    const noseY = E.style === "classic50" ? 0.78 : E.style === "cigar60" ? 0.71
      : wedgeEra ? 0.535 : E.style === "hybrid14" ? 0.64 : 0.6;
    const noseSlope = classicEra ? -0.06 : wedgeEra ? -0.24 : -0.2;
    const noseLen = classicEra ? 1.7 : wedgeEra ? 1.6 : 1.55;
    // Engine-cover / tail top anchor (1960s exposed engine: no deck).
    const hasDeck = E.style !== "cigar60";
    const deckX = classicEra ? -1.35 : -1.38;
    const deckY = classicEra ? 0.72 : 0.905;
    const deckSlope = classicEra ? 0.18 : 0.14;
    const deckLen = classicEra ? 0.95 : 1.3;
    const panel = (
      w: number, h: number, d: number, x: number, y: number, z: number,
      m: THREE.Material, rx = 0, ry = 0, rz = 0,
    ) => {
      const mesh = box(w, h, d, x, y, z, m, proc, false);
      mesh.rotation.set(rx, ry, rz);
      return mesh;
    };
    const nosePanel = (len: number, w: number, xOff: number, z: number, m: THREE.Material, dy = 0, ry = 0) =>
      panel(len, 0.024, w, noseX + xOff, noseY + xOff * noseSlope + dy, z, m, 0, ry, noseSlope);
    const deckPanel = (len: number, w: number, xOff: number, z: number, m: THREE.Material, dy = 0, ry = 0) => {
      if (hasDeck) panel(len, 0.024, w, deckX + xOff, deckY + xOff * deckSlope + dy, z, m, 0, ry, deckSlope);
    };
    const sidePanel = (len: number, h: number, x: number, y: number, m: THREE.Material) => {
      for (const side of [-1, 1]) panel(len, h, 0.028, x, y, side * sideZ, m);
    };
    // Clipped flank shape (diagonal / chevron): polygon in the XY
    // plane extruded across the flank, mirrored to both sides.
    const sideShape = (key: string, pts: [number, number][], m: THREE.Material, proud = 0) => {
      for (const side of [-1, 1]) {
        extrude(`pat-${key}`, pts, 0.028 + proud, m, side * sideZ - 0.014 - proud / 2);
      }
    };
    const x0 = sideX - sideLen / 2;
    const x1 = sideX + sideLen / 2;
    if (pattern === "twin") {
      // Twin centre stripes nose -> deck (body-colour cover hides
      // the classic single stripe between them) + twin flank lines.
      const twinZ = classicEra ? 0.115 : 0.07;
      const twinW = classicEra ? 0.095 : 0.075;
      nosePanel(noseLen, classicEra ? 0.09 : 0.07, 0, 0, bodyMat, 0.014);
      deckPanel(deckLen, classicEra ? 0.09 : 0.07, 0, 0, bodyMat, 0.014);
      for (const side of [-1, 1]) {
        nosePanel(noseLen * 0.86, twinW, -0.06, side * twinZ, stripeMat);
        deckPanel(deckLen, twinW, 0, side * twinZ, stripeMat);
      }
      sidePanel(sideLen, 0.055, sideX, classicEra ? 0.64 : 0.66, stripeMat);
      sidePanel(sideLen, 0.04, sideX, classicEra ? 0.55 : 0.575, wingMat);
    } else if (pattern === "diagonal") {
      // Diagonal slash pair across each flank (clipped to the pod /
      // body band) + diagonal bands over nose and engine cover.
      const dx0 = classicEra ? x0 : -1.325;
      const dx1 = classicEra ? x1 : 0.625;
      sideShape(`diag-main-${era}`, [
        [dx0, sideY1], [dx0 + 0.45, sideY1], [dx1 - 0.35, sideY0], [dx1 - 0.8, sideY0],
      ], stripeMat);
      sideShape(`diag-wing-${era}`, [
        [dx1 - 0.55, sideY1], [dx1 - 0.36, sideY1], [dx1, sideY0 + 0.1], [dx1 - 0.19, sideY0 + 0.1],
      ], wingMat);
      const bandW = classicEra ? 0.42 : wedgeEra ? 0.44 : 0.16;
      nosePanel(classicEra || wedgeEra ? 0.26 : 0.22, bandW, 0.34, 0, stripeMat, 0.02, 0.52);
      nosePanel(0.2, bandW * 1.08, -0.08, 0, wingMat, 0.02, 0.52);
      deckPanel(0.24, classicEra ? 0.34 : 0.36, 0.05, 0, stripeMat, 0.02, 0.52);
    } else if (pattern === "retro") {
      // Horizontal retro bands: three stacked flank stripes, three
      // transverse nose bands widening rearward, one deck band.
      const midY = (sideY0 + sideY1) / 2;
      sidePanel(sideLen, 0.11, sideX, sideY1 - 0.055, stripeMat);
      sidePanel(sideLen, 0.07, sideX, midY + 0.015, wingMat);
      sidePanel(sideLen, 0.11, sideX, sideY0 + 0.085, stripeMat);
      const bw = classicEra ? [0.4, 0.44, 0.48] : wedgeEra ? [0.5, 0.56, 0.62] : [0.2, 0.24, 0.28];
      nosePanel(0.16, bw[0] as number, 0.44, 0, stripeMat, 0.012);
      nosePanel(0.14, bw[1] as number, 0.16, 0, wingMat, 0.012);
      nosePanel(0.16, bw[2] as number, -0.14, 0, stripeMat, 0.012);
      deckPanel(0.18, classicEra ? 0.36 : 0.4, 0.1, 0, wingMat, 0.012);
      deckPanel(0.14, classicEra ? 0.32 : 0.36, -0.16, 0, stripeMat, 0.012);
    } else if (pattern === "split") {
      // Two-tone split: wing-colour lower flanks under a stripe
      // divider, and left/right split nose + engine cover halves.
      sidePanel(sideLen, classicEra ? 0.32 : 0.3, sideX, classicEra ? 0.46 : 0.42, wingMat);
      sidePanel(sideLen, 0.055, sideX, classicEra ? 0.655 : 0.6, stripeMat);
      const halfW = classicEra ? 0.24 : wedgeEra ? 0.3 : 0.11;
      const halfZ = classicEra ? 0.12 : wedgeEra ? 0.15 : 0.057;
      nosePanel(noseLen * 0.88, halfW, -0.04, -halfZ, stripeMat, 0.002);
      nosePanel(noseLen * 0.88, halfW, -0.04, halfZ, wingMat, 0.002);
      const deckHalfW = classicEra ? 0.2 : 0.2;
      deckPanel(deckLen, deckHalfW, 0, -deckHalfW / 2, stripeMat, 0.002);
      deckPanel(deckLen, deckHalfW, 0, deckHalfW / 2, wingMat, 0.002);
    } else if (pattern === "chevron") {
      // Chevron (>) on each flank with a nested wing-colour chevron,
      // plus chevron arms over the nose and engine cover pointing
      // forward, rolled slightly to wrap the narrow top surfaces.
      const cy = (sideY0 + sideY1) / 2;
      const cx0 = classicEra ? x0 : -1.3;
      const cx1 = classicEra ? x1 : 0.35;
      sideShape(`chev-main-${era}`, [
        [cx0, sideY1], [cx1, cy], [cx0, sideY0],
        [cx0, sideY0 + 0.14], [cx0 + 0.75, cy], [cx0, sideY1 - 0.14],
      ], stripeMat);
      sideShape(`chev-wing-${era}`, [
        [cx0, sideY1 - 0.08], [cx0 + 0.95, cy], [cx0, sideY0 + 0.08],
        [cx0, sideY0 + 0.16], [cx0 + 0.38, cy], [cx0, sideY1 - 0.16],
      ], wingMat, 0.004);
      const armLen = classicEra ? 0.66 : wedgeEra ? 0.6 : 0.46;
      const armW = classicEra ? 0.14 : 0.09;
      const armZ = classicEra ? 0.15 : wedgeEra ? 0.14 : 0.075;
      for (const side of [-1, 1]) {
        panel(armLen, 0.024, armW, noseX + 0.12, noseY + 0.12 * noseSlope + 0.01,
          side * armZ, stripeMat, side * 0.3, side * 0.52, noseSlope);
        panel(armLen * 0.8, 0.024, armW * 0.8, noseX - 0.34, noseY - 0.34 * noseSlope + 0.01,
          side * armZ * 0.9, wingMat, side * 0.3, side * 0.52, noseSlope);
        if (hasDeck) {
          panel(armLen * 0.85, 0.024, armW, deckX + 0.05, deckY + 0.05 * deckSlope + 0.01,
            side * armZ * 0.95, stripeMat, side * 0.34, side * 0.52, deckSlope);
        }
      }
    }
  }
  // ---- Brick studs on horizontal surfaces (one instanced draw) ----
  // Rows on the floor plate edges, sidepod tops, nose, front/rear
  // wing planes: the generic brick-built read from chase/cockpit.
  if (!ghost) {
    const studs: [number, number, number, string][] = [];
    const row = (x0: number, x1: number, y: number, z: number, col: string, step = 0.24) => {
      for (let x = x0; x <= x1 + 0.001; x += step) studs.push([x, y, z, col]);
    };
    if (E.floor !== "none") {
      for (const side of [-1, 1]) row(E.tailX + 0.55, E.frontX + 0.1, 0.155, side * (E.halfW - 0.24), wing);
    }
    if (E.sidepod !== "none") {
      const podZ = E.sidepod === "wide" ? 0.56 : E.sidepod === "rad" ? 0.52 : 0.5;
      for (const side of [-1, 1]) {
        row(-1.15, 0.35, 0.755, side * podZ, body);
        row(-1.15, 0.35, 0.755, side * (podZ + 0.17), stripe);
      }
    }
    if (E.fw !== "none") {
      const fwX = E.noseTip - 0.18;
      for (let z = -E.fwW / 2 + 0.16; z <= E.fwW / 2 - 0.15; z += 0.24) studs.push([fwX, 0.135, z, wing]);
    }
    if (E.rw !== "none" && E.rw !== "lip") {
      for (let z = -E.rwW / 2 + 0.13; z <= E.rwW / 2 - 0.12; z += 0.24) studs.push([E.tailX + 0.02, E.rwY + 0.1, z, stripe]);
    }
    const noseTop = E.style === "classic50" ? 0.8 : E.style === "cigar60" ? 0.72 : 0.66;
    for (let i = 0; i < 5; i++) {
      const x = 1.05 + i * 0.26;
      studs.push([x, noseTop - i * 0.055, 0, stripe]);
    }
    const studMesh = new THREE.InstancedMesh(
      cachedGeo("brick-stud", () => new THREE.CylinderGeometry(0.052, 0.052, 0.038, 12)),
      new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0 }),
      studs.length,
    );
    const sd = new THREE.Object3D();
    studs.forEach(([x, y, z, col], i) => {
      sd.position.set(x, y, z);
      sd.rotation.set(0, 0, 0);
      sd.scale.set(1, 1, 1);
      sd.updateMatrix();
      studMesh.setMatrixAt(i, sd.matrix);
      studMesh.setColorAt(i, new THREE.Color(col));
    });
    studMesh.castShadow = true;
    proc.add(studMesh);
  }
  // Contact shadow blob grounds the car on phone quality scaling.
  if (!ghost) {
    const blobTex = carCanvas("blob", 128, 64, (ctx) => {
      const grad = ctx.createRadialGradient(64, 32, 4, 64, 32, 62);
      grad.addColorStop(0, "rgba(0,0,0,0.5)");
      grad.addColorStop(0.72, "rgba(0,0,0,0.28)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.save(); ctx.translate(64, 32); ctx.scale(1, 0.5); ctx.translate(-64, -32);
      ctx.fillRect(0, -32, 128, 128); ctx.restore();
    });
    const blobKey = "blob-mat";
    let blobMat = matCache.get(blobKey);
    if (!blobMat) {
      blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false });
      matCache.set(blobKey, blobMat);
    }
    const blob = new THREE.Mesh(unitPlane, blobMat);
    blob.scale.set(E.noseTip - E.tailX + 0.5, E.halfW * 2 + 0.45, 1);
    blob.rotation.x = -Math.PI / 2;
    blob.position.set((E.noseTip + E.tailX) / 2, 0.012, 0);
    blob.renderOrder = 1;
    proc.add(blob);
  }
  return {
    group: g, proc, glbWheels: [], glbSpin: 0,
    colors: { body, stripe, wing, ghost },
    frontWheels, extraFront: frontWheels, extraSpin, allWheels: [],
    steering, forearms, wheelR, wheelCentre, driverBody, shiftLights, dash,
    frontWing, fwFlap,
    drsFlap, brakeGlow, rainLight: rainLightMat, compoundRings,
  };
}

function canvasTexture(draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat = 1, size = 256): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function ribbonGeometry(
  pts: [number, number][],
  halfWidth: number,
  y: number,
  offset = 0,
  uvScale = 0.08,
  heights?: number[],
): THREE.BufferGeometry {
  const n = pts.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices: number[] = [];
  let dist = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i] as [number, number];
    const b = pts[(i + 1) % n] as [number, number];
    const c = pts[(i - 1 + n) % n] as [number, number];
    let dx = b[0] - c[0];
    let dy = b[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const nx = -dy;
    const ny = dx;
    const cxp = a[0] + nx * offset;
    const cyp = a[1] + ny * offset;
    const yy = y + (heights ? (heights[i] ?? 0) : 0);
    positions.set([cxp + nx * halfWidth, yy, cyp + ny * halfWidth], i * 6);
    positions.set([cxp - nx * halfWidth, yy, cyp - ny * halfWidth], i * 6 + 3);
    uvs.set([dist * uvScale, 1], i * 4);
    uvs.set([dist * uvScale, 0], i * 4 + 2);
    dist += Math.hypot(b[0] - a[0], b[1] - a[1]);
    const i2 = (i + 1) % n;
    indices.push(i * 2, i2 * 2, i * 2 + 1, i * 2 + 1, i2 * 2, i2 * 2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Fixed sign panel (plane, normal +z) with fitted text — reads as a
 *  real trackside board from the approaching chase camera instead of
 *  a billboard sprite that turns to face you from every angle. */
function textPanel(text: string, bg: string, fg: string, w: number, h: number): THREE.Mesh {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = Math.max(64, Math.min(256, Math.round((512 * h) / w)));
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = fg;
  ctx.lineWidth = Math.max(4, c.height * 0.045);
  ctx.strokeRect(ctx.lineWidth, ctx.lineWidth, c.width - ctx.lineWidth * 2, c.height - ctx.lineWidth * 2);
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let fontPx = c.height * 0.54;
  ctx.font = `bold ${fontPx}px sans-serif`;
  while (ctx.measureText(text).width > c.width * 0.88 && fontPx > 12) {
    fontPx *= 0.9;
    ctx.font = `bold ${fontPx}px sans-serif`;
  }
  ctx.fillText(text, c.width / 2, c.height / 2 + fontPx * 0.04);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }),
  );
}

/** Embankment skirt: from the runoff edge at track height down to the
 *  flat ground plane, so elevated sections sit on a grass bank. */
function skirtGeometry(pts: [number, number][], heights: number[], halfWidth: number): THREE.BufferGeometry {
  const n = pts.length;
  const positions = new Float32Array(n * 4 * 3);
  const uvs = new Float32Array(n * 4 * 2);
  const indices: number[] = [];
  let skirtDist = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i] as [number, number];
    const b = pts[(i + 1) % n] as [number, number];
    const c = pts[(i - 1 + n) % n] as [number, number];
    let dx = b[0] - c[0];
    let dy = b[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const nx = -dy;
    const ny = dx;
    const h = heights[i] ?? 0;
    const spread = halfWidth + Math.min(26, h * 1.1);
    // left top, left bottom, right top, right bottom
    positions.set([a[0] + nx * halfWidth, h - 0.04, a[1] + ny * halfWidth], i * 12);
    positions.set([a[0] + nx * spread, -0.12, a[1] + ny * spread], i * 12 + 3);
    positions.set([a[0] - nx * halfWidth, h - 0.04, a[1] - ny * halfWidth], i * 12 + 6);
    positions.set([a[0] - nx * spread, -0.12, a[1] - ny * spread], i * 12 + 9);
    const u = skirtDist * 0.045;
    uvs.set([u, 1, u, 0, u, 1, u, 0], i * 8);
    skirtDist += Math.hypot(b[0] - a[0], b[1] - a[1]);
    const j = (i + 1) % n;
    indices.push(i * 4, j * 4, i * 4 + 1, i * 4 + 1, j * 4, j * 4 + 1);
    indices.push(i * 4 + 2, i * 4 + 3, j * 4 + 2, i * 4 + 3, j * 4 + 3, j * 4 + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Vertical barrier wall following the lap at a lateral offset.
 *  `skipNearStart` leaves the pit-lane side open at the start straight. */
function wallGeometry(
  pts: [number, number][], heights: number[], offset: number, height: number, skipNearStart: boolean,
): THREE.BufferGeometry {
  const n = pts.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let dist = 0;
  const ptAt = (i: number): [number, number, number] => {
    const idx = ((i % n) + n) % n;
    const a = pts[idx] as [number, number];
    const b = pts[(idx + 1) % n] as [number, number];
    const c = pts[(idx - 1 + n) % n] as [number, number];
    let dx = b[0] - c[0], dy = b[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    return [a[0] - dy * offset, heights[idx] ?? 0, a[1] + dx * offset];
  };
  for (let i = 0; i < n; i++) {
    const [x, y, z] = ptAt(i);
    positions.push(x, y - 0.05, z, x, y + height, z);
    uvs.push(dist * 0.14, 0, dist * 0.14, 1);
    const a = pts[i] as [number, number];
    const b = pts[(i + 1) % n] as [number, number];
    dist += Math.hypot(b[0] - a[0], b[1] - a[1]);
    const j = (i + 1) % n;
    const nearStart = i < n * 0.055 || i > n * 0.945;
    if (skipNearStart && nearStart) continue;
    indices.push(i * 2, j * 2, i * 2 + 1, i * 2 + 1, j * 2, j * 2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const ZONE_COLORS = ["#2fbf71", "#ffd12e", "#e10600"];

/** Racing-line ribbon with per-vertex zone colours. When `brakingOnly`,
 *  green segments collapse (degenerate) so only yellow/red show. */
function racingLineGeometry(
  pts: [number, number][],
  offsets: number[],
  zones: number[],
  heights: number[],
  halfWidth: number,
  brakingOnly: boolean,
): THREE.BufferGeometry {
  const n = pts.length;
  const positions = new Float32Array(n * 2 * 3);
  const colors = new Float32Array(n * 2 * 3);
  const indices: number[] = [];
  const col = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = pts[i] as [number, number];
    const b = pts[(i + 1) % n] as [number, number];
    const c = pts[(i - 1 + n) % n] as [number, number];
    let dx = b[0] - c[0];
    let dy = b[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const nx = -dy;
    const ny = dx;
    const off = offsets[i] ?? 0;
    const cxp = a[0] + nx * off;
    const cyp = a[1] + ny * off;
    const y = (heights[i] ?? 0) + 0.1;
    const zone = zones[i] ?? 0;
    const w = brakingOnly && zone === 0 ? 0 : halfWidth;
    positions.set([cxp + nx * w, y, cyp + ny * w], i * 6);
    positions.set([cxp - nx * w, y, cyp - ny * w], i * 6 + 3);
    col.set(ZONE_COLORS[zone] ?? "#2fbf71");
    colors.set([col.r, col.g, col.b], i * 6);
    colors.set([col.r, col.g, col.b], i * 6 + 3);
    const j = (i + 1) % n;
    indices.push(i * 2, j * 2, i * 2 + 1, i * 2 + 1, j * 2, j * 2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

const _qYaw = new THREE.Quaternion();
const _qPitch = new THREE.Quaternion();
const _qRoll = new THREE.Quaternion();
const _axisY = new THREE.Vector3(0, 1, 0);
const _axisZ = new THREE.Vector3(0, 0, 1);
const _axisX = new THREE.Vector3(1, 0, 0);
/** Yaw (heading) then pitch (hill grade, nose up = +) then roll (lean). */
function orientCar(group: THREE.Group, heading: number, pitch: number, roll: number) {
  _qYaw.setFromAxisAngle(_axisY, -heading);
  _qPitch.setFromAxisAngle(_axisZ, pitch);
  _qRoll.setFromAxisAngle(_axisX, roll);
  group.quaternion.copy(_qYaw).multiply(_qPitch).multiply(_qRoll);
}

const SKY: Record<TimeOfDay, { bg: string; fog: [number, number]; hemi: number; sun: number; sunColor: string; exposure: number }> = {
  // Fog starts far enough out that the hill ring + tree line read as
  // hazed distance instead of a hard horizon cut.
  day: { bg: "#7fb2dd", fog: [270, 1550], hemi: 0.94, sun: 2.75, sunColor: "#fff2dd", exposure: 1.08 },
  sunset: { bg: "#3a2b3d", fog: [240, 1300], hemi: 0.54, sun: 1.7, sunColor: "#ff9a4d", exposure: 1.06 },
  night: { bg: "#070a12", fog: [240, 1250], hemi: 0.32, sun: 0.4, sunColor: "#bcd2ff", exposure: 1.1 },
};

// ---- Per-circuit scenery themes (2026-12-25) ----
// Ko Han: every circuit looked the same. Identity is keyed off the
// outline id / circuit name the caller already passes in geom (no
// new required props): terrain colours + relief, vegetation type and
// density, building style/density, water, a landmark, sky/fog tint
// and floodlight strength all change per circuit group. Everything
// is generic (harbour, ferris wheel, hangars, dunes...) — no logos,
// trademarks or copied architecture. Placement still goes through
// the existing clearance checks (>= 20 m buildings/trees, >= 19 m
// stands), so themes never put anything on the track.
export type CircuitThemeId =
  | "harbour" | "marina-city" | "neon-street" | "street" | "forest-hills"
  | "airfield" | "ferris" | "park" | "desert" | "desert-marina" | "corniche"
  | "dunes" | "cactus" | "warm-city" | "tropical" | "lakeside" | "miami"
  | "mountain" | "coastal" | "dry-hills" | "generic" | "generic-dry" | "generic-lush";

interface CircuitTheme {
  id: CircuitThemeId;
  /** ground texture: base, speckles, blade strokes, worn patches */
  grassBase: string; grassSpeck: string[]; grassBlade: [string, string]; grassWorn: string;
  /** vertex-colour multipliers over the ground texture */
  ground: { dark: [number, number, number]; light: [number, number, number]; dry: [number, number, number];
    hill: [number, number, number]; meadow: [number, number, number]; rock: [number, number, number];
    dip: [number, number, number]; apron: [number, number, number] };
  moundAmp: number; hillAmp: number; hillStart: number;
  treeDensity: number; pineShare: number; oakShare: number; treeH: number;
  treeOff: [number, number]; canopy: string[]; glbTint: string[];
  leafDark: string; leafGreen: string;
  bushMul: number; rockMul: number; hedge: boolean; hedgeCols: string[];
  tuftMul: number; tuftTint: string[]; patchCols: string[]; stripCols: string[];
  skylineMul: number; skylineR: [number, number]; skylineH: [number, number];
  skylinePalette: string[]; skylineMinDist: number; skylineGlow: number;
  hillTreeMul: number; hillTreeCols: string[];
  /** dense trackside buildings (street circuits); null = none */
  nearBuildings: { stepM: number; h: [number, number]; palette: string[] } | null;
  water: { color: string; boats: number } | null;
  landmark: "ferris" | "hangars" | "banking" | "dunes" | "none";
  palms: number; cactus: boolean;
  floodCount: number; floodH: number; floodGlow: number;
  skyTop: string; skyHorizon: string; fogDay: string; hemiGround: string;
  kerb: string; runoffTint: string; paintedTint: string; skirtTint: string;
  hoardPalette: string[];
}

const THEME_BASE: CircuitTheme = {
  id: "generic",
  grassBase: "#3a5c31",
  grassSpeck: ["#446a39", "#33552d", "#4d753f", "#3a6034", "#557f45", "#2e4f2a"],
  grassBlade: ["rgba(96,140,74,0.5)", "rgba(38,66,34,0.55)"],
  grassWorn: "rgba(122,110,72,0.10)",
  ground: {
    dark: [0.74, 0.86, 0.7], light: [1.06, 1.04, 0.9], dry: [1.14, 1.02, 0.72],
    hill: [0.58, 0.76, 0.72], meadow: [1.1, 1.08, 0.78], rock: [0.82, 0.8, 0.76],
    dip: [0.66, 0.8, 0.66], apron: [0.94, 1.0, 0.88],
  },
  moundAmp: 6.5, hillAmp: 1, hillStart: 0.8,
  treeDensity: 1, pineShare: 0.46, oakShare: 0.34, treeH: 1,
  treeOff: [30, 130],
  canopy: ["#3c6b38", "#2f5c33", "#4a7a3c", "#5d8438", "#35663a", "#6b8a3c"],
  glbTint: ["#ffffff", "#e8f2e2", "#d4e6cc", "#cfe0c2", "#e2ecc8", "#f4ecd8", "#e8d8b0"],
  leafDark: "#2f6636", leafGreen: "#478a3e",
  bushMul: 1, rockMul: 1, hedge: true,
  hedgeCols: ["#2e5c30", "#356636", "#2a522c", "#3d7038"],
  tuftMul: 1, tuftTint: ["#ffffff", "#d8ecc8", "#b8d8a0", "#e8e0b8", "#c8e8c0", "#f0e6c8"],
  patchCols: ["#2c4f2a", "#5d7a38", "#7a7a48", "#3a6034", "#8a7a52", "#6b8a3c", "#97855f"],
  stripCols: ["#2c4f2a", "#7a9a52", "#5d7a38", "#a8a468"],
  skylineMul: 1, skylineR: [0.92, 1.3], skylineH: [16, 58],
  skylinePalette: ["#ffffff", "#d8dee8", "#c4cddc", "#e6ddce", "#bcc8d8", "#d0d4da"],
  skylineMinDist: 150, skylineGlow: 1,
  hillTreeMul: 1, hillTreeCols: ["#2c5231", "#355e36", "#274a30", "#3f6b3a"],
  nearBuildings: null, water: null, landmark: "none",
  palms: 0, cactus: false,
  floodCount: 28, floodH: 15, floodGlow: 1,
  skyTop: "#4f86bd", skyHorizon: "#d7e5f0", fogDay: "#9fc3e2", hemiGround: "#3d4f36",
  kerb: "#c8102e", runoffTint: "#ffffff", paintedTint: "#ffffff", skirtTint: "#b9c4ae",
  hoardPalette: ["#ffffff", "#e8b4b0", "#a9c6e8", "#f2d492", "#a8d8c8", "#d8d5cc", "#f0c8a0", "#b8c4e0"],
};

const SAND: Partial<CircuitTheme> = {
  grassBase: "#c2a878",
  grassSpeck: ["#cdb287", "#b39a68", "#d8c096", "#a98f5e", "#e2cca4", "#9c8455"],
  grassBlade: ["rgba(150,128,84,0.45)", "rgba(120,100,62,0.5)"] as [string, string],
  grassWorn: "rgba(160,138,96,0.16)",
  ground: {
    dark: [0.92, 0.88, 0.78], light: [1.08, 1.04, 0.92], dry: [1.14, 1.06, 0.86],
    hill: [0.98, 0.9, 0.74], meadow: [1.06, 1.0, 0.84], rock: [0.9, 0.84, 0.74],
    dip: [0.88, 0.84, 0.72], apron: [1.02, 0.98, 0.88],
  },
  canopy: ["#6b7a42", "#5d6e3a", "#7a8448", "#66743e"],
  glbTint: ["#e8e0c0", "#dcd2ac", "#efe6c8", "#d4c69c"],
  leafDark: "#55663a", leafGreen: "#6d7f44",
  hedge: false,
  tuftTint: ["#e8dcb4", "#dcc898", "#f0e4c0", "#cdb884"],
  patchCols: ["#b39a68", "#cdb287", "#a98f5e", "#d8c096", "#9c8455"],
  stripCols: ["#bfa678", "#d3ba8a", "#a98f5e", "#e0c89c"],
  skirtTint: "#d8c8a4", runoffTint: "#e8d8b0", paintedTint: "#d8e2d8",
};
const URBAN: Partial<CircuitTheme> = {
  grassBase: "#46543e",
  grassSpeck: ["#50604a", "#3e4c38", "#5a6a50", "#46543e", "#64745a", "#384434"],
  grassBlade: ["rgba(110,128,96,0.45)", "rgba(52,64,48,0.5)"] as [string, string],
  grassWorn: "rgba(110,104,88,0.14)",
  ground: {
    dark: [0.8, 0.86, 0.78], light: [1.02, 1.02, 0.94], dry: [1.08, 1.02, 0.86],
    hill: [0.72, 0.8, 0.78], meadow: [1.04, 1.04, 0.9], rock: [0.86, 0.86, 0.84],
    dip: [0.74, 0.82, 0.76], apron: [0.96, 1.0, 0.92],
  },
  skirtTint: "#a8b09c", paintedTint: "#cfd8dc",
};
const LUSH: Partial<CircuitTheme> = {
  grassBase: "#2f5c2e",
  grassSpeck: ["#3a6e36", "#28502a", "#47803e", "#326233", "#528c44", "#234826"],
  grassBlade: ["rgba(84,140,70,0.55)", "rgba(30,62,32,0.55)"] as [string, string],
  canopy: ["#2e6634", "#245c2e", "#3a7a3c", "#2f6e3a", "#478544", "#356e34"],
  leafDark: "#265c30", leafGreen: "#3c7f3a",
};

const THEMES: Record<CircuitThemeId, CircuitTheme> = {
  generic: { ...THEME_BASE },
  "generic-dry": {
    ...THEME_BASE, id: "generic-dry",
    grassBase: "#5c6636",
    grassSpeck: ["#6b753e", "#4e5a30", "#7a8448", "#5c6636", "#8a9252", "#46522c"],
    canopy: ["#5d7038", "#4e6332", "#6b7f3e", "#7a8a44"],
    treeDensity: 0.75, moundAmp: 8, skyTop: "#5a8fc0", skyHorizon: "#e2e2cc",
    fogDay: "#b4c8d4", hemiGround: "#4c4f34", skirtTint: "#c0c09c",
  },
  "generic-lush": {
    ...THEME_BASE, ...LUSH, id: "generic-lush",
    treeDensity: 1.25, pineShare: 0.3, oakShare: 0.45, moundAmp: 8,
    fogDay: "#a8c4c8", skyHorizon: "#dcead8",
  },
  harbour: {
    ...THEME_BASE, ...URBAN, id: "harbour",
    moundAmp: 3, hillAmp: 0.55, hillStart: 0.95,
    treeDensity: 0.32, pineShare: 0.2, oakShare: 0.5, treeH: 0.8, treeOff: [24, 70],
    bushMul: 0.4, rockMul: 0.3, hedge: false, tuftMul: 0.25,
    skylineMul: 1.5, skylineR: [0.6, 0.95], skylineH: [22, 62], skylineMinDist: 80,
    skylinePalette: ["#f2e4cc", "#e8d4b4", "#f6ecd8", "#e0c8a8", "#efe0c4", "#dcc4a0"],
    hillTreeMul: 0.35,
    nearBuildings: { stepM: 26, h: [17, 40], palette: ["#f4e8d0", "#ecd8b8", "#f8f0dc", "#e4cba6", "#f0dec0", "#e8d0ac"] },
    water: { color: "#1d6f8a", boats: 30 },
    palms: 26, floodCount: 20, floodH: 13,
    skyTop: "#3f83c4", skyHorizon: "#d8ecf2", fogDay: "#a8cadd", hemiGround: "#44503e",
    hoardPalette: ["#ffffff", "#f2d492", "#a9c6e8", "#e8b4b0", "#d8d5cc", "#f0c8a0"],
  },
  "marina-city": {
    ...THEME_BASE, ...URBAN, id: "marina-city",
    moundAmp: 2.5, hillAmp: 0.4, hillStart: 1.0,
    treeDensity: 0.45, pineShare: 0.1, oakShare: 0.55, treeOff: [24, 80],
    bushMul: 0.6, rockMul: 0.2, hedge: true, tuftMul: 0.4,
    skylineMul: 1.7, skylineR: [0.55, 0.95], skylineH: [38, 105], skylineMinDist: 85,
    skylinePalette: ["#dfe8f2", "#c8d6e6", "#eef2f6", "#b8cadd", "#d4e0ee"],
    skylineGlow: 1.9, hillTreeMul: 0.15,
    nearBuildings: { stepM: 30, h: [34, 86], palette: ["#e2eaf2", "#ccd9e8", "#f0f3f6", "#bccfe2", "#d8e4f0"] },
    water: { color: "#175d78", boats: 16 },
    palms: 34, floodCount: 40, floodH: 17, floodGlow: 1.7,
    skyTop: "#4a84bc", skyHorizon: "#d4e6ee", fogDay: "#a4c2d4", hemiGround: "#3c4a42",
    kerb: "#1d7a8c",
  },
  "neon-street": {
    ...THEME_BASE, ...SAND, id: "neon-street",
    moundAmp: 3, hillAmp: 0.5, hillStart: 1.0,
    treeDensity: 0.22, pineShare: 0.15, oakShare: 0.4, treeOff: [24, 70],
    bushMul: 0.35, rockMul: 0.4, tuftMul: 0.2,
    skylineMul: 1.6, skylineR: [0.55, 0.95], skylineH: [34, 95], skylineMinDist: 85,
    skylinePalette: ["#e8d8e2", "#d4c4dc", "#f2e4d4", "#c4d2e4", "#e6d4c2"],
    skylineGlow: 2.1, hillTreeMul: 0.1,
    nearBuildings: { stepM: 30, h: [28, 74], palette: ["#ecdce4", "#d8cce0", "#f4e8d8", "#ccd8ea", "#e8d8c4"] },
    palms: 30, floodCount: 40, floodH: 17, floodGlow: 1.8,
    skyTop: "#5a8cc0", skyHorizon: "#ecdcc4", fogDay: "#c0c4c8", hemiGround: "#50483a",
  },
  street: {
    ...THEME_BASE, ...URBAN, id: "street",
    moundAmp: 3.5, hillAmp: 0.55, hillStart: 0.95,
    treeDensity: 0.4, pineShare: 0.25, oakShare: 0.45, treeOff: [24, 80],
    bushMul: 0.5, rockMul: 0.3, tuftMul: 0.35,
    skylineMul: 1.45, skylineR: [0.6, 1.0], skylineH: [26, 72], skylineMinDist: 85,
    skylineGlow: 1.4, hillTreeMul: 0.25,
    nearBuildings: { stepM: 28, h: [22, 58], palette: ["#e8e2d4", "#d8d4c8", "#f0ead8", "#ccd4dc", "#e2d8c2"] },
    floodCount: 34, floodH: 16, floodGlow: 1.3,
    fogDay: "#aebfcc", hemiGround: "#424c40",
  },
  "forest-hills": {
    ...THEME_BASE, ...LUSH, id: "forest-hills",
    moundAmp: 11, hillAmp: 1.7, hillStart: 0.68,
    treeDensity: 1.55, pineShare: 0.72, oakShare: 0.16, treeH: 1.22, treeOff: [26, 150],
    bushMul: 1.2, rockMul: 1.3, tuftMul: 1.1,
    skylineMul: 0.22, skylineR: [1.15, 1.5], skylineH: [12, 30], skylineMinDist: 220,
    hillTreeMul: 1.7, hillTreeCols: ["#22482a", "#2c5231", "#1e4028", "#355e36"],
    floodCount: 20, floodH: 14,
    skyTop: "#4a7cae", skyHorizon: "#cfded2", fogDay: "#9cb8b0", hemiGround: "#2e4630",
    skirtTint: "#9cb294",
  },
  airfield: {
    ...THEME_BASE, id: "airfield",
    grassBase: "#4a6638",
    grassSpeck: ["#567442", "#3f5a32", "#62804a", "#4a6638", "#6e8c52", "#38502c"],
    moundAmp: 1.6, hillAmp: 0.22, hillStart: 1.15,
    treeDensity: 0.42, pineShare: 0.3, oakShare: 0.45, treeH: 0.85, treeOff: [40, 150],
    bushMul: 0.6, rockMul: 0.3, hedge: true, tuftMul: 0.8,
    skylineMul: 0.3, skylineR: [1.15, 1.5], skylineH: [10, 26], skylineMinDist: 240,
    hillTreeMul: 0.25, landmark: "hangars",
    floodCount: 22, floodH: 14,
    skyTop: "#5589ba", skyHorizon: "#dde6ea", fogDay: "#aec6d4", hemiGround: "#42523a",
  },
  ferris: {
    ...THEME_BASE, id: "ferris",
    moundAmp: 7, hillAmp: 0.9, hillStart: 0.85,
    treeDensity: 0.95, pineShare: 0.35, oakShare: 0.4, treeOff: [28, 130],
    skylineMul: 0.55, skylineR: [0.95, 1.3], skylineH: [14, 38], skylineMinDist: 170,
    hillTreeMul: 0.9, landmark: "ferris",
    skyTop: "#4c88c2", skyHorizon: "#dceaee", fogDay: "#a6c4d8",
  },
  park: {
    ...THEME_BASE, ...LUSH, id: "park",
    moundAmp: 5, hillAmp: 0.7, hillStart: 0.9,
    treeDensity: 1.35, pineShare: 0.18, oakShare: 0.62, treeH: 1.38, treeOff: [26, 140],
    bushMul: 1.1, rockMul: 0.5, tuftMul: 1.1,
    skylineMul: 0.35, skylineR: [1.05, 1.4], skylineH: [14, 36], skylineMinDist: 200,
    hillTreeMul: 1.1, landmark: "banking",
    skyTop: "#4c86ba", skyHorizon: "#d8e8da", fogDay: "#a2c0b2", hemiGround: "#33492f",
  },
  desert: {
    ...THEME_BASE, ...SAND, id: "desert",
    moundAmp: 4.5, hillAmp: 0.65, hillStart: 0.95,
    treeDensity: 0.14, pineShare: 0.1, oakShare: 0.3, treeH: 0.75, treeOff: [34, 140],
    bushMul: 0.35, rockMul: 1.6, tuftMul: 0.18,
    skylineMul: 0.5, skylineR: [0.95, 1.35], skylineH: [14, 44], skylineMinDist: 190,
    skylinePalette: ["#efe2c8", "#e2d2ae", "#f6ecd6", "#d8c49c"],
    skylineGlow: 1.5, hillTreeMul: 0.06,
    palms: 42, floodCount: 42, floodH: 19, floodGlow: 1.8,
    skyTop: "#5d94c6", skyHorizon: "#f0e2c2", fogDay: "#c8c2ac", hemiGround: "#6a5c40",
    kerb: "#1d8a8c",
    hoardPalette: ["#ffffff", "#f2d492", "#a8d8c8", "#e8b4b0", "#d8d5cc", "#f0c8a0"],
  },
  "desert-marina": {
    ...THEME_BASE, ...SAND, id: "desert-marina",
    moundAmp: 3, hillAmp: 0.45, hillStart: 1.0,
    treeDensity: 0.2, pineShare: 0.1, oakShare: 0.35, treeH: 0.8, treeOff: [28, 110],
    bushMul: 0.5, rockMul: 0.8, tuftMul: 0.25,
    skylineMul: 1.0, skylineR: [0.7, 1.1], skylineH: [24, 66], skylineMinDist: 120,
    skylinePalette: ["#f0e6d2", "#dfe6ea", "#f6efe0", "#ccd8de"],
    skylineGlow: 1.7, hillTreeMul: 0.08,
    nearBuildings: { stepM: 42, h: [16, 42], palette: ["#f2ead8", "#e2e8ea", "#f8f2e2", "#d2dee2"] },
    water: { color: "#1a6f8c", boats: 18 },
    palms: 48, floodCount: 42, floodH: 19, floodGlow: 1.8,
    skyTop: "#548fc4", skyHorizon: "#eee4c6", fogDay: "#bcc4b2", hemiGround: "#5f5a42",
    kerb: "#1d8a8c",
  },
  corniche: {
    ...THEME_BASE, ...SAND, ...URBAN, id: "corniche",
    grassBase: "#8a8a72",
    grassSpeck: ["#97977e", "#7a7a64", "#a4a48c", "#8a8a72", "#b0ae96", "#6e6e5a"],
    moundAmp: 2.5, hillAmp: 0.4, hillStart: 1.0,
    treeDensity: 0.25, pineShare: 0.1, oakShare: 0.4, treeOff: [26, 90],
    bushMul: 0.4, rockMul: 0.4, hedge: false, tuftMul: 0.2,
    skylineMul: 1.35, skylineR: [0.6, 1.0], skylineH: [30, 84], skylineMinDist: 90,
    skylineGlow: 1.8, hillTreeMul: 0.08,
    nearBuildings: { stepM: 34, h: [24, 64], palette: ["#f0e8d8", "#e0dccc", "#f6f0e0", "#d4dde2"] },
    water: { color: "#1a7290", boats: 12 },
    palms: 40, floodCount: 42, floodH: 18, floodGlow: 1.8,
    skyTop: "#548fc2", skyHorizon: "#ece0c4", fogDay: "#b8c2ba", hemiGround: "#55584a",
  },
  dunes: {
    ...THEME_BASE, id: "dunes",
    grassBase: "#7a7f52",
    grassSpeck: ["#8a8f5e", "#6b7046", "#9a9c6c", "#7a7f52", "#aab078", "#5e633e"],
    grassBlade: ["rgba(150,152,104,0.5)", "rgba(96,100,64,0.5)"],
    grassWorn: "rgba(196,178,132,0.22)",
    ground: {
      dark: [0.94, 0.96, 0.8], light: [1.1, 1.08, 0.9], dry: [1.16, 1.1, 0.84],
      hill: [1.04, 1.02, 0.84], meadow: [1.1, 1.08, 0.86], rock: [0.98, 0.94, 0.82],
      dip: [0.9, 0.94, 0.8], apron: [1.0, 1.02, 0.9],
    },
    moundAmp: 5.5, hillAmp: 0.4, hillStart: 1.05,
    treeDensity: 0.38, pineShare: 0.62, oakShare: 0.15, treeH: 0.8, treeOff: [30, 120],
    canopy: ["#4a6638", "#3e5c32", "#567242", "#446038"],
    bushMul: 0.7, rockMul: 0.3, hedge: false, tuftMul: 0.7,
    tuftTint: ["#e6e0b8", "#d8dcae", "#f0eac4", "#cdd2a0"],
    patchCols: ["#c9b586", "#b7a26e", "#d8c69a", "#8a8f5e", "#a89a6c"],
    stripCols: ["#c9b586", "#9a9c6c", "#d8c69a", "#7a7f52"],
    skylineMul: 0.55, skylineR: [0.85, 1.2], skylineH: [14, 38], skylineMinDist: 140,
    hillTreeMul: 0.3, landmark: "dunes",
    nearBuildings: { stepM: 52, h: [10, 24], palette: ["#f0e6d2", "#e4d8c0", "#f6efe0", "#dccbb0"] },
    water: { color: "#2a6f8e", boats: 8 },
    floodCount: 24, floodH: 15,
    skyTop: "#4f88ba", skyHorizon: "#e2e8e2", fogDay: "#b2c4c2", hemiGround: "#565a42",
    skirtTint: "#c4c09a", runoffTint: "#e4d4a8",
  },
  cactus: {
    ...THEME_BASE, id: "cactus",
    grassBase: "#6b6e3e",
    grassSpeck: ["#7a7d48", "#5c6034", "#8a8c54", "#6b6e3e", "#989a60", "#4e5230"],
    grassBlade: ["rgba(150,150,96,0.45)", "rgba(84,86,52,0.5)"],
    grassWorn: "rgba(170,146,100,0.18)",
    moundAmp: 8, hillAmp: 0.85, hillStart: 0.85,
    treeDensity: 0.45, pineShare: 0.2, oakShare: 0.55, treeH: 0.85, treeOff: [32, 140],
    canopy: ["#5d7038", "#4e6332", "#6b7f3e", "#7a8a44"],
    glbTint: ["#e4e4c2", "#d8dcb2", "#ececc8", "#ccd2a2"],
    bushMul: 0.7, rockMul: 1.5, hedge: false, tuftMul: 0.45,
    patchCols: ["#8a7a52", "#a3916b", "#6b6e3e", "#97855f", "#7a7a48"],
    skylineMul: 0.6, skylineR: [0.95, 1.3], skylineH: [16, 48], skylineMinDist: 180,
    hillTreeMul: 0.4, cactus: true,
    skyTop: "#5790c2", skyHorizon: "#ece2c4", fogDay: "#b8c4b4", hemiGround: "#54543a",
    skirtTint: "#bcbc94", runoffTint: "#e0d0a4", paintedTint: "#d8e0ce",
  },
  "warm-city": {
    ...THEME_BASE, ...URBAN, id: "warm-city",
    moundAmp: 4, hillAmp: 0.6, hillStart: 0.95,
    treeDensity: 0.65, pineShare: 0.25, oakShare: 0.5, treeOff: [26, 100],
    bushMul: 0.7, rockMul: 0.4, tuftMul: 0.5,
    skylineMul: 1.3, skylineR: [0.62, 1.0], skylineH: [24, 68], skylineMinDist: 95,
    skylinePalette: ["#f2dfc2", "#e6cba4", "#f6ead2", "#dcb98e", "#ecd8b8"],
    skylineGlow: 1.35, hillTreeMul: 0.3,
    nearBuildings: { stepM: 32, h: [15, 40], palette: ["#f4e2c4", "#eaccA2", "#f8eed6", "#e0bc8c", "#eed6ae"] },
    palms: 18, floodCount: 32, floodH: 16, floodGlow: 1.25,
    skyTop: "#4f8abe", skyHorizon: "#f0e2c8", fogDay: "#b4c2bc", hemiGround: "#4c4c3c",
    hoardPalette: ["#ffffff", "#f2c492", "#e8a8a0", "#a8d8c8", "#f2d492", "#d8d5cc"],
  },
  tropical: {
    ...THEME_BASE, ...LUSH, id: "tropical",
    moundAmp: 9, hillAmp: 1.15, hillStart: 0.78,
    treeDensity: 1.45, pineShare: 0.14, oakShare: 0.6, treeH: 1.18, treeOff: [26, 145],
    bushMul: 1.3, rockMul: 0.7, tuftMul: 1.15,
    skylineMul: 0.85, skylineR: [0.8, 1.2], skylineH: [20, 58], skylineMinDist: 140,
    hillTreeMul: 1.4, palms: 30,
    skyTop: "#4382bc", skyHorizon: "#d4eadc", fogDay: "#9ec2bc", hemiGround: "#2e4a32",
  },
  lakeside: {
    ...THEME_BASE, id: "lakeside",
    moundAmp: 4.5, hillAmp: 0.6, hillStart: 0.95,
    treeDensity: 0.95, pineShare: 0.28, oakShare: 0.5, treeOff: [26, 120],
    bushMul: 0.9, rockMul: 0.4,
    skylineMul: 1.35, skylineR: [0.62, 1.0], skylineH: [28, 80], skylineMinDist: 95,
    skylineGlow: 1.45, hillTreeMul: 0.45,
    water: { color: "#226f8c", boats: 14 },
    floodCount: 30, floodH: 16, floodGlow: 1.2,
    skyTop: "#4a86bc", skyHorizon: "#d8eaf0", fogDay: "#a6c2d2", hemiGround: "#3a4c3c",
  },
  miami: {
    ...THEME_BASE, ...URBAN, id: "miami",
    moundAmp: 2.5, hillAmp: 0.35, hillStart: 1.05,
    treeDensity: 0.4, pineShare: 0.08, oakShare: 0.5, treeOff: [26, 90],
    bushMul: 0.6, rockMul: 0.2, tuftMul: 0.4,
    skylineMul: 1.5, skylineR: [0.58, 0.98], skylineH: [34, 92], skylineMinDist: 90,
    skylinePalette: ["#f2e8e2", "#e2d8dc", "#f8f0e8", "#d2dde2", "#ecdcd2"],
    skylineGlow: 1.7, hillTreeMul: 0.12,
    nearBuildings: { stepM: 38, h: [22, 62], palette: ["#f4eae2", "#e6d8da", "#faf2e8", "#d6e0e4"] },
    water: { color: "#1e7a96", boats: 18 },
    palms: 52, floodCount: 36, floodH: 17, floodGlow: 1.5,
    skyTop: "#4486c2", skyHorizon: "#e2ecdc", fogDay: "#aec6c6", hemiGround: "#44503e",
    kerb: "#1d9a9c",
  },
  mountain: {
    ...THEME_BASE, ...LUSH, id: "mountain",
    moundAmp: 10, hillAmp: 1.9, hillStart: 0.62,
    treeDensity: 1.2, pineShare: 0.6, oakShare: 0.25, treeH: 1.15, treeOff: [28, 145],
    bushMul: 1.0, rockMul: 1.7, tuftMul: 1.0,
    skylineMul: 0.18, skylineR: [1.2, 1.55], skylineH: [10, 28], skylineMinDist: 240,
    hillTreeMul: 1.8, hillTreeCols: ["#264a2e", "#2c5231", "#214228", "#355e36"],
    floodCount: 20, floodH: 14,
    skyTop: "#4a7fb2", skyHorizon: "#d2e0e4", fogDay: "#9eb6c0", hemiGround: "#304636",
  },
  coastal: {
    ...THEME_BASE, id: "coastal",
    moundAmp: 5, hillAmp: 0.75, hillStart: 0.9,
    treeDensity: 0.8, pineShare: 0.4, oakShare: 0.4, treeOff: [28, 125],
    skylineMul: 0.8, skylineR: [0.8, 1.2], skylineH: [18, 52], skylineMinDist: 140,
    hillTreeMul: 0.7,
    water: { color: "#24708e", boats: 10 },
    palms: 14,
    skyTop: "#4c88bc", skyHorizon: "#dcebf0", fogDay: "#a8c4d0",
  },
  "dry-hills": {
    ...THEME_BASE, id: "dry-hills",
    grassBase: "#5f6a38",
    grassSpeck: ["#6e7a42", "#525e30", "#7d8a4c", "#5f6a38", "#8c9860", "#46522a"],
    moundAmp: 9, hillAmp: 1.25, hillStart: 0.75,
    treeDensity: 0.7, pineShare: 0.45, oakShare: 0.3, treeOff: [30, 140],
    canopy: ["#556e36", "#48622e", "#637c3e", "#708648"],
    bushMul: 0.9, rockMul: 1.4, hedge: false, tuftMul: 0.7,
    skylineMul: 0.35, skylineR: [1.05, 1.4], skylineH: [12, 34], skylineMinDist: 200,
    hillTreeMul: 0.8,
    skyTop: "#548cba", skyHorizon: "#e6e4c8", fogDay: "#b2c0b2", hemiGround: "#484e34",
    skirtTint: "#b4ba92",
  },
};

/** Theme for a circuit, by outline id first, then name keywords.
 *  Unknown circuits get one of three generic palettes (hashed from
 *  the name) so even they do not all match. */
export function circuitThemeFor(name: string, outlineId?: string): CircuitTheme {
  const key = `${outlineId ?? ""} ${name}`
    .toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const has = (...words: string[]) => words.some((w) => key.includes(w));
  let id: CircuitThemeId;
  if (has("mc-1929", "monaco")) id = "harbour";
  else if (has("sg-2008", "marina bay", "singapore")) id = "marina-city";
  else if (has("us-2023", "las vegas", "vegas")) id = "neon-street";
  else if (has("be-1925", "spa", "francorchamps", "de-1927", "nurburgring", "de-1932", "hockenheim", "us-1956", "watkins")) id = "forest-hills";
  else if (has("gb-1948", "silverstone")) id = "airfield";
  else if (has("jp-1962", "suzuka")) id = "ferris";
  else if (has("it-1922", "monza")) id = "park";
  else if (has("ae-2009", "yas marina", "abu dhabi")) id = "desert-marina";
  else if (has("sa-2021", "jeddah", "corniche")) id = "corniche";
  else if (has("bh-2002", "bahrain", "qa-2004", "losail", "qatar")) id = "desert";
  else if (has("nl-1948", "zandvoort")) id = "dunes";
  else if (has("us-2012", "americas", "austin")) id = "cactus";
  else if (has("mx-1962", "rodriguez", "mexico")) id = "warm-city";
  else if (has("br-1940", "interlagos", "carlos pace", "my-1999", "sepang", "br-1977", "jacarepagua", "nelson piquet")) id = "tropical";
  else if (has("us-2022", "miami")) id = "miami";
  else if (has("au-1953", "albert park", "ca-1978", "villeneuve", "montreal", "cn-2004", "shanghai")) id = "lakeside";
  else if (has("az-2016", "baku", "es-2026", "madring", "madrid")) id = "street";
  else if (has("at-1969", "red bull ring", "it-1914", "mugello", "pt-2008", "algarve", "portimao", "za-1961", "kyalami")) id = "mountain";
  else if (has("pt-1972", "estoril", "ru-2014", "sochi", "tr-2005", "istanbul")) id = "coastal";
  else if (has("hu-1986", "hungaroring", "fr-1969", "paul ricard", "es-1991", "catalunya", "barcelona")) id = "dry-hills";
  else if (has("it-1953", "imola", "enzo e dino")) id = "park";
  else if (has("us-1909", "indianapolis")) id = "airfield";
  else if (has("ar-1952", "galvez")) id = "warm-city";
  else {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    id = (["generic", "generic-dry", "generic-lush"] as CircuitThemeId[])[h % 3] as CircuitThemeId;
  }
  return THEMES[id];
}

export function Drive3D(props: Props) {
  const { geom, carRef, aiRef, ghostRef, lapClockRef } = props;
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(props);
  stateRef.current = props;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const qualityRaw = stateRef.current.quality ?? "auto";
    // Phone detection (Xiaomi 14 verdict 2026-12-25: driving + map not
    // good on real phone): coarse pointer + small short side.
    const isPhone = window.matchMedia?.("(pointer: coarse)").matches === true
      && Math.min(window.screen.width, window.screen.height) <= 820;
    // Thermal/battery (2026-12-25, Ko Han: phone heats after a short
    // session): fps is capped (30 phone / battery saver, 60
    // elsewhere), battery saver (default ON on phones) drops shadows
    // and particles, and the scaler only steps DOWN under sustained
    // low fps (never up on a phone / in battery saver). Sharpness
    // (2026-12-26 screenshot): 1.0x pixel ratio + no MSAA on a
    // ~2.4x-DPR phone panel read blurry/pixelated, so phones now
    // start at 1.35x WITH MSAA at the 30 fps cap (1.5x explicit
    // High non-saver, 1.15x Low); the thermal ladder steps ratio
    // down 1.35 -> 1.18 -> 1.03 -> 0.85 if fps sags, and fewer /
    // further-back near buildings + no shadow-casting walls,
    // hoardings or buildings offset the extra fill.
    const batterySaver = stateRef.current.batterySaver ?? isPhone;
    const quality0 = qualityRaw === "auto" && isPhone ? "medium" : qualityRaw;
    paintCheap = batterySaver && qualityRaw !== "high";
    // Shadows: off in battery saver (contact blob still grounds the
    // car) unless the user explicitly picked High, which keeps a low
    // 512px shadow; phone non-saver gets low 512px; desktop as before.
    const shadowsOn = quality0 !== "low" && (!batterySaver || qualityRaw === "high");
    const shadowMapPx = quality0 === "high" && !batterySaver && !isPhone ? 2048
      : quality0 === "medium" && !isPhone ? 1024 : 512;
    // 2026-12-27 (Ko Han: still not good + heats): saver/phone
    // ratio back to 1.35 WITH MSAA kept — 1.5 bought little
    // sharpness over 1.35+MSAA and cost ~23% more fill every
    // frame. Explicit High non-saver keeps 1.6. Thermal ladder
    // floor is 1.18 (never the old blurry 0.85-1.0 steps); deeper
    // levels cut shadows/emit/mirror instead of resolution.
    // Asphalt/kerb canvas textures stay 512 (already were).
    let pixelRatioCap = batterySaver || isPhone
      ? (quality0 === "low" ? 1.18 : quality0 === "high" && !batterySaver ? 1.6 : 1.35)
      : quality0 === "low" ? 1 : quality0 === "medium" ? 1.25 : quality0 === "high" ? 2 : 1.6;
    const pixelRatioBase = pixelRatioCap;
    const pixelRatioCeil = isPhone || batterySaver ? pixelRatioBase : 1.85;
    // Particle density scale (rain/spray/smoke/sparks pools + rates).
    const particleScale = batterySaver ? 0.25 : isPhone ? 0.5 : 1;
    const renderer = new THREE.WebGLRenderer({
      // MSAA on even in battery saver (30 fps cap pays for it): halo,
      // wheel and kerb edges were the pixelated part of the shot.
      antialias: quality0 !== "low",
      alpha: false,
      stencil: false,
      powerPreference: batterySaver ? "low-power" : "high-performance",
    });
    renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = shadowsOn;
    renderer.shadowMap.type = shadowMapPx >= 2048 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    // Slightly brighter on phone screens (outdoor/glare readability of
    // kerb/runoff edges) without washing desktop out.
    renderer.toneMappingExposure = isPhone ? 1.12 : 1.0;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    // Image-based lighting so clearcoat paint + carbon actually reflect
    // something (intensity per time-of-day in applySky).
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.5;
    const camera = new THREE.PerspectiveCamera(54, 1.6, 0.22, 2600);
    const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a2f26, 1.15);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
    sun.castShadow = shadowsOn;
    sun.shadow.mapSize.set(shadowMapPx, shadowMapPx);
    sun.shadow.radius = 2.5;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.045;
    const shadowSpan = shadowMapPx <= 512 ? 62 : quality0 === "medium" ? 78 : 105;
    sun.shadow.camera.left = -shadowSpan;
    sun.shadow.camera.right = shadowSpan;
    sun.shadow.camera.top = shadowSpan;
    sun.shadow.camera.bottom = -shadowSpan;
    sun.shadow.camera.far = 420;
    scene.add(sun);
    scene.add(sun.target);
    // Soft sky fill from the opposite side (no shadows) so the
    // shadow side of cars/buildings keeps readable detail instead
    // of going flat black; intensity per time of day in applySky.
    const fill = new THREE.DirectionalLight(0xcfe0f4, 0.3);
    fill.position.set(-140, 170, -110);
    scene.add(fill);
    const flood = new THREE.PointLight(0xcfe4ff, 0, 260, 1.4);
    scene.add(flood);

    // Per-circuit scenery theme + deterministic RNG seeded from the
    // circuit identity, so layouts differ between circuits as well
    // as colours/landmarks (the old fixed seed made every lap's
    // scenery fall in the same relative places).
    const theme = circuitThemeFor(geom.name, geom.outlineId);
    let seed = 1234567;
    for (let i = 0; i < geom.name.length; i++) {
      seed = (seed * 31 + geom.name.charCodeAt(i)) % 2147483648;
    }
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    const pts = geom.pts;
    const n = pts.length;
    const headingAt = (i: number) => {
      const a = pts[((i % n) + n) % n] as [number, number];
      const b = pts[(((i + 4) % n) + n) % n] as [number, number];
      return Math.atan2(b[1] - a[1], b[0] - a[0]);
    };
    const offsetPoint = (i: number, off: number): [number, number] => {
      const idx = ((i % n) + n) % n;
      const a = pts[idx] as [number, number];
      const h = headingAt(idx);
      return [a[0] - Math.sin(h) * off, a[1] + Math.cos(h) * off];
    };
    // Estimated elevation helpers (visual scale keeps banks drivable-
    // looking while hills still read clearly from the chase camera).
    // Compress big-relief circuits (Spa 102 m) so the visual bank is
    // ~16 m at most; small-relief tracks keep near-real height.
    const maxElev = Math.max(1, ...(geom.elevation ?? [0]));
    const ELEV_SCALE = Math.max(0.16, Math.min(0.62, 16 / maxElev));
    const heights = pts.map((_, i) => (geom.elevation?.[i] ?? 0) * ELEV_SCALE);
    const elevAtIdx = (i: number) => heights[((i % n) + n) % n] ?? 0;
    const elevAtArc = (arc: number) => {
      const pos = (((arc % 1) + 1) % 1) * n;
      const i = Math.floor(pos) % n;
      const j = (i + 1) % n;
      const f = pos - Math.floor(pos);
      return (heights[i] ?? 0) * (1 - f) + (heights[j] ?? 0) * f;
    };
    const gradeAtArc = (arc: number) => {
      const i = Math.floor((((arc % 1) + 1) % 1) * n) % n;
      return geom.grade?.[i] ?? 0;
    };
    // Ground height at a lateral distance from the centreline: full
    // track height on the runoff, sloping down the embankment skirt.
    const groundYAt = (i: number, dist: number) => {
      const h = elevAtIdx(i);
      if (h <= 0.05 || dist <= 12.5) return h;
      const spread = 12.5 + Math.min(26, h * 1.1);
      if (dist >= spread) return 0;
      return h * (1 - (dist - 12.5) / (spread - 12.5));
    };
    const elevAtXY = (x: number, y: number) => {
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < n; i += 3) {
        const p = pts[i] as [number, number];
        const d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
        if (d < bestD) { bestD = d; best = i; }
      }
      return heights[best] ?? 0;
    };

    // Distance to ANY centreline sample (spatial grid) — trackside
    // structures must never intrude on another part of the circuit
    // (hairpins/parallel legs) or hang over the racing surface.
    // Track half-width 7.5 m, kerb 8.55, painted runoff 11.1,
    // gravel 13.6, Armco wall 14.3 — scenery clears all of that.
    const gridCell = 25;
    const grid = new Map<string, [number, number][]>();
    for (const pt of pts) {
      const key = `${Math.floor(pt[0] / gridCell)},${Math.floor(pt[1] / gridCell)}`;
      const arr = grid.get(key) ?? [];
      arr.push(pt);
      grid.set(key, arr);
    }
    const minTrackDist = (x: number, y: number, cap: number): number => {
      let best = cap;
      const r = Math.ceil(cap / gridCell);
      const gx = Math.floor(x / gridCell), gy = Math.floor(y / gridCell);
      for (let i = gx - r; i <= gx + r; i++) {
        for (let j = gy - r; j <= gy + r; j++) {
          for (const pt of grid.get(`${i},${j}`) ?? []) {
            const d = Math.hypot(pt[0] - x, pt[1] - y);
            if (d < best) best = d;
          }
        }
      }
      return best;
    };
    // Sample a structure footprint (track-local frame at idx, centre
    // offset `off`, half-length along track, depth measured away from
    // the track from the centre) and require every sample to stay at
    // least minDist from every centreline point on the whole lap.
    const footprintClear = (idx: number, off: number, halfLen: number, depthNear: number, depthFar: number, minDist: number) => {
      const h = headingAt(idx);
      const [cx0, cy0] = offsetPoint(idx, off);
      const tx = Math.cos(h), ty = Math.sin(h);
      const nx = -Math.sin(h), ny = Math.cos(h);
      const sgn = off >= 0 ? 1 : -1;
      for (let a = -halfLen; a <= halfLen + 0.01; a += 4) {
        for (const d of [depthNear, (depthNear + depthFar) / 2, depthFar]) {
          const x = cx0 + tx * a + nx * sgn * d;
          const y = cy0 + ty * a + ny * sgn * d;
          if (minTrackDist(x, y, minDist) < minDist) return false;
        }
      }
      return true;
    };

    // Procedural textures: grass, asphalt, kerb stripes, runoff gravel
    const grassTex = canvasTexture((ctx, s) => {
      // Realistic turf: mown stripes + thousands of blade speckles,
      // dry patches and soil flecks (circuit is realistic; only the
      // car/driver are brick-built).
      ctx.fillStyle = theme.grassBase; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "rgba(255,255,235,0.055)" : "rgba(0,40,10,0.06)"; ctx.fillRect((i * s) / 8, 0, s / 8, s); }
      for (let i = 0; i < 26000; i++) {
        const x = rand() * s, y = rand() * s, l = 2 + rand() * 5;
        ctx.strokeStyle = ["rgba(20,70,25,0.5)","rgba(70,140,55,0.45)","rgba(130,175,80,0.35)","rgba(165,160,90,0.28)"][i % 4] as string;
        ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 2, y - l); ctx.stroke();
      }
      for (let i = 0; i < 900; i++) { ctx.fillStyle = "rgba(90,70,40,0.18)"; ctx.fillRect(rand() * s, rand() * s, 2, 1.5); }
    }, 150, 512);
    // Ribbon UVs: u runs along the lap, v across the road, so the
    // canvas x-axis is along-track and y-axis is across-track.
    const asphaltTex = canvasTexture((ctx, s) => {
      // Realistic asphalt: dark bitumen, aggregate stone speckle,
      // rubbered-in racing bands, tar seams, cracks and patching.
      ctx.fillStyle = "#33363c"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 70; i++) { ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.028)" : "rgba(0,0,0,0.05)"; ctx.beginPath(); ctx.ellipse(rand() * s, rand() * s, 30 + rand() * 90, 14 + rand() * 40, rand() * 3, 0, 7); ctx.fill(); }
      for (let i = 0; i < 30000; i++) {
        ctx.fillStyle = ["rgba(210,214,220,0.10)","rgba(140,146,155,0.12)","rgba(12,13,16,0.22)","rgba(95,98,105,0.14)"][i % 4] as string;
        ctx.fillRect(rand() * s, rand() * s, 1.6, 1.3);
      }
      for (const y0 of [0.24, 0.63]) {
        const grad = ctx.createLinearGradient(0, s * y0, 0, s * (y0 + 0.14));
        grad.addColorStop(0, "rgba(5,5,7,0)"); grad.addColorStop(0.5, "rgba(5,5,7,0.34)"); grad.addColorStop(1, "rgba(5,5,7,0)");
        ctx.fillStyle = grad; ctx.fillRect(0, s * y0, s, s * 0.14);
      }
      ctx.strokeStyle = "rgba(10,10,12,0.55)"; ctx.lineWidth = 3;
      for (const y of [0.08, 0.5, 0.92]) { ctx.beginPath(); ctx.moveTo(0, s * y); ctx.lineTo(s, s * y + (rand() - 0.5) * 8); ctx.stroke(); }
      ctx.lineWidth = 1.4; ctx.strokeStyle = "rgba(15,15,18,0.5)";
      for (let i = 0; i < 14; i++) { let x = rand() * s, y = rand() * s; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rand() - 0.3) * 36; y += (rand() - 0.5) * 22; ctx.lineTo(x, y); } ctx.stroke(); }
    }, 1, 512);
    // Asphalt normal map (2026-12-27, realistic-graphics layers
    // reference): procedural aggregate height -> tangent-space
    // normals. One 256px texture, no extra pass — phone-safe
    // subset of PBR (SSR/GI/volumetric/bloom post chains are not:
    // they cost full-screen passes and heat the phone).
    const asphaltNormalTex = canvasTexture((ctx, s) => {
      const img = ctx.createImageData(s, s);
      const h = new Float32Array(s * s);
      for (let i = 0; i < s * s; i++) h[i] = rand();
      for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
        const dx = (h[y * s + ((x + 1) % s)] ?? 0) - (h[y * s + ((x - 1 + s) % s)] ?? 0);
        const dy = (h[((y + 1) % s) * s + x] ?? 0) - (h[((y - 1 + s) % s) * s + x] ?? 0);
        const o = (y * s + x) * 4;
        img.data[o] = 128 - dx * 90;
        img.data[o + 1] = 128 - dy * 90;
        img.data[o + 2] = 235;
        img.data[o + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    }, 1, 256);
    asphaltNormalTex.colorSpace = THREE.NoColorSpace;
    // Ribbon stack note: only the outer ~12% of the painted-runoff
    // canvas (top + bottom strips) is visible beyond the kerb, and
    // only the outer ~6% of the kerb canvas beyond the asphalt — so
    // the detail below is concentrated in those edge strips.
    const paintedRunoffTex = canvasTexture((ctx, s) => {
      // Painted asphalt runoff: worn paint over aggregate, tyre scuffs.
      ctx.fillStyle = "#2e6b3e"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 16000; i++) { ctx.fillStyle = ["rgba(255,255,255,0.07)","rgba(0,0,0,0.14)","rgba(190,200,180,0.10)"][i % 3] as string; ctx.fillRect(rand() * s, rand() * s, 2, 1.6); }
      const strip = s * 0.125;
      for (const top of [true, false]) {
        const y0 = top ? 0 : s - strip;
        for (let i = 0; i < 22; i++) { ctx.strokeStyle = "rgba(15,15,17,0.35)"; ctx.lineWidth = 3 + rand() * 5; const x = rand() * s; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + (rand() - 0.5) * 70, y0 + strip); ctx.stroke(); }
        ctx.fillStyle = "rgba(240,238,228,0.95)"; ctx.fillRect(0, top ? 1 : s - 5, s, 4);
        ctx.fillStyle = "rgba(8,14,10,0.5)"; ctx.fillRect(0, top ? strip - 3 : s - strip, s, 3);
      }
    }, 1, 512);
    const kerbTex = canvasTexture((ctx, s) => {
      // Painted concrete kerb: red/white blocks, chipped + rubber-scuffed.
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "#e9e5da" : theme.kerb; ctx.fillRect((i * s) / 4, 0, s / 4, s);
        ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect((i * s) / 4, 0, s / 4, s * 0.05); ctx.fillRect((i * s) / 4, s * 0.95, s / 4, s * 0.05);
        ctx.fillStyle = "rgba(20,16,14,0.55)"; ctx.fillRect((i * s) / 4, 0, 4, s);
      }
      for (let i = 0; i < 9000; i++) { ctx.fillStyle = ["rgba(60,55,48,0.22)","rgba(255,255,255,0.16)","rgba(20,18,16,0.28)"][i % 3] as string; ctx.fillRect(rand() * s, rand() * s, 2.4, 1.8); }
      for (let i = 0; i < 30; i++) { ctx.strokeStyle = "rgba(18,17,18,0.42)"; ctx.lineWidth = 4 + rand() * 7; const x = rand() * s; ctx.beginPath(); ctx.moveTo(x, rand() > 0.5 ? 0 : s); ctx.lineTo(x + (rand() - 0.5) * 90, s / 2 + (rand() - 0.5) * s * 0.5); ctx.stroke(); }
    }, 1, 512);
    const gravelTex = canvasTexture((ctx, s) => {
      // Gravel trap: thousands of individual stones with shading.
      ctx.fillStyle = "#a68f66"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 15000; i++) {
        const x = rand() * s, y = rand() * s, r = 1.4 + rand() * 3.2;
        ctx.fillStyle = ["#c9b183","#b39b6e","#8f7a54","#d8c49a","#77644a"][i % 5] as string;
        ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.72, rand() * 3, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,250,230,0.25)"; ctx.fillRect(x - r * 0.4, y - r * 0.5, r * 0.7, 1.2);
      }
    }, 1, 512);
    // Realistic concrete for pit building / grandstand structure:
    // panel joints, formwork lines, weathering streaks, speckle.
    const envConcreteTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#cfc9ba"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 12000; i++) { ctx.fillStyle = ["rgba(90,84,70,0.14)","rgba(255,255,250,0.16)","rgba(60,56,48,0.10)"][i % 3] as string; ctx.fillRect(rand() * s, rand() * s, 2, 1.6); }
      ctx.strokeStyle = "rgba(80,74,62,0.55)"; ctx.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo((i * s) / 4, 0); ctx.lineTo((i * s) / 4, s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, (i * s) / 4); ctx.lineTo(s, (i * s) / 4); ctx.stroke(); }
      for (let i = 0; i < 26; i++) { const x = rand() * s; const g = ctx.createLinearGradient(0, 0, 0, s); g.addColorStop(0, "rgba(70,64,52,0.20)"); g.addColorStop(1, "rgba(70,64,52,0)"); ctx.fillStyle = g; ctx.fillRect(x, 0, 3 + rand() * 7, s * (0.3 + rand() * 0.7)); }
    }, 1, 512);
    // Track surfaces are seen at a grazing angle from cockpit/chase;
    // anisotropy 4 keeps kerb/asphalt detail from smearing away.
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    for (const t of [grassTex, asphaltTex, paintedRunoffTex, kerbTex, gravelTex, envConcreteTex]) {
      // Anisotropy 4 (2026-12-27 heat): 8/16 cost fill rate at
      // grazing angles for detail MSAA already resolves.
      t.anisotropy = Math.min(4, maxAniso);
    }
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    // Theme water (harbour / marina / lake / sea) and the airfield
    // runway are big flat rectangles searched around the circuit:
    // the whole rectangle must stay >= 20 m from every centreline
    // point (the existing building setback), so water/runway can
    // never lap over the track, runoff or barriers. Terrain is
    // flattened inside them (below) so mounds do not poke through.
    interface ThemeRect { cxr: number; cyr: number; ang: number; hw: number; hd: number }
    const rectSignedDist = (r: ThemeRect, x: number, y: number) => {
      const ca = Math.cos(r.ang), sa = Math.sin(r.ang);
      const dx = x - r.cxr, dy = y - r.cyr;
      const lx = Math.abs(dx * ca + dy * sa) - r.hw;
      const ly = Math.abs(-dx * sa + dy * ca) - r.hd;
      return Math.hypot(Math.max(lx, 0), Math.max(ly, 0)) + Math.min(Math.max(lx, ly), 0);
    };
    const findThemeRect = (hwF: number, hdF: number, distFs: number[]): ThemeRect | null => {
      let best: ThemeRect | null = null;
      let bestClear = -Infinity;
      for (const distF of distFs) {
        for (let k = 0; k < 24; k++) {
          const dir = (k / 24) * Math.PI * 2;
          const rect: ThemeRect = {
            cxr: cx + Math.cos(dir) * span * distF,
            cyr: cy + Math.sin(dir) * span * distF,
            ang: dir + Math.PI / 2, hw: span * hwF, hd: span * hdF,
          };
          let clear = Infinity;
          for (const pt of pts) {
            const d = rectSignedDist(rect, pt[0], pt[1]);
            if (d < clear) clear = d;
            if (clear < 20) break;
          }
          if (clear >= 20) return rect; // nearest placement that clears
          if (clear > bestClear) { bestClear = clear; best = rect; }
        }
      }
      return bestClear >= 20 ? best : null;
    };
    const waterRect = theme.water ? findThemeRect(0.85, 0.42, [0.58, 0.68, 0.8, 0.95, 1.12]) : null;
    const runwayRect = theme.landmark === "hangars" ? findThemeRect(0.62, 0.045, [0.72, 0.88, 1.05]) : null;
    const inWater = (x: number, y: number, pad = 0) =>
      waterRect !== null && rectSignedDist(waterRect, x, y) < pad;
    const inRunway = (x: number, y: number, pad = 0) =>
      runwayRect !== null && rectSignedDist(runwayRect, x, y) < pad;
    // Surrounding terrain: flat (and vertex-colour calm) anywhere near
    // the circuit so no scenery floats or sinks, gentle mounds beyond
    // ~65 m, and a hazed hill ring at the horizon. Vertex colours
    // break the grass texture tiling into large light/dry/dark patches.
    const smooth01 = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const terrainNoise = (x: number, y: number) =>
      0.5 + 0.28 * Math.sin(x * 0.0085 + Math.sin(y * 0.0062) * 2.1) * Math.cos(y * 0.0074 + Math.sin(x * 0.0051) * 1.7)
      + 0.22 * Math.sin(x * 0.021 + y * 0.017) * Math.cos(y * 0.019 - x * 0.013);
    const terrainH = (wx: number, wy: number, distTrack: number) => {
      const r = Math.hypot(wx - cx, wy - cy);
      const mounds = Math.pow(Math.max(0, terrainNoise(wx, wy)), 1.5) * theme.moundAmp * smooth01(65, 260, distTrack);
      const hills = smooth01(span * theme.hillStart, span * (theme.hillStart + 0.5), r)
        * (24 + terrainNoise(wx * 0.6 + 900, wy * 0.6) * 52) * theme.hillAmp * smooth01(90, 280, distTrack);
      let h = mounds + hills;
      // Flatten inside theme water (seabed below the water plane,
      // rising to a shoreline at the edge) and under the runway.
      if (waterRect) {
        const sd = rectSignedDist(waterRect, wx, wy);
        if (sd < 30) h = Math.min(h, -0.8 + smooth01(-18, 14, sd) * 2.2);
      }
      if (runwayRect) {
        const sd = rectSignedDist(runwayRect, wx, wy);
        if (sd < 26) h = Math.min(h, -0.25 + smooth01(-4, 24, sd) * 2.4);
      }
      return h;
    };
    const distToTrack = (wx: number, wy: number) => {
      let best = Infinity;
      for (let i = 0; i < n; i += 3) {
        const p = pts[i] as [number, number];
        const d = (p[0] - wx) ** 2 + (p[1] - wy) ** 2;
        if (d < best) best = d;
      }
      return Math.sqrt(best);
    };
    const groundSeg = quality0 === "low" ? 72 : quality0 === "medium" ? 96 : 128;
    const groundGeo = new THREE.PlaneGeometry(span * 2.6, span * 2.6, groundSeg, groundSeg);
    groundGeo.rotateX(-Math.PI / 2);
    {
      const pos = groundGeo.attributes.position as THREE.BufferAttribute;
      const colours = new Float32Array(pos.count * 3);
      const gc = theme.ground;
      const cDark = new THREE.Color(...gc.dark);
      const cLight = new THREE.Color(...gc.light);
      const cDry = new THREE.Color(...gc.dry);
      const cHill = new THREE.Color(...gc.hill);
      const cMeadow = new THREE.Color(...gc.meadow);
      const cRock = new THREE.Color(...gc.rock);
      const cDip = new THREE.Color(...gc.dip);
      const tmpC = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = cy + pos.getZ(i);
        const d = distToTrack(wx, wy);
        const h = terrainH(wx, wy, d);
        pos.setY(i, h);
        const patch = terrainNoise(wx * 1.7 + 400, wy * 1.7);
        tmpC.copy(cDark).lerp(cLight, Math.min(1, Math.max(0, patch)));
        if (patch > 0.78) tmpC.lerp(cDry, (patch - 0.78) * 2.2);
        // Large meadow fields + damp dips at a second noise scale,
        // so the ground is not one repeating green.
        const field = terrainNoise(wx * 0.32 - 700, wy * 0.32 + 250);
        if (field > 0.72) tmpC.lerp(cMeadow, Math.min(0.55, (field - 0.72) * 1.8));
        if (field < 0.3 && h < 1.5) tmpC.lerp(cDip, (0.3 - field) * 1.1);
        if (h > 4) tmpC.lerp(cHill, Math.min(0.75, (h - 4) / 46));
        if (h > 26) tmpC.lerp(cRock, Math.min(0.5, (h - 26) / 60));
        // Infield/apron grass nearest the circuit stays rich and even.
        if (d < 48) tmpC.lerp(new THREE.Color(...gc.apron), 0.55);
        colours.set([tmpC.r, tmpC.g, tmpC.b], i * 3);
      }
      groundGeo.setAttribute("color", new THREE.BufferAttribute(colours, 3));
      groundGeo.computeVertexNormals();
    }
    const ground = new THREE.Mesh(
      groundGeo,
      new THREE.MeshStandardMaterial({
        map: grassTex, bumpMap: grassTex, bumpScale: 0.18,
        roughness: 1, vertexColors: true,
      }),
    );
    ground.position.set(cx, -0.08, cy);
    ground.receiveShadow = true;
    scene.add(ground);
    // Distant tree line silhouetted on the hill ring (instanced cones,
    // fog does the aerial perspective). Kept >120 m from the lap.
    {
      const hillTreeCount = Math.round((quality0 === "low" ? 120 : 300) * theme.hillTreeMul);
      const hillTrees = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.45, 1, 1, 8),
        new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1 }),
        hillTreeCount,
      );
      const hd = new THREE.Object3D();
      let placedHill = 0;
      for (let attempt = 0; attempt < hillTreeCount * 4 && placedHill < hillTreeCount; attempt++) {
        const ang = rand() * Math.PI * 2;
        const r = span * (0.84 + rand() * 0.36);
        const wx = cx + Math.cos(ang) * r;
        const wy = cy + Math.sin(ang) * r;
        const d = distToTrack(wx, wy);
        if (d < 120 || inWater(wx, wy, 12) || inRunway(wx, wy, 12)) continue;
        const h = (17 + rand() * 19) * theme.treeH;
        hd.position.set(wx, terrainH(wx, wy, d) - 0.5 + h / 2, wy);
        hd.scale.set(6 + rand() * 7, h, 6 + rand() * 7);
        hd.rotation.set(0, rand() * Math.PI, 0);
        hd.updateMatrix();
        hillTrees.setMatrixAt(placedHill, hd.matrix);
        hillTrees.setColorAt(placedHill, new THREE.Color(theme.hillTreeCols[placedHill % theme.hillTreeCols.length] as string));
        placedHill++;
      }
      hillTrees.count = placedHill;
      scene.add(hillTrees);
    }
    // Distant skyline: instanced city blocks on the horizon so the
    // circuit sits in a place, not an empty field. Kept >= 150 m
    // from every centreline point and hazed by fog; windows glow
    // after dark (emissive driven in applySky). One draw call.
    const skylineTex = canvasTexture((ctx, s0) => {
      // Realistic city facade: rendered concrete, floor slabs,
      // framed blue-grey windows (few warm-lit). Base is near-white
      // neutral: the per-instance palette colour multiplies this
      // texture, and a beige base x beige palette was the muddy
      // repetitive blocks in Ko Han's cockpit screenshot.
      ctx.scale(2, 2);
      const s = s0 / 2;
      ctx.fillStyle = "#e9e7e1"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5000; i++) { ctx.fillStyle = "rgba(90,82,68,0.12)"; ctx.fillRect(rand() * s, rand() * s, 2, 1.6); }
      ctx.fillStyle = "rgba(80,72,60,0.4)";
      for (let r = 0; r <= 12; r++) ctx.fillRect(0, (r * s) / 12, s, 2);
      for (let r = 0; r < 12; r++) {
        for (let c = 0; c < 8; c++) {
          const wx = 12 + c * 30, wy = 12 + r * 20;
          ctx.fillStyle = "#e8e2d4";
          ctx.fillRect(wx - 2, wy - 2, 18, 15);
          const lit = rand() > 0.96;
          ctx.fillStyle = lit ? "#e3c184" : ["#46586a", "#3c4e60", "#55697c", "#425466"][Math.floor(rand() * 4)] as string;
          ctx.fillRect(wx, wy, 14, 11);
          ctx.fillStyle = "rgba(255,255,255,0.28)";
          ctx.fillRect(wx, wy, 14, 3);
          ctx.fillStyle = "rgba(30,40,52,0.5)";
          ctx.fillRect(wx + 6, wy, 2, 11);
        }
      }
      ctx.fillStyle = "rgba(70,64,54,0.8)";
      ctx.fillRect(0, 0, s, 8); // roofline
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.fillRect(0, 8, s, 3);
    }, 1, 512);
    const skylineMat = new THREE.MeshStandardMaterial({
      map: skylineTex, roughness: 0.92,
      emissive: new THREE.Color("#ffd98a"), emissiveMap: skylineTex, emissiveIntensity: 0.01,
    });
    const nearBuildingMats: THREE.MeshStandardMaterial[] = [];
    {
      const skyCount = Math.round((quality0 === "low" ? 70 : 120) * theme.skylineMul);
      const skyline = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), skylineMat, skyCount);
      const sd = new THREE.Object3D();
      const skyPalette = theme.skylinePalette;
      let placedSky = 0;
      for (let attempt = 0; attempt < skyCount * 6 && placedSky < skyCount; attempt++) {
        const ang = rand() * Math.PI * 2;
        const r = span * (theme.skylineR[0] + rand() * (theme.skylineR[1] - theme.skylineR[0]));
        const wx = cx + Math.cos(ang) * r;
        const wy = cy + Math.sin(ang) * r;
        const d = distToTrack(wx, wy);
        if (d < theme.skylineMinDist || inWater(wx, wy, 20) || inRunway(wx, wy, 20)) continue;
        const h = theme.skylineH[0] + rand() * (theme.skylineH[1] - theme.skylineH[0]);
        sd.position.set(wx, terrainH(wx, wy, d) + h / 2 - 2, wy);
        sd.scale.set(18 + rand() * 26, h, 18 + rand() * 26);
        sd.rotation.set(0, rand() * Math.PI, 0);
        sd.updateMatrix();
        skyline.setMatrixAt(placedSky, sd.matrix);
        skyline.setColorAt(placedSky, new THREE.Color(
          skyPalette[Math.floor(rand() * skyPalette.length)] as string,
        ).multiplyScalar(0.86 + rand() * 0.2));
        placedSky++;
      }
      skyline.count = placedSky;
      scene.add(skyline);
    }
    // Gradient sky dome + procedural cloud sprites (applySky recolours).
    const skyUniforms = {
      top: { value: new THREE.Color("#5f93c4") },
      horizon: { value: new THREE.Color("#cfe0ee") },
    };
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(2600, 24, 14),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: skyUniforms,
        vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader: "uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float y = normalize(vP).y; float h = clamp(y * 1.45 + 0.1, 0.0, 1.0); vec3 col = mix(horizon, top, pow(h, 0.62)); col = mix(col, horizon * 1.04, smoothstep(0.16, 0.0, abs(y - 0.015)) * 0.45); gl_FragColor = vec4(col, 1.0); }",
      }),
    );
    skyDome.position.set(cx, 0, cy);
    scene.add(skyDome);
    const cloudTex = canvasTexture((ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      // Grey-blue underside first, then bright puffs above it, so the
      // sprite reads as a cumulus with a flatter base, not a blob.
      for (let i = 0; i < 16; i++) {
        const x = s * (0.22 + rand() * 0.56), y = s * (0.56 + rand() * 0.1), r = 22 + rand() * 40;
        const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
        grad.addColorStop(0, "rgba(168,182,198,0.42)");
        grad.addColorStop(1, "rgba(168,182,198,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
      for (let i = 0; i < 30; i++) {
        const x = s * (0.18 + rand() * 0.64), y = s * (0.34 + rand() * 0.26), r = 16 + rand() * 44;
        const grad = ctx.createRadialGradient(x, y - r * 0.25, 2, x, y, r);
        grad.addColorStop(0, "rgba(255,255,255,0.62)");
        grad.addColorStop(0.7, "rgba(248,250,252,0.28)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    });
    // Two cloud layers: big soft banks far out, smaller puffs nearer.
    const cloudMats = [
      new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.6, depthWrite: false, fog: false }),
      new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.42, depthWrite: false, fog: false }),
    ];
    const cloudGroup = new THREE.Group();
    scene.add(cloudGroup);
    const cloudCount = Math.round((quality0 === "low" ? 28 : quality0 === "medium" ? 36 : 56)
      * (batterySaver ? 0.6 : 1));
    for (let i = 0; i < cloudCount; i++) {
      const near = i % 3 === 0;
      const cloud = new THREE.Sprite(cloudMats[near ? 1 : 0]);
      const ang = rand() * Math.PI * 2;
      const dist = span * (near ? 0.55 + rand() * 0.5 : 0.85 + rand() * 0.85);
      cloud.position.set(cx + Math.cos(ang) * dist, (near ? 170 : 250) + rand() * 210, cy + Math.sin(ang) * dist);
      const w = near ? 200 + rand() * 240 : 380 + rand() * 460;
      cloud.scale.set(w, w * (0.24 + rand() * 0.12), 1);
      cloudGroup.add(cloud);
    }
    // Sun disc + glow (moon at night) aligned with the directional
    // light; applySky moves/tints it per time of day.
    const sunGlowTex = canvasTexture((ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      const grad = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.14, "rgba(255,246,220,0.95)");
      grad.addColorStop(0.3, "rgba(255,230,180,0.38)");
      grad.addColorStop(1, "rgba(255,220,160,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    });
    const sunSpriteMat = new THREE.SpriteMaterial({ map: sunGlowTex, transparent: true, opacity: 0.95, depthWrite: false, fog: false });
    const sunSprite = new THREE.Sprite(sunSpriteMat);
    sunSprite.position.set(cx + 1250, 640, cy + 700);
    sunSprite.scale.set(560, 560, 1);
    scene.add(sunSprite);

    // Embankment skirt under elevated sections (estimated elevation),
    // grass-textured so banks blend into the ground instead of reading
    // as flat green walls.
    const skirtTex = grassTex.clone();
    skirtTex.repeat.set(1, 1);
    skirtTex.needsUpdate = true;
    const skirt = new THREE.Mesh(
      skirtGeometry(pts, heights, 12.5),
      new THREE.MeshStandardMaterial({ map: skirtTex, color: theme.skirtTint, roughness: 1, side: THREE.DoubleSide }),
    );
    skirt.receiveShadow = true;
    scene.add(skirt);
    // Runoff (gravel) -> kerbs -> asphalt -> edge lines, all following
    // the estimated elevation profile.
    const runoff = new THREE.Mesh(ribbonGeometry(pts, 13.6, -0.03, 0, 0.14, heights), new THREE.MeshStandardMaterial({ map: gravelTex, bumpMap: gravelTex, bumpScale: 0.25, roughness: 1, color: theme.runoffTint, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3 }));
    runoff.receiveShadow = true;
    scene.add(runoff);
    const painted = new THREE.Mesh(ribbonGeometry(pts, 11.1, -0.005, 0, 0.1, heights), new THREE.MeshStandardMaterial({ map: paintedRunoffTex, bumpMap: paintedRunoffTex, bumpScale: 0.06, roughness: 0.94, color: theme.paintedTint, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }));
    painted.receiveShadow = true;
    scene.add(painted);
    const kerb = new THREE.Mesh(ribbonGeometry(pts, 8.55, 0.012, 0, 0.26, heights), new THREE.MeshStandardMaterial({ map: kerbTex, bumpMap: kerbTex, bumpScale: 0.08, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    kerb.receiveShadow = true;
    scene.add(kerb);
    const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTex, normalMap: asphaltNormalTex, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.94, metalness: 0.02 });
    const asphalt = new THREE.Mesh(ribbonGeometry(pts, 7.5, 0.03, 0, 0.13, heights), asphaltMat);
    asphalt.receiveShadow = true;
    scene.add(asphalt);
    // Worn white edge lines: scuffed, rubber-marked, chipped paint.
    const edgeLineTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#e8e4da";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 2600; i++) {
        ctx.fillStyle = ["rgba(120,116,104,0.35)", "rgba(70,68,62,0.3)", "rgba(255,255,250,0.5)"][i % 3] as string;
        ctx.fillRect(rand() * s, rand() * s, 3, 2);
      }
      for (let i = 0; i < 26; i++) { // tyre marks crossing the line
        ctx.strokeStyle = "rgba(18,18,20,0.4)";
        ctx.lineWidth = 5 + rand() * 6;
        const x = rand() * s;
        ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x + (rand() - 0.5) * 60, s + 6); ctx.stroke();
      }
      ctx.fillStyle = "rgba(52,52,58,0.55)";
      ctx.fillRect(0, 0, s, 5);
      ctx.fillRect(0, s - 5, s, 5);
    });
    const edgeLineMat = new THREE.MeshStandardMaterial({ map: edgeLineTex, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    for (const side of [-7.15, 7.15]) {
      const line = new THREE.Mesh(
        ribbonGeometry(pts, 0.18, 0.055, side, 0.05, heights),
        edgeLineMat,
      );
      line.receiveShadow = true;
      scene.add(line);
    }
    // Surface blending strips: speckled alpha ribbons that feather
    // the hard painted->gravel and gravel->grass joins, plus a
    // rubber-marble/dust strip where the asphalt meets the kerb.
    // All follow the elevation profile and sit between the existing
    // surface layers, so nothing intrudes on the racing surface.
    const speckleTex = (cols: string[], count: number) => canvasTexture((ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      for (let i = 0; i < count; i++) {
        const x = rand() * s, y = rand() * s;
        const fade = Math.max(0, 1 - Math.abs(y / s - 0.5) * 2);
        ctx.globalAlpha = fade * (0.35 + rand() * 0.6);
        ctx.fillStyle = cols[i % cols.length] as string;
        const r = 2 + rand() * 4;
        ctx.fillRect(x, y, r, r * 0.75);
      }
      ctx.globalAlpha = 1;
    });
    const blendTex = speckleTex(["#8a7a5c", "#97855f", "#6d5f45", "#5d7a44", "#7a6c4e"], 9000);
    const marbleTex = speckleTex(["#101014", "#1c1c22", "#2a2a30", "#8a7c62"], 7000);
    const blendMat = new THREE.MeshStandardMaterial({
      map: blendTex, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, roughness: 1,
    });
    const blendMatSoft = blendMat.clone();
    blendMatSoft.opacity = 0.6;
    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex, transparent: true, opacity: 0.85, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, roughness: 1,
    });
    for (const side of [-1, 1]) {
      const outer = new THREE.Mesh(ribbonGeometry(pts, 1.15, 0.005, side * 13.35, 0.11, heights), blendMat);
      outer.renderOrder = 1;
      outer.receiveShadow = true;
      scene.add(outer);
      const inner = new THREE.Mesh(ribbonGeometry(pts, 0.85, 0.008, side * 11.75, 0.09, heights), blendMatSoft);
      inner.renderOrder = 1;
      inner.receiveShadow = true;
      scene.add(inner);
      const marbles = new THREE.Mesh(ribbonGeometry(pts, 0.34, 0.052, side * 7.92, 0.14, heights), marbleMat);
      marbles.renderOrder = 1;
      marbles.receiveShadow = true;
      scene.add(marbles);
    }
    // Armco barrier walls both sides (pit side open at the start
    // straight) with a red/white top band texture.
    const wallTex = canvasTexture((ctx, s) => {
      // Galvanised Armco: horizontal corrugated steel rails, bolt
      // heads, scuffs and a worn red/white top edge.
      ctx.fillStyle = "#9aa1a9"; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 3; r++) {
        const y = s * (0.14 + r * 0.3);
        const g = ctx.createLinearGradient(0, y, 0, y + s * 0.24);
        g.addColorStop(0, "#c8ced6"); g.addColorStop(0.45, "#8d959f"); g.addColorStop(0.72, "#6e767f"); g.addColorStop(1, "#aab1ba");
        ctx.fillStyle = g; ctx.fillRect(0, y, s, s * 0.24);
        ctx.fillStyle = "rgba(30,34,40,0.55)"; ctx.fillRect(0, y + s * 0.24, s, 3);
      }
      for (let i = 0; i < 8; i++) { ctx.fillStyle = "#565d66"; ctx.beginPath(); ctx.arc((i + 0.5) * s / 8, s * 0.5, 5, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect((i + 0.5) * s / 8 - 3, s * 0.5 - 3, 6, 2); }
      for (let i = 0; i < 4000; i++) { ctx.fillStyle = ["rgba(60,64,70,0.20)","rgba(230,235,240,0.18)","rgba(120,90,60,0.14)"][i % 3] as string; ctx.fillRect(rand() * s, rand() * s, 2.4, 1.6); }
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? "#e9e5da" : "#c8102e"; ctx.fillRect((i * s) / 4, 0, s / 4, s * 0.09); }
    });
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.42, metalness: 0.72, side: THREE.DoubleSide });
    for (const side of [-14.3, 14.3]) {
      const wall = new THREE.Mesh(wallGeometry(pts, heights, side, 1.02, side < 0), wallMat);
      wall.castShadow = false; // long ribbon into the shadow map bought nothing visible
      wall.receiveShadow = true;
      scene.add(wall);
    }
    // Sponsor hoardings behind the Armco + debris-fence posts: the
    // layered barrier/fence/signage stack is most of what makes a
    // circuit read as a circuit from the chase camera. One instanced
    // draw each; greyscale panel art tinted per instance (fictional
    // sponsors — abstract bars/logo shapes, no real brands). Panels
    // sit at 15.15 m, posts at 15.62 m, both clear of the 14.3 m wall
    // and endpoint-checked against every leg of the lap.
    {
      const hoardTex = canvasTexture((ctx, s) => {
        ctx.fillStyle = "#f4f2ec"; ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = "#23232b";
        ctx.beginPath(); ctx.arc(s * 0.14, s * 0.5, s * 0.3, 0, 7); ctx.fill();
        ctx.fillStyle = "#f4f2ec";
        ctx.beginPath(); ctx.arc(s * 0.14, s * 0.5, s * 0.19, 0, 7); ctx.fill();
        ctx.fillStyle = "#23232b";
        ctx.fillRect(s * 0.3, s * 0.3, s * 0.58, s * 0.17);
        ctx.fillRect(s * 0.3, s * 0.56, s * 0.4, s * 0.13);
        ctx.fillStyle = "rgba(35,35,43,0.55)";
        ctx.fillRect(0, s * 0.88, s, s * 0.12);
        for (let i = 0; i < 500; i++) {
          ctx.fillStyle = "rgba(80,76,66,0.16)";
          ctx.fillRect(rand() * s, rand() * s, 3, 2);
        }
      });
      const hoardStepM = quality0 === "low" ? 30 : 20;
      const hoardStep = Math.max(2, Math.round((hoardStepM / geom.total) * n));
      const hoardPlaces: { idx: number; side: number; x: number; y: number }[] = [];
      const postStepM = quality0 === "low" ? 18 : 12;
      const postStep = Math.max(2, Math.round((postStepM / geom.total) * n));
      const postPlaces: { idx: number; side: number; x: number; y: number }[] = [];
      const nearPit = (idx: number, side: number) => side < 0 && (idx < n * 0.06 || idx > n * 0.94);
      for (let idx = 0; idx < n; idx += hoardStep) {
        for (const side of [-1, 1]) {
          if (nearPit(idx, side)) continue;
          const [x, y] = offsetPoint(idx, side * 15.15);
          const h = headingAt(idx);
          const half = 6.5;
          if (minTrackDist(x, y, 16) < 14.6) continue;
          if (minTrackDist(x + Math.cos(h) * half, y + Math.sin(h) * half, 16) < 14.35) continue;
          if (minTrackDist(x - Math.cos(h) * half, y - Math.sin(h) * half, 16) < 14.35) continue;
          hoardPlaces.push({ idx, side, x, y });
        }
      }
      for (let idx = 0; idx < n; idx += postStep) {
        for (const side of [-1, 1]) {
          if (nearPit(idx, side)) continue;
          const [x, y] = offsetPoint(idx, side * 15.62);
          if (minTrackDist(x, y, 16) < 14.9) continue;
          postPlaces.push({ idx, side, x, y });
        }
      }
      const hd2 = new THREE.Object3D();
      const hoardings = new THREE.InstancedMesh(
        new THREE.BoxGeometry(13, 1.2, 0.12),
        new THREE.MeshStandardMaterial({ map: hoardTex, roughness: 0.62 }),
        Math.max(1, hoardPlaces.length),
      );
      const hoardPalette = theme.hoardPalette;
      hoardPlaces.forEach((pl, i) => {
        const base = Math.max(groundYAt(pl.idx, 15.15), elevAtIdx(pl.idx) - 0.55);
        hd2.position.set(pl.x, base + 0.6, pl.y);
        hd2.rotation.set(0, -headingAt(pl.idx), 0);
        hd2.scale.set(1, 1, 1);
        hd2.updateMatrix();
        hoardings.setMatrixAt(i, hd2.matrix);
        hoardings.setColorAt(i, new THREE.Color(hoardPalette[(i + (pl.side > 0 ? 3 : 0)) % hoardPalette.length] as string));
      });
      hoardings.count = hoardPlaces.length;
      hoardings.castShadow = false;
      hoardings.receiveShadow = true;
      scene.add(hoardings);
      const fencePosts = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.13, 3.2, 0.13),
        new THREE.MeshStandardMaterial({ color: "#4a4e58", roughness: 0.5, metalness: 0.55 }),
        Math.max(1, postPlaces.length),
      );
      postPlaces.forEach((pl, i) => {
        const base = Math.max(groundYAt(pl.idx, 15.62), elevAtIdx(pl.idx) - 0.6);
        hd2.position.set(pl.x, base + 1.5, pl.y);
        hd2.rotation.set(0, -headingAt(pl.idx), 0);
        hd2.scale.set(1, 1, 1);
        hd2.updateMatrix();
        fencePosts.setMatrixAt(i, hd2.matrix);
      });
      fencePosts.count = postPlaces.length;
      fencePosts.castShadow = false;
      scene.add(fencePosts);
    }
    // Racing-line assist (vertex-coloured by braking zone). Two meshes:
    // full line + braking-only; visibility/opacity set per assist level.
    const lineMat = new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.78,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
    });
    const lineFull = new THREE.Mesh(
      racingLineGeometry(pts, geom.lineOffset ?? [], geom.lineZone ?? [], heights, 0.2, false),
      lineMat,
    );
    lineFull.renderOrder = 2;
    scene.add(lineFull);
    const lineBrakeMat = new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.95,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    });
    const lineBrake = new THREE.Mesh(
      racingLineGeometry(pts, geom.lineOffset ?? [], geom.lineZone ?? [], heights, 0.3, true),
      lineBrakeMat,
    );
    lineBrake.renderOrder = 3;
    scene.add(lineBrake);

    const postMat2 = new THREE.MeshStandardMaterial({ color: "#3a3a44", roughness: 0.6 });
    const slotMat2 = new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.8 });
    // Pit lane: offset ribbon on the start straight + pit wall + building
    const pitPts: [number, number][] = [];
    for (let i = -70; i <= 70; i += 2) pitPts.push(offsetPoint(i, -13.5));
    const pitGeoPts = [...pitPts, ...[...pitPts].reverse()];
    const pitLane = new THREE.Mesh(ribbonGeometry(pitGeoPts, 3.4, elevAtIdx(0) + 0.02, 0, 0.06), new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.95, color: "#b9b9c2" }));
    pitLane.receiveShadow = true;
    scene.add(pitLane);
    const start = pts[0] as [number, number];
    const startHeading = headingAt(0);
    const pitGroup = new THREE.Group();
    const buildingMat = new THREE.MeshStandardMaterial({ color: "#ddd6c6", map: (() => { const t = envConcreteTex.clone(); t.repeat.set(10, 1); t.needsUpdate = true; return t; })(), roughness: 0.88 });
    const glassTex = canvasTexture((ctx, s) => {
      // Pit building curtain glass: aluminium frames, blue panes, few lit.
      ctx.fillStyle = "#ddd6c6"; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
        const wx = 6 + c * 25, wy = 8 + r * 62;
        ctx.fillStyle = "#f4f0e6";
        ctx.fillRect(wx - 2, wy - 2, 23, 54);
        ctx.fillStyle = rand() > 0.88 ? "#e8c88a" : ["#5a7a96", "#4c6a86", "#67849e"][Math.floor(rand() * 3)] as string;
        ctx.fillRect(wx, wy, 19, 50);
        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.fillRect(wx, wy, 19, 9);
        ctx.fillStyle = "rgba(30,44,58,0.55)";
        ctx.fillRect(wx + 8, wy, 3, 50);
        ctx.fillRect(wx, wy + 24, 19, 3);
      }
      ctx.fillStyle = "rgba(90,82,68,0.6)";
      for (let r = 0; r <= 4; r++) ctx.fillRect(0, r * 62 + 2, s, 4);
    }, 6);
    // Straight structures on a curving circuit: shrink until the
    // whole footprint clears every part of the lap (ends used to
    // swing toward the track where the straight bends).
    let pitHalf = 88;
    while (pitHalf > 44 && !footprintClear(0, -9.9, pitHalf, 0, 0, 9.0)) pitHalf -= 8;
    let bldHalf = 84;
    while (bldHalf > 40 && !footprintClear(0, -31, bldHalf, -8, 8, 19)) bldHalf -= 8;
    const building = new THREE.Mesh(new THREE.BoxGeometry(bldHalf * 2, 10.5, 14), buildingMat);
    building.position.set(0, 5.25, -31);
    building.castShadow = true;
    pitGroup.add(building);
    glassTex.repeat.set(9, 1);
    const windowMat = new THREE.MeshStandardMaterial({ map: glassTex, roughness: 0.28, metalness: 0.35, emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.15, emissiveMap: glassTex });
    const facade = new THREE.Mesh(new THREE.BoxGeometry(bldHalf * 2, 4.6, 0.25), windowMat);
    facade.position.set(0, 7.9, -23.85);
    pitGroup.add(facade);
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(bldHalf * 2 + 4, 0.35, 16), new THREE.MeshStandardMaterial({ color: "#454a55", roughness: 0.6, metalness: 0.25 }));
    roofSlab.position.set(0, 10.75, -31);
    roofSlab.castShadow = true;
    pitGroup.add(roofSlab);
    const teamColors = ["#c8102e", "#3671c6", "#f47600", "#27a79c", "#e80020", "#2293d1", "#b6babd", "#52e252", "#64c4ff", "#ff87bc"];
    const garagePitch = (bldHalf * 2) / 10;
    for (let i = 0; i < 10; i++) {
      const x = -bldHalf + (i + 0.5) * garagePitch;
      const garage = new THREE.Mesh(new THREE.BoxGeometry(garagePitch - 3, 4.9, 0.3), new THREE.MeshStandardMaterial({ color: "#101216", roughness: 0.85 }));
      garage.position.set(x, 2.45, -23.85);
      pitGroup.add(garage);
      const header = new THREE.Mesh(new THREE.BoxGeometry(garagePitch - 3, 1.15, 0.34), new THREE.MeshStandardMaterial({ color: teamColors[i], roughness: 0.5 }));
      header.position.set(x, 5.45, -23.85);
      pitGroup.add(header);
      const doorLine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.9, 0.34), new THREE.MeshStandardMaterial({ color: "#3c4048", roughness: 0.7 }));
      doorLine.position.set(x, 2.45, -23.83);
      pitGroup.add(doorLine);
      // Warm interior glow strip + equipment silhouettes in the bay,
      // and a structural column between neighbouring garages.
      const glowStrip = new THREE.Mesh(
        new THREE.BoxGeometry(garagePitch - 4.5, 0.32, 0.1),
        new THREE.MeshStandardMaterial({ color: "#3a2c14", emissive: new THREE.Color("#ffc46b"), emissiveIntensity: 1.15 }),
      );
      glowStrip.position.set(x, 4.45, -23.66);
      pitGroup.add(glowStrip);
      const equip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 0.24), new THREE.MeshStandardMaterial({ color: "#23262e", roughness: 0.8 }));
      equip.position.set(x - garagePitch * 0.22, 0.78, -23.68);
      pitGroup.add(equip);
      const tyreRack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.1, 0.24), new THREE.MeshStandardMaterial({ color: "#0c0c0f", roughness: 0.95 }));
      tyreRack.position.set(x + garagePitch * 0.3, 1.08, -23.68);
      pitGroup.add(tyreRack);
      const column = new THREE.Mesh(new THREE.BoxGeometry(0.55, 6.1, 0.55), new THREE.MeshStandardMaterial({ color: "#454a55", roughness: 0.6, metalness: 0.3 }));
      column.position.set(x - garagePitch / 2, 3.05, -23.7);
      pitGroup.add(column);
      // Pit box markings on the lane in front of each garage.
      const boxLine = new THREE.Mesh(new THREE.BoxGeometry(garagePitch - 3, 0.04, 0.28), slotMat2);
      boxLine.position.set(x, 0.07, -16.4);
      pitGroup.add(boxLine);
    }
    // Rooftop sign on posts (fixed panel facing the track, width
    // shrunk until its footprint clears the lap like the building).
    let signHalf = Math.min(19, bldHalf * 0.55);
    while (signHalf > 7 && !footprintClear(0, -23.4, signHalf, 0, 0, 19)) signHalf -= 3;
    const pitSign = textPanel("F1 ANALYSIS · PIT LANE", "#101014", "#f2f0ea", signHalf * 2, 2.1);
    pitSign.position.set(0, 12.15, -23.4);
    pitGroup.add(pitSign);
    const pitSignBack = new THREE.Mesh(new THREE.BoxGeometry(signHalf * 2, 2.1, 0.16), new THREE.MeshStandardMaterial({ color: "#101014", roughness: 0.6 }));
    pitSignBack.position.set(0, 12.15, -23.52);
    pitGroup.add(pitSignBack);
    for (const sx of [-signHalf * 0.7, signHalf * 0.7]) {
      const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.6, 0.24), postMat2);
      signPost.position.set(sx, 10.9, -23.5);
      pitGroup.add(signPost);
    }
    // Roof parapet, AC plant + vents, balcony rail over the garages.
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(bldHalf * 2 + 4, 0.55, 0.3), new THREE.MeshStandardMaterial({ color: "#59606c", roughness: 0.55, metalness: 0.3 }));
    parapet.position.set(0, 11.15, -23.15);
    pitGroup.add(parapet);
    for (let i = 0; i < 9; i++) {
      const ac = new THREE.Mesh(
        new THREE.BoxGeometry(2.6 + rand() * 2.4, 1.1 + rand() * 0.7, 2 + rand() * 1.6),
        new THREE.MeshStandardMaterial({ color: ["#6a707c", "#7c828e", "#565c68"][i % 3] as string, roughness: 0.6, metalness: 0.35 }),
      );
      ac.position.set(-bldHalf * 0.85 + (i / 8) * bldHalf * 1.7, 11.45, -33 + rand() * 6);
      ac.castShadow = true;
      pitGroup.add(ac);
    }
    const balconyRail = new THREE.Mesh(new THREE.BoxGeometry(bldHalf * 2, 0.09, 0.09), new THREE.MeshStandardMaterial({ color: "#9aa0ac", roughness: 0.4, metalness: 0.65 }));
    balconyRail.position.set(0, 6.35, -23.45);
    pitGroup.add(balconyRail);
    // Concrete apron in front of the garages + pit-lane edge lines
    // (apron half-length shrunk until it clears the whole lap).
    let apronHalf = bldHalf;
    while (apronHalf > 30 && !footprintClear(0, -20.4, apronHalf, -3.4, 3.4, 16.4)) apronHalf -= 6;
    const concreteTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#8f8c84"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 9000; i++) {
        const v = 118 + Math.floor(rand() * 44);
        ctx.fillStyle = `rgb(${v},${v - 3},${v - 10})`;
        ctx.fillRect(rand() * s, rand() * s, 2, 2);
      }
      ctx.fillStyle = "rgba(52,50,46,0.65)";
      ctx.fillRect(0, 0, s, 3); ctx.fillRect(0, 0, 3, s);
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = "rgba(40,38,34,0.16)";
        ctx.beginPath(); ctx.ellipse(rand() * s, rand() * s, 12 + rand() * 30, 5 + rand() * 10, rand() * 3, 0, 7); ctx.fill();
      }
    }, 10);
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(apronHalf * 2, 0.07, 6.8),
      new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.95 }),
    );
    apron.position.set(0, 0.035, -20.4);
    apron.receiveShadow = true;
    pitGroup.add(apron);
    let laneHalf = pitHalf;
    while (laneHalf > 30 && !footprintClear(0, -13.5, laneHalf, -3.4, 3.4, 9.8)) laneHalf -= 6;
    for (const [lz, lcol] of [[-16.75, "#e8e4da"], [-10.35, "#ffd12e"]] as [number, string][]) {
      const laneLine = new THREE.Mesh(
        new THREE.BoxGeometry(laneHalf * 2, 0.045, 0.24),
        new THREE.MeshStandardMaterial({ color: lcol, roughness: 0.8 }),
      );
      laneLine.position.set(0, 0.06, lz);
      pitGroup.add(laneLine);
    }
    const speedSign = textPanel("60", "#f2f0ea", "#16161d", 1.5, 1.5);
    speedSign.position.set(-pitHalf * 0.82, 2.6, -10.6);
    speedSign.rotation.y = -Math.PI / 2;
    pitGroup.add(speedSign);
    // Paddock behind the building: slab + team trucks, only where the
    // strip behind the garages clears every part of the lap.
    if (footprintClear(0, -47, bldHalf, -5, 5, 20)) {
      const paddock = new THREE.Mesh(
        new THREE.BoxGeometry(bldHalf * 2, 0.06, 11),
        new THREE.MeshStandardMaterial({ map: concreteTex, color: "#9a978e", roughness: 0.97 }),
      );
      paddock.position.set(0, 0.03, -47);
      paddock.receiveShadow = true;
      pitGroup.add(paddock);
      for (let i = 0; i < 6; i++) {
        const tx = -bldHalf * 0.78 + (i / 5) * bldHalf * 1.56;
        const truck = new THREE.Group();
        const trailer = new THREE.Mesh(
          new THREE.BoxGeometry(11.5, 3.3, 2.7),
          new THREE.MeshStandardMaterial({ color: teamColors[i * 2 % 10], roughness: 0.45, metalness: 0.15 }),
        );
        trailer.position.y = 2.15;
        trailer.castShadow = true;
        truck.add(trailer);
        const trailerStripe = new THREE.Mesh(new THREE.BoxGeometry(11.54, 0.55, 2.74), new THREE.MeshStandardMaterial({ color: "#f2f0ea", roughness: 0.5 }));
        trailerStripe.position.y = 1.15;
        truck.add(trailerStripe);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.5, 2.5), new THREE.MeshStandardMaterial({ color: "#22242c", roughness: 0.5 }));
        cab.position.set(7.1, 1.55, 0);
        truck.add(cab);
        for (const wx of [-4.2, -2.8, 5.6, 7.6]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.3, 14), new THREE.MeshStandardMaterial({ color: "#101013", roughness: 0.95 }));
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(wx, 0.52, 1.32);
          truck.add(wheel);
        }
        truck.position.set(tx, 0, -48.5);
        pitGroup.add(truck);
      }
    }
    const pitWall = new THREE.Mesh(new THREE.BoxGeometry(pitHalf * 2, 1.05, 0.45), new THREE.MeshStandardMaterial({ color: "#cfccc2", roughness: 0.85 }));
    pitWall.position.set(0, 0.52, -9.9);
    pitWall.castShadow = true;
    pitGroup.add(pitWall);
    const pitRail = new THREE.Mesh(new THREE.BoxGeometry(pitHalf * 2, 0.16, 0.55), new THREE.MeshStandardMaterial({ color: "#c8102e", roughness: 0.6 }));
    pitRail.position.set(0, 1.12, -9.9);
    pitGroup.add(pitRail);
    for (let i = 0; i <= Math.floor(pitHalf / 4); i++) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.5, 0.22), postMat2);
      post.position.set(-pitHalf + i * 8, 2.2, -9.9);
      pitGroup.add(post);
    }
    const pitFence = new THREE.Mesh(
      new THREE.BoxGeometry(pitHalf * 2, 1.7, 0.05),
      new THREE.MeshStandardMaterial({ color: "#9aa0ac", roughness: 0.5, metalness: 0.6, transparent: true, opacity: 0.32, side: THREE.DoubleSide }),
    );
    pitFence.position.set(0, 2.5, -9.9);
    pitGroup.add(pitFence);
    pitGroup.position.set(start[0], elevAtIdx(0), start[1]);
    pitGroup.rotation.y = -startHeading;
    scene.add(pitGroup);

    // Start gantry + checkered line + grid slots
    const gantry = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: "#3a3a44", roughness: 0.6 });
    const trussMat = new THREE.MeshStandardMaterial({ color: "#22242c", roughness: 0.45, metalness: 0.55 });
    for (const side of [-15.4, 15.4]) {
      for (const dx of [-0.55, 0.55]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 8.6, 0.32), trussMat);
        leg.position.set(dx, 4.3, side);
        leg.castShadow = true;
        gantry.add(leg);
      }
      for (let i = 0; i < 5; i++) {
        const brace = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.14, 0.14), trussMat);
        brace.position.set(0, 1 + i * 1.7, side);
        brace.rotation.z = i % 2 ? 0.7 : -0.7;
        gantry.add(brace);
      }
      const foot = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 1.4), new THREE.MeshStandardMaterial({ color: "#8f8c82", roughness: 0.9 }));
      foot.position.set(0, 0.35, side);
      gantry.add(foot);
    }
    for (const [ty, tz] of [[8.35, 0], [7.35, 0]] as [number, number][]) {
      const chord = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 31.6), trussMat);
      chord.position.set(0, ty, tz);
      chord.castShadow = true;
      gantry.add(chord);
    }
    for (let i = 0; i <= 12; i++) {
      const diag = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.25, 0.13), trussMat);
      diag.position.set(0, 7.85, -14.4 + i * 2.4);
      diag.rotation.x = i % 2 ? 0.62 : -0.62;
      gantry.add(diag);
    }
    // Banner panel + five start lights facing the grid (-x).
    // Wide canvas matching the 16 x 1.5 m panel (the old square canvas
    // clipped the text), drawn on explicit planes rather than a box:
    // a plane rotated -90 deg about Y has its normal toward the grid
    // (-x) and texture-u running toward +z, which is the approaching
    // chase camera's right — text reads left-to-right, not mirrored.
    // The +90 deg plane does the same for the downstream side.
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 1024;
    bannerCanvas.height = 96;
    {
      const ctx = bannerCanvas.getContext("2d") as CanvasRenderingContext2D;
      ctx.fillStyle = "#101014"; ctx.fillRect(0, 0, 1024, 96);
      ctx.fillStyle = "#e10600"; ctx.fillRect(0, 72, 1024, 24);
      ctx.fillStyle = "#f2f0ea";
      ctx.font = "bold 52px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("F1 ANALYSIS", 512, 38);
    }
    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    bannerTex.colorSpace = THREE.SRGBColorSpace;
    bannerTex.anisotropy = 4;
    const bannerBacking = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.5, 16),
      new THREE.MeshStandardMaterial({ color: "#101014", roughness: 0.55 }),
    );
    bannerBacking.position.set(0.32, 7.85, 0);
    gantry.add(bannerBacking);
    const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.55 });
    const bannerFront = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.5), bannerMat);
    bannerFront.rotation.y = -Math.PI / 2;
    bannerFront.position.set(0.32 - 0.095, 7.85, 0);
    gantry.add(bannerFront);
    const bannerBack = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.5), bannerMat);
    bannerBack.rotation.y = Math.PI / 2;
    bannerBack.position.set(0.32 + 0.095, 7.85, 0);
    gantry.add(bannerBack);
    const lightBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.85, 3.4), new THREE.MeshStandardMaterial({ color: "#0c0c10", roughness: 0.6 }));
    lightBox.position.set(-0.45, 6.55, 0);
    gantry.add(lightBox);
    for (let i = 0; i < 5; i++) {
      const lamp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 0.1, 18),
        new THREE.MeshStandardMaterial({ color: "#2a0505", emissive: new THREE.Color("#ff1a1a"), emissiveIntensity: 0.12 }),
      );
      lamp.rotation.z = Math.PI / 2;
      lamp.position.set(-0.66, 6.55, -1.28 + i * 0.64);
      gantry.add(lamp);
    }
    // Vertical sponsor banners on both legs (behind the Armco at
    // ±15.4 m, facing the grid) + chequered flag panel over the line.
    {
      const legBannerCanvas = document.createElement("canvas");
      legBannerCanvas.width = 128;
      legBannerCanvas.height = 512;
      const bctx = legBannerCanvas.getContext("2d") as CanvasRenderingContext2D;
      bctx.fillStyle = "#101014"; bctx.fillRect(0, 0, 128, 512);
      bctx.fillStyle = "#e10600"; bctx.fillRect(0, 0, 128, 64); bctx.fillRect(0, 448, 128, 64);
      bctx.fillStyle = "#f2f0ea";
      bctx.font = "bold 44px sans-serif"; bctx.textAlign = "center";
      bctx.save();
      bctx.translate(64, 256); bctx.rotate(-Math.PI / 2);
      bctx.fillText("F1 ANALYSIS", 0, 15);
      bctx.restore();
      const legBannerTex = new THREE.CanvasTexture(legBannerCanvas);
      legBannerTex.colorSpace = THREE.SRGBColorSpace;
      legBannerTex.anisotropy = 4;
      const legBannerMat = new THREE.MeshStandardMaterial({ map: legBannerTex, roughness: 0.6, side: THREE.DoubleSide });
      for (const side of [-15.4, 15.4]) {
        const legBanner = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 4.6), legBannerMat);
        legBanner.rotation.y = -Math.PI / 2;
        legBanner.position.set(-0.78, 4.35, side);
        gantry.add(legBanner);
      }
      const flagCanvas = document.createElement("canvas");
      flagCanvas.width = 256; flagCanvas.height = 128;
      const fctx = flagCanvas.getContext("2d") as CanvasRenderingContext2D;
      for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) {
        fctx.fillStyle = (r + c) % 2 ? "#101014" : "#f2f0ea";
        fctx.fillRect(c * 22, r * 22, 22, 22);
      }
      const flagTex = new THREE.CanvasTexture(flagCanvas);
      flagTex.colorSpace = THREE.SRGBColorSpace;
      const flagPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 1.6),
        new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.65, side: THREE.DoubleSide }),
      );
      flagPanel.rotation.y = -Math.PI / 2;
      flagPanel.position.set(-0.1, 9.45, 0);
      gantry.add(flagPanel);
      const flagPole = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.9, 0.09), trussMat);
      flagPole.position.set(-0.1, 9.1, -1.65);
      gantry.add(flagPole);
    }
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 2; j++) {
        const cell = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.06, 1.5),
          new THREE.MeshStandardMaterial({ color: (i + j) % 2 ? "#101014" : "#f2f0ea", roughness: 0.8 }),
        );
        cell.position.set(-0.38 + j * 0.76, 0.06, -6.75 + i * 1.5);
        gantry.add(cell);
      }
    }
    gantry.position.set(start[0], elevAtIdx(0), start[1]);
    gantry.rotation.y = -startHeading;
    scene.add(gantry);
    const slotMat = new THREE.MeshStandardMaterial({ color: "#f2f0ea", roughness: 0.8 });
    for (let slot = 0; slot < 20; slot++) {
      const row = Math.floor(slot / 2);
      const lane = slot % 2 === 0 ? -3.2 : 3.2;
      const backM = 18 + row * 16;
      const idx = Math.round((1 - backM / geom.total) * n) % n;
      const [gx, gy] = offsetPoint(idx, lane);
      const slotGrp = new THREE.Group();
      for (const [w, d, ox, oz] of [[6.4, 0.22, 0, -1.35], [6.4, 0.22, 0, 1.35], [0.22, 2.9, -3.1, 0], [0.22, 2.9, 3.1, 0]] as [number, number, number, number][]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, d), slotMat);
        bar.position.set(ox, 0, oz);
        slotGrp.add(bar);
      }
      slotGrp.position.set(gx, elevAtIdx(idx) + 0.065, gy);
      slotGrp.rotation.y = -headingAt(idx);
      scene.add(slotGrp);
    }

    // Grandstands (stepped tiers + roof + crowd speckle) at start + 3 corners
    // Crowd: seat rows with heads/shirts, aisles and banner bands —
    // at 512px the tiers read as people, not confetti.
    const crowdTex = canvasTexture((ctx, s) => {
      const seatCols = ["#3671c6", "#c8102e", "#3671c6", "#f2f0ea"];
      const shirts = ["#e8e4da", "#c8102e", "#3671c6", "#ffd12e", "#f47600", "#27a79c", "#ff87bc", "#64c4ff", "#2fbf71"];
      const rowH = s / 14;
      for (let row = 0; row < 14; row++) {
        const y = row * rowH;
        ctx.fillStyle = seatCols[row % seatCols.length] as string;
        ctx.fillRect(0, y, s, rowH);
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.fillRect(0, y + rowH - 4, s, 4);
        for (let x = 6; x < s; x += 13) {
          if (x % 128 > 112) continue;
          if (rand() > 0.9) continue;
          // Spectator: shoulders/torso + skin-tone head with hair/cap.
          ctx.fillStyle = shirts[Math.floor(rand() * shirts.length)] as string;
          ctx.beginPath(); ctx.ellipse(x, y + rowH * 0.72, 4.6, rowH * 0.34, 0, Math.PI, 0); ctx.fill();
          ctx.fillRect(x - 4.2, y + rowH * 0.62, 8.4, rowH * 0.36);
          ctx.fillStyle = ["#e8b98a","#c98d5f","#8a5a3b","#f0c8a0"][Math.floor(rand() * 4)] as string;
          ctx.beginPath(); ctx.arc(x, y + rowH * 0.34, 3.4, 0, 7); ctx.fill();
          ctx.fillStyle = ["#2a2118","#4a3421","#111111","#6b5636"][Math.floor(rand() * 4)] as string;
          ctx.beginPath(); ctx.arc(x, y + rowH * 0.3, 3.4, Math.PI, 0); ctx.fill();
          ctx.fillStyle = shirts[Math.floor(rand() * shirts.length)] as string;
          ctx.fillRect(x - 3.8, y + rowH * 0.3 - 4, 7.6, 3);
        }
      }
      for (let x = 112; x < s; x += 128) {
        ctx.fillStyle = "#d8d2c4";
        ctx.fillRect(x, 0, 16, s);
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        for (let y = 0; y < s; y += 18) ctx.fillRect(x, y, 16, 3);
      }
    }, 3, 512);
    crowdTex.repeat.set(7, 1);
    const standRoofTex = canvasTexture((ctx, s) => {
      // Corrugated metal grandstand roof: ribs, seams, weathering.
      ctx.fillStyle = "#d9d5ca"; ctx.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 16) {
        const g = ctx.createLinearGradient(x, 0, x + 16, 0);
        g.addColorStop(0, "rgba(70,72,76,0.42)"); g.addColorStop(0.4, "rgba(255,255,255,0.34)"); g.addColorStop(1, "rgba(70,72,76,0.30)");
        ctx.fillStyle = g; ctx.fillRect(x, 0, 16, s);
      }
      ctx.fillStyle = "rgba(80,78,70,0.5)";
      for (let y = 0; y <= s; y += 64) ctx.fillRect(0, y, s, 3);
      for (let i = 0; i < 5000; i++) { ctx.fillStyle = "rgba(100,92,76,0.16)"; ctx.fillRect(rand() * s, rand() * s, 2.4, 1.6); }
    }, 6);
    const standSpots: [number, number, number][] = [];
    const standAt = (baseIdx: number, side: number, len0: number) => {
      // Search length/setback/position until the whole footprint
      // clears every part of the lap by >= 19 m; skip if none fits.
      for (const len of [len0, len0 * 0.8, len0 * 0.62]) {
        for (const offAbs of [30, 35, 40, 46]) {
          for (const dFrac of [0, 0.01, -0.01, 0.025, -0.025]) {
            const idx = Math.floor(baseIdx + dFrac * n);
            const off = side * offAbs;
            if (!footprintClear(idx, off, len / 2, -6.5, 7, 19)) continue;
            const grp = new THREE.Group();
            const concrete = new THREE.MeshStandardMaterial({ color: "#d5cfbf", map: (() => { const t = concreteTex.clone(); t.repeat.set(7, 1); t.needsUpdate = true; return t; })(), roughness: 0.9 });
            const crowdMat = new THREE.MeshStandardMaterial({ map: crowdTex, roughness: 0.95 });
            // Local +z points AWAY from the track: low front row
            // nearest the circuit, tiers rising behind it.
            for (let tier = 0; tier < 5; tier++) {
              // Crowd on the tread AND the riser facing the track (-z).
              const step = new THREE.Mesh(
                new THREE.BoxGeometry(len, 1.5, 2.7),
                [concrete, concrete, crowdMat, concrete, concrete, crowdMat],
              );
              step.position.set(0, 0.95 + tier * 1.35, -4.5 + tier * 2.5);
              step.castShadow = true;
              grp.add(step);
            }
            // Back wall so the stand is not hollow from behind/TV cam.
            const backWall = new THREE.Mesh(new THREE.BoxGeometry(len, 7.8, 0.35), concrete);
            backWall.position.set(0, 3.9, 6.6);
            grp.add(backWall);
            const fascia = new THREE.Mesh(new THREE.BoxGeometry(len, 1.4, 0.3), new THREE.MeshStandardMaterial({ color: "#c8102e", roughness: 0.6 }));
            fascia.position.set(0, 0.7, -6.1);
            grp.add(fascia);
            const fasciaSign = textPanel("F1 ANALYSIS", "#101014", "#f2f0ea", Math.min(len * 0.62, 30), 1.15);
            fasciaSign.rotation.y = Math.PI;
            fasciaSign.position.set(0, 0.72, -6.28);
            grp.add(fasciaSign);
            for (const sx of [-len / 2, len / 2]) {
              const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.6, 13), concrete);
              sideWall.position.set(sx, 3.8, 0.4);
              grp.add(sideWall);
              // Stair tower at each end with a slit window band.
              const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.6, 3.2), new THREE.MeshStandardMaterial({ color: "#6a6e78", roughness: 0.85 }));
              tower.position.set(sx * 0.94, 4.3, 4.6);
              tower.castShadow = true;
              grp.add(tower);
              const towerGlass = new THREE.Mesh(
                new THREE.BoxGeometry(0.7, 6.8, 0.18),
                new THREE.MeshStandardMaterial({ color: "#22303f", roughness: 0.3, metalness: 0.3, emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.22 }),
              );
              towerGlass.position.set(sx * 0.94, 4.4, 2.95);
              grp.add(towerGlass);
            }
            const roof = new THREE.Mesh(
              new THREE.BoxGeometry(len + 3, 0.28, 13.5),
              new THREE.MeshStandardMaterial({ map: standRoofTex, roughness: 0.5, metalness: 0.35 }),
            );
            roof.position.set(0, 9.4, 0.4);
            roof.rotation.x = 0.045;
            roof.castShadow = true;
            grp.add(roof);
            const roofEdge = new THREE.Mesh(new THREE.BoxGeometry(len + 3, 0.55, 0.25), new THREE.MeshStandardMaterial({ color: "#16161d", roughness: 0.6 }));
            roofEdge.position.set(0, 9.15, -6.3);
            grp.add(roofEdge);
            const roofSign = textPanel("GRANDSTAND", "#e10600", "#ffffff", Math.min(len * 0.5, 24), 0.95);
            roofSign.rotation.y = Math.PI;
            roofSign.position.set(0, 8.35, -6.32);
            grp.add(roofSign);
            for (const px of [-len / 2 + 2, -len / 4, 0, len / 4, len / 2 - 2]) {
              const pole = new THREE.Mesh(new THREE.BoxGeometry(0.38, 9.4, 0.38), postMat);
              pole.position.set(px, 4.7, 6.2);
              grp.add(pole);
              // Diagonal roof truss from pole head toward the front edge.
              const truss = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 12.4), postMat);
              truss.position.set(px, 8.55, 0.2);
              truss.rotation.x = -0.1;
              grp.add(truss);
            }
            // Flags along the roof line.
            const flagCols = ["#e10600", "#3671c6", "#ffd12e", "#27a79c", "#f47600", "#f2f0ea"];
            for (let fi = 0; fi < 6; fi++) {
              const fx = -len / 2 + 3 + (fi / 5) * (len - 6);
              const flagPole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.6, 6), postMat);
              flagPole2.position.set(fx, 10.7, 5.6);
              grp.add(flagPole2);
              const flag = new THREE.Mesh(
                new THREE.PlaneGeometry(1.7, 1.0),
                new THREE.MeshStandardMaterial({ color: flagCols[fi], roughness: 0.8, side: THREE.DoubleSide }),
              );
              flag.position.set(fx + 0.87, 11.45, 5.6);
              flag.rotation.y = 0.35;
              grp.add(flag);
            }
            const [sx, sy] = offsetPoint(idx, off);
            grp.position.set(sx, groundYAt(idx, 30), sy);
            grp.rotation.y = -headingAt(idx) + (off > 0 ? 0 : Math.PI);
            standsGroup.add(grp);
            standSpots.push([sx, sy, len / 2 + 9]);
            return;
          }
        }
      }
    };
    const standsGroup = new THREE.Group();
    scene.add(standsGroup);
    standAt(0, 1, 56);
    standAt(Math.floor(n * 0.3), 1, 42);
    standAt(Math.floor(n * 0.55), -1, 42);
    standAt(Math.floor(n * 0.8), 1, 42);

    // Service blocks (race control / media / hospitality / paddock
    // club): low glass-fronted buildings around the lap, searched
    // outward until the whole footprint clears every part of the
    // circuit by >= 20 m and stays out of the grandstands.
    const svcGlassTex = glassTex.clone();
    svcGlassTex.repeat.set(3, 1);
    svcGlassTex.needsUpdate = true;
    const svcWindowMat = new THREE.MeshStandardMaterial({
      map: svcGlassTex, roughness: 0.28, metalness: 0.35,
      emissive: new THREE.Color("#ffd98a"), emissiveMap: svcGlassTex, emissiveIntensity: 0.15,
    });
    {
      const svcRoofMat = new THREE.MeshStandardMaterial({ color: "#454a55", roughness: 0.6, metalness: 0.25 });
      const svcAcMat = new THREE.MeshStandardMaterial({ color: "#6a707c", roughness: 0.6, metalness: 0.35 });
      const svcCanopyMat = new THREE.MeshStandardMaterial({ color: "#22242c", roughness: 0.55 });
      const svcSpots: [number, number, string][] = [
        [0.13, -1, "RACE CONTROL"], [0.38, 1, "MEDIA CENTRE"],
        [0.63, -1, "HOSPITALITY"], [0.88, 1, "PADDOCK CLUB"],
      ];
      for (const [frac, side0, label] of svcSpots) {
        const idx = Math.floor(frac * n) % n;
        let done = false;
        for (const side of [side0, -side0]) {
          if (done) break;
          if (side < 0 && (idx < n * 0.1 || idx > n * 0.9)) continue; // pit strip
          for (const offAbs of [36, 42, 48, 55]) {
            const off = side * offAbs;
            const [bx, by] = offsetPoint(idx, off);
            if (!footprintClear(idx, off, 12.5, -6, 6, 20)) continue;
            if (!standSpots.every(([sx, sy, r]) => Math.hypot(sx - bx, sy - by) > r + 14)) continue;
            const grp = new THREE.Group();
            // Local -z faces the track (same convention as stands).
            const main = new THREE.Mesh(
              new THREE.BoxGeometry(24, 7.5, 11),
              [buildingMat, buildingMat, svcRoofMat, buildingMat, buildingMat, svcWindowMat],
            );
            main.position.y = 3.75;
            main.castShadow = true;
            main.receiveShadow = true;
            grp.add(main);
            const roofSlab2 = new THREE.Mesh(new THREE.BoxGeometry(25, 0.35, 12), svcRoofMat);
            roofSlab2.position.y = 7.68;
            roofSlab2.castShadow = true;
            grp.add(roofSlab2);
            for (const ax of [-7, 0.5, 7.5]) {
              const ac = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.1, 2.4), svcAcMat);
              ac.position.set(ax, 8.4, 1.5 - Math.abs(ax) * 0.12);
              ac.castShadow = true;
              grp.add(ac);
            }
            const canopy = new THREE.Mesh(new THREE.BoxGeometry(9, 0.25, 2.4), svcCanopyMat);
            canopy.position.set(0, 2.7, -6.6);
            canopy.castShadow = true;
            grp.add(canopy);
            const sign = textPanel(label, "#101014", "#f2f0ea", 11, 1.15);
            sign.rotation.y = Math.PI;
            sign.position.set(0, 6.45, -5.62);
            grp.add(sign);
            grp.position.set(bx, groundYAt(idx, offAbs), by);
            grp.rotation.y = -headingAt(idx) + (off > 0 ? 0 : Math.PI);
            scene.add(grp);
            done = true;
            break;
          }
        }
      }
    }

    // ---- Per-circuit theme scenery: water + boats, dense street
    // buildings, landmark (ferris wheel / hangars+runway / old
    // banking / dunes), palms, cactus. Every placement reuses the
    // existing clearance rules: buildings footprint-checked >= 20 m
    // from every centreline point, trees/plants >= 20.5 m, landmark
    // rims/edges >= ~28 m, water/runway rectangles >= 20 m (searched
    // above). Counts scale with quality; instancing keeps draw calls
    // flat on phones.
    const qScale = quality0 === "low" ? 0.45 : quality0 === "medium" ? 0.75 : 1;
    const tdummy = new THREE.Object3D();
    const themeAnim: {
      ferrisWheel: THREE.Group | null; ferrisR: number; ferrisHubY: number;
      cabins: { m: THREE.Mesh; ph: number }[];
      boats: THREE.Group | null; waterTex: THREE.CanvasTexture | null;
    } = { ferrisWheel: null, ferrisR: 0, ferrisHubY: 0, cabins: [], boats: null, waterTex: null };
    let waterMat: THREE.MeshStandardMaterial | null = null;
    const clearOfStandsPad = (x: number, y: number, pad: number) =>
      standSpots.every(([sx, sy, r]) => Math.hypot(sx - x, sy - y) > r + pad);
    const nearPitStripT = (idx: number, side: number) =>
      side < 0 && (idx < n * 0.1 || idx > n * 0.9);
    const tubeBetween = (
      a: [number, number, number], b: [number, number, number],
      r: number, m: THREE.Material, parent: THREE.Object3D,
    ) => {
      const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
      const dir = vb.clone().sub(va);
      const mesh = new THREE.Mesh(unitCyl, m);
      mesh.scale.set(r * 2, dir.length(), r * 2);
      mesh.position.copy(va).add(vb).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      mesh.castShadow = quality0 !== "low";
      parent.add(mesh);
      return mesh;
    };
    // Search lap fractions / sides / offsets for a landmark centre
    // whose whole footprint (radius clearR) stays >= 20 m clear.
    const findSpot = (fracs: number[], offs: number[], clearR: number) => {
      for (const frac of fracs) {
        const idx = Math.floor(frac * n) % n;
        for (const side of [1, -1]) {
          if (nearPitStripT(idx, side)) continue;
          for (const offAbs of offs) {
            const [x, y] = offsetPoint(idx, side * offAbs);
            if (minTrackDist(x, y, clearR + 21) < clearR + 20) continue;
            if (inWater(x, y, clearR) || inRunway(x, y, clearR)) continue;
            if (!clearOfStandsPad(x, y, clearR)) continue;
            return { idx, x, y, side, offAbs };
          }
        }
      }
      return null;
    };
    const baseYAt = (idx: number, offAbs: number, x: number, y: number) =>
      Math.max(groundYAt(idx, offAbs), terrainH(x, y, offAbs)) - 0.15;

    // Water plane + quay + boats (harbour / marina / lake / sea).
    if (theme.water && waterRect) {
      const wr = waterRect;
      const waveTex = canvasTexture((ctx, s) => {
        ctx.fillStyle = "#cfe2e8";
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 240; i++) {
          ctx.strokeStyle = i % 3 ? "rgba(255,255,255,0.35)" : "rgba(90,140,160,0.4)";
          ctx.lineWidth = 2;
          const x = rand() * s, y = rand() * s, len = 14 + rand() * 42;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + len / 2, y - 3 - rand() * 4, x + len, y);
          ctx.stroke();
        }
      }, 1, 256);
      waveTex.repeat.set(Math.max(4, wr.hw / 16), Math.max(3, wr.hd / 16));
      themeAnim.waterTex = waveTex;
      waterMat = new THREE.MeshStandardMaterial({
        map: waveTex, color: theme.water.color, roughness: 0.16, metalness: 0.08,
        transparent: true, opacity: 0.94,
        emissive: new THREE.Color(theme.water.color), emissiveIntensity: 0.06,
      });
      const water = new THREE.Mesh(new THREE.PlaneGeometry(wr.hw * 2, wr.hd * 2), waterMat);
      water.rotation.set(-Math.PI / 2, 0, 0);
      // PlaneGeometry rotated flat: local x -> world x, local y -> world -z;
      // wrap in a group yawed by -ang to match the searched rectangle.
      const waterGrp = new THREE.Group();
      waterGrp.add(water);
      waterGrp.position.set(wr.cxr, 0.1, wr.cyr);
      waterGrp.rotation.y = -wr.ang;
      water.receiveShadow = true;
      scene.add(waterGrp);
      // Quay along the near edge (local +z side faces the circuit:
      // rect local +y axis points back toward the centroid, which is
      // world -z after the flat rotation... verified by construction:
      // ang = dir + 90deg, so local +z in the group maps to the
      // direction from water centre toward the circuit).
      const quayMat = new THREE.MeshStandardMaterial({ color: "#9a968c", roughness: 0.95 });
      const quay = new THREE.Mesh(new THREE.BoxGeometry(wr.hw * 2, 1.1, 5), quayMat);
      quay.position.set(0, 0.35, wr.hd - 2.5);
      quay.receiveShadow = true;
      waterGrp.add(quay);
      const quayEdge = new THREE.Mesh(
        new THREE.BoxGeometry(wr.hw * 2, 0.24, 0.7),
        new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.8 }),
      );
      quayEdge.position.set(0, 0.95, wr.hd - 0.4);
      waterGrp.add(quayEdge);
      // Boats: instanced hull + cabin + mast + sail, moored in rows
      // near the quay plus a few anchored out. All inside the water
      // rectangle, so the >= 20 m track clearance already holds.
      const boatCount = Math.round(theme.water.boats * qScale);
      if (boatCount > 0) {
        const boats = new THREE.Group();
        const hulls = new THREE.InstancedMesh(unitBox, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55 }), boatCount);
        const cabins = new THREE.InstancedMesh(unitBox, new THREE.MeshStandardMaterial({ color: "#f2f0ea", roughness: 0.6 }), boatCount);
        const masts = new THREE.InstancedMesh(unitCyl, new THREE.MeshStandardMaterial({ color: "#6a707c", roughness: 0.5, metalness: 0.4 }), boatCount);
        const sailGeo = new THREE.PlaneGeometry(1, 1);
        sailGeo.translate(0.5, 0.5, 0);
        const sails = new THREE.InstancedMesh(
          sailGeo,
          new THREE.MeshStandardMaterial({ color: "#f6f2e8", roughness: 0.85, side: THREE.DoubleSide }),
          boatCount,
        );
        const hullCols = ["#f2f0ea", "#2a5a8c", "#c0392f", "#e8e4da", "#1d4e79", "#d8d5cc", "#27a79c"];
        const ca = Math.cos(wr.ang), sa = Math.sin(wr.ang);
        for (let i = 0; i < boatCount; i++) {
          const moored = i < boatCount * 0.7;
          const lx = (rand() * 2 - 1) * wr.hw * 0.92;
          const ly = moored ? wr.hd - 9 - rand() * 16 : (rand() * 2 - 1) * wr.hd * 0.72;
          const wx = wr.cxr + lx * ca - ly * sa;
          const wy = wr.cyr + lx * sa + ly * ca;
          const len = 6.5 + rand() * 8;
          const rotY = moored ? -wr.ang + (rand() - 0.5) * 0.25 : rand() * Math.PI * 2;
          tdummy.position.set(wx, 0.55, wy);
          tdummy.rotation.set(0, rotY, 0);
          tdummy.scale.set(len, 1.15, 2.4 + rand() * 0.9);
          tdummy.updateMatrix();
          hulls.setMatrixAt(i, tdummy.matrix);
          hulls.setColorAt(i, new THREE.Color(hullCols[i % hullCols.length] as string));
          tdummy.position.y = 1.45;
          tdummy.scale.set(len * 0.42, 0.95, 1.9);
          tdummy.updateMatrix();
          cabins.setMatrixAt(i, tdummy.matrix);
          const mastH = 6 + rand() * 5;
          tdummy.position.y = 1 + mastH / 2;
          tdummy.scale.set(0.16, mastH, 0.16);
          tdummy.updateMatrix();
          masts.setMatrixAt(i, tdummy.matrix);
          tdummy.position.y = 1.2;
          tdummy.scale.set(len * 0.34, mastH * 0.82, 1);
          tdummy.updateMatrix();
          sails.setMatrixAt(i, tdummy.matrix);
        }
        boats.add(hulls, cabins, masts, sails);
        scene.add(boats);
        themeAnim.boats = boats;
      }
    }

    // Dense trackside buildings (street / harbour / city themes):
    // three facade variants (window grid / vertical strips / glass
    // curtain) as three instanced draws, footprint-checked >= 20 m
    // like the existing service blocks, out of stands, pit strip
    // and water. Set back further, lower, sparser and colour-varied
    // than the first pass: one beige texture at 42 m filled the
    // cockpit frame with repetitive blocks (Ko Han screenshot).
    if (theme.nearBuildings) {
      const nb = theme.nearBuildings;
      const facadeTex = (kind: number) => canvasTexture((ctx, s) => {
        // Near-white neutral base: instance colour supplies the tint.
        ctx.fillStyle = kind === 2 ? "#dfe5ea" : "#ece9e2";
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 7000; i++) {
          ctx.fillStyle = i % 2 ? "rgba(90,84,72,0.10)" : "rgba(255,255,252,0.14)";
          ctx.fillRect(rand() * s, rand() * s, 2.4, 2);
        }
        const pane = (x: number, y: number, w: number, h: number) => {
          const lit = rand() > 0.96;
          ctx.fillStyle = lit ? "#e3c184"
            : ["#46586a", "#3c4e60", "#5a6e80", "#425466", "#6b7f8e"][Math.floor(rand() * 5)] as string;
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = "rgba(255,255,255,0.30)";
          ctx.fillRect(x, y, w, Math.max(3, h * 0.16));
          ctx.fillStyle = "rgba(24,32,42,0.45)";
          ctx.fillRect(x + w / 2 - 1.5, y, 3, h);
        };
        if (kind === 0) {
          // Window grid, 6 x 7, floor slabs between rows.
          ctx.fillStyle = "rgba(96,90,78,0.35)";
          for (let r = 0; r <= 7; r++) ctx.fillRect(0, (r * s) / 7.6, s, 3);
          for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 6; c++) {
              const x = 26 + c * 78, y = 24 + r * 64;
              ctx.fillStyle = "#f4f1e8"; ctx.fillRect(x - 4, y - 4, 52, 42);
              pane(x, y, 44, 34);
            }
          }
        } else if (kind === 1) {
          // Vertical window strips with balcony slabs.
          for (let c = 0; c < 5; c++) {
            const x = 30 + c * 96;
            ctx.fillStyle = "rgba(96,90,78,0.30)";
            ctx.fillRect(x - 10, 0, 5, s);
            for (let r = 0; r < 7; r++) {
              const y = 22 + r * 64;
              pane(x, y, 58, 40);
              ctx.fillStyle = "rgba(70,66,58,0.55)";
              ctx.fillRect(x - 6, y + 44, 70, 6);
            }
          }
        } else {
          // Glass curtain: big panes, dark mullions.
          for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 6; c++) {
              pane(10 + c * 84, 12 + r * 58, 74, 48);
            }
          }
          ctx.fillStyle = "rgba(38,44,52,0.65)";
          for (let c = 0; c <= 6; c++) ctx.fillRect(6 + c * 84, 0, 5, s);
          for (let r = 0; r <= 8; r++) ctx.fillRect(0, 8 + r * 58, s, 4);
        }
        // Roofline + darker ground-floor plinth with entrances, so
        // blocks sit on the ground instead of floating as slabs.
        ctx.fillStyle = "rgba(64,60,52,0.85)"; ctx.fillRect(0, 0, s, 12);
        ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.fillRect(0, 12, s, 4);
        ctx.fillStyle = "rgba(52,50,46,0.88)"; ctx.fillRect(0, s - 44, s, 44);
        ctx.fillStyle = "rgba(190,205,218,0.75)";
        for (let c = 0; c < 5; c++) ctx.fillRect(34 + c * 100, s - 36, 44, 30);
      }, 1, 512);
      const facadeMats = [0, 1, 2].map((kind) => {
        const tex = facadeTex(kind);
        const mat = new THREE.MeshStandardMaterial({
          map: tex, roughness: kind === 2 ? 0.5 : 0.88,
          metalness: kind === 2 ? 0.1 : 0,
          emissive: new THREE.Color("#ffd98a"), emissiveMap: tex, emissiveIntensity: 0.01,
        });
        nearBuildingMats.push(mat);
        return mat;
      });
      const stepM = nb.stepM / qScale;
      const step = Math.max(2, Math.round((stepM / geom.total) * n));
      const places: { x: number; y: number; base: number; rotY: number; w: number; h: number; d: number; kind: number }[] = [];
      for (let idx = 0; idx < n; idx += step) {
        for (const side of [-1, 1]) {
          if (nearPitStripT(idx, side) || rand() > 0.68) continue;
          const w = 13 + rand() * 14;
          const d = 12 + rand() * 11;
          const h = (nb.h[0] + rand() * (nb.h[1] - nb.h[0])) * (0.42 + rand() * 0.18);
          for (const offAbs of [50, 60, 72, 86]) {
            const off = side * offAbs;
            const [x, y] = offsetPoint(idx, off);
            if (!footprintClear(idx, off, w / 2, -d / 2, d / 2, 20)) continue;
            if (inWater(x, y, Math.max(w, d) / 2) || inRunway(x, y, Math.max(w, d) / 2)) continue;
            if (!clearOfStandsPad(x, y, Math.max(w, d) / 2)) continue;
            places.push({
              x, y, base: baseYAt(idx, offAbs, x, y),
              rotY: -headingAt(idx) + (rand() - 0.5) * 0.2, w, h, d,
              kind: Math.floor(rand() * 3),
            });
            break;
          }
        }
      }
      if (places.length > 0) {
        for (let kind = 0; kind < 3; kind++) {
          const group = places.filter((pl) => pl.kind === kind);
          if (group.length === 0) continue;
          const blocks = new THREE.InstancedMesh(unitBox, facadeMats[kind] as THREE.MeshStandardMaterial, group.length);
          group.forEach((pl, i) => {
            tdummy.position.set(pl.x, pl.base + pl.h / 2, pl.y);
            tdummy.rotation.set(0, pl.rotY, 0);
            tdummy.scale.set(pl.w, pl.h, pl.d);
            tdummy.updateMatrix();
            blocks.setMatrixAt(i, tdummy.matrix);
            const col = new THREE.Color(
              nb.palette[Math.floor(rand() * nb.palette.length)] as string,
            ).multiplyScalar(0.86 + rand() * 0.2);
            // Occasional cool-grey block breaks up beige themes;
            // glass-curtain blocks always lean cool.
            if (kind === 2) col.lerp(new THREE.Color("#b9c9d6"), 0.55);
            else if (rand() < 0.22) col.lerp(new THREE.Color("#c9d4de"), 0.5);
            blocks.setColorAt(i, col);
          });
          blocks.castShadow = false; // big fill already; shadow pass buys little
          blocks.receiveShadow = true;
          scene.add(blocks);
        }
        // Parapet slab + rooftop plant box per building, one draw.
        const roofs = new THREE.InstancedMesh(
          unitBox,
          new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.92 }),
          places.length * 2,
        );
        places.forEach((pl, i) => {
          const tone = 0.42 + ((i * 37) % 10) * 0.022;
          tdummy.rotation.set(0, pl.rotY, 0);
          tdummy.position.set(pl.x, pl.base + pl.h + 0.28, pl.y);
          tdummy.scale.set(pl.w * 1.01, 0.56, pl.d * 1.01);
          tdummy.updateMatrix();
          roofs.setMatrixAt(i * 2, tdummy.matrix);
          roofs.setColorAt(i * 2, new THREE.Color(tone, tone * 0.98, tone * 0.94));
          const ox = Math.sin(i * 12.9898) * pl.w * 0.22;
          const oz = Math.cos(i * 7.233) * pl.d * 0.22;
          tdummy.position.set(
            pl.x + ox * Math.cos(pl.rotY) + oz * Math.sin(pl.rotY),
            pl.base + pl.h + 1.1,
            pl.y - ox * Math.sin(pl.rotY) + oz * Math.cos(pl.rotY),
          );
          tdummy.scale.set(pl.w * 0.34, 1.7, pl.d * 0.36);
          tdummy.updateMatrix();
          roofs.setMatrixAt(i * 2 + 1, tdummy.matrix);
          roofs.setColorAt(i * 2 + 1, new THREE.Color(tone * 1.12, tone * 1.1, tone * 1.05));
        });
        roofs.receiveShadow = true;
        scene.add(roofs);
      }
    }
    // Landmarks.
    if (theme.landmark === "ferris") {
      const spot = findSpot([0.2, 0.42, 0.64, 0.84, 0.08], [72, 88, 104, 62], 34)
        ?? findSpot([0.3, 0.55, 0.78], [58, 70], 26);
      if (spot) {
        const R = spot.offAbs >= 70 ? 25 : 19;
        const hubY = R + 4.5;
        const grp = new THREE.Group();
        const steel = new THREE.MeshStandardMaterial({ color: "#d8dde4", roughness: 0.4, metalness: 0.55 });
        const accent = new THREE.MeshStandardMaterial({ color: "#c8102e", roughness: 0.5 });
        // A-frame legs + cross braces + base platform + booth.
        for (const sz of [-3.2, 3.2]) {
          tubeBetween([-R * 0.58, 0, sz], [0, hubY, 0], 0.42, steel, grp);
          tubeBetween([R * 0.58, 0, sz], [0, hubY, 0], 0.42, steel, grp);
          tubeBetween([-R * 0.4, hubY * 0.42, sz], [R * 0.4, hubY * 0.42, sz], 0.18, steel, grp);
        }
        const platform = new THREE.Mesh(new THREE.BoxGeometry(R * 1.5, 0.7, 11), new THREE.MeshStandardMaterial({ color: "#8f8c82", roughness: 0.95 }));
        platform.position.y = 0.35;
        platform.receiveShadow = true;
        grp.add(platform);
        const booth = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 4), accent);
        booth.position.set(R * 0.62, 1.5, 5.5);
        booth.castShadow = quality0 !== "low";
        grp.add(booth);
        // Rotating wheel: rim + inner rim + spokes + hub (cabins are
        // positioned per-frame so they stay upright while orbiting).
        const wheel = new THREE.Group();
        wheel.position.y = hubY;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.34, 8, 48), steel);
        rim.castShadow = quality0 !== "low";
        wheel.add(rim);
        const rim2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.7, 0.2, 8, 40), steel);
        wheel.add(rim2);
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          tubeBetween([0, 0, 0], [Math.cos(a) * R, Math.sin(a) * R, 0], 0.13, steel, wheel);
        }
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 7.6, 14), accent);
        hub.rotation.x = Math.PI / 2;
        wheel.add(hub);
        grp.add(wheel);
        const cabinCols = ["#c8102e", "#3671c6", "#ffd12e", "#27a79c", "#f47600", "#f2f0ea", "#ff87bc", "#64c4ff"];
        const cabinCount = quality0 === "low" ? 10 : 16;
        for (let i = 0; i < cabinCount; i++) {
          const cabin = new THREE.Mesh(
            new THREE.BoxGeometry(3.1, 2.7, 3.1),
            new THREE.MeshStandardMaterial({
              color: cabinCols[i % cabinCols.length], roughness: 0.5,
              emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.12,
            }),
          );
          cabin.castShadow = quality0 !== "low";
          grp.add(cabin);
          themeAnim.cabins.push({ m: cabin, ph: (i / cabinCount) * Math.PI * 2 });
        }
        grp.position.set(spot.x, baseYAt(spot.idx, spot.offAbs, spot.x, spot.y), spot.y);
        // Wheel face toward the track (axle along the track normal).
        grp.rotation.y = spot.side > 0 ? -headingAt(spot.idx) : Math.PI - headingAt(spot.idx);
        scene.add(grp);
        themeAnim.ferrisWheel = wheel;
        themeAnim.ferrisR = R;
        themeAnim.ferrisHubY = hubY;
      }
    } else if (theme.landmark === "hangars") {
      // Runway strip (rectangle searched >= 20 m clear above).
      if (runwayRect) {
        const rr = runwayRect;
        const runwayTex = canvasTexture((ctx, s) => {
          ctx.fillStyle = "#3c3c44";
          ctx.fillRect(0, 0, s, s);
          for (let i = 0; i < 5000; i++) {
            const v = 48 + Math.floor(rand() * 36);
            ctx.fillStyle = `rgb(${v},${v},${v + 5})`;
            ctx.fillRect(rand() * s, rand() * s, 2, 2);
          }
          ctx.fillStyle = "#e8e4da";
          ctx.fillRect(0, 6, s, 5);
          ctx.fillRect(0, s - 11, s, 5);
          for (let x = 8; x < s; x += 42) ctx.fillRect(x, s / 2 - 3, 24, 6); // centreline dashes
          for (let i = 0; i < 6; i++) ctx.fillRect(10, 18 + i * 36, 34, 14); // threshold bars
        }, 1, 256);
        runwayTex.repeat.set(Math.max(3, rr.hw / 60), 1);
        const runway = new THREE.Mesh(
          new THREE.PlaneGeometry(rr.hw * 2, rr.hd * 2),
          new THREE.MeshStandardMaterial({ map: runwayTex, roughness: 0.95 }),
        );
        runway.rotation.set(-Math.PI / 2, 0, 0);
        const runwayGrp = new THREE.Group();
        runwayGrp.add(runway);
        runwayGrp.position.set(rr.cxr, 0.06, rr.cyr);
        runwayGrp.rotation.y = -rr.ang;
        runway.receiveShadow = true;
        scene.add(runwayGrp);
      }
      // Arched hangars + a small control tower, well back.
      const hangarWall = new THREE.MeshStandardMaterial({ color: "#7c828c", roughness: 0.75, metalness: 0.25 });
      const hangarRoof = new THREE.MeshStandardMaterial({ color: "#5d646e", roughness: 0.65, metalness: 0.35 });
      const hangarDoor = new THREE.MeshStandardMaterial({ color: "#3a4048", roughness: 0.7, metalness: 0.3 });
      let hangars = 0;
      for (const frac of [0.16, 0.38, 0.6, 0.82]) {
        if (hangars >= 3) break;
        const spot = findSpot([frac], [118, 145, 175, 98], 30);
        if (!spot) continue;
        const grp = new THREE.Group();
        const walls = new THREE.Mesh(new THREE.BoxGeometry(36, 7, 27), hangarWall);
        walls.position.y = 3.5;
        walls.castShadow = quality0 !== "low";
        walls.receiveShadow = true;
        grp.add(walls);
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.5, 36, 16), hangarRoof);
        roof.rotation.z = Math.PI / 2;
        roof.scale.set(1, 1, 0.52);
        roof.position.y = 6.4;
        roof.castShadow = quality0 !== "low";
        grp.add(roof);
        const door = new THREE.Mesh(new THREE.BoxGeometry(26, 6.4, 0.4), hangarDoor);
        door.position.set(0, 3.2, -13.6);
        grp.add(door);
        for (let i = -2; i <= 2; i++) {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(0.35, 6.4, 0.5), hangarWall);
          rib.position.set(i * 5.2, 3.2, -13.65);
          grp.add(rib);
        }
        grp.position.set(spot.x, baseYAt(spot.idx, spot.offAbs, spot.x, spot.y), spot.y);
        grp.rotation.y = -headingAt(spot.idx) + (spot.side > 0 ? 0 : Math.PI);
        scene.add(grp);
        hangars++;
        if (hangars === 1) {
          // Control tower beside the first hangar.
          const tower = new THREE.Group();
          const shaft = new THREE.Mesh(new THREE.BoxGeometry(4.2, 17, 4.2), hangarWall);
          shaft.position.y = 8.5;
          shaft.castShadow = quality0 !== "low";
          tower.add(shaft);
          const cab = new THREE.Mesh(
            new THREE.BoxGeometry(7.5, 3.2, 7.5),
            new THREE.MeshStandardMaterial({
              color: "#22303f", roughness: 0.25, metalness: 0.35,
              emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.3,
            }),
          );
          cab.position.y = 18.6;
          tower.add(cab);
          const towerRoof = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.5, 8.4), hangarRoof);
          towerRoof.position.y = 20.4;
          tower.add(towerRoof);
          tower.position.set(spot.x + 30, baseYAt(spot.idx, spot.offAbs, spot.x, spot.y), spot.y + 14);
          if (minTrackDist(tower.position.x, tower.position.z, 42) >= 41 && !inWater(tower.position.x, tower.position.z, 8)) {
            scene.add(tower);
          }
        }
      }
    } else if (theme.landmark === "banking") {
      // Old banked curve hint: an arc of sloped concrete segments
      // with support pillars, distant in the park trees.
      const spot = findSpot([0.24, 0.5, 0.74, 0.05], [125, 150, 175, 110], 66);
      if (spot) {
        const grp = new THREE.Group();
        const concrete = new THREE.MeshStandardMaterial({ color: "#8a877e", roughness: 0.95 });
        const concreteDark = new THREE.MeshStandardMaterial({ color: "#6e6b62", roughness: 0.95 });
        const segCount = quality0 === "low" ? 16 : 26;
        const radius = 58;
        const segs = new THREE.InstancedMesh(unitBox, concrete, segCount);
        const lips = new THREE.InstancedMesh(
          unitBox,
          new THREE.MeshStandardMaterial({ color: "#c8102e", roughness: 0.7 }),
          segCount,
        );
        for (let i = 0; i < segCount; i++) {
          const a = -1.05 + (i / (segCount - 1)) * 2.1;
          const px = Math.sin(a) * radius;
          const pz = (Math.cos(a) - 1) * radius;
          const py = 5.5 + Math.cos(a * 0.8) * 1.6;
          tdummy.position.set(px, py, pz);
          tdummy.rotation.order = "YXZ";
          tdummy.rotation.set(0, -a, 0.52);
          tdummy.scale.set((2.1 * radius) / segCount + 0.6, 0.85, 13.5);
          tdummy.updateMatrix();
          segs.setMatrixAt(i, tdummy.matrix);
          tdummy.position.set(px - Math.cos(a) * 5.4, py + 3.1, pz + Math.sin(a) * 5.4);
          tdummy.scale.set((2.1 * radius) / segCount + 0.6, 0.7, 0.8);
          tdummy.updateMatrix();
          lips.setMatrixAt(i, tdummy.matrix);
          if (i % 4 === 0) {
            const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.6, py, 1.6), concreteDark);
            pillar.position.set(px, py / 2 - 0.4, pz);
            grp.add(pillar);
          }
        }
        tdummy.rotation.order = "XYZ";
        segs.castShadow = quality0 !== "low";
        segs.receiveShadow = true;
        grp.add(segs, lips);
        grp.position.set(spot.x, baseYAt(spot.idx, spot.offAbs, spot.x, spot.y), spot.y);
        grp.rotation.y = -headingAt(spot.idx) + (spot.side > 0 ? 0 : Math.PI);
        scene.add(grp);
      }
    } else if (theme.landmark === "dunes") {
      // Sand dunes: flattened instanced mounds, edge-checked so no
      // dune toe reaches inside the existing 20.5 m vegetation line.
      const duneCount = Math.round(95 * qScale);
      const dunes = new THREE.InstancedMesh(
        new THREE.SphereGeometry(1, 12, 8),
        new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1 }),
        duneCount,
      );
      let placedDunes = 0;
      for (let attempt = 0; attempt < duneCount * 9 && placedDunes < duneCount; attempt++) {
        const idx = Math.floor(rand() * n);
        const side = rand() > 0.5 ? 1 : -1;
        if (nearPitStripT(idx, side)) continue;
        const offAbs = 34 + rand() * 85;
        const [x, y] = offsetPoint(idx, side * offAbs);
        const rx = 7 + rand() * 11;
        const rz = 5 + rand() * 8;
        if (minTrackDist(x, y, 40) < 16.5 + Math.max(rx, rz) * 0.8) continue;
        if (inWater(x, y, 2) || !clearOfStandsPad(x, y, rx)) continue;
        const h = 1.6 + rand() * 3.2;
        tdummy.position.set(x, baseYAt(idx, offAbs, x, y) - h * 0.32, y);
        tdummy.rotation.set(0, rand() * Math.PI, 0);
        tdummy.scale.set(rx, h, rz);
        tdummy.updateMatrix();
        dunes.setMatrixAt(placedDunes, tdummy.matrix);
        dunes.setColorAt(placedDunes, new THREE.Color(
          ["#d8c69a", "#cdb586", "#e2d0a4", "#c4ae7c"][placedDunes % 4] as string,
        ));
        placedDunes++;
      }
      dunes.count = placedDunes;
      dunes.receiveShadow = true;
      scene.add(dunes);
    }

    // Palms (desert / marina / coastal): instanced tilted trunks +
    // alpha frond crowns, same >= 20.5 m line as trees.
    if (theme.palms > 0) {
      const palmCount = Math.round(theme.palms * qScale);
      const frondTex = canvasTexture((ctx, s) => {
        ctx.clearRect(0, 0, s, s);
        ctx.strokeStyle = "#3c7038";
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(4, s / 2); ctx.lineTo(s - 4, s / 2); ctx.stroke();
        ctx.lineWidth = 3;
        for (let x = 14; x < s - 6; x += 11) {
          const len = 34 * (1 - x / (s * 1.5));
          ctx.strokeStyle = x % 22 ? "#478544" : "#356b34";
          ctx.beginPath(); ctx.moveTo(x, s / 2); ctx.lineTo(x + 16, s / 2 - len); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x, s / 2); ctx.lineTo(x + 16, s / 2 + len); ctx.stroke();
        }
      });
      frondTex.repeat.set(1, 1);
      const frondGeo = new THREE.PlaneGeometry(4.4, 1.5);
      frondGeo.translate(2.2, 0, 0);
      const trunks = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.16, 0.3, 1, 7),
        new THREE.MeshStandardMaterial({ color: "#8a7256", roughness: 1 }),
        palmCount,
      );
      const fronds = new THREE.InstancedMesh(
        frondGeo,
        new THREE.MeshStandardMaterial({
          map: frondTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 1,
        }),
        palmCount * 7,
      );
      let placedPalms = 0;
      for (let attempt = 0; attempt < palmCount * 12 && placedPalms < palmCount; attempt++) {
        const idx = Math.floor(rand() * n);
        const side = rand() > 0.5 ? 1 : -1;
        if (nearPitStripT(idx, side)) continue;
        const offAbs = 23 + rand() * 58;
        const [x, y] = offsetPoint(idx, side * offAbs);
        if (minTrackDist(x, y, 21) < 20.5 || inWater(x, y, 1) || !clearOfStandsPad(x, y, 3)) continue;
        const h = 6.5 + rand() * 4.5;
        const lean = 0.06 + rand() * 0.14;
        const rotY = rand() * Math.PI * 2;
        const base = baseYAt(idx, offAbs, x, y);
        tdummy.position.set(x, base + h / 2, y);
        tdummy.rotation.order = "YXZ";
        tdummy.rotation.set(0, rotY, lean);
        tdummy.scale.set(1, h, 1);
        tdummy.updateMatrix();
        trunks.setMatrixAt(placedPalms, tdummy.matrix);
        const topX = x - Math.sin(lean) * (h / 2) * Math.cos(rotY) * 2 * 0.5;
        const topZ = y + Math.sin(lean) * (h / 2) * Math.sin(rotY) * 2 * 0.5;
        const topY = base + Math.cos(lean) * h;
        for (let f = 0; f < 7; f++) {
          tdummy.position.set(topX, topY, topZ);
          tdummy.rotation.set(0, rotY + (f / 7) * Math.PI * 2 + rand() * 0.3, -0.38 - rand() * 0.3);
          const fs = 0.85 + rand() * 0.45;
          tdummy.scale.set(fs, fs, fs);
          tdummy.updateMatrix();
          fronds.setMatrixAt(placedPalms * 7 + f, tdummy.matrix);
        }
        placedPalms++;
      }
      tdummy.rotation.order = "XYZ";
      trunks.count = placedPalms;
      fronds.count = placedPalms * 7;
      trunks.castShadow = quality0 === "high";
      scene.add(trunks, fronds);
    }

    // Cacti (desert-parkland): instanced columns + arms.
    if (theme.cactus) {
      const cactusCount = Math.round(70 * qScale);
      const cactusMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9 });
      const columns = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.42, 1, 3, 8), cactusMat, cactusCount);
      const arms = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.26, 1, 3, 8), cactusMat, cactusCount * 2);
      let placedCactus = 0;
      for (let attempt = 0; attempt < cactusCount * 12 && placedCactus < cactusCount; attempt++) {
        const idx = Math.floor(rand() * n);
        const side = rand() > 0.5 ? 1 : -1;
        if (nearPitStripT(idx, side)) continue;
        const offAbs = 24 + rand() * 72;
        const [x, y] = offsetPoint(idx, side * offAbs);
        if (minTrackDist(x, y, 21) < 20.5 || inWater(x, y, 1) || !clearOfStandsPad(x, y, 3)) continue;
        const h = 2.2 + rand() * 2.6;
        const rotY = rand() * Math.PI * 2;
        const base = baseYAt(idx, offAbs, x, y);
        const tint = new THREE.Color(["#3e7038", "#478544", "#356b34", "#528c44"][placedCactus % 4] as string);
        tdummy.position.set(x, base + h / 2, y);
        tdummy.rotation.set(0, rotY, 0);
        tdummy.scale.set(1, h / 1.84, 1);
        tdummy.updateMatrix();
        columns.setMatrixAt(placedCactus, tdummy.matrix);
        columns.setColorAt(placedCactus, tint);
        for (let a = 0; a < 2; a++) {
          const dir = a === 0 ? 1 : -1;
          const ax = x + Math.cos(rotY) * dir * 0.72;
          const az = y - Math.sin(rotY) * dir * 0.72;
          tdummy.position.set(ax, base + h * (0.52 + a * 0.16), az);
          tdummy.scale.set(1, (h * 0.42) / 1.52, 1);
          tdummy.updateMatrix();
          arms.setMatrixAt(placedCactus * 2 + a, tdummy.matrix);
          arms.setColorAt(placedCactus * 2 + a, tint);
        }
        placedCactus++;
      }
      columns.count = placedCactus;
      arms.count = placedCactus * 2;
      columns.castShadow = quality0 === "high";
      scene.add(columns, arms);
    }

    // Realistic trees: bark-textured trunks + irregular foliage
    // canopies (displaced icosahedrons, leaf-speckle texture).
    const treeCount = Math.round((quality0 === "low" ? 170 : quality0 === "medium" ? 300 : 430) * theme.treeDensity * (batterySaver ? 0.55 : 1));
    const barkTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#6b4a2e"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 260; i++) { const x = rand() * s; ctx.strokeStyle = ["rgba(40,26,14,0.65)","rgba(140,102,64,0.55)","rgba(90,62,36,0.6)"][i % 3] as string; ctx.lineWidth = 1.5 + rand() * 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + (rand() - 0.5) * 22, s * 0.33, x + (rand() - 0.5) * 22, s * 0.66, x + (rand() - 0.5) * 14, s); ctx.stroke(); }
    }, 2, 256);
    const leafTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 22000; i++) {
        ctx.fillStyle = ["rgba(18,55,22,0.55)","rgba(45,105,42,0.5)","rgba(95,155,70,0.42)","rgba(150,190,105,0.32)"][i % 4] as string;
        ctx.beginPath(); ctx.ellipse(rand() * s, rand() * s, 2.6, 1.5, rand() * 3, 0, 7); ctx.fill();
      }
    }, 3, 512);
    const canopyGeo = new THREE.IcosahedronGeometry(2.15, 1);
    { const pos = canopyGeo.attributes.position as THREE.BufferAttribute; const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const d = 1 + (Math.sin(v.x * 4.1 + v.y * 3.3) + Math.cos(v.z * 4.7)) * 0.09; v.multiplyScalar(d); pos.setXYZ(i, v.x, v.y, v.z); }
      canopyGeo.computeVertexNormals(); }
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.34, 3.2, 7), new THREE.MeshStandardMaterial({ color: "#ffffff", map: barkTex, roughness: 1 }), treeCount);
    const canopy = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ color: "#ffffff", map: leafTex, roughness: 1, flatShading: true }), treeCount);
    const canopyTop = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.45, 1), new THREE.MeshStandardMaterial({ color: "#ffffff", map: leafTex, roughness: 1, flatShading: true }), treeCount);
    const dummy = new THREE.Object3D();
    let placedTrees = 0;
    const treeBlobs: [number, number, number, number][] = [];
    const canopyPalette = theme.canopy;
    for (let i = 0; i < treeCount; i++) {
      let tx = 0, ty = 0, tidx = 0, ok = false;
      for (let attempt = 0; attempt < 14 && !ok; attempt++) {
        tidx = Math.floor(rand() * n);
        const off = (rand() > 0.5 ? 1 : -1) * (theme.treeOff[0] + 8 + rand() * Math.max(10, theme.treeOff[1] - theme.treeOff[0]));
        [tx, ty] = offsetPoint(tidx, off);
        ok = minTrackDist(tx, ty, 24) >= 23 && !inWater(tx, ty, 2) && !inRunway(tx, ty, 2);
      }
      if (!ok) continue;
      const sc = (0.75 + rand() * 0.8) * theme.treeH;
      const baseY = groundYAt(tidx, 40);
      const broadleaf = rand() > theme.pineShare;
      const rotY = rand() * Math.PI;
      dummy.position.set(tx, baseY + 1.5 * sc, ty);
      dummy.scale.set(sc, sc, sc);
      dummy.rotation.set(0, rotY, 0);
      dummy.updateMatrix();
      trunk.setMatrixAt(placedTrees, dummy.matrix);
      trunk.setColorAt(placedTrees, new THREE.Color(["#7a4a28", "#8a5a30", "#6b3f22"][placedTrees % 3] as string));
      const col = new THREE.Color(canopyPalette[Math.floor(rand() * canopyPalette.length)] as string);
      const wMul = broadleaf ? 1.3 : 1;
      dummy.position.set(tx, baseY + 4.6 * sc, ty);
      dummy.scale.set(sc * wMul, sc * (broadleaf ? 0.82 : 1), sc * wMul);
      dummy.updateMatrix();
      canopy.setMatrixAt(placedTrees, dummy.matrix);
      canopy.setColorAt(placedTrees, col);
      const topY = baseY + (broadleaf ? 6.9 : 7.7) * sc;
      dummy.position.set(tx, topY, ty);
      dummy.scale.set(sc * wMul * 0.92, sc * (broadleaf ? 0.8 : 1), sc * wMul * 0.92);
      dummy.updateMatrix();
      canopyTop.setMatrixAt(placedTrees, dummy.matrix);
      canopyTop.setColorAt(placedTrees, col.clone().multiplyScalar(1.16));
      treeBlobs.push([tx, baseY, ty, sc * wMul]);
      placedTrees++;
    }
    trunk.count = placedTrees;
    canopy.count = placedTrees;
    canopyTop.count = placedTrees;
    canopy.castShadow = quality0 !== "low";
    canopyTop.castShadow = quality0 !== "low";
    const coneTrees = new THREE.Group();
    coneTrees.add(trunk);
    coneTrees.add(canopy);
    coneTrees.add(canopyTop);
    scene.add(coneTrees);
    // Grounding blob shadows when the shadow map is off (battery
    // saver): trees floated on flat grass without them. One instanced
    // draw, offset away from the sun, soft-edged by low opacity.
    if (!shadowsOn && treeBlobs.length > 0) {
      const blobGeo = new THREE.CircleGeometry(1, 18);
      blobGeo.rotateX(-Math.PI / 2);
      const blobs = new THREE.InstancedMesh(blobGeo, new THREE.MeshBasicMaterial({
        color: "#0c1a0e", transparent: true, opacity: 0.3, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -1,
      }), treeBlobs.length);
      treeBlobs.forEach(([tx, baseY, ty, sc], i) => {
        dummy.position.set(tx - 2.4 * sc, baseY + 0.07, ty - 1.3 * sc);
        dummy.scale.set(3.4 * sc, 1, 2.5 * sc);
        dummy.rotation.set(0, 0.5, 0);
        dummy.updateMatrix();
        blobs.setMatrixAt(i, dummy.matrix);
      });
      blobs.renderOrder = 1;
      scene.add(blobs);
    }

    // Floodlights around the lap (emissive heads; real light follows player)
    const floodHeadMat = new THREE.MeshStandardMaterial({ color: "#2a2a33", emissive: new THREE.Color("#dfeaff"), emissiveIntensity: 0 });
    const floodCount = theme.floodCount;
    const floodSpots: { idx: number; x: number; y: number; side: number }[] = [];
    for (let i = 0; i < floodCount; i++) {
      const idx = Math.floor((i / floodCount) * n);
      const first = i % 2 ? 1 : -1;
      for (const side of [first, -first]) {
        let done = false;
        for (const offAbs of [19.5, 23, 27]) {
          const [fx, fy] = offsetPoint(idx, side * offAbs);
          if (minTrackDist(fx, fy, 18) < 17.5) continue;
          floodSpots.push({ idx, x: fx, y: fy, side });
          done = true;
          break;
        }
        if (done) break;
      }
    }
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.22, 15, 6), postMat, Math.max(1, floodSpots.length));
    const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 1.1, 0.35), floodHeadMat, Math.max(1, floodSpots.length));
    floodSpots.forEach((spot, i) => {
      dummy.position.set(spot.x, groundYAt(spot.idx, 20) + theme.floodH / 2, spot.y);
      dummy.scale.set(1, theme.floodH / 15, 1);
      dummy.rotation.set(0, -headingAt(spot.idx), 0);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      dummy.position.y = groundYAt(spot.idx, 20) + theme.floodH - 0.4;
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    });
    poles.count = floodSpots.length;
    heads.count = floodSpots.length;
    scene.add(poles);
    scene.add(heads);
    // Night race: additive glow halo at each flood head + a soft
    // light cone down to the track (one instanced draw each).
    const floodGlowMat = new THREE.MeshBasicMaterial({
      color: "#bcd8ff", transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const glows = new THREE.InstancedMesh(new THREE.SphereGeometry(2.6, 12, 8), floodGlowMat, Math.max(1, floodSpots.length));
    const floodConeMat = new THREE.MeshBasicMaterial({
      color: "#9fc4ee", transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const cones = new THREE.InstancedMesh(new THREE.ConeGeometry(11, 1, 14, 1, true), floodConeMat, Math.max(1, floodSpots.length));
    floodSpots.forEach((spot, i) => {
      const gy = groundYAt(spot.idx, 20);
      dummy.position.set(spot.x, gy + theme.floodH - 0.4, spot.y);
      dummy.scale.set(1.5, 0.62, 1.5);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      glows.setMatrixAt(i, dummy.matrix);
      dummy.position.set(spot.x, gy + theme.floodH / 2, spot.y);
      dummy.scale.set(1, theme.floodH, 1);
      dummy.updateMatrix();
      cones.setMatrixAt(i, dummy.matrix);
    });
    glows.count = floodSpots.length;
    cones.count = floodSpots.length;
    glows.renderOrder = 5;
    cones.renderOrder = 4;
    scene.add(glows);
    scene.add(cones);

    // Sector + distance + DRS boards: fixed panels angled to face
    // approaching cars (normal against the direction of travel,
    // tipped slightly toward the track), on twin posts with a backing
    // box — not billboards.
    const boardAt = (arcFrac: number, off: number, label: string, bg = "#16161d", fg = "#f2f0ea") => {
      const idx = Math.floor(arcFrac * n) % n;
      let bx = 0, by = 0, ok = false, usedOff = off;
      for (const cand of [off, -off]) {
        [bx, by] = offsetPoint(idx, cand);
        if (minTrackDist(bx, by, 16) >= 15) { ok = true; usedOff = cand; break; }
      }
      if (!ok) return;
      const baseY = Math.max(groundYAt(idx, Math.abs(usedOff)), elevAtIdx(idx) - 0.5);
      const h = headingAt(idx);
      // Panel normal points back down the track and a touch inward.
      const nx = -Math.cos(h) - Math.sin(h) * Math.sign(usedOff) * -0.35;
      const nz = -Math.sin(h) + Math.cos(h) * Math.sign(usedOff) * -0.35;
      const rotY = Math.atan2(nx, nz);
      const grp = new THREE.Group();
      for (const px of [-1.15, 1.15]) {
        const pole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.6, 0.16), postMat);
        pole.position.set(px, 1.8, -0.14);
        grp.add(pole);
      }
      const backing = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.85, 0.12), new THREE.MeshStandardMaterial({ color: "#22242c", roughness: 0.6 }));
      backing.position.set(0, 4.35, -0.07);
      backing.castShadow = true;
      grp.add(backing);
      const panel = textPanel(label, bg, fg, 3.4, 1.75);
      panel.position.set(0, 4.35, 0.01);
      grp.add(panel);
      grp.position.set(bx, baseY, by);
      grp.rotation.y = rotY;
      scene.add(grp);
    };
    boardAt(1 / 3, 15.8, "S2");
    boardAt(2 / 3, 15.8, "S3");
    boardAt(0.995, 15.8, "S1");
    // Braking marker boards 150/100/50 before the slowest corners
    // (detected from curvature in DriveMode), on the outside of the turn.
    const cornerList: { i: number; sign: number }[] = [...(geom.corners ?? [])]
      .sort((a, b) => a.apexKmh - b.apexKmh)
      .slice(0, 6)
      .map((c) => ({ i: c.index, sign: c.sign }));
    for (const c of cornerList) {
      for (const [distM, label] of [[150, "150"], [100, "100"], [50, "50"]] as [number, string][]) {
        const back = Math.round((distM / geom.total) * n);
        boardAt((((c.i - back) % n) + n) % n / n, -c.sign * 15.8, label, "#f2f0ea", "#16161d");
      }
    }
    if (geom.drsZone) {
      let lastDrsBoard = -9999;
      geom.drsZone.forEach((z, i) => {
        const prev = geom.drsZone?.[(i - 1 + n) % n];
        if (z && !prev && i - lastDrsBoard > n * 0.1) {
          lastDrsBoard = i;
          boardAt(i / n, 15.8, "DRS", "#0d3d24", "#2fbf71");
        }
      });
    }

    // Marshal huts + big TV screens + manicured hedges + grass wear
    // patches. All footprint/point-checked against the whole lap and
    // kept out of grandstand footprints and the pit strip.
    const screenMats: THREE.MeshStandardMaterial[] = [];
    {
      const clearOfStandSpots = (x: number, y: number, pad: number) =>
        standSpots.every(([sx, sy, r]) => Math.hypot(sx - x, sy - y) > r + pad);
      const nearPitStrip = (idx: number, side: number) =>
        side < 0 && (idx < n * 0.1 || idx > n * 0.9);
      // --- Marshal huts ---
      const hutFracs: [number, number][] = [[0.09, 1], [0.21, -1], [0.34, 1], [0.47, -1], [0.6, 1], [0.73, -1], [0.86, 1], [0.96, 1]];
      hutFracs.forEach(([frac, side0], hi) => {
        const idx = Math.floor(frac * n) % n;
        for (const side of [side0, -side0]) {
          if (nearPitStrip(idx, side)) continue;
          let placed = false;
          for (const offAbs of [19.5, 22.5, 26]) {
            const off = side * offAbs;
            const [hx, hy] = offsetPoint(idx, off);
            if (!footprintClear(idx, off, 2.9, -1.4, 1.4, 16.8)) continue;
            if (!clearOfStandSpots(hx, hy, 3)) continue;
            const grp = new THREE.Group();
            const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.1, 2.4, 2.7), new THREE.MeshStandardMaterial({ color: "#7a766c", roughness: 0.95 }));
            plinth.position.y = -0.9;
            grp.add(plinth);
            const walls = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.35, 2.4), new THREE.MeshStandardMaterial({ color: "#e6e1d4", roughness: 0.85 }));
            walls.position.y = 1.18;
            walls.castShadow = true;
            grp.add(walls);
            const winBand = new THREE.Mesh(
              new THREE.BoxGeometry(2.5, 0.85, 0.14),
              new THREE.MeshStandardMaterial({ color: "#1d2a38", roughness: 0.25, metalness: 0.35, emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.18 }),
            );
            winBand.position.set(0, 1.62, -1.22);
            grp.add(winBand);
            const hutRoof = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.22, 2.9), new THREE.MeshStandardMaterial({ color: "#e8641c", roughness: 0.65 }));
            hutRoof.position.y = 2.48;
            hutRoof.castShadow = true;
            grp.add(hutRoof);
            const hutSign = textPanel(`M${hi + 1}`, "#16161d", "#f47600", 1.1, 0.62);
            hutSign.rotation.y = Math.PI;
            hutSign.position.set(0, 0.72, -1.24);
            grp.add(hutSign);
            const flagPole3 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.4, 6), postMat);
            flagPole3.position.set(1.7, 1.7, -0.9);
            grp.add(flagPole3);
            const mFlag = new THREE.Mesh(
              new THREE.PlaneGeometry(1.05, 0.65),
              new THREE.MeshStandardMaterial({ color: "#f47600", roughness: 0.85, side: THREE.DoubleSide }),
            );
            mFlag.position.set(2.24, 3.05, -0.9);
            mFlag.rotation.y = 0.4;
            grp.add(mFlag);
            grp.position.set(hx, groundYAt(idx, offAbs), hy);
            grp.rotation.y = -headingAt(idx) + (off > 0 ? 0 : Math.PI);
            scene.add(grp);
            placed = true;
            break;
          }
          if (placed) break;
        }
      });
      // --- Big TV screens facing the track ---
      const screenTex = canvasTexture((ctx, s) => {
        ctx.fillStyle = "#0d1017"; ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = "#e10600"; ctx.fillRect(14, 14, 74, 34);
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 24px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("LIVE", 51, 39);
        // Timing tower rows.
        const towerCols = ["#e10600", "#3671c6", "#f47600", "#27a79c", "#ffd12e", "#e8e4da", "#64c4ff", "#ff87bc"];
        for (let r = 0; r < 8; r++) {
          ctx.fillStyle = "rgba(255,255,255,0.09)";
          ctx.fillRect(14, 64 + r * 22, 118, 17);
          ctx.fillStyle = towerCols[r] as string;
          ctx.fillRect(14, 64 + r * 22, 7, 17);
          ctx.fillStyle = "rgba(255,255,255,0.75)";
          ctx.fillRect(30, 70 + r * 22, 52 - r * 4, 6);
        }
        // Track outline squiggle + car dot.
        ctx.strokeStyle = "#f2f0ea"; ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(168, 196);
        ctx.bezierCurveTo(160, 120, 210, 66, 238, 96);
        ctx.bezierCurveTo(262, 122, 226, 150, 240, 186);
        ctx.bezierCurveTo(248, 208, 196, 216, 168, 196);
        ctx.stroke();
        ctx.fillStyle = "#e10600";
        ctx.beginPath(); ctx.arc(206, 84, 7, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.font = "bold 19px sans-serif"; ctx.textAlign = "left";
        ctx.fillText("F1 ANALYSIS", 150, 36);
      });
      for (const [frac, side0] of [[0.17, 1], [0.44, -1], [0.7, 1]] as [number, number][]) {
        const idx = Math.floor(frac * n) % n;
        for (const side of [side0, -side0]) {
          if (nearPitStrip(idx, side)) continue;
          let placed = false;
          for (const offAbs of [27, 31, 36]) {
            const off = side * offAbs;
            const [sx2, sy2] = offsetPoint(idx, off);
            if (!footprintClear(idx, off, 4.8, -0.6, 0.6, 23)) continue;
            if (!clearOfStandSpots(sx2, sy2, 4)) continue;
            const grp = new THREE.Group();
            for (const px of [-3.4, 3.4]) {
              const pole = new THREE.Mesh(new THREE.BoxGeometry(0.42, 8.6, 0.42), postMat);
              pole.position.set(px, 2.6, 0.5);
              pole.castShadow = true;
              grp.add(pole);
            }
            const screenMat = new THREE.MeshStandardMaterial({
              map: screenTex, roughness: 0.4,
              emissive: new THREE.Color("#ffffff"), emissiveMap: screenTex, emissiveIntensity: 0.5,
            });
            screenMats.push(screenMat);
            const darkMat = new THREE.MeshStandardMaterial({ color: "#16181f", roughness: 0.6 });
            const screen = new THREE.Mesh(
              new THREE.BoxGeometry(9.4, 5.3, 0.4),
              [darkMat, darkMat, darkMat, darkMat, darkMat, screenMat],
            );
            screen.position.y = 7.4;
            screen.castShadow = true;
            grp.add(screen);
            const screenSign = textPanel("F1 ANALYSIS", "#101014", "#f2f0ea", 6.4, 0.85);
            screenSign.rotation.y = Math.PI;
            screenSign.position.set(0, 4.35, -0.24);
            grp.add(screenSign);
            grp.position.set(sx2, groundYAt(idx, offAbs), sy2);
            grp.rotation.y = -headingAt(idx) + (off > 0 ? 0 : Math.PI);
            scene.add(grp);
            placed = true;
            break;
          }
          if (placed) break;
        }
      }
      // --- Manicured hedges outside the fence, intermittent ---
      const hedgeStepM = quality0 === "low" ? 30 : 20;
      const hedgeStep = Math.max(2, Math.round((hedgeStepM / geom.total) * n));
      const hedgePlaces: { idx: number; x: number; y: number }[] = [];
      for (let idx = 0; idx < n; idx += hedgeStep) {
        for (const side of [-1, 1]) {
          if (!theme.hedge || nearPitStrip(idx, side) || rand() > 0.62) continue;
          const [x, y] = offsetPoint(idx, side * 17.6);
          const h = headingAt(idx);
          if (minTrackDist(x, y, 18) < 16.4) continue;
          if (minTrackDist(x + Math.cos(h) * 7.5, y + Math.sin(h) * 7.5, 18) < 15.9) continue;
          if (minTrackDist(x - Math.cos(h) * 7.5, y - Math.sin(h) * 7.5, 18) < 15.9) continue;
          if (!clearOfStandSpots(x, y, -4)) continue;
          hedgePlaces.push({ idx, x, y });
        }
      }
      const hedges = new THREE.InstancedMesh(
        new THREE.SphereGeometry(1, 10, 7),
        new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1 }),
        Math.max(1, hedgePlaces.length),
      );
      hedgePlaces.forEach((pl, i) => {
        dummy.position.set(pl.x, groundYAt(pl.idx, 17.6) + 0.62, pl.y);
        dummy.rotation.set(0, -headingAt(pl.idx), 0);
        dummy.scale.set(5.4 + rand() * 2.2, 0.95 + rand() * 0.4, 1.15 + rand() * 0.4);
        dummy.updateMatrix();
        hedges.setMatrixAt(i, dummy.matrix);
        hedges.setColorAt(i, new THREE.Color(theme.hedgeCols[i % theme.hedgeCols.length] as string));
      });
      hedges.count = hedgePlaces.length;
      hedges.castShadow = quality0 !== "low";
      hedges.receiveShadow = true;
      scene.add(hedges);
      // --- Grass wear / mowing patches (flat tinted discs) ---
      const patchCount = Math.round((quality0 === "low" ? 85 : 210) * (theme.hedge ? 1 : 0.7));
      const patches = new THREE.InstancedMesh(
        new THREE.CircleGeometry(1, 18),
        new THREE.MeshStandardMaterial({
          color: "#ffffff", roughness: 1, transparent: true, opacity: 0.2,
          depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
        }),
        patchCount,
      );
      let placedPatches = 0;
      for (let attempt = 0; attempt < patchCount * 5 && placedPatches < patchCount; attempt++) {
        const idx = Math.floor(rand() * n);
        const offAbs = 19 + rand() * 52;
        const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * offAbs);
        const rx = 3 + rand() * 6, rz = 2.2 + rand() * 4.5;
        // Whole disc must stay beyond the Armco (14.3 m) — a patch
        // edge creeping over the kerb would stain the racing surface.
        if (minTrackDist(x, y, 30) < 15.4 + Math.max(rx, rz)) continue;
        if (inWater(x, y, Math.max(rx, rz)) || inRunway(x, y, Math.max(rx, rz))) continue;
        dummy.position.set(x, groundYAt(idx, offAbs) + 0.05, y);
        dummy.rotation.set(-Math.PI / 2, 0, rand() * Math.PI);
        dummy.scale.set(rx, rz, 1);
        dummy.updateMatrix();
        patches.setMatrixAt(placedPatches, dummy.matrix);
        patches.setColorAt(placedPatches, new THREE.Color(
          theme.patchCols[placedPatches % theme.patchCols.length] as string,
        ));
        placedPatches++;
      }
      patches.count = placedPatches;
      patches.renderOrder = 1;
      scene.add(patches);
      // --- Grass tufts / flower drifts outside the Armco ---
      // Cross-plane instanced tufts (two draws) feather the wall /
      // hoarding / fence line into the grass. Centres stay >= 15.1 m
      // from every centreline point, clear of stands and pit strip.
      const tuftTex = canvasTexture((ctx, s) => {
        ctx.clearRect(0, 0, s, s);
        for (let i = 0; i < 110; i++) {
          const bx = s * (0.14 + rand() * 0.72);
          const lean = (rand() - 0.5) * s * 0.34;
          const top = s * (0.06 + rand() * 0.4);
          ctx.strokeStyle = ["#3d6b34", "#4d7f3e", "#5d8a42", "#2f5c30", "#6b9448"][i % 5] as string;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bx, s);
          ctx.quadraticCurveTo(bx + lean * 0.3, s * 0.6, bx + lean, top);
          ctx.stroke();
        }
        for (let i = 0; i < 16; i++) { // flower heads
          ctx.fillStyle = ["#f2ecd8", "#e8c854", "#e8a8c8"][i % 3] as string;
          ctx.beginPath();
          ctx.arc(s * (0.16 + rand() * 0.68), s * (0.18 + rand() * 0.42), 3.2, 0, 7);
          ctx.fill();
        }
      });
      tuftTex.repeat.set(1, 1);
      {
        const tuftCount = Math.round((quality0 === "low" ? 500 : quality0 === "medium" ? 550 : 950) * theme.tuftMul * (batterySaver ? 0.4 : 1));
        const tuftGeo = new THREE.PlaneGeometry(1.15, 0.62);
        tuftGeo.translate(0, 0.31, 0);
        const tuftMat = new THREE.MeshStandardMaterial({
          map: tuftTex, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 1,
        });
        const tuftsA = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
        const tuftsB = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
        const tuftPalette = theme.tuftTint;
        let placedTufts = 0;
        for (let attempt = 0; attempt < tuftCount * 6 && placedTufts < tuftCount; attempt++) {
          const idx = Math.floor(rand() * n);
          const side = rand() > 0.5 ? 1 : -1;
          if (nearPitStrip(idx, side)) continue;
          const offAbs = 15.6 + rand() * 20;
          const [x, y] = offsetPoint(idx, side * offAbs);
          if (minTrackDist(x, y, 17) < 15.1) continue;
          if (inWater(x, y, 1) || inRunway(x, y, 1)) continue;
          if (!clearOfStandSpots(x, y, 2)) continue;
          const gy = Math.max(groundYAt(idx, offAbs), terrainH(x, y, offAbs)) - 0.04;
          const sc = 0.9 + rand() * 0.8;
          const rot = rand() * Math.PI;
          const tint = new THREE.Color(tuftPalette[Math.floor(rand() * tuftPalette.length)] as string);
          for (const [mesh, extra] of [[tuftsA, 0], [tuftsB, Math.PI / 2]] as [THREE.InstancedMesh, number][]) {
            dummy.position.set(x, gy, y);
            dummy.rotation.set(0, rot + extra, 0);
            dummy.scale.set(sc, 0.7 + rand() * 0.45, sc);
            dummy.updateMatrix();
            mesh.setMatrixAt(placedTufts, dummy.matrix);
            mesh.setColorAt(placedTufts, tint);
          }
          placedTufts++;
        }
        tuftsA.count = placedTufts;
        tuftsB.count = placedTufts;
        tuftsA.receiveShadow = true;
        tuftsB.receiveShadow = true;
        scene.add(tuftsA);
        scene.add(tuftsB);
      }
      // --- Mown field strips: long light/dark grass bands in the
      // infield/outfield that break up the ground texture tiling.
      // Whole strip stays >= ~16 m from the centreline.
      {
        const stripCount = quality0 === "low" ? 70 : 130;
        const strips = new THREE.InstancedMesh(
          new THREE.CircleGeometry(1, 20),
          new THREE.MeshStandardMaterial({
            color: "#ffffff", roughness: 1, transparent: true, opacity: 0.15,
            depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
          }),
          stripCount,
        );
        let placedStrips = 0;
        for (let attempt = 0; attempt < stripCount * 7 && placedStrips < stripCount; attempt++) {
          const idx = Math.floor(rand() * n);
          const offAbs = 34 + rand() * 72;
          const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * offAbs);
          const len = 16 + rand() * 19, wid = 3 + rand() * 2.4;
          const dTrack = minTrackDist(x, y, 90);
          if (dTrack < 16 + len / 2) continue;
          if (inWater(x, y, len / 2) || inRunway(x, y, len / 2)) continue;
          if (!clearOfStandSpots(x, y, 0)) continue;
          const gy = Math.max(groundYAt(idx, offAbs), terrainH(x, y, dTrack)) - 0.02;
          dummy.position.set(x, gy + 0.05, y);
          dummy.rotation.set(-Math.PI / 2, 0, rand() * Math.PI);
          dummy.scale.set(len / 2, wid / 2, 1);
          dummy.updateMatrix();
          strips.setMatrixAt(placedStrips, dummy.matrix);
          strips.setColorAt(placedStrips, new THREE.Color(
            theme.stripCols[placedStrips % theme.stripCols.length] as string,
          ));
          placedStrips++;
        }
        strips.count = placedStrips;
        strips.renderOrder = 1;
        scene.add(strips);
      }
    }

    // Rain streaks + spray/smoke particle pool + skid marks
    const rainCount = Math.round((quality0 === "low" ? 350 : quality0 === "medium" ? 650 : 1100) * particleScale);
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (rand() - 0.5) * 100;
      rainPos[i * 3 + 1] = rand() * 36;
      rainPos[i * 3 + 2] = (rand() - 0.5) * 100;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
    const rainPoints = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#bcd2e8", size: 0.32, transparent: true, opacity: 0.5 }));
    rainPoints.visible = false;
    scene.add(rainPoints);

    const PUFFS = Math.round(260 * particleScale);
    const puffPos = new Float32Array(PUFFS * 3);
    const puffVel = new Float32Array(PUFFS * 3);
    const puffLife = new Float32Array(PUFFS);
    puffPos.fill(-999);
    const puffGeo = new THREE.BufferGeometry();
    puffGeo.setAttribute("position", new THREE.BufferAttribute(puffPos, 3));
    const puffMat = new THREE.PointsMaterial({ color: "#c9c5ba", size: 1.5, transparent: true, opacity: 0.4, depthWrite: false });
    const puffs = new THREE.Points(puffGeo, puffMat);
    scene.add(puffs);
    // Sparks pool (damage scraping): additive orange points, gravity.
    const SPARKS = Math.round(160 * particleScale);
    const sparkPos = new Float32Array(SPARKS * 3);
    const sparkVel = new Float32Array(SPARKS * 3);
    const sparkLife = new Float32Array(SPARKS);
    sparkPos.fill(-999);
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({
      color: "#ffb347", size: 0.16, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    scene.add(sparks);
    let sparkCursor = 0;
    const emitSpark = (x: number, y: number, z: number, vx: number, vy: number, vz: number) => {
      const i = sparkCursor;
      sparkCursor = (sparkCursor + 1) % SPARKS;
      sparkPos.set([x, y, z], i * 3);
      sparkVel.set([vx, vy, vz], i * 3);
      sparkLife[i] = 0.45 + Math.random() * 0.3;
    };
    // Rain spray / rooster tails: bigger, longer-lived mist thrown
    // up behind the rear tyres; dense enough to cut visibility
    // behind AI cars ahead (labelled arcade spray, not CFD).
    const SPRAY = Math.round(420 * particleScale);
    const sprayPos = new Float32Array(SPRAY * 3);
    const sprayVel = new Float32Array(SPRAY * 3);
    const sprayLife = new Float32Array(SPRAY);
    sprayPos.fill(-999);
    const sprayGeo = new THREE.BufferGeometry();
    sprayGeo.setAttribute("position", new THREE.BufferAttribute(sprayPos, 3));
    const sprayMat = new THREE.PointsMaterial({
      color: "#d7e6f2", size: 2.7, transparent: true, opacity: 0.26, depthWrite: false,
    });
    const spray = new THREE.Points(sprayGeo, sprayMat);
    spray.renderOrder = 3;
    scene.add(spray);
    let sprayCursor = 0;
    const emitSpray = (x: number, y: number, z: number, vx: number, vy: number, vz: number) => {
      const i = sprayCursor;
      sprayCursor = (sprayCursor + 1) % SPRAY;
      sprayPos.set([x, y, z], i * 3);
      sprayVel.set([vx, vy, vz], i * 3);
      sprayLife[i] = 0.8 + Math.random() * 0.7;
    };
    let puffCursor = 0;
    const emitPuff = (x: number, y: number, z: number, vx: number, vy: number, vz: number) => {
      const i = puffCursor;
      puffCursor = (puffCursor + 1) % PUFFS;
      puffPos.set([x, y, z], i * 3);
      puffVel.set([vx, vy, vz], i * 3);
      puffLife[i] = 0.9;
    };

    const SKIDS = 240;
    const skidMesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(2.4, 0.42),
      new THREE.MeshBasicMaterial({ color: "#0a0a0c", transparent: true, opacity: 0.55, depthWrite: false }),
      SKIDS,
    );
    skidMesh.rotation.x = 0; // instances carry their own rotation
    let skidCursor = 0;
    let skidTimer = 0;
    for (let i = 0; i < SKIDS; i++) {
      dummy.position.set(0, -10, 0);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      skidMesh.setMatrixAt(i, dummy.matrix);
    }
    scene.add(skidMesh);

    const player = buildCar(stateRef.current.design.body, stateRef.current.design.stripe, stateRef.current.design.wing, false, stateRef.current.design.number, stateRef.current.design.era ?? "2026", stateRef.current.design.pattern ?? "classic", stateRef.current.design.driver ?? DEFAULT_DRIVER);
    scene.add(player.group);
    let remoteRig: CarRig | null = null;
    // Pit crew: simple animated figures at the pit box (visible in a stop).
    const crew = new THREE.Group();
    const crewBodies: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const body = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.26, 0.85, 3, 8),
        new THREE.MeshStandardMaterial({ color: i % 2 ? "#23232c" : "#c8102e", roughness: 0.8 }),
      );
      body.position.set(-3 + i * 0.9, 0.85, i % 2 ? 2.2 : -2.2);
      body.castShadow = true;
      crew.add(body);
      crewBodies.push(body);
      const tyreStack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.5, 14),
        new THREE.MeshStandardMaterial({ color: "#0b0b0d", roughness: 0.95 }),
      );
      tyreStack.position.set(-3 + i * 0.9, 0.25, i % 2 ? 3.1 : -3.1);
      crew.add(tyreStack);
    }
    crew.visible = false;
    scene.add(crew);
    const mirrorCam = new THREE.PerspectiveCamera(50, 3.8, 0.3, 900);
    // Saturated blue ghost, not off-white: at Monaco the white walls
    // washed a #f2f0ea translucent car out entirely where it overlapped
    // the player / itself.
    const ghost = buildCar("#2e7fd9", "#bfe0ff", "#1d4e79", true, stateRef.current.design.number, stateRef.current.design.era ?? "2026", stateRef.current.design.pattern ?? "classic");
    ghost.group.visible = false;
    scene.add(ghost.group);
    const aiCars = new Map<string, CarRig>();
    // ---- Kenney CC0 GLB scenery (lazy, replaces procedural fallback) ----
    let disposed = false;
    const lampMats: THREE.MeshStandardMaterial[] = [];
    type MatOverride = { color?: string; map?: null; emissive?: string; alphaTest?: number; doubleSide?: boolean };
    const MAT_OVERRIDES: Record<string, MatOverride> = {
      leafsDark: { color: theme.leafDark, map: null }, leafsGreen: { color: theme.leafGreen, map: null },
      woodBark: { color: "#5a4030" }, woodBarkDark: { color: "#4a3428" },
      grass: { color: "#3d7a38" }, dirt: { color: "#7a756c" },
      grey: { color: "#bcc1c9" }, _defaultMat: { color: "#d8d5cc" },
      road: { color: "#3a3a44" }, glass: { color: "#5d7d99" }, red: { color: "#c0392f" },
      tankco: { color: "#16161d", map: null }, // fictional sponsor board -> plain panel
      pylon: { color: "#ffd98a", emissive: "#ffca66" },
    };
    const fixMaterial = (src: THREE.Material): THREE.MeshStandardMaterial => {
      const m = (src as THREE.MeshStandardMaterial).clone();
      const ov = MAT_OVERRIDES[m.name];
      if (ov?.color) m.color.set(ov.color);
      if (ov && ov.map === null) m.map = null;
      if (ov?.emissive) { m.emissive.set(ov.emissive); m.emissiveIntensity = 0; lampMats.push(m); }
      if (m.name === "net") { m.alphaTest = 0.3; m.side = THREE.DoubleSide; m.depthWrite = true; }
      m.roughness = Math.max(m.roughness, 0.85);
      m.metalness = 0;
      return m;
    };
    interface Placement { x: number; y: number; z: number; rotY: number; scale: [number, number, number]; tint?: string; flat?: boolean }
    // One InstancedMesh per GLB primitive; geometry is centred on x/z with
    // ground at y=0, then each placement scales to real-world metres.
    const instanced = (template: THREE.Group, places: Placement[], castShadow = false) => {
      if (places.length === 0) return;
      template.updateMatrixWorld(true);
      const bbox = new THREE.Box3().setFromObject(template);
      const center = bbox.getCenter(new THREE.Vector3());
      const size = bbox.getSize(new THREE.Vector3());
      template.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const geo = mesh.geometry.clone();
        geo.applyMatrix4(mesh.matrixWorld);
        geo.translate(-center.x, -bbox.min.y, -center.z);
        const inst = new THREE.InstancedMesh(geo, fixMaterial(mesh.material as THREE.Material), places.length);
        const m4 = new THREE.Matrix4();
        const q = new THREE.Quaternion();
        const e = new THREE.Euler();
        places.forEach((pl, k) => {
          e.set(0, pl.rotY, pl.flat ? Math.PI / 2 : 0);
          q.setFromEuler(e);
          m4.compose(
            new THREE.Vector3(pl.x, pl.y, pl.z), q,
            new THREE.Vector3(pl.scale[0] / size.x, pl.scale[1] / size.y, pl.scale[2] / size.z),
          );
          inst.setMatrixAt(k, m4);
          if (pl.tint) inst.setColorAt(k, new THREE.Color(pl.tint));
        });
        inst.castShadow = castShadow;
        inst.receiveShadow = true;
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        scene.add(inst);
      });
    };
    const placedClone = (template: THREE.Group, parent: THREE.Object3D, x: number, y: number, z: number, rotY: number, scale: [number, number, number]) => {
      const bbox = new THREE.Box3().setFromObject(template);
      const center = bbox.getCenter(new THREE.Vector3());
      const size = bbox.getSize(new THREE.Vector3());
      const obj = template.clone(true);
      obj.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.material = fixMaterial(mesh.material as THREE.Material);
      });
      const wrap = new THREE.Group();
      obj.position.set(-center.x, -bbox.min.y, -center.z);
      wrap.add(obj);
      wrap.scale.set(scale[0] / size.x, scale[1] / size.y, scale[2] / size.z);
      wrap.position.set(x, y, z);
      wrap.rotation.y = rotY;
      parent.add(wrap);
      return wrap;
    };
    // Scenery also stays out of the grandstand footprints and the
    // pit building strip (start-straight local frame).
    const clearOfStands = (x: number, y: number) => {
      if (!standSpots.every(([sx, sy, r]) => Math.hypot(sx - x, sy - y) > r)) return false;
      const dx = x - start[0], dy = y - start[1];
      const along = dx * Math.cos(startHeading) + dy * Math.sin(startHeading);
      const lateral = -dx * Math.sin(startHeading) + dy * Math.cos(startHeading);
      if (Math.abs(along) < 92 && lateral < -17 && lateral > -42) return false;
      return Math.hypot(dx, dy) > 55;
    };
    const lowQ = quality0 === "low";
    const gltfLoader = new GLTFLoader();
    const loadModel = async (url: string) => (await gltfLoader.loadAsync(modelUrl(url))).scene;
    void (async () => {
      const jobs: [string, (t: THREE.Group) => void][] = [
        [fenceUrl, (t) => instanced(t, fencePlaces)],
        [barrierRedUrl, (t) => instanced(t, barrierPlaces.red)],
        [barrierWhiteUrl, (t) => instanced(t, barrierPlaces.white)],
        [coneUrl, (t) => instanced(t, conePlaces)],
        [tyreUrl, (t) => instanced(t, tyrePlaces)],
        [lightPostUrl, (t) => { instanced(t, lightPlaces); poles.visible = false; }],
      ];
      // Placements (deterministic; rejection-sampled against the whole lap).
      // Trees/bushes/rocks are procedural realistic builds above, so only
      // fence/barrier/cone/tyre/light GLBs load here.
      const fencePlaces: Placement[] = [];
      const fenceStepM = lowQ ? 14 : 9;
      const fenceStep = Math.max(2, Math.round((fenceStepM / geom.total) * n));
      for (let idx = 0; idx < n; idx += fenceStep) {
        for (const side of [-15.5, 15.5]) {
          if (side < 0 && (idx < n * 0.045 || idx > n * 0.955)) continue; // pit lane/building side
          const [x, y] = offsetPoint(idx, side);
          const fh = headingAt(idx);
          const fHalf = (fenceStepM + 0.4) / 2;
          if (minTrackDist(x, y, 16) < 14.6) continue;
          if (minTrackDist(x + Math.cos(fh) * fHalf, y + Math.sin(fh) * fHalf, 16) < 14.2) continue;
          if (minTrackDist(x - Math.cos(fh) * fHalf, y - Math.sin(fh) * fHalf, 16) < 14.2) continue;
          fencePlaces.push({ x, y: groundYAt(idx, 15.5), z: y, rotY: -headingAt(idx), scale: [fenceStepM + 0.4, 3.0, 0.25] });
        }
      }
      const barrierPlaces: Record<"red" | "white", Placement[]> = { red: [], white: [] };
      const conePlaces: Placement[] = [];
      const tyrePlaces: Placement[] = [];
      for (const corner of cornerList) {
        const outside = -corner.sign;
        const arcStep = Math.max(1, Math.round((4.2 / geom.total) * n));
        let alt = 0;
        for (let d = -9; d <= 9; d++) {
          const idx = corner.i + d * arcStep;
          const [x, y] = offsetPoint(idx, outside * 12.9);
          if (minTrackDist(x, y, 14) >= 11.8) {
            barrierPlaces[alt++ % 2 ? "white" : "red"].push({ x, y: groundYAt(idx, 12.9), z: y, rotY: -headingAt(idx), scale: [4.3, 0.55, 0.45] });
          }
        }
        for (let d = -1; d <= 1; d++) {
          const idx = corner.i + d * Math.max(1, Math.round((7 / geom.total) * n));
          const [x, y] = offsetPoint(idx, -outside * 9.4);
          if (minTrackDist(x, y, 12) >= 8.6) {
            conePlaces.push({ x, y: groundYAt(idx, 9.4), z: y, rotY: rand() * Math.PI, scale: [0.5, 0.58, 0.5] });
          }
        }
        for (let k = 0; k < 5; k++) {
          const idx = corner.i + (k - 2) * Math.max(1, Math.round((3.2 / geom.total) * n));
          const [x, y] = offsetPoint(idx, outside * 14.1);
          if (minTrackDist(x, y, 15) < 12.6) continue;
          for (let lvl = 0; lvl < 3; lvl++) {
            tyrePlaces.push({
              x, y: groundYAt(idx, 14.1) + 0.21 + lvl * 0.42, z: y, rotY: rand() * Math.PI, scale: [0.42, 0.72, 0.72], flat: true,
              tint: ["#c0392f", "#e8e4da", "#23232b"][(k + lvl) % 3],
            });
          }
        }
      }
      const lightPlaces: Placement[] = floodSpots.map((spot) => ({
        x: spot.x, y: groundYAt(spot.idx, 20), z: spot.y,
        rotY: -headingAt(spot.idx) + (spot.side > 0 ? Math.PI : 0), scale: [2.4, theme.floodH, 1.3] as [number, number, number],
      }));
      const results = await Promise.allSettled(jobs.map(async ([url, build]) => {
        const template = await loadModel(url);
        if (!disposed) build(template);
      }));
      if (!disposed && results.some((r) => r.status === "fulfilled")) {
        lastSkyKey = ""; // re-apply sky so lamp emissives pick up the time of day
      }
    })();


    const applySky = (tod: TimeOfDay, rain: boolean) => {
      const sky = SKY[tod];
      scene.background = new THREE.Color(rain && tod === "day" ? "#5d6b78" : sky.bg);
      const domeCols: Record<TimeOfDay, [string, string]> = {
        day: [theme.skyTop, theme.skyHorizon], sunset: ["#2e2440", "#e88a4e"], night: ["#04060d", "#131c2c"],
      };
      const [top, horizon] = domeCols[tod];
      skyUniforms.top.value.set(rain && tod === "day" ? "#54626e" : top);
      skyUniforms.horizon.value.set(rain && tod === "day" ? "#93a1ab" : horizon);
      if (tod === "day" && !rain) {
        // Natural sky: soft blue zenith to pale hazy horizon.
        skyUniforms.top.value.lerp(new THREE.Color("#4a7fb5"), 0.35);
        skyUniforms.horizon.value.lerp(new THREE.Color("#d7e5ef"), 0.45);
      }
      cloudMats.forEach((cm, i) => {
        cm.opacity = (tod === "night" ? 0.1 : rain ? 0.85 : 0.4) * (i === 0 ? 1 : 0.72);
        cm.color.set(tod === "sunset" ? "#f0b28a" : tod === "night" ? "#5a6a86" : rain ? "#8b98a3" : "#ffffff");
      });
      // Sun disc tracks the directional light; at night it becomes a
      // small pale moon, in rain it disappears behind the cloud deck.
      if (tod === "sunset") {
        sunSprite.position.set(cx - 1650, 190, cy + 620);
        sunSprite.scale.set(760, 760, 1);
        sunSpriteMat.color.set("#ff8a3c");
        sunSpriteMat.opacity = rain ? 0.12 : 0.95;
      } else if (tod === "night") {
        sunSprite.position.set(cx + 1150, 780, cy - 900);
        sunSprite.scale.set(240, 240, 1);
        sunSpriteMat.color.set("#cfe0f4");
        sunSpriteMat.opacity = rain ? 0.08 : 0.85;
      } else {
        sunSprite.position.set(cx + 1250, 640, cy + 700);
        sunSprite.scale.set(560, 560, 1);
        sunSpriteMat.color.set("#fff3d0");
        sunSpriteMat.opacity = rain ? 0.1 : 0.95;
      }
      // Hemisphere tint: sky bounce from above, grass bounce below.
      const hemiCols: Record<TimeOfDay, [string, string]> = {
        day: ["#dfe8ff", theme.hemiGround], sunset: ["#8a6474", "#33281f"], night: ["#2c3d63", "#0d1016"],
      };
      hemi.color.set(rain && tod === "day" ? "#aebac4" : hemiCols[tod][0]);
      hemi.groundColor.set(hemiCols[tod][1]);
      for (const sm of screenMats) sm.emissiveIntensity = tod === "night" ? 1.15 : tod === "sunset" ? 0.8 : 0.5;
      // Wet road: darker + reflective sheen in rain; at night the
      // floodlights streak on the surface (lower roughness, env up).
      asphaltMat.roughness = rain ? (tod === "night" ? 0.16 : 0.34) : tod === "night" ? 0.55 : 0.96;
      asphaltMat.metalness = rain ? 0.42 : tod === "night" ? 0.18 : 0.02;
      asphaltMat.color.set(rain ? "#8d939e" : "#ffffff");
      // Rain cuts visibility: fog closes in (spray does the rest).
      scene.fog = new THREE.Fog(
        tod === "day" && !rain ? new THREE.Color(theme.fogDay) : scene.background,
        rain ? sky.fog[0] * 0.45 : sky.fog[0],
        rain ? sky.fog[1] * 0.52 : sky.fog[1],
      );
      hemi.intensity = sky.hemi * (rain ? 0.8 : 1);
      sun.intensity = sky.sun * (rain ? 0.45 : 1);
      sun.color.set(sky.sunColor);
      renderer.toneMappingExposure = sky.exposure * (isPhone ? 1.07 : 1);
      // Night: stronger env reflections so car paint picks up the
      // floodlights; rain at night is the glossiest combination.
      scene.environmentIntensity = tod === "day" ? (rain ? 0.3 : 0.35) : tod === "sunset" ? 0.4 : rain ? 0.55 : 0.45;
      floodHeadMat.emissiveIntensity = (tod === "night" ? 2.4 : tod === "sunset" ? 1.1 : theme.floodGlow > 1.4 ? 0.35 : 0) * theme.floodGlow;
      for (const lm of lampMats) lm.emissiveIntensity = tod === "night" ? 1.6 : tod === "sunset" ? 0.8 : 0.05;
      windowMat.emissiveIntensity = tod === "day" ? 0.15 : 0.9;
      svcWindowMat.emissiveIntensity = tod === "day" ? 0.15 : 0.85;
      skylineMat.emissiveIntensity = (tod === "night" ? 0.5 : tod === "sunset" ? 0.22 : 0.01) * theme.skylineGlow;
      for (const bm of nearBuildingMats) {
        bm.emissiveIntensity = (tod === "night" ? 0.42 : tod === "sunset" ? 0.18 : 0.008) * theme.skylineGlow;
      }
      fill.intensity = tod === "day" ? (rain ? 0.12 : 0.18) : tod === "sunset" ? 0.14 : 0.07;
      fill.color.set(tod === "sunset" ? "#e8b48f" : "#cfe0f4");
      flood.intensity = (tod === "night" ? 850 : tod === "sunset" ? 380 : 0) * theme.floodGlow;
      floodGlowMat.opacity = (tod === "night" ? 0.22 : tod === "sunset" ? 0.12 : 0) * Math.min(1.4, theme.floodGlow);
      floodConeMat.opacity = (tod === "night" ? 0.03 : tod === "sunset" ? 0.016 : 0) * Math.min(1.4, theme.floodGlow);
      if (waterMat) waterMat.emissiveIntensity = tod === "night" ? 0.16 : tod === "sunset" ? 0.1 : 0.06;
    };
    let lastSkyKey = "";
    const resize = () => {
      const w = host.clientWidth || 640;
      const h = host.clientHeight || 400;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    // Photo mode PNG capture: render one fresh frame, then read pixels
    // in the same task (no preserveDrawingBuffer cost while driving).
    if (stateRef.current.photoRef) {
      stateRef.current.photoRef.current.capture = () => {
        try {
          renderer.render(scene, camera);
          return renderer.domElement.toDataURL("image/png");
        } catch {
          return null;
        }
      };
    }
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const camPos = new THREE.Vector3(cx, 60, cy + 80);
    // Smoothed render pose for the player car (see render loop).
    const renderPose = { x: 0, y: 0, heading: 0, init: false };
    const lookTarget = new THREE.Vector3(cx, 1, cy);
    let raf = 0;
    let idleTimer = 0;
    let last = performance.now();
    let lastLineLevel = "";
    let fpsAccum = 0;
    let fpsFrames = 0;
    let fpsTimer = 0;
    let goodWindows = 0;
    let lowWindows = 0;
    let frameCount = 0;
    let lastDashGear = "";
    // Thermal step-down levels (see applyThermal): sustained fps
    // well under the cap steps ratio/shadows/density down; it never
    // steps back up on a phone or in battery saver (heat soak).
    let thermalLevel = 0;
    let activeRenderS = 0;
    let timeThermalApplied = false;
    let emitScale = 1;
    let mirrorEvery = 1; // 1 = every frame, 2 = half rate, 0 = off
    let lastThermalStepAt = 0;
    const applyThermal = (level: number) => {
      thermalLevel = level;
      const ratioFloor = Math.min(1.18, pixelRatioBase);
      const ratios = [pixelRatioBase, Math.max(ratioFloor, pixelRatioBase - 0.17),
        Math.max(ratioFloor, pixelRatioBase - 0.32), ratioFloor];
      pixelRatioCap = Math.min(pixelRatioCeil, ratios[level] ?? pixelRatioBase);
      renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
      resize();
      const wantShadows = shadowsOn && level < 2;
      if (renderer.shadowMap.enabled !== wantShadows) {
        renderer.shadowMap.enabled = wantShadows;
        sun.castShadow = wantShadows;
        scene.traverse((o) => {
          const m = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(m)) m.forEach((x) => { x.needsUpdate = true; });
          else if (m) m.needsUpdate = true;
        });
      }
      emitScale = [1, 0.75, 0.5, 0.3][level] ?? 1;
      mirrorEvery = level === 0 ? 1 : level === 1 ? 2 : 0;
      cloudGroup.visible = level < 3;
      skidMesh.visible = level < 3;
    };
    const desiredVec = new THREE.Vector3();
    const desiredLookVec = new THREE.Vector3();
    const carVec = new THREE.Vector3();
    const seenAi = new Set<string>();
    const render = (now: number) => {
      const st0 = stateRef.current;
      // Pause rendering while the tab is hidden or the pause menu is
      // open (photo mode still renders for orbit/capture): poll at
      // 5 Hz instead of waking at panel rate to draw nothing.
      if (document.hidden || (st0.paused && !st0.photoMode)) {
        last = now;
        idleTimer = window.setTimeout(() => { raf = requestAnimationFrame(render); }, 200);
        return;
      }
      raf = requestAnimationFrame(render);
      // FPS cap (30 phone/battery-saver, 60 elsewhere; live from
      // settings): skip vsyncs until the frame budget elapses. The
      // 2 ms slack stops a 60 Hz panel dropping a 30 fps frame to
      // 20 fps when the vsync lands a hair early.
      const fpsCap = st0.fpsCap ?? (batterySaver ? 30 : 60);
      if (!st0.photoMode && now - last < 1000 / fpsCap - 2) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      frameCount += 1;
      // Time-based thermal level 1 after 4 min of active rendering
      // on phone/saver (2026-12-27): heat soak is time-driven even
      // when fps holds, so particle emit + mirror rate step down
      // BEFORE the phone throttles — ratio/shadows untouched here;
      // the fps ladder below can still step further if needed.
      if ((isPhone || batterySaver) && !st0.photoMode) {
        activeRenderS += dt;
        if (!timeThermalApplied && activeRenderS > 240 && thermalLevel === 0) {
          timeThermalApplied = true;
          emitScale = Math.min(emitScale, 0.75);
          mirrorEvery = Math.max(mirrorEvery, 2);
        }
      }
      const st = st0;
      const tod = st.timeOfDay ?? "day";
      const skyKey = `${tod}-${st.rain}`;
      if (skyKey !== lastSkyKey) {
        lastSkyKey = skyKey;
        applySky(tod, st.rain);
      }
      // Theme landmark animation: ferris wheel turns slowly (cabins
      // orbit upright), boats bob, harbour water drifts.
      if (themeAnim.ferrisWheel) {
        themeAnim.ferrisWheel.rotation.z += dt * 0.055;
        const baseA = themeAnim.ferrisWheel.rotation.z;
        for (const c of themeAnim.cabins) {
          const a = baseA + c.ph;
          c.m.position.set(
            Math.cos(a) * themeAnim.ferrisR,
            themeAnim.ferrisHubY + Math.sin(a) * themeAnim.ferrisR - 1.9,
            0,
          );
        }
      }
      if (themeAnim.boats) themeAnim.boats.position.y = Math.sin(now / 1400) * 0.09;
      if (themeAnim.waterTex) {
        themeAnim.waterTex.offset.x = (now / 90000) % 1;
        themeAnim.waterTex.offset.y = Math.sin(now / 7000) * 0.01;
      }
      // Thermal auto step-down: sustained fps well under the cap
      // (2 one-second windows, or 1 severe window) steps down one
      // level — pixel ratio, then shadows + particle rate + mirror,
      // then clouds/skid density. Cooldown between steps; step-up
      // only on desktop non-saver Auto after 6 good windows, and
      // never above the base ratio (the old scaler climbing to
      // 1.5x on a 120 Hz phone was the heat source).
      const thermalGuard = (st.quality ?? "auto") === "auto" || batterySaver || isPhone;
      if (thermalGuard && dt > 0 && !st.photoMode) {
        fpsAccum += dt;
        fpsFrames += 1;
        fpsTimer += dt;
        if (fpsTimer > 1 && fpsFrames > 8) {
          const fps = fpsFrames / fpsAccum;
          const cap = st.fpsCap ?? (batterySaver ? 30 : 60);
          const severe = fps < cap * 0.62;
          if (fps < cap * 0.82) {
            lowWindows = severe ? 2 : lowWindows + 1;
            goodWindows = 0;
            if (lowWindows >= 2 && thermalLevel < 3 && now - lastThermalStepAt > 3000) {
              lowWindows = 0;
              lastThermalStepAt = now;
              applyThermal(thermalLevel + 1);
            }
          } else if (fps > cap * 0.97 && !isPhone && !batterySaver && thermalLevel > 0) {
            lowWindows = 0;
            goodWindows += 1;
            if (goodWindows >= 6 && now - lastThermalStepAt > 6000) {
              goodWindows = 0;
              lastThermalStepAt = now;
              applyThermal(thermalLevel - 1);
            }
          } else {
            lowWindows = 0;
            goodWindows = 0;
          }
          fpsAccum = 0; fpsFrames = 0; fpsTimer = 0;
        }
      }
      // Racing-line assist level visibility
      {
        const level = st.racingLineLevel ?? "full";
        const on = st.racingLine !== false;
        lineFull.visible = on && level !== "braking";
        lineBrake.visible = on && level === "braking";
        lineMat.vertexColors = level !== "minimal";
        lineMat.color.set(level === "minimal" ? "#f2f0ea" : "#ffffff");
        lineMat.opacity = level === "minimal" ? 0.38 : 0.78;
        if (level !== lastLineLevel) { lastLineLevel = level; lineMat.needsUpdate = true; }
      }
      const car = carRef.current;
      if (car) {
        const speed = Math.hypot(car.vx, car.vy);
        const carY = car.arc !== undefined ? elevAtArc(car.arc) : elevAtXY(car.x, car.y);
        const pitch = Math.atan(Math.max(-0.12, Math.min(0.12, car.grade ?? gradeAtArc(car.arc ?? 0))));
        // Render interpolation: physics runs at a fixed 120 Hz, phone
        // displays at 60/90/120 Hz — reading the raw pose alternates
        // 1/2 physics steps per frame and judders. Smooth the drawn
        // pose toward physics (velocity feed-forward cancels the lag);
        // snap on reset/teleport. Camera below uses the same pose so
        // car and camera never judder against each other.
        if (!renderPose.init || Math.hypot(car.x - renderPose.x, car.y - renderPose.y) > 6) {
          renderPose.x = car.x; renderPose.y = car.y; renderPose.heading = car.heading; renderPose.init = true;
        } else {
          const kPose = 1 - Math.exp(-dt * 34);
          renderPose.x += (car.x + car.vx * 0.018 - renderPose.x) * kPose;
          renderPose.y += (car.y + car.vy * 0.018 - renderPose.y) * kPose;
          let dhPose = car.heading - renderPose.heading;
          while (dhPose > Math.PI) dhPose -= 2 * Math.PI;
          while (dhPose < -Math.PI) dhPose += 2 * Math.PI;
          renderPose.heading += dhPose * kPose;
        }
        const rx = renderPose.x;
        const ry = renderPose.y;
        const rHeading = renderPose.heading;
        player.group.position.set(rx, carY + 0.05, ry);
        orientCar(player.group, rHeading, pitch, -(car.steer ?? 0) * Math.min(0.05, speed * 0.0006));
        const roadWheel = -(car.steerAngle ?? (car.steer ?? 0) * 0.42 / (1 + speed * 0.016));
        for (const w of player.frontWheels) w.rotation.y = roadWheel;
        for (const w of player.extraFront) w.rotation.y = roadWheel;
        for (const w of player.allWheels) w.rotation.y += (speed * dt) / 0.36;
        player.glbSpin += (speed * dt) / 0.35;
        for (const sp of player.extraSpin) sp.rotation.z = -player.glbSpin;
        for (const w of player.glbWheels) {
          if (w.front) w.wrap.rotation.y = roadWheel;
          w.node.rotation.x = player.glbSpin;
        }
        // Steering wheel turns with input (column axis = local +x);
        // forearms re-aim elbow->glove so hands stay on the rim.
        const steerAngle = -(car.steer ?? 0) * 1.15;
        player.steering.rotation.x = steerAngle;
        for (const fa of player.forearms) {
          const gy = 0.035, gz = fa.side * player.wheelR * 0.94;
          const glove = new THREE.Vector3(
            player.wheelCentre.x - 0.06,
            player.wheelCentre.y + gy * Math.cos(steerAngle) - gz * Math.sin(steerAngle),
            gy * Math.sin(steerAngle) + gz * Math.cos(steerAngle),
          );
          const dir = glove.clone().sub(fa.elbow);
          const len = Math.max(0.05, dir.length());
          fa.mesh.scale.set(0.047, len, 0.047);
          fa.mesh.position.copy(fa.elbow).add(glove).multiplyScalar(0.5);
          fa.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        }
        // Cockpit cam: own helmet/torso hidden (DOM visor edges show
        // instead); arms/gloves/wheel stay visible lower centre.
        player.driverBody.visible = st.cameraMode !== "cockpit" || Boolean(st.photoMode);
        // Dash canvas + shift lights from live dash data.
        {
          const dashData = st.dashRef?.current;
          const kmh = Math.round(speed * 3.6);
          const gearTxt = dashData?.gear ?? "N";
          const rpm = dashData?.rpm ?? 0;
          const redline = dashData?.redline ?? 13600;
          const frac = Math.max(0, Math.min(1, rpm / Math.max(1, redline)));
          player.shiftLights.forEach((mat, i) => {
            const on = frac > 0.52 + i * 0.048;
            mat.emissiveIntensity += ((on ? 2.6 : 0.06) - mat.emissiveIntensity) * Math.min(1, dt * 18);
          });
          if (player.dash) {
            const key = `${gearTxt}|${kmh}|${Math.round(frac * 20)}|${dashData?.drs ? 1 : 0}`;
            const dashDue = !(batterySaver || thermalLevel >= 1)
              || frameCount % 3 === 0 || gearTxt !== lastDashGear;
            if (key !== player.dash.key && dashDue) {
              lastDashGear = gearTxt;
              player.dash.key = key;
              const c = player.dash.ctx;
              c.setTransform(1.5, 0, 0, 1.5, 0, 0);
              c.fillStyle = "#0b0e14"; c.fillRect(0, 0, 256, 160);
              c.strokeStyle = "rgba(150,165,185,0.35)"; c.lineWidth = 2;
              c.strokeRect(1, 1, 254, 158);
              c.strokeStyle = "rgba(150,165,185,0.22)"; c.lineWidth = 1.5;
              c.beginPath(); c.moveTo(128, 34); c.lineTo(128, 146); c.stroke();
              // shift bar
              for (let i = 0; i < 10; i++) {
                c.fillStyle = frac > 0.52 + i * 0.048 ? (i < 5 ? "#2fbf71" : i < 8 ? "#ffd12e" : "#e10600") : "#23232c";
                c.fillRect(14 + i * 23.4, 10, 19, 10);
              }
              c.textAlign = "center";
              c.fillStyle = "#f2f0ea";
              c.font = "900 84px sans-serif";
              c.fillText(gearTxt, 82, 118);
              c.font = "800 44px sans-serif";
              c.fillText(String(kmh), 182, 96);
              c.font = "700 19px sans-serif";
              c.fillStyle = "#9b978c";
              c.fillText("km/h", 182, 122);
              if (dashData?.drs) {
                c.fillStyle = "#2fbf71";
                c.font = "900 24px sans-serif";
                c.fillText("DRS", 182, 150);
              }
              player.dash.tex.needsUpdate = true;
            }
          }
        }
        // Damage visuals: front wing droops + loose flap flutters.
        {
          const dmg = Math.max(0, Math.min(100, car.damage ?? 0));
          const droop = dmg / 100;
          player.frontWing.rotation.x = droop * 0.16;
          player.frontWing.position.y = -droop * 0.07;
          if (player.fwFlap) {
            player.fwFlap.rotation.x = -0.38 + (dmg > 25 ? Math.sin(now / 47) * 0.14 * droop + droop * 0.5 : 0);
          }
        }
        player.drsFlap.rotation.z = car.drsOpen ? 0.55 : 0.08;
        const braking = st.brakingRef?.current ?? false;
        for (const gm of player.brakeGlow) gm.emissiveIntensity += ((braking && speed > 12 ? 2.6 : 0) - gm.emissiveIntensity) * Math.min(1, dt * 9);
        player.rainLight.emissiveIntensity = st.rain ? (Math.sin(now / 130) > 0 ? 3 : 0.2) : 0;
        const ringColor = COMPOUND_RING[car.compound ?? "medium"] ?? "#ffd12e";
        // Tyre temperature visual: rings glow orange when overheating,
        // blue-tinted when cold, plain compound colour in the window.
        const tyreTemp = car.tyreTemp ?? 95;
        for (const rm of player.compoundRings) {
          rm.color.set(ringColor);
          if (tyreTemp > 114) {
            rm.emissive.set("#ff4400");
            rm.emissiveIntensity = Math.min(1.6, (tyreTemp - 114) * 0.08);
          } else if (tyreTemp < 82) {
            rm.emissive.set("#2255aa");
            rm.emissiveIntensity = Math.min(0.9, (82 - tyreTemp) * 0.04);
          } else {
            rm.emissiveIntensity = 0;
          }
        }
        // Smoke (wheelspin/off-track), spray (rain), skid marks (hard cornering/braking)
        const fx = Math.cos(rHeading);
        const fy = Math.sin(rHeading);
        const throttle = st.throttleRef?.current ?? false;
        if ((throttle && speed < 14) || car.offTrack) {
          puffMat.color.set(car.offTrack ? "#a3916b" : "#d8d5cc");
          for (let k = 0; k < Math.max(1, Math.round(2 * emitScale)); k++) {
            emitPuff(car.x - fx * 2 + (rand() - 0.5), carY + 0.4, car.y - fy * 2 + (rand() - 0.5), -fx * 3 + (rand() - 0.5) * 2, 1.6 + rand(), -fy * 3 + (rand() - 0.5) * 2);
          }
        }
        // Damage smoke from the nose + sparks from the broken wing.
        if ((car.damage ?? 0) > 32 && speed > 6) {
          puffMat.color.set("#5a5a60");
          const rate = Math.max(1, Math.round(((car.damage ?? 0) > 65 ? 3 : 2) * emitScale));
          for (let k = 0; k < rate; k++) {
            emitPuff(car.x + fx * 2.2 + (rand() - 0.5) * 0.5, carY + 0.45, car.y + fy * 2.2 + (rand() - 0.5) * 0.5,
              -fx * speed * 0.16 + (rand() - 0.5), 1.8 + rand() * 1.4, -fy * speed * 0.16 + (rand() - 0.5));
          }
        }
        if ((car.damage ?? 0) > 48 && speed > 16) {
          for (let k = 0; k < Math.max(1, Math.round(3 * emitScale)); k++) {
            const side = rand() > 0.35 ? 1 : -1;
            emitSpark(
              car.x + fx * 2.55 - fy * side * 0.92, carY + 0.1, car.y + fy * 2.55 + fx * side * 0.92,
              -fx * (6 + rand() * 9) + (rand() - 0.5) * 3, 1 + rand() * 2.6, -fy * (6 + rand() * 9) + (rand() - 0.5) * 3,
            );
          }
        }
        if (st.rain && speed > 14) {
          // Rooster tail: twin plumes from the rear tyres arcing up
          // and back, denser/taller with speed.
          const nSpray = Math.max(1, Math.round((speed > 45 ? 7 : speed > 28 ? 5 : 3) * emitScale));
          for (let k = 0; k < nSpray; k++) {
            const side = k % 2 === 0 ? -0.85 : 0.85;
            emitSpray(
              car.x - fx * 2.1 - fy * side + (rand() - 0.5) * 0.4,
              carY + 0.35 + rand() * 0.3,
              car.y - fy * 2.1 + fx * side + (rand() - 0.5) * 0.4,
              -fx * speed * (0.3 + rand() * 0.22) + (rand() - 0.5) * 2.4,
              3.2 + rand() * speed * 0.075,
              -fy * speed * (0.3 + rand() * 0.22) + (rand() - 0.5) * 2.4,
            );
          }
        }
        skidTimer -= dt;
        if (skidTimer <= 0 && speed > 16 && (Math.abs(car.steer ?? 0) > 0.62 || braking)) {
          skidTimer = 0.05;
          for (const side of [-0.85, 0.85]) {
            const i = skidCursor;
            skidCursor = (skidCursor + 1) % SKIDS;
            dummy.position.set(car.x - fx * 1.95 - fy * side, carY + 0.075, car.y - fy * 1.95 + fx * side);
            dummy.scale.set(1, 1, 1);
            dummy.rotation.set(-Math.PI / 2, 0, car.heading);
            dummy.updateMatrix();
            skidMesh.setMatrixAt(i, dummy.matrix);
          }
          skidMesh.instanceMatrix.needsUpdate = true;
        }
        // Chase camera (racing-game framing): car large in the lower
        // centre, horizon level, track + apex ahead visible. Phone
        // landscape gets a narrower vertical FOV so the wide aspect
        // does not distort the edges. TV mode = high/far broadcast.
        const steerNow = car.steer ?? 0;
        const tvCam = st.cameraMode === "tv";
        const back = (tvCam ? 15.5 : 5.7 + speed * 0.013) * (st.cameraDistance ?? 1);
        const up = (tvCam ? 6.8 : 1.95 + speed * 0.005) * (st.cameraHeight ?? 1);
        const latOff = tvCam ? 0 : -steerNow * Math.min(0.45, speed * 0.008);
        // Velocity feed-forward cancels chase lag (at 58 m/s a plain
        // lerp trails ~13 m extra and the car shrinks in frame).
        const desired = desiredVec.set(
          rx + car.vx * 0.06 - fx * back - fy * latOff, carY + up,
          ry + car.vy * 0.06 - fy * back + fx * latOff);
        // Never clip through walls/structures on hairpins: pull the
        // camera toward the car until it is back over the circuit.
        for (const pull of [1, 0.78, 0.58, 0.4]) {
          const px = rx + (desired.x - rx) * pull;
          const pz = ry + (desired.z - ry) * pull;
          // Over the circuit/runoff is safe (structures clear >= 19 m
          // from the centreline); only pull in when the camera has
          // swung outside the runoff toward a wall/structure.
          if (minTrackDist(px, pz, 20) <= 13 || pull === 0.4) {
            desired.x = px; desired.z = pz;
            desired.y = carY + up * (0.55 + 0.45 * pull);
            break;
          }
        }
        desired.y = Math.max(desired.y, elevAtXY(desired.x, desired.z) + up * 0.8);
        const lookAhead = tvCam ? 11 : 6.5 + speed * 0.07;
        const lookLat = tvCam ? 0 : steerNow * Math.min(1.3, speed * 0.02);
        const lookX = rx + fx * lookAhead - fy * lookLat;
        const lookZ = ry + fy * lookAhead + fx * lookLat;
        const desiredLook = desiredLookVec.set(lookX, elevAtXY(lookX, lookZ) + 0.85, lookZ);
        if (camPos.distanceTo(desired) > 18 || camPos.distanceTo(carVec.set(rx, carY, ry)) < 4.2) {
          // First frame / reset / teleport / mode switch: snap instead
          // of a long swoop through the car or trackside structures.
          camPos.copy(desired);
          lookTarget.copy(desiredLook);
        }
        camPos.lerp(desired, 1 - Math.exp(-dt * (8 + speed * 0.06)));
        camera.position.copy(camPos);
        camera.up.set(0, 1, 0);
        // Natural camera shake (adjustable, 0 = off): road texture at
        // speed, kerb/off-track buzz, braking judder. Layered sines at
        // incommensurate rates so it never looks like a metronome.
        const shakeMul = st.cameraShake ?? 1;
        const brakingNow = st.brakingRef?.current ?? false;
        const shakeAmp = shakeMul * (
          0.004 * Math.min(1, speed / 60)
          + (car.offTrack ? 0.035 * Math.min(1, speed / 40) : 0)
          + (brakingNow && speed > 25 ? 0.01 : 0)
        );
        if (shakeAmp > 0.0015 && !st.photoMode && !tvCam && st.cameraMode !== "cockpit") {
          camera.position.y += (Math.sin(now / 31) + Math.sin(now / 17.3) * 0.55) * shakeAmp * 0.66;
          camera.position.x += Math.sin(now / 47) * shakeAmp * 0.5;
          camera.position.z += Math.sin(now / 53) * shakeAmp * 0.4;
        }
        lookTarget.lerp(desiredLook, 1 - Math.exp(-dt * 10));
        camera.lookAt(lookTarget);
        const aspect = host.clientWidth / Math.max(1, host.clientHeight);
        const baseFov = tvCam ? 44 : aspect > 1.9 ? 52 : aspect > 1.35 ? 56 : 64;
        const targetFov = st.fovEffect === false ? baseFov : baseFov + Math.min(8, speed * 0.09);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 2.2));
          camera.updateProjectionMatrix();
        }
        if ((st.cameraMode === "cockpit" || st.cameraMode === "nose" || st.cameraMode === "pod") && !st.photoMode) {
          // Eye points (car-local metres: fwd/up/lat, look target the
          // same): cockpit = driver eye above/behind halo; nose =
          // mounted over the nose looking down-forward so the front
          // wing + both front tyres frame the bottom of the shot with
          // the track close ahead; pod = outboard over the sidepod
          // looking along it, so sidepod flank, front tyre and mirror
          // are all in frame. (The old nose eye sat at the wing tip
          // looking level 45 m ahead — wing/tyres were behind/below
          // the frame; the old pod eye was a centreline T-cam whose
          // sidepod/mirror fell below the frame. Both read as empty.)
          // Cockpit framing (Ko Han: "စီယာတိုင်ကို မြင်ရတဲ့ပုံလေ" —
          // the view where the steering wheel is visible): eye just
          // behind/above the helmet, pitched down so the wheel +
          // gloves + dash sit lower-centre and are NEVER cropped,
          // including phone landscape (915x412, aspect ~2.7). Wheel
          // centre lands ~74% down the frame; horizon upper third.
          // Nose/pod offsets scale off the era geometry so classic
          // cars (shorter nose, narrower track) frame the same way;
          // portrait pulls back + widens FOV (wing centre/nose/track
          // stay in frame; both tyres need landscape width).
          const aspectNow = host.clientWidth / Math.max(1, host.clientHeight);
          const portraitEye = aspectNow <= 1.35;
          const eraCfg = ERAS[st.design.era ?? "2026"] ?? ERA_BASE;
          const eye = st.cameraMode === "nose"
            ? portraitEye
              ? {
                  fwd: eraCfg.frontX - 1.83, up: eraCfg.helmetY + 0.38, lat: 0, latSteer: 0,
                  lookFwd: 8, lookUp: 0, lookLat: 0, lookSteer: 0.9, fov: 70,
                }
              : {
                  fwd: eraCfg.frontX - 1.23, up: eraCfg.helmetY + 0.18, lat: 0, latSteer: 0,
                  lookFwd: 8.5, lookUp: 0.05, lookLat: 0, lookSteer: 0.9, fov: 58,
                }
            : st.cameraMode === "pod"
              ? {
                  fwd: eraCfg.helmetX - 0.52, up: eraCfg.helmetY + 0.18,
                  lat: eraCfg.halfW + (portraitEye ? -0.07 : 0.05), latSteer: 0,
                  lookFwd: 7, lookUp: 0.25, lookLat: portraitEye ? 0.35 : 0.3,
                  lookSteer: 0.9, fov: portraitEye ? 66 : 58,
                }
              : {
                  fwd: -0.48, up: 1.36, lat: 0, latSteer: 0.03,
                  lookFwd: 16,
                  lookUp: 1.36 + (aspectNow > 1.9 ? -1.9 : aspectNow > 1.35 ? -1.8 : -1.5),
                  lookLat: 0, lookSteer: 4.2,
                  fov: aspectNow > 1.9 ? 52 : aspectNow > 1.35 ? 56 : 64,
                };
          const cShake = shakeAmp * (st.cameraMode === "cockpit" ? 1.5 : 1);
          const eyeLat = eye.lat + steerNow * eye.latSteer;
          camera.position.set(
            rx + fx * eye.fwd - fy * eyeLat,
            carY + eye.up + (Math.sin(now / 29) + Math.sin(now / 16.7) * 0.5) * cShake * 0.7,
            ry + fy * eye.fwd + fx * eyeLat);
          // Head roll into the corner (cockpit only, subtle).
          const roll = st.cameraMode === "cockpit"
            ? steerNow * Math.min(0.045, speed * 0.0007) * shakeMul
            : 0;
          camera.up.set(-fy * roll, 1, fx * roll).normalize();
          const lookLatNow = eye.lookLat + steerNow * eye.lookSteer;
          const eyeLookX = rx + fx * eye.lookFwd - fy * lookLatNow;
          const eyeLookZ = ry + fy * eye.lookFwd + fx * lookLatNow;
          // Look height is car-relative (not terrain at the look
          // point) so the pitch — and the wing/tyre framing — stays
          // put on hills instead of swinging with the grade.
          const eyeLookY = carY + eye.lookUp;
          camera.lookAt(eyeLookX, eyeLookY, eyeLookZ);
          camPos.copy(camera.position);
          lookTarget.set(eyeLookX, eyeLookY, eyeLookZ);
          const eyeFov = st.fovEffect === false ? eye.fov : eye.fov + Math.min(7, speed * 0.09);
          if (Math.abs(camera.fov - eyeFov) > 0.05) {
            camera.fov += (eyeFov - camera.fov) * (1 - Math.exp(-dt * 2.2));
            camera.updateProjectionMatrix();
          }
        }
        if (st.photoMode && st.photoRef) {
          // Photo mode orbit camera (drag in DriveMode updates orbit).
          const orbit = st.photoRef.current.orbit;
          const ox = Math.cos(orbit.el) * Math.cos(orbit.az) * orbit.dist;
          const oz = Math.cos(orbit.el) * Math.sin(orbit.az) * orbit.dist;
          const oy = Math.sin(orbit.el) * orbit.dist;
          camera.position.set(car.x + ox, carY + 0.8 + oy, car.y + oz);
          camera.lookAt(car.x, carY + 0.8, car.y);
          camPos.copy(camera.position);
          lookTarget.set(car.x, carY + 0.8, car.y);
          if (Math.abs(camera.fov - 55) > 0.05) { camera.fov = 55; camera.updateProjectionMatrix(); }
        }
        // Pit crew at the player's pit box while a stop runs.
        const pitT = st.pitTimerRef?.current ?? 0;
        crew.visible = pitT > 0;
        if (crew.visible) {
          crew.position.set(car.x, carY, car.y);
          crew.rotation.y = -car.heading;
          crewBodies.forEach((b, i) => { b.position.y = 0.85 + Math.abs(Math.sin(now / 130 + i * 1.3)) * 0.16; });
        }
        // P2P remote car (live position from the data channel).
        const rem = st.remoteRef?.current;
        if (rem && Date.now() - rem.ts < 4000) {
          if (!remoteRig) {
            const remPattern = LIVERY_PATTERN_IDS[
              [...rem.color].reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 0) % LIVERY_PATTERN_IDS.length
            ] as LiveryPattern;
            remoteRig = buildCar(rem.color, "#f2f0ea", "#16161d", false, "", "2026", remPattern);
            scene.add(remoteRig.group);
          }
          remoteRig.group.visible = true;
          remoteRig.group.position.set(rem.x, elevAtXY(rem.x, rem.y) + 0.05, rem.y);
          orientCar(remoteRig.group, rem.h, 0, 0);
          remoteRig.glbSpin += dt * 16;
          for (const sp of remoteRig.extraSpin) sp.rotation.z = -remoteRig.glbSpin;
          for (const w of remoteRig.glbWheels) w.node.rotation.x = remoteRig.glbSpin;
        } else if (remoteRig) {
          remoteRig.group.visible = false;
        }
        sun.position.set(car.x + (tod === "sunset" ? -140 : 90), carY + (tod === "sunset" ? 42 : 130), car.y + 50);
        sun.target.position.set(car.x, carY, car.y);
        flood.position.set(car.x, carY + 26, car.y);
        rainPoints.visible = st.rain;
        if (st.rain && (thermalLevel < 2 || frameCount % 2 === 0)) {
          rainPoints.position.set(car.x, carY, car.y);
          const arr = rainGeo.attributes.position as THREE.BufferAttribute;
          const rainDt = dt * (thermalLevel >= 2 ? 2 : 1);
          for (let i = 0; i < rainCount; i++) {
            let y = arr.getY(i) - rainDt * 48;
            if (y < 0) y = 36;
            arr.setY(i, y);
          }
          arr.needsUpdate = true;
        }
      }
      // Particle pool update
      let puffDirty = false;
      for (let i = 0; i < PUFFS; i++) {
        if ((puffLife[i] ?? 0) <= 0) continue;
        puffLife[i] = (puffLife[i] ?? 0) - dt;
        puffDirty = true;
        if ((puffLife[i] ?? 0) <= 0) {
          puffPos.set([-999, -999, -999], i * 3);
          continue;
        }
        puffPos[i * 3] = (puffPos[i * 3] ?? 0) + (puffVel[i * 3] ?? 0) * dt;
        puffPos[i * 3 + 1] = (puffPos[i * 3 + 1] ?? 0) + (puffVel[i * 3 + 1] ?? 0) * dt;
        puffPos[i * 3 + 2] = (puffPos[i * 3 + 2] ?? 0) + (puffVel[i * 3 + 2] ?? 0) * dt;
      }
      if (puffDirty) puffGeo.attributes.position.needsUpdate = true;
      let sparkDirty = false;
      for (let i = 0; i < SPARKS; i++) {
        if ((sparkLife[i] ?? 0) <= 0) continue;
        sparkDirty = true;
        sparkLife[i] = (sparkLife[i] ?? 0) - dt;
        if ((sparkLife[i] ?? 0) <= 0) { sparkPos.set([-999, -999, -999], i * 3); continue; }
        sparkVel[i * 3 + 1] = (sparkVel[i * 3 + 1] ?? 0) - 13 * dt;
        sparkPos[i * 3] = (sparkPos[i * 3] ?? 0) + (sparkVel[i * 3] ?? 0) * dt;
        sparkPos[i * 3 + 1] = Math.max(0.03, (sparkPos[i * 3 + 1] ?? 0) + (sparkVel[i * 3 + 1] ?? 0) * dt);
        sparkPos[i * 3 + 2] = (sparkPos[i * 3 + 2] ?? 0) + (sparkVel[i * 3 + 2] ?? 0) * dt;
      }
      if (sparkDirty) sparkGeo.attributes.position.needsUpdate = true;
      let sprayDirty = false;
      for (let i = 0; i < SPRAY; i++) {
        if ((sprayLife[i] ?? 0) <= 0) continue;
        sprayDirty = true;
        sprayLife[i] = (sprayLife[i] ?? 0) - dt;
        if ((sprayLife[i] ?? 0) <= 0) { sprayPos.set([-999, -999, -999], i * 3); continue; }
        sprayVel[i * 3 + 1] = (sprayVel[i * 3 + 1] ?? 0) - 5.5 * dt;
        sprayVel[i * 3] = (sprayVel[i * 3] ?? 0) * (1 - dt * 0.9);
        sprayVel[i * 3 + 2] = (sprayVel[i * 3 + 2] ?? 0) * (1 - dt * 0.9);
        sprayPos[i * 3] = (sprayPos[i * 3] ?? 0) + (sprayVel[i * 3] ?? 0) * dt;
        sprayPos[i * 3 + 1] = Math.max(0.15, (sprayPos[i * 3 + 1] ?? 0) + (sprayVel[i * 3 + 1] ?? 0) * dt);
        sprayPos[i * 3 + 2] = (sprayPos[i * 3 + 2] ?? 0) + (sprayVel[i * 3 + 2] ?? 0) * dt;
      }
      if (sprayDirty) sprayGeo.attributes.position.needsUpdate = true;
      // AI cars (up to 19 in Race Weekend) + physical safety car
      // through the same car path with its special livery/flag.
      const scNow = st.safetyCarRef?.current;
      const aiList = st.showAi
        ? (scNow ? [...aiRef.current, scNow] : aiRef.current)
        : [];
      const seen = seenAi;
      seen.clear();
      for (const ai of aiList) {
        seen.add(ai.code);
        let rig = aiCars.get(ai.code);
        if (!rig) {
          // Era: safety car stays modern; AI matches the player's
          // era, or a deterministic mixed-era field when selected.
          const aiEra: CarEra = ai.safetyCar
            ? "2026"
            : st.design.aiMixedEras
              ? (CAR_ERA_IDS[[...ai.code].reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % CAR_ERA_IDS.length] as CarEra)
              : (st.design.era ?? "2026");
          // Varied patterns across the field, deterministic per
          // driver code (safety car keeps its plain classic livery).
          const aiPattern: LiveryPattern = ai.safetyCar
            ? "classic"
            : (LIVERY_PATTERN_IDS[
              [...ai.code].reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 0) % LIVERY_PATTERN_IDS.length
            ] as LiveryPattern);
          rig = buildCar(ai.color, ai.safetyCar ? "#ff7a00" : "#f2f0ea", "#16161d", false, ai.safetyCar ? "" : ai.code, aiEra, aiPattern, aiDriverOf(ai.code, ai.color));
          if (ai.safetyCar) {
            // Roof light bar: black base + orange/yellow beacons.
            const bar = new THREE.Mesh(
              new THREE.BoxGeometry(0.55, 0.16, 1.15),
              new THREE.MeshStandardMaterial({ color: "#16161d", roughness: 0.6 }),
            );
            bar.position.set(-0.1, 1.18, 0);
            rig.group.add(bar);
            const scGroup = rig.group;
            rig.scLightMats = ["#ff7a00", "#ffd12e"].map((c, k) => {
              const mat = new THREE.MeshStandardMaterial({
                color: c, emissive: new THREE.Color(c), emissiveIntensity: 2.4, roughness: 0.35,
              });
              const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.42), mat);
              lamp.position.set(-0.1, 1.34, k === 0 ? -0.3 : 0.3);
              scGroup.add(lamp);
              return mat;
            });
          }
          aiCars.set(ai.code, rig);
          scene.add(rig.group);
        }
        if (ai.safetyCar && rig.scLightMats) {
          const flash = Math.sin(now / 110) > 0;
          rig.scLightMats[0]!.emissiveIntensity = flash ? 3.2 : 0.25;
          rig.scLightMats[1]!.emissiveIntensity = flash ? 0.25 : 3.2;
        }
        const pos = (((ai.arc % 1) + 1) % 1) * n;
        const i = Math.floor(pos) % n;
        const j = (i + 1) % n;
        const f = pos - Math.floor(pos);
        const a = pts[i] as [number, number];
        const b = pts[j] as [number, number];
        const heading = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const nx = -Math.sin(heading);
        const ny = Math.cos(heading);
        rig.group.visible = true;
        rig.group.position.set(
          a[0] + (b[0] - a[0]) * f + nx * ai.lane,
          elevAtArc(ai.arc) + 0.05,
          a[1] + (b[1] - a[1]) * f + ny * ai.lane,
        );
        orientCar(rig.group, heading, Math.atan(Math.max(-0.12, Math.min(0.12, gradeAtArc(ai.arc)))), 0);
        rig.glbSpin += dt * 16;
        for (const sp of rig.extraSpin) sp.rotation.z = -rig.glbSpin;
        for (const w of rig.glbWheels) w.node.rotation.x = rig.glbSpin;
        rig.drsFlap.rotation.z += ((ai.drsOpen ? 0.55 : 0.08) - rig.drsFlap.rotation.z) * Math.min(1, dt * 8);
        if (st.rain && car && Math.hypot(rig.group.position.x - car.x, rig.group.position.z - car.y) < 95) {
          const ah = heading;
          for (let k = 0; k < Math.max(1, Math.round(3 * emitScale)); k++) {
            const side = k % 2 === 0 ? -0.85 : 0.85;
            emitSpray(
              rig.group.position.x - Math.cos(ah) * 2.1 + Math.sin(ah) * side,
              rig.group.position.y + 0.4,
              rig.group.position.z - Math.sin(ah) * 2.1 - Math.cos(ah) * side,
              -Math.cos(ah) * 13 + (rand() - 0.5) * 2.4,
              3.6 + rand() * 3.4,
              -Math.sin(ah) * 13 + (rand() - 0.5) * 2.4,
            );
          }
        }
        const rc = COMPOUND_RING[ai.compound ?? "medium"] ?? "#ffd12e";
        for (const rm of rig.compoundRings) rm.color.set(rc);
        rig.rainLight.emissiveIntensity = st.rain ? (Math.sin(now / 130 + i) > 0 ? 3 : 0.2) : 0;
      }
      for (const [code, rig] of aiCars) {
        if (!seen.has(code)) rig.group.visible = false;
      }
      // Ghost (own best lap or rival room ghost)
      const ghostData = ghostRef.current;
      const clock = lapClockRef.current;
      if (st.showGhost && ghostData && clock !== null && ghostData.samples.length > 1) {
        const t = clock % ghostData.best;
        let lo = 0;
        let hi = ghostData.samples.length - 1;
        while (lo < hi) {
          const mid = Math.floor((lo + hi) / 2);
          if ((ghostData.samples[mid]?.t ?? 0) < t) lo = mid + 1;
          else hi = mid;
        }
        const s = ghostData.samples[lo];
        if (s) {
          ghost.group.visible = true;
          ghost.group.position.set(s.x, elevAtXY(s.x, s.y) + 0.05, s.y);
          orientCar(ghost.group, s.h, 0, 0);
          ghost.glbSpin += dt * 16;
          for (const sp of ghost.extraSpin) sp.rotation.z = -ghost.glbSpin;
          for (const w of ghost.glbWheels) w.node.rotation.x = ghost.glbSpin;
        }
      } else {
        ghost.group.visible = false;
      }
      renderer.render(scene, camera);
      // Rear-view mirror: small top-centre strip, only when switched on
      // in DriveMode (default off on phones). The player's own car is
      // hidden for this pass so the rear wing cannot fill the mirror.
      const carNow = carRef.current;
      const mirrorDue = mirrorEvery > 0 && frameCount % (batterySaver ? Math.max(2, mirrorEvery) : mirrorEvery) === 0;
      if (carNow && st.showMirror && mirrorDue && !st.photoMode && host.clientWidth > 420) {
        const fx2 = Math.cos(carNow.heading);
        const fy2 = Math.sin(carNow.heading);
        const mirrorY = carNow.arc !== undefined ? elevAtArc(carNow.arc) : elevAtXY(carNow.x, carNow.y);
        mirrorCam.position.set(carNow.x + fx2 * 0.4, mirrorY + 1.45, carNow.y + fy2 * 0.4);
        mirrorCam.lookAt(carNow.x - fx2 * 60, mirrorY + 0.9, carNow.y - fy2 * 60);
        const w = host.clientWidth;
        const h = host.clientHeight;
        const mw = Math.min(112, Math.floor(w * 0.13));
        const mh = Math.floor(mw / 3.8);
        const mx = Math.floor((w - mw) / 2);
        const my = h - mh - 12;
        const playerWasVisible = player.group.visible;
        player.group.visible = false;
        renderer.setScissorTest(true);
        renderer.setScissor(mx, my, mw, mh);
        renderer.setViewport(mx, my, mw, mh);
        renderer.render(scene, mirrorCam);
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, w, h);
        player.group.visible = playerWasVisible;
      }
    };
    raf = requestAnimationFrame(render);

    return () => {
      disposed = true;
      if (stateRef.current.photoRef) stateRef.current.photoRef.current.capture = null;
      pendingRigs.clear();
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Sprite) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          const m = mesh.material as THREE.Material | THREE.Material[];
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m?.dispose();
        }
      });
      host.removeChild(renderer.domElement);
    };
    // Scene is rebuilt when the circuit changes; design colours apply on
    // remount (DriveMode keys this component by design + circuit).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geom]);

  return <div ref={hostRef} className="h-full w-full" aria-label={`3D drive view — ${geom.name}`} role="img" />;
}
