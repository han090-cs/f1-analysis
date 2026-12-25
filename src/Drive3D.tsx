// 3D drive view (Three.js): chase-camera rendering of the same arcade
// physics state the 2D Drive mode simulates. The circuit ribbon is built
// from the real bacinger/f1-circuits outline (MIT). The car is the Mint
// "Formula Race Car" (CC0 1.0, mint.gg; wheels split out of the merged
// mesh + textures resized by scripts/optimize-race-car.py) and trackside
// models are Kenney CC0 1.0 assets (Racing Kit / Nature Kit, kenney.nl),
// bundled as GLB in src/models/ and lazy-loaded
// with this chunk; the procedural car/scenery below is the instant
// fallback until the GLBs arrive (and if a load fails). Liveries are
// generic recolours — no team logos. Arcade visuals with
// day/sunset/night + rain — not a real car/track simulation.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import raceCarUrl from "./models/race-car.glb";
import coneUrl from "./models/cone.glb";
import tyreUrl from "./models/tyre.glb";
import treePineUrl from "./models/tree-pine.glb";
import treeOakUrl from "./models/tree-oak.glb";
import treeDefaultUrl from "./models/tree-default.glb";
import bushUrl from "./models/bush.glb";
import rockUrl from "./models/rock.glb";
import grandstandUrl from "./models/grandstand.glb";
import barrierRedUrl from "./models/barrier-red.glb";
import barrierWhiteUrl from "./models/barrier-white.glb";
import fenceUrl from "./models/fence.glb";
import pitsGarageUrl from "./models/pits-garage.glb";
import pitsOfficeUrl from "./models/pits-office.glb";
import lightPostUrl from "./models/light-post.glb";
import overheadLightsUrl from "./models/overhead-lights.glb";
import flagCheckersUrl from "./models/flag-checkers.glb";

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
  cameraMode?: "chase" | "cockpit";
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

function buildCar(body: string, stripe: string, wing: string, ghost = false): CarRig {
  const g = new THREE.Group();
  const proc = new THREE.Group();
  g.add(proc);
  const mat = (color: string, rough = 0.45) =>
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: rough,
      metalness: 0.18,
      transparent: ghost,
      opacity: ghost ? 0.35 : 1,
      depthWrite: !ghost,
    });
  const carbon = mat("#17171d", 0.72);
  const tyre = mat("#0b0b0d", 0.95);
  const bodyMat = mat(body, 0.32);
  const stripeMat = mat(stripe, 0.4);
  const wingMat = mat(wing, 0.5);
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material, parent: THREE.Object3D = proc) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = !ghost;
    parent.add(mesh);
    return mesh;
  };
  // Local axes: +x forward, +y up, z sideways. Car ~5.6m long, 2m wide.
  box(4.7, 0.1, 1.62, -0.3, 0.13, 0, carbon); // floor
  box(0.7, 0.28, 1.3, -2.55, 0.28, 0, carbon); // diffuser
  box(2.6, 0.44, 0.56, -1.15, 0.52, 0, bodyMat); // engine cover
  box(1.8, 0.34, 0.15, -1.55, 0.86, 0, stripeMat); // shark fin
  box(0.55, 0.3, 0.42, -0.35, 0.92, 0, carbon); // airbox
  box(1.6, 0.4, 0.52, 0.5, 0.42, -0.56, bodyMat); // sidepod L
  box(1.6, 0.4, 0.52, 0.5, 0.42, 0.56, bodyMat); // sidepod R
  box(0.5, 0.22, 0.06, 0.95, 0.55, -0.84, carbon); // bargeboard L
  box(0.5, 0.22, 0.06, 0.95, 0.55, 0.84, carbon);
  box(1.15, 0.36, 0.64, 0.42, 0.54, 0, carbon); // cockpit
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), stripeMat);
  helmet.position.set(0.38, 0.82, 0);
  helmet.castShadow = !ghost;
  proc.add(helmet);
  box(0.3, 0.1, 0.34, 0.52, 0.84, 0, carbon); // visor
  // Halo: torus arc over cockpit + front pillar
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.055, 10, 24, Math.PI * 1.25), carbon);
  halo.position.set(0.42, 0.86, 0);
  halo.rotation.set(Math.PI / 2, 0, Math.PI * 0.87);
  halo.castShadow = !ghost;
  proc.add(halo);
  const pillar = box(0.5, 0.07, 0.07, 0.82, 0.78, 0, carbon);
  pillar.rotation.z = -0.35;
  // Steering wheel (rotates with steer input)
  const steering = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 8, 20), carbon);
  steering.position.set(0.78, 0.72, 0);
  steering.rotation.y = Math.PI / 2;
  proc.add(steering);
  box(0.06, 0.06, 0.3, 0.78, 0.72, 0, stripeMat);
  // Mirrors
  box(0.08, 0.09, 0.2, 0.86, 0.78, -0.52, bodyMat);
  box(0.08, 0.09, 0.2, 0.86, 0.78, 0.52, bodyMat);
  const nose = box(1.95, 0.2, 0.3, 1.78, 0.36, 0, bodyMat);
  nose.rotation.z = -0.06;
  box(1.7, 0.05, 0.12, 1.85, 0.47, 0, stripeMat);
  box(0.48, 0.07, 2.02, 2.64, 0.13, 0, wingMat); // front wing
  box(0.16, 0.1, 2.02, 2.46, 0.21, 0, stripeMat);
  box(0.4, 0.24, 0.05, 2.6, 0.24, -1.0, wingMat); // endplates
  box(0.4, 0.24, 0.05, 2.6, 0.24, 1.0, wingMat);
  box(0.52, 0.08, 1.06, -2.64, 1.0, 0, wingMat); // rear wing main plane
  const drsFlap = box(0.34, 0.06, 1.06, -2.78, 1.1, 0, stripeMat); // DRS flap (opens)
  box(0.14, 0.55, 0.08, -2.52, 0.68, 0, carbon); // wing pylon
  box(0.55, 0.42, 0.05, -2.72, 0.92, -0.54, wingMat);
  box(0.55, 0.42, 0.05, -2.72, 0.92, 0.54, wingMat);
  // Rain light
  const rainLightMat = new THREE.MeshStandardMaterial({ color: "#550000", emissive: new THREE.Color("#ff0000"), emissiveIntensity: 0 });
  box(0.08, 0.22, 0.12, -2.92, 0.55, 0, rainLightMat);
  // Wheels with rims, compound rings and brake-glow discs; front pair steers
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.44, 22);
  const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.46, 14);
  const ringGeo = new THREE.TorusGeometry(0.3, 0.028, 8, 22);
  const glowGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.47, 14);
  const frontWheels: THREE.Group[] = [];
  const allWheels: THREE.Mesh[] = [];
  const brakeGlow: THREE.MeshStandardMaterial[] = [];
  const compoundRings: THREE.MeshStandardMaterial[] = [];
  const wheelPos: [number, number, boolean][] = [
    [1.72, -0.84, true], [1.72, 0.84, true], [-1.95, -0.86, false], [-1.95, 0.86, false],
  ];
  for (const [wx, wz, isFront] of wheelPos) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, 0.36, wz);
    const wheel = new THREE.Mesh(wheelGeo, tyre);
    wheel.rotation.x = Math.PI / 2;
    wheel.castShadow = !ghost;
    pivot.add(wheel);
    allWheels.push(wheel);
    const rim = new THREE.Mesh(rimGeo, mat("#3a3a44", 0.35));
    rim.rotation.x = Math.PI / 2;
    pivot.add(rim);
    const ringMat = new THREE.MeshStandardMaterial({ color: "#ffd12e", roughness: 0.6, transparent: ghost, opacity: ghost ? 0.35 : 1 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.z = wz > 0 ? 0.23 : -0.23;
    pivot.add(ring);
    compoundRings.push(ringMat);
    const glowMat = new THREE.MeshStandardMaterial({ color: "#1a0500", emissive: new THREE.Color("#ff4400"), emissiveIntensity: 0 });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.rotation.x = Math.PI / 2;
    pivot.add(glow);
    brakeGlow.push(glowMat);
    proc.add(pivot);
    if (isFront) frontWheels.push(pivot);
  }
  const rig: CarRig = {
    group: g, proc, glbWheels: [], glbSpin: 0,
    colors: { body, stripe, wing, ghost },
    frontWheels, extraFront: [], extraSpin: [], allWheels, steering, drsFlap, brakeGlow, rainLight: rainLightMat, compoundRings,
  };
  if (carTemplate) attachGlbCar(rig);
  else pendingRigs.add(rig);
  return rig;
}

// ---- Mint CC0 formula car with generic livery recolour ----
// One merged mesh in the source; scripts/optimize-race-car.py split the
// four wheels out by spatial clustering (axle centres in node extras) so
// they spin/steer, resized textures 2048->1024/512, dropped the ORM map
// and quantized geometry (1.71 MB -> 459 KB, 18,402 tris). Recolour is a
// shader remap of the shared diffuse texture (no per-livery texture
// copies, so 19 AI clones share geometry + texture): charcoal/grey
// bodywork -> body colour (shaded by luminance), red accent swooshes ->
// stripe, near-black carbon/cockpit -> wing colour. Wheels keep the
// original tyre texture.
let carTemplate: THREE.Group | null = null;
const pendingRigs = new Set<CarRig>();

function liveryMaterial(body: string, stripe: string, wing: string, ghost: boolean, base: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  const mat = base.clone();
  mat.metalness = 0.12;
  mat.roughness = 0.5;
  if (ghost) { mat.transparent = true; mat.opacity = 0.35; mat.depthWrite = false; }
  const uniforms = {
    uBody: { value: new THREE.Color(body) },
    uStripe: { value: new THREE.Color(stripe) },
    uWing: { value: new THREE.Color(wing) },
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uBody; uniform vec3 uStripe; uniform vec3 uWing;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        {
          vec3 c = diffuseColor.rgb;
          float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float mx = max(c.r, max(c.g, c.b));
          float mn = min(c.r, min(c.g, c.b));
          float sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
          float accent = smoothstep(0.30, 0.60, sat);
          float carbon = 1.0 - smoothstep(0.002, 0.010, lum);
          vec3 paint = uBody * clamp(0.55 + lum * 2.2, 0.55, 1.15);
          paint = mix(paint, uStripe * clamp(0.75 + lum * 1.5, 0.75, 1.10), accent);
          paint = mix(paint, uWing * clamp(0.55 + lum * 6.0, 0.55, 1.0), carbon * (1.0 - accent));
          diffuseColor.rgb = paint;
        }`);
  };
  mat.customProgramCacheKey = () => "mint-livery";
  return mat;
}

// Model local axes: +z forward (nose), ground y=0, 1.892 long / 0.714 wide
// / 0.441 high. Non-uniform scale to a real-size F1 car: 5.60 m long,
// 2.00 m wide, 1.12 m high; wheel wrappers counter the z-stretch so the
// tyres stay round (0.67 m diameter) while spinning/steering.
const CAR_SX = 2.80, CAR_SY = 2.55, CAR_SZ = 2.961;
function attachGlbCar(rig: CarRig) {
  if (!carTemplate || rig.glbWheels.length > 0) return;
  const { body, stripe, wing, ghost } = rig.colors;
  const model = carTemplate.clone(true);
  model.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = !ghost;
    // Quantized positions (0..1 cube) give offset bounding spheres that
    // can wrongly cull the car in cockpit view / shadow pass.
    mesh.frustumCulled = false;
    const base = mesh.material as THREE.MeshStandardMaterial;
    if (o.name === "body") {
      mesh.material = liveryMaterial(body, stripe, wing, ghost, base);
    } else {
      const mat = base.clone();
      mat.metalness = 0.0;
      mat.roughness = 0.85;
      if (ghost) { mat.transparent = true; mat.opacity = 0.35; mat.depthWrite = false; }
      mesh.material = mat;
    }
  });
  const wheelNodes: THREE.Object3D[] = [];
  model.traverse((o) => { if (o.name.startsWith("wheel-")) wheelNodes.push(o); });
  for (const node of wheelNodes) {
    const parent = node.parent;
    const axle = (node.userData as { axle?: number[] }).axle;
    if (!parent || !axle) continue;
    const wrap = new THREE.Group();
    wrap.position.set(axle[0] as number, axle[1] as number, axle[2] as number);
    wrap.scale.set(1, 1, CAR_SY / CAR_SZ);
    parent.remove(node);
    node.position.sub(wrap.position);
    wrap.add(node);
    parent.add(wrap);
    rig.glbWheels.push({ wrap, node, front: node.name.includes("front") });
  }
  model.scale.set(CAR_SX, CAR_SY, CAR_SZ);
  model.rotation.y = Math.PI / 2; // GLB +z forward -> car +x forward
  rig.group.add(model);
  // Procedural add-ons the model lacks: compound rings, brake glow,
  // rain light, DRS flap (car coords: +x forward; axles x +1.58/-2.03,
  // tyre centre y 0.33, outer face z +/-1.00).
  const extras = new THREE.Group();
  const mat = (color: string, rough = 0.5) => new THREE.MeshStandardMaterial({
    color: new THREE.Color(color), roughness: rough, metalness: 0.15,
    transparent: ghost, opacity: ghost ? 0.35 : 1, depthWrite: !ghost,
  });
  // Visible tyres over the GLB wheels: the model's black tyres vanish
  // against the asphalt in chase view, leaving only the thin compound
  // rings looking detached/floating (Ko Han's phone screenshot
  // 2026-12-25). A slightly larger tyre cylinder + rim + suspension arms
  // at the exact GLB axle positions (front x +1.58, rear x -2.03,
  // centre y 0.335, outer face z +/-1.00, radius 0.335) makes each
  // wheel read as attached. Front pair steers with the GLB wheels.
  // Proper wide F1 slicks (2026-12-25 overhaul after Ko Han's second
  // screenshot): rear wider than front, rounded sidewall shoulder,
  // light rim face with spokes + coloured hub nut so the wheel reads
  // against black asphalt, thick wishbones to the chassis, and a
  // spin group so spokes/ring rotate with speed. GLB wheels hidden
  // to avoid a second thin tyre peeking out.
  for (const w of rig.glbWheels) w.node.visible = false;
  const tyreMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#26262e"), roughness: 0.55, metalness: 0.05,
    transparent: ghost, opacity: ghost ? 0.35 : 1, depthWrite: !ghost,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#9aa0ac"), roughness: 0.3, metalness: 0.75,
    transparent: ghost, opacity: ghost ? 0.35 : 1, depthWrite: !ghost,
  });
  const armMat = mat("#34343e", 0.6);
  rig.compoundRings = [];
  rig.brakeGlow = [];
  rig.extraFront = [];
  rig.extraSpin = [];
  for (const [wx, wz] of [[1.58, -1.0], [1.58, 1.0], [-2.03, -1.0], [-2.03, 1.0]] as [number, number][]) {
    const side = Math.sign(wz);
    const front = wx > 0;
    const radius = front ? 0.35 : 0.365;
    const width = front ? 0.46 : 0.55;
    const pivot = new THREE.Group();
    pivot.position.set(wx, radius, side * (1.0 - width / 2));
    const spin = new THREE.Group();
    pivot.add(spin);
    const tyreMesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 36), tyreMat);
    tyreMesh.rotation.x = Math.PI / 2;
    tyreMesh.castShadow = !ghost;
    spin.add(tyreMesh);
    // Tread grooves so the tyre band reads from chase view.
    for (const gz of [-0.3, 0, 0.3]) {
      const groove = new THREE.Mesh(
        new THREE.TorusGeometry(radius + 0.001, 0.009, 6, 36),
        mat("#3a3a44", 0.7),
      );
      groove.position.z = gz * width;
      spin.add(groove);
    }
    // Rounded sidewall shoulder on the outer face.
    const shoulder = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.045, 0.05, 10, 36), tyreMat);
    shoulder.position.z = side * (width / 2 - 0.02);
    spin.add(shoulder);
    // Rim face + 5 spokes + hub nut on outer face.
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, width + 0.012, 24), rimMat);
    rim.rotation.x = Math.PI / 2;
    spin.add(rim);
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.03), rimMat);
      spoke.position.z = side * (width / 2 + 0.012);
      spoke.rotation.z = (i / 5) * Math.PI * 2;
      spin.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 12), mat(stripe, 0.4));
    hub.rotation.x = Math.PI / 2;
    hub.position.z = side * (width / 2 + 0.02);
    spin.add(hub);
    const ringMat = new THREE.MeshStandardMaterial({ color: "#ffd12e", roughness: 0.6, transparent: ghost, opacity: ghost ? 0.35 : 1 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.02, 8, 36), ringMat);
    ring.position.z = side * (width / 2 + 0.008);
    spin.add(ring);
    rig.compoundRings.push(ringMat);
    const glowMat = new THREE.MeshStandardMaterial({ color: "#1a0500", emissive: new THREE.Color("#ff4400"), emissiveIntensity: 0 });
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 14), glowMat);
    glow.rotation.x = Math.PI / 2;
    glow.position.z = side * (width / 2 - 0.03);
    pivot.add(glow);
    rig.brakeGlow.push(glowMat);
    extras.add(pivot);
    rig.extraSpin.push(spin);
    if (front) rig.extraFront.push(pivot);
    // Suspension: upper/lower wishbones + pushrod, chassis -> hub.
    for (const [dy, dx] of [[0.17, 0.22], [0.17, -0.22], [-0.15, 0.22], [-0.15, -0.22]] as [number, number][]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.62), armMat);
      arm.position.set(wx + dx * 0.5, radius + dy, side * 0.4);
      arm.rotation.y = side * dx * 1.05;
      arm.castShadow = !ghost;
      extras.add(arm);
    }
    const pushrod = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.66), armMat);
    pushrod.position.set(wx + 0.08, radius + 0.22, side * 0.42);
    pushrod.rotation.set(0, side * 0.18, side * 0.5);
    extras.add(pushrod);
  }
  // Contact shadow blob: grounds the car even where the directional
  // shadow is soft/absent (phone quality scaling).
  if (!ghost) {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 64;
    const ctx = c.getContext("2d") as CanvasRenderingContext2D;
    const grad = ctx.createRadialGradient(64, 32, 4, 64, 32, 62);
    grad.addColorStop(0, "rgba(0,0,0,0.55)");
    grad.addColorStop(0.7, "rgba(0,0,0,0.32)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.save(); ctx.translate(64, 32); ctx.scale(1, 0.5); ctx.translate(-64, -32);
    ctx.fillRect(0, -32, 128, 128); ctx.restore();
    const shadowTex = new THREE.CanvasTexture(c);
    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 2.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.set(-0.2, 0.015, 0);
    blob.renderOrder = 1;
    extras.add(blob);
  }
  const rainMat = new THREE.MeshStandardMaterial({ color: "#550000", emissive: new THREE.Color("#ff0000"), emissiveIntensity: 0 });
  const rainBox = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.12), rainMat);
  rainBox.position.set(-2.84, 0.45, 0);
  extras.add(rainBox);
  rig.rainLight = rainMat;
  const flap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.78), mat(wing, 0.45));
  flap.position.set(-2.72, 0.95, 0);
  flap.castShadow = !ghost;
  extras.add(flap);
  rig.drsFlap = flap;
  rig.group.add(extras);
  rig.proc.visible = false;
}

function canvasTexture(draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  draw(ctx, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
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
  spr.scale.set(5.2, 2.6, 1);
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
  day: { bg: "#9fc3e2", fog: [320, 1700], hemi: 1.15, sun: 2.2, sunColor: "#fff2dd", exposure: 1.02 },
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
    let pixelRatioCap = quality0 === "low" ? 1 : quality0 === "medium" ? 1.5 : 2;
    const renderer = new THREE.WebGLRenderer({ antialias: quality0 !== "low", powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = quality0 !== "low";
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(62, 1.6, 0.5, 4200);
    const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a2f26, 1.15);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
    sun.castShadow = quality0 !== "low";
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -75;
    sun.shadow.camera.right = 75;
    sun.shadow.camera.top = 75;
    sun.shadow.camera.bottom = -75;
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

    // Procedural textures: grass, asphalt, kerb stripes, runoff gravel
    const grassTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#36552e";
      ctx.fillRect(0, 0, s, s);
      // Mow stripes + fine speckle (the old big blotches read as camo).
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "rgba(255,255,240,0.045)" : "rgba(0,0,0,0.05)";
        ctx.fillRect((i * s) / 4, 0, s / 4, s);
      }
      for (let i = 0; i < 5200; i++) {
        ctx.fillStyle = ["#3d6034", "#2f4c29", "#456b3a", "#33552d"][i % 4] as string;
        ctx.fillRect(rand() * s, rand() * s, 2, 3);
      }
    }, 150);
    const asphaltTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#33333b";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5200; i++) {
        const v = 42 + Math.floor(rand() * 30);
        ctx.fillStyle = `rgb(${v},${v},${v + 5})`;
        ctx.fillRect(rand() * s, rand() * s, 2, 2);
      }
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, s * 0.28, s, s * 0.1);
      ctx.fillRect(0, s * 0.62, s, s * 0.1);
    });
    const kerbTex = canvasTexture((ctx, s) => {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "#e8e4da" : "#c8102e";
        ctx.fillRect((i * s) / 4, 0, s / 4, s);
      }
    });
    const gravelTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#8a7a5c";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 2200; i++) {
        ctx.fillStyle = ["#97855f", "#7c6c4e", "#a3916b"][i % 3] as string;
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

    // Embankment skirt under elevated sections (estimated elevation)
    const skirt = new THREE.Mesh(
      skirtGeometry(pts, heights, 12.5),
      new THREE.MeshStandardMaterial({ color: "#3d6034", roughness: 1, side: THREE.DoubleSide }),
    );
    skirt.receiveShadow = true;
    scene.add(skirt);
    // Runoff (gravel) -> kerbs -> asphalt -> edge lines, all following
    // the estimated elevation profile.
    const runoff = new THREE.Mesh(ribbonGeometry(pts, 12.5, -0.02, 0, 0.11, heights), new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 1 }));
    runoff.receiveShadow = true;
    scene.add(runoff);
    const kerb = new THREE.Mesh(ribbonGeometry(pts, 8.7, 0.0, 0, 0.22, heights), new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.9 }));
    kerb.receiveShadow = true;
    scene.add(kerb);
    const asphalt = new THREE.Mesh(ribbonGeometry(pts, 7.5, 0.03, 0, 0.09, heights), new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.96 }));
    asphalt.receiveShadow = true;
    scene.add(asphalt);
    for (const side of [-7.15, 7.15]) {
      const line = new THREE.Mesh(
        ribbonGeometry(pts, 0.18, 0.055, side, 0.05, heights),
        new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.8 }),
      );
      scene.add(line);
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
    const pitFallback: THREE.Object3D[] = [];
    const buildingMat = new THREE.MeshStandardMaterial({ color: "#23232c", roughness: 0.7 });
    const windowMat = new THREE.MeshStandardMaterial({ color: "#10141c", emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.25 });
    const building = new THREE.Mesh(new THREE.BoxGeometry(150, 13, 16), buildingMat);
    building.position.set(0, 6.5, -26);
    building.castShadow = true;
    pitGroup.add(building);
    pitFallback.push(building);
    for (let i = 0; i < 18; i++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.2, 0.3), windowMat);
      win.position.set(-68 + i * 8, 8.6, -17.8);
      pitGroup.add(win);
      pitFallback.push(win);
      const garage = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.6, 0.3), new THREE.MeshStandardMaterial({ color: ["#c8102e", "#3671c6", "#f47600", "#27a79c"][i % 4], roughness: 0.6 }));
      garage.position.set(-68 + i * 8, 2.3, -17.8);
      pitGroup.add(garage);
      pitFallback.push(garage);
    }
    const pitWall = new THREE.Mesh(new THREE.BoxGeometry(160, 1.0, 0.5), new THREE.MeshStandardMaterial({ color: "#d8d5cc", roughness: 0.85 }));
    pitWall.position.set(0, 0.5, -9.6);
    pitGroup.add(pitWall);
    const pitBoard = textSprite("PIT", "#16161d", "#ffd12e");
    pitBoard.position.set(-55, 5, -12);
    pitGroup.add(pitBoard);
    pitGroup.position.set(start[0], elevAtIdx(0), start[1]);
    pitGroup.rotation.y = -startHeading;
    scene.add(pitGroup);

    // Start gantry + checkered line + grid slots
    const gantry = new THREE.Group();
    const gantryFallback: THREE.Object3D[] = [];
    const postMat = new THREE.MeshStandardMaterial({ color: "#3a3a44", roughness: 0.6 });
    for (const side of [-9.5, 9.5]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.5, 0.5), postMat);
      post.position.set(0, 3.75, side);
      post.castShadow = true;
      gantry.add(post);
      gantryFallback.push(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 19.5), new THREE.MeshStandardMaterial({ color: "#e10600", roughness: 0.5 }));
    beam.position.set(0, 7.2, 0);
    gantry.add(beam);
    gantryFallback.push(beam);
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
      const slotMesh = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.05, 2.6), slotMat);
      slotMesh.position.set(gx, elevAtIdx(idx) + 0.06, gy);
      slotMesh.rotation.y = -headingAt(idx);
      scene.add(slotMesh);
      const inner = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.055, 2.0), new THREE.MeshStandardMaterial({ color: "#2b2b31", roughness: 0.95 }));
      inner.position.set(gx, elevAtIdx(idx) + 0.065, gy);
      inner.rotation.y = -headingAt(idx);
      scene.add(inner);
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
    const standAt = (idx: number, off: number, len = 70) => {
      const grp = new THREE.Group();
      for (let tier = 0; tier < 5; tier++) {
        const step = new THREE.Mesh(
          new THREE.BoxGeometry(len, 1.6, 3.2),
          new THREE.MeshStandardMaterial({ map: crowdTex, roughness: 0.95 }),
        );
        step.position.set(0, 1 + tier * 1.55, tier * 3.1);
        step.castShadow = true;
        grp.add(step);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 4, 0.35, 19), new THREE.MeshStandardMaterial({ color: "#16161d", roughness: 0.6 }));
      roof.position.set(0, 11.5, 7);
      roof.rotation.x = 0.1;
      grp.add(roof);
      for (const px of [-len / 2 + 2, 0, len / 2 - 2]) {
        const pole = new THREE.Mesh(new THREE.BoxGeometry(0.4, 11.5, 0.4), postMat);
        pole.position.set(px, 5.7, 14.5);
        grp.add(pole);
      }
      const [sx, sy] = offsetPoint(idx, off);
      grp.position.set(sx, groundYAt(idx, 29), sy);
      grp.rotation.y = -headingAt(idx) + (off > 0 ? Math.PI : 0);
      standsGroup.add(grp);
    };
    const standsGroup = new THREE.Group();
    scene.add(standsGroup);
    standAt(0, 30, 90);
    standAt(Math.floor(n * 0.3), 28);
    standAt(Math.floor(n * 0.55), -28);
    standAt(Math.floor(n * 0.8), 28);

    // Trees: instanced trunks + canopies, kept off the runoff
    const treeCount = quality0 === "low" ? 120 : 320;
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.32, 2.6, 6), new THREE.MeshStandardMaterial({ color: "#4a3626", roughness: 1 }), treeCount);
    const canopy = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 7.5, 8), new THREE.MeshStandardMaterial({ color: "#2e4a2c", roughness: 1 }), treeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < treeCount; i++) {
      const idx = Math.floor(rand() * n);
      const off = (rand() > 0.5 ? 1 : -1) * (24 + rand() * 110);
      const [tx, ty] = offsetPoint(idx, off);
      const s = 0.8 + rand() * 1.2;
      dummy.position.set(tx, groundYAt(idx, 40) + 1.3 * s, ty);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = rand() * Math.PI;
      dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);
      dummy.position.y = groundYAt(idx, 40) + (2.6 + 3.4) * s;
      dummy.updateMatrix();
      canopy.setMatrixAt(i, dummy.matrix);
    }
    canopy.castShadow = quality0 === "high";
    const coneTrees = new THREE.Group();
    coneTrees.add(trunk);
    coneTrees.add(canopy);
    scene.add(coneTrees);

    // Floodlights around the lap (emissive heads; real light follows player)
    const floodHeadMat = new THREE.MeshStandardMaterial({ color: "#2a2a33", emissive: new THREE.Color("#dfeaff"), emissiveIntensity: 0 });
    const floodCount = 28;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.22, 17, 6), postMat, floodCount);
    const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 1.1, 0.35), floodHeadMat, floodCount);
    for (let i = 0; i < floodCount; i++) {
      const idx = Math.floor((i / floodCount) * n);
      const [fx, fy] = offsetPoint(idx, i % 2 ? 17 : -17);
      dummy.position.set(fx, groundYAt(idx, 17) + 8.5, fy);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, -headingAt(idx), 0);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      dummy.position.y = groundYAt(idx, 17) + 16.4;
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    }
    scene.add(poles);
    scene.add(heads);

    // Sector + distance + DRS boards
    const boardAt = (arcFrac: number, off: number, label: string, bg = "#16161d", fg = "#f2f0ea") => {
      const idx = Math.floor(arcFrac * n) % n;
      const [bx, by] = offsetPoint(idx, off);
      const baseY = elevAtIdx(idx);
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), postMat);
      pole.position.set(bx, baseY + 1.7, by);
      scene.add(pole);
      const spr = textSprite(label, bg, fg);
      spr.position.set(bx, baseY + 4.6, by);
      scene.add(spr);
    };
    boardAt(1 / 3, 12, "S2");
    boardAt(2 / 3, 12, "S3");
    boardAt(0.995, 12, "S1");
    // Braking marker boards 150/100/50 before the slowest corners
    // (detected from curvature in DriveMode), on the outside of the turn.
    const cornerList: { i: number; sign: number }[] = [...(geom.corners ?? [])]
      .sort((a, b) => a.apexKmh - b.apexKmh)
      .slice(0, 6)
      .map((c) => ({ i: c.index, sign: c.sign }));
    for (const c of cornerList) {
      for (const [distM, label] of [[150, "150"], [100, "100"], [50, "50"]] as [number, string][]) {
        const back = Math.round((distM / geom.total) * n);
        boardAt((((c.i - back) % n) + n) % n / n, -c.sign * 11, label, "#f2f0ea", "#16161d");
      }
    }
    if (geom.drsZone) {
      let lastDrsBoard = -9999;
      geom.drsZone.forEach((z, i) => {
        const prev = geom.drsZone?.[(i - 1 + n) % n];
        if (z && !prev && i - lastDrsBoard > n * 0.1) {
          lastDrsBoard = i;
          boardAt(i / n, 11.5, "DRS", "#0d3d24", "#2fbf71");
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
    const mirrorCam = new THREE.PerspectiveCamera(48, 3.2, 0.5, 900);
    const ghost = buildCar("#f2f0ea", "#9b978c", "#55555f", true);
    ghost.group.visible = false;
    scene.add(ghost.group);
    const aiCars = new Map<string, CarRig>();
    // ---- Kenney CC0 GLB scenery (lazy, replaces procedural fallback) ----
    let disposed = false;
    const lampMats: THREE.MeshStandardMaterial[] = [];
    type MatOverride = { color?: string; map?: null; emissive?: string; alphaTest?: number; doubleSide?: boolean };
    const MAT_OVERRIDES: Record<string, MatOverride> = {
      leafsDark: { color: "#2c5a30" }, leafsGreen: { color: "#3d7a38" },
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
      m.roughness = Math.max(m.roughness, 0.75);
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
    // Distance to ANY centreline sample (spatial grid) — scenery must
    // never land on another part of the circuit (hairpins/parallel legs).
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
    const standSpots: [number, number][] = [[0, 30], [Math.floor(n * 0.3), 28], [Math.floor(n * 0.55), -28], [Math.floor(n * 0.8), 28]]
      .map(([idx, off]) => offsetPoint(idx as number, off as number));
    const clearOfStands = (x: number, y: number) =>
      standSpots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > 42) &&
      Math.hypot(start[0] - x, start[1] - y) > 60;
    const lowQ = quality0 === "low";
    const gltfLoader = new GLTFLoader();
    const loadModel = async (url: string) => (await gltfLoader.loadAsync(modelUrl(url))).scene;
    void (async () => {
      try {
        if (!carTemplate) {
          carTemplate = await loadModel(raceCarUrl);
          if (disposed) return;
          for (const rig of [...pendingRigs]) attachGlbCar(rig);
          pendingRigs.clear();
        } else {
          for (const rig of [player, ghost, ...aiCars.values(), ...(remoteRig ? [remoteRig] : [])]) attachGlbCar(rig);
        }
      } catch { /* procedural car stays */ }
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
        [grandstandUrl, (t) => {
          const lens = [92, 72, 72, 72];
          standSpots.forEach(([sx, sy], k) => {
            const idx = [0, Math.floor(n * 0.3), Math.floor(n * 0.55), Math.floor(n * 0.8)][k] as number;
            const off = [30, 28, -28, 28][k] as number;
            placedClone(t, scene, sx, groundYAt(idx, 29), sy, -headingAt(idx) + (off > 0 ? Math.PI : 0), [lens[k] as number, 11.5, 17]);
          });
          standsGroup.visible = false;
        }],
        [pitsGarageUrl, (t) => {
          for (let i = 0; i < 7; i++) placedClone(t, pitGroup, -63 + i * 18, 0, -25, 0, [18, 9.5, 15]);
          for (const o of pitFallback) o.visible = false;
        }],
        [pitsOfficeUrl, (t) => placedClone(t, pitGroup, 80, 0, -25, 0, [16, 10, 15])],
        [overheadLightsUrl, (t) => {
          placedClone(t, gantry, 0, 0, 0, Math.PI / 2, [21.5, 7.8, 2.2]);
          for (const o of gantryFallback) o.visible = false;
        }],
        [flagCheckersUrl, (t) => {
          placedClone(t, gantry, 0, 0, -11.5, 0.3, [1.6, 8.5, 0.4]);
          placedClone(t, gantry, 0, 0, 11.5, -0.3, [1.6, 8.5, 0.4]);
        }],
      ];
      // Placements (deterministic; rejection-sampled against the whole lap)
      const treePlaces: Record<"pine" | "oak" | "def", Placement[]> = { pine: [], oak: [], def: [] };
      const treeTarget = lowQ ? 110 : 240;
      let treeCount2 = 0;
      for (let attempt = 0; attempt < 2600 && treeCount2 < treeTarget; attempt++) {
        const idx = Math.floor(rand() * n);
        const side = rand() > 0.5 ? 1 : -1;
        const [ax, ay] = offsetPoint(idx, side * (27 + rand() * 68));
        const cluster = 2 + Math.floor(rand() * 4);
        for (let k = 0; k < cluster && treeCount2 < treeTarget; k++) {
          const x = ax + (rand() - 0.5) * 26;
          const y = ay + (rand() - 0.5) * 26;
          if (minTrackDist(x, y, 20) < 17.5 || !clearOfStands(x, y)) continue;
          const pick = rand();
          const kind = pick < 0.5 ? "pine" : pick < 0.8 ? "oak" : "def";
          const h = kind === "pine" ? 9 + rand() * 6 : kind === "oak" ? 7 + rand() * 4.5 : 8 + rand() * 5;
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
        const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * (15.5 + rand() * 26));
        if (minTrackDist(x, y, 18) < 14.5 || !clearOfStands(x, y)) continue;
        const h = 1.1 + rand() * 1.1;
        bushPlaces.push({ x, y: groundYAt(idx, 22), z: y, rotY: rand() * Math.PI * 2, scale: [h * 1.7, h, h * 1.7] });
      }
      const rockPlaces: Placement[] = [];
      for (let attempt = 0; attempt < 400 && rockPlaces.length < 34; attempt++) {
        const idx = Math.floor(rand() * n);
        const [x, y] = offsetPoint(idx, (rand() > 0.5 ? 1 : -1) * (17 + rand() * 44));
        if (minTrackDist(x, y, 18) < 15 || !clearOfStands(x, y)) continue;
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
          if (minTrackDist(x, y, 16) < 13.8) continue;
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
      const lightPlaces: Placement[] = [];
      for (let i = 0; i < floodCount; i++) {
        const idx = Math.floor((i / floodCount) * n);
        const side = i % 2 ? 17 : -17;
        const [x, y] = offsetPoint(idx, side);
        lightPlaces.push({ x, y: groundYAt(idx, 17), z: y, rotY: -headingAt(idx) + (side > 0 ? Math.PI : 0), scale: [2.4, 16.5, 1.3] });
      }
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
      scene.fog = new THREE.Fog(scene.background, sky.fog[0], sky.fog[1]);
      hemi.intensity = sky.hemi * (rain ? 0.8 : 1);
      sun.intensity = sky.sun * (rain ? 0.45 : 1);
      sun.color.set(sky.sunColor);
      renderer.toneMappingExposure = sky.exposure;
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
        if (fpsTimer > 2.5 && fpsFrames > 20) {
          const fps = fpsFrames / fpsAccum;
          if (fps < 34 && pixelRatioCap > 1) {
            pixelRatioCap = Math.max(1, pixelRatioCap - 0.5);
            renderer.setPixelRatio(Math.min(pixelRatioCap, window.devicePixelRatio || 1));
            resize();
            if (pixelRatioCap <= 1.25) {
              renderer.shadowMap.enabled = false;
              sun.castShadow = false;
            }
          } else if (fps > 57 && pixelRatioCap < 2) {
            pixelRatioCap = Math.min(2, pixelRatioCap + 0.5);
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
        // Close chase camera: the car stays large in frame; the camera
        // eases back/up and aims a little further ahead with speed.
        // Height/distance multipliers + FOV effect come from settings.
        const back = (7.6 + speed * 0.042) * (st.cameraDistance ?? 1);
        const up = (2.45 + speed * 0.011) * (st.cameraHeight ?? 1);
        const desired = new THREE.Vector3(car.x - fx * back, carY + up, car.y - fy * back);
        const lookAhead = 5.0 + speed * 0.13;
        const desiredLook = new THREE.Vector3(car.x + fx * lookAhead, carY + 0.95, car.y + fy * lookAhead);
        if (camPos.distanceTo(desired) > 25) {
          // First frame / reset / teleport: snap instead of a long swoop
          // during which the car is out of frame.
          camPos.copy(desired);
          lookTarget.copy(desiredLook);
        }
        camPos.lerp(desired, 1 - Math.exp(-dt * 5.2));
        camera.position.copy(camPos);
        lookTarget.lerp(desiredLook, 1 - Math.exp(-dt * 6));
        camera.lookAt(lookTarget);
        const targetFov = st.fovEffect === false ? 62 : 60 + Math.min(11, speed * 0.12);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 3);
          camera.updateProjectionMatrix();
        }
        if (st.cameraMode === "cockpit" && !st.photoMode) {
          // Driver eye point: just above/behind the halo, looking ahead.
          camera.position.set(car.x + fx * 0.1, carY + 1.14, car.y + fy * 0.1);
          camera.lookAt(car.x + fx * 42, carY + 0.66, car.y + fy * 42);
          if (Math.abs(camera.fov - 66) > 0.05) { camera.fov = 66; camera.updateProjectionMatrix(); }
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
        const mw = Math.min(170, Math.floor(w * 0.2));
        const mh = Math.floor(mw / 3.2);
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
