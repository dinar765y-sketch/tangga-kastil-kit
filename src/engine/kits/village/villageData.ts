// ENGINE kit "village": layout data (pure numbers, no canvas) shared by the visual kit, the checkers and the camera props.
// Rural Indonesian village: well yard at the origin, warung to the left, houses + rice paddies + river behind, a volcano far away.
// Camera usually on +z looking -z. A separate cross-section mini-set (the dug shaft) lives far away at SECTION.
export type Box = [number, number, number, number, number, number, string];
export type V3 = [number, number, number];
export const WELL: V3 = [0, 0, 0];
export const SECTION: V3 = [120, 0, 0];           // origin of the cross-section slab (surface y = 0, shaft goes down)
export const SHAFT = {w: 2.0, depth: 12};
export const SURF = 0;                             // (unused) the cross-section slab SLIDES vertically so that the shaft floor Karto stands on is always y = 0 (checkers require people on the floor)
export const WARUNG: V3 = [-6.5, 0, -3.5];
export const HOUSES: {p: V3; wall: string; roof: string; rot: number}[] = [
  {p: [-13, 0, -11], wall: '#e9d9b8', roof: '#b5532e', rot: 0.1}, {p: [-5.5, 0, -14], wall: '#9ec3c9', roof: '#8a3a2a', rot: -0.08},
  {p: [6.5, 0, -12], wall: '#e7c98f', roof: '#a84a2a', rot: 0.05}, {p: [14, 0, -9.5], wall: '#c9d9b0', roof: '#b5532e', rot: -0.12}];
export const PALMS: V3[] = [[-10, 0, -5.5], [9.5, 0, -4.5], [3.5, 0, -16], [-18, 0, -8], [17, 0, -14], [-2.5, 0, -20]];
export const PADDIES: {x0: number; x1: number; z0: number; z1: number}[] = [{x0: -26, x1: -9, z0: -9, z1: 4}, {x0: 8, x1: 26, z0: -8, z1: 5}, {x0: -30, x1: 30, z0: -30, z1: -17}];
export const RIVER = {z0: -17, z1: -13.2};        // between the near paddies and the far paddies (wet: wide muddy water, dry: narrow rocky bed)
export const SPOT = {
  karto: [0, 0, 0] as V3, lurah: [-2.3, 0, 2.0] as V3, warung: [-5.2, 0, -1.2] as V3, anak: [2.6, 0, 2.4] as V3, pemuda: [3.4, 0, 1.4] as V3,
  fence: [3.0, 0, 3.6] as V3, papan: [1.5, 0, 0.5] as V3,
};
export const PROPS: Record<string, [V3, number]> = {
  well: [[0, 0.5, 0], 0.9], tangan: [[-0.85, 0.75, 0.35], 0.3], tali: [[0.12, 0.8, 0.1], 0.45], papan: [[1.5, 0.7, 0.5], 0.42], warung: [[-6.5, 1.3, -3.5], 1.8], river: [[0, 0.3, -15], 5],
  section: [[120, 2.2, 1], 3.6], depth10: [[120.6, 0.6, 0.3], 0.9], bottom: [[120, 0.9, 0.3], 1.3], sky: [[0, 20, -30], 10],
};
export const villageSolids = (): Box[] => [
  [-0.7, 0.7, 0, 0.6, -0.7, 0.7, 'well ring'], [-0.95, -0.8, 0, 1.9, -0.1, 0.1, 'windlass post L'], [0.8, 0.95, 0, 1.9, -0.1, 0.1, 'windlass post R'],
  [-8.1, -4.9, 0, 2.5, -4.6, -2.4, 'warung'],
  ...HOUSES.map((h, i) => [h.p[0] - 2.0, h.p[0] + 2.0, 0, 3.8, h.p[2] - 1.7, h.p[2] + 1.7, 'house ' + i] as Box),
  ...PALMS.map((p, i) => [p[0] - 0.25, p[0] + 0.25, 0, 7, p[2] - 0.25, p[2] + 0.25, 'palm ' + i] as Box),
  [1.6, 1.8, 0, 1.2, 0.3, 0.45, 'papan post'],
  [1.1, 4.9, 0, 1.1, 3.5, 3.7, 'fence'], [-4.4, -2.6, 0, 2, -3.3, -1.5, 'banana A'], [4.7, 6.5, 0, 2, -3.1, -1.3, 'banana B'], [-10.4, -8.6, 0, 2, -2.1, -0.3, 'banana C'],
  // cross-section slab: static union box of the sliding slab (walls y -14..14); the front (z > 3.2) is open, the shaft interior is x = SECTION.x +- 1
  [SECTION[0] - 8, SECTION[0] + 8, -14, 14, -0.9, -0.2, 'section back'], [SECTION[0] - 8, SECTION[0] - SHAFT.w / 2, -14, 14, -0.2, 3.2, 'section left'],
  [SECTION[0] + SHAFT.w / 2, SECTION[0] + 8, -14, 14, -0.2, 3.2, 'section right'],
];
