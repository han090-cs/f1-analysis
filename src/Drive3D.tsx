// 3D drive view (Three.js): chase-camera rendering of the same arcade
// physics state the 2D Drive mode simulates. The circuit ribbon is built
// from the real bacinger/f1-circuits outline (MIT); cars are own-drawn
// box-model F1 shapes in the player's livery colours. Arcade visuals,
// not a real car/track simulation.
import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface Drive3DGeom {
  pts: [number, number][];
  total: number;
  name: string;
}
export interface Drive3DCar {
  x: number;
  y: number;
  heading: number;
  vx: number;
  vy: number;
}
export interface Drive3DAi {
  arc: number;
  lane: number;
  code: string;
  color: string;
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
}

function buildCar(body: string, stripe: string, wing: string, ghost = false): THREE.Group {
  const g = new THREE.Group();
  const mat = (color: string, rough = 0.45) =>
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: rough,
      metalness: 0.15,
      transparent: ghost,
      opacity: ghost ? 0.35 : 1,
      depthWrite: !ghost,
    });
  const carbon = mat("#1a1a20", 0.7);
  const tyre = mat("#0c0c0e", 0.9);
  const bodyMat = mat(body, 0.35);
  const stripeMat = mat(stripe, 0.4);
  const wingMat = mat(wing, 0.5);
  const box = (
    w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material,
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = !ghost;
    g.add(mesh);
    return mesh;
  };
  // Local axes: +x forward, +y up, z sideways. Car ~5.6m long, 2m wide.
  box(4.6, 0.12, 1.5, -0.3, 0.14, 0, carbon); // floor
  box(2.6, 0.42, 0.55, -1.15, 0.5, 0, bodyMat); // engine cover
  box(1.7, 0.3, 0.16, -1.5, 0.82, 0, stripeMat); // shark fin
  box(1.5, 0.38, 0.5, 0.55, 0.42, -0.55, bodyMat); // sidepod L
  box(1.5, 0.38, 0.5, 0.55, 0.42, 0.55, bodyMat); // sidepod R
  box(1.1, 0.34, 0.62, 0.45, 0.52, 0, carbon); // cockpit
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 12), stripeMat);
  helmet.position.set(0.42, 0.78, 0);
  g.add(helmet);
  const nose = box(1.9, 0.2, 0.3, 1.75, 0.34, 0, bodyMat);
  nose.rotation.z = -0.06;
  box(0.45, 0.07, 2.0, 2.62, 0.13, 0, wingMat); // front wing
  box(0.16, 0.09, 2.0, 2.45, 0.2, 0, stripeMat);
  box(0.5, 0.08, 1.05, -2.62, 0.98, 0, wingMat); // rear wing
  box(0.14, 0.5, 0.08, -2.5, 0.66, 0, carbon); // wing pylon
  box(0.08, 0.34, 1.05, -2.82, 0.82, 0, stripeMat); // rear wing endplate strip
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.42, 20);
  const wheelPos: [number, number][] = [
    [1.72, -0.82], [1.72, 0.82], [-1.95, -0.85], [-1.95, 0.85],
  ];
  for (const [wx, wz] of wheelPos) {
    const wheel = new THREE.Mesh(wheelGeo, tyre);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.36, wz);
    wheel.castShadow = !ghost;
    g.add(wheel);
  }
  return g;
}

function ribbonGeometry(pts: [number, number][], halfWidth: number, y: number): THREE.BufferGeometry {
  const n = pts.length;
  const positions = new Float32Array(n * 2 * 3);
  const indices: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i] as [number, number];
    const b = pts[(i + 1) % n] as [number, number];
    const c = pts[(i - 1 + n) % n] as [number, number];
    let dx = b[0] - c[0];
    let dy = b[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;
    positions.set([a[0] + nx * halfWidth, y, a[1] + ny * halfWidth], i * 6);
    positions.set([a[0] - nx * halfWidth, y, a[1] - ny * halfWidth], i * 6 + 3);
    const i2 = (i + 1) % n;
    indices.push(i * 2, i2 * 2, i * 2 + 1, i * 2 + 1, i2 * 2, i2 * 2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function Drive3D({ geom, carRef, aiRef, ghostRef, lapClockRef, design, rain, showAi, showGhost }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ design, rain, showAi, showGhost });
  stateRef.current = { design, rain, showAi, showGhost };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#10141c");
    scene.fog = new THREE.Fog("#10141c", 260, 1400);

    const camera = new THREE.PerspectiveCamera(62, 1.6, 0.5, 4000);

    const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a2f26, 1.25);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -70;
    sun.shadow.camera.right = 70;
    sun.shadow.camera.top = 70;
    sun.shadow.camera.bottom = -70;
    sun.shadow.camera.far = 400;
    scene.add(sun);
    scene.add(sun.target);

    // Ground
    const xs = geom.pts.map((p) => p[0]);
    const ys = geom.pts.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(span * 2.4, span * 2.4),
      new THREE.MeshStandardMaterial({ color: "#232b22", roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, -0.05, cy);
    ground.receiveShadow = true;
    scene.add(ground);

    // Kerb underlay (red) + asphalt ribbon + white edge lines
    const kerb = new THREE.Mesh(
      ribbonGeometry(geom.pts, 8.6, 0.0),
      new THREE.MeshStandardMaterial({ color: "#8f1d16", roughness: 0.9 }),
    );
    kerb.receiveShadow = true;
    scene.add(kerb);
    const asphalt = new THREE.Mesh(
      ribbonGeometry(geom.pts, 7.5, 0.03),
      new THREE.MeshStandardMaterial({ color: "#2b2b31", roughness: 0.95 }),
    );
    asphalt.receiveShadow = true;
    scene.add(asphalt);

    // Start/finish gantry + line
    const start = geom.pts[0] as [number, number];
    const next = geom.pts[4] as [number, number];
    const startHeading = Math.atan2(next[1] - start[1], next[0] - start[0]);
    const gantry = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: "#3a3a44", roughness: 0.6 });
    for (const side of [-9.5, 9.5]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), postMat);
      post.position.set(0, 3.5, side);
      gantry.add(post);
    }
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 1.1, 19.5),
      new THREE.MeshStandardMaterial({ color: "#e10600", roughness: 0.5 }),
    );
    beam.position.set(0, 6.8, 0);
    gantry.add(beam);
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.06, 15),
      new THREE.MeshStandardMaterial({ color: "#f2f0ea", roughness: 0.8 }),
    );
    line.position.set(0, 0.06, 0);
    gantry.add(line);
    gantry.position.set(start[0], 0, start[1]);
    gantry.rotation.y = -startHeading;
    scene.add(gantry);

    // Trees + barriers for depth (deterministic placement off the outline)
    const treeGeo = new THREE.ConeGeometry(2.2, 7, 7);
    const treeMat = new THREE.MeshStandardMaterial({ color: "#2e4a2c", roughness: 1 });
    const trees = new THREE.InstancedMesh(treeGeo, treeMat, 220);
    const dummy = new THREE.Object3D();
    let seed = 42;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    for (let i = 0; i < 220; i++) {
      const p = geom.pts[Math.floor(rand() * geom.pts.length)] as [number, number];
      const ang = rand() * Math.PI * 2;
      const dist = 26 + rand() * 90;
      dummy.position.set(p[0] + Math.cos(ang) * dist, 3.2, p[1] + Math.sin(ang) * dist);
      const s = 0.8 + rand() * 1.1;
      dummy.scale.set(s, s, s);
      dummy.rotation.y = rand() * Math.PI;
      dummy.updateMatrix();
      trees.setMatrixAt(i, dummy.matrix);
    }
    scene.add(trees);

    // Rain streaks (points), toggled by prop
    const rainCount = 900;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (rand() - 0.5) * 90;
      rainPos[i * 3 + 1] = rand() * 34;
      rainPos[i * 3 + 2] = (rand() - 0.5) * 90;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
    const rainPoints = new THREE.Points(
      rainGeo,
      new THREE.PointsMaterial({ color: "#bcd2e8", size: 0.55, transparent: true, opacity: 0.65 }),
    );
    rainPoints.visible = false;
    scene.add(rainPoints);

    const playerCar = buildCar(stateRef.current.design.body, stateRef.current.design.stripe, stateRef.current.design.wing);
    scene.add(playerCar);
    const ghostCar = buildCar("#f2f0ea", "#9b978c", "#55555f", true);
    ghostCar.visible = false;
    scene.add(ghostCar);
    const aiCars = new Map<string, THREE.Group>();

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
    let raf = 0;
    let last = performance.now();
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const st = stateRef.current;
      const car = carRef.current;
      if (car) {
        playerCar.position.set(car.x, 0.05, car.y);
        playerCar.rotation.y = -car.heading;
        const speed = Math.hypot(car.vx, car.vy);
        const back = 12.5 + speed * 0.09;
        const up = 3.9 + speed * 0.022;
        const desired = new THREE.Vector3(
          car.x - Math.cos(car.heading) * back,
          up,
          car.y - Math.sin(car.heading) * back,
        );
        camPos.lerp(desired, 1 - Math.exp(-dt * 4.2));
        camera.position.copy(camPos);
        camera.lookAt(
          car.x + Math.cos(car.heading) * 11,
          1.1,
          car.y + Math.sin(car.heading) * 11,
        );
        sun.position.set(car.x + 90, 130, car.y + 50);
        sun.target.position.set(car.x, 0, car.y);
        rainPoints.visible = st.rain;
        if (st.rain) {
          rainPoints.position.set(car.x, 0, car.y);
          const arr = rainGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < rainCount; i++) {
            let y = arr.getY(i) - dt * 46;
            if (y < 0) y = 34;
            arr.setY(i, y);
          }
          arr.needsUpdate = true;
        }
      }
      // AI cars
      const aiList = st.showAi ? aiRef.current : [];
      const seen = new Set<string>();
      for (const ai of aiList) {
        seen.add(ai.code);
        let mesh = aiCars.get(ai.code);
        if (!mesh) {
          mesh = buildCar(ai.color, "#f2f0ea", "#16161d");
          aiCars.set(ai.code, mesh);
          scene.add(mesh);
        }
        const pos = ai.arc * geom.pts.length;
        const i = Math.floor(pos) % geom.pts.length;
        const j = (i + 1) % geom.pts.length;
        const f = pos - Math.floor(pos);
        const a = geom.pts[i] as [number, number];
        const b = geom.pts[j] as [number, number];
        const heading = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const nx = -Math.sin(heading);
        const ny = Math.cos(heading);
        mesh.visible = true;
        mesh.position.set(
          a[0] + (b[0] - a[0]) * f + nx * ai.lane,
          0.05,
          a[1] + (b[1] - a[1]) * f + ny * ai.lane,
        );
        mesh.rotation.y = -heading;
      }
      for (const [code, mesh] of aiCars) {
        if (!seen.has(code)) mesh.visible = false;
      }
      // Ghost (own best lap or rival room ghost)
      const ghost = ghostRef.current;
      const clock = lapClockRef.current;
      if (st.showGhost && ghost && clock !== null && ghost.samples.length > 1) {
        const t = clock % ghost.best;
        let lo = 0;
        let hi = ghost.samples.length - 1;
        while (lo < hi) {
          const mid = Math.floor((lo + hi) / 2);
          if ((ghost.samples[mid]?.t ?? 0) < t) lo = mid + 1;
          else hi = mid;
        }
        const s = ghost.samples[lo];
        if (s) {
          ghostCar.visible = true;
          ghostCar.position.set(s.x, 0.05, s.y);
          ghostCar.rotation.y = -s.h;
        }
      } else {
        ghostCar.visible = false;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const m = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m.dispose();
        }
      });
      host.removeChild(renderer.domElement);
    };
    // Scene is rebuilt when the circuit changes; design colours apply on
    // next circuit switch or remount (toggle 2D/3D remounts via key).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geom]);

  return <div ref={hostRef} className="h-full w-full" aria-label={`3D drive view — ${geom.name}`} role="img" />;
}
