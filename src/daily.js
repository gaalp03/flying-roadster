import { save } from './save.js';
import { fmt } from './util.js';

// Daily return hook: a login streak bonus and one rotating daily goal. Days are local calendar days.
const GOALS = [
  { id: 'rings', text: 'Fly through 12 rings', n: 12 },
  { id: 'tricks', text: 'Land 4 flips, spins or rolls', n: 4 },
  { id: 'combo', text: 'Bank a 2,500 point combo', n: 2500, best: true },
  { id: 'near', text: 'Pull off 6 near misses', n: 6 },
  { id: 'pads', text: 'Touch down on 2 landing pads', n: 2 },
  { id: 'flight', text: 'Stay in the air for 90 seconds', n: 90 },
  { id: 'launch', text: 'Take 3 big ramp launches', n: 3 },
  { id: 'drift', text: 'Drift for 10 seconds in total', n: 10 },
  { id: 'deliver', text: 'Make 3 courier deliveries', n: 3 },
  { id: 'rush', text: 'Complete 2 sky rushes', n: 2 },
  { id: 'chase', text: 'Survive 45 s in an interceptor chase', n: 45, best: true },
];
export const DAILY_REWARD = 1500;

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNum = (key) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 86400000); };

export const daily = {
  // call after save.load(); returns the streak bonus to pay out (0 if already paid today)
  start() {
    const d = save.data;
    const st = (d.daily = Object.assign({ last: '', streak: 0, goal: '', prog: 0, done: false, paid: '' }, d.daily || {}));
    const today = dayKey();
    if (st.last !== today) {
      st.streak = st.last && dayNum(today) - dayNum(st.last) === 1 ? st.streak + 1 : 1;
      st.last = today;
      st.goal = GOALS[(dayNum(today) * 7 + 3) % GOALS.length].id;
      st.prog = 0;
      st.done = false;
      save.touch();
    }
    return st.paid === today ? 0 : this.streakBonus();
  },
  get state() { return save.data.daily; },
  get goal() { return GOALS.find((g) => g.id === (save.data.daily || {}).goal) || GOALS[0]; },
  streakBonus() { const s = (save.data.daily || {}).streak || 1; return 200 + 150 * Math.min(s, 7); },
  markPaid() { save.data.daily.paid = save.data.daily.last; save.touch(); },
  // add progress for a goal id; returns true the moment the goal completes
  track(id, amount) {
    const st = save.data.daily;
    if (!st || st.done || st.goal !== id) return false;
    const g = this.goal;
    st.prog = g.best ? Math.max(st.prog, amount) : st.prog + amount;
    if (st.prog >= g.n) { st.prog = g.n; st.done = true; save.touch(); return true; }
    return false;
  },
  label() {
    const st = save.data.daily, g = this.goal;
    if (!st) return '';
    const p = g.id === 'flight' || g.id === 'drift' || g.id === 'chase' ? Math.floor(st.prog) : fmt(Math.floor(st.prog));
    return st.done ? `Daily goal done · back tomorrow for day ${st.streak + 1}` : `Daily: ${g.text} · ${p}/${fmt(g.n)} · +${fmt(DAILY_REWARD)}`;
  },
};
