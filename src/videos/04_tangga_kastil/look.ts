// LOOK: dawn (golden) throughout — the attack begins at first light; the keep is lit
// warm by torches, the sky never goes dark blue. DOF OFF (cInfScale 0) — sharp everywhere.
// (DOF lives in engine/look/look.ts: LOOK_DOF cInfScale = XV('dof', 0) — already 0 in this kit tree.)
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const OVERCAST = () => 0;
