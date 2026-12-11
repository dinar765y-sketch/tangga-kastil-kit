// Season / weather per frame for "Sumur di Musim Hujan": season 0 = wet green .. 1 = dry ochre; rain 0..1; overcast 0..1 (grey light).
import {shotAt} from '../../engine/core/clock';
const WET = new Set(['hook_a', 'hook_b', 'sungai', 'lurah', 'warung', 'anak', 'gali', 'hari', 'tangan', 'koin']);
const SECTION_WET = new Set(['meter', 'dalam', 'basah']);
export const isSection = (n: string) => n === 'meter' || n === 'dalam' || n === 'basah' || n === 'penuh';
export const seasonAt = (f: number): number => { const s = shotAt(f), n = s.name;
  if (WET.has(n) || SECTION_WET.has(n)) return 0; if (n === 'berhenti') { const u = s.lf / s.len; return u < 0.34 ? 0 : u < 0.67 ? 0.5 : 1; } return 1; };
export const rainAt = (f: number): number => { const s = shotAt(f), n = s.name; if (WET.has(n)) return 0.75; if (n === 'berhenti') { const u = s.lf / s.len; return u < 0.34 ? 0.5 : 0; } return 0; };
export const overcastAt = (f: number): number => { const s = shotAt(f), n = s.name; if (WET.has(n)) return 1; if (SECTION_WET.has(n)) return 0.45; if (n === 'berhenti') { const u = s.lf / s.len; return u < 0.34 ? 1 : u < 0.67 ? 0.5 : 0; } return 0; };
