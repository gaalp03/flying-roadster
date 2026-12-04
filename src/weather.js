import * as THREE from 'three';

// Weather layered on top of the time of day: overcast sky, thicker fog, dimmer sun and rain streaks around the camera.
export const WEATHERS = {
  clear: { label: 'Clear', fog: 1, sun: 1, hemi: 1, exp: 1, cover: 0, rain: 0 },
  rain: { label: 'Rain', fog: 3.2, sun: 0.32, hemi: 0.85, exp: 0.95, cover: 0.7, rain: 1 },
  fog: { label: 'Fog', fog: 8.5, sun: 0.5, hemi: 1.05, exp: 1.02, cover: 0.55, rain: 0 },
};
export const WEATHER_ORDER = ['auto', 'clear', 'rain', 'fog'];

// "Auto" changes every three hours of real time: mostly clear, sometimes rain or fog.
export function autoWeather(now = Date.now()) {
  const slot = Math.floor(now / (3 * 3600e3));
  const r = (Math.imul(slot ^ 0x5bd1e995, 2654435761) >>> 0) % 100;
  return r < 22 ? 'rain' : r < 34 ? 'fog' : 'clear';
}

const N = 1500, BOX = { x: 34, y: 26, z: 34 };

export class Rain {
  constructor(scene) {
    this.p = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { this.p[i * 3] = (Math.random() - 0.5) * 2 * BOX.x; this.p[i * 3 + 1] = (Math.random() - 0.5) * 2 * BOX.y; this.p[i * 3 + 2] = (Math.random() - 0.5) * 2 * BOX.z; }
    const g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(N * 6), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos);
    this.mat = new THREE.LineBasicMaterial({ color: new THREE.Color(0.72, 0.78, 0.86), transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.mesh = new THREE.LineSegments(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.last = new THREE.Vector3();
    this.amount = 0;
    scene.add(this.mesh);
  }

  update(dt, cam, target, instant) {
    this.amount = instant ? target : this.amount + (target - this.amount) * Math.min(1, dt * 1.5);
    this.mesh.visible = this.amount > 0.02;
    if (!this.mesh.visible) { this.last.copy(cam.position); return; }
    this.mat.opacity = 0.42 * this.amount;
    const c = cam.position, mvx = c.x - this.last.x, mvy = c.y - this.last.y, mvz = c.z - this.last.z;
    const jump = mvx * mvx + mvy * mvy + mvz * mvz > 400;
    this.last.copy(c);
    const fall = 34 * dt, p = this.p, a = this.pos.array;
    const vx = jump || dt <= 0 ? 0 : mvx / dt, vy = jump || dt <= 0 ? 0 : mvy / dt, vz = jump || dt <= 0 ? 0 : mvz / dt;
    const sx = -vx * 0.012, sy = 1.3 - vy * 0.012, sz = -vz * 0.012;
    const wrap = (v, h) => (v > h ? v - 2 * h : v < -h ? v + 2 * h : v);
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      p[k] = wrap(p[k] - (jump ? 0 : mvx), BOX.x);
      p[k + 1] = wrap(p[k + 1] - fall - (jump ? 0 : mvy), BOX.y);
      p[k + 2] = wrap(p[k + 2] - (jump ? 0 : mvz), BOX.z);
      const x = c.x + p[k], y = c.y + p[k + 1], z = c.z + p[k + 2], o = i * 6;
      a[o] = x; a[o + 1] = y; a[o + 2] = z;
      a[o + 3] = x + sx; a[o + 4] = y + sy; a[o + 5] = z + sz;
    }
    this.pos.needsUpdate = true;
  }
}
