// ENGINE kit "minimart": layout data (pure numbers, no canvas) shared by the visual kit, the checkers and the camera props.
// Modern Indonesian convenience store, one room. Units = metres, floor y = 0, back wall z = 0, camera usually on +z looking -z.
export type Box = [number, number, number, number, number, number, string];
export type V3 = [number, number, number];
export const ROOM = {x0: -5, x1: 5, z0: 0, z1: 10, h: 3.2};
/** spots used by the story */
export const SPOT = {
  cashier: [1.2, 0, 1.5] as V3, customer: [1.2, 0, 3.7] as V3, manager0: [4.3, 0, 1.5] as V3,
  label: [-0.98, 0.9, 4.2] as V3, shelfStand: [-0.35, 0, 4.2] as V3, door: [4.6, 0, 7.0] as V3,
};
/** camera-framable props: name -> [centre, radius] */
export const PROPS: Record<string, [V3, number]> = {
  label: [SPOT.label, 0.22], display: [[2.2, 1.28, 2.72], 0.32], posscreen: [[0.55, 1.25, 2.55], 0.3],
  counter: [[1.2, 1.0, 2.65], 1.0], queue: [[1.2, 1.0, 6.0], 2.0], poster: [[-0.6, 1.75, 0.08], 0.7],
};
export const martSolids = (): Box[] => [
  [-5.3, 5.3, 0, 3.2, -0.3, 0, 'wall back'], [-5.3, -5, 0, 3.2, 0, 10.3, 'wall left'], [5, 5.3, 0, 3.2, 0, 10.3, 'wall right'], [-5.3, 5.3, 0, 3.2, 10, 10.3, 'wall front'],
  [-5.3, 5.3, 3.2, 3.6, 0, 10.3, 'ceiling'],
  [-0.4, 2.8, 0, 1.0, 2.3, 3.0, 'counter'], [2.8, 3.3, 0, 1.0, 2.3, 2.7, 'counter end'],
  [-1.6, -1.0, 0, 1.55, 3.3, 5.6, 'gondola A'], [-3.4, -2.8, 0, 1.55, 3.3, 8.0, 'gondola B'],
  [-4.8, -1.6, 0, 2.0, 0, 0.8, 'chiller'], [0.4, 4.6, 0, 2.0, 0, 0.45, 'back shelf'],
];
