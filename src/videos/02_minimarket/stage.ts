// Minimart story staging: who / what is where per frame. Principals are always on stage (continuity); the queue appears at 'queue',
// the manager walks in at 'manager', Bu Rina leaves at 'pulang'. pos/poster drive the register display and the wall poster.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import {SPOT} from '../../engine/kits/minimart/minimartData';
export {TOTAL, shotAt};
export const SHOTS = ['label', 'pos', 'rina', 'queue', 'bapak', 'anak', 'kasir', 'retype', 'point', 'finger', 'sigh', 'manager', 'pusat', 'bukan', 'aturan', 'tiga', 'pulang', 'diam', 'struk'];
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number; pos: 0 | 1; poster: boolean};
const cl = (u: number) => Math.max(0, Math.min(1, u)), sm = (u: number) => { u = cl(u); return u * u * (3 - 2 * u); };
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, 0, a[2] + (b[2] - a[2]) * u];
const path = (pts: V3[], u: number): V3 => { const n = pts.length - 1, x = cl(u) * n, k = Math.min(n - 1, Math.floor(x)); return mix(pts[k], pts[k + 1], x - k); };
const Q = {bapak: [1.15, 0, 4.7] as V3, anak: [1.25, 0, 5.65] as V3, oldman: [1.1, 0, 6.55] as V3, grandma: [1.3, 0, 7.4] as V3};
const STAND: V3 = SPOT.shelfStand, C: V3 = SPOT.customer, MGR: V3 = [2.5, 0, 1.6];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, i = SHOTS.indexOf(n), P: PersonP[] = [], after = (k: string) => i >= SHOTS.indexOf(k);
  // ---------- Bu Rina (woman): the customer ----------
  if (n !== 'diam' && n !== 'struk') {
    let p: V3 = C, pp: Partial<PersonP> = {act: 'idle', expr: 'smug'};
    switch (n) {
      case 'rina': pp = {...seq(lf, [[0, 'idle', 'smug'], [40, 'proud', 'smirk']]), gaze: 'cam'}; break;
      case 'bapak': case 'anak': pp = {act: 'idle', expr: 'smug'}; break;
      case 'kasir': case 'retype': pp = {act: 'idle', expr: 'smirk'}; break;
      case 'point': { const w = Math.round(s.len * 0.3); p = mix(C, STAND, sm(lf / w)); pp = {...seq(lf, [[0, 'walk', 'smug'], [w, 'point', 'proud']]), gaze: SPOT.label}; break; }
      case 'finger': { const w = Math.round(s.len * 0.38), fw = W('finger', 'satu'); p = mix(STAND, C, sm(lf / w)); pp = {...seq(lf, [[0, 'walk', 'smug'], [w, 'idle', 'smirk'], [fw, 'point', 'proud']]), pointUp: lf >= fw}; break; }
      case 'sigh': case 'manager': case 'pusat': case 'bukan': pp = {act: 'idle', expr: 'smug'}; break;
      case 'aturan': pp = {act: 'proud', expr: 'proud', lf}; break;
      case 'tiga': pp = {...seq(lf, [[0, 'idle', 'smug'], [12, 'cheer', 'grin']])}; break;
      case 'pulang': p = path([C, [2.6, 0, 3.9], [3.9, 0, 5.4], [4.25, 0, 6.5]], sm(0.16 + 0.84 * lf / s.len)); pp = {act: 'walk', expr: 'proud'}; break;
    }
    P.push({who: 'woman', p, ...pp} as PersonP);
  }
  // ---------- cashier ----------
  { const sw = n === 'kasir' || n === 'retype', pp: Partial<PersonP> =
      n === 'kasir' ? {act: 'talk', expr: 'worried'} : n === 'retype' ? {act: 'talk', expr: 'worried'} : n === 'bukan' ? {act: 'shrug', expr: 'sad'} :
      n === 'tiga' ? {act: 'talk', expr: 'surprised'} : after('manager') ? {act: 'idle', expr: 'worried'} : {act: 'idle', expr: 'neutral'};
    P.push({who: 'kasir', p: SPOT.cashier, sweat: sw, ...pp} as PersonP); }
  // ---------- queue ----------
  if (after('queue')) {
    P.push({who: 'bapakhijau', p: Q.bapak, sweat: n === 'struk', ...(n === 'bapak' ? seq(lf, [[0, 'cross', 'angry'], [W('bapak', 'cepetan') - 2, 'talk', 'angry']]) : n === 'sigh' ? {act: 'tired', expr: 'tired'} : n === 'struk' ? {act: 'think', expr: 'worried'} : n === 'diam' ? {act: 'idle', expr: 'shock'} : {act: 'cross', expr: 'angry'})} as PersonP);
    P.push({who: 'anakmuda', p: Q.anak, ...(n === 'anak' ? seq(lf, [[0, 'idle', 'smirk'], [W('anak', 'cuma') - 2, 'talk', 'smirk'], [W('anak', 'udah'), 'shrug', 'smirk']]) : n === 'sigh' ? {act: 'lookSide', expr: 'tired'} : n === 'diam' ? {act: 'idle', expr: 'worried'} : {act: 'idle', expr: 'neutral'})} as PersonP);
    P.push({who: 'oldman', p: Q.oldman, bg: true, act: n === 'sigh' ? 'tired' : 'idle', expr: n === 'diam' ? 'worried' : 'tired'} as PersonP);
    P.push({who: 'grandma', p: Q.grandma, bg: true, act: 'idle', expr: n === 'sigh' ? 'sad' : 'neutral'} as PersonP);
  }
  // ---------- manager ----------
  if (after('manager')) {
    let p: V3 = MGR, pp: Partial<PersonP> = {act: 'idle', expr: 'neutral'};
    if (n === 'manager') { const w = Math.round(s.len * 0.5); p = mix(SPOT.manager0, MGR, sm(lf / w)); pp = {...seq(lf, [[0, 'walk', 'neutral'], [w, 'think', 'shock']]), gaze: SPOT.label}; }
    else if (n === 'pusat') pp = {act: 'talk', expr: 'worried'};
    else if (n === 'bukan') pp = {act: 'talk', expr: 'fake'};
    else if (n === 'aturan') pp = {act: 'present', expr: 'proud', lf};
    P.push({who: 'manajer', p, sweat: n === 'pusat', ...pp} as PersonP);
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, pos: after('aturan') ? 1 : 0, poster: after('aturan')};
}
