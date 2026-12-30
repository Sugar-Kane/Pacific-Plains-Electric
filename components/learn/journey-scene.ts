/**
 * 3D scene for "How power reaches your home" on the Learn page. An original,
 * procedurally built low-poly model (no downloaded assets): a solar field and
 * gas plant, steel lattice transmission towers, a fenced substation, wooden
 * distribution poles with a can transformer, and a cut-away house with its
 * meter, panel, wiring, an outlet and a ceiling light.
 *
 * Each of the seven steps flies the camera to that stop. The energized path
 * glows amber up to the current step and pulses travel along it. Loaded on
 * demand (dynamic import) so three.js never weighs on other pages; it renders
 * only while visible, and with reduced motion the camera cuts instead of
 * flying and the pulses stand still.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type V = [number, number, number];
export type JourneyScene = {
  goTo(step: number): void;
  setPaused(paused: boolean): void;
  dispose(): void;
};

/** Camera position and look-at target for each step. */
const VIEWS: { pos: V; target: V }[] = [
  { pos: [-52, 19, 26], target: [-78, 4, -10] }, // generation
  { pos: [-24, 17, 30], target: [-42, 14, -6] }, // transmission
  { pos: [6, 15, 22], target: [-10, 3, -3] }, // substation
  { pos: [18.5, 8.6, 19], target: [25.5, 7.6, 6.5] }, // neighborhood transformer
  { pos: [25, 4.6, 14], target: [33.8, 3.2, 2.5] }, // service drop and meter
  { pos: [40.2, 2.7, 8.2], target: [34.6, 1.6, 0.4] }, // main panel
  { pos: [39.6, 2.8, 7.6], target: [38.6, 1.5, -3] }, // outlets and lights
];

const AMBER = new THREE.Color("#ffc65c");
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const UNIT_Z = v(0, 0, 1);

/** A thin box from a to b: the building block for steel and frames. */
function beam(a: THREE.Vector3, b: THREE.Vector3, t: number) {
  const g = new THREE.BoxGeometry(t, t, a.distanceTo(b));
  const q = new THREE.Quaternion().setFromUnitVectors(UNIT_Z, b.clone().sub(a).normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, v(1, 1, 1)));
  return g;
}
const placed = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0) => {
  if (ry) g.rotateY(ry);
  return g.translate(x, y, z);
};
/** Points along a sagging cable between two supports. */
function sag(a: THREE.Vector3, b: THREE.Vector3, dip: number, n = 18) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push(a.clone().lerp(b, t).add(v(0, -dip * 4 * t * (1 - t), 0)));
  }
  return pts;
}
/** Small deterministic random numbers, so the trees land in the same places every time. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A curve through a polyline, parameterized by arc length (uniform pulses and tube sections). */
class Polyline extends THREE.Curve<THREE.Vector3> {
  readonly lengths: number[] = [0];
  constructor(readonly pts: THREE.Vector3[]) {
    super();
    for (let i = 1; i < pts.length; i++) this.lengths.push(this.lengths[i - 1] + pts[i].distanceTo(pts[i - 1]));
  }
  get total() {
    return this.lengths[this.lengths.length - 1];
  }
  fractionAt(index: number) {
    return this.lengths[index] / this.total;
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const d = Math.min(Math.max(t, 0), 1) * this.total;
    let i = 1;
    while (i < this.lengths.length - 1 && this.lengths[i] < d) i++;
    const span = this.lengths[i] - this.lengths[i - 1] || 1;
    return target.copy(this.pts[i - 1]).lerp(this.pts[i], (d - this.lengths[i - 1]) / span);
  }
}

function towerGeometry() {
  const H = 26, b = 2.6, t = 0.7;
  const parts: THREE.BufferGeometry[] = [];
  const at = (sx: number, sz: number, y: number) => {
    const w = b + ((t - b) * y) / H;
    return v(sx * w, y, sz * w);
  };
  const corners = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  for (const [sx, sz] of corners) parts.push(beam(at(sx, sz, 0), at(sx, sz, H), 0.3));
  const levels = [0.6, 4.5, 8.5, 12.5, 16, 20.2, 24.2, H];
  levels.forEach((y, li) => {
    for (let k = 0; k < 4; k++) {
      const [ax, az] = corners[k], [bx, bz] = corners[(k + 1) % 4];
      parts.push(beam(at(ax, az, y), at(bx, bz, y), 0.16));
      if (li < levels.length - 1) {
        const y2 = levels[li + 1];
        parts.push(beam(at(ax, az, y), at(bx, bz, y2), 0.1), beam(at(bx, bz, y), at(ax, az, y2), 0.1));
      }
    }
  });
  // Cross arms along z, each with two insulator strings.
  for (const [y, span] of [[20.2, 6.5], [24.2, 4.5]]) {
    const w = b + ((t - b) * y) / H;
    for (const sx of [1, -1]) {
      parts.push(beam(v(sx * w, y, -span), v(sx * w, y, span), 0.2));
      for (const sz of [1, -1]) parts.push(beam(v(sx * w, y, sz * span), v(0, y + 2, sz * w), 0.1));
    }
  }
  parts.push(beam(v(0, H, 0), v(0, H + 2, 0), 0.25));
  return mergeGeometries(parts)!;
}

export function createJourneyScene(host: HTMLElement, initialStep: number): JourneyScene {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "lc-3d-canvas";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const sky = new THREE.Color("#bcd4e3");
  scene.background = sky;
  scene.fog = new THREE.Fog(sky, 70, 190);
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 500);

  scene.add(new THREE.HemisphereLight("#eef5fa", "#5f6b45", 1.15));
  const sun = new THREE.DirectionalLight("#fff0d4", 2.4);
  sun.position.set(-40, 60, 45);
  sun.target.position.set(-20, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -110, right: 80, top: 60, bottom: -60, near: 1, far: 220 });
  sun.shadow.bias = -0.0008;
  scene.add(sun, sun.target);

  const materials: THREE.Material[] = [];
  const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, flatShading: true, ...extra });
    materials.push(m);
    return m;
  };
  const add = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) =>
    placed(new THREE.BoxGeometry(w, h, d), x, y, z);

  /* Land, road, hills and trees. */
  const ground = add(new THREE.PlaneGeometry(520, 260).rotateX(-Math.PI / 2), mat("#8a9660"), false);
  ground.receiveShadow = true;
  add(box(150, 0.06, 4, 10, 0.03, 11), mat("#55585b"), false);
  add(box(150, 0.07, 0.15, 10, 0.04, 11), mat("#e9d27a"), false);
  const hills: THREE.BufferGeometry[] = [];
  const rand = rng(7);
  for (let i = 0; i < 9; i++) {
    hills.push(new THREE.SphereGeometry(1, 10, 6).scale(26 + rand() * 20, 7 + rand() * 9, 16).translate(-120 + i * 30, -1, -95 - rand() * 15));
  }
  add(mergeGeometries(hills)!, mat("#7d8a58"), false);
  const crowns: THREE.BufferGeometry[] = [];
  const trunks: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 70; i++) {
    const x = -115 + rand() * 190;
    const z = rand() < 0.55 ? -26 - rand() * 50 : 16 + rand() * 40;
    if (Math.abs(x - 39) < 9 && z > -10 && z < 10) continue;
    const s = 0.8 + rand() * 0.8;
    crowns.push(new THREE.IcosahedronGeometry(1.6 * s, 0).translate(x, 3.4 * s, z));
    trunks.push(new THREE.CylinderGeometry(0.18 * s, 0.25 * s, 2.4 * s, 5).translate(x, 1.2 * s, z));
  }
  add(mergeGeometries(crowns)!, mat("#56703f"));
  add(mergeGeometries(trunks)!, mat("#6b5039"));

  /* Generation: solar field, gas plant, step-up transformer. */
  const panels: THREE.BufferGeometry[] = [];
  const posts: THREE.BufferGeometry[] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      const x = -104 + c * 4.2, z = -4 + r * 3;
      panels.push(new THREE.BoxGeometry(3.8, 0.1, 2).rotateX(-0.5).translate(x, 1.4, z));
      posts.push(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 4).translate(x, 0.65, z));
    }
  }
  add(mergeGeometries(panels)!, mat("#1f3157", { roughness: 0.35, metalness: 0.4 }));
  add(mergeGeometries(posts)!, mat("#9aa0a6"));
  add(box(12, 7, 9, -86, 3.5, -24), mat("#cfc9bb"));
  add(box(5, 4, 9, -78, 2, -24), mat("#b9b3a5"));
  for (const x of [-84, -80]) {
    add(placed(new THREE.CylinderGeometry(0.9, 1.2, 17, 10), x, 8.5, -30), mat("#ddd8cf"));
    add(placed(new THREE.CylinderGeometry(0.95, 0.95, 1.2, 10), x, 15, -30), mat("#b4483e"));
  }
  add(box(2.2, 2.6, 1.8, -72, 1.3, -12), mat("#7f8a86", { metalness: 0.3 }));
  add(box(1.2, 1.1, 1, -79, 0.55, 0), mat("#9da5a0")); // solar inverter

  /* Transmission towers. */
  const towerGeo = towerGeometry();
  const steel = mat("#a3aaae", { metalness: 0.5, roughness: 0.55 });
  const towerX = [-58, -42, -26];
  for (const x of towerX) add(towerGeo.clone().translate(x, 0, -4), steel);
  const insulators: THREE.BufferGeometry[] = [];
  const attach: V[] = [[0, 19, -6], [0, 19, 6], [0, 23, -4], [0, 23, 4]];
  for (const x of towerX) for (const [, y, z] of attach) insulators.push(new THREE.CylinderGeometry(0.14, 0.14, 1.2, 6).translate(x, y + 0.6, z - 4));

  /* Substation: pad, fence, gantries, transformers, bus. */
  add(box(22, 0.2, 15, -10, 0.1, -4), mat("#b9b5ab"), false);
  const fenceMat = new THREE.MeshBasicMaterial({ color: "#8d9398", wireframe: true, transparent: true, opacity: 0.7 });
  materials.push(fenceMat);
  for (const [w, x, z, ry] of [[22, -10, 3.5, 0], [22, -10, -11.5, 0], [15, -21, -4, Math.PI / 2], [15, 1, -4, Math.PI / 2]] as const) {
    const fence = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.4, Math.round(w * 1.5), 3).rotateY(ry).translate(x, 1.3, z), fenceMat);
    scene.add(fence);
  }
  const frames: THREE.BufferGeometry[] = [
    beam(v(-18, 0, -12), v(-18, 13, -12), 0.35), beam(v(-18, 0, 4), v(-18, 13, 4), 0.35), beam(v(-18, 12.6, -12), v(-18, 12.6, 4), 0.35),
    beam(v(-2, 0, 4.6), v(-2, 9.4, 4.6), 0.3), beam(v(-2, 0, 9.4), v(-2, 9.4, 9.4), 0.3), beam(v(-2, 9, 4.6), v(-2, 9, 9.4), 0.3),
  ];
  for (const x of [-15, -11, -7, -3]) frames.push(beam(v(x, 0, -2), v(x, 5.2, -2), 0.25));
  add(mergeGeometries(frames)!, steel);
  for (const x of [-14, -10, -6]) {
    add(box(2.6, 2.8, 2, x, 1.6, -6), mat("#7c8783", { metalness: 0.3 }));
    const fins: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 5; i++) fins.push(new THREE.BoxGeometry(0.08, 2.2, 0.7).translate(x - 1 + i * 0.5, 1.5, -4.7));
    add(mergeGeometries(fins)!, mat("#6d7773"));
    for (const dx of [-0.7, 0, 0.7]) insulators.push(new THREE.CylinderGeometry(0.13, 0.17, 1.1, 6).translate(x + dx, 3.55, -6));
  }
  add(mergeGeometries(insulators)!, mat("#c9cfd2", { roughness: 0.4 }));

  /* Distribution poles, crossarms and a can transformer. */
  const wood = mat("#6e5139");
  const poleX = [2, 14, 26];
  const poleParts: THREE.BufferGeometry[] = [];
  for (const x of poleX) {
    poleParts.push(new THREE.CylinderGeometry(0.17, 0.24, 10.6, 7).translate(x, 5.3, 7));
    poleParts.push(new THREE.BoxGeometry(0.16, 0.16, 3).translate(x, 9.45, 7));
  }
  add(mergeGeometries(poleParts)!, wood);
  add(placed(new THREE.CylinderGeometry(0.5, 0.5, 1.15, 12), 26.62, 7.7, 7), mat("#8d969a", { metalness: 0.4, roughness: 0.5 }));

  /* The house: stucco walls, terracotta roof, cut away at the front. */
  const stucco = mat("#eadfcb");
  add(box(10, 0.2, 8, 39, 0.1, 0), mat("#b38c64"));
  add(box(0.3, 4, 8, 34, 2, 0), stucco);
  add(box(0.3, 4, 8, 44, 2, 0), stucco);
  add(box(10.3, 4, 0.3, 39, 2, -4), stucco);
  const gable = new THREE.Shape([new THREE.Vector2(-4.15, 0), new THREE.Vector2(4.15, 0), new THREE.Vector2(0, 2.2)]);
  for (const x of [33.85, 43.85]) {
    const g = new THREE.ExtrudeGeometry(gable, { depth: 0.3, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, 4, 0);
    add(g, stucco);
  }
  const roofMat = mat("#9b5136");
  for (const side of [1, -1]) {
    add(new THREE.BoxGeometry(10.8, 0.25, 5.1).rotateX(side * 0.49).translate(39, 5.05, side * 2.25), roofMat);
  }
  add(box(2.8, 0.8, 1, 42, 0.6, -3.2), mat("#56705f"));
  add(box(2.6, 0.05, 1.8, 41.6, 0.23, -1.4), mat("#c9a978"), false);
  // Meter (outside) and panel (inside the same wall).
  add(box(0.28, 0.65, 0.42, 33.72, 1.7, 2.5), mat("#c8ccce", { metalness: 0.4 }));
  add(placed(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 14).rotateZ(Math.PI / 2), 33.53, 1.78, 2.5), mat("#e9f1f4", { roughness: 0.2 }));
  add(placed(new THREE.CylinderGeometry(0.04, 0.04, 3.7, 6), 33.76, 3.8, 2.5), steel);
  add(box(0.12, 1.15, 0.78, 34.21, 1.7, 0.85), mat("#9ea7ac", { metalness: 0.4 }));
  const breakers: THREE.BufferGeometry[] = [];
  for (let r = 0; r < 5; r++) for (const dz of [-0.17, 0.17]) breakers.push(new THREE.BoxGeometry(0.06, 0.13, 0.26).translate(34.3, 2.1 - r * 0.19, 0.85 + dz));
  add(mergeGeometries(breakers)!, mat("#2c3134"));
  add(box(0.5, 0.75, 0.05, 38.8, 0.55, -3.83), mat("#f4f1ea"));
  const slots: THREE.BufferGeometry[] = [];
  for (const y of [0.7, 0.42]) for (const dx of [-0.07, 0.07]) slots.push(new THREE.BoxGeometry(0.035, 0.1, 0.02).translate(38.8 + dx, y, -3.8));
  add(mergeGeometries(slots)!, mat("#3a3a36"), false);
  add(placed(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 5), 39, 3.6, 0), mat("#333"));
  const bulbMat = new THREE.MeshStandardMaterial({ color: "#d9d4c4", emissive: "#ffcf7a", emissiveIntensity: 0, roughness: 0.4 });
  materials.push(bulbMat);
  add(placed(new THREE.SphereGeometry(0.22, 14, 10), 39, 3.1, 0), bulbMat, false);
  const lampLight = new THREE.PointLight("#ffd08a", 0, 12, 1.6);
  lampLight.position.set(39, 2.9, 0);
  scene.add(lampLight);

  /* Conductors (grey) and the energized path (amber). */
  const cables: THREE.BufferGeometry[] = [];
  const cable = (pts: THREE.Vector3[], r = 0.05) => cables.push(new THREE.TubeGeometry(new Polyline(pts), Math.max(8, pts.length * 2), r, 5, false));
  const supports = [...towerX.map((x) => (dz: number, y: number) => v(x, y, -4 + dz)), (dz: number, y: number) => v(-18, 12.2, -4 + (y === 19 ? dz * 1.33 : dz * 0.9))];
  for (const [, y, dz] of attach) {
    for (let s = 0; s < supports.length - 1; s++) cable(sag(supports[s](dz, y), supports[s + 1](dz, y), s === supports.length - 2 ? 0.8 : 1.8));
    cable(sag(v(-71.2, 2.8, -12 + dz * 0.12), supports[0](dz, y), 0.6));
  }
  for (const dz of [-1.2, 1.2]) {
    cable(sag(v(-2, 8.9, 7 + dz), v(2, 9.6, 7 + dz), 0.3));
    for (let p = 0; p < poleX.length - 1; p++) cable(sag(v(poleX[p], 9.6, 7 + dz), v(poleX[p + 1], 9.6, 7 + dz), 0.6));
  }
  cable([v(-14, 4.1, -6), v(-14, 5.2, -2), v(-3, 5.2, -2), v(-2, 8.9, 5.8)], 0.07);
  cable(sag(v(26.62, 7.5, 7), v(33.9, 5.6, 2.5), 0.5), 0.04);
  add(mergeGeometries(cables)!, mat("#3b3f42", { roughness: 0.6 }));

  // One continuous path from the plant to the outlet, with a checkpoint per step.
  const path: THREE.Vector3[] = [];
  const checkpoints: number[] = [];
  const extend = (pts: THREE.Vector3[]) => {
    for (const p of pts) if (!path.length || !path[path.length - 1].equals(p)) path.push(p);
  };
  const mark = () => checkpoints.push(path.length - 1);
  const L1 = (x: number) => v(x, 19, -10);
  extend([v(-72, 2.7, -12)]);
  extend(sag(v(-72, 2.7, -12), L1(towerX[0]), 0.6)); mark();
  extend(sag(L1(towerX[0]), L1(towerX[1]), 1.8));
  extend(sag(L1(towerX[1]), L1(towerX[2]), 1.8));
  extend(sag(L1(towerX[2]), v(-18, 12.2, -12), 0.8)); mark();
  extend([v(-16, 6, -8), v(-14, 4.1, -6), v(-14, 5.2, -2), v(-3, 5.2, -2), v(-2, 8.9, 5.8)]); mark();
  extend(sag(v(-2, 8.9, 5.8), v(2, 9.6, 5.8), 0.3));
  extend(sag(v(2, 9.6, 5.8), v(14, 9.6, 5.8), 0.6));
  extend(sag(v(14, 9.6, 5.8), v(26, 9.6, 5.8), 0.6));
  extend([v(26.62, 8.3, 7)]); mark();
  extend(sag(v(26.62, 7.5, 7), v(33.9, 5.6, 2.5), 0.5));
  extend([v(33.76, 2.05, 2.5)]); mark();
  extend([v(34.2, 1.9, 2.5), v(34.2, 1.9, 1.3)]); mark();
  extend([v(34.3, 1.15, 0.85), v(34.3, 0.4, 0.85), v(34.3, 0.4, -3.75), v(38.55, 0.4, -3.75), v(38.7, 0.55, -3.78)]); mark();
  const route = new Polyline(path);
  const stops = checkpoints.map((i) => route.fractionAt(i));

  const glowMat = new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0.92 });
  materials.push(glowMat);
  const SEGMENTS = 900, RADIAL = 6;
  const glow = new THREE.Mesh(new THREE.TubeGeometry(route, SEGMENTS, 0.085, RADIAL, false), glowMat);
  scene.add(glow);
  const lampWire = new THREE.Mesh(new THREE.TubeGeometry(new Polyline([v(34.3, 2.25, 0.85), v(34.3, 3.95, 0.85), v(39, 3.95, 0)]), 40, 0.05, 5, false), glowMat);
  lampWire.visible = false;
  scene.add(lampWire);

  const pulseMat = new THREE.MeshBasicMaterial({ color: "#fff4d6" });
  materials.push(pulseMat);
  const PULSES = 46;
  const pulseGeo = new THREE.SphereGeometry(0.2, 10, 8);
  const pulses = Array.from({ length: PULSES }, () => {
    const m = new THREE.Mesh(pulseGeo, pulseMat);
    scene.add(m);
    return m;
  });

  /* Camera flight, energized length, and the render loop. */
  let step = Math.max(0, Math.min(VIEWS.length - 1, initialStep));
  const camPos = v(...VIEWS[step].pos);
  const camTarget = v(...VIEWS[step].target);
  const fromPos = camPos.clone(), fromTarget = camTarget.clone();
  let flight = 1; // 0..1 progress of the current camera move
  let energized = stops[step], energizedFrom = energized;
  let yaw = 0, pitch = 0;
  let paused = false;
  let elapsed = 0;
  let last = performance.now();
  let raf = 0;
  let visible = false;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const offset = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function place() {
    const k = ease(flight);
    const view = VIEWS[step];
    camPos.lerpVectors(fromPos, tmp.set(...view.pos), k);
    camTarget.lerpVectors(fromTarget, tmp.set(...view.target), k);
    offset.copy(camPos).sub(camTarget);
    offset.applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
    const radius = offset.length();
    const elevation = Math.min(1.35, Math.max(0.05, Math.asin(offset.y / radius) + pitch));
    const flat = Math.hypot(offset.x, offset.z) || 1;
    offset.set((offset.x / flat) * Math.cos(elevation) * radius, Math.sin(elevation) * radius, (offset.z / flat) * Math.cos(elevation) * radius);
    camera.position.copy(camTarget).add(offset);
    camera.lookAt(camTarget);
    const glowNow = energizedFrom + (stops[step] - energizedFrom) * k;
    energized = glowNow;
    glow.geometry.setDrawRange(0, Math.floor(SEGMENTS * glowNow) * RADIAL * 6);
    const lit = step === VIEWS.length - 1 ? k : 0;
    bulbMat.emissiveIntensity = 2.2 * lit;
    lampLight.intensity = 9 * lit;
    lampWire.visible = lit > 0.5;
  }
  function movePulses() {
    const speed = 7; // world units per second
    for (let i = 0; i < PULSES; i++) {
      const u = (((elapsed * speed) / route.total + i / PULSES) % 1 + 1) % 1;
      const show = u <= energized;
      pulses[i].visible = show;
      if (show) {
        route.getPointAt(u, pulses[i].position);
        // Keep pulses about the same size on screen, close up or far away.
        pulses[i].scale.setScalar(Math.min(1, Math.max(0.3, pulses[i].position.distanceTo(camera.position) / 26)));
      }
    }
  }
  function render() {
    place();
    movePulses();
    renderer.render(scene, camera);
  }
  const animating = () => flight < 1 || (!paused && !reduce);
  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (flight < 1) flight = Math.min(1, flight + dt / 1.8);
    if (!paused && !reduce) elapsed += dt;
    render();
    if (visible && !document.hidden && animating()) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 1.45 ? 50 : 40;
    camera.updateProjectionMatrix();
    render();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick();
  });
  io.observe(host);
  const onVisibility = () => kick();
  document.addEventListener("visibilitychange", onVisibility);

  // Drag to look around, with a mouse only: on touch screens a drag keeps scrolling the page.
  let dragging = false, dragX = 0, dragY = 0;
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    dragging = true;
    dragX = e.clientX;
    dragY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add("is-dragging");
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    yaw = Math.max(-0.9, Math.min(0.9, yaw - (e.clientX - dragX) * 0.005));
    pitch = Math.max(-0.3, Math.min(0.4, pitch + (e.clientY - dragY) * 0.004));
    dragX = e.clientX;
    dragY = e.clientY;
    render();
  };
  const onUp = () => {
    dragging = false;
    canvas.classList.remove("is-dragging");
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  resize();

  return {
    goTo(next) {
      next = Math.max(0, Math.min(VIEWS.length - 1, next));
      if (next === step && flight === 1) return;
      place();
      fromPos.copy(camPos);
      fromTarget.copy(camTarget);
      energizedFrom = energized;
      step = next;
      yaw = 0;
      pitch = 0;
      flight = reduce ? 1 : 0;
      render();
      kick();
    },
    setPaused(p) {
      paused = p;
      kick();
    },
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      towerGeo.dispose();
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
