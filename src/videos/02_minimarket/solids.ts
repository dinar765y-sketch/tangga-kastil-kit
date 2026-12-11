// Solids for the checkers: the minimart shell, counter, gondolas, chiller. Waivers need a reason the user accepted.
import {martSolids} from '../../engine/kits/minimart/minimartData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...martSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
