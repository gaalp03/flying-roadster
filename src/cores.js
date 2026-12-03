import * as THREE from 'three';
import { save } from './save.js';

// Collectible power cores hidden around the island: rooftop pads, ramp jumps, under the bridge, up in the clouds.
// Every 6 cores unlocks a performance upgrade; all of them unlock an exclusive paint.
export const UPGRADES = [
  { at: 6, id: 'fly', name: 'Turbo thrusters', desc: '+8 % flight speed' },
  { at: 12, id: 'climb', name: 'Lift fans', desc: '+25 % climb rate' },
  { at: 18, id: 'regen', name: 'Fast-charge cell', desc: '+40 % boost recharge, faster road boost' },
  { at: 24, id: 'paint', name: 'Aurum Leaf paint', desc: 'exclusive finish' },
];

export class Cores {
  constructor(game) {
    this.game = game;
    const W = game.world, pts = [];
    for (const p of W.pads) pts.push(new THREE.Vector3(p.x, p.y + 3.2, p.z));
    W.ramps.filter((r) => !r.launch && r.lipY > 4).filter((r, i) => i % 2 === 0).slice(0, 8)
      .forEach((r) => pts.push(new THREE.Vector3(r.lipX + Math.sin(r.yaw) * 15, r.lipY + 5.5, r.lipZ + Math.cos(r.yaw) * 15)));
    const ring = (name, i, dy = 0) => {
      const ch = W.chains.find((c) => c.name === name);
      const r = ch && W.rings.find((k) => k.chain === ch.id && k.index === i);
      if (r) pts.push(r.pos.clone().add(new THREE.Vector3(0, dy, 0)));
    };
    ring('Under the Deck', 2); ring('Hangar Run', 2); ring('Cloud Nine', 4, 14); ring('Coast Skimmer', 3, 4); ring('Coast Skimmer', 6, 4);
    this.pts = pts.slice(0, 24);
    this.total = this.pts.length;
    const geo = new THREE.OctahedronGeometry(1.1, 0);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.9, 0.5), fog: false });
    this.mesh = new THREE.InstancedMesh(geo, mat, this.total);
    this.mesh.frustumCulled = false;
    const halo = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.9, 0.2), transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.halo = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.2, 1), halo, this.total);
    this.halo.frustumCulled = false;
    game.scene.add(this.mesh, this.halo);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.s = new THREE.Vector3(); this.p = new THREE.Vector3(); this.e = new THREE.Euler();
    this.apply();
  }

  get got() { return (save.data.cores || []).length; }
  has(i) { return (save.data.cores || []).includes(i); }

  // upgrade multipliers for the vehicle
  apply() {
    const n = this.got, car = this.game.car;
    car.upg = { fly: n >= 6 ? 1.08 : 1, climb: n >= 12 ? 1.25 : 1, regen: n >= 18 ? 1.4 : 1, road: n >= 18 ? 1.05 : 1 };
  }

  update(dt) {
    const car = this.game.car, t = (this.t = (this.t || 0) + dt);
    for (let i = 0; i < this.total; i++) {
      const p = this.pts[i], got = this.has(i);
      const sc = got ? 0 : 1;
      this.p.copy(p); this.p.y += Math.sin(t * 2 + i) * 0.35;
      this.q.setFromEuler(this.e.set(0, t * 1.6 + i, 0.3));
      this.m.compose(this.p, this.q, this.s.setScalar(sc));
      this.mesh.setMatrixAt(i, this.m);
      this.m.compose(this.p, this.q, this.s.setScalar(sc * (1 + Math.sin(t * 4 + i) * 0.12)));
      this.halo.setMatrixAt(i, this.m);
      if (!got && this.game.state === 'play') {
        const dx = car.pos.x - p.x, dy = car.pos.y + 0.7 - p.y, dz = car.pos.z - p.z;
        if (dx * dx + dy * dy + dz * dz < 4.6 * 4.6) this.collect(i);
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.halo.instanceMatrix.needsUpdate = true;
  }

  collect(i) {
    const g = this.game, d = save.data;
    d.cores = d.cores || [];
    if (d.cores.includes(i)) return;
    d.cores.push(i);
    const n = d.cores.length, p = this.pts[i];
    if (g.acts) g.acts.hit('core');
    g.audio.play('ring', { rate: 1.5 });
    g.audio.play('bank', { rate: 1.3, gain: 0.7 });
    g.fx.burst('ring', p.x, p.y, p.z, 0, 0, 0, 30);
    g.input.rumble(0.35, 110);
    const up = UPGRADES.find((u) => u.at === n);
    if (up) {
      g.ui.toast(`Upgrade · ${up.name}`, 'big', `${n}/${this.total} power cores · ${up.desc}`, 3600);
      g.audio.play('unlock');
      if (up.id === 'paint' && !d.unlocked.includes('aurum')) d.unlocked.push('aurum');
    } else {
      const next = UPGRADES.find((u) => u.at > n);
      g.ui.toast(`Power core ${n}/${this.total}`, 'good', next ? `${next.at - n} more for ${next.name}` : '', 2200);
    }
    g.stunts.award(250);
    g.stunts.checkGoals();
    this.apply();
  }
}
