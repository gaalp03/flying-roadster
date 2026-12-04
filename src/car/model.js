import * as THREE from 'three';
import { curve, clamp, lerp, smoothstep } from '../util.js';
import { Batch } from '../world/batch.js';

// Hand-built procedural roadster (no imported meshes). Origin: on the ground, centred between the axles; +z forward.
export const DIM = {
  frontZ: 1.38, rearZ: -1.34, wheelbase: 2.72, trackHalf: 0.85,
  rFront: 0.34, rRear: 0.37, wFront: 0.27, wRear: 0.32, height: 1.09, length: 4.6,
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
  { id: 'aurum', name: 'Aurum Leaf', color: '#d9b45c', metal: 1, rough: 0.16, coat: 1, cost: null, cores: true },
];

// ---------------------------------------------------------------- body
// The body is built from separate hard-surface panels that meet on shared crease lines:
// hood/deck (with a centre crease on the hood), flanks (crease -> sill, with wheel-arch cut-outs), black sills and
// floor, nose and Kamm-tail faces, and a separate glass canopy bubble. Separate panels keep the creases sharp.
// Proportions: a very low dart. Long, almost flat hood (~56 % of the length) from a pointed nose to a windshield that
// starts behind mid-wheelbase; a small glass cockpit sits over the rear axle; wide, low rear haunches; short Kamm tail.
const Z_NOSE = 2.42, Z_TAIL = -2.18, Z_C0 = -0.15, Z_C1 = -2.0;
const Y_FLOOR = 0.14, Y_SILL = 0.27;
// body-colour skin reaches lower at the nose so the black chin stays a thin splitter
const yS = (z) => Y_SILL - 0.045 * smoothstep(1.85, 2.4, z) + 0.02 * smoothstep(-1.85, -2.18, z);
const ARCH = [{ z: DIM.frontZ, r: DIM.rFront, a: DIM.rFront + 0.03 }, { z: DIM.rearZ, r: DIM.rRear, a: DIM.rRear + 0.035 }];

const cv = (keys) => curve(keys.slice().sort((a, b) => a[0] - b[0]));
const P = {
  // shoulder crease that runs unbroken from the nose tip to the tail
  ySh: cv([[-2.18, 0.735], [-1.95, 0.775], [-1.5, 0.82], [-1.2, 0.822], [-0.75, 0.786], [-0.15, 0.752], [0.5, 0.742], [1.0, 0.742], [1.38, 0.745], [1.75, 0.69], [2.1, 0.57], [2.42, 0.4]]),
  wSh: cv([[-2.18, 0.84], [-1.95, 0.93], [-1.5, 0.975], [-1.2, 0.97], [-0.75, 0.92], [-0.15, 0.875], [0.5, 0.87], [1.0, 0.885], [1.38, 0.895], [1.65, 0.84], [1.95, 0.66], [2.2, 0.42], [2.42, 0.1]]),
  bulge: cv([[-2.18, 0.03], [-1.7, 0.07], [-1.34, 0.08], [-0.8, 0.055], [0, 0.045], [0.8, 0.05], [1.38, 0.055], [2.0, 0.035], [2.42, 0.01]]),
  // hood centre line: a long, nearly flat plane rising gently to the glass
  yHood: cv([[Z_C0, 0.758], [0.4, 0.738], [1.0, 0.712], [1.4, 0.69], [1.8, 0.635], [2.1, 0.56], [2.3, 0.475], [2.42, 0.4]]),
  yDeck: cv([[Z_TAIL, 0.73], [Z_C1, 0.755]]),
  // how far the fender crown reaches in from the crease before the hood plane takes over
  fw: cv([[-2.18, 0.2], [-1.3, 0.26], [Z_C0, 0.16], [0.6, 0.22], [1.38, 0.26], [1.9, 0.18], [2.42, 0.03]]),
  // canopy: base outline on the deck and the crown line
  wB: cv([[Z_C0, 0.62], [-0.4, 0.69], [-0.9, 0.72], [-1.3, 0.7], [-1.65, 0.6], [-1.85, 0.46], [Z_C1, 0.3]]),
  yB: cv([[Z_C0, 0.755], [-0.6, 0.765], [-1.3, 0.775], [Z_C1, 0.755]]),
  yT: cv([[Z_C0, 0.758], [-0.35, 0.86], [-0.62, 0.935], [-0.9, 0.98], [-1.15, 0.992], [-1.42, 0.965], [-1.68, 0.9], [-1.88, 0.83], [Z_C1, 0.772]]),
};
const wMax = (z) => P.wSh(z) + P.bulge(z);
const wSill = (z) => wMax(z) - 0.055;
function archTop(z) {
  let y = 0;
  for (const w of ARCH) { const dz = z - w.z; if (Math.abs(dz) < w.a) y = Math.max(y, w.r + Math.sqrt(w.a * w.a - dz * dz)); }
  return y;
}
const inArch = (z) => ARCH.some((w) => Math.abs(z - w.z) < Math.sqrt(w.a * w.a - (w.r - Y_SILL) ** 2));
// flank x at height y (wheel arches ignored): a smooth tumblehome from the sill out to the widest line and back to the crease
function sideX(z, y) {
  const y0 = yS(z), y1 = P.ySh(z), u = clamp((y - y0) / (y1 - y0), 0, 1);
  const a = wSill(z), b = wMax(z), c = P.wSh(z), um = 0.5;
  // quadratic through (0,a), (um,b), (1,c)
  const l0 = ((u - um) * (u - 1)) / (um * 1), l1 = (u * (u - 1)) / (um * (um - 1)), l2 = (u * (u - um)) / (1 * (1 - um));
  return a * l0 + b * l1 + c * l2;
}
const hermite = (t) => t * t * (3 - 2 * t);

function stationsZ() {
  const z = [];
  for (let v = Z_TAIL; v < Z_NOSE - 0.02; v += 0.055) z.push(v);
  z.push(Z_NOSE);
  for (const w of ARCH) for (let k = 0; k <= 16; k++) z.push(w.z + w.a * Math.cos((k / 16) * Math.PI) * 0.999);
  z.push(Z_C0, Z_C0 - 0.06, Z_C1, Z_C1 + 0.05);
  z.sort((a, b) => a - b);
  return z.filter((v, i) => i === 0 || v - z[i - 1] > 0.012);
}

// Surface sheet from station rows of +x points, mirrored to -x. Winding is chosen per side so normals face `out`.
function sheet(rows, out) {
  const pos = [], idx = [], nr = rows.length, nc = rows[0].length;
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (const row of rows) for (const p of row) pos.push(p[0] * side, p[1], p[2]);
    let flip = false;
    search: for (let i = Math.floor(nr / 2); i < nr - 1; i++) {
      for (let j = 0; j < nc - 1; j++) {
        const A = rows[i][j], B = rows[i + 1][j], C = rows[i][j + 1];
        const u = [(B[0] - A[0]) * side, B[1] - A[1], B[2] - A[2]], v = [(C[0] - A[0]) * side, C[1] - A[1], C[2] - A[2]];
        const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const len = Math.hypot(n[0], n[1], n[2]);
        if (len < 1e-7) continue;
        const o = out(A, side);
        flip = n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0;
        break search;
      }
    }
    for (let i = 0; i < nr - 1; i++) {
      for (let j = 0; j < nc - 1; j++) {
        const a = base + i * nc + j, b = a + nc, c = b + 1, d = a + 1;
        if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Fan that closes the open end of a sheet (nose and tail faces); out: +1 faces +z, -1 faces -z.
function cap(ring, centre, out) {
  const pos = [...centre], idx = [];
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (const p of ring) pos.push(p[0] * side, p[1], p[2]);
    for (let i = 0; i < ring.length - 1; i++) {
      const a = base + i, b = a + 1;
      const ax = pos[a * 3] - centre[0], ay = pos[a * 3 + 1] - centre[1], bx = pos[b * 3] - centre[0], by = pos[b * 3 + 1] - centre[1];
      const nz = ax * by - ay * bx;
      if (Math.abs(nz) < 1e-9) continue;
      if ((nz > 0) === (out > 0)) idx.push(0, a, b); else idx.push(0, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function deckRow(z) {
  const ys = P.ySh(z), ws = P.wSh(z), pts = [];
  const cabin = z < Z_C0 - 0.001 && z > Z_C1 + 0.001;
  const rear = z <= Z_C1 + 0.001;
  const yc = rear ? P.yDeck(z) : P.yHood(z);
  const hood = (x) => yc + (rear ? 0.004 : 0.014) - (rear ? 0.02 : 0.035) * (x / 0.7);
  const ix = cabin ? P.wB(z) : 0, iy = cabin ? P.yB(z) : hood(0);
  const xj = Math.max(ix + 0.02, ws - P.fw(z)), yj = cabin ? lerp(iy, ys, 0.25) : hood(xj);
  const xc = ws - Math.min(0.08, (ws - xj) * 0.35), yCrown = Math.max(ys, yj) + 0.012 * smoothstep(0, 0.1, ws - xj);
  pts.push([ws, ys, z], [lerp(ws, xc, 0.55), lerp(ys, yCrown, 0.8), z], [xc, yCrown, z]);
  for (let k = 1; k <= 4; k++) { const t = hermite(k / 4); pts.push([lerp(xc, xj, k / 4), lerp(yCrown, yj, t), z]); }
  for (let k = 1; k <= 4; k++) { const t = k / 4, x = lerp(xj, ix, t); pts.push([x, cabin ? lerp(yj, iy, t) : hood(x), z]); }
  return pts;
}

// deck height at (x, z), for keeping parts below the skin
function deckY(x, z) {
  const row = deckRow(z);
  for (let i = 0; i < row.length - 1; i++) {
    const a = row[i], b = row[i + 1];
    if ((x <= a[0] && x >= b[0]) || (x >= a[0] && x <= b[0])) return lerp(a[1], b[1], (x - a[0]) / ((b[0] - a[0]) || 1e-6));
  }
  return row[row.length - 1][1];
}

function sideRow(z) {
  const ys = P.ySh(z), low = Math.max(yS(z), archTop(z)), pts = [];
  for (let k = 0; k <= 10; k++) {
    const t = k / 10, y = lerp(ys, low, 1 - Math.pow(1 - t, 1.3));
    pts.push([sideX(z, y), y, z]);
  }
  return pts;
}

function lowerRow(z) {
  const w = wSill(z), t = yS(z);
  return [[w, t, z], [w - 0.012, lerp(t, Y_FLOOR, 0.6), z], [w - 0.05, Y_FLOOR + 0.008, z], [w - 0.1, Y_FLOOR, z], [0, Y_FLOOR, z]];
}

function canopyRow(z) {
  const wb = P.wB(z), yb = P.yB(z), yt = Math.max(yb + 0.004, P.yT(z)), pts = [];
  for (let k = 0; k <= 12; k++) {
    const th = (k / 12) * Math.PI * 0.5;
    pts.push([wb * Math.pow(Math.cos(th), 0.72), yb + (yt - yb) * Math.pow(Math.sin(th), 0.8), z]);
  }
  return pts;
}

function buildBody() {
  const Z = stationsZ();
  const up = () => [0, 1, 0], outX = (p, s) => [s, 0.25, 0];
  const deckRows = Z.map(deckRow), sideRows = Z.map(sideRow);
  const parts = {
    deck: sheet(deckRows, up),
    side: sheet(sideRows, outX),
  };
  // black sills/lower body: three runs between the wheel arches
  const runs = [[], [], []];
  for (const z of Z) {
    if (inArch(z)) continue;
    runs[z < DIM.rearZ ? 0 : z < DIM.frontZ ? 1 : 2].push(lowerRow(z));
  }
  parts.lower = runs.filter((r) => r.length > 1).map((r) => sheet(r, (p, s) => [s, -0.6, 0]));
  // nose and Kamm-tail faces (body colour) and their black lower parts
  const ringAt = (z) => { const sr = sideRows[Z.indexOf(z)].slice().reverse(); return [[0, sr[0][1], z], ...sr, ...deckRows[Z.indexOf(z)].slice(1)]; };
  parts.noseCap = cap(ringAt(Z_NOSE), [0, 0.37, Z_NOSE + 0.03], 1);
  parts.tailCap = cap(ringAt(Z_TAIL), [0, 0.5, Z_TAIL - 0.012], -1);
  parts.noseLow = cap(lowerRow(Z_NOSE), [0, (yS(Z_NOSE) + Y_FLOOR) / 2, Z_NOSE + 0.01], 1);
  parts.tailLow = cap(lowerRow(Z_TAIL), [0, (yS(Z_TAIL) + Y_FLOOR) / 2, Z_TAIL - 0.01], -1);
  // underside
  parts.floor = new THREE.BufferGeometry();
  {
    const pos = [], idx = [];
    for (const w of ARCH) {
      const h = Math.sqrt(w.a * w.a - (w.r - Y_SILL) ** 2) + 0.03, n = pos.length / 3;
      pos.push(-0.43, Y_FLOOR, w.z - h, 0.43, Y_FLOOR, w.z - h, 0.43, Y_FLOOR, w.z + h, -0.43, Y_FLOOR, w.z + h);
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    parts.floor.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    parts.floor.setIndex(idx);
    parts.floor.computeVertexNormals();
  }
  // canopy
  const cz = Z.filter((z) => z <= Z_C0 + 1e-4 && z >= Z_C1 - 1e-4);
  parts.canopy = sheet(cz.map(canopyRow), (p, s) => [s * 0.3, 1, 0]);
  return parts;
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

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Cockpit seen through the canopy: tub walls, dash, yoke, two bucket seats with headrests, centre console.
function buildInterior(m) {
  const g = new THREE.Group();
  const B = (w, h, d, x, y, z, mat, rx = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); o.rotation.x = rx; g.add(o); return o; };
  const pos = [], idx = [];
  const quad = (a, b, c, d) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  const zs = []; for (let z = Z_C0 - 0.04; z > Z_C1 + 0.06; z -= 0.08) zs.push(z);
  for (let i = 0; i < zs.length - 1; i++) {
    const z0 = zs[i], z1 = zs[i + 1], a = P.wB(z0) - 0.012, b = P.wB(z1) - 0.012;
    for (const sd of [1, -1]) quad([sd * a, 0.3, z0], [sd * b, 0.3, z1], [sd * b, P.yB(z1) - 0.004, z1], [sd * a, P.yB(z0) - 0.004, z0]);
    quad([-a, 0.3, z0], [a, 0.3, z0], [b, 0.3, z1], [-b, 0.3, z1]);
  }
  const tub = new THREE.BufferGeometry();
  tub.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tub.setIndex(idx);
  tub.computeVertexNormals();
  g.add(new THREE.Mesh(tub, m.cabin));
  const wf = P.wB(Z_C0 - 0.05);
  B(wf * 2, 0.46, 0.03, 0, 0.53, Z_C0 - 0.05, m.cabin);                  // front bulkhead under the windshield base
  B(1.3, 0.12, 0.3, 0, 0.66, -0.36, m.cabin, -0.18);                    // dash
  B(1.16, 0.015, 0.2, 0, 0.725, -0.39, m.trimSoft, -0.18);             // dash top
  B(0.26, 0.13, 0.012, 0, 0.69, -0.5, m.screen, -0.5);                  // centre screen
  B(0.18, 0.16, 0.95, 0, 0.4, -0.95, m.cabin);                           // centre console
  B(1.1, 0.5, 0.03, 0, 0.56, -1.5, m.cabin);                             // bulkhead behind the seats
  B(0.84, 0.02, 0.44, 0, 0.77, -1.72, m.cabin);                          // shelf under the rear glass
  for (const sd of [1, -1]) {
    const x = sd * 0.33;
    B(0.44, 0.08, 0.46, x, 0.34, -1.0, m.seat);                          // cushion
    B(0.46, 0.05, 0.4, x, 0.385, -1.0, m.seatSide);                      // bolsters
    B(0.44, 0.5, 0.09, x, 0.58, -1.28, m.seat, -0.42);                   // backrest
    B(0.48, 0.46, 0.04, x, 0.56, -1.32, m.seatSide, -0.42);              // shell
    B(0.24, 0.13, 0.08, x, 0.83, -1.42, m.seat, -0.42);                  // headrest
  }
  // yoke: open-top rectangular wheel with two grips on a hub
  const yoke = new THREE.Group();
  const Y = (w, h, d, x, y, mat = m.trimSoft) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, 0); yoke.add(o); };
  Y(0.3, 0.028, 0.03, 0, -0.055);              // lower bar
  Y(0.034, 0.12, 0.034, -0.15, -0.005);        // left grip
  Y(0.034, 0.12, 0.034, 0.15, -0.005);         // right grip
  Y(0.11, 0.06, 0.04, 0, -0.03, m.seatSide);  // hub
  Y(0.06, 0.012, 0.012, 0, 0.01, m.screen);  // hub light
  yoke.position.set(0.33, 0.68, -0.62);
  yoke.rotation.x = -0.55;
  g.add(yoke);
  B(0.05, 0.05, 0.16, 0.33, 0.65, -0.54, m.trimSoft, -0.55);
  B(0.06, 0.04, 0.02, 0.33, 0.715, -0.5, m.screen, -0.6);             // driver display
  return g;
}

export class CarModel {
  constructor() {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);

    const m = (this.mats = {
      paint: new THREE.MeshPhysicalMaterial({ color: 0xcfd1ce, metalness: 0.12, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.1 }),
      // panoramic glass canopy: real transmission (refraction of the cabin behind it) on the higher quality tiers
      glassT: new THREE.MeshPhysicalMaterial({ color: 0xeefaf7, metalness: 0, roughness: 0.03, transmission: 0.9, ior: 1.5, thickness: 0.05,
        attenuationColor: new THREE.Color(0xb8e2d8), attenuationDistance: 0.9, specularIntensity: 1, envMapIntensity: 1.3, clearcoat: 1, clearcoatRoughness: 0.02 }),
      // fallback for the low tier: clear glass that adds reflections and only slightly dims the cabin
      glassF: new THREE.MeshPhysicalMaterial({ color: 0x0b1614, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.22, depthWrite: false, envMapIntensity: 1.6,
        clearcoat: 1, clearcoatRoughness: 0.03, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation }),
      black: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.3, roughness: 0.55 }),
      trim: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide }),
      liner: new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.9, metalness: 0, side: THREE.DoubleSide }),
      lens: new THREE.MeshStandardMaterial({ color: 0x050607, metalness: 0.6, roughness: 0.15, side: THREE.DoubleSide }),
      titan: new THREE.MeshStandardMaterial({ color: 0x9a9da3, metalness: 0.95, roughness: 0.3, side: THREE.DoubleSide }),
      cabin: new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide }),
      trimSoft: new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.28, metalness: 0.8 }),
      seat: new THREE.MeshStandardMaterial({ color: 0xe6e2da, roughness: 0.62, metalness: 0 }),
      seatSide: new THREE.MeshStandardMaterial({ color: 0x1e1f23, roughness: 0.6, metalness: 0.1 }),
      screen: new THREE.MeshBasicMaterial({ color: 0x2a5378 }),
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

    const parts = buildBody(), solid = [];
    const add = (geo, mat, shadow = false) => { const o = new THREE.Mesh(geo, mat); o.castShadow = shadow; this.body.add(o); return o; };
    for (const k of ['deck', 'side', 'noseCap', 'tailCap']) solid.push(add(parts[k], m.paint, true));
    for (const g of parts.lower) solid.push(add(g, m.black, true));
    solid.push(add(parts.noseLow, m.black), add(parts.tailLow, m.black), add(parts.floor, m.black));
    this.body.add(buildInterior(m));
    this.canopy = add(parts.canopy, m.glassT);
    this.canopy.renderOrder = 3;
    this.body.updateMatrixWorld(true);

    const FRONT = V3(0, 0, -1), BACK = V3(0, 0, 1), SIDE = (sd) => V3(-sd, 0, 0);
    const fromFront = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, 5); };
    const fromBack = (fn) => (u, v) => { const [x, y] = fn(u, v); return V3(x, y, -5); };
    const fromSide = (sd, fn) => (u, v) => { const [z, y] = fn(u, v); return V3(sd * 3, y, z); };
    // z on the crease where its half-width equals x (front or rear end)
    const creaseZ = (x, front) => { let lo = front ? 1.2 : Z_TAIL, hi = front ? Z_NOSE : -1.2; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if ((P.wSh(mid) > x) === front) lo = mid; else hi = mid; } return (lo + hi) / 2; };

    // ---- nose: one thin, straight, continuous light bar across the whole closed face; lamp slivers at its ends
    const BAR_Y = 0.365;
    add(projected(solid, 64, 2, fromFront((u, v) => [lerp(-0.7, 0.7, u), BAR_Y + lerp(-0.0055, 0.0055, v)]), FRONT, 0.005), m.head);
    for (const sd of [1, -1]) {
      add(projected(solid, 14, 3, fromFront((u, v) => {
        const t = Math.sin(Math.pow(u, 0.8) * Math.PI);
        return [sd * lerp(0.6, 0.84, u), BAR_Y + u * 0.035 + lerp(-1, 1, v) * (0.006 + 0.022 * t)];
      }), FRONT, 0.003), m.lens);
      add(projected(solid, 14, 2, fromFront((u, v) => {
        const t = Math.sin(Math.pow(u, 0.8) * Math.PI);
        return [sd * lerp(0.62, 0.82, u), BAR_Y + 0.002 + u * 0.035 + lerp(-1, 1, v) * (0.003 + 0.01 * t)];
      }), FRONT, 0.006), m.head);
    }
    // thin black splitter under the closed face
    add(projected(solid, 30, 2, fromFront((u, v) => [lerp(-0.6, 0.6, u), lerp(0.228, 0.248, v)]), FRONT, 0.004), m.trim);

    // ---- tail: full-width light bar under the crease that wraps the corners; smooth valence, black diffuser
    add(projected(solid, 60, 2, fromBack((u, v) => {
      const x = lerp(-0.8, 0.8, u), y = P.ySh(Z_TAIL) - 0.03;
      return [x, y + lerp(-0.008, 0.008, v)];
    }), BACK, 0.005), m.tail);
    for (const sd of [1, -1]) add(projected(solid, 12, 2, fromSide(sd, (u, v) => { const z = lerp(-2.16, -1.9, u); return [z, P.ySh(z) - 0.03 + lerp(-1, 1, v) * 0.008 * (1 - u * 0.6)]; }), SIDE(sd), 0.005), m.tail);
    add(projected(solid, 30, 3, fromBack((u, v) => {
      const x = lerp(-0.74, 0.74, u), e = Math.abs(x) / 0.74;
      return [x, lerp(0.27, 0.37 - e * e * 0.05, v)];
    }), BACK, 0.004), m.trim);
    for (const x of [-0.62, -0.5, 0.5, 0.62]) add(new THREE.BoxGeometry(0.012, 0.07, 0.26).translate(x, 0.18, Z_TAIL + 0.14), m.trim);

    // ---- three cold-gas thrusters integrated in the diffuser behind a sliding shutter
    let zr = Infinity;
    for (const [hx, hy] of [[-0.24, 0.2], [0.24, 0.2], [-0.24, 0.31], [0.24, 0.31], [0, 0.255]]) {
      _rc.set(V3(hx, hy, -5), BACK);
      const hit = _rc.intersectObjects(solid, false)[0];
      if (hit) zr = Math.min(zr, hit.point.z);
    }
    if (!isFinite(zr)) zr = Z_TAIL;
    // recessed dark bay in the diffuser with three short bell nozzles (exit rim + glowing throat)
    add(projected(solid, 14, 4, fromBack((u, v) => [lerp(-0.25, 0.25, u), lerp(0.19, 0.32, v)]), BACK, 0.006), m.lens);
    this.nozzles = [];
    const bell = new THREE.LatheGeometry([[0.03, 0.03], [0.036, 0.018], [0.046, 0.006], [0.052, 0]].map((p) => new THREE.Vector2(p[0], p[1])), 20).rotateX(Math.PI / 2);
    for (const x of [-0.15, 0, 0.15]) {
      add(bell.clone().translate(x, 0.255, zr - 0.016), m.titan);
      add(new THREE.CircleGeometry(0.031, 16).rotateY(Math.PI).translate(x, 0.255, zr - 0.008), m.nozzle);
      this.nozzles.push(V3(x, 0.255, zr - 0.02));
    }
    this.shutter = add(new THREE.BoxGeometry(0.52, 0.14, 0.008), m.black);
    this.shutterY = 0.255;
    this.shutter.position.set(0, this.shutterY, zr - 0.024);
    this.flap = 0;

    // ---- flanks: intake behind the front wheel, door shut lines, camera pods instead of mirrors
    for (const sd of [1, -1]) {
      add(projected(solid, 12, 5, fromSide(sd, (u, v) => {
        const z = lerp(0.98, 0.52, u), h = 0.15 * Math.pow(1 - u, 0.6) + 0.012;
        return [z, lerp(0.47 - h * 0.5, 0.47 + h * 0.5, v)];
      }), SIDE(sd), 0.004), m.trim);
      for (const [z, lean] of [[0.42, -0.05], [-0.62, 0.05]]) add(projected(solid, 2, 12, fromSide(sd, (u, v) => [z + lerp(-0.0025, 0.0025, u) + lean * v, lerp(0.3, P.ySh(z) - 0.02, v)]), SIDE(sd), 0.003), m.trim);
      const pod = add(new THREE.CylinderGeometry(0.022, 0.03, 0.1, 10).rotateX(Math.PI / 2).translate(sd * (P.wB(-0.3) + 0.06), P.yB(-0.3) + 0.04, -0.3), m.paint, true);
      pod.geometry.computeVertexNormals();
    }
    // canopy base seal
    {
      const pos = [], idx = [], zs = []; for (let z = Z_C0; z >= Z_C1; z -= 0.05) zs.push(z);
      for (const sd of [1, -1]) {
        const b = pos.length / 3;
        zs.forEach((z, i) => { const w = P.wB(z), y = P.yB(z); pos.push(sd * (w + 0.012), y + 0.004, z, sd * (w - 0.004), y + 0.016, z); if (i) idx.push(b + i * 2 - 2, b + i * 2, b + i * 2 + 1, b + i * 2 - 2, b + i * 2 + 1, b + i * 2 - 1); });
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      add(g, m.trim);
    }

    // ---- wheel arches: rolled body-colour lips and dark wells
    for (const w of ARCH) {
      const th0 = -Math.asin((w.r - Y_SILL) / w.a);
      for (const sd of [1, -1]) {
        const pts = [];
        for (let k = 0; k <= 24; k++) {
          const th = lerp(th0, Math.PI - th0, k / 24), z = w.z + w.a * Math.cos(th), y = w.r + w.a * Math.sin(th);
          pts.push(V3(sd * (sideX(z, y) - 0.006), y + 0.004, z));
        }
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.016, 6, false), m.paint, true);
        // well liner: a half tube over the wheel, kept under the deck skin everywhere
        const xo = wSill(w.z) - 0.02, xi = 0.43, pos = [], idx = [], nx = 8, nt = 24;
        for (let i = 0; i <= nx; i++) {
          const x = lerp(xi, xo, i / nx);
          for (let j = 0; j <= nt; j++) {
            const th = (j / nt) * Math.PI, z = w.z + (w.a + 0.01) * Math.cos(th);
            const y = Math.min(w.r + (w.a + 0.01) * Math.sin(th), deckY(x, z) - 0.025);
            pos.push(sd * x, Math.max(Y_FLOOR, y), z);
            if (i && j) { const a = (i - 1) * (nt + 1) + j - 1, b = a + nt + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
          }
        }
        // inner wall of the well
        const base = pos.length / 3;
        for (let j = 0; j <= nt; j++) { const p0 = j * 3; pos.push(sd * xi, Y_FLOOR, pos[p0 + 2]); }
        for (let j = 0; j < nt; j++) idx.push(j, j + 1, base + j + 1, j, base + j + 1, base + j);
        const lg = new THREE.BufferGeometry();
        lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        lg.setIndex(idx);
        lg.computeVertexNormals();
        (this.liners = this.liners || {})[`${w.z}:${sd}`] = add(lg, m.liner);
      }
    }

    // ---- wheels: pivot (fold) -> steer -> spin, plus the covers that seal the arches in flight
    this.wheels = [];
    this.liftPoints = [];
    this.covers = [];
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
      this.body.add(pivot);
      const tuck = V3(d.s * 0.55, 0.45, d.z);
      this.wheels.push({ pivot, steer, spin, home: pivot.position.clone(), tuck, ...d });
      this.liftPoints.push(V3(d.s * 0.64, Y_FLOOR - 0.012, d.z));
      this.covers.push(this.buildCover(d, ARCH[d.front ? 0 : 1], m, jetMat));
    }
    this.fold = -1;
    this.spinAngle = 0;
    this.setPaint(PAINTS[0]);
    this.pose(0, 0, 0, 0);
  }

  // Use real transmission on capable tiers; a cheap clear-glass look elsewhere.
  setGlassQuality(high) { this.canopy.material = high ? this.mats.glassT : this.mats.glassF; }

  // Arch covers: a body-colour side skirt that slides down over the arch like a shutter (black below the sill line)
  // and a floor plate that slides out under the well, with a glowing lift-jet port in its centre.
  buildCover(d, arch, m, jetMat) {
    const cols = 18, rows = 7;
    const mk = (count, mat) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
      const idx = [];
      for (let j = 0; j < count / cols - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const p = j * cols + i, q = p + 1, r = p + cols + 1, t = p + cols;
        if (d.s > 0) idx.push(p, q, r, p, r, t); else idx.push(p, r, q, p, t, r);
      }
      geo.setIndex(idx);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.castShadow = true;
      this.body.add(mesh);
      return { geo, mesh };
    };
    const xo = wSill(arch.z) - 0.01, xi = 0.42;
    const span = Math.sqrt(arch.a * arch.a - (arch.r - Y_SILL) ** 2) + 0.012;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1, span * 2).rotateX(Math.PI / 2), m.paint);
    plate.position.set(d.s * xi, Y_FLOOR - 0.004, arch.z);
    this.body.add(plate);
    const port = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.15, 24).rotateX(Math.PI / 2), jetMat);
    port.position.set(d.s * 0.64, Y_FLOOR - 0.008, arch.z);
    this.body.add(port);
    plate.castShadow = true;
    return { d, arch, span, skin: mk(cols * rows, m.paint), sill: mk(cols * 3, m.black), plate, port, xo, xi, cols, rows, k: -1, liner: this.liners[`${arch.z}:${d.s}`] };
  }

  updateCover(c, k) {
    if (Math.abs(k - c.k) < 1e-4) return;
    c.k = k;
    const vis = k > 0.002;
    c.skin.mesh.visible = c.sill.mesh.visible = c.plate.visible = c.port.visible = vis;
    if (!vis) return;
    const { d, arch, cols, rows } = c, S = c.skin.geo.attributes.position, L = c.sill.geo.attributes.position;
    const span = c.span;
    if (c.liner) c.liner.visible = k < 0.999;
    for (let i = 0; i < cols; i++) {
      const dz = lerp(-span, span, i / (cols - 1)), z = arch.z + dz;
      const top = Math.max(Y_SILL, arch.r + Math.sqrt(Math.max(0, arch.a * arch.a - dz * dz))) + 0.01;
      const bottom = top - (top - Y_FLOOR) * k;
      const skinBottom = Math.max(bottom, Math.min(top, Y_SILL));
      for (let j = 0; j < rows; j++) {
        const y = lerp(top, skinBottom, j / (rows - 1));
        S.setXYZ(j * cols + i, d.s * (sideX(z, y) + 0.005), y, z);
      }
      const sb = Math.min(skinBottom, Y_SILL);
      for (let j = 0; j < 3; j++) {
        const y = lerp(sb, Math.min(bottom, sb), j / 2), t = clamp((Y_SILL - y) / (Y_SILL - Y_FLOOR), 0, 1);
        L.setXYZ(j * cols + i, d.s * (wSill(z) - 0.05 * t * t + 0.003), y, z);
      }
    }
    S.needsUpdate = L.needsUpdate = true;
    c.skin.geo.computeVertexNormals();
    c.sill.geo.computeVertexNormals();
    const w = (c.xo - c.xi) * k;
    c.plate.scale.x = Math.max(0.001, w);
    c.plate.position.x = d.s * (c.xi + w / 2);
    c.port.material = this.jetMat;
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
  // First each wheel swings flat and rises up into its arch, then the covers close so the body is sealed.
  pose(fold, steer, spinDelta, hover) {
    this.spinAngle += spinDelta;
    const swing = smoothstep(0, 0.55, fold), rise = smoothstep(0.12, 0.55, fold), cover = smoothstep(0.5, 1, fold);
    for (const w of this.wheels) {
      w.pivot.rotation.z = -w.s * swing * Math.PI / 2;
      w.pivot.position.set(lerp(w.home.x, w.tuck.x, swing), lerp(w.home.y, w.tuck.y, rise), w.home.z);
      w.steer.rotation.y = w.front ? steer * (1 - swing) : 0;
      w.spin.rotation.x = this.spinAngle * (1 - swing);
      w.pivot.visible = cover < 0.999;
    }
    if (fold !== this.fold) for (const c of this.covers) this.updateCover(c, cover);
    this.fold = fold;
    this.jetMat.opacity = cover * Math.max(hover, 0.3);
  }

  setLights(brake, night) {
    const t = this.mats.tail.color, k = 1 + brake * 1.6 + night * 0.3;
    t.setRGB(3.4 * k, 0.07 * k, 0.05 * k);
    const h = 3.2 + night * 3;
    this.mats.head.color.setRGB(h, h * 1.03, h * 1.12);
  }

  // v: thruster glow; rear: rear thruster power (slides the diffuser shutter open)
  setThrust(v, rear = v) {
    const c = this.thrustTint || [0.43, 0.71, 1];
    this.mats.nozzle.color.setRGB(7 * v * c[0], 7 * v * c[1], 7 * v * c[2]);
    this.flap += ((rear > 0.04 ? 1 : 0) - this.flap) * 0.18;
    this.shutter.position.y = this.shutterY - this.flap * 0.11;
    this.shutter.scale.y = 1 - this.flap * 0.85;
    this.shutter.visible = this.flap < 0.98;
  }
}
