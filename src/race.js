import * as THREE from 'three';
import { save } from './save.js';
import { sdk } from './sdk.js';
import { clamp, lerp, fmt } from './util.js';

// Time-trial races through checkpoint gates, with a rival pilot ("ACE"), a ghost of your best run, medals and rewards.
// Courses reuse the hand-placed ring chains so every line is known to be flyable.
export const COURSES = [
  { id: 'sprint', name: 'Runway Sprint', desc: 'Floor it down the runway, launch off the big ramp, thread the lift-off line', ground: true, vAvg: 69 },
  { id: 'downtown', name: 'Downtown Slalom', desc: 'Weave between the towers at rooftop height', chain: 'Downtown Slalom', vAvg: 30 },
  { id: 'bridge', name: 'Bridge Dash', desc: 'Skim under the bay bridge, swing round and race back along the deck', vAvg: 46 },
  { id: 'coast', name: 'Coast Run', desc: 'Wave-top sprint along the south coast', chain: 'Coast Skimmer', vAvg: 70 },
  { id: 'summit', name: 'Summit Climb', desc: 'Spiral up the volcano to the crater rim', chain: 'Summit Climb', vAvg: 71 },
  { id: 'hangar', name: 'Hangar Weave', desc: 'Low and tight between the airfield hangars', chain: 'Hangar Run', vAvg: 32 },
  { id: 'cloud', name: 'Cloud Nine', desc: 'A full lap of the sky circuit, 400 m up', chain: 'Cloud Nine', loop: true, vAvg: 78 },
];
const MEDALS = [['gold', 0.93, 3000], ['silver', 1.06, 1500], ['bronze', 1.3, 700]];
const fmtTime = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`; };
export { fmtTime };
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _m = new THREE.Matrix4();

// Static copy of the player's car (shares geometry) used for the rival and the ghost.
function shadowCar(model, kind) {
  const keep = model.fold;
  model.pose(1, 0, 0, 0);
  const root = model.root.clone(true);
  model.pose(keep, 0, 0, 0);
  const ghost = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 1.1, 1.6), transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending });
  const paint = model.mats.paint.clone();
  paint.color.set(kind === 'rival' ? 0xc4141f : 0xffffff);
  paint.metalness = 0.55; paint.roughness = 0.28;
  const drop = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material && (o.material.isShaderMaterial || o.material === model.jetMat)) { drop.push(o); return; }
    if (o.geometry && o.geometry.attributes.position && o.geometry.attributes.position.usage === THREE.DynamicDrawUsage) o.geometry = o.geometry.clone();
    o.castShadow = false;
    if (kind === 'ghost') o.material = ghost;
    else if (o.material === model.mats.paint) o.material = paint;
  });
  for (const o of drop) o.parent.remove(o);
  root.traverse((o) => { if (o.isGroup && o.children.some((c) => c.isGroup) && o.visible === false) o.visible = false; });
  root.visible = false;
  return root;
}

export class Race {
  constructor(game) {
    this.game = game;
    this.state = 'idle'; // idle | count | run
    this.group = new THREE.Group();
    game.scene.add(this.group);
    this.courses = COURSES.map((c) => this.buildCourse(c)).filter(Boolean);
    this.buildGates();
    this.buildMarkers();
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.25, 4).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.2, 0.5), fog: false }));
    arrow.scale.set(1, 0.35, 1);
    arrow.visible = false;
    this.arrow = arrow;
    game.scene.add(arrow);
    this.quitT = -99;
    this.time = 0;
  }

  get active() { return this.state !== 'idle'; }

  // ---------------------------------------------------------------- courses
  buildCourse(def) {
    const W = this.game.world, G = {};
    const chain = (name) => {
      const ch = W.chains.find((c) => c.name === name);
      return ch ? W.rings.filter((r) => r.chain === ch.id).sort((a, b) => a.index - b.index).map((r) => ({ p: r.pos.clone(), r: r.r + 2.2 })) : [];
    };
    let gates = [];
    let start, air = !def.ground;
    if (def.id === 'sprint') {
      W.ground(-1150, 100, 380, G);
      const y = G.h + 1.7;
      gates = [[-1010, y, 380, 8], [-860, y, 380, 8], [-700, y, 380, 8], [-470, 40, 380, 12]].map(([x, yy, z, r]) => ({ p: new THREE.Vector3(x, yy, z), r }));
      gates.push(...chain('Liftoff Line').slice(1));
      start = { p: new THREE.Vector3(-1150, G.h, 380), yaw: Math.PI / 2 };
    } else if (def.id === 'bridge') {
      const under = chain('Under the Deck'), deck = chain('Bridge Thread').reverse();
      if (!under.length || !deck.length) return null;
      gates = [...under, { p: new THREE.Vector3(140, 22, 1045), r: 13 }, ...deck];
    } else {
      gates = chain(def.chain);
      if (def.loop && gates.length) gates.push({ p: gates[0].p.clone(), r: gates[0].r });
    }
    if (gates.length < 3) return null;
    if (!start) {
      const d = _v.subVectors(gates[0].p, gates[1].p).setY(0).normalize();
      const p = gates[0].p.clone().addScaledVector(d, 75);
      p.y = gates[0].p.y;
      W.ground(p.x, p.y + 200, p.z, G);
      p.y = Math.max(p.y, (G.water ? 0 : G.h) + 6);
      start = { p, yaw: Math.atan2(-d.x, -d.z) };
    }
    gates[gates.length - 1].finish = true;
    let len = 0, prev = start.p;
    for (const g of gates) { len += g.p.distanceTo(prev); g.cum = len; prev = g.p; }
    const pts = [start.p.clone(), ...gates.map((g) => g.p.clone())];
    if (def.ground) pts[0].y += 1.7;
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
    const par = len / def.vAvg;
    return { ...def, gates, start, air, len, curve, curveLen: curve.getLength(), par, medals: MEDALS.map(([m, k, pts]) => ({ m, t: par * k, pts })) };
  }

  // one course a week is featured with double medal rewards
  featured() {
    const wk = Math.floor((Date.now() / 86400000 + 3) / 7);
    return this.courses[(wk * 5 + 2) % this.courses.length];
  }

  record(id) { return ((save.data.races || {})[id]) || null; }

  // ---------------------------------------------------------------- visuals
  buildGates() {
    const n = Math.max(...this.courses.map((c) => c.gates.length));
    this.gateMeshes = [];
    const torus = new THREE.TorusGeometry(1, 0.06, 8, 48), disc = new THREE.CircleGeometry(1, 40);
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group();
      const ring = new THREE.Mesh(torus, new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
      const film = new THREE.Mesh(disc, new THREE.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1, 6, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.6, 0.4), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      g.add(ring, film);
      g.userData = { ring, film, beam };
      g.visible = false;
      this.group.add(g, beam);
      beam.visible = false;
      this.gateMeshes.push(g);
    }
  }

  buildMarkers() {
    // a tall gold beacon at every course start: drive or fly into it to race
    this.markers = [];
    const geo = new THREE.CylinderGeometry(1.6, 1.6, 1, 16, 1, true).translate(0, 0.5, 0);
    const W = this.game.world, G = {};
    for (const c of this.courses) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.7, 0.45), transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const p = c.start.p.clone();
      if (c.ground) p.z += 42; // beside the runway, so a fresh start never triggers it by accident
      W.ground(p.x, p.y + 200, p.z, G);
      const base = Math.min(p.y - 3, (G.water ? 0 : G.h));
      const m = new THREE.Mesh(geo, mat);
      m.position.set(p.x, base, p.z);
      m.scale.set(1, p.y - base + 45, 1);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(5, 0.18, 6, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.5), fog: false }));
      ring.position.set(p.x, c.ground ? base + 0.4 : p.y, p.z);
      this.group.add(m, ring);
      this.markers.push({ c, p: c.ground ? new THREE.Vector3(p.x, base + 1, p.z) : p, mesh: m, ring });
    }
  }

  showGates() {
    const c = this.course;
    this.gateMeshes.forEach((g, i) => {
      const gate = c && c.gates[i];
      g.visible = !!gate && i >= this.idx;
      g.userData.beam.visible = false;
      if (!gate) return;
      const prev = i ? c.gates[i - 1].p : c.start.p, next = c.gates[i + 1] ? c.gates[i + 1].p : null;
      const dir = _v.subVectors(next || gate.p, next ? prev : prev);
      if (next) dir.subVectors(next, prev); else dir.subVectors(gate.p, prev);
      dir.normalize();
      g.position.copy(gate.p);
      g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      g.scale.setScalar(gate.r);
    });
  }

  setMarkers(on) { for (const m of this.markers) { m.mesh.visible = on; m.ring.visible = on; } }

  ensureShadows() {
    if (this.rival) return;
    this.rival = shadowCar(this.game.model, 'rival');
    this.ghost = shadowCar(this.game.model, 'ghost');
    this.game.scene.add(this.rival, this.ghost);
  }

  // ---------------------------------------------------------------- flow
  start(id) {
    const c = this.courses.find((k) => k.id === id);
    if (!c) return;
    const g = this.game, car = g.car;
    this.ensureShadows();
    if (g.acts) { g.acts.quitAll(); g.acts.hit('race'); }
    if (g.chase) g.chase.end(null);
    if (g.rush) g.rush.clear();
    this.course = c;
    this.idx = 0;
    this.t = 0;
    this.count = 3.2;
    this.lastBeep = 4;
    this.state = 'count';
    this.frames = [];
    this.splits = [];
    this.recT = 0;
    const rec = this.record(c.id);
    this.best = rec ? rec.t : null;
    this.bestSplits = rec && rec.splits ? rec.splits : null;
    this.ghostData = rec && rec.ghost ? rec.ghost : null;
    g.endCinematic();
    g.stunts.fail();
    this.place(c.start.p, c.start.yaw, c.air);
    this.setMarkers(false);
    this.showGates();
    this.rival.visible = true;
    this.ghost.visible = !!this.ghostData;
    g.ui.raceHud(true, c);
    g.audio.play('click');
    if (g.state !== 'play') g.setState('play');
  }

  place(p, yaw, air) {
    const g = this.game, car = g.car;
    car.reset(p.x, p.z, yaw);
    if (air) { car.engageFlight(false); car.pos.copy(p); car.vel.set(0, 0, 0); car.launchAssist = 0; car.fold = 1; }
    car.events.length = 0;
    this.hold = p.clone();
    this.holdAir = air;
    g.rig.snap(car);
    g.fx.reset();
  }

  // respawn at the last gate passed, pointing at the next one
  respawn() {
    const c = this.course;
    if (!c) return;
    const from = this.idx ? c.gates[this.idx - 1].p : c.start.p, to = c.gates[this.idx].p;
    const yaw = Math.atan2(to.x - from.x, to.z - from.z);
    const air = this.idx > 0 || c.air;
    this.place(from, yaw, air);
    this.game.ui.toast('Back on track', '', '', 1200);
  }

  quit(silent) {
    if (!this.active) return;
    this.state = 'idle';
    this.course = null;
    this.quitT = this.time;
    for (const gm of this.gateMeshes) { gm.visible = false; gm.userData.beam.visible = false; }
    this.arrow.visible = false;
    if (this.rival) { this.rival.visible = false; this.ghost.visible = false; }
    this.setMarkers(true);
    this.game.ui.raceHud(false);
    if (!silent) this.game.ui.toast('Race abandoned', 'bad', '', 1400);
  }

  // called every physics step (dt = simulated seconds)
  update(dt) {
    this.time += dt;
    const g = this.game, car = g.car;
    if (!this.active) {
      if (g.state !== 'play' || this.time - this.quitT < 6) return;
      for (const m of this.markers) {
        const dx = car.pos.x - m.p.x, dy = car.pos.y + 0.6 - m.p.y, dz = car.pos.z - m.p.z;
        if (dx * dx + dz * dz < 36 && Math.abs(dy) < 9) { this.start(m.c.id); return; }
      }
      return;
    }
    const c = this.course;
    if (this.state === 'count') {
      this.count -= dt;
      car.pos.copy(this.hold);
      car.vel.set(0, 0, 0);
      const n = Math.ceil(this.count);
      if (n < this.lastBeep && n >= 0) {
        this.lastBeep = n;
        if (n > 0) { g.audio.play('tick', { rate: 0.8, gain: 1 }); g.ui.countdown(String(n)); }
      }
      if (this.count <= 0) {
        this.state = 'run';
        g.ui.countdown('GO');
        g.audio.play('bankBig', { rate: 1.2 });
        g.input.rumble(0.4, 150);
        if (c.air) car.vel.set(Math.sin(car.yaw) * 18, 0, Math.cos(car.yaw) * 18);
      }
      return;
    }
    this.t += dt;
    // checkpoint
    const gate = c.gates[this.idx];
    const dx = car.pos.x - gate.p.x, dy = car.pos.y + 0.6 - gate.p.y, dz = car.pos.z - gate.p.z;
    if (dx * dx + dy * dy + dz * dz < gate.r * gate.r) this.pass();
    // record the run for the ghost (10 Hz)
    this.recT -= dt;
    if (this.recT <= 0) {
      this.recT += 0.1;
      _e.setFromQuaternion(car.quat, 'YXZ');
      this.frames.push(Math.round(car.pos.x * 10), Math.round(car.pos.y * 10), Math.round(car.pos.z * 10), Math.round(_e.y * 100), Math.round(_e.x * 100), Math.round(_e.z * 100));
    }
  }

  pass() {
    const g = this.game, c = this.course, gate = c.gates[this.idx];
    this.splits.push(+this.t.toFixed(2));
    const bs = this.bestSplits && this.bestSplits[this.idx];
    this.idx++;
    g.fx.burst('ring', gate.p.x, gate.p.y, gate.p.z, g.car.vel.x * 0.3, g.car.vel.y * 0.3, g.car.vel.z * 0.3, 26);
    g.input.rumble(0.25, 70);
    if (this.idx >= c.gates.length) return this.finish();
    g.audio.play('ring', { rate: 1 + Math.min(this.idx, 14) * 0.05 });
    if (bs) g.ui.raceSplit(this.t - bs);
    this.showGates();
  }

  finish() {
    const g = this.game, c = this.course, t = this.t;
    const races = (save.data.races = save.data.races || {});
    const rec = races[c.id] || { t: null, medal: null, runs: 0 };
    rec.runs = (rec.runs || 0) + 1;
    const medal = c.medals.find((m) => t <= m.t);
    const rank = (m) => (m ? ['bronze', 'silver', 'gold'].indexOf(m) : -1);
    const feat = this.featured() === c ? 2 : 1;
    let reward = 150 * feat;
    const lines = [];
    if (medal && rank(medal.m) > rank(rec.medal)) {
      // pay the difference between the new medal and the best one already earned on this course
      const had = c.medals.find((m) => m.m === rec.medal);
      reward += (medal.pts - (had ? had.pts : 0)) * feat;
      rec.medal = medal.m;
      lines.push(`New ${medal.m} medal`);
      if (medal.m === 'gold') sdk.happytime();
    }
    const newBest = rec.t == null || t < rec.t;
    if (newBest) {
      rec.t = +t.toFixed(2);
      rec.splits = this.splits.slice();
      rec.ghost = this.frames.length < 9000 ? this.frames : null;
      if (this.best != null) lines.push(`New record (−${(this.best - t).toFixed(2)} s)`);
    }
    races[c.id] = rec;
    const st = save.data.stats;
    st.races = (st.races || 0) + 1;
    st.golds = Object.values(races).filter((r) => r.medal === 'gold').length;
    const beatRival = t < c.par;
    if (beatRival) lines.push('Beat ACE');
    if (feat > 1) lines.push('Featured race · 2× rewards');
    g.stunts.award(reward);
    g.stunts.checkGoals();
    save.flush();
    g.audio.play(medal ? 'unlock' : 'bankBig');
    g.input.rumble(0.6, 260);
    const result = { course: c, t, medal: medal ? medal.m : null, best: rec.t, newBest, reward, beatRival, lines, next: this.courses[(this.courses.indexOf(c) + 1) % this.courses.length] };
    this.state = 'idle';
    this.quitT = this.time;
    for (const gm of this.gateMeshes) gm.visible = false;
    this.arrow.visible = false;
    this.rival.visible = false;
    this.ghost.visible = false;
    this.setMarkers(true);
    this.course = null;
    g.ui.raceHud(false);
    g.showResults(result);
  }

  // ---------------------------------------------------------------- per frame (visuals, real dt)
  frame(dt) {
    const g = this.game, car = g.car, c = this.course;
    const t = performance.now() / 1000;
    for (const m of this.markers) { m.ring.rotation.y = t * 0.6; m.ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.06); }
    if (!this.active || !c) return;
    // gates: the next one glows gold with a beam, the one after it is dimmer
    this.gateMeshes.forEach((gm, i) => {
      if (!gm.visible) return;
      const u = gm.userData, next = i === this.idx, after = i === this.idx + 1;
      const pulse = 1 + Math.sin(t * 6) * 0.15;
      const fin = c.gates[i] && c.gates[i].finish;
      u.ring.material.color.setRGB(...(next ? (fin ? [3.2 * pulse, 0.8, 0.6] : [3.2 * pulse, 2.2 * pulse, 0.45]) : after ? [1.1, 1.1, 1.2] : [0.5, 0.5, 0.55]));
      u.film.material.opacity = next ? 0.12 : 0.03;
      u.beam.visible = next;
      if (next) { u.beam.position.set(gm.position.x, gm.position.y + c.gates[i].r, gm.position.z); u.beam.scale.set(1, 160, 1); }
    });
    // pointer to the next gate floating above the car
    const gate = c.gates[Math.min(this.idx, c.gates.length - 1)];
    this.arrow.visible = true;
    this.arrow.position.set(car.pos.x, car.pos.y + 2.6, car.pos.z);
    this.arrow.lookAt(gate.p);
    // rival: flies the racing line at the course's par pace, easing off the line at the start
    const rt = this.state === 'run' ? this.t : 0, tau = 1.6, v = c.curveLen / Math.max(1, c.par - tau);
    const d = Math.max(0, v * (rt - tau * (1 - Math.exp(-rt / tau))));
    const u = clamp(d / c.curveLen, 0, 1);
    const tan = c.curve.getTangentAt(Math.min(u, 0.999)).clone();
    c.curve.getPointAt(u, _v);
    // ACE flies a lane 5 m to the right of the racing line so the two cars never overlap
    const side = Math.hypot(tan.x, tan.z) > 1e-3 ? 5 / Math.hypot(tan.x, tan.z) : 0;
    this.rival.position.set(_v.x + tan.z * side, _v.y, _v.z - tan.x * side);
    this.rival.position.y -= c.ground && u < 0.35 ? 1.5 : 0.6;
    const yaw = Math.atan2(tan.x, tan.z), pitch = -Math.asin(clamp(tan.y, -1, 1));
    const tan2 = c.curve.getTangentAt(Math.min(u + 0.01, 0.999));
    const turn = Math.atan2(tan2.x, tan2.z) - yaw;
    this.rival.rotation.set(0, 0, 0);
    this.rival.quaternion.setFromEuler(_e.set(pitch * 0.6, yaw, clamp(-Math.atan2(Math.sin(turn), Math.cos(turn)) * 18, -0.7, 0.7), 'YXZ'));
    this.rival.visible = u < 1 && this.rival.position.distanceTo(g.camera.position) > 6;
    // ghost of the best run
    if (this.ghostData) {
      const f = this.ghostData, n = f.length / 6, k = clamp(rt / 0.1, 0, n - 1.001), i = Math.floor(k), a = k - i;
      const o = i * 6, o2 = Math.min(n - 1, i + 1) * 6;
      this.ghost.position.set(lerp(f[o], f[o2], a) / 10, lerp(f[o + 1], f[o2 + 1], a) / 10, lerp(f[o + 2], f[o2 + 2], a) / 10);
      this.ghost.quaternion.setFromEuler(_e.set(f[o + 4] / 100, f[o + 3] / 100, f[o + 5] / 100, 'YXZ'));
      this.ghost.visible = rt / 0.1 < n;
    }
    // HUD
    const pDist = (this.idx ? c.gates[this.idx - 1].cum : 0) + Math.max(0, (c.gates[this.idx].cum - (this.idx ? c.gates[this.idx - 1].cum : 0)) - car.pos.distanceTo(c.gates[this.idx].p));
    const rDist = d * (c.len / c.curveLen);
    g.ui.raceTick({ t: this.state === 'run' ? this.t : 0, cp: this.idx, n: c.gates.length, pos: pDist >= rDist ? 1 : 2, count: this.state === 'count' });
  }
}
