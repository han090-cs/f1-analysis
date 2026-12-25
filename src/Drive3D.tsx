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
import treePineUrl from "./models/tree-pine.glb";
import treeOakUrl from "./models/tree-oak.glb";
import treeDefaultUrl from "./models/tree-default.glb";
import bushUrl from "./models/bush.glb";
import rockUrl from "./models/rock.glb";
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
  offTrack?: boolean;
  drsOpen?: boolean;
  compound?: string;
  arc?: number;
  elevation?: number;
  grade?: number;
  tyreTemp?: number;
}
export interface Drive3DAi {
  arc: number;
  lane: number;
  code: string;
  color: string;
  compound?: string;
  pitTimer?: number;
}
export interface Drive3DDesign {
  body: string;
  stripe: string;
  wing: string;
  number: string;
}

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
  brakingRef?: { current: boolean };
  throttleRef?: { current: boolean };
  cameraMode?: "chase" | "cockpit" | "nose" | "tv" | "pod";
  remoteRef?: { current: { name: string; color: string; circuitId: string; x: number; y: number; h: number; ts: number } | null };
  pitTimerRef?: { current: number };
  showMirror?: boolean;
  racingLine?: boolean;
  racingLineLevel?: "full" | "braking" | "minimal";
  fovEffect?: boolean;
  cameraHeight?: number;
  cameraDistance?: number;
  photoMode?: boolean;
  photoRef?: {
    current: {
      capture: (() => string | null) | null;
      orbit: { az: number; el: number; dist: number };
    };
  };
}

const COMPOUND_RING: Record<string, string> = { soft: "#e10600", medium: "#ffd12e", hard: "#f2f0ea", wet: "#3671c6" };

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
  steering: THREE.Mesh;
  drsFlap: THREE.Mesh;
  brakeGlow: THREE.MeshStandardMaterial[];
  rainLight: THREE.MeshStandardMaterial;
  compoundRings: THREE.MeshStandardMaterial[];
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
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = !ghost;
  parent.add(mesh);
  return mesh;
}

function buildCar(body: string, stripe: string, wing: string, ghost = false): CarRig {
  const g = new THREE.Group();
  const proc = new THREE.Group();
  g.add(proc);
  const paint = (color: string, rough = 0.34) =>
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color), roughness: rough, metalness: 0.18,
      clearcoat: ghost ? 0 : 1, clearcoatRoughness: 0.12,
      // Ghost: low env reflection so overlapping translucent panels
      // (depthWrite off) do not accumulate into a washed-white blob.
      envMapIntensity: ghost ? 0.35 : 1.15,
      transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
    });
  const flat = (color: string, rough = 0.6) =>
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(color), roughness: rough, metalness: 0.12,
      envMapIntensity: ghost ? 0.35 : 1,
      transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
    });
  const bodyMat = paint(body);
  const stripeMat = paint(stripe, 0.4);
  const wingMat = paint(wing, 0.42);
  const carbon = flat("#141419", 0.55);
  const carbonGloss = paint("#1b1b22", 0.38);
  const darkMetal = flat("#2c2c34", 0.45);
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material, parent: THREE.Object3D = proc) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = !ghost;
    parent.add(mesh);
    return mesh;
  };
  const tube = (a: [number, number, number], b: [number, number, number], r: number, m: THREE.Material) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), m);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = !ghost;
    proc.add(mesh);
    return mesh;
  };
  // Local axes: +x forward, +y up, z sideways. 5.63 m x 2.00 m.
  // Floor + diffuser (shaped plate, narrower at the front).
  {
    const shape = new THREE.Shape();
    shape.moveTo(2.15, -0.52); shape.lineTo(2.15, 0.52); shape.lineTo(0.9, 0.78);
    shape.lineTo(-1.9, 0.82); shape.lineTo(-2.78, 0.62); shape.lineTo(-2.78, -0.62);
    shape.lineTo(-1.9, -0.82); shape.lineTo(0.9, -0.78); shape.closePath();
    const floor = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.045, bevelEnabled: false }), carbon);
    floor.rotation.x = Math.PI / 2;
    floor.position.y = 0.115;
    floor.castShadow = !ghost;
    proc.add(floor);
  }
  for (let i = -2; i <= 2; i++) {
    const fin = box(0.62, 0.3, 0.025, -2.62, 0.26, i * 0.24, carbon);
    fin.rotation.z = 0.32;
  }
  const diffuserTop = box(0.66, 0.04, 1.24, -2.6, 0.42, 0, carbon);
  diffuserTop.rotation.z = 0.32;
  // Nose: long, low, tapered — tip at the front wing, rising to cockpit.
  loft([
    { x: 2.72, w: 0.085, y0: 0.2, y1: 0.34 },
    { x: 2.3, w: 0.11, y0: 0.24, y1: 0.44 },
    { x: 1.8, w: 0.14, y0: 0.3, y1: 0.56 },
    { x: 1.25, w: 0.19, y0: 0.36, y1: 0.68 },
    { x: 0.78, w: 0.27, y0: 0.38, y1: 0.76 },
  ], bodyMat, proc, ghost);
  // Nose stripe following the top line.
  const noseStripe = box(1.95, 0.025, 0.13, 1.78, 0.545, 0, stripeMat);
  noseStripe.rotation.z = 0.145;
  // Monocoque / cockpit surround.
  loft([
    { x: 0.95, w: 0.3, y0: 0.3, y1: 0.78 },
    { x: 0.45, w: 0.36, y0: 0.26, y1: 0.82 },
    { x: -0.15, w: 0.38, y0: 0.26, y1: 0.84 },
    { x: -0.75, w: 0.34, y0: 0.3, y1: 0.86 },
  ], bodyMat, proc, ghost);
  // Cockpit opening (dark inset) + headrest + helmet + visor.
  const cockpitHole = box(1.05, 0.1, 0.52, 0.18, 0.8, 0, carbon);
  cockpitHole.rotation.z = 0.03;
  box(0.34, 0.24, 0.44, -0.38, 0.82, 0, carbonGloss);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.185, 22, 16), stripeMat);
  helmet.position.set(0.02, 0.94, 0);
  helmet.scale.set(1.12, 0.95, 0.92);
  helmet.castShadow = !ghost;
  proc.add(helmet);
  const visor = box(0.16, 0.09, 0.27, 0.17, 0.97, 0, flat("#0a0d14", 0.18));
  visor.rotation.z = -0.18;
  box(0.3, 0.035, 0.1, 0.0, 1.12, 0, bodyMat); // helmet stripe
  // Halo: swept tube over the cockpit + centre pillar.
  {
    const pts = [
      new THREE.Vector3(-0.52, 0.86, -0.3), new THREE.Vector3(-0.28, 1.02, -0.42),
      new THREE.Vector3(0.22, 1.06, -0.44), new THREE.Vector3(0.62, 1.0, -0.3),
      new THREE.Vector3(0.78, 0.92, 0), new THREE.Vector3(0.62, 1.0, 0.3),
      new THREE.Vector3(0.22, 1.06, 0.44), new THREE.Vector3(-0.28, 1.02, 0.42),
      new THREE.Vector3(-0.52, 0.86, 0.3),
    ];
    const halo = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 42, 0.038, 10),
      carbonGloss,
    );
    halo.castShadow = !ghost;
    proc.add(halo);
    tube([0.78, 0.92, 0], [0.98, 0.66, 0], 0.034, carbonGloss);
  }
  // Steering wheel.
  const steering = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.024, 8, 22), carbon);
  steering.position.set(0.52, 0.82, 0);
  steering.rotation.y = Math.PI / 2;
  steering.scale.set(1, 0.82, 1);
  proc.add(steering);
  box(0.05, 0.05, 0.24, 0.52, 0.82, 0, stripeMat);
  tube([0.52, 0.82, 0], [0.72, 0.72, 0], 0.028, darkMetal);
  // Sidepods: lofted, undercut, black inlets, cooling louvres.
  for (const side of [-1, 1]) {
    const pod = loft([
      { x: 0.72, w: 0.2, y0: 0.3, y1: 0.66 },
      { x: 0.25, w: 0.27, y0: 0.24, y1: 0.72 },
      { x: -0.45, w: 0.26, y0: 0.24, y1: 0.74 },
      { x: -1.25, w: 0.19, y0: 0.3, y1: 0.7 },
      { x: -1.95, w: 0.11, y0: 0.38, y1: 0.62 },
    ], bodyMat, proc, ghost);
    pod.position.z = side * 0.5;
    const inlet = box(0.1, 0.3, 0.34, 0.74, 0.5, side * 0.5, carbon);
    inlet.rotation.z = -0.08;
    for (let i = 0; i < 3; i++) {
      const louvre = box(0.34, 0.018, 0.3, -0.55 - i * 0.22, 0.735, side * 0.52, carbon);
      louvre.rotation.z = 0.16;
    }
    const podStripe = box(1.7, 0.07, 0.02, -0.35, 0.56, side * 0.775, stripeMat);
    podStripe.rotation.z = -0.03;
    // Floor edge wing + bargeboard.
    const edge = box(1.5, 0.025, 0.16, -0.7, 0.17, side * 0.86, carbon);
    edge.rotation.x = side * 0.18;
    const barge = box(0.55, 0.3, 0.025, 0.95, 0.42, side * 0.72, carbon);
    barge.rotation.y = side * 0.35;
    // Mirror on a stalk.
    tube([0.68, 0.8, side * 0.36], [0.74, 0.88, side * 0.58], 0.016, carbon);
    box(0.05, 0.07, 0.13, 0.74, 0.9, side * 0.6, bodyMat);
  }
  // Engine cover tapering to the rear + shark fin + airbox.
  loft([
    { x: -0.55, w: 0.3, y0: 0.34, y1: 0.98 },
    { x: -1.2, w: 0.24, y0: 0.36, y1: 0.94 },
    { x: -1.9, w: 0.16, y0: 0.4, y1: 0.84 },
    { x: -2.5, w: 0.1, y0: 0.44, y1: 0.7 },
  ], bodyMat, proc, ghost);
  {
    const finShape = new THREE.Shape();
    finShape.moveTo(-0.72, 0.92); finShape.lineTo(-1.5, 1.02); finShape.lineTo(-2.42, 0.98);
    finShape.lineTo(-2.42, 0.68); finShape.lineTo(-1.4, 0.8); finShape.lineTo(-0.72, 0.8);
    finShape.closePath();
    const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.035, bevelEnabled: false }), stripeMat);
    fin.position.z = -0.0175;
    fin.castShadow = !ghost;
    proc.add(fin);
  }
  const airbox = loft([
    { x: -0.32, w: 0.17, y0: 0.86, y1: 1.14 },
    { x: -0.62, w: 0.19, y0: 0.84, y1: 1.16 },
    { x: -0.95, w: 0.15, y0: 0.84, y1: 1.06 },
  ], carbonGloss, proc, ghost);
  void airbox;
  const intake = box(0.06, 0.2, 0.26, -0.3, 1.0, 0, carbon);
  intake.rotation.z = 0.1;
  for (const side of [-1, 1]) box(0.16, 0.07, 0.07, -0.48, 1.08, side * 0.24, stripeMat); // camera pods
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.22, 12), darkMetal);
  exhaust.rotation.z = Math.PI / 2;
  exhaust.position.set(-2.56, 0.62, 0);
  proc.add(exhaust);
  // Front wing: 3 elements + endplates + cascade winglets.
  const fw1 = box(0.52, 0.035, 2.0, 2.62, 0.1, 0, carbonGloss);
  fw1.rotation.z = -0.05;
  const fw2 = box(0.4, 0.03, 1.92, 2.5, 0.17, 0, wingMat);
  fw2.rotation.z = 0.22;
  const fw3 = box(0.3, 0.028, 1.7, 2.42, 0.25, 0, stripeMat);
  fw3.rotation.z = 0.38;
  for (const side of [-1, 1]) {
    const epShape = new THREE.Shape();
    epShape.moveTo(2.28, 0.06); epShape.lineTo(2.9, 0.06); epShape.lineTo(2.9, 0.3);
    epShape.lineTo(2.55, 0.38); epShape.lineTo(2.28, 0.3); epShape.closePath();
    const ep = new THREE.Mesh(new THREE.ExtrudeGeometry(epShape, { depth: 0.03, bevelEnabled: false }), wingMat);
    ep.position.z = side * 0.985 - 0.015;
    ep.castShadow = !ghost;
    proc.add(ep);
    const cascade = box(0.26, 0.025, 0.34, 2.52, 0.34, side * 0.82, carbonGloss);
    cascade.rotation.set(side * 0.12, side * -0.2, 0.3);
    tube([2.62, 0.14, side * 0.1], [2.72, 0.26, side * 0.05], 0.022, carbon); // nose pylons
  }
  // Rear wing: beam wing, main plane, DRS flap, endplates, pylon.
  const beam = box(0.3, 0.035, 1.0, -2.62, 0.58, 0, carbonGloss);
  beam.rotation.z = 0.3;
  // Main plane + DRS flap in the design's wing colour (default
  // near-black), not body/stripe: the off-white stripe flap read as a
  // big grey slab from the desktop chase camera. Endplates below keep
  // the body colour for livery.
  const rwMain = box(0.42, 0.04, 1.08, -2.66, 0.94, 0, wingMat);
  rwMain.rotation.z = 0.34;
  const drsFlap = box(0.36, 0.035, 1.08, -2.82, 1.06, 0, wingMat);
  drsFlap.rotation.z = 0.42;
  tube([-2.45, 0.66, 0], [-2.66, 0.94, 0], 0.045, carbon);
  box(0.2, 0.12, 0.14, -2.72, 1.0, 0, carbon); // DRS actuator pod
  for (const side of [-1, 1]) {
    const epShape = new THREE.Shape();
    epShape.moveTo(-2.38, 0.52); epShape.lineTo(-2.98, 0.6); epShape.lineTo(-2.98, 1.14);
    epShape.lineTo(-2.6, 1.12); epShape.lineTo(-2.38, 0.86); epShape.closePath();
    const ep = new THREE.Mesh(new THREE.ExtrudeGeometry(epShape, { depth: 0.03, bevelEnabled: false }), bodyMat);
    ep.position.z = side * 0.545 - 0.015;
    ep.castShadow = !ghost;
    proc.add(ep);
    const louvre = box(0.4, 0.02, 0.02, -2.78, 0.78, side * 0.565, carbon);
    louvre.rotation.z = 0.25;
  }
  // Rain light.
  const rainLightMat = new THREE.MeshStandardMaterial({ color: "#550000", emissive: new THREE.Color("#ff0000"), emissiveIntensity: 0, transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost });
  box(0.06, 0.24, 0.13, -2.9, 0.52, 0, rainLightMat);
  // Wheels: lathe-profile slicks, rim covers with spokes, compound ring.
  const tyreMat = flat("#1d1d22", 0.62);
  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#8f96a3"), roughness: 0.32, metalness: 0.8,
    envMapIntensity: ghost ? 0.35 : 1,
    transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost,
  });
  const frontWheels: THREE.Group[] = [];
  const extraSpin: THREE.Group[] = [];
  const brakeGlow: THREE.MeshStandardMaterial[] = [];
  const compoundRings: THREE.MeshStandardMaterial[] = [];
  const wheelPos: [number, number, boolean][] = [
    [1.75, -1, true], [1.75, 1, true], [-1.85, -1, false], [-1.85, 1, false],
  ];
  for (const [wx, sideSign, isFront] of wheelPos) {
    const radius = isFront ? 0.36 : 0.37;
    const width = isFront ? 0.46 : 0.55;
    const pivot = new THREE.Group();
    pivot.position.set(wx, radius, sideSign * (1 - width / 2));
    const spin = new THREE.Group();
    pivot.add(spin);
    // Lathe tyre: rounded shoulders, flat tread band.
    const profile: THREE.Vector2[] = [];
    const hw = width / 2;
    profile.push(new THREE.Vector2(radius * 0.52, -hw));
    profile.push(new THREE.Vector2(radius * 0.86, -hw));
    profile.push(new THREE.Vector2(radius * 0.985, -hw * 0.82));
    profile.push(new THREE.Vector2(radius, -hw * 0.45));
    profile.push(new THREE.Vector2(radius, hw * 0.45));
    profile.push(new THREE.Vector2(radius * 0.985, hw * 0.82));
    profile.push(new THREE.Vector2(radius * 0.86, hw));
    profile.push(new THREE.Vector2(radius * 0.52, hw));
    const tyreMesh = new THREE.Mesh(new THREE.LatheGeometry(profile, 40), tyreMat);
    tyreMesh.rotation.x = Math.PI / 2;
    tyreMesh.castShadow = !ghost;
    spin.add(tyreMesh);
    // Rim cover disc + spokes + hub nut (outer face).
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.54, radius * 0.54, width * 0.92, 28), rimMat);
    rim.rotation.x = Math.PI / 2;
    spin.add(rim);
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.07, radius * 1.02, 0.035), carbonGloss);
      spoke.position.z = sideSign * (hw + 0.004);
      spoke.rotation.z = (i / 5) * Math.PI * 2;
      spin.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.06, 6), stripeMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = sideSign * (hw + 0.02);
    spin.add(hub);
    const ringMat = new THREE.MeshStandardMaterial({ color: "#ffd12e", roughness: 0.55, transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.8, 0.018, 8, 40), ringMat);
    ring.position.z = sideSign * (hw + 0.002);
    spin.add(ring);
    compoundRings.push(ringMat);
    const glowMat = new THREE.MeshStandardMaterial({ color: "#1a0500", emissive: new THREE.Color("#ff4400"), emissiveIntensity: 0, transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost });
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16), glowMat);
    glow.rotation.x = Math.PI / 2;
    glow.position.z = sideSign * (hw - 0.05);
    pivot.add(glow);
    brakeGlow.push(glowMat);
    // Brake duct scoop inboard of the front wheels.
    if (isFront) box(0.34, 0.34, 0.14, wx + 0.05, radius + 0.02, sideSign * 0.62, carbon);
    proc.add(pivot);
    extraSpin.push(spin);
    if (isFront) frontWheels.push(pivot);
    // Suspension wishbones + pushrod/pullrod + track rod to the chassis.
    const hubY = radius, hubZ = sideSign * 0.72;
    const chassisZ = sideSign * 0.3;
    tube([wx + 0.34, hubY + 0.14, chassisZ], [wx + 0.04, hubY + 0.16, hubZ], 0.026, carbon);
    tube([wx - 0.34, hubY + 0.14, chassisZ], [wx - 0.04, hubY + 0.16, hubZ], 0.026, carbon);
    tube([wx + 0.36, hubY - 0.16, chassisZ], [wx + 0.04, hubY - 0.14, hubZ], 0.026, carbon);
    tube([wx - 0.36, hubY - 0.16, chassisZ], [wx - 0.04, hubY - 0.14, hubZ], 0.026, carbon);
    tube([wx + (isFront ? 0.18 : -0.2), hubY + 0.42, sideSign * 0.24], [wx, hubY + 0.17, hubZ], 0.022, darkMetal);
    tube([wx - 0.3, hubY + 0.02, chassisZ], [wx - 0.06, hubY, hubZ], 0.02, darkMetal);
  }
  // Contact shadow blob grounds the car on phone quality scaling.
  if (!ghost) {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 64;
    const ctx = c.getContext("2d") as CanvasRenderingContext2D;
    const grad = ctx.createRadialGradient(64, 32, 4, 64, 32, 62);
    grad.addColorStop(0, "rgba(0,0,0,0.5)");
    grad.addColorStop(0.72, "rgba(0,0,0,0.28)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.save(); ctx.translate(64, 32); ctx.scale(1, 0.5); ctx.translate(-64, -32);
    ctx.fillRect(0, -32, 128, 128); ctx.restore();
    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 2.45),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.set(-0.05, 0.012, 0);
    blob.renderOrder = 1;
    proc.add(blob);
  }
  return {
    group: g, proc, glbWheels: [], glbSpin: 0,
    colors: { body, stripe, wing, ghost },
    frontWheels, extraFront: frontWheels, extraSpin, allWheels: [],
    steering, drsFlap, brakeGlow, rainLight: rainLightMat, compoundRings,
  };
}

function canvasTexture(draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  draw(ctx, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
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

function textSprite(text: string, bg = "#16161d", fg = "#f2f0ea"): THREE.Sprite {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 248, 120);
  ctx.fillStyle = fg;
  ctx.font = "bold 64px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  spr.scale.set(3.4, 1.7, 1);
  return spr;
}

/** Embankment skirt: from the runoff edge at track height down to the
 *  flat ground plane, so elevated sections sit on a grass bank. */
function skirtGeometry(pts: [number, number][], heights: number[], halfWidth: number): THREE.BufferGeometry {
  const n = pts.length;
  const positions = new Float32Array(n * 4 * 3);
  const indices: number[] = [];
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
    const j = (i + 1) % n;
    indices.push(i * 4, j * 4, i * 4 + 1, i * 4 + 1, j * 4, j * 4 + 1);
    indices.push(i * 4 + 2, i * 4 + 3, j * 4 + 2, i * 4 + 3, j * 4 + 3, j * 4 + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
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
  day: { bg: "#9fc3e2", fog: [320, 1700], hemi: 1.4, sun: 2.2, sunColor: "#fff2dd", exposure: 1.02 },
  sunset: { bg: "#3a2b3d", fog: [240, 1300], hemi: 0.62, sun: 1.5, sunColor: "#ff9a4d", exposure: 1.05 },
  night: { bg: "#070a12", fog: [200, 1100], hemi: 0.34, sun: 0.35, sunColor: "#bcd2ff", exposure: 1.1 },
};

export function Drive3D(props: Props) {
  const { geom, carRef, aiRef, ghostRef, lapClockRef } = props;
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(props);
  stateRef.current = props;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const quality0 = stateRef.current.quality ?? "auto";
    // Auto starts at 1.75x (phone perf/AA balance) and steps by 0.25;
    // high may reach 2x, medium is capped at 1.35x.
    let pixelRatioCap = quality0 === "low" ? 1 : quality0 === "medium" ? 1.35 : quality0 === "high" ? 2 : 1.75;
    const renderer = new THREE.WebGLRenderer({ antialias: quality0 !== "low", powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = quality0 !== "low";
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
    const camera = new THREE.PerspectiveCamera(54, 1.6, 0.18, 4200);
    const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a2f26, 1.15);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
    sun.castShadow = quality0 !== "low";
    sun.shadow.mapSize.set(quality0 === "medium" ? 1024 : 2048, quality0 === "medium" ? 1024 : 2048);
    sun.shadow.radius = 3;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    sun.shadow.camera.left = -90;
    sun.shadow.camera.right = 90;
    sun.shadow.camera.top = 90;
    sun.shadow.camera.bottom = -90;
    sun.shadow.camera.far = 420;
    scene.add(sun);
    scene.add(sun.target);
    const flood = new THREE.PointLight(0xcfe4ff, 0, 260, 1.4);
    scene.add(flood);

    // Deterministic RNG for scenery
    let seed = 1234567;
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
      ctx.fillStyle = "#3a5c31";
      ctx.fillRect(0, 0, s, s);
      // Mow stripes + fine speckle (the old big blotches read as camo).
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "rgba(255,255,240,0.045)" : "rgba(0,0,0,0.05)";
        ctx.fillRect((i * s) / 4, 0, s / 4, s);
      }
      for (let i = 0; i < 9000; i++) {
        ctx.fillStyle = ["#446a39", "#33552d", "#4d753f", "#3a6034", "#557f45"][i % 5] as string;
        ctx.fillRect(rand() * s, rand() * s, 2, 3);
      }
      for (let i = 0; i < 26; i++) { // worn patches
        ctx.fillStyle = "rgba(122,110,72,0.10)";
        ctx.beginPath(); ctx.ellipse(rand() * s, rand() * s, 12 + rand() * 30, 6 + rand() * 14, rand() * 3, 0, 7); ctx.fill();
      }
    }, 150);
    // Ribbon UVs: u runs along the lap, v across the road, so the
    // canvas x-axis is along-track and y-axis is across-track.
    const asphaltTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#35353e";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 14000; i++) {
        const v = 40 + Math.floor(rand() * 42);
        ctx.fillStyle = `rgb(${v},${v},${v + 6})`;
        ctx.fillRect(rand() * s, rand() * s, 2, 2);
      }
      // Rubbered-in racing bands + centre wear.
      for (const [y0, h, a] of [[0.24, 0.13, 0.22], [0.63, 0.13, 0.22], [0.44, 0.12, 0.1]] as [number, number, number][]) {
        const grad = ctx.createLinearGradient(0, s * y0, 0, s * (y0 + h));
        grad.addColorStop(0, "rgba(8,8,10,0)");
        grad.addColorStop(0.5, `rgba(8,8,10,${a})`);
        grad.addColorStop(1, "rgba(8,8,10,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, s * y0, s, s * h);
      }
      // Tar seams across the road + patched rectangles.
      ctx.fillStyle = "rgba(12,12,15,0.5)";
      ctx.fillRect(s * 0.02, 0, 3, s);
      ctx.fillRect(s * 0.55, 0, 2, s);
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = `rgba(${20 + rand() * 22},${20 + rand() * 22},${26 + rand() * 22},0.35)`;
        ctx.fillRect(rand() * s, rand() * s, 26 + rand() * 60, 14 + rand() * 30);
      }
      // Edge dust lightening.
      const edge = ctx.createLinearGradient(0, 0, 0, s);
      edge.addColorStop(0, "rgba(150,138,110,0.20)");
      edge.addColorStop(0.09, "rgba(150,138,110,0)");
      edge.addColorStop(0.91, "rgba(150,138,110,0)");
      edge.addColorStop(1, "rgba(150,138,110,0.20)");
      ctx.fillStyle = edge;
      ctx.fillRect(0, 0, s, s);
    });
    const paintedRunoffTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#2e4a3a";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 7000; i++) {
        const v = 34 + Math.floor(rand() * 30);
        ctx.fillStyle = `rgb(${v * 0.7},${v + 18},${v * 0.8})`;
        ctx.fillRect(rand() * s, rand() * s, 2, 2);
      }
      ctx.fillStyle = "rgba(232,228,218,0.16)";
      for (let i = 0; i < 4; i++) ctx.fillRect((i * s) / 4, 0, 3, s);
    });
    const kerbTex = canvasTexture((ctx, s) => {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "#e9e5db" : "#c8102e";
        ctx.fillRect((i * s) / 4, 0, s / 4, s);
        // Bevel shading + tyre scuffs so kerbs read as raised paint.
        const grad = ctx.createLinearGradient(0, 0, 0, s);
        grad.addColorStop(0, "rgba(0,0,0,0.34)");
        grad.addColorStop(0.22, "rgba(255,255,255,0.13)");
        grad.addColorStop(0.8, "rgba(0,0,0,0.06)");
        grad.addColorStop(1, "rgba(0,0,0,0.4)");
        ctx.fillStyle = grad;
        ctx.fillRect((i * s) / 4, 0, s / 4, s);
      }
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = "rgba(15,15,18,0.28)";
        ctx.fillRect(rand() * s, rand() * s, 4 + rand() * 12, 2);
      }
    });
    const gravelTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#8a7a5c";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5200; i++) {
        ctx.fillStyle = ["#97855f", "#7c6c4e", "#a3916b", "#6d5f45"][i % 4] as string;
        ctx.fillRect(rand() * s, rand() * s, 3, 3);
      }
    });

    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(span * 2.6, span * 2.6),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, -0.08, cy);
    ground.receiveShadow = true;
    scene.add(ground);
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
        fragmentShader: "uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }",
      }),
    );
    skyDome.position.set(cx, 0, cy);
    scene.add(skyDome);
    const cloudTex = canvasTexture((ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      for (let i = 0; i < 26; i++) {
        const x = s * (0.2 + rand() * 0.6), y = s * (0.38 + rand() * 0.24), r = 18 + rand() * 42;
        const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
        grad.addColorStop(0, "rgba(255,255,255,0.55)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    });
    const cloudMat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.75, depthWrite: false, fog: false });
    for (let i = 0; i < 34; i++) {
      const cloud = new THREE.Sprite(cloudMat);
      const ang = rand() * Math.PI * 2;
      const dist = span * (0.7 + rand() * 0.9);
      cloud.position.set(cx + Math.cos(ang) * dist, 210 + rand() * 190, cy + Math.sin(ang) * dist);
      cloud.scale.set(340 + rand() * 420, 90 + rand() * 110, 1);
      scene.add(cloud);
    }

    // Embankment skirt under elevated sections (estimated elevation)
    const skirt = new THREE.Mesh(
      skirtGeometry(pts, heights, 12.5),
      new THREE.MeshStandardMaterial({ color: "#3d6034", roughness: 1, side: THREE.DoubleSide }),
    );
    skirt.receiveShadow = true;
    scene.add(skirt);
    // Runoff (gravel) -> kerbs -> asphalt -> edge lines, all following
    // the estimated elevation profile.
    const runoff = new THREE.Mesh(ribbonGeometry(pts, 13.6, -0.03, 0, 0.11, heights), new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 1 }));
    runoff.receiveShadow = true;
    scene.add(runoff);
    const painted = new THREE.Mesh(ribbonGeometry(pts, 11.1, -0.005, 0, 0.07, heights), new THREE.MeshStandardMaterial({ map: paintedRunoffTex, roughness: 0.94 }));
    painted.receiveShadow = true;
    scene.add(painted);
    const kerb = new THREE.Mesh(ribbonGeometry(pts, 8.55, 0.012, 0, 0.22, heights), new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.85 }));
    kerb.receiveShadow = true;
    scene.add(kerb);
    const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.96, metalness: 0.02 });
    const asphalt = new THREE.Mesh(ribbonGeometry(pts, 7.5, 0.03, 0, 0.09, heights), asphaltMat);
    asphalt.receiveShadow = true;
    scene.add(asphalt);
    for (const side of [-7.15, 7.15]) {
      const line = new THREE.Mesh(
        ribbonGeometry(pts, 0.18, 0.055, side, 0.05, heights),
        new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.8 }),
      );
      scene.add(line);
    }
    // Armco barrier walls both sides (pit side open at the start
    // straight) with a red/white top band texture.
    const wallTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#b9bcc2"; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 3; r++) {
        const y = 26 + r * 78;
        const grad = ctx.createLinearGradient(0, y, 0, y + 62);
        grad.addColorStop(0, "#d7dade"); grad.addColorStop(0.45, "#9fa3ab"); grad.addColorStop(1, "#6f737c");
        ctx.fillStyle = grad; ctx.fillRect(0, y, s, 62);
        ctx.fillStyle = "rgba(30,30,36,0.55)"; ctx.fillRect(0, y + 60, s, 4);
      }
      ctx.fillStyle = "#c8102e"; ctx.fillRect(0, 0, s, 20);
      ctx.fillStyle = "rgba(20,20,24,0.35)";
      for (let i = 0; i < 8; i++) ctx.fillRect(i * 32 + 12, 34, 7, 200);
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = "rgba(60,58,52,0.18)";
        ctx.fillRect(rand() * s, rand() * s, 3, 3);
      }
    });
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.62, metalness: 0.08, side: THREE.DoubleSide });
    for (const side of [-14.3, 14.3]) {
      const wall = new THREE.Mesh(wallGeometry(pts, heights, side, 1.02, side < 0), wallMat);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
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
    const buildingMat = new THREE.MeshStandardMaterial({ color: "#2b2e36", roughness: 0.65 });
    const glassTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#18222e"; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
        const lit = rand() > 0.72;
        ctx.fillStyle = lit ? "#8a6f3c" : ["#22303f", "#2a3c4e", "#1d2a38"][Math.floor(rand() * 3)] as string;
        ctx.fillRect(6 + c * 25, 8 + r * 62, 19, 50);
        ctx.fillStyle = "rgba(255,255,255,0.13)";
        ctx.fillRect(6 + c * 25, 8 + r * 62, 19, 9);
      }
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
      // Pit box markings on the lane in front of each garage.
      const boxLine = new THREE.Mesh(new THREE.BoxGeometry(garagePitch - 3, 0.04, 0.28), slotMat2);
      boxLine.position.set(x, 0.07, -16.4);
      pitGroup.add(boxLine);
    }
    const pitSign = textSprite("PIT LANE", "#16161d", "#f2f0ea");
    pitSign.scale.set(13, 3.25, 1);
    pitSign.position.set(0, 12.6, -28);
    pitGroup.add(pitSign);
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
    bannerTex.anisotropy = 8;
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
    const crowdTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#2a2a33";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 1800; i++) {
        ctx.fillStyle = ["#e8e4da", "#c8102e", "#3671c6", "#ffd12e", "#f47600"][i % 5] as string;
        ctx.fillRect(rand() * s, rand() * s, 3, 4);
      }
    }, 3);
    crowdTex.repeat.set(7, 1);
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
            const concrete = new THREE.MeshStandardMaterial({ color: "#565a63", roughness: 0.9 });
            const crowdMat = new THREE.MeshStandardMaterial({ map: crowdTex, roughness: 0.95 });
            // Local +z points AWAY from the track: low front row
            // nearest the circuit, tiers rising behind it.
            for (let tier = 0; tier < 5; tier++) {
              const step = new THREE.Mesh(
                new THREE.BoxGeometry(len, 1.5, 2.7),
                [concrete, concrete, crowdMat, concrete, concrete, concrete],
              );
              step.position.set(0, 0.95 + tier * 1.35, -4.5 + tier * 2.5);
              step.castShadow = true;
              grp.add(step);
            }
            const fascia = new THREE.Mesh(new THREE.BoxGeometry(len, 1.4, 0.3), new THREE.MeshStandardMaterial({ color: "#c8102e", roughness: 0.6 }));
            fascia.position.set(0, 0.7, -6.1);
            grp.add(fascia);
            for (const sx of [-len / 2, len / 2]) {
              const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.6, 13), concrete);
              sideWall.position.set(sx, 3.8, 0.4);
              grp.add(sideWall);
            }
            const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 3, 0.28, 13.5), new THREE.MeshStandardMaterial({ color: "#cfd3d8", roughness: 0.5, metalness: 0.35 }));
            roof.position.set(0, 9.4, 0.4);
            roof.castShadow = true;
            grp.add(roof);
            const roofEdge = new THREE.Mesh(new THREE.BoxGeometry(len + 3, 0.55, 0.25), new THREE.MeshStandardMaterial({ color: "#16161d", roughness: 0.6 }));
            roofEdge.position.set(0, 9.15, -6.3);
            grp.add(roofEdge);
            for (const px of [-len / 2 + 2, 0, len / 2 - 2]) {
              const pole = new THREE.Mesh(new THREE.BoxGeometry(0.38, 9.4, 0.38), postMat);
              pole.position.set(px, 4.7, 6.2);
              grp.add(pole);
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

    // Trees: instanced trunks + canopies, kept off the runoff
    const treeCount = quality0 === "low" ? 120 : 320;
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.32, 2.6, 6), new THREE.MeshStandardMaterial({ color: "#4a3626", roughness: 1 }), treeCount);
    const canopy = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 7.5, 8), new THREE.MeshStandardMaterial({ color: "#3c6b38", roughness: 1 }), treeCount);
    const dummy = new THREE.Object3D();
    let placedTrees = 0;
    for (let i = 0; i < treeCount; i++) {
      let tx = 0, ty = 0, tidx = 0, ok = false;
      for (let attempt = 0; attempt < 14 && !ok; attempt++) {
        tidx = Math.floor(rand() * n);
        const off = (rand() > 0.5 ? 1 : -1) * (30 + rand() * 100);
        [tx, ty] = offsetPoint(tidx, off);
        ok = minTrackDist(tx, ty, 21) >= 20.5;
      }
      if (!ok) continue;
      const sc = 0.7 + rand() * 1.0;
      dummy.position.set(tx, groundYAt(tidx, 40) + 1.3 * sc, ty);
      dummy.scale.set(sc, sc, sc);
      dummy.rotation.y = rand() * Math.PI;
      dummy.updateMatrix();
      trunk.setMatrixAt(placedTrees, dummy.matrix);
      dummy.position.y = groundYAt(tidx, 40) + (2.6 + 3.4) * sc;
      dummy.updateMatrix();
      canopy.setMatrixAt(placedTrees, dummy.matrix);
      canopy.setColorAt(placedTrees, new THREE.Color(["#3c6b38", "#2f5c33", "#4a7a3c", "#5d8438"][placedTrees % 4] as string));
      placedTrees++;
    }
    trunk.count = placedTrees;
    canopy.count = placedTrees;
    canopy.castShadow = quality0 === "high";
    const coneTrees = new THREE.Group();
    coneTrees.add(trunk);
    coneTrees.add(canopy);
    scene.add(coneTrees);

    // Floodlights around the lap (emissive heads; real light follows player)
    const floodHeadMat = new THREE.MeshStandardMaterial({ color: "#2a2a33", emissive: new THREE.Color("#dfeaff"), emissiveIntensity: 0 });
    const floodCount = 28;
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
      dummy.position.set(spot.x, groundYAt(spot.idx, 20) + 7.5, spot.y);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, -headingAt(spot.idx), 0);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      dummy.position.y = groundYAt(spot.idx, 20) + 14.6;
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    });
    poles.count = floodSpots.length;
    heads.count = floodSpots.length;
    scene.add(poles);
    scene.add(heads);

    // Sector + distance + DRS boards
    const boardAt = (arcFrac: number, off: number, label: string, bg = "#16161d", fg = "#f2f0ea") => {
      const idx = Math.floor(arcFrac * n) % n;
      let bx = 0, by = 0, ok = false;
      for (const cand of [off, -off]) {
        [bx, by] = offsetPoint(idx, cand);
        if (minTrackDist(bx, by, 16) >= 15) { ok = true; break; }
      }
      if (!ok) return;
      const baseY = elevAtIdx(idx);
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), postMat);
      pole.position.set(bx, baseY + 1.7, by);
      scene.add(pole);
      const spr = textSprite(label, bg, fg);
      spr.position.set(bx, baseY + 4.6, by);
      scene.add(spr);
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

    // Rain streaks + spray/smoke particle pool + skid marks
    const rainCount = quality0 === "low" ? 350 : 1100;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (rand() - 0.5) * 100;
      rainPos[i * 3 + 1] = rand() * 36;
      rainPos[i * 3 + 2] = (rand() - 0.5) * 100;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
    const rainPoints = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#bcd2e8", size: 0.55, transparent: true, opacity: 0.65 }));
    rainPoints.visible = false;
    scene.add(rainPoints);

    const PUFFS = 260;
    const puffPos = new Float32Array(PUFFS * 3);
    const puffVel = new Float32Array(PUFFS * 3);
    const puffLife = new Float32Array(PUFFS);
    puffPos.fill(-999);
    const puffGeo = new THREE.BufferGeometry();
    puffGeo.setAttribute("position", new THREE.BufferAttribute(puffPos, 3));
    const puffMat = new THREE.PointsMaterial({ color: "#c9c5ba", size: 1.5, transparent: true, opacity: 0.4, depthWrite: false });
    const puffs = new THREE.Points(puffGeo, puffMat);
    scene.add(puffs);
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

    const player = buildCar(stateRef.current.design.body, stateRef.current.design.stripe, stateRef.current.design.wing);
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
    const ghost = buildCar("#2e7fd9", "#bfe0ff", "#1d4e79", true);
    ghost.group.visible = false;
    scene.add(ghost.group);
    const aiCars = new Map<string, CarRig>();
    // ---- Kenney CC0 GLB scenery (lazy, replaces procedural fallback) ----
    let disposed = false;
    const lampMats: THREE.MeshStandardMaterial[] = [];
    type MatOverride = { color?: string; map?: null; emissive?: string; alphaTest?: number; doubleSide?: boolean };
    const MAT_OVERRIDES: Record<string, MatOverride> = {
      leafsDark: { color: "#2f6636", map: null }, leafsGreen: { color: "#478a3e", map: null },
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
        [treePineUrl, (t) => instanced(t, treePlaces.pine, quality0 === "high")],
        [treeOakUrl, (t) => instanced(t, treePlaces.oak, quality0 === "high")],
        [treeDefaultUrl, (t) => instanced(t, treePlaces.def, quality0 === "high")],
        [bushUrl, (t) => instanced(t, bushPlaces)],
        [rockUrl, (t) => instanced(t, rockPlaces)],
        [fenceUrl, (t) => instanced(t, fencePlaces)],
        [barrierRedUrl, (t) => instanced(t, barrierPlaces.red)],
        [barrierWhiteUrl, (t) => instanced(t, barrierPlaces.white)],
        [coneUrl, (t) => instanced(t, conePlaces)],
        [tyreUrl, (t) => instanced(t, tyrePlaces)],
        [lightPostUrl, (t) => { instanced(t, lightPlaces); poles.visible = false; }],
      ];
      // Placements (deterministic; rejection-sampled against the whole lap)
      const treePlaces: Record<"pine" | "oak" | "def", Placement[]> = { pine: [], oak: [], def: [] };
      const treeTarget = lowQ ? 110 : 240;
      let treeCount2 = 0;
      for (let attempt = 0; attempt < 2600 && treeCount2 < treeTarget; attempt++) {
        const idx = Math.floor(rand() * n);
        const side = rand() > 0.5 ? 1 : -1;
        const [ax, ay] = offsetPoint(idx, side * (32 + rand() * 72));
        const cluster = 2 + Math.floor(rand() * 4);
        for (let k = 0; k < cluster && treeCount2 < treeTarget; k++) {
          const x = ax + (rand() - 0.5) * 20;
          const y = ay + (rand() - 0.5) * 20;
          if (minTrackDist(x, y, 21) < 20 || !clearOfStands(x, y)) continue;
          const pick = rand();
          const kind = pick < 0.5 ? "pine" : pick < 0.8 ? "oak" : "def";
          const h = kind === "pine" ? 8 + rand() * 5 : kind === "oak" ? 6.5 + rand() * 4 : 7 + rand() * 4.5;
          const w = kind === "pine" ? h * 0.36 : h * 0.52;
          treePlaces[kind].push({
            x, y: groundYAt(idx, 34), z: y, rotY: rand() * Math.PI * 2, scale: [w, h, w],
            tint: ["#ffffff", "#e8f2e2", "#d4e6cc", "#f4ecd8"][Math.floor(rand() * 4)],
          });
          treeCount2++;
        }
      }
      const bushPlaces: Placement[] = [];
      for (let attempt = 0; attempt < 700 && bushPlaces.length < (lowQ ? 40 : 90); attempt++) {
        const idx = Math.floor(rand() * n);
        const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * (18 + rand() * 26));
        if (minTrackDist(x, y, 18) < 16.5 || !clearOfStands(x, y)) continue;
        const h = 1.1 + rand() * 1.1;
        bushPlaces.push({ x, y: groundYAt(idx, 22), z: y, rotY: rand() * Math.PI * 2, scale: [h * 1.7, h, h * 1.7] });
      }
      const rockPlaces: Placement[] = [];
      for (let attempt = 0; attempt < 400 && rockPlaces.length < 34; attempt++) {
        const idx = Math.floor(rand() * n);
        const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * (20 + rand() * 44));
        if (minTrackDist(x, y, 18) < 17 || !clearOfStands(x, y)) continue;
        const h = 0.8 + rand() * 1.1;
        rockPlaces.push({ x, y: groundYAt(idx, 26), z: y, rotY: rand() * Math.PI * 2, scale: [h * 2.6, h, h * 3.2] });
      }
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
          fencePlaces.push({ x, y: groundYAt(idx, 15.5), z: y, rotY: -headingAt(idx), scale: [fenceStepM + 0.4, 2.6, 0.25] });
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
        rotY: -headingAt(spot.idx) + (spot.side > 0 ? Math.PI : 0), scale: [2.4, 15, 1.3] as [number, number, number],
      }));
      const results = await Promise.allSettled(jobs.map(async ([url, build]) => {
        const template = await loadModel(url);
        if (!disposed) build(template);
      }));
      if (!disposed && results.some((r) => r.status === "fulfilled")) {
        // GLB trees replace the cone trees once any nature model landed.
        if (treePlaces.pine.length + treePlaces.oak.length + treePlaces.def.length > 0) coneTrees.visible = false;
        lastSkyKey = ""; // re-apply sky so lamp emissives pick up the time of day
      }
    })();


    const applySky = (tod: TimeOfDay, rain: boolean) => {
      const sky = SKY[tod];
      scene.background = new THREE.Color(rain && tod === "day" ? "#5d6b78" : sky.bg);
      const domeCols: Record<TimeOfDay, [string, string]> = {
        day: ["#4f86bd", "#d7e5f0"], sunset: ["#2e2440", "#e88a4e"], night: ["#04060d", "#131c2c"],
      };
      const [top, horizon] = domeCols[tod];
      skyUniforms.top.value.set(rain && tod === "day" ? "#54626e" : top);
      skyUniforms.horizon.value.set(rain && tod === "day" ? "#93a1ab" : horizon);
      cloudMat.opacity = tod === "night" ? 0.12 : rain ? 0.88 : 0.55;
      cloudMat.color.set(tod === "sunset" ? "#f0b28a" : rain ? "#8b98a3" : "#ffffff");
      // Wet road: darker + reflective sheen in rain.
      asphaltMat.roughness = rain ? 0.34 : 0.96;
      asphaltMat.metalness = rain ? 0.32 : 0.02;
      asphaltMat.color.set(rain ? "#8d939e" : "#ffffff");
      scene.fog = new THREE.Fog(scene.background, sky.fog[0], sky.fog[1]);
      hemi.intensity = sky.hemi * (rain ? 0.8 : 1);
      sun.intensity = sky.sun * (rain ? 0.45 : 1);
      sun.color.set(sky.sunColor);
      renderer.toneMappingExposure = sky.exposure;
      scene.environmentIntensity = tod === "day" ? (rain ? 0.35 : 0.55) : tod === "sunset" ? 0.4 : 0.22;
      floodHeadMat.emissiveIntensity = tod === "night" ? 2.4 : tod === "sunset" ? 1.1 : 0;
      for (const lm of lampMats) lm.emissiveIntensity = tod === "night" ? 1.6 : tod === "sunset" ? 0.8 : 0.05;
      windowMat.emissiveIntensity = tod === "day" ? 0.15 : 0.9;
      flood.intensity = tod === "night" ? 900 : tod === "sunset" ? 350 : 0;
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
    const lookTarget = new THREE.Vector3(cx, 1, cy);
    let raf = 0;
    let last = performance.now();
    let lastLineLevel = "";
    let fpsAccum = 0;
    let fpsFrames = 0;
    let fpsTimer = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const st = stateRef.current;
      const tod = st.timeOfDay ?? "day";
      const skyKey = `${tod}-${st.rain}`;
      if (skyKey !== lastSkyKey) {
        lastSkyKey = skyKey;
        applySky(tod, st.rain);
      }
      // Quality auto-scale: step pixel ratio / shadows down if fps sags
      if ((st.quality ?? "auto") === "auto" && dt > 0) {
        fpsAccum += dt;
        fpsFrames += 1;
        fpsTimer += dt;
        if (fpsTimer > 2 && fpsFrames > 20) {
          const fps = fpsFrames / fpsAccum;
          if (fps < 38 && pixelRatioCap > 1) {
            pixelRatioCap = Math.max(1, pixelRatioCap - 0.25);
            renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
            resize();
            if (pixelRatioCap <= 1.25) {
              renderer.shadowMap.enabled = false;
              sun.castShadow = false;
            }
          } else if (fps > 57 && pixelRatioCap < 2) {
            pixelRatioCap = Math.min(2, pixelRatioCap + 0.25);
            renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
            resize();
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
        player.group.position.set(car.x, carY + 0.05, car.y);
        orientCar(player.group, car.heading, pitch, -(car.steer ?? 0) * Math.min(0.05, speed * 0.0006));
        for (const w of player.frontWheels) w.rotation.y = -(car.steer ?? 0) * 0.42;
        for (const w of player.extraFront) w.rotation.y = -(car.steer ?? 0) * 0.42;
        for (const w of player.allWheels) w.rotation.y += (speed * dt) / 0.36;
        player.glbSpin += (speed * dt) / 0.35;
        for (const sp of player.extraSpin) sp.rotation.z = -player.glbSpin;
        for (const w of player.glbWheels) {
          if (w.front) w.wrap.rotation.y = -(car.steer ?? 0) * 0.42;
          w.node.rotation.x = player.glbSpin;
        }
        player.steering.rotation.x = -(car.steer ?? 0) * 1.9;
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
        const fx = Math.cos(car.heading);
        const fy = Math.sin(car.heading);
        const throttle = st.throttleRef?.current ?? false;
        if ((throttle && speed < 14) || car.offTrack) {
          puffMat.color.set(car.offTrack ? "#a3916b" : "#d8d5cc");
          for (let k = 0; k < 2; k++) {
            emitPuff(car.x - fx * 2 + (rand() - 0.5), carY + 0.4, car.y - fy * 2 + (rand() - 0.5), -fx * 3 + (rand() - 0.5) * 2, 1.6 + rand(), -fy * 3 + (rand() - 0.5) * 2);
          }
        } else if (st.rain && speed > 18) {
          puffMat.color.set("#bcd2e8");
          for (let k = 0; k < 3; k++) {
            emitPuff(car.x - fx * 2.4 + (rand() - 0.5) * 1.4, carY + 0.5, car.y - fy * 2.4 + (rand() - 0.5) * 1.4, -fx * speed * 0.22, 2.4 + rand() * 2, -fy * speed * 0.22);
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
        const back = (tvCam ? 15.5 : 7.4 + speed * 0.016) * (st.cameraDistance ?? 1);
        const up = (tvCam ? 6.8 : 2.3 + speed * 0.005) * (st.cameraHeight ?? 1);
        const latOff = tvCam ? 0 : -steerNow * Math.min(1.3, speed * 0.018);
        // Velocity feed-forward cancels chase lag (at 58 m/s a plain
        // lerp trails ~13 m extra and the car shrinks in frame).
        const desired = new THREE.Vector3(
          car.x + car.vx * 0.06 - fx * back - fy * latOff, carY + up,
          car.y + car.vy * 0.06 - fy * back + fx * latOff);
        // Never clip through walls/structures on hairpins: pull the
        // camera toward the car until it is back over the circuit.
        for (const pull of [1, 0.78, 0.58, 0.4]) {
          const px = car.x + (desired.x - car.x) * pull;
          const pz = car.y + (desired.z - car.y) * pull;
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
        const lookAhead = tvCam ? 11 : 8.5 + speed * 0.11;
        const lookLat = tvCam ? 0 : steerNow * Math.min(4, speed * 0.05);
        const lookX = car.x + fx * lookAhead - fy * lookLat;
        const lookZ = car.y + fy * lookAhead + fx * lookLat;
        const desiredLook = new THREE.Vector3(lookX, elevAtXY(lookX, lookZ) + 0.85, lookZ);
        if (camPos.distanceTo(desired) > 18 || camPos.distanceTo(new THREE.Vector3(car.x, carY, car.y)) < 4.2) {
          // First frame / reset / teleport / mode switch: snap instead
          // of a long swoop through the car or trackside structures.
          camPos.copy(desired);
          lookTarget.copy(desiredLook);
        }
        camPos.lerp(desired, 1 - Math.exp(-dt * (5.2 + speed * 0.05)));
        camera.position.copy(camPos);
        camera.up.set(0, 1, 0);
        // Subtle speed/off-track shake (chase only; cockpit shakes more).
        const shake = (car.offTrack ? 0.04 : 0.01) * Math.min(1, speed / 55);
        if (shake > 0.004 && !st.photoMode && !tvCam) {
          camera.position.y += Math.sin(now / 31) * shake;
          camera.position.x += Math.sin(now / 47) * shake * 0.6;
        }
        lookTarget.lerp(desiredLook, 1 - Math.exp(-dt * 7.5));
        camera.lookAt(lookTarget);
        const aspect = host.clientWidth / Math.max(1, host.clientHeight);
        const baseFov = tvCam ? 44 : aspect > 1.9 ? 52 : aspect > 1.35 ? 56 : 64;
        const targetFov = st.fovEffect === false ? baseFov : baseFov + Math.min(8, speed * 0.09);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 2.2));
          camera.updateProjectionMatrix();
        }
        if ((st.cameraMode === "cockpit" || st.cameraMode === "nose" || st.cameraMode === "pod") && !st.photoMode) {
          // Eye points: cockpit = driver eye above/behind halo;
          // nose = front-wing tip; pod = airbox T-cam looking over
          // the halo. All look well ahead toward the apex side.
          const eye = st.cameraMode === "nose"
            ? { fwd: 2.2, up: 0.78, lat: 0, lookUp: 0.52, fov: 60 }
            : st.cameraMode === "pod"
              ? { fwd: -0.55, up: 1.66, lat: 0, lookUp: 0.72, fov: 56 }
              : { fwd: 0.2, up: 1.42, lat: 0.14, lookUp: 0.78, fov: 62 };
          const cShake = (car.offTrack ? 0.03 : 0.008) * Math.min(1, speed / 50);
          camera.position.set(
            car.x + fx * eye.fwd - fy * steerNow * eye.lat,
            carY + eye.up + Math.sin(now / 29) * cShake,
            car.y + fy * eye.fwd + fx * steerNow * eye.lat);
          camera.up.set(0, 1, 0);
          const eyeLookX = car.x + fx * 45 - fy * steerNow * 5;
          const eyeLookZ = car.y + fy * 45 + fx * steerNow * 5;
          camera.lookAt(eyeLookX, elevAtXY(eyeLookX, eyeLookZ) + eye.lookUp, eyeLookZ);
          camPos.copy(camera.position);
          lookTarget.set(eyeLookX, elevAtXY(eyeLookX, eyeLookZ) + eye.lookUp, eyeLookZ);
          const eyeFov = st.fovEffect === false ? eye.fov : eye.fov + Math.min(5, speed * 0.06);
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
            remoteRig = buildCar(rem.color, "#f2f0ea", "#16161d");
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
        if (st.rain) {
          rainPoints.position.set(car.x, carY, car.y);
          const arr = rainGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < rainCount; i++) {
            let y = arr.getY(i) - dt * 48;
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
      // AI cars (up to 19 in Race Weekend)
      const aiList = st.showAi ? aiRef.current : [];
      const seen = new Set<string>();
      for (const ai of aiList) {
        seen.add(ai.code);
        let rig = aiCars.get(ai.code);
        if (!rig) {
          rig = buildCar(ai.color, "#f2f0ea", "#16161d");
          aiCars.set(ai.code, rig);
          scene.add(rig.group);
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
      if (carNow && st.showMirror && !st.photoMode && host.clientWidth > 420) {
        const fx2 = Math.cos(carNow.heading);
        const fy2 = Math.sin(carNow.heading);
        const mirrorY = carNow.arc !== undefined ? elevAtArc(carNow.arc) : elevAtXY(carNow.x, carNow.y);
        mirrorCam.position.set(carNow.x + fx2 * 0.4, mirrorY + 1.45, carNow.y + fy2 * 0.4);
        mirrorCam.lookAt(carNow.x - fx2 * 60, mirrorY + 0.9, carNow.y - fy2 * 60);
        const w = host.clientWidth;
        const h = host.clientHeight;
        const mw = Math.min(148, Math.floor(w * 0.165));
        const mh = Math.floor(mw / 3.8);
        const mx = Math.floor((w - mw) / 2);
        const my = h - mh - 8;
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
