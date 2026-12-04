import * as THREE from 'three';
import { save } from './save.js';
import { fmt, clamp } from './util.js';

// Sky rush: every minute or two of free roam, a golden ring appears somewhere ahead. Reach it before the timer ends.
const _G = {};

export class Rush {
  constructor(game) {
    this.game = game;
    const g = new THREE.Group();
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(9, 0.45, 10, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.4, 0.5), fog: false }));
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1, 8, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 0.3), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.beam.scale.y = 300;
    g.add(this.ring, this.beam);
    g.visible = false;
    this.group = g;
    game.scene.add(g);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.25, 4).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.4, 0.5), fog: false }));
    arrow.scale.set(1, 0.35, 1);
    arrow.visible = false;
    this.arrow = arrow;
    game.scene.add(arrow);
    this.wait = 55;
    this.target = null;
  }

  get busy() { return !!this.target; }

  spawn() {
    const g = this.game, car = g.car;
    for (let k = 0; k < 12; k++) {
      const a = car.yaw + (Math.random() - 0.5) * 1.8, d = 280 + Math.random() * 240;
      const x = car.pos.x + Math.sin(a) * d, z = car.pos.z + Math.cos(a) * d;
      if (Math.hypot(x, z) > 2100) continue;
      g.world.ground(x, 2000, z, _G);
      const y = Math.max(_G.h, 0) + 22 + Math.random() * 45;
      this.target = { p: new THREE.Vector3(x, y, z), t: Math.round(12 + d / 45), yaw: a };
      this.group.position.copy(this.target.p);
      this.group.rotation.y = a;
      this.beam.position.y = -y + Math.max(_G.h, 0);
      this.beam.scale.y = y - Math.max(_G.h, 0) + 200;
      this.group.visible = true;
      g.ui.toast('Sky rush!', 'big', `Reach the golden ring in ${this.target.t} s`, 2400);
      g.audio.play('ring', { rate: 0.7 });
      return;
    }
    this.wait = 20;
  }

  clear() {
    const had = !!this.target;
    this.target = null;
    this.group.visible = false;
    this.arrow.visible = false;
    if (had && this.game.acts) this.game.ui.objective(this.game.state === 'play' ? this.game.acts.goalText() : '');
  }

  update(dt) {
    const g = this.game, car = g.car;
    if (g.state !== 'play') return;
    const busy = g.race.active || g.chase.active || g.acts.busy;
    if (!this.target) {
      if (busy || g.playTime < 40) return;
      this.wait -= dt;
      if (this.wait <= 0) { this.wait = 60 + Math.random() * 45; this.spawn(); }
      return;
    }
    if (busy) { this.clear(); return; }
    const tg = this.target;
    tg.t -= dt;
    if (car.pos.distanceTo(tg.p) < 11) {
      const pay = 500 + Math.round(tg.t * 40);
      const st = save.data.stats;
      st.rushes = (st.rushes || 0) + 1;
      g.stunts.award(pay);
      g.stunts.checkGoals();
      if (g.stunts.daily) g.stunts.daily('rush', 1);
      g.ui.toast('Rush complete', 'good', `+${fmt(pay)} · ${tg.t.toFixed(1)} s to spare`, 2200);
      g.audio.play('unlock', { rate: 1.2 });
      g.fx.burst('ring', tg.p.x, tg.p.y, tg.p.z, car.vel.x * 0.3, car.vel.y * 0.3, car.vel.z * 0.3, 40);
      g.input.rumble(0.45, 160);
      this.clear();
    } else if (tg.t <= 0) {
      g.ui.toast('Rush missed', 'bad', '', 1400);
      this.clear();
    }
  }

  frame() {
    if (!this.target) return;
    const car = this.game.car, t = performance.now() / 1000, tg = this.target;
    this.ring.rotation.z = t * 1.4;
    this.ring.scale.setScalar(1 + Math.sin(t * 5) * 0.05);
    this.arrow.visible = true;
    this.arrow.position.set(car.pos.x, car.pos.y + 3.2, car.pos.z);
    this.arrow.lookAt(tg.p);
    this.game.ui.rushTick(`${Math.max(0, tg.t).toFixed(1)} s · ${Math.round(car.pos.distanceTo(tg.p))} m`);
  }
}
