import * as THREE from 'three';
import { foilTexture, solarTexture, earthTexture, cloudTexture, moonTexture, bandTexture, ringTexture } from './textures.js';

// Procedural, stylised 3D models of NASA spacecraft built from three.js primitives.
// Every model is centred and roughly 4–5 units across. Parts are tagged with
// `userData.part` so hotspots can highlight them.

// ---------------------------------------------------------------- materials
const materials = () => {
  const foil = foilTexture();
  return {
    gold: new THREE.MeshStandardMaterial({ color: 0xd2a13a, metalness: 1, roughness: 0.32, bumpMap: foil, bumpScale: 0.6 }),
    silverFoil: new THREE.MeshStandardMaterial({ color: 0xd8dde5, metalness: 1, roughness: 0.28, bumpMap: foil, bumpScale: 0.4 }),
    silver: new THREE.MeshStandardMaterial({ color: 0xc9ced8, metalness: 0.9, roughness: 0.25 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf1f4f8, metalness: 0.05, roughness: 0.55 }),
    grey: new THREE.MeshStandardMaterial({ color: 0x8d96a6, metalness: 0.7, roughness: 0.35 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a303c, metalness: 0.6, roughness: 0.45 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0c0f15, metalness: 0.3, roughness: 0.7 }),
    solar: new THREE.MeshStandardMaterial({ map: solarTexture(), metalness: 0.55, roughness: 0.3, side: THREE.DoubleSide }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb46a32, metalness: 0.9, roughness: 0.35 }),
    orange: new THREE.MeshStandardMaterial({ color: 0xc8692c, metalness: 0.1, roughness: 0.75 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0a1a2e, metalness: 1, roughness: 0.05, emissive: 0x0a3a6a, emissiveIntensity: 0.6 }),
    lens: new THREE.MeshStandardMaterial({ color: 0x45dfff, emissive: 0x45dfff, emissiveIntensity: 0.9 }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xffc65a, metalness: 1, roughness: 0.12 }),
    shield: new THREE.MeshStandardMaterial({ color: 0xcdb8ec, metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide }),
  };
};

// ---------------------------------------------------------------- helpers
const add = (parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  if (scale) m.scale.set(...scale);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
};

const strut = (parent, a, b, r, mat) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  parent.add(m);
  return m;
};

// Parabolic dish opening towards +Y.
const dishGeo = (radius, depth, seg = 48) => {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const r = (i / 24) * radius;
    pts.push(new THREE.Vector2(r, (r * r * depth) / (radius * radius)));
  }
  return new THREE.LatheGeometry(pts, seg);
};

const tag = (obj, part) => {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.material = o.material.clone();
      o.userData.part = part;
    }
  });
  obj.userData.part = part;
  return obj;
};

const group = (parent, part) => {
  const g = new THREE.Group();
  parent.add(g);
  if (part) g.userData.part = part;
  return g;
};

const rtg = (parent, pos, rot, M, len = 0.55, r = 0.14) => {
  const g = group(parent);
  add(g, new THREE.CylinderGeometry(r, r, len, 16), M.dark);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    add(g, new THREE.BoxGeometry(0.02, len * 0.95, r * 1.2), M.grey, [Math.cos(a) * r * 1.3, 0, Math.sin(a) * r * 1.3], [0, -a, 0]);
  }
  g.position.set(...pos);
  g.rotation.set(...rot);
  return g;
};

// ---------------------------------------------------------------- VOYAGER
const voyager = () => {
  const M = materials();
  const g = new THREE.Group();

  const ant = group(g, 'antenna');
  add(ant, dishGeo(1.85, 0.42), new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.45, metalness: 0.1, side: THREE.DoubleSide }), [0, 0, 0.3], [Math.PI / 2, 0, 0]);
  [0, 2.1, 4.2].forEach((a) => strut(ant, [Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0.7], [0, 0, 1.3], 0.015, M.grey));
  add(ant, new THREE.CylinderGeometry(0.16, 0.1, 0.12, 20), M.silver, [0, 0, 1.32], [Math.PI / 2, 0, 0]);
  tag(ant, 'antenna');

  const bus = group(g);
  add(bus, new THREE.CylinderGeometry(0.75, 0.75, 0.45, 10), M.dark, [0, 0, -0.05], [Math.PI / 2, 0, 0]);
  add(bus, new THREE.CylinderGeometry(0.76, 0.76, 0.12, 10), M.gold, [0, 0, -0.32], [Math.PI / 2, 0, 0]);
  add(bus, new THREE.SphereGeometry(0.42, 24, 16), M.silver, [0, 0, -0.45]);
  const rec = group(g, 'record');
  add(rec, new THREE.CylinderGeometry(0.22, 0.22, 0.03, 32), M.mirror, [0.77, 0, -0.05], [0, 0, Math.PI / 2]);
  tag(rec, 'record');

  const power = group(g, 'power');
  strut(power, [-0.7, 0, -0.1], [-2.5, -0.3, -0.1], 0.03, M.grey);
  [-1.55, -1.95, -2.35].forEach((x) => rtg(power, [x, -0.3 * ((-x - 0.7) / 1.8), -0.1], [0, 0, Math.PI / 2 + 0.16], M, 0.36, 0.13));
  tag(power, 'power');

  const sci = group(g, 'instruments');
  strut(sci, [0.7, 0, -0.1], [2.25, 0.25, -0.1], 0.03, M.grey);
  add(sci, new THREE.BoxGeometry(0.45, 0.35, 0.4), M.gold, [2.3, 0.25, -0.1]);
  add(sci, new THREE.CylinderGeometry(0.09, 0.09, 0.45, 16), M.silver, [2.42, 0.25, 0.25], [Math.PI / 2, 0, 0]);
  add(sci, new THREE.CylinderGeometry(0.06, 0.06, 0.35, 16), M.silver, [2.2, 0.4, 0.22], [Math.PI / 2, 0, 0]);
  add(sci, new THREE.CircleGeometry(0.07, 16), M.lens, [2.42, 0.25, 0.48]);
  tag(sci, 'instruments');

  const mag = group(g, 'magnetometer');
  strut(mag, [0.1, -0.5, -0.2], [1.05, -2.7, -0.3], 0.025, M.grey);
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    add(mag, new THREE.TorusGeometry(0.06, 0.008, 6, 12), M.grey, [0.1 + 0.95 * t, -0.5 - 2.2 * t, -0.2 - 0.1 * t], [Math.PI / 2, 0, 0]);
  }
  add(mag, new THREE.BoxGeometry(0.12, 0.12, 0.12), M.gold, [1.05, -2.7, -0.3]);
  tag(mag, 'magnetometer');

  strut(g, [0.2, 0.55, -0.25], [-1.9, 2.4, -0.4], 0.008, M.grey);
  strut(g, [0.2, 0.55, -0.25], [1.4, 2.6, -0.4], 0.008, M.grey);
  return g;
};

// ---------------------------------------------------------------- HUBBLE
const hubble = () => {
  const M = materials();
  const g = new THREE.Group();

  const tube = group(g, 'mirror');
  add(tube, new THREE.CylinderGeometry(0.72, 0.72, 3.0, 40), M.silverFoil, [0.3, 0, 0], [0, 0, Math.PI / 2]);
  add(tube, new THREE.TorusGeometry(0.72, 0.04, 8, 40), M.grey, [1.8, 0, 0], [0, Math.PI / 2, 0]);
  add(tube, new THREE.CircleGeometry(0.7, 40), M.black, [1.79, 0, 0], [0, Math.PI / 2, 0]);
  add(tube, new THREE.CircleGeometry(0.22, 24), M.mirror, [1.2, 0, 0], [0, Math.PI / 2, 0]);
  tag(tube, 'mirror');

  const door = group(g, 'door');
  add(door, new THREE.CylinderGeometry(0.74, 0.74, 0.05, 40), M.silver, [0.74, 0, 0]);
  door.position.set(1.82, 0.72, 0);
  door.rotation.set(0, 0, 0.45);
  tag(door, 'door');

  const aft = group(g, 'instruments');
  add(aft, new THREE.CylinderGeometry(0.78, 0.78, 1.3, 40), M.silver, [-1.85, 0, 0], [0, 0, Math.PI / 2]);
  add(aft, new THREE.CylinderGeometry(0.6, 0.78, 0.25, 40), M.grey, [-2.62, 0, 0], [0, 0, Math.PI / 2]);
  for (let i = 0; i < 4; i++) add(aft, new THREE.BoxGeometry(0.3, 0.02, 0.25), M.dark, [-1.85 + (i - 1.5) * 0.3, 0.79, 0]);
  tag(aft, 'instruments');

  const solar = group(g, 'solar');
  [-1, 1].forEach((s) => {
    strut(solar, [-0.9, 0, s * 0.72], [-0.9, 0, s * 1.15], 0.04, M.grey);
    const p = add(solar, new THREE.BoxGeometry(2.5, 0.025, 0.8), M.solar, [-0.9, 0, s * 1.6], [s * 0.5, 0, 0]);
    p.material = M.solar;
    add(solar, new THREE.CylinderGeometry(0.035, 0.035, 2.6, 8), M.grey, [-0.9, 0, s * 1.6], [0, 0, Math.PI / 2]);
  });
  tag(solar, 'solar');

  const ant = group(g, 'antenna');
  [-1, 1].forEach((s) => {
    strut(ant, [-0.6, s * 0.72, 0], [-0.6, s * 1.4, 0], 0.025, M.grey);
    add(ant, dishGeo(0.32, 0.1), new THREE.MeshStandardMaterial({ color: 0xe8ecf2, side: THREE.DoubleSide, roughness: 0.4 }), [-0.6, s * 1.4, 0], [0, 0, s > 0 ? 0 : Math.PI]);
  });
  tag(ant, 'antenna');
  return g;
};

// ---------------------------------------------------------------- SPACE SHUTTLE ORBITER
const orbiterBody = (M) => {
  const g = new THREE.Group();
  const bay = group(g, 'payload');
  add(bay, new THREE.CylinderGeometry(0.44, 0.44, 3.0, 32), M.white, [-0.1, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1.12]);
  add(bay, new THREE.BoxGeometry(2.7, 0.012, 0.012), M.dark, [-0.15, 0.44, 0]);
  [-0.15, 0.15].forEach((z) => add(bay, new THREE.BoxGeometry(2.7, 0.01, 0.01), M.grey, [-0.15, 0.43, z]));
  tag(bay, 'payload');

  const nose = group(g, 'cockpit');
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const y = (i / 20) * 1.1;
    pts.push(new THREE.Vector2(0.44 * Math.sqrt(1 - Math.pow(y / 1.1, 2.2)), y));
  }
  add(nose, new THREE.LatheGeometry(pts, 32), M.white, [1.4, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 1.12]);
  add(nose, new THREE.SphereGeometry(0.16, 16, 12), M.black, [2.42, -0.04, 0], [0, 0, 0], [0.8, 0.8, 1]);
  [-0.16, 0, 0.16].forEach((z) => add(nose, new THREE.BoxGeometry(0.16, 0.06, 0.12), M.glass, [1.62, 0.33, z], [0, 0, -0.5]));
  tag(nose, 'cockpit');

  const wings = group(g, 'wings');
  const s = new THREE.Shape();
  [[1.1, 0.42], [0.1, 0.72], [-1.15, 1.8], [-1.65, 1.8], [-1.65, -1.8], [-1.15, -1.8], [0.1, -0.72], [1.1, -0.42]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  add(wings, new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }), M.white, [0, -0.22, 0], [Math.PI / 2, 0, 0]);
  tag(wings, 'wings');

  const tiles = group(g, 'heatshield');
  add(tiles, new THREE.ShapeGeometry(s), M.black, [0, -0.335, 0], [Math.PI / 2, 0, 0]);
  add(tiles, new THREE.BoxGeometry(3.6, 0.05, 0.75), M.black, [0.2, -0.36, 0]);
  tag(tiles, 'heatshield');

  const tail = new THREE.Shape();
  [[-1.65, 0], [-0.95, 0], [-1.45, 1.25], [-1.8, 1.25]].forEach(([x, y], i) => (i ? tail.lineTo(x, y) : tail.moveTo(x, y)));
  add(g, new THREE.ExtrudeGeometry(tail, { depth: 0.07, bevelEnabled: false }), M.white, [0, 0.35, -0.035]);
  [-1, 1].forEach((z) => add(g, new THREE.CapsuleGeometry(0.13, 0.55, 6, 12), M.white, [-1.35, 0.32, z * 0.32], [0, 0, Math.PI / 2]));

  const eng = group(g, 'engines');
  [[0.18, 0], [-0.12, -0.2], [-0.12, 0.2]].forEach(([y, z]) =>
    add(eng, new THREE.CylinderGeometry(0.09, 0.17, 0.32, 20, 1, true), M.grey, [-1.75, y, z], [0, 0, Math.PI / 2])
  );
  add(eng, new THREE.CylinderGeometry(0.42, 0.42, 0.1, 24), M.dark, [-1.6, 0, 0], [0, 0, Math.PI / 2]);
  tag(eng, 'engines');
  return g;
};

const shuttle = () => orbiterBody(materials());

const shuttleStack = () => {
  const M = materials();
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.46, 0.46, 3.6, 32), M.orange, [0, 0, 0]);
  const ogive = [];
  for (let i = 0; i <= 16; i++) {
    const y = (i / 16) * 0.9;
    ogive.push(new THREE.Vector2(0.46 * Math.cos((y / 0.9) * (Math.PI / 2)), y));
  }
  add(g, new THREE.LatheGeometry(ogive, 32), M.orange, [0, 1.8, 0]);
  [-1, 1].forEach((s) => {
    add(g, new THREE.CylinderGeometry(0.18, 0.18, 3.5, 24), M.white, [s * 0.66, -0.1, 0]);
    add(g, new THREE.ConeGeometry(0.18, 0.45, 24), M.white, [s * 0.66, 1.88, 0]);
    add(g, new THREE.CylinderGeometry(0.15, 0.24, 0.3, 24, 1, true), M.grey, [s * 0.66, -2.0, 0]);
  });
  const orb = orbiterBody(M);
  orb.scale.setScalar(0.82);
  orb.rotation.set(0, Math.PI / 2, Math.PI / 2);
  orb.position.set(0, -0.15, 0.85);
  g.add(orb);
  g.userData.flameOrigins = [[-0.66, -2.2, 0], [0.66, -2.2, 0], [0, -1.75, 1.0]];
  return g;
};

// ---------------------------------------------------------------- APOLLO LUNAR MODULE
const lunarModule = () => {
  const M = materials();
  const g = new THREE.Group();

  const descent = group(g);
  add(descent, new THREE.CylinderGeometry(0.95, 0.95, 0.75, 8), M.gold, [0, 0, 0], [0, Math.PI / 8, 0]);
  add(descent, new THREE.CylinderGeometry(0.9, 0.9, 0.06, 8), M.black, [0, -0.4, 0], [0, Math.PI / 8, 0]);

  const engine = group(g, 'engine');
  add(engine, new THREE.CylinderGeometry(0.22, 0.42, 0.38, 24, 1, true), M.grey, [0, -0.6, 0]);
  tag(engine, 'engine');

  const legs = group(g, 'legs');
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a) => {
    const dx = Math.sin(a), dz = Math.cos(a);
    strut(legs, [dx * 0.85, 0.25, dz * 0.85], [dx * 1.6, -0.95, dz * 1.6], 0.04, M.gold);
    strut(legs, [dx * 0.9, -0.3, dz * 0.9], [dx * 1.45, -0.72, dz * 1.45], 0.025, M.silver);
    add(legs, new THREE.CylinderGeometry(0.24, 0.2, 0.06, 20), M.silver, [dx * 1.62, -1.0, dz * 1.62]);
  });
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    add(legs, new THREE.BoxGeometry(0.3, 0.025, 0.04), M.silver, [0, 0.15 - t * 1.0, 0.92 + t * 0.6]);
  }
  tag(legs, 'legs');

  const cabin = group(g, 'cabin');
  const asc = add(cabin, new THREE.CylinderGeometry(0.62, 0.68, 0.85, 6), new THREE.MeshStandardMaterial({ color: 0xb9bec7, metalness: 0.7, roughness: 0.4, flatShading: true }), [0, 0.85, 0], [0, Math.PI / 6, 0]);
  asc.scale.set(1.1, 1, 0.9);
  add(cabin, new THREE.BoxGeometry(0.8, 0.45, 0.35), M.dark, [0, 0.72, -0.6]);
  [-0.22, 0.22].forEach((x) => add(cabin, new THREE.CircleGeometry(0.13, 3), M.glass, [x, 1.02, 0.555], [0, 0, x > 0 ? Math.PI / 2 : -Math.PI / 6]));
  add(cabin, new THREE.BoxGeometry(0.34, 0.34, 0.06), M.dark, [0, 0.58, 0.56]);
  add(cabin, new THREE.CylinderGeometry(0.2, 0.22, 0.18, 20), M.silver, [0, 1.37, 0]);
  tag(cabin, 'cabin');

  const ant = group(g, 'antenna');
  strut(ant, [0.35, 1.25, -0.25], [0.6, 1.62, -0.35], 0.02, M.grey);
  add(ant, dishGeo(0.2, 0.06), new THREE.MeshStandardMaterial({ color: 0xeeeeee, side: THREE.DoubleSide }), [0.6, 1.62, -0.35], [0.6, 0, -0.3]);
  strut(ant, [-0.2, 1.3, 0.3], [-0.25, 1.62, 0.42], 0.015, M.grey);
  add(ant, dishGeo(0.13, 0.05), new THREE.MeshStandardMaterial({ color: 0xdddddd, side: THREE.DoubleSide }), [-0.25, 1.62, 0.42], [1.1, 0, 0]);
  tag(ant, 'antenna');

  const rcs = group(g, 'thrusters');
  [[0.72, 0.5], [-0.72, 0.5], [0.72, -0.45], [-0.72, -0.45]].forEach(([x, z]) => {
    add(rcs, new THREE.BoxGeometry(0.12, 0.12, 0.12), M.dark, [x, 0.95, z]);
    add(rcs, new THREE.ConeGeometry(0.04, 0.12, 12), M.copper, [x, 1.07, z]);
    add(rcs, new THREE.ConeGeometry(0.04, 0.12, 12), M.copper, [x + Math.sign(x) * 0.1, 0.95, z], [0, 0, -Math.sign(x) * Math.PI / 2]);
  });
  tag(rcs, 'thrusters');
  g.position.y = -0.15;
  return g;
};

// ---------------------------------------------------------------- CURIOSITY / ROVERS
const roverBase = ({ solar = false } = {}) => {
  const M = materials();
  const g = new THREE.Group();

  add(g, new THREE.BoxGeometry(1.6, 0.45, 1.0), M.white, [0, 0.35, 0]);
  add(g, new THREE.BoxGeometry(1.5, 0.05, 0.9), M.gold, [0, 0.6, 0]);
  if (solar) {
    const sp = group(g, 'solar');
    add(sp, new THREE.BoxGeometry(2.2, 0.04, 1.8), M.solar, [-0.1, 0.66, 0]);
    tag(sp, 'solar');
  }

  const wheels = group(g, 'wheels');
  [-0.68, 0, 0.68].forEach((x) =>
    [-1, 1].forEach((s) => {
      add(wheels, new THREE.CylinderGeometry(0.24, 0.24, 0.2, 24), M.grey, [x, -0.25, s * 0.74], [Math.PI / 2, 0, 0]);
      add(wheels, new THREE.CylinderGeometry(0.1, 0.1, 0.22, 12), M.dark, [x, -0.25, s * 0.74], [Math.PI / 2, 0, 0]);
    })
  );
  [-1, 1].forEach((s) => {
    strut(wheels, [0, 0.2, s * 0.6], [0.68, -0.18, s * 0.72], 0.035, M.silver);
    strut(wheels, [0, 0.2, s * 0.6], [-0.35, 0.0, s * 0.68], 0.035, M.silver);
    strut(wheels, [-0.35, 0.0, s * 0.68], [-0.68, -0.18, s * 0.72], 0.035, M.silver);
    strut(wheels, [-0.35, 0.0, s * 0.68], [0, -0.18, s * 0.72], 0.035, M.silver);
  });
  tag(wheels, 'wheels');

  const mast = group(g, 'mast');
  add(mast, new THREE.CylinderGeometry(0.05, 0.06, 1.1, 12), M.silver, [0.6, 1.1, 0.3]);
  add(mast, new THREE.BoxGeometry(0.28, 0.24, 0.45), M.white, [0.62, 1.72, 0.3]);
  add(mast, new THREE.CylinderGeometry(0.08, 0.08, 0.06, 20), M.glass, [0.78, 1.74, 0.38], [0, 0, Math.PI / 2]);
  [0.16, 0.24].forEach((z) => add(mast, new THREE.CylinderGeometry(0.035, 0.035, 0.06, 12), M.glass, [0.78, 1.68, z], [0, 0, Math.PI / 2]));
  tag(mast, 'mast');

  const arm = group(g, 'arm');
  strut(arm, [0.8, 0.4, -0.25], [1.3, 0.48, -0.3], 0.04, M.silver);
  strut(arm, [1.3, 0.48, -0.3], [1.45, 0.02, -0.15], 0.035, M.silver);
  add(arm, new THREE.CylinderGeometry(0.13, 0.13, 0.18, 6), M.grey, [1.45, -0.05, -0.15]);
  add(arm, new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), M.copper, [1.45, -0.18, -0.15]);
  tag(arm, 'arm');

  return { g, M };
};

const curiosity = () => {
  const { g, M } = roverBase();
  const power = group(g, 'power');
  const r = rtg(power, [-1.0, 0.55, 0], [0, 0, 0.9], M, 0.6, 0.17);
  r.userData.part = 'power';
  tag(power, 'power');
  const ant = group(g, 'antenna');
  add(ant, new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M.grey, [-0.2, 0.7, -0.35]);
  add(ant, new THREE.CylinderGeometry(0.22, 0.22, 0.04, 6), M.white, [-0.2, 0.82, -0.35], [0.5, 0, 0.2]);
  tag(ant, 'antenna');
  return g;
};

const rover = () => {
  const { g } = roverBase({ solar: true });
  g.scale.setScalar(0.9);
  return g;
};

// ---------------------------------------------------------------- CASSINI
const cassini = () => {
  const M = materials();
  const g = new THREE.Group();

  const ant = group(g, 'antenna');
  add(ant, dishGeo(1.3, 0.3), new THREE.MeshStandardMaterial({ color: 0xf3f5f9, roughness: 0.45, side: THREE.DoubleSide }), [0, 1.3, 0]);
  [0, 2.1, 4.2].forEach((a) => strut(ant, [Math.cos(a) * 1.2, 1.56, Math.sin(a) * 1.2], [0, 2.1, 0], 0.015, M.grey));
  add(ant, new THREE.ConeGeometry(0.1, 0.18, 16), M.silver, [0, 2.12, 0]);
  tag(ant, 'antenna');

  add(g, new THREE.CylinderGeometry(0.5, 0.5, 0.6, 12), M.dark, [0, 0.95, 0]);
  add(g, new THREE.CylinderGeometry(0.65, 0.65, 1.45, 24), M.gold, [0, -0.1, 0]);
  add(g, new THREE.CylinderGeometry(0.55, 0.65, 0.25, 24), M.black, [0, -0.95, 0]);

  const eng = group(g, 'engines');
  [-0.2, 0.2].forEach((x) => add(eng, new THREE.CylinderGeometry(0.07, 0.16, 0.35, 20, 1, true), M.grey, [x, -1.25, 0]));
  tag(eng, 'engines');

  const huy = group(g, 'huygens');
  add(huy, new THREE.CylinderGeometry(0.45, 0.45, 0.14, 32), M.gold, [0.78, -0.15, 0], [0, 0, Math.PI / 2]);
  add(huy, new THREE.ConeGeometry(0.42, 0.18, 32), M.silver, [0.94, -0.15, 0], [0, 0, -Math.PI / 2]);
  tag(huy, 'huygens');

  const power = group(g, 'power');
  [[-0.75, 0.35], [0.1, -0.85], [-0.4, -0.65]].forEach(([x, z]) => rtg(power, [x, -0.95, z], [0.3 * Math.sign(z), 0, 0.25], M, 0.6, 0.12));
  tag(power, 'power');

  const mag = group(g, 'magnetometer');
  strut(mag, [-0.4, 0.95, 0], [-2.5, 0.55, -0.4], 0.02, M.grey);
  add(mag, new THREE.BoxGeometry(0.12, 0.12, 0.12), M.gold, [-2.5, 0.55, -0.4]);
  tag(mag, 'magnetometer');
  g.position.y = -0.3;
  return g;
};

// ---------------------------------------------------------------- NEW HORIZONS
const newHorizons = () => {
  const M = materials();
  const g = new THREE.Group();

  const s = new THREE.Shape();
  s.moveTo(-0.9, -0.55);
  s.lineTo(0.9, -0.55);
  s.lineTo(0, 0.95);
  s.closePath();
  add(g, new THREE.ExtrudeGeometry(s, { depth: 0.55, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1 }), M.gold, [0, -0.35, 0], [-Math.PI / 2, 0, 0]);

  const ant = group(g, 'antenna');
  add(ant, dishGeo(1.05, 0.28), new THREE.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.45, side: THREE.DoubleSide }), [0, 0.22, 0]);
  [0, 2.1, 4.2].forEach((a) => strut(ant, [Math.cos(a) * 0.98, 0.48, Math.sin(a) * 0.98], [0, 0.95, 0], 0.012, M.grey));
  add(ant, new THREE.ConeGeometry(0.07, 0.14, 16), M.silver, [0, 0.98, 0]);
  tag(ant, 'antenna');

  const power = group(g, 'power');
  rtg(power, [0, -0.1, -1.45], [Math.PI / 2, 0, 0], M, 0.9, 0.16);
  tag(power, 'power');

  const cam = group(g, 'camera');
  add(cam, new THREE.CylinderGeometry(0.1, 0.1, 0.5, 20), M.dark, [-0.5, -0.15, 0.8], [Math.PI / 2, 0, 0]);
  add(cam, new THREE.CircleGeometry(0.08, 20), M.lens, [-0.5, -0.15, 1.06]);
  tag(cam, 'camera');

  const ins = group(g, 'instruments');
  add(ins, new THREE.BoxGeometry(0.34, 0.22, 0.26), M.silver, [0.45, -0.12, 0.7]);
  add(ins, new THREE.CircleGeometry(0.06, 16), M.lens, [0.45, -0.12, 0.835]);
  tag(ins, 'instruments');

  const thr = group(g, 'thrusters');
  [[0.5, 0.2], [-0.5, 0.2], [0, -0.5]].forEach(([x, z]) => add(thr, new THREE.ConeGeometry(0.05, 0.14, 12), M.copper, [x, -0.42, z], [Math.PI, 0, 0]));
  tag(thr, 'thrusters');
  return g;
};

// ---------------------------------------------------------------- JAMES WEBB
const jwst = () => {
  const M = materials();
  const g = new THREE.Group();

  const shield = group(g, 'sunshield');
  const s = new THREE.Shape();
  [[-2.5, 0], [-1.2, 1.3], [1.2, 1.3], [2.5, 0], [1.2, -1.3], [-1.2, -1.3]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  for (let i = 0; i < 5; i++) {
    const m = add(shield, new THREE.ShapeGeometry(s), M.shield, [0, -0.6 + i * 0.07, 0], [-Math.PI / 2, 0, 0], [1 - i * 0.035, 1 - i * 0.035, 1]);
    m.material = M.shield;
  }
  tag(shield, 'sunshield');

  add(g, new THREE.BoxGeometry(0.8, 0.3, 0.8), M.dark, [0, -0.82, 0]);
  add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.6, 8), M.grey, [0, -0.15, -0.2]);

  const solar = group(g, 'solar');
  add(solar, new THREE.BoxGeometry(1.0, 0.03, 1.1), M.solar, [0, -0.95, -1.05], [0.25, 0, 0]);
  tag(solar, 'solar');

  const mirror = group(g, 'mirror');
  const sz = 0.37;
  const hex = new THREE.CylinderGeometry(sz * 0.95, sz * 0.95, 0.05, 6);
  const coords = [];
  for (let q = -2; q <= 2; q++)
    for (let r = -2; r <= 2; r++) {
      const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(-q - r));
      if (d >= 1 && d <= 2) coords.push([q, r]);
    }
  coords.forEach(([q, r]) => {
    const x = sz * Math.sqrt(3) * (q + r / 2), y = sz * 1.5 * r;
    add(mirror, hex, M.mirror, [x, y, 0], [Math.PI / 2, 0, 0]);
  });
  add(mirror, new THREE.CylinderGeometry(1.6, 1.6, 0.04, 6), M.black, [0, 0, -0.06], [Math.PI / 2, 0, 0]);
  mirror.position.set(0, 1.35, 0);
  mirror.rotation.x = -0.18;
  tag(mirror, 'mirror');

  const sec = group(g, 'secondary');
  [[-1.1, 1.0], [1.1, 1.0], [0, -0.55]].forEach(([x, y]) => strut(sec, [x, 1.35 + y * 0.9, -0.05], [0, 1.6, 1.55], 0.02, M.grey));
  add(sec, new THREE.CylinderGeometry(0.16, 0.16, 0.06, 6), M.mirror, [0, 1.6, 1.55], [Math.PI / 2, 0, 0]);
  tag(sec, 'secondary');

  const ins = group(g, 'instruments');
  add(ins, new THREE.BoxGeometry(0.8, 0.8, 0.5), M.dark, [0, 1.2, -0.55]);
  tag(ins, 'instruments');
  g.position.y = -0.35;
  return g;
};

// ---------------------------------------------------------------- ROCKET (Saturn V style)
const rocket = () => {
  const M = materials();
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.42, 0.42, 1.8, 32), M.white, [0, -1.2, 0]);
  [-1.6, -0.6].forEach((y) => add(g, new THREE.CylinderGeometry(0.425, 0.425, 0.18, 32), M.black, [0, y, 0]));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    add(g, new THREE.BoxGeometry(0.04, 0.45, 0.32), M.white, [Math.cos(a) * 0.5, -1.95, Math.sin(a) * 0.5], [0, -a, 0]);
    add(g, new THREE.CylinderGeometry(0.08, 0.15, 0.25, 16, 1, true), M.grey, [Math.cos(a) * 0.2, -2.2, Math.sin(a) * 0.2]);
  }
  add(g, new THREE.CylinderGeometry(0.42, 0.42, 1.1, 32), M.white, [0, 0.25, 0]);
  add(g, new THREE.CylinderGeometry(0.3, 0.42, 0.3, 32), M.white, [0, 0.95, 0]);
  add(g, new THREE.CylinderGeometry(0.3, 0.3, 0.6, 32), M.white, [0, 1.4, 0]);
  add(g, new THREE.CylinderGeometry(0.31, 0.31, 0.12, 32), M.black, [0, 1.25, 0]);
  add(g, new THREE.ConeGeometry(0.3, 0.45, 32), M.silver, [0, 1.92, 0]);
  add(g, new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), M.grey, [0, 2.35, 0]);
  add(g, new THREE.ConeGeometry(0.05, 0.12, 12), M.orange, [0, 2.6, 0]);
  g.userData.flameOrigins = [[0, -2.45, 0]];
  return g;
};

// ---------------------------------------------------------------- ASTRONAUT
const astronaut = () => {
  const M = materials();
  const suit = new THREE.MeshStandardMaterial({ color: 0xeef1f5, roughness: 0.75, metalness: 0.05 });
  const g = new THREE.Group();
  add(g, new THREE.CapsuleGeometry(0.55, 0.6, 8, 24), suit, [0, 0, 0], [0, 0, 0], [1, 1, 0.82]);
  add(g, new THREE.SphereGeometry(0.5, 32, 24), suit, [0, 0.95, 0]);
  add(g, new THREE.SphereGeometry(0.43, 32, 24, Math.PI / 2 - 1.05, 2.1, 0.75, 1.3), new THREE.MeshStandardMaterial({ color: 0xe0a640, metalness: 1, roughness: 0.06 }), [0, 0.97, 0.1]);
  add(g, new THREE.TorusGeometry(0.42, 0.06, 12, 32), M.silver, [0, 0.55, 0], [Math.PI / 2, 0, 0]);
  add(g, new THREE.BoxGeometry(0.95, 1.1, 0.45), suit, [0, 0.25, -0.62]);
  add(g, new THREE.BoxGeometry(0.5, 0.3, 0.18), M.grey, [0, 0.12, 0.5]);
  [[-0.12, 0xff5a5a], [0, 0x45dfff], [0.12, 0x7dff9a]].forEach(([x, c]) =>
    add(g, new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.2 }), [x, 0.15, 0.6])
  );
  add(g, new THREE.CircleGeometry(0.1, 24), new THREE.MeshStandardMaterial({ color: 0x087bff, emissive: 0x087bff, emissiveIntensity: 0.5 }), [0.42, 0.45, 0.3], [0, 0.9, 0]);

  const arm = (side, reach) => {
    const a = new THREE.Group();
    a.position.set(side * 0.66, 0.4, 0);
    add(a, new THREE.CapsuleGeometry(0.17, 0.4, 6, 16), suit, [0, -0.3, 0]);
    add(a, new THREE.CapsuleGeometry(0.15, 0.38, 6, 16), suit, [0, -0.78, 0.08]);
    add(a, new THREE.SphereGeometry(0.17, 16, 12), M.white, [0, -1.12, 0.12], [0, 0, 0], [1, 1.1, 0.8]);
    a.rotation.set(reach ? -1.9 : 0.2, 0, side * (reach ? 0.35 : 0.35));
    g.add(a);
  };
  arm(-1, false);
  arm(1, true);
  [-1, 1].forEach((s) => {
    const l = new THREE.Group();
    l.position.set(s * 0.26, -0.6, 0);
    add(l, new THREE.CapsuleGeometry(0.2, 0.5, 6, 16), suit, [0, -0.38, 0]);
    add(l, new THREE.CapsuleGeometry(0.18, 0.45, 6, 16), suit, [0, -0.95, 0.05]);
    add(l, new THREE.BoxGeometry(0.3, 0.2, 0.42), M.grey, [0, -1.3, 0.1]);
    l.rotation.set(s > 0 ? 0.35 : -0.15, 0, s * 0.12);
    g.add(l);
  });
  return g;
};

// ---------------------------------------------------------------- PLANETS
const atmosphere = (radius, color = 0x3fa9ff, power = 3.2) =>
  new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.035, 64, 48),
    new THREE.ShaderMaterial({
      uniforms: { c: { value: new THREE.Color(color) }, p: { value: power } },
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 c; uniform float p; varying vec3 vN; varying vec3 vV;
        void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), p); gl_FragColor = vec4(c, f * 1.25); }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

export const earth = (radius = 1) => {
  const g = new THREE.Group();
  const surface = new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), new THREE.MeshStandardMaterial({ map: earthTexture(), roughness: 0.85, metalness: 0.05 }));
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.012, 96, 64), new THREE.MeshStandardMaterial({ map: cloudTexture(), transparent: true, depthWrite: false, opacity: 0.9 }));
  g.add(surface, clouds, atmosphere(radius));
  g.userData.clouds = clouds;
  return g;
};

export const moon = (radius = 1) => new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), new THREE.MeshStandardMaterial({ map: moonTexture(), roughness: 1 }));

export const jupiter = (radius = 1) => {
  const g = new THREE.Group();
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(radius, 64, 48),
      new THREE.MeshStandardMaterial({ map: bandTexture('jupiter', [[214, 186, 150], [178, 128, 90], [232, 214, 186], [160, 110, 80], [205, 170, 130]], 0.18), roughness: 0.9 })
    ),
    atmosphere(radius, 0xffc890, 4)
  );
  return g;
};

export const saturn = (radius = 1) => {
  const g = new THREE.Group();
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(radius, 64, 48),
      new THREE.MeshStandardMaterial({ map: bandTexture('saturn', [[226, 200, 150], [200, 168, 118], [238, 222, 186], [186, 150, 104]], 0.06), roughness: 0.9 })
    )
  );
  const inner = radius * 1.25, outer = radius * 2.3;
  const geo = new THREE.RingGeometry(inner, outer, 128, 1);
  const pos = geo.attributes.position, uv = geo.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
  }
  const ring = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ringTexture(), transparent: true, side: THREE.DoubleSide, roughness: 1, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2 + 0.05;
  g.add(ring);
  g.rotation.z = 0.42;
  return g;
};

export const asteroid = (size = 0.3, seed = 1) => {
  const geo = new THREE.IcosahedronGeometry(size, 1);
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = 0.75 + Math.abs(Math.sin(v.x * 9 * seed + v.y * 7) * Math.cos(v.z * 8 + seed)) * 0.45;
    v.multiplyScalar(n);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x6b6460, roughness: 0.95, flatShading: true }));
};

// ---------------------------------------------------------------- registry
export const BUILDERS = { voyager, hubble, shuttle, shuttleStack, lunarModule, curiosity, rover, cassini, newHorizons, jwst, rocket, astronaut };

export const buildModel = (key) => {
  const b = BUILDERS[key] || voyager;
  const root = new THREE.Group();
  root.add(b());
  return root;
};
