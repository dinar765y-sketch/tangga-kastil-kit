// Tangga Kastil staging: who / what is where per frame. Yard shots at the keep;
// stair shots at the spiral mini-set (x=40). Fact-corrected script: the sword-defence
// story is a 1902 myth (Theodore Cook); ~70% of medieval newel stairs turn clockwise,
// ~30% anticlockwise (Castle Studies Group survey 2011-12); the likely reason is
// right-handed stonemasons' habit. Every shot's action = the verb in its narration,
// body + prop, readable without caption. T1: stair winds clockwise seen from above.
import {shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {PropP} from '../../engine/kits/castle/castle';
export const SHOTS = ['hook', 'tangga', 'serbuan', 'selamat', 'nah', 'diagram', 'tangan', 'ayunan', 'pembela', 'tusuk', 'papan', 'buku', 'survei', 'kidal', 'tanya', 'akhir'];
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number;
  season: number; rain: number; well: 0 | 1; papan: boolean; props: PropP[]; section: null; card: null};
const cl = (u: number) => Math.max(0, Math.min(1, u)), TAU = Math.PI * 2;

export function stage(f: number): Stage {
  const s = shotAt(f), n = s.name, lf = s.lf, u = lf / s.len, t = f / 30;
  const P: PersonP[] = [], props: PropP[] = [];
  const add = (who: string, p: V3, act: string, expr: string, o: any = {}) => P.push({who, p, act, expr, ...o} as unknown as PersonP);
  const sword = (x: number, z: number, r: number, sc = 1.2) => props.push({kind: 'sword', p: [x, 0.9, z], r, s: sc} as PropP);
  const swing = (amp: number, rate: number, ph = 0) => amp * Math.sin(lf * rate + ph);
  if (n === 'hook') {
    add('penyerang', [0.5, 0, 0.5], 'idle', 'worried', {gaze: [0, 2, -6]});
    add('kapten', [-1.8, 0, -0.5], 'point', 'smug', {gaze: [0, 4, -6], seed: 0.5});
    sword(0.85, 0.7, 0.25);
  } else if (n === 'tangga') {
    const z = 1.2 - 0.7 * u;
    add('penyerang', [40, 0, z], 'walk', 'worried', {pace: 1.1, seed: 0.2});
    sword(40.3, z + 0.3, 0.2);
  } else if (n === 'serbuan') {
    add('kapten', [5.2, 0, 1.5], 'point', 'smug', {gaze: [0, 1, -6], seed: 0.5});
    add('pemanah', [-2.6, 0, -4.2], 'point', 'neutral', {gaze: [0, 1, 6], seed: 0.3});
    add('pemanah', [2.6, 0, -4.2], 'point', 'neutral', {gaze: [0, 1, 6], seed: 0.6});
    for (let j = 0; j < 10; j++) add('penyerang', [-4 + j * 0.9, 0, 7.5 - 8.5 * u - (j % 3) * 0.4], 'walk', 'angry', {pace: 1.7, bg: true, seed: 0.1 + j * 0.08});
  } else if (n === 'selamat') {
    add('selamat', [0.8, 0, 1.0], 'point', 'worried', {pointUp: true, sweat: true, gaze: [0, 2, -6]});
    add('penyerang', [3.0, 0, -0.5], 'idle', 'neutral', {seed: 0.4});
    props.push({kind: 'shield', p: [0.3, 0.6, 1.2], s: 0.7} as PropP);
  } else if (n === 'nah') {
    add('pembela', [40, 0, 1.0], 'idle', 'smug', {seed: 0.3});
    sword(40.55, 1.15, 0.15);
    props.push({kind: 'torch', p: [39.3, 0, 0.8]} as PropP);
  } else if (n === 'diagram') {
    // top-down evidence insert: no people, the spiral disc speaks
  } else if (n === 'tangan') {
    add('penyerang', [40, 0, 0.9], 'push', 'worried', {sweat: true, gaze: [40, 1.5, -1], seed: 0.2});
    sword(40.35, 1.15, swing(0.8, 0.35));
  } else if (n === 'ayunan') {
    add('penyerang', [40, 0, 0.9], 'push', 'worried', {sweat: true, gaze: [40, 1.5, -1], seed: 0.2});
    sword(40.35, 1.15, swing(1.1, 0.4));
  } else if (n === 'pembela') {
    const z = 0.2 + 1.5 * u;
    add('pembela', [40, 0, z], 'walk', 'smug', {pace: 1.3, seed: 0.3});
    add('penyerang', [39.0, 0, 2.4], 'slump', 'worried', {seed: 0.4});
    sword(40.3, z + 0.3, 0.5 * Math.sin(lf * 0.3));
  } else if (n === 'tusuk') {
    add('penyerang', [39.4, 0, 1.2], 'push', 'worried', {sweat: true, seed: 0.2});
    add('pembela', [40.6, 0, 1.2], 'flex', 'smug', {seed: 0.3});
    sword(39.7, 1.45, 0.6); sword(40.3, 1.45, -0.6);
  } else if (n === 'papan') {
    add('selamat', [39.2, 0, 0.2], 'point', 'neutral', {pointUp: true, gaze: [37.0, 1.6, -1.0]});
    add('penyerang', [41, 0, 1.6], 'idle', 'neutral', {seed: 0.4});
  } else if (n === 'buku') {
    // pure evidence insert: the 1902 book alone (people would stand between camera and book)
  } else if (n === 'survei') {
    if (f < 52.36 * 30) {
      add('pemanah', [-20, 0, -15.5], 'idle', 'neutral', {seed: 0.3});
    } else {
      add('tukang', [43, 0, 4.1], 'push', 'neutral', {seed: 0.3});
      props.push({kind: 'hammer', p: [43.45, 0.95, 4.4], r: swing(0.7, 0.35)} as PropP);
    }
  } else if (n === 'kidal') {
    add('kidal', [44, 0, -2.0], 'present', 'smirk', {seed: 0.3});
    sword(43.65, -1.75, -0.4);
    props.push({kind: 'torch', p: [42.8, 0, -1.6]} as PropP);
  } else if (n === 'tanya') {
    add('selamat', [0.5, 0, 0.8], 'think', 'worried', {sweat: true});
    add('kapten', [2.6, 0, -0.6], 'idle', 'smug', {seed: 0.5});
  } else if (n === 'akhir') {
    // ECU step -> tower wide: the stone speaks, no people
  }
  void cl; void TAU; void t;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, season: 0, rain: 0, well: 0, papan: false, props, section: null, card: null};
}
