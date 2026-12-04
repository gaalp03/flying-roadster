// Pilot level from lifetime stunt points, with titles and unlockable thruster colours.
export const TITLES = ['Rookie', 'Cadet', 'Pilot', 'Wingman', 'Flight Lead', 'Captain', 'Ace', 'Sky Marshal', 'Legend'];
export const THRUSTERS = [
  { id: 'ion', name: 'Ion Blue', lv: 1, core: [1, 1, 1], edge: [0.25, 0.6, 1] },
  { id: 'plasma', name: 'Plasma Pink', lv: 3, core: [1, 0.92, 1], edge: [1, 0.25, 0.72] },
  { id: 'solar', name: 'Solar Flare', lv: 6, core: [1, 0.96, 0.82], edge: [1, 0.45, 0.08] },
  { id: 'toxic', name: 'Toxic Green', lv: 10, core: [0.92, 1, 0.86], edge: [0.3, 1, 0.22] },
  { id: 'void', name: 'Void Violet', lv: 15, core: [0.96, 0.88, 1], edge: [0.55, 0.2, 1] },
  { id: 'royal', name: 'Royal Gold', lv: 20, core: [1, 1, 0.86], edge: [1, 0.76, 0.2] },
];
const need = (n) => (n <= 1 ? 0 : Math.round(500 * Math.pow(n - 1, 1.7) / 10) * 10);

export function levelOf(points) {
  let lv = 1;
  while (need(lv + 1) <= points && lv < 99) lv++;
  const a = need(lv), b = need(lv + 1);
  return { lv, title: TITLES[Math.min(TITLES.length - 1, Math.floor((lv - 1) / 3))], frac: (points - a) / (b - a), next: b };
}
