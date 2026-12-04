import * as THREE from 'three';
import { save } from './save.js';
import { fmt, clamp } from './util.js';
import { keyLabel } from './input.js';

// Free-roam activities that sit on top of the open world without blocking it:
//  - first-minute goals for new players (a small checklist in the HUD),
//  - courier shifts (deliver to rooftop landing pads against the clock, chaining jobs),
//  - stunt zones (40 s of double points inside an area, with stars and records).

const beamMat = (r, g, b, o = 0.32) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const BEAM = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true).translate(0, 0.5, 0);
const timeTxt = (t) => `0:${t < 10 ? '0' : ''}${Math.max(0, t).toFixed(1)}`.replace(/^0:(\d{2,})/, (m, s) => (s >= 60 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : m));

// ---------------------------------------------------------------- onboarding
const GOALS = [
  { id: 'ramp', kb: 'Follow the gates down the runway and hit the launch ramp', pad: 'Hold RT, follow the gates and hit the launch ramp', touch: 'Push the stick up, follow the gates, hit the ramp' },
  { id: 'ring', kb: 'Fly through a glowing ring', pad: 'Fly through a glowing ring', touch: 'Fly through a glowing ring' },
  { id: 'land', kb: (k) => `Hold ${k('shift')} near the ground to land`, pad: 'Hold B near the ground to land', touch: 'Hold DOWN near the ground to land' },
  { id: 'race', kb: 'Race: fly into a gold beacon or open RACES', pad: 'Race: fly into a gold beacon or open RACES', touch: 'Race: fly into a gold beacon' },
  { id: 'core', kb: 'Find a glowing power core (gold dots on the map)', pad: 'Find a glowing power core (gold dots on the map)', touch: 'Find a power core (gold dots on the map)' },
];

export class Activities {
  constructor(game) {
    this.game = game;
    this.group = new THREE.Group();
    game.scene.add(this.group);
    const d = save.data;
    // players who already did a step before this feature existed skip it
    if (d.onboard == null) {
      const st = d.stats;
      d.onboard = 0;
      const did = { ramp: st.launches > 0, ring: st.rings > 0, land: st.pads.length > 0 || (st.launches > 0 && d.points > 2000), race: !!(d.races && Object.keys(d.races).length), core: !!(d.cores && d.cores.length) };
      while (d.onboard < GOALS.length && did[GOALS[d.onboard].id]) d.onboard++;
    }
    this.buildCourier();
    this.buildZones();
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.25, 4).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.4, 3.2), fog: false }));
    arrow.scale.set(1, 0.35, 1);
    arrow.visible = false;
    this.arrow = arrow;
    game.scene.add(arrow);
    this.job = null;
    this.zone = null;
    this.cool = 0;
    this.time = 0;
  }

  get busy() { return !!(this.job || this.zone); }

  // ---------------------------------------------------------------- onboarding
  goalText() {
    const i = save.data.onboard;
    if (i == null || i >= GOALS.length) return '';
    const g = GOALS[i], inp = this.game.input, dev = inp.device === 'pad' ? 'pad' : inp.isTouch ? 'touch' : 'kb';
    const t = g[dev];
    return typeof t === 'function' ? t((a) => keyLabel(save.data.keys[a][0])) : t;
  }

  hit(id) {
    const d = save.data;
    if (d.onboard == null || d.onboard >= GOALS.length || GOALS[d.onboard].id !== id) return;
    d.onboard++;
    const g = this.game;
    g.stunts.award(200);
    g.audio.play('bank', { rate: 1.2 });
    if (d.onboard >= GOALS.length) g.ui.toast('All starter goals done', 'big', '+200 · the island is yours', 2600);
    else g.ui.toast('Goal complete +200', 'good', this.goalText(), 2600);
    g.ui.objective(this.goalText());
    save.touch();
  }

  // ---------------------------------------------------------------- courier
  buildCourier() {
    const W = this.game.world;
    this.pads = W.pads.filter((p) => p.name !== 'Plaza');
    this.depot = W.pads.find((p) => p.name === 'Proving Ground') || this.pads[0];
    const mk = (col) => { const m = new THREE.Mesh(BEAM, beamMat(...col)); this.group.add(m); return m; };
    this.depotBeam = mk([0.4, 1.8, 2.6]);
    this.depotBeam.position.set(this.depot.x, this.depot.y, this.depot.z);
    this.depotBeam.scale.set(this.depot.r * 0.55, 60, this.depot.r * 0.55);
    this.dropBeam = mk([0.5, 2.2, 3.2]);
    this.dropBeam.visible = false;
    this.dropRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.6, 3.4), fog: false }));
    this.dropRing.visible = false;
    this.group.add(this.dropRing);
  }

  startCourier() {
    const g = this.game;
    if (g.race.active) g.race.quit(true);
    this.endZone(true);
    this.job = { n: 0, earned: 0, from: this.depot, to: null, t: 0, mult: 1 };
    this.nextJob();
    g.ui.actHud(true, 'COURIER SHIFT');
    g.ui.toast('Courier shift', 'big', 'Land on the glowing pad before the clock runs out', 2600);
    g.audio.play('bankBig', { rate: 1.15 });
  }

  nextJob() {
    const j = this.job, from = j.to || j.from;
    const opts = this.pads.filter((p) => p !== from);
    // prefer something a few hundred metres away
    opts.sort((a, b) => Math.abs(Math.hypot(a.x - from.x, a.z - from.z) - 700) - Math.abs(Math.hypot(b.x - from.x, b.z - from.z) - 700));
    const pick = opts[Math.floor(Math.random() * Math.min(4, opts.length))];
    j.from = from;
    j.to = pick;
    const dist = Math.hypot(pick.x - from.x, pick.z - from.z, (pick.y - from.y) * 1.5);
    j.limit = Math.round(dist / 48 + 20 - Math.min(8, j.n));
    j.t = j.limit;
    this.dropBeam.visible = this.dropRing.visible = true;
    this.dropBeam.position.set(pick.x, pick.y, pick.z);
    this.dropBeam.scale.set(pick.r * 0.9, 220, pick.r * 0.9);
    this.dropRing.position.set(pick.x, pick.y + 0.3, pick.z);
    this.dropRing.scale.setScalar(pick.r);
  }

  endCourier(silent) {
    const j = this.job;
    if (!j) return;
    this.job = null;
    this.dropBeam.visible = this.dropRing.visible = false;
    this.arrow.visible = false;
    this.cool = 6;
    const g = this.game;
    g.ui.actHud(false);
    if (silent) return;
    const st = save.data.stats;
    const best = j.n > (st.courierBest || 0);
    st.courierBest = Math.max(st.courierBest || 0, j.n);
    st.deliveries = (st.deliveries || 0) + j.n;
    g.ui.toast(`Shift over · ${j.n} deliver${j.n === 1 ? 'y' : 'ies'}`, 'big', `+${fmt(j.earned)}${best && j.n ? ' · new record' : ''}`, 3200);
    g.audio.play(j.n ? 'bankBig' : 'thud');
    g.stunts.checkGoals();
    save.touch();
  }

  // ---------------------------------------------------------------- stunt zones
  buildZones() {
    const W = this.game.world, G = {};
    const defs = [
      { id: 'ramps', name: 'Ramp Park', x: -1250, z: 500, r: 95, stars: [2000, 5000, 10000] },
      { id: 'plaza', name: 'Plaza Jam', x: 652, z: 335, r: 72, stars: [1500, 4000, 8000] },
    ];
    this.zones = defs.map((z) => {
      W.ground(z.x, 500, z.z, G);
      const y = Math.max(G.h, 0) + 0.3;
      const ring = new THREE.Mesh(new THREE.RingGeometry(z.r - 1.2, z.r, 96, 1).rotateX(-Math.PI / 2), beamMat(2.4, 1.0, 0.3, 0.55));
      ring.position.set(z.x, y, z.z);
      this.group.add(ring);
      return { ...z, y, ring };
    });
  }

  startZone(z) {
    const g = this.game;
    this.zone = { z, t: 40, score: 0 };
    g.ui.actHud(true, `STUNT ZONE · ${z.name}`);
    g.ui.toast('Stunt zone · double points', 'big', `${z.stars.map((s) => fmt(s)).join(' / ')} for ★ ★★ ★★★`, 2600);
    g.audio.play('bankBig', { rate: 1.3 });
  }

  // called by the stunt system for every banked combo while in a zone (returns the multiplier)
  zoneBank(gain) {
    if (!this.zone) return 1;
    this.zone.score += gain * 2;
    return 2;
  }

  endZone(silent) {
    const zn = this.zone;
    if (!zn) return;
    this.zone = null;
    this.cool = 8;
    const g = this.game;
    g.stunts.bank();
    g.ui.actHud(false);
    if (silent) return;
    const recs = (save.data.zones = save.data.zones || {});
    const prev = recs[zn.z.id] || 0, stars = zn.z.stars.filter((s) => zn.score >= s).length, had = zn.z.stars.filter((s) => prev >= s).length;
    if (zn.score > prev) recs[zn.z.id] = zn.score;
    save.data.stats.zone3 = this.zones.filter((z) => (recs[z.id] || 0) >= z.stars[2]).length;
    const bonus = Math.max(0, stars - had) * 600;
    if (bonus) g.stunts.award(bonus);
    g.ui.toast(`${'★'.repeat(stars) || 'No stars'} · ${fmt(zn.score)}`, 'big', `${zn.z.name}${zn.score > prev ? ' · new record' : ` · record ${fmt(prev)}`}${bonus ? ` · +${fmt(bonus)}` : ''}`, 3400);
    g.audio.play(stars ? 'unlock' : 'bank');
    g.stunts.checkGoals();
    save.touch();
  }

  // ---------------------------------------------------------------- update (physics rate)
  update(dt) {
    this.time += dt;
    const g = this.game, car = g.car;
    if (g.state !== 'play') return;
    this.cool = Math.max(0, this.cool - dt);
    const racing = g.race.active || (g.chase && g.chase.active);
    // courier
    if (this.job) {
      if (racing) { this.endCourier(true); return; }
      const j = this.job, p = j.to;
      j.t -= dt;
      if (car.mode === 'drive' && Math.hypot(car.pos.x - p.x, car.pos.z - p.z) < p.r + 1.5 && Math.abs(car.pos.y - p.y) < 2.5) {
        j.n++;
        const pay = Math.round((300 + j.t * 25) * j.mult);
        j.earned += pay;
        j.mult = Math.min(3, j.mult + 0.25);
        g.stunts.award(pay);
        g.audio.play('unlock', { rate: 1.1 });
        g.input.rumble(0.5, 180);
        g.fx.burst('confetti', p.x, p.y, p.z, 0, 0, 0, 30);
        if (g.stunts.daily) g.stunts.daily('deliver', 1);
        g.ui.toast(`Delivered to ${p.name}`, 'good', `+${fmt(pay)} · next job ×${j.mult.toFixed(2)}`, 2200);
        this.nextJob();
      } else if (j.t <= 0) this.endCourier();
    } else if (!racing && !this.zone && this.cool <= 0) {
      const d = this.depot;
      if (Math.hypot(car.pos.x - d.x, car.pos.z - d.z) < d.r * 0.55 + 1.5 && Math.abs(car.pos.y - d.y) < 6) this.startCourier();
    }
    // zones
    if (this.zone) {
      const zn = this.zone, z = zn.z;
      zn.t -= dt;
      const out = Math.hypot(car.pos.x - z.x, car.pos.z - z.z) > z.r + 25 || car.pos.y - z.y > 80;
      if (zn.t <= 0 || out || racing) this.endZone(racing);
    } else if (!this.job && !racing && this.cool <= 0) {
      for (const z of this.zones) {
        if (Math.hypot(car.pos.x - z.x, car.pos.z - z.z) < z.r && car.pos.y - z.y < 30) { this.startZone(z); break; }
      }
    }
  }

  // ---------------------------------------------------------------- visuals + HUD (real dt)
  frame() {
    const g = this.game, car = g.car, t = performance.now() / 1000;
    this.depotBeam.visible = !this.job && !g.race.active;
    for (const z of this.zones) z.ring.material.opacity = (this.zone && this.zone.z === z ? 0.9 : 0.45) * (0.8 + Math.sin(t * 3) * 0.2);
    if (this.job) {
      const j = this.job, p = j.to;
      this.dropRing.scale.setScalar(p.r * (1 + Math.sin(t * 5) * 0.06));
      this.arrow.visible = true;
      this.arrow.position.set(car.pos.x, car.pos.y + 2.6, car.pos.z);
      this.arrow.lookAt(p.x, p.y, p.z);
      const dist = Math.round(Math.hypot(car.pos.x - p.x, car.pos.z - p.z));
      g.ui.actTick(timeTxt(j.t), `${p.name} · ${dist} m`, `${j.n} delivered · ×${j.mult.toFixed(2)}`, j.t < 8 ? 'p2' : 'p1');
    } else if (this.zone) {
      const zn = this.zone, stars = zn.z.stars.filter((s) => zn.score + g.stunts.pot * g.stunts.mult * 2 >= s).length;
      g.ui.actTick(timeTxt(zn.t), `${fmt(zn.score)} pts · ×2`, `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`, 'p1');
    }
  }

  quitAll() { this.endCourier(true); this.endZone(true); }
}
