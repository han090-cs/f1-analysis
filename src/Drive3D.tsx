// 3D drive view (Three.js): chase-camera rendering of the same arcade
// physics state the 2D Drive mode simulates. The circuit ribbon is built
// from the real bacinger/f1-circuits outline (MIT); track furniture
// (kerbs, runoff, pit lane/building, grandstands, trees, floodlights,
// boards) and the cars are procedural/own-drawn. Arcade visuals with
// day/sunset/night + rain — not a real car/track simulation.
import { useEffect, useRef } from "react";
import * as THREE from "three";

export type TimeOfDay = "day" | "sunset" | "night";
export type Quality = "auto" | "high" | "medium" | "low";

export interface Drive3DGeom {
  pts: [number, number][];
  total: number;
  name: string;
  drsZone?: boolean[];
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
}

const COMPOUND_RING: Record<string, string> = { soft: "#e10600", medium: "#ffd12e", hard: "#f2f0ea", wet: "#3671c6" };

interface CarRig {
  group: THREE.Group;
  frontWheels: THREE.Group[];
  allWheels: THREE.Mesh[];
  steering: THREE.Mesh;
  drsFlap: THREE.Mesh;
  brakeGlow: THREE.MeshStandardMaterial[];
  rainLight: THREE.MeshStandardMaterial;
  compoundRings: THREE.MeshStandardMaterial[];
}

function buildCar(body: string, stripe: string, wing: string, ghost = false): CarRig {
  const g = new THREE.Group();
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
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material, parent: THREE.Object3D = g) => {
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
  g.add(helmet);
  box(0.3, 0.1, 0.34, 0.52, 0.84, 0, carbon); // visor
  // Halo: torus arc over cockpit + front pillar
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.055, 10, 24, Math.PI * 1.25), carbon);
  halo.position.set(0.42, 0.86, 0);
  halo.rotation.set(Math.PI / 2, 0, Math.PI * 0.87);
  halo.castShadow = !ghost;
  g.add(halo);
  const pillar = box(0.5, 0.07, 0.07, 0.82, 0.78, 0, carbon);
  pillar.rotation.z = -0.35;
  // Steering wheel (rotates with steer input)
  const steering = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 8, 20), carbon);
  steering.position.set(0.78, 0.72, 0);
  steering.rotation.y = Math.PI / 2;
  g.add(steering);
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
    g.add(pivot);
    if (isFront) frontWheels.push(pivot);
  }
  return { group: g, frontWheels, allWheels, steering, drsFlap, brakeGlow, rainLight: rainLightMat, compoundRings };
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

function ribbonGeometry(pts: [number, number][], halfWidth: number, y: number, offset = 0, uvScale = 0.08): THREE.BufferGeometry {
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
    positions.set([cxp + nx * halfWidth, y, cyp + ny * halfWidth], i * 6);
    positions.set([cxp - nx * halfWidth, y, cyp - ny * halfWidth], i * 6 + 3);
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
  spr.scale.set(7, 3.5, 1);
  return spr;
}

const SKY: Record<TimeOfDay, { bg: string; fog: [number, number]; hemi: number; sun: number; sunColor: string; exposure: number }> = {
  day: { bg: "#8fb6d9", fog: [320, 1700], hemi: 1.15, sun: 2.2, sunColor: "#fff2dd", exposure: 1.02 },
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

    // Procedural textures: grass, asphalt, kerb stripes, runoff gravel
    const grassTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#2c4426";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 2600; i++) {
        ctx.fillStyle = ["#33512c", "#243a20", "#3c5c33", "#2a4024"][i % 4] as string;
        ctx.fillRect(rand() * s, rand() * s, 3, 6);
      }
    }, 90);
    const asphaltTex = canvasTexture((ctx, s) => {
      ctx.fillStyle = "#2b2b31";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 3200; i++) {
        const v = 34 + Math.floor(rand() * 26);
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

    // Runoff (gravel) -> kerbs -> asphalt -> edge lines -> centre dashes
    const runoff = new THREE.Mesh(ribbonGeometry(pts, 12.5, -0.02, 0, 0.05), new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 1 }));
    runoff.receiveShadow = true;
    scene.add(runoff);
    const kerb = new THREE.Mesh(ribbonGeometry(pts, 8.7, 0.0, 0, 0.22), new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.9 }));
    kerb.receiveShadow = true;
    scene.add(kerb);
    const asphalt = new THREE.Mesh(ribbonGeometry(pts, 7.5, 0.03, 0, 0.045), new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.96 }));
    asphalt.receiveShadow = true;
    scene.add(asphalt);
    for (const side of [-7.15, 7.15]) {
      const line = new THREE.Mesh(
        ribbonGeometry(pts, 0.18, 0.055, side, 0.05),
        new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.8 }),
      );
      scene.add(line);
    }

    // Pit lane: offset ribbon on the start straight + pit wall + building
    const pitPts: [number, number][] = [];
    for (let i = -70; i <= 70; i += 2) pitPts.push(offsetPoint(i, -13.5));
    const pitGeoPts = [...pitPts, ...[...pitPts].reverse()];
    const pitLane = new THREE.Mesh(ribbonGeometry(pitGeoPts, 3.4, 0.02, 0, 0.06), new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.95, color: "#b9b9c2" }));
    pitLane.receiveShadow = true;
    scene.add(pitLane);
    const start = pts[0] as [number, number];
    const startHeading = headingAt(0);
    const pitGroup = new THREE.Group();
    const buildingMat = new THREE.MeshStandardMaterial({ color: "#23232c", roughness: 0.7 });
    const windowMat = new THREE.MeshStandardMaterial({ color: "#10141c", emissive: new THREE.Color("#ffd98a"), emissiveIntensity: 0.25 });
    const building = new THREE.Mesh(new THREE.BoxGeometry(150, 13, 16), buildingMat);
    building.position.set(0, 6.5, -26);
    building.castShadow = true;
    pitGroup.add(building);
    for (let i = 0; i < 18; i++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.2, 0.3), windowMat);
      win.position.set(-68 + i * 8, 8.6, -17.8);
      pitGroup.add(win);
      const garage = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.6, 0.3), new THREE.MeshStandardMaterial({ color: ["#c8102e", "#3671c6", "#f47600", "#27a79c"][i % 4], roughness: 0.6 }));
      garage.position.set(-68 + i * 8, 2.3, -17.8);
      pitGroup.add(garage);
    }
    const pitWall = new THREE.Mesh(new THREE.BoxGeometry(160, 1.0, 0.5), new THREE.MeshStandardMaterial({ color: "#d8d5cc", roughness: 0.85 }));
    pitWall.position.set(0, 0.5, -9.6);
    pitGroup.add(pitWall);
    const pitBoard = textSprite("PIT", "#16161d", "#ffd12e");
    pitBoard.position.set(-55, 5, -12);
    pitGroup.add(pitBoard);
    pitGroup.position.set(start[0], 0, start[1]);
    pitGroup.rotation.y = -startHeading;
    scene.add(pitGroup);

    // Start gantry + checkered line + grid slots
    const gantry = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: "#3a3a44", roughness: 0.6 });
    for (const side of [-9.5, 9.5]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.5, 0.5), postMat);
      post.position.set(0, 3.75, side);
      post.castShadow = true;
      gantry.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 19.5), new THREE.MeshStandardMaterial({ color: "#e10600", roughness: 0.5 }));
    beam.position.set(0, 7.2, 0);
    gantry.add(beam);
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
    gantry.position.set(start[0], 0, start[1]);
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
      slotMesh.position.set(gx, 0.06, gy);
      slotMesh.rotation.y = -headingAt(idx);
      scene.add(slotMesh);
      const inner = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.055, 2.0), new THREE.MeshStandardMaterial({ color: "#2b2b31", roughness: 0.95 }));
      inner.position.set(gx, 0.065, gy);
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
      grp.position.set(sx, 0, sy);
      grp.rotation.y = -headingAt(idx) + (off > 0 ? Math.PI : 0);
      scene.add(grp);
    };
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
      dummy.position.set(tx, 1.3 * s, ty);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = rand() * Math.PI;
      dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);
      dummy.position.y = (2.6 + 3.4) * s;
      dummy.updateMatrix();
      canopy.setMatrixAt(i, dummy.matrix);
    }
    canopy.castShadow = quality0 === "high";
    scene.add(trunk);
    scene.add(canopy);

    // Floodlights around the lap (emissive heads; real light follows player)
    const floodHeadMat = new THREE.MeshStandardMaterial({ color: "#2a2a33", emissive: new THREE.Color("#dfeaff"), emissiveIntensity: 0 });
    const floodCount = 28;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.22, 17, 6), postMat, floodCount);
    const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 1.1, 0.35), floodHeadMat, floodCount);
    for (let i = 0; i < floodCount; i++) {
      const idx = Math.floor((i / floodCount) * n);
      const [fx, fy] = offsetPoint(idx, i % 2 ? 17 : -17);
      dummy.position.set(fx, 8.5, fy);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, -headingAt(idx), 0);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      dummy.position.y = 17.3;
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    }
    scene.add(poles);
    scene.add(heads);

    // Sector + distance + DRS boards
    const boardAt = (arcFrac: number, off: number, label: string, bg = "#16161d", fg = "#f2f0ea") => {
      const idx = Math.floor(arcFrac * n) % n;
      const [bx, by] = offsetPoint(idx, off);
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), postMat);
      pole.position.set(bx, 1.7, by);
      scene.add(pole);
      const spr = textSprite(label, bg, fg);
      spr.position.set(bx, 4.6, by);
      scene.add(spr);
    };
    boardAt(1 / 3, 12, "S2");
    boardAt(2 / 3, 12, "S3");
    boardAt(0.995, 12, "S1");
    // Distance boards before the sharpest corners
    const curvature: { i: number; turn: number }[] = [];
    for (let i = 0; i < n; i += 6) {
      const a = headingAt(i - 10);
      const b = headingAt(i + 10);
      let turn = Math.abs(b - a);
      if (turn > Math.PI) turn = 2 * Math.PI - turn;
      curvature.push({ i, turn });
    }
    curvature.sort((a, b) => b.turn - a.turn);
    const usedCorners: number[] = [];
    for (const c of curvature) {
      if (usedCorners.length >= 5) break;
      if (usedCorners.some((u) => Math.abs(u - c.i) < n * 0.08)) continue;
      usedCorners.push(c.i);
      for (const [distM, label] of [[150, "150"], [100, "100"], [50, "50"]] as [number, string][]) {
        const back = Math.round((distM / geom.total) * n);
        boardAt((((c.i - back) % n) + n) % n / n, 11, label, "#f2f0ea", "#16161d");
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

    const applySky = (tod: TimeOfDay, rain: boolean) => {
      const sky = SKY[tod];
      scene.background = new THREE.Color(rain && tod === "day" ? "#5d6b78" : sky.bg);
      scene.fog = new THREE.Fog(scene.background, sky.fog[0], sky.fog[1]);
      hemi.intensity = sky.hemi * (rain ? 0.8 : 1);
      sun.intensity = sky.sun * (rain ? 0.45 : 1);
      sun.color.set(sky.sunColor);
      renderer.toneMappingExposure = sky.exposure;
      floodHeadMat.emissiveIntensity = tod === "night" ? 2.4 : tod === "sunset" ? 1.1 : 0;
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
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const camPos = new THREE.Vector3(cx, 60, cy + 80);
    const lookTarget = new THREE.Vector3(cx, 1, cy);
    let raf = 0;
    let last = performance.now();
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
      const car = carRef.current;
      if (car) {
        const speed = Math.hypot(car.vx, car.vy);
        player.group.position.set(car.x, 0.05, car.y);
        player.group.rotation.y = -car.heading;
        player.group.rotation.z = -(car.steer ?? 0) * Math.min(0.05, speed * 0.0006);
        for (const w of player.frontWheels) w.rotation.y = -(car.steer ?? 0) * 0.42;
        for (const w of player.allWheels) w.rotation.y += (speed * dt) / 0.36;
        player.steering.rotation.x = -(car.steer ?? 0) * 1.9;
        player.drsFlap.rotation.z = car.drsOpen ? 0.55 : 0.08;
        const braking = st.brakingRef?.current ?? false;
        for (const gm of player.brakeGlow) gm.emissiveIntensity += ((braking && speed > 12 ? 2.6 : 0) - gm.emissiveIntensity) * Math.min(1, dt * 9);
        player.rainLight.emissiveIntensity = st.rain ? (Math.sin(now / 130) > 0 ? 3 : 0.2) : 0;
        const ringColor = COMPOUND_RING[car.compound ?? "medium"] ?? "#ffd12e";
        for (const rm of player.compoundRings) rm.color.set(ringColor);
        // Smoke (wheelspin/off-track), spray (rain), skid marks (hard cornering/braking)
        const fx = Math.cos(car.heading);
        const fy = Math.sin(car.heading);
        const throttle = st.throttleRef?.current ?? false;
        if ((throttle && speed < 14) || car.offTrack) {
          puffMat.color.set(car.offTrack ? "#a3916b" : "#d8d5cc");
          for (let k = 0; k < 2; k++) {
            emitPuff(car.x - fx * 2 + (rand() - 0.5), 0.4, car.y - fy * 2 + (rand() - 0.5), -fx * 3 + (rand() - 0.5) * 2, 1.6 + rand(), -fy * 3 + (rand() - 0.5) * 2);
          }
        } else if (st.rain && speed > 18) {
          puffMat.color.set("#bcd2e8");
          for (let k = 0; k < 3; k++) {
            emitPuff(car.x - fx * 2.4 + (rand() - 0.5) * 1.4, 0.5, car.y - fy * 2.4 + (rand() - 0.5) * 1.4, -fx * speed * 0.22, 2.4 + rand() * 2, -fy * speed * 0.22);
          }
        }
        skidTimer -= dt;
        if (skidTimer <= 0 && speed > 16 && (Math.abs(car.steer ?? 0) > 0.62 || braking)) {
          skidTimer = 0.05;
          for (const side of [-0.85, 0.85]) {
            const i = skidCursor;
            skidCursor = (skidCursor + 1) % SKIDS;
            dummy.position.set(car.x - fx * 1.95 - fy * side, 0.075, car.y - fy * 1.95 + fx * side);
            dummy.scale.set(1, 1, 1);
            dummy.rotation.set(-Math.PI / 2, 0, car.heading);
            dummy.updateMatrix();
            skidMesh.setMatrixAt(i, dummy.matrix);
          }
          skidMesh.instanceMatrix.needsUpdate = true;
        }
        // Look-ahead chase camera: pulls back/up and aims further ahead with speed
        const back = 12 + speed * 0.1;
        const up = 3.8 + speed * 0.024;
        const desired = new THREE.Vector3(car.x - fx * back, up, car.y - fy * back);
        camPos.lerp(desired, 1 - Math.exp(-dt * 4.4));
        camera.position.copy(camPos);
        const lookAhead = 10 + speed * 0.32;
        lookTarget.lerp(new THREE.Vector3(car.x + fx * lookAhead, 1.1, car.y + fy * lookAhead), 1 - Math.exp(-dt * 5.5));
        camera.lookAt(lookTarget);
        const targetFov = 62 + Math.min(13, speed * 0.14);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 3);
          camera.updateProjectionMatrix();
        }
        if (st.cameraMode === "cockpit") {
          // Driver eye point: just above/behind the halo, looking ahead.
          camera.position.set(car.x + fx * 0.15, 1.18, car.y + fy * 0.15);
          camera.lookAt(car.x + fx * 42, 0.72, car.y + fy * 42);
          if (Math.abs(camera.fov - 68) > 0.05) { camera.fov = 68; camera.updateProjectionMatrix(); }
        }
        // Pit crew at the player's pit box while a stop runs.
        const pitT = st.pitTimerRef?.current ?? 0;
        crew.visible = pitT > 0;
        if (crew.visible) {
          crew.position.set(car.x, 0, car.y);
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
          remoteRig.group.position.set(rem.x, 0.05, rem.y);
          remoteRig.group.rotation.y = -rem.h;
        } else if (remoteRig) {
          remoteRig.group.visible = false;
        }
        sun.position.set(car.x + (tod === "sunset" ? -140 : 90), tod === "sunset" ? 42 : 130, car.y + 50);
        sun.target.position.set(car.x, 0, car.y);
        flood.position.set(car.x, 26, car.y);
        rainPoints.visible = st.rain;
        if (st.rain) {
          rainPoints.position.set(car.x, 0, car.y);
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
        rig.group.position.set(a[0] + (b[0] - a[0]) * f + nx * ai.lane, 0.05, a[1] + (b[1] - a[1]) * f + ny * ai.lane);
        rig.group.rotation.y = -heading;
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
          ghost.group.position.set(s.x, 0.05, s.y);
          ghost.group.rotation.y = -s.h;
        }
      } else {
        ghost.group.visible = false;
      }
      renderer.render(scene, camera);
      // Rear-view mirror: second render into a top-centre strip.
      const carNow = carRef.current;
      if (carNow && host.clientWidth > 420) {
        const fx2 = Math.cos(carNow.heading);
        const fy2 = Math.sin(carNow.heading);
        mirrorCam.position.set(carNow.x + fx2 * 0.4, 1.35, carNow.y + fy2 * 0.4);
        mirrorCam.lookAt(carNow.x - fx2 * 60, 0.9, carNow.y - fy2 * 60);
        const w = host.clientWidth;
        const h = host.clientHeight;
        const mw = Math.min(300, Math.floor(w * 0.34));
        const mh = Math.floor(mw / 3.2);
        const mx = Math.floor((w - mw) / 2);
        const my = h - mh - 10;
        renderer.setScissorTest(true);
        renderer.setScissor(mx, my, mw, mh);
        renderer.setViewport(mx, my, mw, mh);
        renderer.render(scene, mirrorCam);
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, w, h);
      }
    };
    raf = requestAnimationFrame(render);

    return () => {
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
