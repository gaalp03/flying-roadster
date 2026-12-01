import * as THREE from 'three';
import { curve, clamp, lerp, smoothstep } from '../util.js';
import { Batch } from '../world/batch.js';

// Overall dimensions (metres). Origin: on the ground, centred between the axles' midpoint; +z is forward.
export const DIM = {
  frontZ: 1.38, rearZ: -1.34, wheelbase: 2.72, trackHalf: 0.85,
  rFront: 0.345, rRear: 0.365, wFront: 0.265, wRear: 0.315, height: 1.15, length: 4.7,
};

export const PAINTS = [
  { id: 'white', name: 'Stratus White', color: '#cfd1ce', metal: 0.12, rough: 0.36, coat: 0.7, cost: 0 },
  { id: 'cherry', name: 'Ember Red', color: '#a20d1c', metal: 0.55, rough: 0.3, coat: 1, cost: 1500 },
  { id: 'black', name: 'Void Black', color: '#0b0b0d', metal: 0.4, rough: 0.22, coat: 1, cost: 4000 },
  { id: 'silver', name: 'Night Titanium', color: '#42464c', metal: 0.8, rough: 0.3, coat: 1, cost: 8000 },
  { id: 'blue', name: 'Abyss Blue', color: '#0f2f72', metal: 0.65, rough: 0.28, coat: 1, cost: 13000 },
  { id: 'quick', name: 'Mercury Flux', color: '#9a9fa6', metal: 0.95, rough: 0.2, coat: 1, cost: 20000 },
  { id: 'stealth', name: 'Graphite Shadow', color: '#55585d', metal: 0.3, rough: 0.5, coat: 0.4, cost: 28000 },
  { id: 'ultra', name: 'Flare Red', color: '#d3101c', metal: 0.35, rough: 0.26, coat: 1, cost: 38000 },
  { id: 'orange', name: 'Sunset Orange', color: '#ee5a12', metal: 0.5, rough: 0.3, coat: 1, cost: 50000 },
  { id: 'teal', name: 'Aurora Teal', color: '#0f9d93', metal: 0.7, rough: 0.26, coat: 1, cost: 65000 },
  { id: 'violet', name: 'Ultraviolet', color: '#4a22b8', metal: 0.7, rough: 0.26, coat: 1, cost: 82000 },
  { id: 'gold', name: 'Solar Gold', color: '#c9961c', metal: 0.95, rough: 0.24, coat: 1, cost: 100000 },
  { id: 'matte', name: 'Carbon Matte', color: '#141416', metal: 0.2, rough: 0.78, coat: 0, cost: 125000 },
  { id: 'chrome', name: 'Liquid Chrome', color: '#c9ccd2', metal: 1, rough: 0.06, coat: 1, cost: 150000 },
];

// ---------------------------------------------------------------- body loft
// Half cross-section control points P0..P7 from the underside centre, around the flank, to the roof centre:
// P0 underside centre, P1 underside edge, P2 sill, P3 widest flank line, P4 shoulder / fender crest,
// P5 glass base (beltline), P6 roof edge, P7 roof centre.
// Side silhouette: long, low, pointed nose; cabin set well back (windshield base ~0.7 m behind the front axle);
// teardrop glass canopy with its peak behind the doors; long fastback glass falling to a short ducktail deck.
const K = {
  wb: curve([[-2.2, 0.58], [-1.34, 0.8], [0, 0.84], [1.38, 0.8], [2.0, 0.68], [2.48, 0.36]]),
  yb: curve([[-2.2, 0.3], [-1.95, 0.24], [-1.34, 0.16], [0, 0.145], [1.38, 0.145], [2.1, 0.16], [2.48, 0.22]]),
  ws: curve([[-2.2, 0.74], [-1.9, 0.9], [-1.34, 0.975], [-0.6, 0.94], [0.4, 0.93], [1.38, 0.95], [2.0, 0.86], [2.48, 0.42]]),
  ys: curve([[-2.2, 0.36], [-1.34, 0.27], [0, 0.25], [1.38, 0.25], [2.1, 0.24], [2.48, 0.27]]),
  wm: curve([[-2.2, 0.8], [-1.95, 0.96], [-1.5, 1.03], [-1.2, 1.04], [-0.8, 0.995], [-0.3, 0.945], [0.3, 0.94], [0.9, 0.96], [1.38, 0.99], [1.95, 0.93], [2.3, 0.76], [2.48, 0.46]]),
  ym: curve([[-2.2, 0.6], [-1.34, 0.64], [-0.75, 0.58], [0, 0.53], [0.75, 0.52], [1.38, 0.55], [2.0, 0.47], [2.48, 0.33]]),
  wsh: curve([[-2.2, 0.74], [-1.95, 0.9], [-1.4, 0.955], [-0.8, 0.9], [-0.2, 0.86], [0.6, 0.875], [1.38, 0.9], [1.95, 0.84], [2.3, 0.67], [2.48, 0.42]]),
  ysh: curve([[-2.2, 0.8], [-1.95, 0.885], [-1.4, 0.935], [-0.8, 0.875], [-0.2, 0.83], [0.6, 0.79], [1.38, 0.745], [1.95, 0.64], [2.3, 0.5], [2.48, 0.385]]),
  wg: curve([[-2.2, 0.6], [-1.75, 0.56], [-1.2, 0.665], [-0.6, 0.73], [0, 0.76], [0.4, 0.75], [0.7, 0.7], [1.1, 0.64], [1.7, 0.56], [2.2, 0.44], [2.48, 0.28]]),
  yg: curve([[-2.2, 0.845], [-1.75, 0.94], [-1.2, 0.905], [-0.6, 0.875], [0, 0.855], [0.4, 0.83], [0.7, 0.8], [1.1, 0.74], [1.7, 0.65], [2.2, 0.53], [2.48, 0.39]]),
  wr: curve([[-2.2, 0.38], [-1.75, 0.38], [-1.2, 0.5], [-0.6, 0.585], [-0.2, 0.6], [0.1, 0.59], [0.7, 0.62], [1.1, 0.45], [1.7, 0.36], [2.48, 0.18]]),
};
const lin = (keys) => (x) => {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (x <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (x - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys[keys.length - 1][1];
};
const Z_TAIL = -2.2, Z_NOSE = 2.48, GLASS_Z0 = -1.75, GLASS_Z1 = 0.7, Z_HEADER = 0.1;
// centreline: ducktail deck, fastback, roof peak, raked windshield, long hood falling to a low nose
const roofArc = curve([[-1.75, 0.94], [-1.2, 1.035], [-0.7, 1.11], [-0.4, 1.142], [-0.15, 1.148], [Z_HEADER, 1.128]]);
const hoodArc = curve([[GLASS_Z1, 0.8], [1.1, 0.748], [1.5, 0.686], [1.95, 0.585], [2.25, 0.49], [2.42, 0.42], [2.48, 0.375]]);
const deckArc = lin([[-2.2, 0.858], [-2.12, 0.888], [-1.95, 0.872], [-1.75, 0.94]]);
const yc = (z) => (z < GLASS_Z0 ? deckArc(z) : z <= Z_HEADER ? roofArc(z) : z < GLASS_Z1 ? lerp(1.128, 0.8, (z - Z_HEADER) / (GLASS_Z1 - Z_HEADER)) : hoodArc(z));
const yr = (z) => {
  if (z < GLASS_Z0) return deckArc(z) - 0.006;
  if (z <= Z_HEADER) return roofArc(z) - 0.03 - 0.012 * smoothstep(-1.2, -1.75, z);
  if (z < GLASS_Z1) return lerp(1.098, 0.797, (z - Z_HEADER) / (GLASS_Z1 - Z_HEADER));
  return hoodArc(z) - 0.005;
};

const ARCH = [{ z: DIM.frontZ, r: DIM.rFront, a: DIM.rFront + 0.055 }, { z: DIM.rearZ, r: DIM.rRear, a: DIM.rRear + 0.055 }];
// sculpted scoop along the doors that deepens toward the intake ahead of the rear wheel
const scoop = (z) => 0.07 * smoothstep(0.55, -0.55, z) * smoothstep(-1.0, -0.78, z);

function controlRing(z) {
  const p = [
    [0, K.yb(z)], [K.wb(z), K.yb(z)], [K.ws(z), K.ys(z)], [K.wm(z) - scoop(z), K.ym(z) - scoop(z) * 0.6],
    [K.wsh(z), K.ysh(z)], [K.wg(z), K.yg(z)], [K.wr(z), yr(z)], [0, yc(z)],
  ];
  for (const w of ARCH) {
    const dz = z - w.z;
    if (Math.abs(dz) < w.a) {
      const ya = w.r + Math.sqrt(w.a * w.a - dz * dz);
      p[1][0] = 0.6; p[1][1] = Math.max(p[1][1], Math.min(ya, p[5][1] - 0.09));
      p[2][1] = Math.max(p[2][1], ya); p[2][0] = Math.max(p[2][0], p[3][0] - 0.012);
      p[3][1] = Math.max(p[3][1], ya + 0.03);
      p[4][1] = Math.max(p[4][1], p[3][1] + 0.03);
    }
  }
  return p;
}

// Catmull-Rom through the control ring; u in 0..7. Segments 0-1 and 1-2 stay straight (underbody, sill).
function ringPoint(p, u, out) {
  const i = Math.min(6, Math.floor(u)), t = u - i;
  if (i < 2) { out[0] = lerp(p[i][0], p[i + 1][0], t); out[1] = lerp(p[i][1], p[i + 1][1], t); return out; }
  const a = i === 2 ? p[2] : p[i - 1], b = p[i], c = p[i + 1];
  const d = i === 6 ? [-p[6][0], p[6][1]] : p[i + 2];
  const t2 = t * t, t3 = t2 * t;
  for (let k = 0; k < 2; k++) {
    out[k] = 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t3);
  }
  return out;
}

const tri = (z, c, w) => Math.max(0, 1 - Math.abs(z - c) / w);
function warpZ(z, u, x) {
  const t = clamp((u - 5) / 2, 0, 1), f = t * (2 - t);
  let o = 0.12 * f * tri(z, GLASS_Z1, 0.5) - 0.16 * f * tri(z, GLASS_Z0, 0.6);
  o -= 0.5 * smoothstep(1.6, Z_NOSE, z) * x * x;   // pointed, rounded nose in plan view
  o += 0.28 * smoothstep(-1.65, Z_TAIL, z) * x * x; // rounded tail
  return z + o;
}

const _rp = [0, 0];
// Point on the body surface. side: +1 (car's left, +x) or -1.
function loftPoint(z, u, side, lift = 0, out = new THREE.Vector3()) {
  const p = controlRing(z);
  ringPoint(p, u, _rp);
  const x = _rp[0], y = _rp[1];
  out.set(x * side, y, warpZ(z, u, x));
  if (lift) {
    const e = 0.02;
    ringPoint(p, Math.min(7, u + e), _rp);
    const du = new THREE.Vector3(_rp[0] * side - out.x, _rp[1] - y, warpZ(z, u + e, _rp[0]) - out.z);
    ringPoint(controlRing(z + e), u, _rp);
    const dz = new THREE.Vector3(_rp[0] * side - out.x, _rp[1] - y, warpZ(z + e, u, _rp[0]) - out.z);
    const n = du.cross(dz).normalize();
    if (n.x * side < 0 && Math.abs(n.x) > 0.2) n.negate();
    else if (Math.abs(n.x) <= 0.2 && n.y < 0) n.negate();
    out.addScaledVector(n, lift);
  }
  return out;
}

function stations() {
  const list = [];
  for (let z = Z_TAIL; z < Z_NOSE - 0.03; z += 0.105) list.push(z);
  list.push(Z_NOSE, Z_NOSE - 0.045, Z_TAIL + 0.04);
  const forced = [GLASS_Z0, GLASS_Z1, Z_HEADER];
  for (const w of ARCH) for (let k = 0; k <= 12; k++) forced.push(w.z + w.a * Math.cos((k / 12) * Math.PI) * 0.9999);
  let out = list.filter((z) => !forced.some((f) => Math.abs(f - z) < 0.04)).concat(forced);
  out.sort((a, b) => a - b);
  return out;
}

const RING_U = [0, 1, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.34, 5.67, 6, 6.34, 6.67, 7];

function buildShell() {
  const Z = stations(), nu = RING_U.length;
  const pts = [];
  for (let i = 0; i < Z.length; i++) {
    const ctrl = controlRing(Z[i]), row = [];
    for (let j = 0; j < nu; j++) {
      ringPoint(ctrl, RING_U[j], _rp);
      row.push([_rp[0], _rp[1], warpZ(Z[i], RING_U[j], _rp[0])]);
    }
    pts.push(row);
  }
  const buckets = { paint: { pos: [], idx: [], map: new Map() }, glass: { pos: [], idx: [], map: new Map() }, trim: { pos: [], idx: [], map: new Map() } };
  const vert = (B, i, j, side) => {
    const p = pts[i][j], key = i * 1000 + j * 4 + (p[0] < 1e-5 ? 0 : side + 2);
    let id = B.map.get(key);
    if (id === undefined) { id = B.pos.length / 3; B.pos.push(p[0] * side, p[1], p[2]); B.map.set(key, id); }
    return id;
  };
  const raw = (B, x, y, z) => { B.pos.push(x, y, z); return B.pos.length / 3 - 1; };
  // Winding is decided once per side from a reference panel, so every face of the grid is oriented consistently.
  const tri = (B, flip, i0, i1, i2) => { if (i0 === i1 || i1 === i2 || i0 === i2) return; if (flip) B.idx.push(i0, i2, i1); else B.idx.push(i0, i1, i2); };
  const iRef = Math.floor(Z.length / 2), jRef = 3;
  const normalOf = (A, Bp, C, side) => {
    const ux = (Bp[0] - A[0]) * side, uy = Bp[1] - A[1], uz = Bp[2] - A[2], vx = (C[0] - A[0]) * side, vy = C[1] - A[1], vz = C[2] - A[2];
    return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  };
  for (const side of [1, -1]) {
    const flip = normalOf(pts[iRef][jRef], pts[iRef + 1][jRef], pts[iRef + 1][jRef + 1], side)[0] * side < 0;
    for (let i = 0; i < Z.length - 1; i++) {
      const zm = (Z[i] + Z[i + 1]) / 2;
      for (let j = 0; j < nu - 1; j++) {
        const um = (RING_U[j] + RING_U[j + 1]) / 2;
        const B = um < 2 ? buckets.trim : um < 5 ? buckets.paint : zm > GLASS_Z0 && zm < GLASS_Z1 ? buckets.glass : buckets.paint;
        const a = vert(B, i, j, side), b = vert(B, i + 1, j, side), c = vert(B, i + 1, j + 1, side), d = vert(B, i, j + 1, side);
        tri(B, flip, a, b, c); tri(B, flip, a, c, d);
      }
    }
    // end caps: lower fascia is black, upper part is paint
    for (const [i, dz, split] of [[0, -0.03, 2], [Z.length - 1, 0.035, 2]]) {
      const row = pts[i], yMid = (row[0][1] + row[nu - 1][1]) / 2 + (i === 0 ? 0.02 : -0.03), centre = [0, yMid, row[0][2] + dz];
      const capFlip = normalOf(row[jRef], row[jRef + 1], centre, side)[2] * dz < 0;
      for (let j = 0; j < nu - 1; j++) {
        const B = (RING_U[j] + RING_U[j + 1]) / 2 < split ? buckets.trim : buckets.paint;
        const key = `cap${i}`;
        if (B[key] === undefined) B[key] = raw(B, centre[0], centre[1], centre[2]);
        tri(B, capFlip, vert(B, i, j, side), vert(B, i, j + 1, side), B[key]);
      }
    }
  }
  const out = {};
  for (const k in buckets) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(buckets[k].pos, 3));
    g.setIndex(buckets[k].idx);
    g.computeVertexNormals();
    out[k] = g;
  }
  return out;
}

// Thin decal strip lying on the body between stations z0..z1 and ring coordinates ua..ub (numbers or functions of t).
function decal(z0, z1, ua, ub, steps, lift = 0.006, across = 2) {
  const pos = [], idx = [], n = across + 1;
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, z = lerp(z0, z1, t);
      const [a, b] = typeof ua === 'function' ? [ua(t), ub(t)] : [ua, ub];
      for (let k = 0; k < n; k++) { const p = loftPoint(z, lerp(a, b, k / across), side, lift); pos.push(p.x, p.y, p.z); }
      if (i > 0) {
        const p0 = base + (i - 1) * n, p1 = base + i * n;
        for (let k = 0; k < across; k++) {
          if (side > 0) idx.push(p0 + k, p1 + k, p0 + k + 1, p0 + k + 1, p1 + k, p1 + k + 1);
          else idx.push(p0 + k, p0 + k + 1, p1 + k, p0 + k + 1, p1 + k + 1, p1 + k);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Lightweight two-tone wheel: low-profile tyre, dark barrel, ten pairs of thin swept spokes.
function buildWheel(r, width, mats) {
  const g = new THREE.Group();
  const prof = [[r - 0.085, -width / 2], [r - 0.025, -width / 2], [r, -width / 2 + 0.03], [r, width / 2 - 0.03], [r - 0.025, width / 2], [r - 0.085, width / 2]];
  const tire = new THREE.Mesh(new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 24).rotateZ(-Math.PI / 2), mats.tire);
  const rr = r - 0.08, face = width / 2 - 0.03;
  const dark = new Batch(), m4 = new THREE.Matrix4();
  dark.addGeometry(new THREE.CircleGeometry(rr, 24).rotateY(Math.PI / 2), m4.makeTranslation(width * 0.12, 0, 0), 0xffffff);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(rr * 0.8, rr * 0.8, 0.02, 20).rotateZ(Math.PI / 2).translate(width * 0.18, 0, 0), mats.brake);
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.06, rr * 0.5, 0.12).translate(width * 0.26, rr * 0.55, -0.05), mats.caliper);
  // spokes: swept quads lying in the wheel face plane
  const pos = [], idx = [];
  const quad = (a, b, c, d) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  const P = (rad, ang, x) => [x, Math.sin(ang) * rad, Math.cos(ang) * rad];
  const r0 = 0.075, r1 = rr - 0.012;
  for (let k = 0; k < 10; k++) {
    for (const off of [-0.075, 0.075]) {
      const a0 = (k / 10) * Math.PI * 2 + off, a1 = a0 + 0.24;
      const w0 = 0.011 / r0, w1 = 0.017 / r1;
      quad(P(r0, a0 - w0, face), P(r1, a1 - w1, face - 0.012), P(r1, a1 + w1, face - 0.012), P(r0, a0 + w0, face));
    }
  }
  // rim lip and hub
  const lip = new THREE.TorusGeometry(rr - 0.006, 0.012, 5, 28).rotateY(Math.PI / 2).translate(face - 0.01, 0, 0);
  const hub = new THREE.CylinderGeometry(0.068, 0.078, 0.04, 14).rotateZ(-Math.PI / 2).translate(face + 0.004, 0, 0);
  const spokes = new THREE.BufferGeometry();
  spokes.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  spokes.setIndex(idx);
  spokes.computeVertexNormals();
  const bright = new Batch();
  bright.addGeometry(spokes, m4.identity(), 0xffffff);
  bright.addGeometry(lip, m4.identity(), 0xffffff);
  const darkMesh = dark.build(mats.rimDark, false), brightMesh = bright.build(mats.rim, false);
  const hubMesh = new THREE.Mesh(hub, mats.rimDark);
  darkMesh.matrixAutoUpdate = brightMesh.matrixAutoUpdate = true;
  g.add(tire, darkMesh, disc, caliper, brightMesh, hubMesh);
  tire.castShadow = true;
  return g;
}

// Decal built by projecting a grid of rays onto the body shell (so it hugs every curve).
// at(u, v) gives the ray origin outside the body; rays travel along dir.
const _rc = new THREE.Raycaster();
function projected(targets, cols, rows, at, dir, lift = 0.005) {
  const pos = [], idx = [], ok = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const o = at(i / (cols - 1), j / (rows - 1));
      let hit = null;
      for (let k = 0; k < 4 && !hit; k++) {
        _rc.set(k ? o.clone().add(V3((k & 1 ? 1 : -1) * 0.002 * k, (k & 2 ? 1 : -1) * 0.002 * k, 0.002 * k)) : o, dir);
        hit = _rc.intersectObjects(targets, false)[0] || null;
      }
      if (hit) { const n = hit.face.normal.clone(); if (n.dot(dir) > 0) n.negate(); const p = hit.point.addScaledVector(n, lift); pos.push(p.x, p.y, p.z); ok.push(true); } else { pos.push(o.x, o.y, o.z); ok.push(false); }
    }
  }
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = j * cols + i, b = a + 1, c = a + cols + 1, d = a + cols;
      if (ok[a] && ok[b] && ok[c] && ok[d]) idx.push(a, b, c, a, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Side surface x at height y with the wheel arch cut-outs ignored: used for the flush fender skirts.
const _sp = [0, 0];
function flankX(z, y) {
  const p = [
    [0, K.yb(z)], [K.wb(z), K.yb(z)], [K.ws(z), K.ys(z)], [K.wm(z), K.ym(z)],
    [K.wsh(z), K.ysh(z)], [K.wg(z), K.yg(z)], [K.wr(z), yr(z)], [0, yc(z)],
  ];
  if (y <= p[2][1]) return p[2][0];
  let px = p[2][0], py = p[2][1];
  for (let u = 2.05; u <= 4.0001; u += 0.05) {
    ringPoint(p, u, _sp);
    if (_sp[1] >= y) { const t = (y - py) / Math.max(1e-6, _sp[1] - py); return warpX(lerp(px, _sp[0], t)); }
    px = _sp[0]; py = _sp[1];
  }
  return px;
}
const warpX = (x) => x;

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Cabin seen through the glass canopy: tub, dash, two bucket seats, steering yoke, console.
function buildInterior(m) {
  const g = new THREE.Group();
  const B = (w, h, d, x, y, z, mat, rx = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); o.rotation.x = rx; g.add(o); return o; };
  // tub: floor, inner door panels following the beltline, bulkheads and the shelf under the rear glass
  const pos = [], idx = [];
  const quad = (a, b, c, d) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  const zs = []; for (let z = GLASS_Z0 + 0.04; z <= GLASS_Z1 - 0.02; z += 0.1) zs.push(z);
  for (const sd of [1, -1]) {
    for (let i = 0; i < zs.length - 1; i++) {
      const z0 = zs[i], z1 = zs[i + 1], x0 = sd * (K.wg(z0) - 0.035), x1 = sd * (K.wg(z1) - 0.035);
      quad([x0, 0.3, z0], [x1, 0.3, z1], [x1, K.yg(z1) - 0.012, z1], [x0, K.yg(z0) - 0.012, z0]);
    }
  }
  for (let i = 0; i < zs.length - 1; i++) {
    const z0 = zs[i], z1 = zs[i + 1], a = K.wg(z0) - 0.035, b = K.wg(z1) - 0.035;
    quad([-a, 0.3, z0], [a, 0.3, z0], [b, 0.3, z1], [-b, 0.3, z1]);
  }
  const tub = new THREE.BufferGeometry();
  tub.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tub.setIndex(idx);
  tub.computeVertexNormals();
  g.add(new THREE.Mesh(tub, m.cabin));
  B(1.2, 0.62, 0.04, 0, 0.6, -0.98, m.cabin);                        // bulkhead behind the seats
  B(1.08, 0.03, 0.74, 0, 0.885, -1.36, m.cabin);                     // shelf under the rear glass
  B(1.36, 0.16, 0.36, 0, 0.7, 0.5, m.cabin, -0.12);                  // dash
  B(1.2, 0.02, 0.26, 0, 0.785, 0.43, m.trimSoft, -0.12);             // dash top
  B(0.2, 0.2, 1.0, 0, 0.42, -0.1, m.cabin);                          // centre console
  B(0.24, 0.13, 0.012, 0, 0.71, 0.29, m.screen, -0.45);              // centre screen
  for (const sd of [1, -1]) {
    const x = sd * 0.37;
    B(0.46, 0.1, 0.5, x, 0.38, -0.5, m.seat);                         // cushion
    B(0.48, 0.07, 0.42, x, 0.44, -0.5, m.seatSide);                   // bolster base
    B(0.46, 0.6, 0.1, x, 0.73, -0.82, m.seat, -0.24);                 // backrest
    B(0.5, 0.5, 0.05, x, 0.7, -0.86, m.seatSide, -0.24);              // shell
    B(0.26, 0.16, 0.08, x, 1.0, -0.93, m.seat, -0.24);                // headrest
  }
  // steering yoke on the left-hand side (+x)
  const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 6, 20, Math.PI * 1.2).rotateZ(-0.1 * Math.PI).rotateX(-0.35), m.trimSoft);
  yoke.position.set(0.37, 0.72, 0.17);
  g.add(yoke);
  B(0.05, 0.05, 0.2, 0.37, 0.69, 0.27, m.trimSoft, -0.35);
  return g;
}

export class CarModel {
  constructor() {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);

    const m = (this.mats = {
      paint: new THREE.MeshPhysicalMaterial({ color: 0xcfd1ce, metalness: 0.12, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.13, envMapIntensity: 1.1 }),
      // see-through tinted canopy (transparent, not an opaque cap); reflections from the environment map
      // reflections are added at full strength while the cabin behind is only dimmed (custom "glass" blending)
      glass: new THREE.MeshPhysicalMaterial({ color: 0x4e5b66, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.55, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.8,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation }),
      titan: new THREE.MeshStandardMaterial({ color: 0x8d9197, metalness: 0.92, roughness: 0.34 }),
      trim: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide }),
      shellTrim: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.35, roughness: 0.5 }),
      lens: new THREE.MeshStandardMaterial({ color: 0x050607, metalness: 0.6, roughness: 0.15, side: THREE.DoubleSide }),
      cabin: new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide }),
      trimSoft: new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.28, metalness: 0.8 }),
      seat: new THREE.MeshStandardMaterial({ color: 0xa8a296, roughness: 0.7, metalness: 0 }),
      seatSide: new THREE.MeshStandardMaterial({ color: 0x232428, roughness: 0.6, metalness: 0.1 }),
      screen: new THREE.MeshBasicMaterial({ color: 0x1d3550 }),
      plate: new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.45, metalness: 0.5 }),
      tire: new THREE.MeshStandardMaterial({ color: 0x131417, roughness: 0.9, metalness: 0 }),
      rim: new THREE.MeshStandardMaterial({ color: 0xb4b8bf, metalness: 0.95, roughness: 0.26, side: THREE.DoubleSide }),
      rimDark: new THREE.MeshStandardMaterial({ color: 0x141518, metalness: 0.7, roughness: 0.5 }),
      brake: new THREE.MeshStandardMaterial({ color: 0x4a4d52, metalness: 0.8, roughness: 0.45 }),
      caliper: new THREE.MeshStandardMaterial({ color: 0x1d1f23, metalness: 0.5, roughness: 0.4 }),
      head: new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
      tail: new THREE.MeshBasicMaterial({ color: 0xff2014, side: THREE.DoubleSide }),
      nozzle: new THREE.MeshBasicMaterial({ color: 0x000000 }),
    });
    m.head.color.setRGB(3.4, 3.5, 3.8);
    m.tail.color.setRGB(3.4, 0.07, 0.05);

    const shell = buildShell(), solid = [];
    for (const k of ['paint', 'trim', 'glass']) {
      const mesh = new THREE.Mesh(shell[k], k === 'trim' ? m.shellTrim : m[k]);
      mesh.castShadow = k !== 'glass';
      if (k === 'glass') mesh.renderOrder = 2;
      this.body.add(mesh);
      if (k !== 'glass') solid.push(mesh);
    }
    const glassMesh = this.body.children[this.body.children.length - 1];
    this.body.add(buildInterior(m));
    this.body.updateMatrixWorld(true);
    const all = [...solid, glassMesh];
    const add = (geo, mat, shadow = false) => { const o = new THREE.Mesh(geo, mat); o.castShadow = shadow; this.body.add(o); return o; };
    const FRONT = V3(0, 0, -1), BACK = V3(0, 0, 1);
    const fromFront = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, 4); };
    const fromBack = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, -4); };
    const fromSide = (sd, fn) => (u, v) => { const [z, y] = fn(u, v); return V3(sd * 3, y, z); };
    const SIDE = (sd) => V3(-sd, 0, 0);

    // ---- canopy frame: dark glass surround along the beltline, windshield header and the targa bar behind the seats
    add(decal(GLASS_Z0 + 0.02, GLASS_Z1 - 0.01, 5, 5.09, 26, 0.004, 1), m.trimSoft);
    add(decal(Z_HEADER - 0.035, Z_HEADER + 0.02, 5, 7, 2, 0.005, 12), m.trimSoft);
    add(decal(-1.02, -0.93, 5, 7, 2, 0.005, 12), m.trimSoft);
    add(decal(GLASS_Z0 + 0.005, GLASS_Z0 + 0.06, 5, 7, 2, 0.005, 12), m.trimSoft);
    // ---- front: closed full-width light bar running into slim, swept almond lamps at the corners
    add(projected(solid, 44, 2, fromFront((u, v) => {
      const x = lerp(-0.6, 0.6, u), e = Math.abs(x) / 0.6;
      return [x, 0.41 + 0.035 * e * e + lerp(-0.0065, 0.0065, v)];
    }), FRONT, 0.006), m.head);
    for (const sd of [1, -1]) {
      const lampY = (u) => 0.445 + 0.085 * Math.pow(u, 1.25);
      add(projected(solid, 16, 3, fromFront((u, v) => {
        const t = Math.sin(Math.pow(u, 0.8) * Math.PI);
        return [sd * lerp(0.56, 0.9, u), lampY(u) + lerp(-1, 1, v) * (0.007 + t * 0.04)];
      }), FRONT, 0.004), m.lens);
      add(projected(solid, 16, 2, fromFront((u, v) => {
        const t = Math.sin(Math.pow(u, 0.8) * Math.PI);
        return [sd * lerp(0.58, 0.88, u), lampY(u) + 0.004 + lerp(-1, 1, v) * (0.003 + t * 0.017)];
      }), FRONT, 0.007), m.head);
    }
    add(projected(solid, 30, 3, fromFront((u, v) => {
      const x = lerp(-0.56, 0.56, u), e = Math.abs(x) / 0.56;
      return [x, lerp(0.225 + e * 0.02, 0.29 - e * e * 0.03, v)];
    }), FRONT, 0.004), m.trim);

    // ---- rear: slim lamp that wraps both corners and thins toward the centre, black diffuser, plate bay
    add(projected(solid, 44, 2, fromBack((u, v) => {
      const x = lerp(-0.78, 0.78, u), e = Math.abs(x) / 0.78;
      return [x, 0.782 + lerp(-1, 1, v) * (0.005 + 0.013 * Math.pow(e, 3))];
    }), BACK, 0.006), m.tail);
    for (const sd of [1, -1]) {
      add(projected(solid, 12, 2, fromSide(sd, (u, v) => [lerp(-2.18, -1.86, u), 0.782 + u * 0.05 + lerp(-1, 1, v) * 0.018 * (1 - u * 0.75)]), SIDE(sd), 0.006), m.tail);
    }
    add(projected(solid, 30, 4, fromBack((u, v) => {
      const x = lerp(-0.74, 0.74, u), e = Math.abs(x) / 0.74;
      return [x, lerp(0.31 + e * e * 0.05, 0.45 - e * e * 0.03, v)];
    }), BACK, 0.004), m.trim);
    for (const x of [-0.62, -0.48, -0.34, 0.34, 0.48, 0.62]) add(new THREE.BoxGeometry(0.016, 0.08, 0.3).translate(x, 0.37, Z_TAIL + 0.24), m.trim);

    // three cold-gas thrusters hidden in a bay behind the flip-down rear plate
    let zr = Infinity;
    for (const [hx, hy] of [[-0.27, 0.48], [0.27, 0.48], [-0.27, 0.65], [0.27, 0.65], [0, 0.56]]) {
      _rc.set(V3(hx, hy, -4), BACK);
      const hit = _rc.intersectObjects(solid, false)[0];
      if (hit) zr = Math.min(zr, hit.point.z);
    }
    if (!isFinite(zr)) zr = Z_TAIL + 0.05;
    add(projected(solid, 12, 4, fromBack((u, v) => [lerp(-0.27, 0.27, u), lerp(0.48, 0.645, v)]), BACK, 0.004), m.lens);
    this.nozzles = [];
    for (const x of [-0.16, 0, 0.16]) {
      add(new THREE.CylinderGeometry(0.052, 0.06, 0.05, 16, 1, true).rotateX(Math.PI / 2).translate(x, 0.562, zr + 0.01), m.titan);
      add(new THREE.CircleGeometry(0.045, 16).rotateY(Math.PI).translate(x, 0.562, zr + 0.012), m.nozzle);
      this.nozzles.push(V3(x, 0.562, zr - 0.04));
    }
    const plate = (this.plate = new THREE.Group());
    plate.position.set(0, 0.49, zr - 0.022);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.15, 0.012).translate(0, 0.077, 0), m.plate);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.165, 0.006).translate(0, 0.077, 0.004), m.trimSoft);
    plate.add(frame, pg);
    this.body.add(plate);
    this.flap = 0;

    // ---- sides: deep door scoop ending in an intake ahead of the rear wheel, shut lines, mirrors
    for (const sd of [1, -1]) {
      add(projected(solid, 12, 5, fromSide(sd, (u, v) => {
        const z = lerp(-0.9, -0.6, u), h = 0.15 * Math.pow(1 - u, 0.7) + 0.012;
        return [z, lerp(0.47 - h * 0.45, 0.47 + h * 0.55, v)];
      }), SIDE(sd), 0.004), m.trim);
      for (const [z, lean] of [[0.86, -0.06], [-0.7, 0.04]]) add(projected(solid, 2, 12, fromSide(sd, (u, v) => [z + lerp(-0.0025, 0.0025, u) + lean * v, lerp(0.3, 0.8 - (z < 0 ? -0.06 : 0), v)]), SIDE(sd), 0.003), m.trim);
      const mx = sd * 0.93;
      add(new THREE.BoxGeometry(0.12, 0.018, 0.035).translate(sd * 0.86, 0.83, 0.6), m.trim);
      const cap = add(new THREE.CylinderGeometry(0.035, 0.045, 0.12, 10).rotateX(Math.PI / 2).scale(1, 0.75, 1).translate(mx, 0.85, 0.58), m.paint, true);
      cap.geometry.computeVertexNormals();
    }

    // ---- wheels: pivot (fold) -> steer -> spin. In flight each wheel swings flat and tucks under the body
    // (its edge and the blue lift jet stay visible below the sill) while a body-colour skirt closes over the arch.
    this.wheels = [];
    this.liftPoints = [];
    this.skirts = [];
    const defs = [
      { z: DIM.frontZ, s: 1, r: DIM.rFront, w: DIM.wFront, front: true }, { z: DIM.frontZ, s: -1, r: DIM.rFront, w: DIM.wFront, front: true },
      { z: DIM.rearZ, s: 1, r: DIM.rRear, w: DIM.wRear }, { z: DIM.rearZ, s: -1, r: DIM.rRear, w: DIM.wRear },
    ];
    const jetMat = (this.jetMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.6, 3.4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    for (const d of defs) {
      const pivot = new THREE.Group(), steer = new THREE.Group(), spin = new THREE.Group();
      const x = d.s * (DIM.trackHalf + (d.front ? 0 : 0.012) - d.w / 2 + 0.13);
      pivot.position.set(x, d.r, d.z);
      const wheel = buildWheel(d.r, d.w, m);
      if (d.s < 0) wheel.rotation.y = Math.PI;
      spin.add(wheel);
      steer.add(spin);
      pivot.add(steer);
      const jet = new THREE.Mesh(new THREE.RingGeometry(d.r * 0.22, d.r * 0.8, 24).rotateY(d.s > 0 ? Math.PI / 2 : -Math.PI / 2), jetMat);
      jet.position.x = d.s * (d.w / 2 + 0.014);
      pivot.add(jet);
      this.body.add(pivot);
      const tuck = V3(d.s * 0.6, 0.255, d.z);
      this.wheels.push({ pivot, steer, spin, home: pivot.position.clone(), tuck, ...d });
      this.liftPoints.push(V3(tuck.x, tuck.y - d.w / 2 - 0.02, d.z));
      this.skirts.push(this.buildSkirt(d, m.paint, m.trim));
    }
    this.fold = -1;
    this.spinAngle = 0;
    this.setPaint(PAINTS[0]);
    this.pose(0, 0, 0, 0);
  }

  // Body-coloured panel that slides down over the upper wheel arch like a shutter, with a dark lower lip.
  buildSkirt(d, mat, lipMat) {
    const a = d.r + 0.055, cols = 16, rows = 6, n = cols * rows;
    const mk = (count, m) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
      const mesh = new THREE.Mesh(geo, m);
      mesh.frustumCulled = false;
      this.body.add(mesh);
      return { geo, mesh };
    };
    const panel = mk(n, mat), lip = mk(cols * 2, lipMat);
    const idx = [], lidx = [];
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const p = j * cols + i, q = p + 1, r = p + cols + 1, t = p + cols;
      if (d.s > 0) idx.push(p, q, r, p, r, t); else idx.push(p, r, q, p, t, r);
    }
    for (let i = 0; i < cols - 1; i++) lidx.push(i, i + 1, i + cols + 1, i, i + cols + 1, i + cols);
    panel.geo.setIndex(idx);
    lip.geo.setIndex(lidx);
    return { panel, lip, d, a, cols, rows, k: -1 };
  }

  updateSkirt(sk, k) {
    if (Math.abs(k - sk.k) < 1e-4) return;
    sk.k = k;
    const vis = k > 0.002;
    sk.panel.mesh.visible = sk.lip.mesh.visible = vis;
    if (!vis) return;
    const { d, a, cols, rows } = sk, P = sk.panel.geo.attributes.position, L = sk.lip.geo.attributes.position;
    const base = 0.43;
    for (let i = 0; i < cols; i++) {
      const dz = lerp(-a, a, i / (cols - 1)) * 0.995, z = d.z + dz;
      const top = d.r + Math.sqrt(Math.max(0, a * a - dz * dz)) + 0.012;
      const bottom = top - Math.max(0, top - base) * k;
      for (let j = 0; j < rows; j++) {
        const y = lerp(top, bottom, j / (rows - 1)), x = d.s * (flankX(z, y) + 0.004);
        P.setXYZ(j * cols + i, x, y, z);
      }
      const xl = d.s * (flankX(z, bottom) + 0.007);
      L.setXYZ(i, xl, bottom + Math.min(0.018, top - bottom), z);
      L.setXYZ(i + cols, xl, bottom, z);
    }
    P.needsUpdate = L.needsUpdate = true;
    sk.panel.geo.computeVertexNormals();
    sk.lip.geo.computeVertexNormals();
  }

  setPaint(p) {
    const m = this.mats.paint;
    m.color.set(p.color);
    m.metalness = p.metal;
    m.roughness = Math.max(p.rough, 0.14);
    m.clearcoat = p.coat;
    this.paint = p;
  }

  // fold: 0 wheels down .. 1 flight configuration; steer in radians; spin in radians travelled.
  pose(fold, steer, spinDelta, hover) {
    this.spinAngle += spinDelta;
    const swing = smoothstep(0, 0.6, fold), cover = smoothstep(0.5, 1, fold), lift = smoothstep(0.1, 0.6, fold);
    for (const w of this.wheels) {
      w.pivot.rotation.z = -w.s * swing * Math.PI / 2;
      w.pivot.position.set(lerp(w.home.x, w.tuck.x, swing), lerp(w.home.y, w.tuck.y, lift), w.home.z);
      w.steer.rotation.y = w.front ? steer * (1 - swing) : 0;
      w.spin.rotation.x = this.spinAngle * (1 - swing);
    }
    if (fold !== this.fold) for (const sk of this.skirts) this.updateSkirt(sk, cover);
    this.fold = fold;
    this.jetMat.opacity = swing * Math.max(hover, 0.25 * swing);
  }

  setLights(brake, night) {
    const t = this.mats.tail.color, k = 1 + brake * 1.6 + night * 0.3;
    t.setRGB(3.4 * k, 0.07 * k, 0.05 * k);
    const h = 3.2 + night * 3;
    this.mats.head.color.setRGB(h, h * 1.03, h * 1.12);
  }

  // v: nozzle glow; rear: rear thruster power (opens the plate flap that hides the three nozzles)
  setThrust(v, rear = v) {
    this.mats.nozzle.color.setRGB(3 * v, 5 * v, 7 * v);
    this.flap += ((rear > 0.04 ? 1 : 0) - this.flap) * 0.16;
    this.plate.rotation.x = -this.flap * Math.PI * 0.5;
  }
}
