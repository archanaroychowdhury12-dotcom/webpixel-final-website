import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type ThreeType =
  | "liquid" | "torus" | "cluster-mono" | "cluster-lime" | "brand" | "heart"
  | "crystal" | "tubes" | "footer" | "post-mobile" | "post-frontend" | "post-qa" | "post-backend";

const SIZES: Record<ThreeType, [number, number]> = {
  liquid: [800, 512], torus: [720, 720], "cluster-mono": [720, 720], "cluster-lime": [720, 720],
  brand: [1200, 960], heart: [680, 500], crystal: [720, 720], tubes: [720, 720], footer: [1280, 720],
  "post-mobile": [680, 820], "post-frontend": [680, 820], "post-qa": [680, 820], "post-backend": [680, 820],
};

function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
const matte = (color: string, roughness = .82) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0, clearcoat: .12, clearcoatRoughness: .7 });
const glossy = (color: string, roughness = .16) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0, clearcoat: 1, clearcoatRoughness: .08 });
const chrome = () => new THREE.MeshPhysicalMaterial({ color: "#d7dde2", roughness: .1, metalness: 1, clearcoat: 1, clearcoatRoughness: .05 });
const glass = (color = "#ffffff", opacity = .18) => new THREE.MeshPhysicalMaterial({
  color, roughness: .04, metalness: 0, transparent: true, opacity, clearcoat: 1, clearcoatRoughness: .03,
  ior: 1.5, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 2.2,
});

function lights(scene: THREE.Scene, dark = false) {
  scene.add(new THREE.HemisphereLight("#ffffff", dark ? "#111111" : "#8a8a7a", dark ? .3 : .38));
  const key = new THREE.DirectionalLight("#ffffff", dark ? 2.6 : 2.3);
  key.position.set(-5, 7, 8); key.castShadow = true;
  key.shadow.mapSize.set(512, 512); key.shadow.radius = 6;
  key.shadow.camera.left = -8; key.shadow.camera.right = 8; key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#e8ffb0", .8); rim.position.set(7, 3, -5); scene.add(rim);
  const fill = new THREE.PointLight("#ffffff", 7, 30); fill.position.set(5, -3, 7); scene.add(fill);
}
function shadowed<T extends THREE.Object3D>(o: T) {
  o.traverse((m) => { if ((m as THREE.Mesh).isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return o;
}
function sphere(r: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}

/* ---------- Canvas textures for device screens ---------- */
function texture(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const c = cv.getContext("2d")!; draw(c, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function lines(c: CanvasRenderingContext2D, x: number, y: number, widths: number[], color = "#333", gap = 34) {
  widths.forEach((w, i) => rr(c, x, y + i * gap, w, 17, 9, color));
}

function buildLiquid(scene: THREE.Scene) {
  scene.background = new THREE.Color("#dff95d"); lights(scene);
  const group = new THREE.Group(); group.position.x = .55; group.scale.setScalar(1.22); scene.add(group);
  const geo = new THREE.SphereGeometry(1.5, 56, 40);
  const original = (geo.attributes.position.array as Float32Array).slice();
  const mat = new THREE.MeshPhysicalMaterial({ color: "#223006", roughness: .08, metalness: .05, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.8 });
  const main = new THREE.Mesh(geo, mat); main.castShadow = true; group.add(main);
  const satelliteBase: [number, number, number, number][] = [
    [.58, 1.05, 1.05, .25], [.42, -1.05, -1.05, .35],
    [.3, 1.35, -.75, .1], [.24, -.75, 1.25, .2],
  ];
  const satellites = satelliteBase.map(([r, x, y, z]) => {
    const s = sphere(r, mat, x, y, z);
    group.add(s);
    return { mesh: s, baseY: y };
  });
  const bubbleMat = glass("#f4ffb5", .32);
  const bubbles = Array.from({ length: 28 }, (_, i) => {
    const y = (seeded(i + 20) - .5) * 5.4;
    const b = sphere(.035 + seeded(i + 8) * .11, bubbleMat, (seeded(i) - .5) * 9, y, -1 + seeded(i + 40) * 2);
    scene.add(b);
    return { mesh: b, baseY: y };
  });
  return (t: number) => {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = original[i * 3], y = original[i * 3 + 1], z = original[i * 3 + 2];
      const d = 1 + .055 * Math.sin(x * 2.1 + t * 1.4) * Math.sin(y * 2.6 - t) + .04 * Math.sin(z * 3.4 + t * 1.8) + .028 * Math.sin((x + y) * 4 - t * 2.2);
      pos.setXYZ(i, x * d, y * d * 1.05, z * d);
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
    group.position.y = Math.sin(t * .8) * .16; group.rotation.z = Math.sin(t * .45) * .08; group.rotation.y = Math.sin(t * .3) * .22;
    satellites.forEach((s, i) => { s.mesh.position.y = s.baseY + Math.sin(t * 1.3 + i * 2) * .08; });
    bubbles.forEach((b, i) => { b.mesh.position.y = b.baseY + Math.sin(t + i) * .09; });
  };
}

function buildTorus(scene: THREE.Scene) {
  lights(scene, true);
  const group = new THREE.Group(); scene.add(group);
  const lime = matte("#b5d91e", .58), white = matte("#dededa", .66);
  const ballGeo = new THREE.SphereGeometry(1, 32, 22);
  for (let i = 0; i < 210; i++) {
    const a = seeded(i + 3) * Math.PI * 2;
    const tubeA = seeded(i + 31) * Math.PI * 2;
    const tubeR = Math.sqrt(seeded(i + 57)) * .48;
    const R = 2.05 + Math.cos(tubeA) * tubeR;
    const m = new THREE.Mesh(ballGeo, seeded(i + 80) > .48 ? lime : white);
    const s = .07 + Math.pow(seeded(i + 101), 1.6) * .27;
    m.scale.setScalar(s);
    m.position.set(Math.cos(a) * R, Math.sin(a) * R, Math.sin(tubeA) * tubeR);
    m.castShadow = true; m.receiveShadow = true; group.add(m);
  }
  const glassTorus = new THREE.Mesh(new THREE.TorusGeometry(2.05, .68, 48, 160), glass("#ffffff", .07));
  group.add(glassTorus);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(2.05, .64, 32, 120), glass("#cfe8ff", .06));
  group.add(inner);
  return (t: number, mx: number, my: number) => {
    group.rotation.z = t * .07;
    group.rotation.x = Math.sin(t * .35) * .14 + my * .12;
    group.rotation.y = Math.cos(t * .28) * .18 + mx * .16;
  };
}

function buildCluster(scene: THREE.Scene, limeTone: boolean) {
  lights(scene);
  const group = new THREE.Group(); group.scale.setScalar(1.16); scene.add(group);
  const mats = limeTone ? [matte("#e3e3de", .9), matte("#b7dc1e", .86)] : [matte("#e5e5e5", .9), matte("#171717", .82)];
  const geo = new THREE.SphereGeometry(1, 36, 26);
  const placed: THREE.Vector3[] = [];
  for (let i = 0; i < 150; i++) {
    let p = new THREE.Vector3();
    for (let tries = 0; tries < 12; tries++) {
      const a = seeded(i * 3 + tries) * Math.PI * 2;
      const b = Math.acos(2 * seeded(i * 5 + tries + 40) - 1);
      const r = Math.cbrt(seeded(i * 7 + tries + 80)) * 2.25;
      p.set(Math.sin(b) * Math.cos(a) * r * 1.12, Math.cos(b) * r * .9, Math.sin(b) * Math.sin(a) * r * .72);
      if (placed.every((q) => q.distanceTo(p) > .34)) break;
    }
    placed.push(p);
    const m = new THREE.Mesh(geo, mats[seeded(i + 130) > (limeTone ? .3 : .44) ? 1 : 0]);
    m.position.copy(p); m.scale.setScalar(.17 + Math.pow(seeded(i + 170), 1.5) * .52);
    m.castShadow = true; m.receiveShadow = true; group.add(m);
  }
  return (t: number, mx: number, my: number) => {
    group.rotation.y = Math.sin(t * .22) * .38 + mx * .25;
    group.rotation.x = Math.cos(t * .18) * .12 + my * .14;
    group.position.y = Math.sin(t * .7) * .12;
  };
}

function buildBrand(scene: THREE.Scene) {
  lights(scene);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), new THREE.ShadowMaterial({ opacity: .16 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -3.7; floor.receiveShadow = true; scene.add(floor);

  const plate = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(4.4, 2.7, .42, 8, .42), chrome());
  plate.add(body);
  [-1.05, 1.05].forEach((x) => {
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(.52, .52, .5, 48), new THREE.MeshPhysicalMaterial({ color: "#e6d8bd", roughness: .9 }));
    hole.rotation.x = Math.PI / 2; hole.position.set(x, 0, .04); plate.add(hole);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.52, .07, 16, 48), chrome());
    rim.position.set(x, 0, .24); plate.add(rim);
  });
  plate.position.set(2.7, 1.75, 0); plate.scale.setScalar(.62); plate.rotation.set(-.18, -.28, .3);
  scene.add(shadowed(plate));

  const lime = matte("#b3d91c", .92), white = matte("#e6ebee", .72);
  const blob = (mat: THREE.Material, x: number, scale: number, seed: number) => {
    const g = new THREE.Group();
    const main = sphere(1.65, mat, 0, 0, 0); main.scale.set(1.25, 1, .82); g.add(main);
    [[-1.15, .95, .25, .68], [.75, 1.12, .1, .58], [.1, 1.35, -.15, .42], [1.35, .55, .3, .55]].forEach(([a, b, c, r], i) => {
      const s = sphere(r * (0.9 + seeded(seed + i) * .25), mat, a, b, c); g.add(s);
    });
    g.position.set(x, -4.45, 0); g.scale.setScalar(scale); scene.add(g); return g;
  };
  const blobs = [blob(lime, -1.45, .6, 3), blob(lime, 1.6, .65, 20), blob(white, .1, .7, 40)];
  blobs[2].position.z = 1.1;
  return (t: number, mx: number) => {
    plate.position.y = 1.75 + Math.sin(t * .75) * .3;
    plate.position.x = 2.7 + Math.sin(t * .22) * 1.15;
    plate.rotation.z = .3 + Math.sin(t * .5) * .07;
    plate.rotation.y = -.28 + mx * .18 + Math.sin(t * .35) * .08;
    blobs.forEach((b, i) => { b.scale.y = (i === 2 ? .7 : i ? .65 : .6) * (1 + Math.sin(t * .9 + i * 2) * .025); });
  };
}

function heartShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -1.45);
  s.bezierCurveTo(-1.65, -.45, -1.55, .65, -.95, 1.05);
  s.bezierCurveTo(-.5, 1.35, -.08, 1.08, 0, .72);
  s.bezierCurveTo(.1, 1.1, .55, 1.38, 1, 1.05);
  s.bezierCurveTo(1.6, .62, 1.55, -.5, 0, -1.45);
  return s;
}
function buildHeart(scene: THREE.Scene) {
  scene.background = new THREE.Color("#b9dc25"); lights(scene);
  const group = new THREE.Group(); scene.add(group);
  const green = matte("#8fb31a", .8);
  const big = sphere(1.25, green, -3.4, 1.5, -1.4); group.add(big);
  for (let i = 0; i < 7; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(1.22, .045, 8, 48), matte("#6f9410", .8));
    rib.position.copy(big.position); rib.rotation.y = i * .45; group.add(rib);
  }
  const cardMat = new THREE.MeshPhysicalMaterial({ color: "#8fbc16", roughness: .08, transparent: true, opacity: .58, clearcoat: 1, depthWrite: false });
  [[2.7, 1.35, -.4, .25], [-2.7, -1.45, .2, -.2]].forEach(([x, y, z, r]) => {
    const card = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.45, .12, 5, .18), cardMat);
    card.position.set(x, y, z); card.rotation.set(-.12, -.2, r); group.add(card);
    [0.32, -.05].forEach((dy) => {
      const line = new THREE.Mesh(new RoundedBoxGeometry(1.7, .16, .05, 2, .07), matte("#7da312", .5));
      line.position.set(x - .3, y + dy, z + .1); line.rotation.z = r; group.add(line);
    });
  });
  const heart = new THREE.Mesh(
    new THREE.ExtrudeGeometry(heartShape(), { depth: .62, bevelEnabled: true, bevelThickness: .28, bevelSize: .22, bevelSegments: 12, curveSegments: 36 }),
    glossy("#d93a22", .2),
  );
  heart.position.z = -.3; group.add(shadowed(heart));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.62, .2, 24, 64), matte("#f2f2f2", .55));
  ring.position.set(-2.8, -1.35, .7); ring.rotation.x = .35; group.add(shadowed(ring));
  const starShape = new THREE.Shape();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, r = i % 2 ? .22 : .72;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    i ? starShape.lineTo(x, y) : starShape.moveTo(x, y);
  }
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, { depth: .18, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelSegments: 4 }), matte("#ffffff", .5));
  star.position.set(-.7, 1.9, .5); group.add(star);
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(0, .75); arrowShape.lineTo(.62, .1); arrowShape.lineTo(.22, .08); arrowShape.lineTo(.35, -.65); arrowShape.lineTo(.02, -.45); arrowShape.lineTo(-.25, -.75); arrowShape.lineTo(-.18, .05); arrowShape.lineTo(-.55, .05); arrowShape.closePath();
  const arrow = new THREE.Mesh(new THREE.ExtrudeGeometry(arrowShape, { depth: .12, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelSegments: 3 }), chrome());
  arrow.position.set(1.25, -.45, .9); arrow.rotation.z = -.35; group.add(arrow);
  group.add(sphere(.34, matte("#f4f4f4", .6), 3.2, -1.5, .2), sphere(.2, matte("#e0fd60", .6), -1.8, .25, .8));
  return (t: number, mx: number, my: number) => {
    group.position.y = Math.sin(t * 1.1) * .12;
    group.rotation.y = Math.sin(t * .4) * .14 + mx * .12;
    group.rotation.x = my * .08;
    const s = 1 + Math.max(0, Math.sin(t * 2.4)) * .035; heart.scale.setScalar(s);
  };
}

function buildCrystal(scene: THREE.Scene) {
  lights(scene);
  const geo = new THREE.IcosahedronGeometry(2.25, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    v.x *= .72 + seeded(i) * .18; v.y *= 1.55; v.z *= .68;
    if (v.y > 2.4) v.x += .25;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const crystal = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({
    color: "#aeb7be", roughness: .06, metalness: .05, transparent: true, opacity: .92,
    clearcoat: 1, clearcoatRoughness: .04, flatShading: true, envMapIntensity: 2,
  }));
  const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 0), new THREE.MeshPhysicalMaterial({ color: "#8f979e", roughness: .18, flatShading: true, transparent: true, opacity: .55 }));
  inner.scale.set(.7, 1.5, .65);
  const g = new THREE.Group(); g.add(crystal, inner); g.rotation.z = .08; g.scale.setScalar(.84); scene.add(shadowed(g));
  return (t: number, mx: number) => { g.rotation.y = t * .28 + mx * .3; g.position.y = Math.sin(t * .8) * .14; };
}

function buildTubes(scene: THREE.Scene) {
  lights(scene, true);
  const group = new THREE.Group(); scene.add(group);
  const make = (x: number, y: number, flip: boolean) => {
    const g = new THREE.Group();
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 4.4, 64, 1, true), glass("#dfe9ef", .08));
    g.add(tube);
    [-2.2, 2.2].forEach((yy) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, .035, 10, 64), chrome());
      rim.rotation.x = Math.PI / 2; rim.position.y = yy; g.add(rim);
    });
    const ball = sphere(.88, matte("#d8d8d8", .88), 0, flip ? -1.15 : 1.1, 0); g.add(ball);
    g.position.set(x, y, 0); g.rotation.z = -.52; group.add(g); return { g, ball, flip };
  };
  const tubes = [make(-1.65, 1.7, false), make(1.8, -1.8, true)];
  return (t: number, mx: number) => {
    group.rotation.y = mx * .18;
    tubes.forEach(({ ball, flip }, i) => { ball.position.y = (flip ? -1.05 : 1.05) + Math.sin(t * .9 + i * 2.4) * .28; });
  };
}

function buildFooter(scene: THREE.Scene) {
  scene.background = new THREE.Color("#000000"); lights(scene, true);
  const group = new THREE.Group(); scene.add(group);
  const mat = new THREE.MeshPhysicalMaterial({ color: "#333333", roughness: .28, metalness: .08, clearcoat: .75, clearcoatRoughness: .18, envMapIntensity: 1.25 });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.5, .24, 420, 32, 2, 3), mat);
  knot.scale.set(.9, .76, .7); group.add(knot);
  const curve = (pts: number[][]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  [
    [[-9, .4, -.4], [-5, .8, .2], [-2.4, .25, .5], [0, .7, -.3], [3, .2, .4], [6, .7, 0], [9, .35, -.3]],
    [[-9, -.7, .2], [-5.5, -1.1, -.3], [-2.5, -.55, .4], [.5, -1, -.4], [3.5, -.5, .3], [6.5, -1, 0], [9, -.65, .2]],
    [[-9, -.05, -.7], [-4, -.35, .1], [0, .05, -.6], [4, -.25, .1], [9, 0, -.5]],
  ].forEach((pts) => group.add(new THREE.Mesh(new THREE.TubeGeometry(curve(pts), 220, .2, 24), mat)));
  shadowed(group);
  return (t: number, mx: number, my: number) => {
    knot.rotation.z = Math.sin(t * .16) * .16;
    knot.rotation.y = Math.sin(t * .22) * .28 + mx * .22;
    knot.rotation.x = Math.cos(t * .18) * .12 + my * .12;
    group.position.y = Math.sin(t * .5) * .08;
  };
}

/* ---------- Postcards ---------- */
function screenPlane(w: number, h: number, tex: THREE.Texture, z = .16) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  m.position.z = z; return m;
}
function buildPostMobile(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group(); scene.add(group);
  const phone = new THREE.Group();
  phone.add(new THREE.Mesh(new RoundedBoxGeometry(3.15, 6.5, .32, 8, .38), glossy("#111111", .22)));
  phone.add(screenPlane(2.92, 6.24, texture(512, 1080, (c) => {
    rr(c, 0, 0, 512, 1080, 58, "#151515");
    rr(c, 18, 18, 476, 230, 46, "#a9c51f");
    c.fillStyle = "rgba(70,90,0,.45)";
    for (let x = 45; x < 490; x += 34) for (let y = 45; y < 235; y += 34) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
    c.beginPath(); c.arc(256, 255, 82, 0, 7); c.fillStyle = "#191919"; c.fill();
    c.beginPath(); c.arc(232, 228, 34, 0, 7); c.fillStyle = "#2c2c2c"; c.fill();
    c.beginPath(); c.ellipse(266, 292, 52, 34, 0, 0, 7); c.fillStyle = "#282828"; c.fill();
    lines(c, 120, 385, [280, 190], "#2b2b2b", 42);
    [42, 268].forEach((x, i) => {
      rr(c, x, 490, 202, 130, 24, "#1d1d1d");
      c.strokeStyle = "#d9f54f"; c.lineWidth = 7; c.beginPath();
      if (!i) { c.arc(x + 52, 535, 18, 0, 7); c.moveTo(x + 22, 592); c.quadraticCurveTo(x + 52, 555, x + 84, 592); }
      else { c.moveTo(x + 52, 590); c.bezierCurveTo(x + 5, 550, x + 25, 505, x + 52, 532); c.bezierCurveTo(x + 82, 505, x + 102, 550, x + 52, 590); }
      c.stroke(); lines(c, x + 112, 525, [62, 48], "#333", 30);
    });
    rr(c, 42, 670, 428, 54, 27, "#222");
    rr(c, 42, 765, 428, 285, 34, "#1b1b1b");
    c.beginPath(); c.arc(256, 920, 112, 0, 7); c.fillStyle = "#333"; c.fill();
    c.beginPath(); c.moveTo(256, 920); c.arc(256, 920, 112, -.4, 1.5); c.closePath(); c.fillStyle = "#cde94a"; c.fill();
    c.beginPath(); c.arc(256, 920, 42, 0, 7); c.fillStyle = "#151515"; c.fill();
  }), .2));
  phone.position.set(1.45, -1.55, 0); phone.rotation.set(-.08, -.22, -.26); group.add(shadowed(phone));
  const discs = [[-2.4, -1.5, .7, .62], [-.8, -2.5, 1, .78], [2.5, 1.7, .2, .48]].map(([x, y, z, r]) => {
    const d = new THREE.Mesh(new THREE.TorusGeometry(r, .16, 24, 72), glass("#a9c8ff", .38));
    d.position.set(x, y, z); d.rotation.set(1.05, .25, -.35); group.add(d); return { mesh: d, baseY: y };
  });
  return (t: number) => {
    phone.position.y = -1.55 + Math.sin(t * .8) * .1; phone.rotation.y = -.22 + Math.sin(t * .4) * .06;
    discs.forEach((d, i) => { d.mesh.position.y = d.baseY + Math.sin(t * 1.2 + i * 2) * .12; d.mesh.rotation.z = -.35 + t * .15; });
  };
}

function buildPostFrontend(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group(); scene.add(group);
  const monitor = new THREE.Group();
  monitor.add(new THREE.Mesh(new RoundedBoxGeometry(5.8, 3.8, .3, 8, .3), glossy("#151515", .24)));
  monitor.add(screenPlane(5.55, 3.55, texture(900, 580, (c) => {
    rr(c, 0, 0, 900, 580, 42, "#1a1a1a");
    c.fillStyle = "#262626"; c.beginPath(); c.ellipse(180, 650, 430, 230, 0, 0, 7); c.fill();
    c.fillStyle = "#222"; c.beginPath(); c.ellipse(760, 660, 430, 250, 0, 0, 7); c.fill();
    lines(c, 55, 48, [70], "#333"); lines(c, 650, 48, [55, 55], "#2c2c2c", 0);
    lines(c, 500, 190, [300, 220], "#2c2c2c", 58);
    c.beginPath(); c.arc(650, 390, 72, 0, 7); c.fillStyle = "#242424"; c.fill();
    c.beginPath(); c.moveTo(632, 362); c.lineTo(632, 420); c.lineTo(682, 391); c.closePath(); c.fillStyle = "#d9f54f"; c.fill();
  }), .19));
  const stand = new THREE.Mesh(new RoundedBoxGeometry(.9, 1.7, .28, 4, .08), matte("#111", .5));
  stand.position.set(.7, -2.55, -.25); monitor.add(stand);
  monitor.position.set(1.8, -1.25, 0); monitor.rotation.set(-.04, -.24, .035); group.add(shadowed(monitor));
  const tile = (x: number, y: number, kind: string) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.25, .18, 6, .16), glossy("#cde94a", .28)));
    g.add(screenPlane(1.1, 1.1, texture(240, 240, (c) => {
      c.clearRect(0, 0, 240, 240); c.strokeStyle = "rgba(90,115,0,.75)"; c.lineWidth = 9; c.lineCap = "round";
      if (kind === "user") { c.beginPath(); c.arc(120, 88, 34, 0, 7); c.stroke(); c.beginPath(); c.arc(120, 190, 62, Math.PI, 0); c.stroke(); c.fillStyle = "#7da312"; [92, 120, 148].forEach((x) => { c.beginPath(); c.arc(x, 212, 6, 0, 7); c.fill(); }); }
      else { c.strokeRect(48, 48, 144, 144); c.beginPath(); c.arc(88, 88, 15, 0, 7); c.stroke(); c.beginPath(); c.moveTo(48, 192); c.lineTo(112, 112); c.lineTo(150, 155); c.lineTo(178, 125); c.lineTo(192, 192); c.stroke(); }
    }), .11));
    g.position.set(x, y, 1); g.rotation.set(-.08, -.18, .06); group.add(shadowed(g)); return g;
  };
  const tiles = [
    { mesh: tile(3.15, .85, "user"), baseY: .85 },
    { mesh: tile(-.65, -1.7, "image"), baseY: -1.7 },
  ];
  const ball = sphere(.55, chrome(), -2.5, -1.2, .5); group.add(ball);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .14, 64), chrome());
  disc.position.set(-1.5, .15, .4); disc.rotation.set(1.15, 0, -.25); group.add(disc);
  const gear = new THREE.Group();
  gear.add(new THREE.Mesh(new THREE.TorusGeometry(.62, .18, 12, 40), matte("#777", .45)));
  for (let i = 0; i < 10; i++) { const tooth = new THREE.Mesh(new THREE.BoxGeometry(.22, .3, .18), matte("#777", .45)); const a = i / 10 * Math.PI * 2; tooth.position.set(Math.cos(a) * .78, Math.sin(a) * .78, 0); tooth.rotation.z = a; gear.add(tooth); }
  gear.position.set(-1.15, -2.8, -.2); group.add(gear);
  return (t: number) => { tiles.forEach((x, i) => { x.mesh.position.y = x.baseY + Math.sin(t * 1.1 + i * 2.4) * .1; }); gear.rotation.z = t * .18; disc.rotation.z = -.25 + Math.sin(t * .7) * .15; };
}

function dashboardTexture(front: boolean) {
  return texture(900, 580, (c) => {
    rr(c, 0, 0, 900, 580, 38, "#191919");
    c.fillStyle = "#555"; [45, 85, 125].forEach((x) => { c.beginPath(); c.arc(x, 42, 9, 0, 7); c.fill(); });
    if (!front) {
      for (let y = 100; y < 540; y += 62) for (let x = 45; x < 850; x += 190) rr(c, x, y, 130 + ((x + y) % 3) * 18, 24, 12, (x + y) % 4 === 0 ? "#d9f54f" : "#303030");
      return;
    }
    rr(c, 180, 28, 660, 28, 14, "#292929");
    lines(c, 45, 105, [300, 260, 290], "#333", 52);
    [[500, 180], [710, 180]].forEach(([x, y], i) => {
      c.beginPath(); c.arc(x, y, 82, 0, 7); c.fillStyle = "#383838"; c.fill();
      c.beginPath(); c.moveTo(x, y); c.arc(x, y, 82, -1.5, .45); c.closePath(); c.fillStyle = "#d9f54f"; c.fill();
      if (i) { c.beginPath(); c.arc(x, y, 46, 0, 7); c.fillStyle = "#191919"; c.fill(); }
    });
    rr(c, 45, 300, 330, 235, 24, "#222");
    [70, 130, 95, 165, 120, 190, 145].forEach((h, i) => rr(c, 82 + i * 40, 505 - h, 13, h, 7, "#d9f54f"));
    rr(c, 410, 300, 445, 235, 24, "#242424");
    c.beginPath(); c.moveTo(410, 535); c.bezierCurveTo(540, 390, 650, 555, 855, 430); c.lineTo(855, 535); c.closePath(); c.fillStyle = "#b9dc25"; c.fill();
  });
}
function buildPostQa(scene: THREE.Scene) {
  lights(scene);
  const group = new THREE.Group(); scene.add(group);
  const dash = (front: boolean, x: number, y: number, z: number, r: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(5.6, 3.65, .22, 7, .24), glossy("#151515", .28)));
    g.add(screenPlane(5.42, 3.48, dashboardTexture(front), .15));
    g.position.set(x, y, z); g.rotation.set(-.06, -.18, r); group.add(shadowed(g)); return g;
  };
  const back = dash(false, 1.9, -.55, -.7, .02);
  const front = dash(true, .55, -2.25, .35, -.045);
  const cube = new THREE.Group();
  [-0.42, .42].forEach((x, i) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(.82, .82, .82, 5, .1), new THREE.MeshPhysicalMaterial({ color: i ? "#5b8cff" : "#a9e6a0", roughness: .08, transparent: true, opacity: .82, clearcoat: 1 }));
    m.position.x = x; cube.add(m);
    const label = screenPlane(.72, .72, texture(180, 180, (c) => { c.fillStyle = "#17210f"; c.font = "700 105px Inter Tight, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(i ? "B" : "A", 90, 95); }), .43);
    label.position.x = x; cube.add(label);
  });
  cube.position.set(-.25, -.65, 1.25); cube.rotation.set(-.15, -.25, -.08); group.add(shadowed(cube));
  const coins = [[-2.7, -1.6, .62], [-1.7, .35, .48]].map(([x, y, r], i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .14, 64), glossy(i ? "#6f9410" : "#7db31a", .18));
    m.position.set(x, y, .8); m.rotation.set(1.15, .2, -.3); group.add(m); return m;
  });
  return (t: number) => { front.position.y = -2.25 + Math.sin(t * .8) * .08; back.position.y = -.55 + Math.cos(t * .7) * .06; cube.rotation.y = -.25 + Math.sin(t * .7) * .22; coins.forEach((c, i) => { c.rotation.z += .003 + i * .001; }); };
}

function buildPostBackend(scene: THREE.Scene) {
  lights(scene, true);
  const group = new THREE.Group(); scene.add(group);
  const server = new THREE.Group();
  server.add(new THREE.Mesh(new RoundedBoxGeometry(4.2, 6.2, 1.5, 6, .16), glossy("#151515", .3)));
  const glow = new THREE.Mesh(new THREE.BoxGeometry(.12, 5.7, 1.25), new THREE.MeshBasicMaterial({ color: "#cde94a" }));
  glow.position.x = 2.08; server.add(glow);
  server.add(screenPlane(3.85, 5.85, texture(640, 960, (c) => {
    rr(c, 0, 0, 640, 960, 24, "#101010");
    const grad = c.createLinearGradient(0, 0, 640, 0); grad.addColorStop(0, "rgba(205,233,74,.05)"); grad.addColorStop(1, "rgba(205,233,74,.5)"); c.fillStyle = grad; c.fillRect(0, 0, 640, 960);
    for (let i = 0; i < 7; i++) {
      const y = 42 + i * 128; rr(c, 34, y, 572, 102, 12, "#202020");
      c.fillStyle = "#e0fd60"; [70, 105, 140].forEach((x) => { c.beginPath(); c.arc(x, y + 51, 9, 0, 7); c.fill(); });
      c.fillStyle = "rgba(255,255,255,.28)";
      for (let x = 300; x < 575; x += 18) for (let yy = y + 24; yy < y + 86; yy += 16) { c.beginPath(); c.arc(x, yy, 3, 0, 7); c.fill(); }
    }
  }), .78));
  server.position.set(1.75, -1.7, 0); server.rotation.y = -.32; group.add(shadowed(server));
  const chip = (label: string, x: number, y: number, r: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new RoundedBoxGeometry(1.35, .95, .18, 5, .12), matte("#17172a", .42)));
    g.add(screenPlane(1.2, .8, texture(300, 200, (c) => { c.fillStyle = "#e0fd60"; c.font = "700 82px Inter Tight, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, 150, 104); }), .11));
    g.position.set(x, y, 1); g.rotation.set(-.15, -.25, r); group.add(shadowed(g)); return g;
  };
  const chips = [
    { mesh: chip("AI", -2.35, -1.5, .48), baseY: -1.5 },
    { mesh: chip("</>", 2.2, 1.65, -.2), baseY: 1.65 },
  ];
  const cloud = new THREE.Group();
  const cloudMat = glass("#aeb8ff", .34);
  [[0, 0, .62], [-.55, -.12, .45], [.55, -.14, .48], [.1, .28, .5]].forEach(([x, y, r]) => cloud.add(sphere(r, cloudMat, x, y, 0)));
  cloud.position.set(-.55, -3.15, 1.1); group.add(cloud);
  const point = new THREE.PointLight("#cde94a", 28, 12); point.position.set(3.5, -1, 2.5); scene.add(point);
  return (t: number) => { chips.forEach((c, i) => { c.mesh.position.y = c.baseY + Math.sin(t * 1.1 + i * 2.5) * .1; c.mesh.rotation.y = -.25 + Math.sin(t * .6 + i) * .16; }); cloud.position.x = -.55 + Math.sin(t * .5) * .18; };
}

const BUILDERS: Record<ThreeType, (s: THREE.Scene) => (t: number, mx: number, my: number) => void> = {
  liquid: buildLiquid, torus: buildTorus,
  "cluster-mono": (s) => buildCluster(s, false), "cluster-lime": (s) => buildCluster(s, true),
  brand: buildBrand, heart: buildHeart, crystal: buildCrystal, tubes: buildTubes, footer: buildFooter,
  "post-mobile": buildPostMobile, "post-frontend": buildPostFrontend, "post-qa": buildPostQa, "post-backend": buildPostBackend,
};

interface TargetState {
  visible: boolean;
  w: number;
  h: number;
}
interface Entry {
  renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera;
  update: (t: number, mx: number, my: number) => void;
  targets: Map<HTMLCanvasElement, TargetState>;
}
const entries = new Map<ThreeType, Entry>();
let mouseX = 0, mouseY = 0, looping = false;

function getEntry(type: ThreeType) {
  const existing = entries.get(type); if (existing) return existing;
  const [w, h] = SIZES[type];
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: "high-performance" });
  renderer.setSize(w, h, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  scene.environment = pmrem.fromScene(roomEnv, .04).texture;
  scene.environmentIntensity = .34;
  roomEnv.dispose();
  pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(type === "brand" || type === "footer" ? 34 : 36, w / h, .1, 100);
  camera.position.set(0, 0, type.startsWith("post-") ? 15.2 : type === "brand" ? 15 : type === "footer" ? 12.5 : type === "liquid" || type === "heart" ? 9.5 : 10.5);
  const update = BUILDERS[type](scene);
  const entry: Entry = { renderer, scene, camera, update, targets: new Map() };
  entries.set(type, entry); return entry;
}

function loop() {
  requestAnimationFrame(loop);
  if (document.hidden) return;
  const t = performance.now() / 1000;
  entries.forEach((entry) => {
    const visible = [...entry.targets.entries()].filter(([, state]) => state.visible && state.w > 0 && state.h > 0);
    if (!visible.length) return;
    entry.update(t, mouseX, mouseY);
    entry.renderer.render(entry.scene, entry.camera);
    const src = entry.renderer.domElement;
    visible.forEach(([canvas, state]) => {
      const dpr = Math.min(1.5, devicePixelRatio || 1);
      const w = Math.round(state.w * dpr), h = Math.round(state.h * dpr);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const c = canvas.getContext("2d"); if (!c) return;
      c.clearRect(0, 0, w, h);
      const scale = Math.max(w / src.width, h / src.height);
      const dw = src.width * scale, dh = src.height * scale;
      c.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
    });
  });
}

export function ThreeCanvas({ type, className = "" }: { type: ThreeType; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    let entry: Entry;
    try { entry = getEntry(type); } catch { return; }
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
    const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; }, { rootMargin: "180px" });
    io.observe(canvas);
    if (!looping) {
      looping = true;
      addEventListener("mousemove", (e) => { mouseX = e.clientX / innerWidth * 2 - 1; mouseY = e.clientY / innerHeight * 2 - 1; }, { passive: true });
      loop();
    }
    return () => { ro.disconnect(); io.disconnect(); entry.targets.delete(canvas); };
  }, [type]);
  return <canvas ref={ref} className={`three-canvas ${className}`} aria-hidden="true" />;
}
