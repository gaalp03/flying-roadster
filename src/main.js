import * as THREE from 'three';
import { clamp, lerp, smoothstep } from './util.js';
import { sdk } from './sdk.js';
import { save } from './save.js';
import { Gfx } from './gfx.js';
import { World } from './world/world.js';
import { TIMES, TIME_ORDER } from './world/sky.js';
import { SPAWN } from './world/layout.js';
import { CarModel, PAINTS } from './car/model.js';
import { Vehicle } from './vehicle.js';
import { CameraRig } from './camera.js';
import { Effects } from './fx.js';
import { GameAudio } from './audio.js';
import { Input, keyLabel } from './input.js';
import { Stunts } from './stunts.js';
import { Minimap } from './minimap.js';
import { UI } from './ui.js';
import { buildShowroom, STAGE_TOP } from './world/showroom.js';
import { CHALLENGES } from './challenges.js';
import { daily, DAILY_REWARD } from './daily.js';
import { Race } from './race.js';
import { Cores } from './cores.js';
import { Activities } from './activities.js';
import { Chase } from './chase.js';
import { Rush } from './rush.js';
import { Rain, WEATHERS, autoWeather } from './weather.js';
import { levelOf, THRUSTERS } from './rank.js';
import { damp, dampAngle } from './util.js';

// Main-menu presentation: each slide poses the car and the camera.
const SLIDES = [
  { title: 'MEET THE ROADSTER', text: 'All-electric, near silent and absurdly quick. One car, one island, no rules.', yaw: 2.45, pitch: 0.11, dist: 7.6, fly: 0 },
  { title: 'HIT THE RAMP', text: 'Floor it down the runway and take the launch ramp for a slow-motion lift-off.', yaw: 0.75, pitch: 0.16, dist: 8.2, fly: 0 },
  { title: 'WHEELS UP', text: 'The wheels fold away, the cold-gas thrusters fire and the roadster simply flies.', yaw: 3.95, pitch: 0.08, dist: 8.6, fly: 1 },
  { title: 'FLY ANYWHERE', text: 'Thread the ring chains, skim the bay, slip under the bridge, land on a rooftop.', yaw: 1.5, pitch: 0.3, dist: 8.4, fly: 1 },
  { title: 'STUNT FOR PAINT', text: 'Flips, drifts, near misses and combos earn points that unlock 13 more colours.', yaw: 5.3, pitch: 0.14, dist: 7.8, fly: 0 },
  { title: 'RACE THE ACE', text: 'Six time trials through city, sea and sky. Beat the rival, chase your ghost, win gold.', yaw: 0.4, pitch: 0.1, dist: 8.0, fly: 1 },
  { title: 'HUNT THE CORES', text: '24 power cores hidden around the island unlock thruster upgrades and a gold finish.', yaw: 4.4, pitch: 0.2, dist: 8.4, fly: 0 },
  { title: 'ESCAPE THE DRONES', text: 'Interceptor chases, courier shifts, sky rushes and stunt zones: always something to chase.', yaw: 5.9, pitch: 0.12, dist: 8.2, fly: 1 },
  { title: 'FRAME THE SHOT', text: 'Photo mode with golden hour, clear day and night. Save it and show it off.', yaw: 2.9, pitch: 0.42, dist: 9.0, fly: 0 },
];

const H = 1 / 120; // physics step
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
const _v = new THREE.Vector3(), _d = new THREE.Vector3();

class Game {
  constructor() {
    this.state = 'loading';
    this.returnTo = 'menu';
    this.acc = 0;
    this.last = 0;
    this.launch = null;
    this.cine = null;
    this.timeScale = 1;
    this.liftFx = 0;
    this.pend = { fly: false, boostPressed: false };
    this.respawning = false;
    this.playTime = 0;
    this.hinted = {};
    this.show = { pos: new THREE.Vector3(0, STAGE_TOP, 0), quat: new THREE.Quaternion(), vel: new THREE.Vector3(), yaw: 0, speed: 0, mode: 'show', fold: 0, lift: 0, thrust: 0, hover: 0, alt: 0, groundY: STAGE_TOP, slide: -1, t: 99 };
    this.showCam = { pos: new THREE.Vector3(0, STAGE_TOP, 0), yaw: 0 };
  }

  async boot() {
    const canvas = document.getElementById('game');
    this.audio = new GameAudio();
    this.ui = new UI(this);
    this.ui.loading(0.08, 'Charging the thrusters…');
    await nextFrame();
    sdk.onRetry = (n) => this.ui.loading(0.08, n > 1 ? `Connecting to CrazyGames… (retry ${n})` : 'Connecting to CrazyGames…');
    await sdk.init();
    sdk.loadingStart();
    save.load();
    this.dailyBonus = daily.start();
    this.ui.buildHelp();
    try { await Promise.race([document.fonts.load('italic 700 40px "Barlow Condensed"'), new Promise((r) => setTimeout(r, 1500))]); } catch (e) { /* fonts are optional */ }
    this.ui.loading(0.2, 'Raising the island…');
    await nextFrame();

    this.gfx = new Gfx(canvas);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.6, 9000);
    this.world = new World(this.scene, this.gfx.renderer);
    for (const c of CHALLENGES) {
      if (c.id === 'chainAll') { c.n = this.world.chains.length; c.desc = `Complete all ${c.n} ring chains`; }
      if (c.id === 'padAll') { c.n = this.world.pads.length; c.desc = `Land on all ${c.n} landing pads`; }
    }
    this.ui.loading(0.62, 'Polishing the paint…');
    await nextFrame();

    this.model = new CarModel();
    this.scene.add(this.model.root);
    this.hall = buildShowroom();
    this.scene.add(this.hall);
    this.car = new Vehicle(this.world);
    this.rig = new CameraRig(this.camera, this.world);
    this.fx = new Effects(this.scene, this.model);
    this.input = new Input(canvas, save.data.keys);
    this.stunts = new Stunts(this);
    this.race = new Race(this);
    this.cores = new Cores(this);
    this.acts = new Activities(this);
    this.chase = new Chase(this);
    this.rush = new Rush(this);
    this.rain = new Rain(this.scene);
    this.applyThruster(save.data.thruster || 'ion');
    for (const c of CHALLENGES) {
      if (c.id === 'coresAll') { c.n = this.cores.total; c.desc = `Collect all ${c.n} power cores`; }
      if (c.id === 'goldAll') c.n = this.race.courses.length;
    }
    this.minimap = new Minimap(document.getElementById('minimap'), this.world);
    this.minimap.extra = () => ({ markers: this.race.active ? [] : this.race.markers, cores: this.cores.pts.filter((p, i) => !this.cores.has(i)), gate: this.race.active && this.race.course ? this.race.course.gates[this.race.idx].p : this.rush.target ? this.rush.target.p : null, drones: this.chase.active ? this.chase.drones.filter((d) => d.on).map((d) => d.pos) : [] });
    this.input.onTouchMode = (on) => this.ui.touchMode(on);
    this.input.onDevice = (d) => this.onDevice(d);
    this.input.onJoy = (o, dx, dy, a) => this.ui.joy(o, dx, dy, a);
    this.input.bindButton(document.getElementById('t-boost'), 'boost');
    this.input.bindButton(document.getElementById('t-shift'), 'shift');
    this.input.bindButton(document.getElementById('t-fly'), 'fly');
    // touch UI: the CrazyGames system info decides on the platform, pointer / touch support elsewhere
    const touchDevice = sdk.active && sdk.device ? sdk.device !== 'desktop'
      : (matchMedia('(pointer: coarse)').matches && ('ontouchstart' in window || navigator.maxTouchPoints > 0));
    if (touchDevice) { this.input.isTouch = true; this.ui.touchMode(true); }

    this.gfx.onTier = (t) => this.model.setGlassQuality(t !== 'low' && !this.gfx.mobile);
    this.gfx.init(this.scene, this.camera, this.world);
    this.applySettings(true);
    this.setPaint(save.data.paint);
    this.rig.orbit.yaw = 2.45; this.rig.orbit.pitch = 0.12; this.rig.orbit.dist = 7.6; this.rig.orbit.floor = STAGE_TOP + 0.25;
    this.ui.loading(0.85, 'Warming up the shaders…');
    await nextFrame();
    // Render the island once from the start line behind the loading screen, so shaders, shadow maps and
    // all geometry are on the GPU before the first drive (otherwise the first seconds of play stutter).
    this.syncModel(0);
    this.rig.snap(this.car);
    this.rig.update(1 / 60, this.car, null, {});
    this.world.update(0, this.camera, this.car.pos);
    try {
      const r = this.gfx.renderer;
      // compileAsync only helps (and only stays quiet) where parallel shader compilation exists
      if (r.compileAsync && r.extensions.has('KHR_parallel_shader_compile')) await r.compileAsync(this.scene, this.camera);
      else r.compile(this.scene, this.camera);
    } catch (e) { /* not fatal */ }
    this.gfx.render();
    await nextFrame();
    this.gfx.render();
    this.gfx.benchmark();
    this.updateShow(0, false);
    try { this.gfx.renderer.compile(this.scene, this.camera); } catch (e) { /* not fatal */ }
    this.gfx.render();
    this.ui.loading(1, 'Ready for take-off');
    await nextFrame();

    sdk.onMute = (m) => { this.audio.setMuted(m); this.syncMute(); };
    this.audio.setMuted(sdk.muted);
    this.syncMute();
    document.getElementById('btn-mute').addEventListener('click', () => this.toggleMute());
    const unlock = () => this.audio.unlock();
    addEventListener('pointerdown', unlock);
    addEventListener('keydown', unlock);
    addEventListener('touchend', unlock);
    // Hidden tab / lost focus: keep the game state as it is (no auto-pause, no gameplayStop), just save and hush the audio.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.audio.suspend(true); save.flush(); } else this.audio.suspend(false);
    });
    addEventListener('pagehide', () => save.flush());
    addEventListener('resize', () => this.gfx.resize(true));

    sdk.loadingStop();
    this.ui.loadingDone();
    this.setState('menu');
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
  }

  // ------------------------------------------------------------------ state
  setState(s) {
    const prev = this.state;
    this.state = s;
    this.ui.show(s === 'play' ? null : s);
    if (s === 'play') sdk.gameplayStart(); else sdk.gameplayStop();
    if (this.acts) this.ui.objective(s === 'play' ? this.acts.goalText() : '');
    if (s === 'play') { const a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); } // keys go to the game, not a leftover focused control
    if (s === 'menu' || s === 'garage') this.inHall = true;
    else if (s === 'play' || s === 'pause' || s === 'photo') this.inHall = false;
    this.rig.orbit.floor = this.inHall ? STAGE_TOP + 0.25 : null;
    this.world.sky.setStudio(!!this.inHall);
    if (this.fx) this.fx.reset();
    if (s === 'menu') { this.show.slide = -1; this.show.t = 99; }
    if (s === 'menu' || s === 'garage') {
      const o = this.rig.orbit;
      o.roll = 0; o.panY = 0; o.fov = 40;
      if (s === 'garage') { o.dist = 6.6; o.pitch = 0.2; o.panX = 0; }
      else { o.dist = 7.6; o.pitch = 0.11; o.panX = this.camera.aspect > 1 ? 2.1 : 0; if (prev === 'loading') o.yaw = 2.45; }
    }
    if (s === 'pause' && prev === 'garage') {
      // coming back from the reveal hall: put the car and the chase camera back on the island
      this.syncModel(0);
      this.rig.snap(this.car);
      this.rig.update(1 / 60, this.car, null, {});
    }
    if (s !== 'play') { this.ui.cinematic(false); this.ui.hint(null); }
    if (s !== 'play' && s !== 'photo') save.flush();
  }

  act(name) {
    switch (name) {
      case 'play':
        this.audio.unlock();
        if (this.car.mode !== 'drive' || this.car.overWater) this.car.reset(SPAWN.x, SPAWN.z, SPAWN.yaw);
        this.rig.snap(this.car); this.fx.reset();
        this.setState('play');
        this.firstHints();
        this.payDailyBonus();
        break;
      case 'resume': this.setState('play'); break;
      case 'pause': if (this.state === 'play') { this.endCinematic(); this.setState('pause'); } break;
      case 'garage': this.returnTo = this.state; this.setState('garage'); break;
      case 'settings': this.returnTo = this.state; this.setState('settings'); break;
      case 'help': this.returnTo = this.state; this.setState('help'); break;
      case 'challenges': this.returnTo = this.state; this.setState('challenges'); break;
      case 'races': this.returnTo = this.state; this.setState('races'); break;
      case 'quitrace': this.race.quit(); this.setState('play'); break;
      case 'retry': if (this.lastResult) this.race.start(this.lastResult.course.id); break;
      case 'nextrace': if (this.lastResult) this.race.start(this.lastResult.next.id); break;
      case 'freeroam': this.setState('play'); break;
      case 'chase': {
        this.race.quit(true);
        this.acts.quitAll();
        const p = this.chase.start0;
        this.car.reset(p.x - 40, p.z, Math.PI / 2);
        this.rig.snap(this.car); this.fx.reset();
        this.setState('play');
        this.chase.start();
        break;
      }
      case 'courier': {
        this.race.quit(true);
        const d = this.acts.depot;
        this.car.reset(d.x - 30, d.z, Math.PI / 2);
        this.rig.snap(this.car); this.fx.reset();
        this.setState('play');
        this.acts.startCourier();
        break;
      }
      case 'photo':
        if (this.state === 'play' || this.state === 'pause') {
          this.endCinematic();
          const o = this.rig.orbit;
          o.yaw = Math.atan2(this.camera.position.x - this.car.pos.x, this.camera.position.z - this.car.pos.z) - this.car.yaw;
          o.pitch = 0.16; o.dist = 8; o.roll = 0; o.fov = 42; o.panX = 0; o.panY = 0;
          document.getElementById('p-fov').value = 42; document.getElementById('p-roll').value = 0; document.getElementById('p-pan').value = 0;
          this.setState('photo');
        }
        break;
      case 'menu':
        this.race.quit(true);
        this.acts.quitAll();
        this.chase.end(null);
        this.rush.clear();
        this.stunts.bank();
        this.car.reset(SPAWN.x, SPAWN.z, SPAWN.yaw);
        this.syncModel(0);
        this.setState('menu');
        break;
      case 'respawn':
        this.race.quit(true);
        this.acts.quitAll();
        this.chase.end(null);
        this.rush.clear();
        this.stunts.fail();
        this.car.reset(SPAWN.x, SPAWN.z, SPAWN.yaw);
        this.rig.snap(this.car); this.fx.reset();
        this.setState('play');
        break;
      case 'back':
        if (this.state === 'garage') {
          const sel = this.ui.gSel;
          if (sel && save.data.unlocked.includes(sel)) { save.data.paint = sel; save.touch(); }
          this.setPaint(save.data.paint);
          this.ui.gSel = null;
        }
        this.setState(this.state === 'photo' || this.state === 'results' ? 'play' : this.returnTo === 'pause' ? 'pause' : 'menu');
        break;
      default:
    }
  }

  applySettings(first) {
    const s = save.data.settings;
    this.audio.setVolumes({ master: s.master, music: s.music, sfx: s.sfx });
    if (first || s.quality !== this.gfx.setting) this.gfx.setQuality(s.quality);
    if (s.time !== this.world.sky.name || first) this.world.sky.setTime(s.time, !!first);
    this.rig.sens = s.sens;
    this.applyWeather();
    this.audio.setUserMute(s.mute);
    if (this.ui) this.syncMute();
  }

  applyWeather() {
    const w = save.data.settings.weather || 'auto';
    this.world.sky.setWeather(w === 'auto' ? autoWeather() : w);
  }

  cycleWeather() {
    const order = ['clear', 'rain', 'fog'], s = save.data.settings;
    const cur = this.world.sky.wname;
    s.weather = order[(order.indexOf(cur) + 1) % order.length];
    this.applyWeather();
    this.ui.photoTime();
    save.touch();
  }

  applyThruster(id) {
    const t = THRUSTERS.find((k) => k.id === id) || THRUSTERS[0];
    this.thruster = t;
    for (const m of [this.fx.rearMat, this.fx.liftMat]) { m.uniforms.uCore.value.setRGB(...t.core); m.uniforms.uEdge.value.setRGB(...t.edge); }
    this.model.jetMat.color.setRGB(t.edge[0] * 3, t.edge[1] * 3, t.edge[2] * 3);
    this.model.thrustTint = t.edge;
  }

  onLevelUp(lv) {
    const L = levelOf(save.data.points);
    const unlock = THRUSTERS.find((t) => t.lv === lv);
    this.ui.toast(`Pilot level ${lv} · ${L.title}`, 'big', unlock ? `New thruster colour · ${unlock.name} (garage)` : 'Keep flying for the next rank', 3200);
    this.audio.play('unlock', { rate: 0.9 });
    this.input.rumble(0.6, 240);
    if (this.state === 'play') this.fx.burst('confetti', this.car.pos.x, this.car.pos.y, this.car.pos.z, 0, 0, 0, 30);
  }

  // The CrazyGames muteAudio setting always wins: while it is on, the in-game toggle cannot unmute.
  toggleMute() {
    if (sdk.muted) { this.ui.toast('Sound is muted by the site', '', '', 1600); return; }
    const s = save.data.settings;
    s.mute = !s.mute;
    this.audio.setUserMute(s.mute);
    if (!s.mute) this.audio.play('click');
    save.touch();
    this.syncMute();
    if (this.state === 'settings') this.ui.buildSettings();
  }

  syncMute() {
    document.body.classList.toggle('muted', sdk.muted || !!save.data.settings.mute);
    document.body.classList.toggle('platform-muted', !!sdk.muted);
  }

  cycleTime() {
    const s = save.data.settings;
    s.time = TIME_ORDER[(TIME_ORDER.indexOf(s.time) + 1) % TIME_ORDER.length];
    this.world.sky.setTime(s.time, false);
    this.ui.photoTime();
    save.touch();
  }

  setPaint(id) {
    const p = PAINTS.find((x) => x.id === id) || PAINTS[0];
    this.model.setPaint(p);
  }

  previewPaint(id) { this.setPaint(id); }

  saveData() { return save.data; }
  dailyStart() { return daily.start(); }

  // first drive of the day: streak bonus (grows for 7 days in a row)
  payDailyBonus() {
    if (!this.dailyBonus) return;
    const bonus = this.dailyBonus, streak = daily.state.streak;
    this.dailyBonus = 0;
    daily.markPaid();
    setTimeout(() => {
      this.ui.toast(streak > 1 ? `Day ${streak} streak` : 'Welcome back', 'big', `Daily bonus +${bonus.toLocaleString('en-US')} · ${daily.goal.text}`, 4200);
      this.audio.play('bankBig');
      this.input.rumble(0.5, 220);
      this.stunts.award(bonus);
    }, 1400);
  }

  showResults(r) {
    this.lastResult = r;
    this.setState('results');
    this.ui.buildResults(r);
  }

  onDailyDone() {
    this.ui.toast('Daily goal complete', 'big', `+${DAILY_REWARD.toLocaleString('en-US')} · new goal tomorrow`, 3600);
    this.audio.play('unlock', { rate: 1.06 });
    this.input.rumble(0.6, 260);
    this.fx.burst('confetti', this.car.pos.x, this.car.pos.y, this.car.pos.z, 0, 0, 0, 34);
    this.stunts.award(DAILY_REWARD);
  }

  onUnlock(p) {
    this.input.rumble(0.6, 220);
    this.ui.toast(`New paint · ${p.name}`, 'big', 'Open the garage to equip it', 3600);
    this.audio.play('unlock');
    this.fx.burst('confetti', this.car.pos.x, this.car.pos.y, this.car.pos.z, 0, 0, 0, 40);
    sdk.happytime();
  }

  resetProgress() {
    save.reset();
    this.setPaint(save.data.paint);
    this.ui.last = {};
  }

  photoSliders(fov, roll, pan) {
    const o = this.rig.orbit;
    o.fov = fov; o.roll = (roll * Math.PI) / 180; o.panY = pan / 10;
  }

  takePhoto() {
    document.body.classList.add('photo-clean');
    this.audio.play('shutter');
    const shot = this.gfx.snapshot();
    const g = shot.getContext('2d'), w = shot.width, h = shot.height, u = Math.max(12, h / 46);
    const grad = g.createRadialGradient(w / 2, h * 0.46, h * 0.45, w / 2, h * 0.46, Math.hypot(w, h) * 0.62);
    grad.addColorStop(0, 'rgba(10,4,8,0)'); grad.addColorStop(1, 'rgba(10,4,8,0.32)');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    g.font = `italic 700 ${u * 1.5}px "Barlow Condensed", Arial, sans-serif`;
    g.textAlign = 'right'; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(255,255,255,0.92)'; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = u * 0.5;
    g.fillText('FLYING ROADSTER', w - u * 1.2, h - u * 1.1);
    this.ui.flash();
    shot.toBlob(async (blob) => {
      document.body.classList.remove('photo-clean');
      document.getElementById('p-hide').textContent = 'HIDE UI';
      if (!blob) return;
      const file = new File([blob], 'flying-roadster.png', { type: 'image/png' });
      try {
        if (this.input.isTouch && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Flying Roadster' }); return; }
      } catch (e) { /* fall back to a download */ }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `flying-roadster-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  }

  firstHints() {
    if (this.hinted.start) return;
    this.hinted.start = true;
    this.showHint('start', 10000);
  }

  // On-screen prompts follow the device in use (keyboard, touch or controller) and swap live when it changes.
  hintMarkup(kind) {
    const dev = this.input.device === 'pad' ? 'pad' : this.input.isTouch ? 'touch' : 'kb';
    const K = (a) => `<kbd>${keyLabel(save.data.keys[a][0])}</kbd>`;
    const P = (b, c = 't') => `<kbd class="pad ${c}">${b}</kbd>`;
    const S = (...x) => x.map((t) => `<span>${t}</span>`).join('');
    const H = {
      start: { kb: S(`${K('forward')}Accelerate`, `${K('left')}${K('right')}Steer`, `${K('boost')}Boost`, '<b>Hit the ramp at full speed</b>'),
        pad: S(`${P('RT')}Accelerate`, `${P('LS')}Steer`, `${P('A', 'a')}Boost`, '<b>Hit the ramp at full speed</b>'),
        touch: S('Push the stick <b>up</b> for gas', '<b>BOOST</b> down the runway', 'Hit the <b>ramp</b>') },
      fly: { kb: S(`${K('boost')}Climb`, `${K('shift')}Descend &amp; land`, `${K('rollL')}${K('rollR')}Roll`, 'Fly through the <b>rings</b>'),
        pad: S(`${P('A', 'a')}Climb`, `${P('B', 'b')}Descend &amp; land`, `${P('LB')}${P('RB')}Roll`, 'Fly through the <b>rings</b>'),
        touch: S('<b>UP</b> climb', '<b>DOWN</b> descend &amp; land', 'Fly through the <b>rings</b>') },
      land: { kb: S(`${K('fly')}Take off again anywhere`), pad: S(`${P('X', 'x')}Take off again anywhere`), touch: S('Tap <b>FLY</b> to take off anywhere') },
      water: { kb: S('<b>Water hover</b> — no landing on water', `${K('forward')}Drive to the shore`, `${K('boost')}Climb`),
        pad: S('<b>Water hover</b> — no landing on water', `${P('RT')}Drive to the shore`, `${P('A', 'a')}Climb`),
        touch: S('<b>Water hover</b> — no landing on water', 'Stick <b>up</b> to drive to the shore', '<b>UP</b> to climb') },
    };
    return (H[kind] || {})[dev] || '';
  }

  showHint(kind, ms = 7000) {
    this.hintKind = kind;
    this.hintUntil = performance.now() + ms;
    this.ui.hint(this.hintMarkup(kind), ms);
  }

  onDevice(d) {
    if (this.acts) this.ui.objective(this.state === 'play' ? this.acts.goalText() : '');
    document.body.classList.toggle('pad', d === 'pad');
    if (d === 'pad' && document.body.classList.contains('touch')) this.ui.touchMode(false);
    if (d === 'touch' && this.input.isTouch) this.ui.touchMode(true);
    const left = (this.hintUntil || 0) - performance.now();
    if (this.hintKind && left > 300 && this.state === 'play') this.ui.hint(this.hintMarkup(this.hintKind), left);
    if (d === 'pad' && this.state !== 'play' && this.state !== 'loading') this.ui.padFocusDefault(this.state);
  }

  // ------------------------------------------------------------------ events from the vehicle
  handle(e) {
    const car = this.car, fx = this.fx, audio = this.audio, p = car.pos, shake = save.data.settings.shake ? 1 : 0;
    this.stunts.onEvent(e);
    switch (e.type) {
      case 'launch':
        this.acts.hit('ramp');
        car.foldTarget = 1;
        car.launching = true;
        audio.play('fold', { rate: 0.7 });
        audio.play('whoosh2', { rate: 0.55, gain: 0.8 });
        this.launch = { t: 0 };
        this.liftFx = Math.max(this.liftFx, 0.35);
        if (save.data.settings.cinematic && !this.race.active) {
          this.cine = { t: 0, dur: 2.8 };
          this.rig.startCinematic(car, 2.8);
          this.ui.cinematic(true);
        }
        break;
      case 'engage': {
        _d.set(-Math.sin(car.yaw), 0.15, -Math.cos(car.yaw));
        _v.set(0, 0.6, -2.3).applyQuaternion(car.quat).add(p);
        fx.shockwave(_v, _d, e.fromRamp ? (this.cine ? 7 : 12) : 7);
        fx.burst('ignite', _v.x, _v.y, _v.z, car.vel.x * 0.5, car.vel.y * 0.5, car.vel.z * 0.5, e.fromRamp ? 34 : 18);
        audio.play('ignite', { gain: e.fromRamp ? 1 : 0.7 });
        if (!e.fromRamp) audio.play('fold');
        this.rig.addShake(0.5 * shake);
        if (e.fromRamp) { this.liftFx = 1.25; this.rig.punch = 1; audio.play('whoosh', { rate: 0.8, gain: 0.9 }); this.ui.flash(); if (this.cine) this.ui.cineTitle(); else this.ui.toast('Lift-off', 'big', 'Wheels up · thrusters on', 1800); }
        if (e.wasGround) fx.burst('dust', p.x, p.y, p.z, 0, 0, 0, 14);
        if (!this.hinted.fly) {
          this.hinted.fly = true;
          setTimeout(() => {
            if (this.state !== 'play') return;
            this.showHint('fly', 9000);
          }, e.fromRamp ? 2600 : 600);
        }
        break;
      }
      case 'disengage': audio.play('unfold'); break;
      case 'waterHover': {
        // over water there is no landing: explain the hover and the two ways out
        const now = this.playTime;
        if (now - (this.waterHint || -99) < 8) break;
        this.waterHint = now;
        this.showHint('water', 6000);
        break;
      }
      case 'land':
        audio.play('land', { gain: clamp(0.4 + e.impact / 20, 0.4, 1) });
        if (e.fromFlight) audio.play('unfold', { gain: 0.6 });
        fx.burst('dust', p.x, p.y, p.z, car.vel.x, 0, car.vel.z, e.fromFlight ? 10 : clamp(Math.round(e.impact), 6, 20));
        this.rig.addShake(clamp(e.impact / 28, 0.1, 0.7) * shake);
        this.input.rumble(clamp(0.2 + e.impact / 30, 0.2, 0.7), 90);
        if (e.fromFlight) this.acts.hit('land');
        if (e.fromFlight && !this.hinted.land) {
          this.hinted.land = true;
          this.showHint('land', 6000);
        }
        this.launch = null;
        break;
      case 'thump':
        if (e.impact > 5) { audio.play('thud', { gain: clamp(e.impact / 22, 0.25, 0.9), vary: 0.2 }); this.rig.addShake(clamp(e.impact / 50, 0, 0.4) * shake); }
        break;
      case 'crash':
        audio.play('crash', { gain: clamp(e.impact / 26, 0.5, 1), vary: 0.15 });
        audio.play('crash2', { gain: clamp(e.impact / 30, 0.4, 0.9), rate: 0.8, vary: 0.2 });
        fx.burst('spark', e.x ?? p.x, e.y ?? p.y + 0.5, e.z ?? p.z, car.vel.x, 2, car.vel.z, 22);
        this.rig.addShake(0.9 * shake);
        this.input.rumble(clamp(e.impact / 14, 0.5, 1), 200);
        this.launch = null;
        car.launching = false;
        this.endCinematic();
        break;
      case 'scrape':
        audio.play('scrape', { gain: clamp(e.impact / 9, 0.3, 0.9), vary: 0.3 });
        fx.burst('spark', e.x, e.y, e.z, car.vel.x, 1, car.vel.z, 8);
        this.rig.addShake(0.25 * shake);
        break;
      case 'near': case 'under': audio.play('whoosh', { rate: 0.55, vary: 0.2 }); break;
      case 'barrel': audio.play('whoosh2', { rate: 0.5 }); break;
      case 'jump': if (e.speed > 30) audio.play('whoosh', { gain: 0.5, rate: 0.42 }); break;
      case 'edge': this.ui.toast('Turning back to the island', '', '', 1800); break;
      case 'splash':
        if (this.respawning) break;
        this.respawning = true;
        audio.play('splash');
        fx.burst('splash', p.x, 0.2, p.z, car.vel.x, 0, car.vel.z, 36);
        this.stunts.fail();
        this.endCinematic();
        this.launch = null;
        this.ui.toast('Splashdown', 'bad', 'Back to dry land', 1600);
        setTimeout(() => this.ui.fade(true), 250);
        setTimeout(() => { if (this.race.active) this.race.respawn(); else this.car.respawn(); this.rig.snap(this.car); this.fx.reset(); this.syncModel(0); this.ui.fade(false); this.respawning = false; }, 640);
        break;
      default:
    }
  }

  // One fixed physics step plus everything that must run at physics rate.
  tick(st) {
    const car = this.car;
    car.step(H, st);
    if (this.launch) {
      this.launch.t += H;
      if (car.mode !== 'air') this.launch = null;
      else if (this.launch.t >= 0.34) { car.engageFlight(true); this.launch = null; }
    }
    if (car.events.length) { const list = car.events.splice(0); for (const e of list) this.handle(e); }
    this.stunts.update(H, car);
    this.race.update(H);
    this.acts.update(H);
    this.chase.update(H);
    this.rush.update(H);
  }

  // Test hook: advance the simulation without rendering.
  debugAdvance(seconds, input = {}) {
    const st = Object.assign({ steer: 0, throttle: 0, boost: false, shift: false, roll: 0, fly: false, boostPressed: false, look: false }, input);
    for (let n = Math.round(seconds / H); n > 0; n--) { this.tick(st); st.fly = st.boostPressed = false; }
    this.syncModel(H);
  }

  endCinematic() {
    if (!this.cine) return;
    this.cine = null;
    this.rig.cine = null;
    this.timeScale = 1;
    this.ui.cinematic(false);
  }

  syncModel(dt) {
    const car = this.car, m = this.model;
    m.root.position.copy(car.pos);
    m.root.quaternion.copy(car.quat);
    const bob = car.mode === 'fly' ? Math.sin(this.world.time * 2.1) * 0.05 * (1 - clamp(car.speed / 30, 0, 1)) : 0;
    // visual squat / dive and cornering lean on the body only
    const lean = car.mode === 'drive' ? clamp(car.yawRate * car.speed * 0.0024, -0.06, 0.06) : 0;
    const squat = car.mode === 'drive' ? (car.boosting ? -0.022 : car.braking ? 0.02 : 0) : 0;
    m.body.rotation.z = lerp(m.body.rotation.z, lean, 1 - Math.exp(-8 * dt));
    m.body.rotation.x = lerp(m.body.rotation.x, squat, 1 - Math.exp(-8 * dt));
    m.body.position.y = bob;
    const sy = Math.sin(car.yaw), cy = Math.cos(car.yaw), vF = car.vel.x * sy + car.vel.z * cy;
    m.pose(car.fold, car.steer * lerp(0.5, 0.12, clamp(car.speed / 60, 0, 1)), (vF * dt) / 0.35, car.lift);
    m.setLights(car.braking ? 1 : 0, this.world.sky.v.lamps > 1.2 ? 1 : this.world.sky.v.lamps * 0.5);
  }

  // Showroom presentation for the menu and the garage.
  updateShow(dt, garage, drag) {
    const s = this.show, o = this.rig.orbit, m = this.model;
    s.t += dt;
    if (!garage && s.t > 4.6) {
      s.t = 0;
      s.slide = (s.slide + 1) % SLIDES.length;
      this.ui.slide(s.slide, SLIDES.length, SLIDES[s.slide]);
    }
    const sl = garage ? { fly: 0 } : SLIDES[Math.max(0, s.slide)];
    if (!garage) {
      o.yaw = dampAngle(o.yaw, sl.yaw, 1.6, dt) + dt * 0.05;
      o.pitch = damp(o.pitch, sl.pitch, 1.6, dt);
      const tall = this.camera.aspect < 1;
      o.dist = damp(o.dist, sl.dist * (tall ? 1.18 : 1), 1.6, dt);
      o.panY = damp(o.panY, tall ? 0.75 : 0, 3, dt);
    }
    s.fold = s.override != null ? s.override : clamp(s.fold + (sl.fly ? 1 : -1) * dt / 0.7, 0, 1);
    s.lift = damp(s.lift, sl.fly ? 0.4 : 0, 3, dt);
    s.preview = Math.max(0, (s.preview || 0) - dt);
    s.thrust = damp(s.thrust, sl.fly ? 0.3 : s.preview > 0 ? 0.85 : 0, s.preview > 0 ? 8 : 3, dt);
    s.hover = damp(s.hover, sl.fly ? 0.85 : 0, 2.2, dt);
    s.yaw += dt * (garage ? 0.12 : 0.22);
    s.pos.y = STAGE_TOP + s.hover + Math.sin(this.world.time * 2) * 0.04 * s.hover;
    s.quat.setFromAxisAngle(_v.set(0, 1, 0), s.yaw);
    m.root.position.copy(s.pos);
    m.root.quaternion.copy(s.quat);
    const sh = this.hall.userData.shadow, k = 1 + s.hover * 0.5;
    sh.rotation.y = s.yaw;
    sh.scale.set(2.5 * k, 1, 5.6 * k);
    sh.material.opacity = 1 - s.hover * 0.55;
    m.body.rotation.set(Math.sin(this.world.time * 1.3) * 0.02 * s.hover, 0, 0);
    m.body.position.y = 0;
    m.pose(s.fold, 0, 0, s.lift);
    m.setLights(0, 1);
    this.rig.updateOrbit(dt, this.showCam, garage ? drag : null, 0);
    this.world.update(dt, this.camera, s.pos);
    this.fx.update(dt, s, this.camera, this.gfx.h);
  }

  // ------------------------------------------------------------------ main loop
  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    const real = Math.min((now - this.last) / 1000, 0.1);
    this.last = now;
    if (!this.manual) this.step(real);
  }

  // One frame of the game loop for `real` seconds of wall-clock time (also driven directly by local tests).
  step(real, inject) {
    const ev = this.input.poll(this.car.mode === 'fly');
    if (inject) Object.assign(this.input.state, inject); // test input overrides the polled devices
    if (ev.nav && this.state !== 'play' && this.state !== 'loading') this.ui.navigate(this.state, ev.nav);
    const drag = this.input.takeDrag();
    const car = this.car, st = this.input.state;
    let simDt = 0;

    if (this.state === 'play') {
      if (ev.pause) this.act('pause');
      else if (ev.photo) this.act('photo');
      else if (ev.reset && !this.respawning) { this.stunts.fail(); if (this.race.active) this.race.respawn(); else car.respawn(); this.rig.snap(car); this.fx.reset(); }
    } else if (ev.pause) {
      if (this.state === 'pause') this.act('resume');
      else if (['photo', 'garage', 'settings', 'help', 'challenges', 'races', 'results'].includes(this.state)) this.act('back');
    } else if (this.state === 'photo' && ev.photo) this.act('back');

    if (this.state === 'play') {
      this.gfx.adapt(real);
      this.playTime += real;
      // cinematic slow motion runs on real time
      if (this.cine) {
        const c = this.cine;
        c.t += real;
        const k = c.t / c.dur;
        this.timeScale = k < 0.07 ? lerp(1, 0.17, k / 0.07) : k < 0.74 ? 0.17 : lerp(0.17, 1, smoothstep(0.74, 1, k));
        if (k >= 1) this.endCinematic();
      }
      simDt = real * this.timeScale;
      if (st.fly) this.pend.fly = true;
      if (st.boostPressed) this.pend.boostPressed = true;
      this.acc += simDt;
      let steps = 0;
      while (this.acc >= H && steps < 14) {
        st.fly = this.pend.fly; st.boostPressed = this.pend.boostPressed;
        this.pend.fly = this.pend.boostPressed = false;
        if (this.respawning) { st.fly = false; st.boostPressed = false; }
        this.tick(st);
        this.acc -= H;
        steps++;
      }
      if (steps === 14) this.acc = 0;
      st.fly = st.boostPressed = false;
      this.syncModel(simDt);
      this.rig.update(real, car, drag, { lookBack: st.look, realDt: real });
      if (car.waterHover && st.shift && car.speed < 4) this.handle({ type: 'waterHover' });
      this.world.guideFocus = car.pos;
      this.guideDim = damp(this.guideDim || 0, car.mode === 'fly' || car.alt > 30 ? 1 : 0, 2, real);
      this.world.guideDim = this.guideDim;
      this.world.update(simDt, this.camera, car.pos);
      this.race.frame(real);
      this.cores.update(real);
      this.acts.frame();
      this.chase.frame();
      this.rush.frame();
      if (this.world.guide.passed >= 0) { this.audio.play('whoosh2', { rate: 1.1 + this.world.guide.passed * 0.06, gain: 0.55 }); this.audio.play('tick', { rate: 0.8 + this.world.guide.passed * 0.1, gain: 0.6 }); }
      this.liftFx = Math.max(0, (this.liftFx || 0) - real * 1.5);
      this.gfx.radial = Math.min(1, this.liftFx);
      this.fx.update(simDt, car, this.camera, this.gfx.h);
      this.ui.hud(car, this.stunts);
      this.minimap.draw(car);
      if (this.hinted.start && !this.hinted.startDone && (car.speed > 28 || car.mode !== 'drive')) { this.hinted.startDone = true; this.hintKind = null; this.ui.hint(null); }
    } else if (this.state === 'menu' || this.state === 'garage') {
      this.world.guideFocus = null;
      this.gfx.radial = 0;
      this.updateShow(real, this.state === 'garage', drag);
    } else if (this.state === 'photo') {
      this.rig.updateOrbit(real, car, drag, 0);
      this.world.update(0, this.camera, car.pos);
      this.world.sky.update(real, this.camera, car.pos);
    } else {
      this.world.update(0, this.camera, car.pos);
    }
    // weather: rain streaks around the camera on the island (never in the reveal hall)
    const sky = this.world.sky;
    this.weatherT = (this.weatherT || 0) + real;
    if (this.weatherT > 60) { this.weatherT = 0; if (save.data.settings.weather === 'auto') this.applyWeather(); }
    this.rain.update(real, this.camera, sky.studio ? 0 : sky.weather.rain, sky.studio);
    this.audio.rain = this.state === 'play' ? this.rain.amount : 0;
    this.audio.update(real, car, this.state === 'play', this.timeScale);
    this.gfx.render();
  }
}

const game = new Game();
// test hook for local development only; never exposed on CrazyGames or the public build
try {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /[?&]debug\b/.test(location.search);
  if (local && !sdk.platform) window.__game = game;
} catch (e) { /* ignore */ }
game.boot().catch((err) => {
  console.error(err);
  const tip = document.getElementById('load-tip');
  if (!tip) return;
  const msg = String((err && (err.message || err)) || 'unknown error');
  const webgl = /webgl|context/i.test(msg) || !window.WebGLRenderingContext;
  tip.textContent = webgl ? `Could not start: WebGL is not available (${msg}). Try enabling hardware acceleration or another browser.` : `Could not start: ${msg}`;
});
