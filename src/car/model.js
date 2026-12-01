import * as THREE from 'three';
import { curve, clamp, lerp, smoothstep } from '../util.js';
import { Batch } from '../world/batch.js';

// Overall dimensions (metres). Origin: on the ground, centred between the axles' midpoint; +z is forward.
export const DIM = {
  frontZ: 1.38, rearZ: -1.34, wheelbase: 2.72, trackHalf: 0.85,
  rFront: 0.345, rRear: 0.365, wFront: 0.265, wRear: 0.315, height: 1.16, length: 4.5,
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
// Half cross-section control points P0..P7 from the underside centre, around the flank, to the roof centre.
// Proportions follow a long, low two-seat electric hypercar: pointed low nose, cab set back over a wide waist,
// broad rear haunches with a short ducktail deck, and a teardrop all-glass canopy.
const K = {
  wb: curve([[-2.24, 0.6], [-1.34, 0.8], [0, 0.84], [1.38, 0.8], [1.9, 0.7], [2.26, 0.44]]),
  yb: curve([[-2.24, 0.33], [-1.95, 0.25], [-1.34, 0.16], [0, 0.145], [1.38, 0.145], [2.0, 0.155], [2.26, 0.2]]),
  ws: curve([[-2.24, 0.76], [-1.9, 0.9], [-1.34, 0.975], [-0.6, 0.93], [0.4, 0.925], [1.38, 0.955], [1.9, 0.86], [2.26, 0.5]]),
  ys: curve([[-2.24, 0.38], [-1.34, 0.27], [0, 0.25], [1.38, 0.25], [2.0, 0.24], [2.26, 0.27]]),
  wm: curve([[-2.24, 0.82], [-1.95, 0.975], [-1.34, 1.04], [-0.8, 0.99], [-0.15, 0.925], [0.6, 0.945], [1.38, 1.0], [1.9, 0.9], [2.26, 0.55]]),
  ym: curve([[-2.24, 0.6], [-1.34, 0.64], [-0.75, 0.58], [0, 0.52], [0.75, 0.5], [1.38, 0.56], [1.9, 0.47], [2.26, 0.36]]),
  wsh: curve([[-2.24, 0.75], [-1.95, 0.9], [-1.34, 0.955], [-0.8, 0.915], [0, 0.865], [0.75, 0.875], [1.38, 0.905], [1.9, 0.78], [2.26, 0.44]]),
  ysh: curve([[-2.24, 0.8], [-1.95, 0.875], [-1.34, 0.92], [-0.8, 0.885], [0, 0.83], [0.75, 0.8], [1.38, 0.8], [1.9, 0.635], [2.26, 0.43]]),
  wg: curve([[-2.24, 0.66], [-1.5, 0.62], [-0.8, 0.72], [0, 0.765], [0.75, 0.75], [1.0, 0.71], [1.38, 0.64], [1.9, 0.52], [2.26, 0.32]]),
  yg: curve([[-2.24, 0.84], [-1.5, 0.955], [-0.8, 0.905], [0, 0.865], [0.75, 0.835], [1.0, 0.82], [1.38, 0.74], [1.9, 0.615], [2.26, 0.435]]),
  wr: curve([[-2.24, 0.4], [-1.5, 0.43], [-0.9, 0.55], [-0.1, 0.6], [0.35, 0.58], [1.0, 0.47], [1.38, 0.41], [1.9, 0.32], [2.26, 0.2]]),
};
const lin = (keys) => (x) => {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (x <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (x - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys[keys.length - 1][1];
};
const roofArc = curve([[-1.5, 0.985], [-0.9, 1.09], [-0.35, 1.152], [-0.05, 1.162], [0.35, 1.128]]);
const hoodArc = curve([[1.0, 0.828], [1.4, 0.738], [1.85, 0.618], [2.12, 0.515], [2.26, 0.43]]);
const deckArc = lin([[-2.24, 0.872], [-2.15, 0.9], [-1.95, 0.89], [-1.5, 0.985]]);
const yc = (z) => (z < -1.5 ? deckArc(z) : z <= 0.35 ? roofArc(z) : z < 1.0 ? lerp(1.128, 0.828, (z - 0.35) / 0.65) : hoodArc(z));
const roofEdge = curve([[-1.5, 0.975], [-0.9, 1.065], [-0.35, 1.118], [-0.05, 1.127], [0.35, 1.1]]);
const hoodEdge = curve([[1.0, 0.823], [1.38, 0.735], [1.85, 0.612], [2.12, 0.512], [2.26, 0.43]]);
const deckEdge = lin([[-2.24, 0.868], [-2.15, 0.894], [-1.95, 0.884], [-1.5, 0.975]]);
const yr = (z) => (z < -1.5 ? deckEdge(z) : z <= 0.35 ? roofEdge(z) : z < 1.0 ? lerp(1.1, 0.823, (z - 0.35) / 0.65) : hoodEdge(z));

const GLASS_Z0 = -1.5, GLASS_Z1 = 1.0, Z_TAIL = -2.24, Z_NOSE = 2.26;
const ARCH = [{ z: DIM.frontZ, r: DIM.rFront, a: DIM.rFront + 0.052 }, { z: DIM.rearZ, r: DIM.rRear, a: DIM.rRear + 0.052 }];

function controlRing(z) {
  const p = [
    [0, K.yb(z)], [K.wb(z), K.yb(z)], [K.ws(z), K.ys(z)], [K.wm(z), K.ym(z)],
    [K.wsh(z), K.ysh(z)], [K.wg(z), K.yg(z)], [K.wr(z), yr(z)], [0, yc(z)],
  ];
  for (const w of ARCH) {
    const dz = z - w.z;
    if (Math.abs(dz) < w.a) {
      const ya = w.r + Math.sqrt(w.a * w.a - dz * dz);
      // wheel-well roof, kept safely below the hood / deck skin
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
  let o = 0.13 * f * tri(z, GLASS_Z1, 0.55) - 0.15 * f * tri(z, GLASS_Z0, 0.6);
  o -= 0.4 * smoothstep(1.45, Z_NOSE, z) * x * x;   // rounded nose in plan view
  o += 0.26 * smoothstep(-1.65, Z_TAIL, z) * x * x;  // rounded tail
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
  const forced = [GLASS_Z0, GLASS_Z1, 0.35];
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
    for (const [i, dz, split] of [[0, -0.03, 3], [Z.length - 1, 0.035, 2]]) {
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

export class CarModel {
  constructor() {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);

    const m = (this.mats = {
      paint: new THREE.MeshPhysicalMaterial({ color: 0xcfd1ce, metalness: 0.12, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.13, envMapIntensity: 1.1 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x07080a, metalness: 0.35, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.35, sheenColor: 0x6a5230, sheenRoughness: 0.5 }),
      titan: new THREE.MeshStandardMaterial({ color: 0x8d9197, metalness: 0.92, roughness: 0.34 }),
      trim: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide }),
      lens: new THREE.MeshStandardMaterial({ color: 0x050607, metalness: 0.6, roughness: 0.15, side: THREE.DoubleSide }),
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

    const shell = buildShell(), shellMeshes = [];
    for (const k of ['paint', 'glass', 'trim']) {
      const mesh = new THREE.Mesh(shell[k], m[k] === m.trim ? new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.35, roughness: 0.5 }) : m[k]);
      mesh.castShadow = true;
      this.body.add(mesh);
      shellMeshes.push(mesh);
    }
    this.body.updateMatrixWorld(true);
    const add = (geo, mat, shadow = false) => { const o = new THREE.Mesh(geo, mat); o.castShadow = shadow; this.body.add(o); return o; };
    const FRONT = V3(0, 0, -1), BACK = V3(0, 0, 1);
    const fromFront = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, 4); };
    const fromBack = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, -4); };
    const fromSide = (sd, fn) => (u, v) => { const [z, y] = fn(u, v); return V3(sd * 3, y, z); };

    // ---- front: closed full-width light bar, slim corner headlights, black lower intake
    add(projected(shellMeshes, 40, 2, fromFront((u, v) => {
      const x = lerp(-0.86, 0.86, u), e = Math.abs(x) / 0.86;
      return [x, 0.405 + e * e * 0.1 + lerp(-0.008, 0.008, v)];
    }), FRONT, 0.006), m.head);
    for (const sd of [1, -1]) {
      // lamp housing (dark glass) and the slim almond lamp inside it
      add(projected(shellMeshes, 14, 3, fromFront((u, v) => {
        const x = sd * lerp(0.6, 0.9, u), t = Math.sin(u * Math.PI);
        return [x, 0.5 + u * 0.085 + lerp(-1, 1, v) * (0.012 + t * 0.026)];
      }), FRONT, 0.004), m.lens);
      add(projected(shellMeshes, 14, 2, fromFront((u, v) => {
        const x = sd * lerp(0.63, 0.88, u), t = Math.sin(u * Math.PI);
        return [x, 0.503 + u * 0.085 + lerp(-1, 1, v) * (0.004 + t * 0.008)];
      }), FRONT, 0.007), m.head);
    }
    add(projected(shellMeshes, 30, 3, fromFront((u, v) => {
      const x = lerp(-0.7, 0.7, u), e = Math.abs(x) / 0.7;
      return [x, lerp(0.2 + e * 0.03, 0.3 - e * e * 0.03, v)];
    }), FRONT, 0.004), m.trim);

    // ---- rear: thin full-width tail light under the ducktail lip that wraps around both corners
    add(projected(shellMeshes, 40, 2, fromBack((u, v) => [lerp(-0.74, 0.74, u), 0.8 + lerp(-0.009, 0.009, v)]), BACK, 0.006), m.tail);
    for (const sd of [1, -1]) {
      add(projected(shellMeshes, 10, 2, fromSide(sd, (u, v) => [lerp(-2.2, -1.86, u), 0.8 + u * 0.035 + lerp(-0.009, 0.009, v) * (1 - u * 0.6)]), V3(-sd, 0, 0), 0.006), m.tail);
    }
    // black rear fascia with the thruster bay and diffuser
    add(projected(shellMeshes, 26, 5, fromBack((u, v) => {
      const x = lerp(-0.74, 0.74, u), e = Math.abs(x) / 0.74;
      return [x, lerp(0.35 + e * e * 0.04, 0.58 - e * e * 0.12, v)];
    }), BACK, 0.004), m.trim);
    for (const x of [-0.5, -0.36, 0.36, 0.5]) add(new THREE.BoxGeometry(0.018, 0.1, 0.32).translate(x, 0.36, Z_TAIL + 0.2), m.trim);

    // ---- sides: intake ahead of the rear wheels, door shut lines, mirrors
    for (const sd of [1, -1]) {
      add(projected(shellMeshes, 10, 4, fromSide(sd, (u, v) => {
        const z = lerp(-1.0, -0.5, u), t = 1 - u;
        return [z, lerp(0.44 + 0.03 * u, 0.44 + 0.03 * u + 0.012 + 0.07 * t * t, v)];
      }), V3(-sd, 0, 0), 0.004), m.trim);
      for (const z of [0.66, -0.62]) add(projected(shellMeshes, 2, 10, fromSide(sd, (u, v) => [z + lerp(-0.0025, 0.0025, u) + (z > 0 ? -v * 0.03 : v * 0.02), lerp(0.3, 0.84, v)]), V3(-sd, 0, 0), 0.003), m.trim);
      add(new THREE.BoxGeometry(0.13, 0.02, 0.04).translate(sd * 0.9, 0.868, 0.62), m.trim);
      add(new THREE.BoxGeometry(0.03, 0.05, 0.12).translate(sd * 0.98, 0.876, 0.61), m.paint, true);
    }

    // ---- three rear thruster nozzles in the fascia
    this.nozzles = [];
    for (const x of [-0.19, 0, 0.19]) {
      _rc.set(V3(x, 0.47, -4), BACK);
      const hit = _rc.intersectObjects(shellMeshes, false)[0];
      const z = hit ? hit.point.z : Z_TAIL + 0.08;
      add(new THREE.CylinderGeometry(0.066, 0.082, 0.14, 14).rotateX(Math.PI / 2).translate(x, 0.47, z + 0.03), m.titan);
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 14).rotateX(Math.PI / 2).translate(x, 0.47, z - 0.04), m.trim);
      add(new THREE.CircleGeometry(0.048, 14).rotateY(Math.PI).translate(x, 0.47, z - 0.052), m.nozzle);
      this.nozzles.push(V3(x, 0.47, z - 0.06));
    }

    // ---- wheels: pivot (fold) -> steer -> spin, plus flush fender skirts that close over the arches in flight
    this.wheels = [];
    this.liftPoints = [];
    const defs = [
      { z: DIM.frontZ, s: 1, r: DIM.rFront, w: DIM.wFront, front: true }, { z: DIM.frontZ, s: -1, r: DIM.rFront, w: DIM.wFront, front: true },
      { z: DIM.rearZ, s: 1, r: DIM.rRear, w: DIM.wRear }, { z: DIM.rearZ, s: -1, r: DIM.rRear, w: DIM.wRear },
    ];
    const jetMat = (this.jetMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.6, 3.4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.skirts = [];
    for (const d of defs) {
      const pivot = new THREE.Group(), steer = new THREE.Group(), spin = new THREE.Group();
      const x = d.s * (DIM.trackHalf + (d.front ? 0 : 0.012) - d.w / 2 + 0.13);
      pivot.position.set(x, d.r, d.z);
      const wheel = buildWheel(d.r, d.w, m);
      if (d.s < 0) wheel.rotation.y = Math.PI;
      spin.add(wheel);
      steer.add(spin);
      pivot.add(steer);
      // glowing lift jet on the outer wheel face: it points straight down once the wheel lies flat
      const jet = new THREE.Mesh(new THREE.RingGeometry(d.r * 0.25, d.r * 0.78, 22).rotateY(d.s > 0 ? Math.PI / 2 : -Math.PI / 2), jetMat);
      jet.position.x = d.s * (d.w / 2 + 0.014);
      pivot.add(jet);
      this.body.add(pivot);
      const tuck = V3(d.s * 0.56, 0.5, d.z);
      this.wheels.push({ pivot, steer, spin, home: pivot.position.clone(), tuck, ...d });
      this.liftPoints.push(V3(tuck.x, tuck.y - d.w / 2 - 0.02, d.z));
      this.skirts.push(this.buildSkirt(d, m.paint));
    }
    this.fold = -1;
    this.spinAngle = 0;
    this.setPaint(PAINTS[0]);
    this.pose(0, 0, 0, 0);
  }

  // Body-coloured panel that slides down over a wheel arch like a shutter.
  buildSkirt(d, mat) {
    const a = d.r + 0.052, cols = 14, rows = 6, n = cols * rows;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const p = j * cols + i, q = p + 1, r = p + cols + 1, t = p + cols;
      if (d.s > 0) idx.push(p, q, r, p, r, t); else idx.push(p, r, q, p, t, r);
    }
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    this.body.add(mesh);
    return { mesh, geo, d, a, cols, rows, k: -1 };
  }

  updateSkirt(sk, k) {
    if (Math.abs(k - sk.k) < 1e-4) return;
    sk.k = k;
    sk.mesh.visible = k > 0.002;
    if (!sk.mesh.visible) return;
    const { d, a, cols, rows } = sk, P = sk.geo.attributes.position;
    for (let i = 0; i < cols; i++) {
      const dz = lerp(-a, a, i / (cols - 1)) * 0.995, z = d.z + dz;
      const top = d.r + Math.sqrt(Math.max(0, a * a - dz * dz)) + 0.012;
      const bottom = top - (top - K.ys(z) - 0.005) * k;
      for (let j = 0; j < rows; j++) {
        const y = lerp(top, bottom, j / (rows - 1)), x = d.s * (flankX(z, y) + 0.004);
        P.setXYZ(j * cols + i, x, y, z);
      }
    }
    P.needsUpdate = true;
    sk.geo.computeVertexNormals();
    sk.geo.computeBoundingSphere();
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
  // Folding: each wheel swings flat and tucks up into its arch, then a body-coloured skirt closes over the arch.
  pose(fold, steer, spinDelta, hover) {
    this.spinAngle += spinDelta;
    const swing = smoothstep(0, 0.62, fold), cover = smoothstep(0.55, 1, fold);
    for (const w of this.wheels) {
      w.pivot.rotation.z = -w.s * swing * Math.PI / 2;
      const lift = smoothstep(0.15, 0.62, fold);
      w.pivot.position.set(lerp(w.home.x, w.tuck.x, swing), lerp(w.home.y, w.tuck.y, lift), w.home.z);
      w.steer.rotation.y = w.front ? steer * (1 - swing) : 0;
      w.spin.rotation.x = this.spinAngle * (1 - swing);
    }
    if (fold !== this.fold) for (const sk of this.skirts) this.updateSkirt(sk, cover);
    this.fold = fold;
    this.jetMat.opacity = swing * hover;
  }

  setLights(brake, night) {
    const t = this.mats.tail.color, k = 1 + brake * 1.6 + night * 0.3;
    t.setRGB(3.4 * k, 0.07 * k, 0.05 * k);
    const h = 3.2 + night * 3;
    this.mats.head.color.setRGB(h, h * 1.03, h * 1.12);
  }

  setThrust(v) {
    this.mats.nozzle.color.setRGB(3 * v, 5 * v, 7 * v);
  }
}
