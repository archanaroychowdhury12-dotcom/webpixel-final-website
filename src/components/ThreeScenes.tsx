import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type ThreeType =
  | "liquid" | "torus" | "cluster-mono" | "cluster-lime" | "brand" | "heart"
  | "crystal" | "tubes" | "footer" | "post-mobile" | "post-frontend" | "post-qa" | "post-backend";

type PoolKind = "square" | "wide";

const POOL_KIND: Record<ThreeType, PoolKind> = {
  liquid: "wide",
  brand: "wide",
  heart: "wide",
  footer: "wide",
  torus: "square",
  "cluster-mono": "square",
  "cluster-lime": "square",
  crystal: "square",
  tubes: "square",
  "post-mobile": "square",
  "post-frontend": "square",
  "post-qa": "square",
  "post-backend": "square",
};

const POOL_SIZE: Record<PoolKind, [number, number]> = {
  square: [768, 768],
  wide: [1152, 648],
};

function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/* Shared procedural stone / felt speckle texture so matte & lime spheres match tactile studio look */
let cachedSpeckleTex: THREE.CanvasTexture | null = null;
function getSpeckleTex() {
  if (cachedSpeckleTex) return cachedSpeckleTex;
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 256;
  const c = cv.getContext("2d")!;
  c.fillStyle = "#ffffff";
  c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const x = seeded(i * 3.1) * 256;
    const y = seeded(i * 7.3 + 9) * 256;
    const r = 0.6 + seeded(i * 11.7) * 1.9;
    c.fillStyle = seeded(i + 500) > 0.35 ? "rgba(35,40,30,0.16)" : "rgba(255,255,255,0.28)";
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cachedSpeckleTex = t;
  return t;
}

const matte = (color: string, roughness = 0.68, speckled = false) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.04,
    envMapIntensity: 0.95,
    map: speckled ? getSpeckleTex() : null,
  });

const glossy = (color: string, roughness = 0.14) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.18, envMapIntensity: 1.55 });

const chrome = () =>
  new THREE.MeshStandardMaterial({ color: "#eef2f6", roughness: 0.08, metalness: 0.96, envMapIntensity: 2.0 });

const glass = (color = "#ffffff", opacity = 0.28) =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
    envMapIntensity: 2.3,
  });

function lights(scene: THREE.Scene, dark = false) {
  scene.add(new THREE.HemisphereLight("#ffffff", dark ? "#1c1f24" : "#8b9078", dark ? 0.65 : 0.6));
  const key = new THREE.DirectionalLight("#ffffff", dark ? 2.8 : 2.35);
  key.position.set(-5, 7, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#e0fd60", dark ? 1.35 : 0.95);
  rim.position.set(7, 3, -5);
  scene.add(rim);
  const fill = new THREE.PointLight("#ffffff", dark ? 10 : 7, 32);
  fill.position.set(5, -3, 7);
  scene.add(fill);
}

function sphere(r: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), mat);
  m.position.set(x, y, z);
  return m;
}

/* ---------- Canvas textures for device screens ---------- */
function texture(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const c = cv.getContext("2d")!;
  draw(c, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}
function lines(c: CanvasRenderingContext2D, x: number, y: number, widths: number[], color = "#333", gap = 34) {
  widths.forEach((w, i) => rr(c, x, y + i * gap, w, 17, 9, color));
}

function buildLiquid(scene: THREE.Scene) {
  scene.background = new THREE.Color("#dff95d");
  lights(scene);
  const rimGlow = new THREE.PointLight("#c7f020", 12, 18);
  rimGlow.position.set(0, -1.8, -3.2);
  scene.add(rimGlow);

  const group = new THREE.Group();
  group.position.set(0, 0, 0);
  group.scale.setScalar(1.18);
  scene.add(group);

  const geo = new THREE.SphereGeometry(1.48, 64, 48);
  const original = (geo.attributes.position.array as Float32Array).slice();
  const ferroMat = new THREE.MeshPhysicalMaterial({
    color: "#121803",
    emissive: "#0d1402",
    roughness: 0.06,
    metalness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.1,
  });
  const main = new THREE.Mesh(geo, ferroMat);
  group.add(main);

  /* Smooth orbiting olive-black ferrofluid droplets + bright translucent water micro-bubbles */
  const dropMat = glossy("#2c3e05", 0.08);
  const satelliteBase: [number, number, number, number][] = [
    [0.34, 1.48, 0.12, 0.28],
    [0.32, -1.52, -0.05, 0.22],
    [0.26, 0.12, -1.48, 0.28],
    [0.2, -0.68, 1.32, 0.32],
    [0.18, 0.92, -1.08, 0.35],
    [0.1, -1.25, 1.48, 0.55],
  ];
  const satellites = satelliteBase.map(([r, x, y, z], i) => {
    const s = sphere(r, i === 5 ? glossy("#0a0c02", 0.05) : dropMat, x, y, z);
    group.add(s);
    return { mesh: s, baseX: x, baseY: y, baseZ: z };
  });

  const bubbleMat = glass("#ffffff", 0.52);
  const bubbles = Array.from({ length: 18 }, (_, i) => {
    const a = seeded(i + 12) * Math.PI * 2;
    const rad = 1.05 + seeded(i + 25) * 1.15;
    const bx = Math.cos(a) * rad * 1.25;
    const by = Math.sin(a) * rad * 0.95;
    const bz = 0.65 + seeded(i + 40) * 1.15;
    const b = sphere(0.032 + seeded(i + 8) * 0.068, bubbleMat, bx, by, bz);
    group.add(b);
    return { mesh: b, baseX: bx, baseY: by, phase: seeded(i + 60) * 6.28 };
  });

  return (t: number, mx: number, my: number) => {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = original[i * 3], y = original[i * 3 + 1], z = original[i * 3 + 2];
      const lobeA = Math.pow(0.5 + 0.5 * Math.sin(x * 2.2 + t * 1.25) * Math.cos(y * 1.9 - t * 0.95), 2.0);
      const lobeB = Math.pow(0.5 + 0.5 * Math.sin(z * 2.4 - t * 1.1 + y * 1.7), 2.2);
      const wave = 0.045 * Math.sin(x * 3.1 - y * 2.2 + t * 1.6);
      const d = 0.94 + lobeA * 0.24 + lobeB * 0.16 + wave;
      pos.setXYZ(i, x * d, y * d * 1.04, z * d);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    group.position.y = Math.sin(t * 0.85) * 0.12;
    group.rotation.z = Math.sin(t * 0.45) * 0.12 + mx * 0.08;
    group.rotation.y = Math.sin(t * 0.36) * 0.32 + mx * 0.38;
    group.rotation.x = Math.cos(t * 0.3) * 0.12 + my * 0.28;
    satellites.forEach((s, i) => {
      const pull = 1 + Math.sin(t * 1.2 + i * 1.45) * 0.08;
      s.mesh.position.set(
        s.baseX * pull + Math.cos(t * 0.9 + i) * 0.07,
        s.baseY * pull + Math.sin(t * 1.15 + i * 1.8) * 0.1,
        s.baseZ,
      );
    });
    bubbles.forEach((b, i) => {
      b.mesh.position.y = b.baseY + Math.sin(t * 1.05 + b.phase) * 0.12;
      b.mesh.position.x = b.baseX + Math.cos(t * 0.85 + i) * 0.09;
    });
  };
}

function buildTorus(scene: THREE.Scene) {
  scene.background = new THREE.Color("#161616");
  lights(scene, true);
  const topHighlight = new THREE.DirectionalLight("#ffffff", 3.6);
  topHighlight.position.set(6, 6, 8);
  scene.add(topHighlight);

  const group = new THREE.Group();
  scene.add(group);
  const lime = matte("#c3e826", 0.48, true);
  const white = matte("#f0f0ee", 0.5, true);
  const darkMarble = matte("#272729", 0.42);
  const clearBead = glass("#ffffff", 0.55);
  const ballGeo = new THREE.SphereGeometry(1, 28, 22);

  interface RingMarble {
    mesh: THREE.Mesh;
    a: number;
    tubeA: number;
    tubeR: number;
    speed: number;
    wobble: number;
  }
  const marbles: RingMarble[] = [];
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * Math.PI * 2 + seeded(i + 3) * 0.08;
    const tubeA = seeded(i + 31) * Math.PI * 2;
    const tubeR = Math.sqrt(seeded(i + 57)) * 0.43;
    const pick = seeded(i + 80);
    const mat = i % 11 === 0 ? clearBead : pick > 0.45 ? lime : pick > 0.07 ? white : darkMarble;
    const m = new THREE.Mesh(ballGeo, mat);
    const s = i % 11 === 0 ? 0.07 + seeded(i) * 0.07 : 0.14 + Math.pow(seeded(i + 101), 1.35) * 0.22;
    m.scale.setScalar(s);
    group.add(m);
    marbles.push({
      mesh: m,
      a,
      tubeA,
      tubeR,
      speed: 0.16 + seeded(i + 210) * 0.12,
      wobble: seeded(i + 310) * Math.PI * 2,
    });
  }

  /* Crisp crystal glass torus outer & inner rim so highlight arcs shine like Image 1 */
  const outerGlass = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.72, 44, 128), glass("#ffffff", 0.19));
  group.add(outerGlass);
  const innerRim = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.67, 28, 108), glass("#d8f0ff", 0.11));
  group.add(innerRim);

  return (t: number, mx: number, my: number) => {
    marbles.forEach((b) => {
      const ang = b.a + t * b.speed;
      const ta = b.tubeA + t * 0.42 + b.wobble * 0.1;
      const R = 2.05 + Math.cos(ta) * b.tubeR;
      b.mesh.position.set(Math.cos(ang) * R, Math.sin(ang) * R, Math.sin(ta) * b.tubeR);
    });
    group.rotation.z = t * 0.14;
    group.rotation.x = Math.sin(t * 0.45) * 0.22 + my * 0.34;
    group.rotation.y = Math.cos(t * 0.36) * 0.24 + mx * 0.38;
    const breathe = 1 + Math.sin(t * 0.85) * 0.022;
    group.scale.setScalar(breathe);
  };
}

function buildCluster(scene: THREE.Scene, limeTone: boolean) {
  scene.background = new THREE.Color(limeTone ? "#e0fd60" : "#f1f1f1");
  lights(scene);
  const group = new THREE.Group();
  group.scale.setScalar(1.22);
  scene.add(group);
  const mats = limeTone
    ? [matte("#f5f5f3", 0.62, true), matte("#cff03c", 0.68, true)]
    : [matte("#f2f2f0", 0.65, true), matte("#222225", 0.52, true)];
  const dropMat = glass("#ffffff", 0.56);
  const geo = new THREE.SphereGeometry(1, 28, 22);
  const placed: THREE.Vector3[] = [];
  interface ClusterBall { mesh: THREE.Mesh; base: THREE.Vector3; amp: number; ph: number; }
  const balls: ClusterBall[] = [];

  for (let i = 0; i < 84; i++) {
    const p = new THREE.Vector3();
    for (let tries = 0; tries < 14; tries++) {
      const a = seeded(i * 3 + tries) * Math.PI * 2;
      const b = Math.acos(2 * seeded(i * 5 + tries + 40) - 1);
      const r = Math.cbrt(seeded(i * 7 + tries + 80)) * 2.05;
      p.set(Math.sin(b) * Math.cos(a) * r * 1.06, Math.cos(b) * r * 0.96, Math.sin(b) * Math.sin(a) * r * 0.78);
      if (placed.every((q) => q.distanceTo(p) > 0.4)) break;
    }
    placed.push(p.clone());
    const isDrop = !limeTone && i % 16 === 5;
    const m = new THREE.Mesh(geo, isDrop ? dropMat : mats[seeded(i + 130) > (limeTone ? 0.36 : 0.45) ? 1 : 0]);
    m.position.copy(p);
    const scale = isDrop ? 0.14 + seeded(i) * 0.12 : 0.22 + Math.pow(seeded(i + 170), 1.35) * 0.52;
    m.scale.setScalar(scale);
    group.add(m);
    balls.push({ mesh: m, base: p.clone(), amp: 0.04 + seeded(i + 250) * 0.05, ph: seeded(i + 300) * 6.28 });
  }
  return (t: number, mx: number, my: number) => {
    balls.forEach((b) => {
      const s = 1 + Math.sin(t * 1.15 + b.ph) * b.amp;
      b.mesh.position.set(b.base.x * s, b.base.y * s, b.base.z * s);
    });
    group.rotation.y = t * 0.18 + Math.sin(t * 0.35) * 0.25 + mx * 0.42;
    group.rotation.x = Math.cos(t * 0.3) * 0.16 + my * 0.28;
    group.rotation.z = Math.sin(t * 0.24) * 0.1;
    group.position.y = Math.sin(t * 0.85) * 0.14;
  };
}

function buildBrand(scene: THREE.Scene) {
  scene.background = new THREE.Color("#f6ecd7");
  lights(scene);
  const warmFill = new THREE.HemisphereLight("#fffaf0", "#d9c298", 1.15);
  scene.add(warmFill);

  const plate = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(4.4, 2.7, 0.42, 6, 0.42), chrome());
  plate.add(body);
  [-1.05, 1.05].forEach((x) => {
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 0.5, 36),
      matte("#ebd9ba", 0.75),
    );
    hole.rotation.x = Math.PI / 2;
    hole.position.set(x, 0, 0.04);
    plate.add(hole);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 14, 40), chrome());
    rim.position.set(x, 0, 0.24);
    plate.add(rim);
  });
  plate.position.set(2.3, 2.05, 0.2);
  plate.scale.setScalar(0.68);
  plate.rotation.set(-0.18, -0.28, 0.28);
  scene.add(plate);

  const limeMat = matte("#c9ef28", 0.62, true);
  const limeGloss = glossy("#d6fb35", 0.18);
  const whiteCeramic = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
  });

  const makeCreature = (mat: THREE.Material, x: number, y: number, z: number, scale: number, seed: number) => {
    const g = new THREE.Group();
    const main = sphere(1.75, mat, 0, 0, 0);
    main.scale.set(1.22, 1.04, 0.85);
    g.add(main);
    const nubs: { mesh: THREE.Mesh; bx: number; by: number; bz: number }[] = [];
    [
      [-1.05, 1.15, 0.18, 0.68],
      [0.85, 1.28, 0.12, 0.56],
      [-0.08, 1.48, -0.1, 0.44],
      [1.32, 0.62, 0.26, 0.52],
    ].forEach(([a, b, c, r], i) => {
      const s = sphere(r * (0.92 + seeded(seed + i) * 0.24), mat, a, b, c);
      g.add(s);
      nubs.push({ mesh: s, bx: a, by: b, bz: c });
    });
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    scene.add(g);
    return { g, baseX: x, baseY: y, baseScale: scale, nubs };
  };

  /* Position blobs in lower third of frame so they are boldly visible behind Brand & Growth (Image 2) */
  const blobs = [
    makeCreature(limeMat, -2.15, -2.05, -0.6, 1.05, 3),
    makeCreature(limeGloss, 2.25, -2.15, -0.4, 1.08, 20),
    makeCreature(whiteCeramic, 0.05, -2.2, 0.85, 1.18, 40),
  ];

  return (t: number, mx: number, my: number) => {
    plate.position.y = 2.05 + Math.sin(t * 0.85) * 0.35 - my * 0.18;
    plate.position.x = 2.3 + Math.sin(t * 0.42) * 0.95 + mx * 0.38;
    plate.rotation.z = 0.28 + Math.sin(t * 0.6) * 0.12;
    plate.rotation.y = -0.28 + mx * 0.34 + Math.sin(t * 0.48) * 0.16;
    plate.rotation.x = -0.18 + my * 0.22;
    blobs.forEach((b, i) => {
      b.g.position.y = b.baseY + Math.sin(t * 0.9 + i * 1.9) * 0.18 - my * 0.12;
      b.g.position.x = b.baseX + Math.sin(t * 0.45 + i) * 0.14 + mx * (i === 2 ? 0.26 : 0.16);
      b.g.scale.y = b.baseScale * (1 + Math.sin(t * 1.15 + i * 2.1) * 0.055);
      b.g.rotation.y = Math.sin(t * 0.42 + i) * 0.14 + mx * 0.12;
      b.nubs.forEach((n, j) => {
        n.mesh.position.y = n.by + Math.sin(t * 1.3 + i + j * 1.4) * 0.08;
      });
    });
  };
}

function heartShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -1.45);
  s.bezierCurveTo(-1.65, -0.45, -1.55, 0.65, -0.95, 1.05);
  s.bezierCurveTo(-0.5, 1.35, -0.08, 1.08, 0, 0.72);
  s.bezierCurveTo(0.1, 1.1, 0.55, 1.38, 1, 1.05);
  s.bezierCurveTo(1.6, 0.62, 1.55, -0.5, 0, -1.45);
  return s;
}
function buildHeart(scene: THREE.Scene) {
  scene.background = new THREE.Color("#b9dc25");
  lights(scene);
  const group = new THREE.Group();
  scene.add(group);
  const green = matte("#8fb31a", 0.65);
  const big = sphere(1.25, green, -3.4, 1.5, -1.4);
  group.add(big);
  for (let i = 0; i < 7; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.045, 8, 40), matte("#6f9410", 0.65));
    rib.position.copy(big.position);
    rib.rotation.y = i * 0.45;
    group.add(rib);
  }
  const cardMat = glass("#97c918", 0.58);
  [
    [2.7, 1.35, -0.4, 0.25],
    [-2.7, -1.45, 0.2, -0.2],
  ].forEach(([x, y, z, r]) => {
    const card = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.45, 0.12, 4, 0.18), cardMat);
    card.position.set(x, y, z);
    card.rotation.set(-0.12, -0.2, r);
    group.add(card);
    [0.32, -0.05].forEach((dy) => {
      const line = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.16, 0.05, 2, 0.07), matte("#7da312", 0.5));
      line.position.set(x - 0.3, y + dy, z + 0.1);
      line.rotation.z = r;
      group.add(line);
    });
  });
  const heart = new THREE.Mesh(
    new THREE.ExtrudeGeometry(heartShape(), {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.28,
      bevelSize: 0.22,
      bevelSegments: 8,
      curveSegments: 28,
    }),
    glossy("#df3d24", 0.18),
  );
  heart.position.z = -0.3;
  group.add(heart);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.2, 18, 48), matte("#f4f4f4", 0.42));
  ring.position.set(-2.8, -1.35, 0.7);
  ring.rotation.x = 0.35;
  group.add(ring);
  const starShape = new THREE.Shape();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2,
      r = i % 2 ? 0.22 : 0.72;
    const x = Math.cos(a) * r,
      y = Math.sin(a) * r;
    i ? starShape.lineTo(x, y) : starShape.moveTo(x, y);
  }
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 }),
    matte("#ffffff", 0.4),
  );
  star.position.set(-0.7, 1.9, 0.5);
  group.add(star);
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(0, 0.75);
  arrowShape.lineTo(0.62, 0.1);
  arrowShape.lineTo(0.22, 0.08);
  arrowShape.lineTo(0.35, -0.65);
  arrowShape.lineTo(0.02, -0.45);
  arrowShape.lineTo(-0.25, -0.75);
  arrowShape.lineTo(-0.18, 0.05);
  arrowShape.lineTo(-0.55, 0.05);
  arrowShape.closePath();
  const arrow = new THREE.Mesh(
    new THREE.ExtrudeGeometry(arrowShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 }),
    chrome(),
  );
  arrow.position.set(1.25, -0.45, 0.9);
  arrow.rotation.z = -0.35;
  group.add(arrow);
  group.add(sphere(0.34, matte("#f4f4f4", 0.5), 3.2, -1.5, 0.2), sphere(0.2, matte("#e0fd60", 0.5), -1.8, 0.25, 0.8));
  return (t: number, mx: number, my: number) => {
    group.position.y = Math.sin(t * 1.15) * 0.16;
    group.rotation.y = Math.sin(t * 0.55) * 0.22 + mx * 0.22;
    group.rotation.x = Math.cos(t * 0.45) * 0.08 + my * 0.14;
    const pulse = 1 + Math.pow(Math.max(0, Math.sin(t * 2.5)), 2) * 0.065;
    heart.scale.setScalar(pulse);
    star.rotation.z = t * 0.35;
    ring.rotation.y = Math.sin(t * 0.8) * 0.4;
  };
}

function buildCrystal(scene: THREE.Scene) {
  scene.background = new THREE.Color("#f1f1f1");
  lights(scene);
  const brightKey = new THREE.DirectionalLight("#ffffff", 3.1);
  brightKey.position.set(4, 5, 7);
  scene.add(brightKey);

  /* Tall faceted quartz / diamond crystal matching Image 5 */
  const geo = new THREE.OctahedronGeometry(2.1, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    const radial = 0.44 + seeded(i % 17) * 0.12;
    v.x *= radial;
    v.z *= radial * 0.9;
    v.y *= 1.52;
    if (Math.abs(v.y) < 0.7) v.x += (v.y >= 0 ? 0.1 : -0.08);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    roughness: 0.09,
    metalness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.78,
    flatShading: true,
    envMapIntensity: 2.2,
  });
  const crystal = new THREE.Mesh(geo, crystalMat);

  const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
  innerGeo.scale(0.55, 1.38, 0.5);
  const inner = new THREE.Mesh(
    innerGeo,
    new THREE.MeshStandardMaterial({
      color: "#e6eaed",
      roughness: 0.16,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
      envMapIntensity: 1.8,
    }),
  );

  const g = new THREE.Group();
  g.add(crystal, inner);
  g.rotation.z = 0.04;
  g.scale.setScalar(0.88);
  scene.add(g);
  return (t: number, mx: number, my: number) => {
    g.rotation.y = t * 0.42 + mx * 0.48;
    g.rotation.x = Math.sin(t * 0.5) * 0.12 + my * 0.24;
    inner.rotation.y = -t * 0.55;
    g.position.y = Math.sin(t * 0.95) * 0.16;
  };
}

function buildTubes(scene: THREE.Scene) {
  scene.background = new THREE.Color("#000000");
  lights(scene, true);
  const rimLight = new THREE.DirectionalLight("#ffffff", 3.8);
  rimLight.position.set(6, 4, 8);
  scene.add(rimLight);

  const group = new THREE.Group();
  /* Angle diagonals matching Image 6: upper glass cylinder & lower glass cylinder facing an open gap */
  group.rotation.z = 0.54;
  scene.add(group);

  const tubeMat = glass("#ffffff", 0.28);
  const rimMat = chrome();

  const makeTube = (yOffset: number) => {
    const tGroup = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 3.8, 56, 1, true), tubeMat);
    tGroup.add(wall);
    /* Crisp bright highlight bars along the tube walls */
    [-1.9, 1.9].forEach((yy) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.036, 14, 56), rimMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = yy;
      tGroup.add(ring);
    });
    tGroup.position.set(0, yOffset, 0);
    group.add(tGroup);
    return tGroup;
  };

  const upperTube = makeTube(2.95);
  const lowerTube = makeTube(-2.95);

  /* Single soft speckled matte white pebble floating smoothly in the gap between the two tube mouths (Image 6) */
  const pebbleGeo = new THREE.SphereGeometry(1.12, 42, 32);
  const pPos = pebbleGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const vx = pPos.getX(i), vy = pPos.getY(i), vz = pPos.getZ(i);
    const organic = 1 + 0.055 * Math.sin(vx * 2.1 + 0.7) * Math.cos(vy * 1.9);
    pPos.setXYZ(i, vx * organic * 0.94, vy * organic * 0.86, vz * organic * 0.98);
  }
  pebbleGeo.computeVertexNormals();
  const pebble = new THREE.Mesh(pebbleGeo, matte("#ededeb", 0.72, true));
  pebble.position.set(0, 0, 0.15);
  group.add(pebble);

  return (t: number, mx: number, my: number) => {
    pebble.position.y = Math.sin(t * 1.25) * 0.42 + my * 0.22;
    pebble.position.x = Math.cos(t * 0.85) * 0.08 + mx * 0.2;
    pebble.rotation.y = t * 0.35 + mx * 0.42;
    pebble.rotation.x = Math.sin(t * 0.6) * 0.22 + my * 0.25;
    upperTube.position.y = 2.95 + Math.sin(t * 0.9) * 0.12;
    lowerTube.position.y = -2.95 - Math.sin(t * 0.9) * 0.12;
    group.rotation.y = Math.sin(t * 0.38) * 0.18 + mx * 0.32;
    group.rotation.x = Math.cos(t * 0.34) * 0.1 + my * 0.22;
  };
}

function buildFooter(scene: THREE.Scene) {
  scene.background = new THREE.Color("#000000");
  lights(scene, true);
  const group = new THREE.Group();
  scene.add(group);
  const mat = new THREE.MeshStandardMaterial({
    color: "#52565c",
    roughness: 0.24,
    metalness: 0.45,
    envMapIntensity: 1.65,
  });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.5, 0.24, 240, 24, 2, 3), mat);
  knot.scale.set(0.92, 0.78, 0.72);
  group.add(knot);
  const curve = (pts: number[][]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const waves = [
    [[-9, 0.4, -0.4], [-5, 0.8, 0.2], [-2.4, 0.25, 0.5], [0, 0.7, -0.3], [3, 0.2, 0.4], [6, 0.7, 0], [9, 0.35, -0.3]],
    [[-9, -0.7, 0.2], [-5.5, -1.1, -0.3], [-2.5, -0.55, 0.4], [0.5, -1, -0.4], [3.5, -0.5, 0.3], [6.5, -1, 0], [9, -0.65, 0.2]],
    [[-9, -0.05, -0.7], [-4, -0.35, 0.1], [0, 0.05, -0.6], [4, -0.25, 0.1], [9, 0, -0.5]],
  ].map((pts) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve(pts), 140, 0.2, 18), mat);
    group.add(m);
    return m;
  });
  return (t: number, mx: number, my: number) => {
    knot.rotation.z = t * 0.14 + Math.sin(t * 0.25) * 0.18;
    knot.rotation.y = Math.sin(t * 0.32) * 0.42 + mx * 0.34;
    knot.rotation.x = Math.cos(t * 0.24) * 0.2 + my * 0.2;
    group.position.y = Math.sin(t * 0.65) * 0.14;
    waves.forEach((w, i) => {
      w.position.y = Math.sin(t * 0.75 + i * 1.4) * 0.12;
      w.rotation.x = my * 0.06;
    });
  };
}

/* ---------- Postcards ---------- */
function screenPlane(w: number, h: number, tex: THREE.Texture, z = 0.16) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  m.position.z = z;
  return m;
}
function buildPostMobile(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group();
  scene.add(group);
  const phone = new THREE.Group();
  phone.add(new THREE.Mesh(new RoundedBoxGeometry(3.15, 6.5, 0.32, 6, 0.38), glossy("#141416", 0.22)));
  phone.add(
    screenPlane(
      2.92,
      6.24,
      texture(512, 1080, (c) => {
        rr(c, 0, 0, 512, 1080, 58, "#151515");
        rr(c, 18, 18, 476, 230, 46, "#a9c51f");
        c.fillStyle = "rgba(70,90,0,.45)";
        for (let x = 45; x < 490; x += 34) for (let y = 45; y < 235; y += 34) {
          c.beginPath();
          c.arc(x, y, 5, 0, 7);
          c.fill();
        }
        c.beginPath();
        c.arc(256, 255, 82, 0, 7);
        c.fillStyle = "#191919";
        c.fill();
        c.beginPath();
        c.arc(232, 228, 34, 0, 7);
        c.fillStyle = "#2c2c2c";
        c.fill();
        c.beginPath();
        c.ellipse(266, 292, 52, 34, 0, 0, 7);
        c.fillStyle = "#282828";
        c.fill();
        lines(c, 120, 385, [280, 190], "#2b2b2b", 42);
        [42, 268].forEach((x, i) => {
          rr(c, x, 490, 202, 130, 24, "#1d1d1d");
          c.strokeStyle = "#d9f54f";
          c.lineWidth = 7;
          c.beginPath();
          if (!i) {
            c.arc(x + 52, 535, 18, 0, 7);
            c.moveTo(x + 22, 592);
            c.quadraticCurveTo(x + 52, 555, x + 84, 592);
          } else {
            c.moveTo(x + 52, 590);
            c.bezierCurveTo(x + 5, 550, x + 25, 505, x + 52, 532);
            c.bezierCurveTo(x + 82, 505, x + 102, 550, x + 52, 590);
          }
          c.stroke();
          lines(c, x + 112, 525, [62, 48], "#333", 30);
        });
        rr(c, 42, 670, 428, 54, 27, "#222");
        rr(c, 42, 765, 428, 285, 34, "#1b1b1b");
        c.beginPath();
        c.arc(256, 920, 112, 0, 7);
        c.fillStyle = "#333";
        c.fill();
        c.beginPath();
        c.moveTo(256, 920);
        c.arc(256, 920, 112, -0.4, 1.5);
        c.closePath();
        c.fillStyle = "#cde94a";
        c.fill();
        c.beginPath();
        c.arc(256, 920, 42, 0, 7);
        c.fillStyle = "#151515";
        c.fill();
      }),
      0.2,
    ),
  );
  phone.position.set(1.45, -1.55, 0);
  phone.rotation.set(-0.08, -0.22, -0.26);
  group.add(phone);
  const discs = [
    [-2.4, -1.5, 0.7, 0.62],
    [-0.8, -2.5, 1, 0.78],
    [2.5, 1.7, 0.2, 0.48],
  ].map(([x, y, z, r]) => {
    const d = new THREE.Mesh(new THREE.TorusGeometry(r, 0.16, 18, 48), glass("#a9c8ff", 0.42));
    d.position.set(x, y, z);
    d.rotation.set(1.05, 0.25, -0.35);
    group.add(d);
    return { mesh: d, baseY: y };
  });
  return (t: number, mx: number, my: number) => {
    phone.position.y = -1.55 + Math.sin(t * 0.9) * 0.16;
    phone.rotation.y = -0.22 + Math.sin(t * 0.5) * 0.12 + mx * 0.18;
    phone.rotation.x = -0.08 + my * 0.1;
    discs.forEach((d, i) => {
      d.mesh.position.y = d.baseY + Math.sin(t * 1.3 + i * 2) * 0.16;
      d.mesh.rotation.z = -0.35 + t * 0.25;
    });
  };
}

function buildPostFrontend(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group();
  scene.add(group);
  const monitor = new THREE.Group();
  monitor.add(new THREE.Mesh(new RoundedBoxGeometry(5.8, 3.8, 0.3, 6, 0.3), glossy("#18181a", 0.24)));
  monitor.add(
    screenPlane(
      5.55,
      3.55,
      texture(900, 580, (c) => {
        rr(c, 0, 0, 900, 580, 42, "#1a1a1a");
        c.fillStyle = "#262626";
        c.beginPath();
        c.ellipse(180, 650, 430, 230, 0, 0, 7);
        c.fill();
        c.fillStyle = "#222";
        c.beginPath();
        c.ellipse(760, 660, 430, 250, 0, 0, 7);
        c.fill();
        lines(c, 55, 48, [70], "#333");
        lines(c, 650, 48, [55, 55], "#2c2c2c", 0);
        lines(c, 500, 190, [300, 220], "#2c2c2c", 58);
        c.beginPath();
        c.arc(650, 390, 72, 0, 7);
        c.fillStyle = "#242424";
        c.fill();
        c.beginPath();
        c.moveTo(632, 362);
        c.lineTo(632, 420);
        c.lineTo(682, 391);
        c.closePath();
        c.fillStyle = "#d9f54f";
        c.fill();
      }),
      0.19,
    ),
  );
  const stand = new THREE.Mesh(new RoundedBoxGeometry(0.9, 1.7, 0.28, 3, 0.08), matte("#111", 0.5));
  stand.position.set(0.7, -2.55, -0.25);
  monitor.add(stand);
  monitor.position.set(1.8, -1.25, 0);
  monitor.rotation.set(-0.04, -0.24, 0.035);
  group.add(monitor);
  const tile = (x: number, y: number, kind: string) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.25, 0.18, 4, 0.16), glossy("#cde94a", 0.26)));
    g.add(
      screenPlane(
        1.1,
        1.1,
        texture(240, 240, (c) => {
          c.clearRect(0, 0, 240, 240);
          c.strokeStyle = "rgba(90,115,0,.75)";
          c.lineWidth = 9;
          c.lineCap = "round";
          if (kind === "user") {
            c.beginPath();
            c.arc(120, 88, 34, 0, 7);
            c.stroke();
            c.beginPath();
            c.arc(120, 190, 62, Math.PI, 0);
            c.stroke();
            c.fillStyle = "#7da312";
            [92, 120, 148].forEach((xx) => {
              c.beginPath();
              c.arc(xx, 212, 6, 0, 7);
              c.fill();
            });
          } else {
            c.strokeRect(48, 48, 144, 144);
            c.beginPath();
            c.arc(88, 88, 15, 0, 7);
            c.stroke();
            c.beginPath();
            c.moveTo(48, 192);
            c.lineTo(112, 112);
            c.lineTo(150, 155);
            c.lineTo(178, 125);
            c.lineTo(192, 192);
            c.stroke();
          }
        }),
        0.11,
      ),
    );
    g.position.set(x, y, 1);
    g.rotation.set(-0.08, -0.18, 0.06);
    group.add(g);
    return g;
  };
  const tiles = [
    { mesh: tile(3.15, 0.85, "user"), baseY: 0.85 },
    { mesh: tile(-0.65, -1.7, "image"), baseY: -1.7 },
  ];
  const ball = sphere(0.55, chrome(), -2.5, -1.2, 0.5);
  group.add(ball);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 48), chrome());
  disc.position.set(-1.5, 0.15, 0.4);
  disc.rotation.set(1.15, 0, -0.25);
  group.add(disc);
  const gear = new THREE.Group();
  gear.add(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.18, 10, 32), matte("#777", 0.45)));
  for (let i = 0; i < 10; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.18), matte("#777", 0.45));
    const a = (i / 10) * Math.PI * 2;
    tooth.position.set(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0);
    tooth.rotation.z = a;
    gear.add(tooth);
  }
  gear.position.set(-1.15, -2.8, -0.2);
  group.add(gear);
  return (t: number, mx: number, my: number) => {
    monitor.rotation.y = -0.24 + Math.sin(t * 0.45) * 0.08 + mx * 0.14;
    monitor.rotation.x = -0.04 + my * 0.08;
    tiles.forEach((x, i) => {
      x.mesh.position.y = x.baseY + Math.sin(t * 1.2 + i * 2.4) * 0.14;
      x.mesh.rotation.y = -0.18 + Math.sin(t * 0.6 + i) * 0.12;
    });
    gear.rotation.z = t * 0.32;
    disc.rotation.z = -0.25 + Math.sin(t * 0.8) * 0.2;
  };
}

function dashboardTexture(front: boolean) {
  return texture(900, 580, (c) => {
    rr(c, 0, 0, 900, 580, 38, "#191919");
    c.fillStyle = "#555";
    [45, 85, 125].forEach((x) => {
      c.beginPath();
      c.arc(x, 42, 9, 0, 7);
      c.fill();
    });
    if (!front) {
      for (let y = 100; y < 540; y += 62) for (let x = 45; x < 850; x += 190) rr(c, x, y, 130 + ((x + y) % 3) * 18, 24, 12, (x + y) % 4 === 0 ? "#d9f54f" : "#303030");
      return;
    }
    rr(c, 180, 28, 660, 28, 14, "#292929");
    lines(c, 45, 105, [300, 260, 290], "#333", 52);
    [
      [500, 180],
      [710, 180],
    ].forEach(([x, y], i) => {
      c.beginPath();
      c.arc(x, y, 82, 0, 7);
      c.fillStyle = "#383838";
      c.fill();
      c.beginPath();
      c.moveTo(x, y);
      c.arc(x, y, 82, -1.5, 0.45);
      c.closePath();
      c.fillStyle = "#d9f54f";
      c.fill();
      if (i) {
        c.beginPath();
        c.arc(x, y, 46, 0, 7);
        c.fillStyle = "#191919";
        c.fill();
      }
    });
    rr(c, 45, 300, 330, 235, 24, "#222");
    [70, 130, 95, 165, 120, 190, 145].forEach((h, i) => rr(c, 82 + i * 40, 505 - h, 13, h, 7, "#d9f54f"));
    rr(c, 410, 300, 445, 235, 24, "#242424");
    c.beginPath();
    c.moveTo(410, 535);
    c.bezierCurveTo(540, 390, 650, 555, 855, 430);
    c.lineTo(855, 535);
    c.closePath();
    c.fillStyle = "#b9dc25";
    c.fill();
  });
}
function buildPostQa(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group();
  scene.add(group);
  const dash = (front: boolean, x: number, y: number, z: number, r: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(5.6, 3.65, 0.22, 5, 0.24), glossy("#18181a", 0.26)));
    g.add(screenPlane(5.42, 3.48, dashboardTexture(front), 0.15));
    g.position.set(x, y, z);
    g.rotation.set(-0.06, -0.18, r);
    group.add(g);
    return g;
  };
  const back = dash(false, 1.9, -0.55, -0.7, 0.02);
  const front = dash(true, 0.55, -2.25, 0.35, -0.045);
  const cube = new THREE.Group();
  [-0.42, 0.42].forEach((x, i) => {
    const m = new THREE.Mesh(
      new RoundedBoxGeometry(0.82, 0.82, 0.82, 4, 0.1),
      glossy(i ? "#5b8cff" : "#a9e6a0", 0.16),
    );
    m.position.x = x;
    cube.add(m);
    const label = screenPlane(
      0.72,
      0.72,
      texture(180, 180, (c) => {
        c.fillStyle = "#17210f";
        c.font = "700 105px Inter Tight, Arial";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(i ? "B" : "A", 90, 95);
      }),
      0.43,
    );
    label.position.x = x;
    cube.add(label);
  });
  cube.position.set(-0.25, -0.65, 1.25);
  cube.rotation.set(-0.15, -0.25, -0.08);
  group.add(cube);
  const coins = [
    [-2.7, -1.6, 0.62],
    [-1.7, 0.35, 0.48],
  ].map(([x, y, r], i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.14, 48), glossy(i ? "#6f9410" : "#7db31a", 0.18));
    m.position.set(x, y, 0.8);
    m.rotation.set(1.15, 0.2, -0.3);
    group.add(m);
    return m;
  });
  return (t: number, mx: number, my: number) => {
    front.position.y = -2.25 + Math.sin(t * 0.9) * 0.12;
    front.rotation.y = -0.18 + mx * 0.14;
    back.position.y = -0.55 + Math.cos(t * 0.8) * 0.1;
    back.rotation.y = -0.18 + mx * 0.1;
    cube.rotation.y = -0.25 + Math.sin(t * 0.85) * 0.28 + mx * 0.22;
    cube.rotation.x = -0.15 + my * 0.16;
    coins.forEach((c, i) => {
      c.rotation.z = -0.3 + t * (0.35 + i * 0.15);
    });
  };
}

function buildPostBackend(scene: THREE.Scene) {
  lights(scene, true);
  const group = new THREE.Group();
  scene.add(group);
  const server = new THREE.Group();
  server.add(new THREE.Mesh(new RoundedBoxGeometry(4.2, 6.2, 1.5, 5, 0.16), glossy("#18181b", 0.28)));
  const glow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5.7, 1.25), new THREE.MeshBasicMaterial({ color: "#cde94a" }));
  glow.position.x = 2.08;
  server.add(glow);
  server.add(
    screenPlane(
      3.85,
      5.85,
      texture(640, 960, (c) => {
        rr(c, 0, 0, 640, 960, 24, "#101010");
        const grad = c.createLinearGradient(0, 0, 640, 0);
        grad.addColorStop(0, "rgba(205,233,74,.05)");
        grad.addColorStop(1, "rgba(205,233,74,.5)");
        c.fillStyle = grad;
        c.fillRect(0, 0, 640, 960);
        for (let i = 0; i < 7; i++) {
          const y = 42 + i * 128;
          rr(c, 34, y, 572, 102, 12, "#202020");
          c.fillStyle = "#e0fd60";
          [70, 105, 140].forEach((x) => {
            c.beginPath();
            c.arc(x, y + 51, 9, 0, 7);
            c.fill();
          });
          c.fillStyle = "rgba(255,255,255,.28)";
          for (let x = 300; x < 575; x += 18) for (let yy = y + 24; yy < y + 86; yy += 16) {
            c.beginPath();
            c.arc(x, yy, 3, 0, 7);
            c.fill();
          }
        }
      }),
      0.78,
    ),
  );
  server.position.set(1.75, -1.7, 0);
  server.rotation.y = -0.32;
  group.add(server);
  const chip = (label: string, x: number, y: number, r: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(1.35, 0.95, 0.18, 4, 0.12), matte("#1e1e38", 0.42)));
    g.add(
      screenPlane(
        1.2,
        0.8,
        texture(300, 200, (c) => {
          c.fillStyle = "#e0fd60";
          c.font = "700 82px Inter Tight, Arial";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(label, 150, 104);
        }),
        0.11,
      ),
    );
    g.position.set(x, y, 1);
    g.rotation.set(-0.15, -0.25, r);
    group.add(g);
    return g;
  };
  const chips = [
    { mesh: chip("AI", -2.35, -1.5, 0.48), baseY: -1.5 },
    { mesh: chip("</>", 2.2, 1.65, -0.2), baseY: 1.65 },
  ];
  const cloud = new THREE.Group();
  const cloudMat = glass("#aeb8ff", 0.36);
  [
    [0, 0, 0.62],
    [-0.55, -0.12, 0.45],
    [0.55, -0.14, 0.48],
    [0.1, 0.28, 0.5],
  ].forEach(([x, y, r]) => cloud.add(sphere(r, cloudMat, x, y, 0)));
  cloud.position.set(-0.55, -3.15, 1.1);
  group.add(cloud);
  const point = new THREE.PointLight("#cde94a", 28, 12);
  point.position.set(3.5, -1, 2.5);
  scene.add(point);
  return (t: number, mx: number, my: number) => {
    server.rotation.y = -0.32 + Math.sin(t * 0.45) * 0.08 + mx * 0.14;
    server.rotation.x = my * 0.06;
    chips.forEach((c, i) => {
      c.mesh.position.y = c.baseY + Math.sin(t * 1.2 + i * 2.5) * 0.14;
      c.mesh.rotation.y = -0.25 + Math.sin(t * 0.7 + i) * 0.22 + mx * 0.16;
    });
    cloud.position.x = -0.55 + Math.sin(t * 0.65) * 0.24;
  };
}

const BUILDERS: Record<ThreeType, (s: THREE.Scene) => (t: number, mx: number, my: number) => void> = {
  liquid: buildLiquid,
  torus: buildTorus,
  "cluster-mono": (s) => buildCluster(s, false),
  "cluster-lime": (s) => buildCluster(s, true),
  brand: buildBrand,
  heart: buildHeart,
  crystal: buildCrystal,
  tubes: buildTubes,
  footer: buildFooter,
  "post-mobile": buildPostMobile,
  "post-frontend": buildPostFrontend,
  "post-qa": buildPostQa,
  "post-backend": buildPostBackend,
};

interface TargetState {
  visible: boolean;
  w: number;
  h: number;
}

interface PoolRenderer {
  renderer: THREE.WebGLRenderer;
  env: THREE.Texture;
}

interface Entry {
  pool: PoolKind;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (t: number, mx: number, my: number) => void;
  targets: Map<HTMLCanvasElement, TargetState>;
}

const pools = new Map<PoolKind, PoolRenderer>();
const entries = new Map<ThreeType, Entry>();
let mouseX = 0;
let mouseY = 0;
let smoothMX = 0;
let smoothMY = 0;
let scrollPhase = 0;
let scrollVel = 0;
let lastLoop = 0;
let looping = false;

export function pushThreeScrollVelocity(velocity: number) {
  scrollVel = Math.max(-18, Math.min(18, velocity * 0.015));
}

function getPool(kind: PoolKind): PoolRenderer {
  const existing = pools.get(kind);
  if (existing) return existing;
  const [w, h] = POOL_SIZE[kind];
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance",
  });
  renderer.setSize(w, h, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const env = pmrem.fromScene(roomEnv, 0.04).texture;
  roomEnv.dispose();
  pmrem.dispose();
  const pool: PoolRenderer = { renderer, env };
  pools.set(kind, pool);
  return pool;
}

function getEntry(type: ThreeType): Entry {
  const existing = entries.get(type);
  if (existing) return existing;
  const kind = POOL_KIND[type];
  const pool = getPool(kind);
  const [w, h] = POOL_SIZE[kind];
  const scene = new THREE.Scene();
  scene.environment = pool.env;
  scene.environmentIntensity = 0.42;
  const camera = new THREE.PerspectiveCamera(type === "brand" || type === "footer" ? 34 : 36, w / h, 0.1, 100);
  camera.position.set(
    0,
    0,
    type.startsWith("post-") ? 15.2 : type === "brand" ? 15 : type === "footer" ? 12.5 : type === "liquid" || type === "heart" ? 9.5 : 10.5,
  );
  const update = BUILDERS[type](scene);
  const entry: Entry = { pool: kind, scene, camera, update, targets: new Map() };
  entries.set(type, entry);
  return entry;
}

function loop() {
  requestAnimationFrame(loop);
  if (document.hidden) {
    lastLoop = performance.now();
    return;
  }
  const now = performance.now();
  const dt = lastLoop ? Math.min(0.05, Math.max(0.001, (now - lastLoop) / 1000)) : 0.016;
  lastLoop = now;

  const damp = 1 - Math.exp(-5.5 * dt);
  smoothMX += (mouseX - smoothMX) * damp;
  smoothMY += (mouseY - smoothMY) * damp;
  scrollVel *= Math.exp(-4 * dt);
  scrollPhase += scrollVel * dt;
  const t = now / 1000 + scrollPhase;

  entries.forEach((entry) => {
    const visible = [...entry.targets.entries()].filter(([, state]) => state.visible && state.w > 0 && state.h > 0);
    if (!visible.length) return;
    const pool = pools.get(entry.pool);
    if (!pool) return;
    entry.update(t, smoothMX, smoothMY);
    pool.renderer.render(entry.scene, entry.camera);
    const src = pool.renderer.domElement;
    visible.forEach(([canvas, state]) => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      const w = Math.round(state.w * dpr);
      const h = Math.round(state.h * dpr);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const c = canvas.getContext("2d");
      if (!c) return;
      c.clearRect(0, 0, w, h);
      const scale = Math.max(w / src.width, h / src.height);
      const dw = src.width * scale;
      const dh = src.height * scale;
      c.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
    });
  });
}

export function ThreeCanvas({ type, className = "" }: { type: ThreeType; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let entry: Entry;
    try {
      entry = getEntry(type);
    } catch {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const state: TargetState = { visible: false, w: rect.width, h: rect.height };
    entry.targets.set(canvas, state);
    const ro = new ResizeObserver((items) => {
      const box = items[0]?.contentRect;
      if (box) {
        state.w = box.width;
        state.h = box.height;
      }
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      state.visible = e.isIntersecting;
    }, { rootMargin: "220px" });
    io.observe(canvas);
    if (!looping) {
      looping = true;
      lastLoop = performance.now();
      addEventListener(
        "mousemove",
        (e) => {
          mouseX = (e.clientX / innerWidth) * 2 - 1;
          mouseY = (e.clientY / innerHeight) * 2 - 1;
        },
        { passive: true },
      );
      loop();
    }
    return () => {
      ro.disconnect();
      io.disconnect();
      entry.targets.delete(canvas);
    };
  }, [type]);
  return <canvas ref={ref} className={`three-canvas ${className}`} aria-hidden="true" />;
}
