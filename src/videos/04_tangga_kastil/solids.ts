// SOLIDS: collision boxes from the castle kit. Steps are excluded from logic solids
// (people stand clear of them by staging, as in the sumur cross-section).
import {castleSolids} from '../../engine/kits/castle/castleData';
export const SOLIDS = castleSolids();
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('step'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
