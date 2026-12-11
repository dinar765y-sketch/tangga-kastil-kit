// Sumur di Musim Hujan staging: who / what is where per frame. Village shots at the well yard; shots meter/dalam/basah/penuh use the cross-section slab.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import {SPOT, SECTION} from '../../engine/kits/village/villageData';
import type {PropP} from '../../engine/kits/village/village';
import {seasonAt, rainAt, isSection} from './season';
export {TOTAL, shotAt};
export const SHOTS = ['hook_a', 'hook_b', 'sungai', 'lurah', 'warung', 'anak', 'gali', 'meter', 'hari', 'tangan', 'koin', 'dalam', 'basah', 'berhenti', 'retak', 'kering', 'antre', 'penuh', 'lurah2', 'isi', 'papan', 'akhir'];
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number;
  season: number; rain: number; well: 0 | 1; papan: boolean; props: PropP[]; section: {depth: number; water: number} | null; card: {text: string; p: V3; w?: number} | null};
const cl = (u: number) => Math.max(0, Math.min(1, u)), sm = (u: number) => { u = cl(u); return u * u * (3 - 2 * u); }, TAU = Math.PI * 2;
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const path = (pts: V3[], u: number): V3 => { const n = pts.length - 1, x = cl(u) * n, k = Math.min(n - 1, Math.floor(x)); return mix(pts[k], pts[k + 1], x - k); };
const SX = SECTION[0];
const arc: V3[] = [[-3.6, 0, 0.9], [-3.0, 0, 2.6], [-1.4, 0, 3.7], [1.2, 0, 3.7], [3.1, 0, 2.8], [3.8, 0, 0.6], [3.4, 0, -1.4]];   // villagers' half circle around the pit

export function stage(f: number): Stage {
  const s = shotAt(f), n = s.name, lf = s.lf, u = lf / s.len, t = f / 30, i = SHOTS.indexOf(n), after = (k: string) => i >= SHOTS.indexOf(k);
  const P: PersonP[] = [], props: PropP[] = []; let section: Stage['section'] = null, card: Stage['card'] = null;
  const add = (who: string, p: V3, act: string, expr: string, o: any = {}) => P.push({who, p, act, expr, ...o} as unknown as PersonP);
  const well: 0 | 1 = after('berhenti') ? 1 : 0, wet = i < SHOTS.indexOf('berhenti');
  const KP: V3 = [-1.0, 0, 0.35], swing = 0.55 * Math.sin(TAU * t * 1.05);
  const dig = () => props.push({kind: 'cangkul', p: [-0.55, 0.3, 0.3], r: swing - 0.25});
  const crowd = (act: string, expr: string, k = 0) => { // laughing semicircle (hook, lurah, warung, anak)
    const who = ['lurah', 'buwarung', 'pemuda', 'anaksd', 'warga1', 'warga2', 'warga3'];
    who.forEach((w, j) => add(w, w === 'lurah' ? SPOT.lurah : w === 'pemuda' ? SPOT.pemuda : w === 'anaksd' ? SPOT.anak : w === 'buwarung' ? [-3.4, 0, 1.0] as V3 : arc[1 + (j % 5)] , j % 2 ? 'bounce' : act, expr, w === 'anaksd' ? {scale: 1} : {}));
  };
  if (isSection(n)) {
    const depth = n === 'meter' ? 1 + 2 * u : n === 'penuh' ? 11.5 : 10, water = n === 'basah' ? 0.04 : n === 'penuh' ? 1 : 0;
    section = {depth, water};
    if (n !== 'penuh') { add('pakkarto', [SX, 0, 1.0], n === 'meter' ? 'push' : 'tired', n === 'basah' ? 'smirk' : 'closed', {sweat: n === 'dalam'}); if (n === 'meter') props.push({kind: 'cangkul', p: [SX - 0.62, 0.35, 0.6], r: swing - 0.2, s: 0.9}); }
    else props.push({kind: 'timba', p: [SX, 1.4, 1.0], s: 1.1});
  } else if (n === 'sungai') {
    add('pakkarto', KP, 'push', 'neutral'); dig();
  } else if (wet) {
    // wet village beats: Karto digs in the pit; the rest laugh around him
    if (n === 'hari' || n === 'tangan') {
      add('pakkarto', [-1.0, 0, 0.35], 'tired', 'worried', {sweat: true});
      if (n === 'tangan') { const fall = cl((u - 0.45) / 0.4); props.push({kind: 'timba', p: [0.5, 1.15 - 3.2 * fall * fall, 0.05]}); }
      card = n === 'hari' ? {text: u < 0.5 ? 'HARI 7' : 'HARI 10', p: [-0.1, 1.9, 1.3], w: 1.7} : null;
    } else if (n === 'koin') {
      add('pakkarto', KP, 'idle', 'neutral'); const cu = cl((u - 0.2) / 0.5);
      add('pemuda', SPOT.pemuda, cu < 1 ? 'point' : 'bounce', 'smirk'); props.push({kind: 'coin', p: [3.1 - 3.1 * cu, 1.25 + 1.4 * Math.sin(Math.PI * cu) - 1.9 * cu * cu, 1.3 - 1.3 * cu], s: 2.2});
      add('lurah', SPOT.lurah, 'bounce', 'grin'); add('anaksd', SPOT.anak, 'bounce', 'happy'); add('buwarung', [-3.4, 0, 1.0], 'bounce', 'grin');
    } else {
      add('pakkarto', KP, n === 'lurah' ? 'push' : 'push', n === 'gali' ? 'closed' : 'neutral'); dig();
      if (n === 'lurah') { add('lurah', SPOT.lurah, 'talk', 'smug', {gaze: KP}); add('buwarung', [-3.4, 0, 1.0], 'bounce', 'grin'); add('pemuda', SPOT.pemuda, 'bounce', 'grin'); add('anaksd', SPOT.anak, 'bounce', 'happy'); }
      else if (n === 'warung') { add('buwarung', SPOT.warung, 'bounce', 'grin'); add('warga1', [-4.2, 0, -0.6], 'talk', 'happy'); add('lurah', SPOT.lurah, 'talk', 'smug'); }
      else if (n === 'anak') { add('anaksd', SPOT.anak, 'point', 'happy', {gaze: KP}); add('warga2', [3.9, 0, 2.9], 'bounce', 'happy'); add('pemuda', SPOT.pemuda, 'bounce', 'grin'); }
      else if (n === 'gali') { add('lurah', SPOT.lurah, 'idle', 'smug'); add('buwarung', [-3.4, 0, 1.0], 'idle', 'smirk'); }
      else crowd('talk', 'grin');
    }
  } else {
    // dry village beats
    const wl = [1.5, 0, 0.9] as V3;
    if (n === 'berhenti') { add('pakkarto', [1.4, 0, 0.9], 'idle', 'neutral'); add('lurah', SPOT.lurah, 'idle', 'worried'); add('buwarung', [-3.4, 0, 1.0], 'idle', 'neutral'); add('warga1', [3.2, 0, 1.4], 'idle', 'neutral');
      card = {text: u < 0.34 ? 'HARI 1' : u < 0.67 ? 'MINGGU 1' : 'BULAN 1', p: [0, 3.3, 2.6], w: 2.4}; }
    else if (n === 'retak') { add('warga1', [-2.6, 0, 2.4], 'tired', 'sad'); add('warga3', [2.4, 0, 2.8], 'tired', 'tired'); add('pakkarto', [1.4, 0, 0.9], 'idle', 'neutral'); }
    else if (n === 'kering') { add('buwarung', [-5.2, 0, -1.2], 'tired', 'sad'); props.push({kind: 'ember', p: [-4.6, 0, -0.6]}); props.push({kind: 'jerigen', p: [-5.6, 0, -0.2], r: 0.5}); add('warga2', [-3.4, 0, 0.8], 'slump', 'sad'); }
    else if (n === 'antre') {
      const who = ['warga1', 'warga2', 'warga3', 'buwarung', 'pemuda', 'warga2', 'warga1', 'warga3', 'anaksd', 'warga1', 'warga2', 'warga3'], line: V3[] = [[-11, 0, 8.6], [-7, 0, 6], [-3.2, 0, 3.9], [-1.6, 0, 1.5]];
      who.forEach((w, j) => { const q = path(line, cl((j + 0.5) / 13 + 0.012 * u)); add(w, q, 'tiredWalk', j % 3 ? 'tired' : 'sad', {bg: j > 7}); props.push({kind: j % 2 ? 'jerigen' : 'ember', p: [q[0] + 0.28, 0.14, q[2] + 0.08], s: 0.8}); });
      add('pakkarto', wl, 'idle', 'neutral'); card = {text: 'HARI KE-100', p: [-3.4, 4.6, 3.8], w: 6.2};
    } else if (n === 'lurah2') {
      add('lurah', [3.0, 0, 4.5], 'tired', 'worried', {sweat: true, gaze: wl}); props.push({kind: 'jerigen', p: [2.4, 0.0, 4.4], r: 0.3}); add('pakkarto', [0.3, 0, 0.9], 'idle', 'neutral');
    } else if (n === 'isi') {
      add('pakkarto', [0.2, 0, 0.95], 'pull', 'smug'); add('lurah', [-1.5, 0, 1.55], 'tired', 'worried'); props.push({kind: 'timba', p: [0.0, 0.45 + 0.9 * ((t * 0.7) % 1), 0.0]}); props.push({kind: 'jerigen', p: [-1.2, 0, 1.45], r: 0.4});
    } else if (n === 'penuh') { add('pakkarto', [0.2, 0, 0.95], 'idle', 'smug'); }
    else if (n === 'papan') { add('pakkarto', [0.5, 0, 1.0], 'idle', 'neutral'); }
    else if (n === 'akhir') {
      add('anaksd', [-1.5, 0, 1.9], 'point', 'happy', {gaze: wl}); add('lurah', [-2.7, 0, 2.5], 'idle', 'worried'); add('warga1', [-3.8, 0, 3.0], 'idle', 'neutral'); add('buwarung', [-4.9, 0, 3.6], 'idle', 'neutral'); add('warga2', [-6.0, 0, 4.2], 'idle', 'neutral');
      add('pakkarto', [0.5, 0, 1.0], 'idle', 'neutral'); props.push({kind: 'jerigen', p: [-2.2, 0, 2.2], r: 0.2});
    }
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, season: seasonAt(f), rain: rainAt(f), well, papan: after('papan'), props, section, card};
}
