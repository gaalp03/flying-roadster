import * as THREE from 'three';
import { save } from './save.js';
import { fmt, clamp } from './util.js';

// Interceptor chase: patrol drones hunt the roadster. Stay out of their lock-on range for 75 seconds.
const LEN = 75, STARS = [25, 50, 75], LOCK_R = 10;
const _v = new THREE.Vector3(), _d = new THREE.Vector3(), _G = {};

function droneMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0).scale(1.5, 0.55, 1.9), new THREE.MeshStandardMaterial({ color: 0x1a1d24, metalness: 0.7, roughness: 0.35 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.09, 6, 28).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.3, 0.4) }));
  const red = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.3), new THREE.MeshBasicMaterial({ color: 0xff0000 }));
  const blue = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.3), new THREE.MeshBasicMaterial({ color: 0x0044ff }));
  red.position.set(-0.4, 0.55, 0); blue.position.set(0.4, 0.55, 0);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.4, 0.2) }));
  eye.position.set(0, -0.1, 1.75);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9, 14, 1, true).translate(0, -4.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.25, 0.2), transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  g.add(body, ring, red, blue, eye, beam);
  body.castShadow = true;
  g.userData = { red, blue, ring, beam };
  g.visible = false;
  return g;
}

export class Chase {
  constructor(game) {
    this.game = game;
    this.drones = Array.from({ length: 5 }, () => ({ mesh: droneMesh(), pos: new THREE.Vector3(), vel: new THREE.Vector3(), on: false, seed: Math.random() * 10 }));
    for (const d of this.drones) game.scene.add(d.mesh);
    // start beacon: red/blue beam on the east plaza
    const W = game.world;
    const pad = W.pads.filter((p) => p.name === 'Plaza').sort((a, b) => b.x - a.x)[0] || W.pads[0];
    this.start0 = new THREE.Vector3(pad.x, pad.y, pad.z);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.8, 0.4, 0.4), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.beacon = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 1, 18, 1, true).translate(0, 0.5, 0), mat);
    this.beacon.position.copy(this.start0);
    this.beacon.scale.y = 140;
    game.scene.add(this.beacon);
    this.active = false;
    this.cool = 0;
  }

  start() {
    const g = this.game, car = g.car;
    if (g.race.active) g.race.quit(true);
    g.acts.quitAll();
    this.active = true;
    this.t = 0;
    this.lock = 0;
    this.n = 0;
    this.beepT = 0;
    this.addDrone(); this.addDrone();
    g.ui.actHud(true, 'INTERCEPTOR CHASE');
    g.ui.toast('Interceptors inbound', 'big', `Stay out of their lock for ${LEN} s · they get faster`, 2800);
    g.audio.play('ignite', { rate: 0.7 });
    g.input.rumble(0.5, 200);
    this.beacon.visible = false;
  }

  addDrone() {
    const d = this.drones.find((k) => !k.on);
    if (!d) return;
    const car = this.game.car, a = Math.random() * Math.PI * 2;
    d.pos.set(car.pos.x + Math.cos(a) * 160, car.pos.y + 35, car.pos.z + Math.sin(a) * 160);
    d.vel.set(0, 0, 0);
    d.on = true;
    d.mesh.visible = true;
    this.n++;
  }

  end(result) {
    if (!this.active) return;
    const g = this.game;
    this.active = false;
    this.cool = 8;
    for (const d of this.drones) { d.on = false; d.mesh.visible = false; }
    document.body.classList.remove('danger');
    g.ui.actHud(false);
    this.beacon.visible = true;
    if (!result) return;
    const t = Math.min(this.t, LEN), st = save.data.stats;
    const stars = STARS.filter((s) => t >= s).length, prev = st.chaseBest || 0, hadStars = STARS.filter((s) => prev >= s).length;
    st.chaseBest = Math.max(prev, +t.toFixed(1));
    const reward = 150 + Math.round(t * 8) + Math.max(0, stars - hadStars) * 700;
    g.stunts.award(reward);
    g.stunts.checkGoals();
    if (g.stunts.daily) g.stunts.daily('chase', t);
    const title = result === 'escaped' ? 'Escaped!' : 'Busted';
    g.ui.toast(`${title} · ${'★'.repeat(stars) || 'no stars'}`, result === 'escaped' ? 'big' : 'bad', `${t.toFixed(1)} s${t > prev ? ' · new record' : ` · record ${prev.toFixed(1)} s`} · +${fmt(reward)}`, 3600);
    g.audio.play(result === 'escaped' ? 'unlock' : 'crash2', { rate: result === 'escaped' ? 1 : 0.7 });
    g.input.rumble(0.8, 300);
    save.touch();
  }

  update(dt) {
    const g = this.game, car = g.car;
    this.cool = Math.max(0, this.cool - dt);
    if (!this.active) {
      if (g.state === 'play' && this.cool <= 0 && !g.race.active && !g.acts.busy && car.pos.distanceTo(this.start0) < 7) this.start();
      return;
    }
    if (g.race.active || g.state === 'menu') { this.end(null); return; }
    this.t += dt;
    if (this.t >= LEN) { this.end('escaped'); return; }
    if (this.n < 5 && this.t > 12 * (this.n - 1)) this.addDrone();
    const vmax = 52 + this.t * 0.5, W = g.world;
    let closest = Infinity;
    for (const d of this.drones) {
      if (!d.on) continue;
      const dist = d.pos.distanceTo(car.pos);
      closest = Math.min(closest, dist);
      // pursue the predicted position, each drone flanking from its own side
      const lead = clamp(dist / 80, 0, 1.4);
      _v.copy(car.pos).addScaledVector(car.vel, lead);
      _v.x += Math.sin(d.seed + this.t * 0.7) * Math.min(14, dist * 0.15);
      _v.z += Math.cos(d.seed * 1.7 + this.t * 0.6) * Math.min(14, dist * 0.15);
      _v.y += 2.5;
      _d.subVectors(_v, d.pos);
      const len = _d.length() || 1;
      _d.multiplyScalar(Math.min(vmax, len * 2.2) / len);
      d.vel.lerp(_d, clamp(dt * 1.7, 0, 1));
      // keep drones apart
      for (const o of this.drones) {
        if (o === d || !o.on) continue;
        const sep = d.pos.distanceTo(o.pos);
        if (sep < 7) d.vel.addScaledVector(_v.subVectors(d.pos, o.pos).normalize(), (7 - sep) * 3 * dt * 10);
      }
      d.pos.addScaledVector(d.vel, dt);
      // fly over terrain and buildings
      W.ground(d.pos.x, d.pos.y + 300, d.pos.z, _G);
      const floor = Math.max(_G.h, 0) + 2.5;
      if (d.pos.y < floor) { d.pos.y += (floor - d.pos.y) * clamp(dt * 8, 0, 1); d.vel.y = Math.max(d.vel.y, 0); }
    }
    const lockOn = closest < LOCK_R;
    this.lock = clamp(this.lock + (lockOn ? dt / 1.6 : -dt / 2.4), 0, 1);
    if (this.lock >= 1) { this.end('busted'); return; }
    this.beepT -= dt;
    if (this.lock > 0.05 && this.beepT <= 0) { this.beepT = 0.5 - this.lock * 0.35; g.audio.play('tick', { rate: 1.6 + this.lock, gain: 0.7 }); }
    this.closest = closest;
  }

  frame() {
    const g = this.game, t = performance.now() / 1000;
    this.beacon.material.opacity = 0.22 + Math.sin(t * 6) * 0.1;
    this.beacon.material.color.setRGB(Math.sin(t * 6) > 0 ? 2.8 : 0.4, 0.4, Math.sin(t * 6) > 0 ? 0.4 : 2.8);
    if (!this.active) return;
    for (const d of this.drones) {
      if (!d.on) continue;
      const m = d.mesh, u = m.userData;
      m.position.copy(d.pos);
      const sp = Math.hypot(d.vel.x, d.vel.z);
      m.rotation.set(clamp(sp / 80, 0, 0.5), Math.atan2(d.vel.x, d.vel.z), 0, 'YXZ');
      const f = Math.sin(t * 14 + d.seed) > 0;
      u.red.material.color.setRGB(f ? 5 : 0.3, 0, 0);
      u.blue.material.color.setRGB(0, 0.1, f ? 0.3 : 5);
      u.ring.rotation.y = t * 9;
      u.beam.material.opacity = 0.06 + this.lock * 0.25;
    }
    document.body.classList.toggle('danger', this.lock > 0.15);
    const left = Math.max(0, LEN - this.t);
    this.game.ui.actTick(`0:${left < 10 ? '0' : ''}${left.toFixed(1)}`, `${this.drones.filter((d) => d.on).length} drones · ${Math.round(this.closest || 0)} m`, this.lock > 0.02 ? `LOCK ${Math.round(this.lock * 100)}%` : 'CLEAR', this.lock > 0.02 ? 'p2' : 'p1');
  }
}
