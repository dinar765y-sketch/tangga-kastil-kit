// ENGINE kit "castle": layout data (pure numbers, no canvas) shared by the visual kit,
// the checkers and the camera props. Medieval castle: a stone keep + gate at the yard
// origin, and a spiral-stair mini-set far away at STAIR (like the sumur cross-section).
// T1 (arah putaran): steps ascend CLOCKWISE seen from above — step k sits at angle
// 150deg + k*24deg (angle measured atan2(z,x) around the newel); every stair shot must
// keep this winding. T2: the newel (tiang tengah) is on the attacker's right as he climbs.
export type Box = [number, number, number, number, number, number, string];
export type V3 = [number, number, number];
export const STAIR: V3 = [40, 0, 0];                 // origin of the stair mini-set
export const NEWEL: V3 = [40, 0, -1.0];              // central stone column of the spiral
export const STEPS = 14;
export const stepPos = (k: number): V3 => {
  const a = ((150 + k * 24) * Math.PI) / 180, r = 1.5;
  return [NEWEL[0] + r * Math.cos(a), 0.35 + k * 0.3, NEWEL[2] + r * Math.sin(a)];
};
export const stepYaw = (k: number): number => -((150 + k * 24) * Math.PI) / 180;
export const TOWER: V3 = [0, 0, -10.5];
export const CASTLE2: V3 = [-22, 0, -20];
export const SPOT = {
  foot: [0.5, 0, 0.5] as V3, gate: [0, 0, -4.5] as V3,
  stairBase: [40, 0, 1.2] as V3, stairMid: [40, 0, 0.4] as V3,
  book: [44.5, 0, 2.6] as V3, throne: [44, 0, -2.2] as V3, mason: [43, 0, 3.2] as V3,
};
export const PROPS: Record<string, [V3, number | V3]> = {
  tower: [[0, 7, -5.8], 6], gate: [[0, 1.3, -6.0], 1.0],
  stair: [[40.45, 1.8, -0.46], 2.0], newel: [[40, 2.2, -1.0], 0.7],
  board: [[37.0, 1.6, -1.0], 1.0], diagram: [[46, 0.4, 2.5], 1.3],
  book: [[44.5, 1.15, 1.6], 0.6], castle2: [[-22, 5, -16.8], 4.5],
  throne: [[44, 1.2, -3], 1.1], mason: [[43, 0.6, 3.2], 0.7],
  step0: [[38.7, 0.45, -0.25], 0.35],
};
export const castleSolids = (): Box[] => {
  const out: Box[] = [
    [-4.5, 4.5, 0, 15, -15, -6, 'tower'],
    [-25, -19, 0, 10, -23, -17, 'castle2'],
    [36.6, 43.4, 0, 6, -4.4, -3.6, 'stair back'],
    [36.6, 36.9, 0, 6, -4.4, 0.5, 'stair left'],
    [43.1, 43.4, 0, 6, -4.4, 0.5, 'stair right'],
    [39.65, 40.35, 0, 5, -1.35, -0.65, 'newel'],
    [43.6, 44.4, 0, 1.2, -3.4, -2.6, 'throne'],
    [44.2, 44.8, 0, 0.8, 1.2, 1.8, 'pedestal'],
    [45.2, 46.8, 0, 0.25, 1.7, 3.3, 'diagram'],
    [42.7, 43.3, 0, 0.8, 2.9, 3.5, 'mason block'],
    [-7.2, -6.8, 0, 3.4, -4.4, -4.0, 'banner pole L'],
    [6.8, 7.2, 0, 3.4, -4.4, -4.0, 'banner pole R'],
  ];
  for (let k = 0; k < STEPS; k++) {
    const p = stepPos(k);
    out.push([p[0] - 0.65, p[0] + 0.65, p[1] - 0.09, p[1] + 0.09, p[2] - 0.45, p[2] + 0.45, 'step ' + k]);
  }
  return out;
};
