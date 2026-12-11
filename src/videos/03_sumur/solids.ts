// Solids for the checkers: the village kit (houses, palms, warung, well, windlass, cross-section slab).
import {villageSolids} from '../../engine/kits/village/villageData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...villageSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('section'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
