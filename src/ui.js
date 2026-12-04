import { fmt, clamp } from './util.js';
import { PAINTS } from './car/model.js';
import { save } from './save.js';
import { ACTIONS, DEFAULT_KEYS, keyLabel } from './input.js';
import { TIMES, TIME_ORDER } from './world/sky.js';
import { CHALLENGES, progress, isDone } from './challenges.js';
import { daily } from './daily.js';
import { fmtTime } from './race.js';
import { UPGRADES } from './cores.js';
import { levelOf, THRUSTERS } from './rank.js';
import { WEATHERS } from './weather.js';

const $ = (id) => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };

// DOM heads-up display, menus and panels. Talks to the game through game.act(name) and game.applySettings().
export class UI {
  constructor(game) {
    this.game = game;
    this.screens = ['menu', 'pause', 'garage', 'settings', 'help', 'photo', 'challenges', 'races', 'results'];
    this.last = {};
    this.hintTimer = null;
    document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => { game.audio.play('click'); game.act(b.dataset.act); }));
    $('btn-pause').addEventListener('click', () => game.act('pause'));
    $('btn-photo').addEventListener('click', () => game.act('photo'));
    for (const id of ['p-fov', 'p-roll', 'p-pan']) $(id).addEventListener('input', () => game.photoSliders(+$('p-fov').value, +$('p-roll').value, +$('p-pan').value));
    $('p-time').addEventListener('click', () => { game.audio.play('click'); game.cycleTime(); });
    $('p-weather').addEventListener('click', () => { game.audio.play('click'); game.cycleWeather(); });
    $('p-hide').addEventListener('click', () => { document.body.classList.toggle('photo-clean'); $('p-hide').textContent = document.body.classList.contains('photo-clean') ? 'SHOW UI' : 'HIDE UI'; });
    $('p-shot').addEventListener('click', () => game.takePhoto());
    $('p-exit').addEventListener('click', () => { game.audio.play('click'); game.act('back'); });
    this.buildHelp();
  }

  show(name) {
    this.current = name;
    document.body.classList.toggle('in-play', name === null);
    for (const s of this.screens) $(s).classList.toggle('hidden', s !== name);
    if (name && this.game.input && this.game.input.device === 'pad') setTimeout(() => this.padFocusDefault(name), 0);
    $('hud').classList.toggle('hidden', name !== null);
    document.body.classList.remove('photo-clean');
    $('p-hide').textContent = 'HIDE UI';
    if (name === 'menu') this.menuFoot();
    if (name === 'pause') this.pauseStats();
    if (name === 'garage') this.buildGarage();
    if (name === 'settings') this.buildSettings();
    if (name === 'photo') this.photoTime();
    if (name === 'challenges') this.buildChallenges();
    if (name === 'races') this.buildRaces();
    if (name === 'pause') $('btn-quitrace').classList.toggle('hidden', !(this.game.race && this.game.race.active));
    const golds = Object.values(save.data.races || {}).filter((r) => r.medal === 'gold').length;
    if (this.game.race) $('race-count-menu').textContent = `${golds}/${this.game.race.courses.length}`;
    const done = save.data.done.length, sum = `${done}/${CHALLENGES.length}`;
    $('ch-count-menu').textContent = sum; $('ch-count-pause').textContent = sum;
  }

  buildChallenges() {
    const done = save.data.done.length;
    $('ch-sum').textContent = `${done} / ${CHALLENGES.length}`;
    const mph = save.data.settings.units === 'mph';
    const val = (c, v) => {
      if (c.unit === 'km/h') return mph ? `${Math.round(v / 1.609)} mph` : `${Math.round(v)} km/h`;
      return (c.dec ? v.toFixed(c.dec) : fmt(Math.floor(v))) + (c.unit ? ` ${c.unit}` : '');
    };
    const items = CHALLENGES.map((c) => {
      const ok = isDone(c), p = ok ? c.n : progress(c), desc = c.unit === 'km/h' && mph ? 'Hit 211 mph' : c.desc;
      return `<div class="ch${ok ? ' done' : ''}"><b>${c.name}</b><em>${ok ? '✓ DONE' : `+${fmt(c.reward)}`}</em><p>${desc}</p>
        <div class="bar"><i style="width:${Math.round((p / c.n) * 100)}%"></i></div>${ok || c.n === 1 ? '' : `<span class="num">${val(c, p)} / ${val(c, c.n)}</span>`}</div>`;
    });
    const st = save.data.daily || {}, g = daily.goal;
    const dailyCard = `<div class="ch daily${st.done ? ' done' : ''}"><b>Today · ${g.text}</b><em>${st.done ? '✓ DONE' : `+${fmt(1500)}`}</em><p>New goal every day${st.streak ? ` · streak: day ${st.streak}` : ''}</p>
        <div class="bar"><i style="width:${Math.round(((st.prog || 0) / g.n) * 100)}%"></i></div></div>`;
    const n = (save.data.cores || []).length, total = this.game.cores.total;
    const ups = UPGRADES.map((u) => `${n >= u.at ? '✓' : `${u.at}`} ${u.name}`).join(' · ');
    const coreCard = `<div class="ch daily cores"><b>Power cores ${n}/${total}</b><em>${n >= total ? '✓ ALL' : '+250 each'}</em><p>Hidden on rooftops, past ramp lips, under the bridge and in the clouds. Upgrades: ${ups}</p>
        <div class="bar"><i style="width:${Math.round((n / total) * 100)}%"></i></div></div>`;
    $('ch-body').innerHTML = `<div class="ch-list">${dailyCard}${coreCard}${items.join('')}</div>`;
  }

  loading(p, tip) {
    $('load-fill').style.width = `${Math.round(p * 100)}%`;
    if (tip) $('load-tip').textContent = tip;
  }

  loadingDone() {
    const l = $('loading');
    l.classList.add('out');
    setTimeout(() => l.remove(), 700);
  }

  // ---------------------------------------------------------------- HUD
  hud(car, stunts) {
    const L = this.last, s = save.data.settings;
    const v = Math.round(car.speed * (s.units === 'mph' ? 2.23694 : 3.6));
    if (v !== L.v) { L.v = v; $('speed').textContent = v; }
    if (s.units !== L.units) { L.units = s.units; $('unit').textContent = s.units === 'mph' ? 'MPH' : 'KM/H'; }
    const mode = car.mode === 'fly' ? (car.waterHover ? 'hover' : 'fly') : car.mode === 'air' ? 'air' : 'drive';
    if (mode !== L.mode) {
      L.mode = mode;
      const m = $('mode');
      m.textContent = mode === 'fly' ? 'FLIGHT' : mode === 'hover' ? 'WATER HOVER' : mode === 'air' ? 'AIRBORNE' : 'DRIVE';
      m.className = mode === 'hover' ? 'fly' : mode;
      $('alt').classList.toggle('on', mode !== 'drive');
      document.body.classList.toggle('flying', (mode === 'fly' || mode === 'hover'));
      $('boost').classList.toggle('hot', (mode === 'fly' || mode === 'hover'));
      $('t-boost').textContent = (mode === 'fly' || mode === 'hover') ? 'UP' : mode === 'air' ? 'FLY' : 'BOOST';
      $('t-shift').textContent = (mode === 'fly' || mode === 'hover') ? 'DOWN' : 'DRIFT';
      $('t-fly').textContent = (mode === 'fly' || mode === 'hover') ? 'ROLL' : 'FLY';
    }
    if (mode !== 'drive') {
      const a = Math.max(0, Math.round(car.alt));
      if (a !== L.alt) { L.alt = a; $('alt').textContent = `ALT ${a} M`; }
    }
    const b = (mode === 'fly' || mode === 'hover') ? 1 : car.boost;
    if (Math.abs(b - (L.boost ?? -1)) > 0.004) { L.boost = b; $('boost-fill').style.transform = `scaleX(${b.toFixed(3)})`; }
    const pts = save.data.points;
    if (pts !== L.pts) {
      L.pts = pts;
      $('score-val').textContent = fmt(pts);
      const lv = levelOf(pts).lv;
      if (lv !== L.lv) { const e = $('lvl'); e.textContent = `LV ${lv}`; if (L.lv) { e.classList.remove('up'); void e.offsetWidth; e.classList.add('up'); } L.lv = lv; }
      const next = stunts.nextUnlock();
      if (next) {
        const prev = [...PAINTS].reverse().find((p) => p.cost != null && p.cost <= pts);
        const base = prev ? prev.cost : 0;
        $('next-fill').style.width = `${clamp(((pts - base) / (next.cost - base)) * 100, 0, 100)}%`;
        $('next-label').textContent = `${next.name} · ${fmt(next.cost)}`;
      } else {
        $('next-fill').style.width = '100%';
        $('next-label').textContent = 'All paints unlocked';
      }
    }
  }

  combo(st, pop) {
    const c = $('combo');
    if (st.pot <= 0) { c.classList.add('hidden'); return; }
    c.classList.remove('hidden');
    const lines = $('combo-lines');
    lines.innerHTML = '';
    for (const l of st.lines.slice(-3)) lines.appendChild(el('div', '', `${l.name}<span>+${fmt(l.pts)}</span>`));
    $('combo-pts').textContent = fmt(st.pot);
    $('combo-mult').textContent = `×${st.mult}`;
    if (pop) { const p = $('combo-pot'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); }
  }

  comboTimer(k) { $('combo-timer').firstElementChild.style.transform = `scaleX(${clamp(k, 0, 1).toFixed(3)})`; }

  banked(gain, mult) {
    this.toast(`+${fmt(gain)}`, 'good', mult > 1 ? `Combo ×${mult} banked` : 'Banked', 1700);
    const s = $('score');
    s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump');
  }

  toast(text, kind = '', sub = '', ms = 2200) {
    const box = $('toasts');
    while (box.children.length > 2) box.firstElementChild.remove();
    const t = el('div', `toast ${kind}`, sub ? `${text}<small>${sub}</small>` : text);
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, ms);
  }

  hint(html, ms = 7000) {
    const h = $('hint');
    clearTimeout(this.hintTimer);
    if (!html) { h.classList.add('hidden'); return; }
    h.innerHTML = html;
    h.classList.remove('hidden');
    this.hintTimer = setTimeout(() => h.classList.add('hidden'), ms);
  }

  cinematic(on) { document.body.classList.toggle('cine', on); }
  cineTitle() { const t = $('cine-title'); t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); }
  flash() { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
  fade(on) { $('fade').classList.toggle('on', on); }

  // ---------------------------------------------------------------- races
  // generic activity HUD (courier shifts, stunt zones) reusing the race panel
  actHud(on, name) {
    document.body.classList.toggle('racing', on);
    $('race-hud').classList.toggle('hidden', !on);
    this.last.rt = this.last.rcp = this.last.rpos = null;
    if (on) { $('rh-name').textContent = name; $('rh-split').className = 'rh-split'; }
  }

  actTick(time, left, right, cls) {
    const L = this.last;
    if (time !== L.rt) { L.rt = time; $('rh-time').textContent = time; }
    if (left !== L.rcp) { L.rcp = left; $('rh-cp').textContent = left; }
    if (right !== L.rpos) { L.rpos = right; const e = $('rh-pos'); e.textContent = right; e.className = cls || ''; }
  }

  rushTick(text) {
    const o = $('objective');
    o.classList.add('rush');
    o.classList.remove('hidden');
    o.querySelector('b').textContent = 'Sky rush';
    $('objective-text').textContent = text;
  }

  objective(text) {
    const o = $('objective');
    if (o.classList.contains('rush')) { o.classList.remove('rush'); o.querySelector('b').textContent = 'Goal'; $('objective-text').textContent = ''; }
    if (!text) { o.classList.add('hidden'); return; }
    if ($('objective-text').textContent !== text) { $('objective-text').textContent = text; o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); }
    o.classList.remove('hidden');
  }

  raceHud(on, course) {
    document.body.classList.toggle('racing', on);
    $('race-hud').classList.toggle('hidden', !on);
    if (on) { $('rh-name').textContent = course.name; this.last.rt = null; $('rh-split').className = 'rh-split'; }
  }

  raceTick(s) {
    const L = this.last, tt = fmtTime(s.t);
    if (tt !== L.rt) { L.rt = tt; $('rh-time').textContent = tt; }
    const cp = `GATE ${Math.min(s.cp + 1, s.n)}/${s.n}`;
    if (cp !== L.rcp) { L.rcp = cp; $('rh-cp').textContent = cp; }
    const pos = s.count ? '' : s.pos === 1 ? '1ST' : '2ND';
    if (pos !== L.rpos) { L.rpos = pos; const e = $('rh-pos'); e.textContent = pos ? `${pos} vs ACE` : 'READY'; e.className = s.pos === 1 ? 'p1' : 'p2'; }
  }

  raceSplit(delta) {
    const e = $('rh-split');
    e.textContent = `${delta <= 0 ? '−' : '+'}${Math.abs(delta).toFixed(2)}`;
    e.className = `rh-split on ${delta <= 0 ? 'ahead' : 'behind'}`;
    clearTimeout(this.splitT);
    this.splitT = setTimeout(() => e.classList.remove('on'), 1600);
  }

  countdown(text) {
    const e = $('countdown');
    e.textContent = text;
    e.classList.remove('go'); void e.offsetWidth; e.classList.add('go');
  }

  buildRaces() {
    const race = this.game.race, races = save.data.races || {};
    const golds = Object.values(races).filter((r) => r.medal === 'gold').length;
    $('races-sum').textContent = `${golds} / ${race.courses.length} gold`;
    const body = $('races-body');
    body.innerHTML = '';
    const list = el('div', 'race-list');
    const feat = race.featured(), st = save.data.stats;
    const cour = el('button', 'race-card courier', `<b>Courier Shift</b><span class="medal"></span><p>Land on rooftop pads against the clock. Every delivery adds time pressure and a bigger multiplier.</p>
        <div class="times">Record ${st.courierBest || 0} deliveries · ${st.deliveries || 0} total</div>`);
    cour.addEventListener('click', () => { this.game.audio.play('click'); this.game.act('courier'); });
    const ch = el('button', 'race-card chase', `<b>Interceptor Chase</b><span class="medal"></span><p>Police drones lock on if they get within 10 m. Survive 75 s, they get faster and more of them join.</p>
        <div class="times">Record ${(st.chaseBest || 0).toFixed(1)} s · ★ at 25 / 50 / 75 s</div>`);
    ch.addEventListener('click', () => { this.game.audio.play('click'); this.game.act('chase'); });
    const ordered = [feat, ...race.courses.filter((c) => c !== feat)];
    for (const c of ordered) {
      const r = races[c.id] || {};
      const b = el('button', `race-card ${r.medal || ''}${c === feat ? ' featured' : ''}`, `<b>${c.name}${c === feat ? '<span class="feat">Featured · 2×</span>' : ''}</b><span class="medal ${r.medal || ''}"></span><p>${c.desc}</p>
        <div class="times">${r.t != null ? `Best ${fmtTime(r.t)}` : 'Not raced yet'} · Gold ${fmtTime(c.medals[0].t)} · ${c.gates.length} gates</div>`);
      b.addEventListener('click', () => { this.game.audio.play('click'); this.game.race.start(c.id); });
      list.appendChild(b);
      if (c === feat) { list.appendChild(cour); list.appendChild(ch); }
    }
    body.appendChild(list);
  }

  buildResults(r) {
    $('res-title').textContent = r.course.name.toUpperCase();
    const m = r.medal;
    $('res-body').innerHTML = `<div class="res-time">${fmtTime(r.t)}</div>
      <div class="res-medal"><span class="medal ${m || ''}"></span>${m ? `${m} medal` : 'No medal'}</div>
      <div class="res-lines">${r.lines.join('<br>') || '&nbsp;'}</div>
      <div class="res-sub">Best ${fmtTime(r.best)} · +${fmt(r.reward)} stunt points${r.medal !== 'gold' ? ` · gold in ${fmtTime(r.course.medals[0].t)}` : ''}</div>`;
    $('res-next').textContent = `NEXT · ${r.next.name.toUpperCase()}`;
  }

  // ---------------------------------------------------------------- controller / keyboard menu navigation
  padItems(name) {
    const root = $(name);
    if (!root) return [];
    return [...root.querySelectorAll('button, input[type=range]')].filter((e) => e.offsetParent !== null && !e.disabled);
  }

  padFocus(el) {
    document.querySelectorAll('.pad-focus').forEach((e) => e.classList.remove('pad-focus'));
    this.navEl = el;
    if (!el) return;
    el.classList.add('pad-focus');
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  padFocusDefault(name) {
    if (this.current !== name) return;
    const items = this.padItems(name);
    if (!items.length) return;
    if (items.includes(document.activeElement)) return this.padFocus(document.activeElement);
    if (items.includes(this.navEl)) return this.padFocus(this.navEl);
    this.padFocus(items.find((e) => e.classList.contains('primary') || e.classList.contains('on')) || items[0]);
  }

  // nav: { up, down, left, right, ok, back } edges
  navigate(name, nav) {
    if (nav.back) {
      if (name === 'pause') this.game.act('resume');
      else if (name !== 'menu') { this.game.audio.play('click'); this.game.act('back'); }
      return;
    }
    const items = this.padItems(name);
    if (!items.length) return;
    const cur = items.includes(document.activeElement) ? document.activeElement : items.includes(this.navEl) ? this.navEl : null;
    if (!cur) { this.padFocusDefault(name); return; }
    if (nav.ok) { if (cur.tagName === 'BUTTON') cur.click(); return; }
    if ((nav.left || nav.right) && cur.type === 'range') {
      const step = (+cur.max - +cur.min) / 20;
      cur.value = clamp(+cur.value + (nav.right ? step : -step), +cur.min, +cur.max);
      cur.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    const dx = nav.left ? -1 : nav.right ? 1 : 0, dy = nav.up ? -1 : nav.down ? 1 : 0;
    const r0 = cur.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
    let best = null, bestScore = Infinity;
    for (const e of items) {
      if (e === cur) continue;
      const r = e.getBoundingClientRect(), ex = r.left + r.width / 2 - cx, ey = r.top + r.height / 2 - cy;
      const along = ex * dx + ey * dy, across = Math.abs(ex * dy) + Math.abs(ey * dx);
      if (along <= 4) continue;
      const score = along + across * 2.2;
      if (score < bestScore) { bestScore = score; best = e; }
    }
    if (best) { this.padFocus(best); this.game.audio.play('tick', { gain: 0.35, rate: 1.4 }); }
  }

  touchMode(on) {
    document.body.classList.toggle('touch', on);
    $('touch').classList.toggle('hidden', !on);
  }

  joy(origin, dx, dy, active) {
    const j = $('joy');
    j.classList.toggle('hidden', !active);
    $('joy-ghost').classList.toggle('hidden', active);
    if (active && origin) {
      j.style.left = `${origin.x}px`; j.style.top = `${origin.y}px`;
      j.firstElementChild.style.transform = `translate(${dx * 40}px, ${dy * 40}px)`;
    }
  }

  // ---------------------------------------------------------------- menus
  menuFoot() {
    const d = save.data;
    const st = d.daily || {};
    const fr = this.game.race ? this.game.race.featured() : null;
    $('menu-foot').innerHTML = `${fr ? `<div class="daily-line"><i>This week</i> ${fr.name} · 2× race rewards</div>` : ''}<div class="daily-line">${st.streak > 1 ? `<i>Day ${st.streak} streak</i> ` : ''}${daily.label()}</div>Stunt points <b>${fmt(d.points)}</b> &nbsp;·&nbsp; Paints <b>${d.unlocked.length}/${PAINTS.length}</b>`;
  }

  pauseStats() {
    const d = save.data, st = d.stats, mph = d.settings.units === 'mph';
    $('pause-stats').innerHTML = `
      <div>Stunt points<b>${fmt(d.points)}</b></div>
      <div>Best combo<b>${fmt(st.bestCombo)}</b></div>
      <div>Top speed<b>${Math.round(st.topSpeed * (mph ? 2.23694 : 3.6))} ${mph ? 'mph' : 'km/h'}</b></div>
      <div>Longest air<b>${st.longestAir.toFixed(1)} s</b></div>
      <div>Rings<b>${fmt(st.rings)}</b></div>
      <div>Landing pads<b>${st.pads.length}/${this.game.world.pads.length}</b></div>
      <div>Pilot level<b>${levelOf(d.points).lv} · ${levelOf(d.points).title}</b></div>
      <div>Power cores<b>${(d.cores || []).length}/${this.game.cores.total}</b></div>
      <div>Race golds<b>${Object.values(d.races || {}).filter((r) => r.medal === 'gold').length}/${this.game.race.courses.length}</b></div>`;
  }

  buildGarage() {
    const strip = $('g-strip'), d = save.data;
    strip.innerHTML = '';
    this.gSel = this.gSel && PAINTS.some((p) => p.id === this.gSel) ? this.gSel : d.paint;
    for (const p of PAINTS) {
      const locked = !d.unlocked.includes(p.id);
      const b = el('button', `swatch${locked ? ' locked' : ''}${p.id === this.gSel ? ' on' : ''}`, '<i></i>');
      b.style.setProperty('--c', p.color);
      b.setAttribute('aria-label', p.name);
      b.addEventListener('click', () => { this.game.audio.play('click'); this.gSel = p.id; this.game.previewPaint(p.id); this.buildGarage(); });
      strip.appendChild(b);
      if (p.id === this.gSel) setTimeout(() => b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }), 0);
    }
    const p = PAINTS.find((x) => x.id === this.gSel), locked = !d.unlocked.includes(p.id);
    $('g-name').textContent = p.name;
    const st = $('g-state');
    st.classList.toggle('locked', locked);
    st.textContent = locked && p.cores ? `Locked · collect all ${this.game.cores ? this.game.cores.total : 24} power cores (${this.game.cores ? this.game.cores.got : 0} so far)` : locked ? `Locked · ${fmt(p.cost)} stunt points (${fmt(Math.max(0, p.cost - d.points))} to go)` : p.id === d.paint ? 'Equipped' : 'Unlocked · tap done to equip';
    const L = levelOf(d.points);
    $('g-points').innerHTML = `★ ${fmt(d.points)} stunt points · LV ${L.lv} ${L.title}`;
    const thr = $('g-thr');
    thr.innerHTML = '<span class="lab">Thrusters</span>';
    for (const t of THRUSTERS) {
      const locked = L.lv < t.lv, on = (d.thruster || 'ion') === t.id;
      const b = el('button', `${on ? 'on' : ''}${locked ? ' locked' : ''}`, `<i></i>${locked ? `LV ${t.lv}` : t.name}`);
      b.style.setProperty('--c', `rgb(${t.edge.map((v) => Math.round(v * 255)).join(',')})`);
      b.addEventListener('click', () => {
        if (locked) { this.toast(`Reach pilot level ${t.lv}`, 'bad', `${t.name} thrusters`, 1600); return; }
        this.game.audio.play('click');
        d.thruster = t.id;
        save.touch();
        this.game.applyThruster(t.id);
        this.game.show.preview = 1.6;
        this.buildGarage();
      });
      thr.appendChild(b);
    }
  }

  buildSettings() {
    const body = $('settings-body'), s = save.data.settings, game = this.game;
    body.innerHTML = '';
    const group = (title) => { const g = el('div', 'set-group', `<h3>${title}</h3>`); body.appendChild(g); return g; };
    const slider = (g, label, key, min = 0, max = 1) => {
      const row = el('div', 'set-row', `<span>${label}</span>`), i = el('input');
      i.type = 'range'; i.min = min; i.max = max; i.step = 0.01; i.value = s[key];
      i.addEventListener('input', () => { s[key] = +i.value; game.applySettings(); save.touch(); });
      row.appendChild(i); g.appendChild(row);
    };
    const seg = (g, label, key, opts) => {
      const row = el('div', 'set-row', `<span>${label}</span>`), box = el('div', 'seg');
      for (const [val, text] of opts) {
        const b = el('button', s[key] === val ? 'on' : '', text);
        b.addEventListener('click', () => { s[key] = val; game.audio.play('click'); game.applySettings(); save.touch(); this.buildSettings(); });
        box.appendChild(b);
      }
      row.appendChild(box); g.appendChild(row);
    };
    const a = group('Audio');
    const platformMute = game.audio.muted;
    if (platformMute) a.appendChild(el('p', 'set-note', 'Sound is muted by the site settings.'));
    {
      const row = el('div', 'set-row' + (platformMute ? ' locked' : ''), '<span>Sound</span>'), box = el('div', 'seg');
      for (const [val, text] of [[false, 'On'], [true, 'Muted']]) {
        const b = el('button', (platformMute ? val : !!s.mute === val) ? 'on' : '', text);
        b.addEventListener('click', () => { if (platformMute || !!s.mute === val) return; game.toggleMute(); });
        box.appendChild(b);
      }
      row.appendChild(box); a.appendChild(row);
    }
    const sliders = el('div', platformMute || s.mute ? 'locked-group' : '');
    a.appendChild(sliders);
    slider(sliders, 'Master volume', 'master'); slider(sliders, 'Music', 'music'); slider(sliders, 'Sound effects', 'sfx');
    if (platformMute) sliders.querySelectorAll('.set-row').forEach((r) => r.classList.add('locked'));
    const v = group('Graphics');
    seg(v, 'Quality', 'quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]);
    seg(v, 'Time of day', 'time', TIME_ORDER.map((k) => [k, TIMES[k].label]));
    seg(v, 'Weather', 'weather', [['auto', 'Auto'], ['clear', 'Clear'], ['rain', 'Rain'], ['fog', 'Fog']]);
    const g = group('Gameplay');
    seg(g, 'Cinematic take-off', 'cinematic', [[true, 'On'], [false, 'Off']]);
    seg(g, 'Camera shake', 'shake', [[true, 'On'], [false, 'Off']]);
    seg(g, 'Speed units', 'units', [['kmh', 'km/h'], ['mph', 'mph']]);
    slider(g, 'Look sensitivity', 'sens', 0.4, 2);

    const k = group('Keyboard controls');
    const grid = el('div', 'keys');
    for (const [id, label] of ACTIONS) {
      const row = el('div', 'key-row', `<span>${label}</span>`), slots = el('div', 'slots');
      for (let slot = 0; slot < 2; slot++) {
        const b = el('button', '', keyLabel(save.data.keys[id][slot]));
        b.addEventListener('click', () => {
          b.textContent = 'Press…'; b.classList.add('listen');
          game.input.capture = (code) => {
            if (code !== 'Escape' || id === 'pause') {
              for (const other in save.data.keys) save.data.keys[other] = save.data.keys[other].map((c) => (c === code ? null : c));
              save.data.keys[id][slot] = code;
            }
            save.touch();
            this.buildSettings();
          };
        });
        slots.appendChild(b);
      }
      row.appendChild(slots); grid.appendChild(row);
    }
    k.appendChild(grid);
    const reset = el('button', 'link-btn', 'Restore default keys');
    reset.style.marginTop = '10px';
    reset.addEventListener('click', () => { for (const id in DEFAULT_KEYS) save.data.keys[id] = DEFAULT_KEYS[id].slice(); save.touch(); this.buildSettings(); });
    k.appendChild(reset);

    const dgroup = group('Progress');
    const row = el('div', 'set-row', '<span>Stunt points and unlocked paints</span>');
    const wipe = el('button', 'link-btn', 'Reset progress');
    wipe.addEventListener('click', () => {
      if (wipe.dataset.sure) { game.resetProgress(); this.buildSettings(); } else { wipe.dataset.sure = '1'; wipe.textContent = 'Tap again to confirm'; }
    });
    row.appendChild(wipe); dgroup.appendChild(row);
  }

  buildHelp() {
    const K = (a) => keyLabel(save.data.keys[a][0]);
    $('help-body').innerHTML = `<div class="help-grid">
      <div><h3>The idea</h3>
        <p><b>Free play.</b> Floor it down the runway, hit the launch ramp, and the roadster folds its wheels, lights its thrusters and takes off. Fly anywhere, land anywhere, drive again.</p>
        <p>Stunts fill a combo pot. Stay in control for a moment to <b>bank</b> it — crash and it is gone. Stunt points unlock new paint, and <b>Challenges</b> pay big bonuses for milestones.</p></div>
      <div><h3>Driving</h3><ul>
        <li><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> or arrows — drive</li>
        <li><kbd>Space</kbd> — boost</li>
        <li><kbd>Shift</kbd> — handbrake drift</li>
        <li><kbd>F</kbd> — take off anywhere</li>
        <li><kbd>R</kbd> reset · <kbd>C</kbd> look back · drag mouse to look around</li></ul></div>
      <div><h3>In the air</h3><ul>
        <li>Off a ramp: <kbd>W</kbd>/<kbd>S</kbd> flip, <kbd>A</kbd>/<kbd>D</kbd> spin, <kbd>Q</kbd>/<kbd>E</kbd> roll</li>
        <li><kbd>Space</kbd> mid-air — thrusters on, start flying</li>
        <li>Flying: <kbd>Space</kbd> climb, <kbd>Shift</kbd> descend, <kbd>W</kbd>/<kbd>S</kbd> speed, <kbd>A</kbd>/<kbd>D</kbd> turn</li>
        <li>Hold <kbd>Shift</kbd> near the ground to drop the wheels and land</li>
        <li>No landing on water: the car hovers — <kbd>W</kbd> to drive it to the shore, where it touches down by itself</li>
        <li><kbd>Q</kbd>/<kbd>E</kbd> barrel roll · <kbd>F</kbd> cut thrusters</li></ul></div>
      <div><h3>Controller</h3><ul>
        <li><kbd class="pad t">RT</kbd> gas · <kbd class="pad t">LT</kbd> brake · left stick steers</li>
        <li><kbd class="pad a">A</kbd> boost / climb · <kbd class="pad b">B</kbd> drift / descend</li>
        <li><kbd class="pad x">X</kbd> flight on/off · <kbd class="pad t">LB</kbd><kbd class="pad t">RB</kbd> barrel roll · <kbd class="pad y">Y</kbd> look back</li>
        <li>Right stick camera · <kbd class="pad t">☰</kbd> pause · <kbd class="pad t">⧉</kbd> photo · menus: D-pad + <kbd class="pad a">A</kbd> / <kbd class="pad b">B</kbd></li></ul></div>
      <div><h3>Touch</h3><ul>
        <li>Left thumb: stick steers, push up for gas, pull down to brake</li>
        <li><b>BOOST / UP</b>, <b>DRIFT / DOWN</b> and <b>FLY</b> buttons on the right</li>
        <li>Drag anywhere else to look around</li></ul></div>
      <div><h3>Races &amp; cores</h3><ul>
        <li><b>RACES</b> in the menu, or drive into a <b>gold beacon</b>: fly the gates, beat ACE, win gold</li>
        <li>Your best run comes back as a <b>ghost</b> · <kbd>R</kbd> / reset puts you back at the last gate</li>
        <li>24 <b>power cores</b> hide on rooftops, past ramps, under the bridge and in the clouds; every 6 unlock an upgrade</li>
        <li><b>Courier shift</b>: drive into the blue beam at the airfield, then land on each glowing rooftop pad before time runs out</li>
        <li><b>Interceptor chase</b>: drive into the flashing red/blue beam in the east plaza and shake off the drones</li>
        <li><b>Sky rush</b>: golden rings pop up in free roam, reach them before the timer ends · stunt points raise your <b>pilot level</b> and unlock thruster colours</li>
        <li><b>Stunt zones</b> (orange circles): 40 s of double points, earn up to three stars · one <b>featured race</b> a week pays 2×</li></ul></div>
      <div><h3>Stunt points</h3><ul>
        <li><b>Rings</b> — fly a whole chain for a bonus</li>
        <li><b>Near misses</b> — thread towers, bridge cables and hangars</li>
        <li><b>Flips, spins, rolls</b> — land them on your wheels</li>
        <li><b>Landing pads</b> — touch down on the bullseye</li>
        <li><b>Drifts and skimming</b> low over the water</li></ul></div>
      <div><h3>Extras</h3><ul>
        <li><kbd>P</kbd> — photo mode: orbit, zoom, tilt, change the time of day and save the shot</li>
        <li><kbd>Esc</kbd> — pause, garage and settings</li>
        <li>Keys can be remapped in Settings; gamepads work too</li></ul></div>
    </div>`;
    void K;
  }

  slide(i, n, s) {
    const box = $('showcase');
    $('sc-num').textContent = `0${i + 1} / 0${n}`;
    $('sc-title').textContent = s.title;
    $('sc-text').textContent = s.text;
    $('sc-dots').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
    box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
  }

  photoTime() { $('p-time').textContent = TIMES[this.game.world.sky.name].label.toUpperCase(); $('p-weather').textContent = WEATHERS[this.game.world.sky.wname].label.toUpperCase(); }
}
