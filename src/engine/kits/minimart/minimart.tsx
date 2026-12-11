// ENGINE kit "minimart": a modern Indonesian convenience store (cool tile floor, cream walls with a teal band, gondola shelves with
// price-label strips, drinks chiller, checkout counter with a big customer price display, ceiling light panels, glass door).
// Same style as the other kits: flat toon materials (lookToon), procedural canvas textures, no per-mesh outlines (ink is a post pass).
// Shell + ceiling never cast shadows (open-roof sun rig, see Video.tsx), objects and characters do.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookToon} from '../../look/look';
import {ROOM, SPOT, type V3} from './minimartData';

const FONT = '"Archivo Black", "Arial Black", "DejaVu Sans", sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- textures ----------
const drawFloor = () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#d9dde0'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#c9ced3' : '#e6e9ec'; g.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
  g.strokeStyle = '#a9b0b8'; g.lineWidth = 3; g.strokeRect(1, 1, 254, 254); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t; };
/** big customer price display (reference: navy panel, yellow digits) */
const drawDisplay = (amount: string, label = 'TOTAL BAYAR') => { const c = cv(512, 300), g = c.getContext('2d')!;
  g.fillStyle = '#d9d6cf'; g.fillRect(0, 0, 512, 300); g.fillStyle = '#7d7a76'; g.fillRect(0, 0, 512, 10);
  g.fillStyle = '#243b66'; g.fillRect(22, 22, 468, 256); g.strokeStyle = '#5b79b0'; g.lineWidth = 8; g.strokeRect(22, 22, 468, 256);
  g.fillStyle = '#0f1c36'; g.fillRect(40, 70, 432, 190);
  g.fillStyle = '#e8eefc'; g.font = `700 30px ${FONT}`; g.textAlign = 'left'; g.fillText(label, 44, 56);
  g.fillStyle = '#ffee6a'; g.font = `900 64px ${FONT}`; g.textAlign = 'left'; g.fillText('Rp', 56, 180);
  g.font = `900 112px ${FONT}`; g.textAlign = 'right'; g.fillText(amount, 462, 236);
  return tex(c); };
/** yellow shelf price label (hero prop) */
const drawTag = (name: string, price: string) => { const c = cv(512, 220), g = c.getContext('2d')!;
  g.fillStyle = '#ffe23a'; g.fillRect(0, 0, 512, 220); g.strokeStyle = '#241726'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 210);
  g.fillStyle = '#241726'; g.textAlign = 'left'; g.font = `900 34px ${FONT}`; g.fillText(name, 26, 56);
  g.font = `900 104px ${FONT}`; g.textAlign = 'center'; g.fillText(price, 256, 168);
  g.fillStyle = '#a2271d'; g.fillRect(26, 188, 460, 6); return tex(c); };
const drawPoster = () => { const c = cv(640, 400), g = c.getContext('2d')!;
  g.fillStyle = '#fff6d0'; g.fillRect(0, 0, 640, 400); g.strokeStyle = '#2f6f73'; g.lineWidth = 18; g.strokeRect(9, 9, 622, 382);
  g.fillStyle = '#2f6f73'; g.textAlign = 'center'; g.font = `900 52px ${FONT}`; g.fillText('SELISIH HARGA?', 320, 108);
  g.fillStyle = '#a2271d'; g.font = `900 78px ${FONT}`; g.fillText('BAYAR YANG', 320, 218); g.fillText('TERENDAH', 320, 306);
  g.fillStyle = '#241726'; g.font = `700 26px ${FONT}`; g.fillText('Permendag No. 35 Tahun 2013', 320, 360); return tex(c); };
const drawSign = (text: string, bg: string, fg: string, w = 768, h = 192) => { const c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.textAlign = 'center'; g.font = `900 ${Math.round(h * 0.5)}px ${FONT}`; g.fillText(text, w / 2, h * 0.66); return tex(c); };
const PAL = ['#e8483a', '#f2b234', '#3f9a8c', '#2a5f9a', '#8a4fa8', '#f4ead6', '#d0532f', '#6fb35a', '#e88aa0', '#5b7fb5'];
/** lit wall displays seen straight on (chiller doors, back-shelf): rows of coloured bottles / boxes */
const drawRows = (rows: number, cols: number, seed: number, bg: string, glow: boolean) => { const w = 512, h = 256, c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h); const rh = h / rows;
  for (let r = 0; r < rows; r++) { g.fillStyle = glow ? '#eef6ff' : '#cfc7b8'; g.fillRect(0, r * rh + rh - 6, w, 6);
    let x = 6; while (x < w - 14) { const bw = 14 + hash(seed + r * 31 + x) * 16, bh = rh * (0.5 + hash(seed + x * 3 + r) * 0.38); g.fillStyle = PAL[Math.floor(hash(seed + x + r * 7) * PAL.length)];
      g.fillRect(x, r * rh + rh - 6 - bh, bw, bh); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 2, r * rh + rh - 6 - bh + 3, 3, bh - 6); x += bw + 3; } }
  return tex(c); };

// ---------- geometry (merged, built once) ----------
const unit = new THREE.BoxGeometry(1, 1, 1);
const _m = new THREE.Matrix4();
const bx = (p: V3, s: V3) => { const g = unit.clone(); _m.compose(new THREE.Vector3(...p), new THREE.Quaternion(), new THREE.Vector3(...s)); g.applyMatrix4(_m); return g; };
const GC: Record<string, THREE.BufferGeometry> = {};
const lazy = (k: string, f: () => THREE.BufferGeometry) => (GC[k] ??= f());
/** products + shelf boards + label strips of one gondola, merged per colour */
const gondolaGeo = (key: string, x0: number, x1: number, z0: number, z1: number, faces: ('+x' | '-x')[], seed: number) => lazy(key, () => {
  const byCol = new Map<string, THREE.BufferGeometry[]>(); const add = (col: string, g: THREE.BufferGeometry) => { if (!byCol.has(col)) byCol.set(col, []); byCol.get(col)!.push(g); };
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, len = z1 - z0;
  add('#e6e4df', bx([cx, 0.78, cz], [x1 - x0 - 0.2, 1.56, len]));                   // core panel
  add('#cfd3d8', bx([cx, 0.05, cz], [x1 - x0, 0.1, len]));                           // kick plate
  add('#2f6f73', bx([cx, 1.58, cz], [x1 - x0, 0.06, len + 0.02]));                   // top cap
  for (const fc of faces) { const sx = fc === '+x' ? 1 : -1, xf = fc === '+x' ? x1 : x0;
    for (let l = 0; l < 4; l++) { const yb = 0.14 + l * 0.37;
      add('#bfc5cc', bx([xf - sx * 0.1, yb, cz], [0.22, 0.03, len]));               // board
      add('#ffe23a', bx([xf + sx * 0.012, yb - 0.005, cz], [0.012, 0.05, len - 0.04]));   // label strip
      let z = z0 + 0.06; let i = 0;
      while (z < z1 - 0.12) { const w = 0.1 + hash(seed + l * 17 + i * 5 + sx) * 0.1, h = 0.17 + hash(seed + l * 5 + i * 11) * 0.12; i++;
        add(PAL[Math.floor(hash(seed + l * 3 + i * 13 + sx * 7) * PAL.length)], bx([xf - sx * 0.1, yb + 0.015 + h / 2, z + w / 2], [0.18, h, w])); z += w + 0.015; } } }
  const gs: THREE.BufferGeometry[] = [];
  return mergeGeometries([...byCol.entries()].flatMap(([col, l], gi) => { const m = mergeGeometries(l)!; const n = m.attributes.position.count, a = new Float32Array(n * 3), c = new THREE.Color(col);
    for (let k = 0; k < n; k++) { a[k * 3] = c.r; a[k * 3 + 1] = c.g; a[k * 3 + 2] = c.b; } m.setAttribute('color', new THREE.BufferAttribute(a, 3)); gs.push(m); return [m]; }))!;
});

// ---------- materials ----------
const useMats = () => useMemo(() => {
  const toon = lookToon, basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial(o);
  return {
    floor: toon({map: drawFloor()}), wall: toon({color: '#f1e6cf'}), band: toon({color: '#2f6f73'}), base: toon({color: '#d8cdb4'}), ceil: toon({color: '#ecebe6'}),
    panel: basic({color: new THREE.Color(2.1, 2.1, 1.95)}), prod: toon({vertexColors: true}), white: toon({color: '#f2efe8'}), teal: toon({color: '#2f6f73'}), dark: toon({color: '#2e3a4a'}),
    yellow: toon({color: '#f2b234'}), grey: toon({color: '#9aa1a9'}), black: toon({color: '#1c1c22'}),
    chiller: basic({map: drawRows(4, 22, 3, '#bfe0f2', true), color: new THREE.Color(1.05, 1.05, 1.05)}), backShelf: basic({map: drawRows(5, 30, 9, '#6a6560', false), color: new THREE.Color(0.9, 0.9, 0.9)}),
    glass: basic({color: new THREE.Color(0.75, 0.9, 1.15), transparent: true, opacity: 0.55, depthWrite: false}),
    pos24: basic({map: drawDisplay('24.000'), color: new THREE.Color(1.0, 1.0, 1.0)}), pos18: basic({map: drawDisplay('18.000'), color: new THREE.Color(1.0, 1.0, 1.0)}),
    posScreen: basic({map: drawDisplay('24.000', 'KASIR'), color: new THREE.Color(0.8, 0.85, 0.9)}),
    tag: basic({map: drawTag('BISKUIT COKLAT', 'Rp18.000'), color: new THREE.Color(1.0, 1.0, 1.0)}),
    poster: toon({map: drawPoster()}), sign: toon({map: drawSign('MINIMARKET', '#2f6f73', '#ffe23a')}), kasirSign: toon({map: drawSign('KASIR', '#f2b234', '#241726', 512, 160)}),
    buka: toon({map: drawSign('BUKA', '#a2271d', '#fff6d0', 256, 110)}), blob: basic({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
}, []);
type Mats = ReturnType<typeof useMats>;
const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1);
const B: React.FC<{m: THREE.Material; p: V3; s: V3; g?: THREE.BufferGeometry; r?: V3; cast?: boolean; recv?: boolean}> = ({m, p, s, g = box, r, cast = true, recv = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow={recv} />;

export type MartP = {price?: 0 | 1; poster?: boolean};
/** price: 0 = the register shows 24.000, 1 = after the manager's correction 18.000. poster: the "pay the lowest price" poster is on the wall. */
export const MiniMart: React.FC<MartP> = ({price = 0, poster = false}) => {
  const m = useMats(), {x0, x1, z0, z1, h} = ROOM, W = x1 - x0, D = z1 - z0;
  return (
    <group>
      {/* ---- shell (never casts: open-roof sun rig) ---- */}
      <B m={m.floor} g={plane} p={[0, 0, D / 2]} s={[W, D, 1]} r={[-Math.PI / 2, 0, 0]} cast={false} />
      <B m={m.wall} p={[0, h / 2, -0.05]} s={[W, h, 0.1]} cast={false} /><B m={m.wall} p={[x0 - 0.05, h / 2, D / 2]} s={[0.1, h, D]} cast={false} /><B m={m.wall} p={[x1 + 0.05, h / 2, D / 2]} s={[0.1, h, D]} cast={false} />
      <B m={m.wall} p={[0, h / 2, z1 + 0.05]} s={[W, h, 0.1]} cast={false} />
      <B m={m.band} p={[0, 0.55, 0.005]} s={[W, 1.1, 0.04]} cast={false} /><B m={m.base} p={[0, 0.05, 0.03]} s={[W, 0.1, 0.06]} cast={false} />
      <B m={m.band} p={[x0 + 0.005, 0.55, D / 2]} s={[0.04, 1.1, D]} cast={false} /><B m={m.band} p={[x1 - 0.005, 0.55, D / 2]} s={[0.04, 1.1, D]} cast={false} />
      <B m={m.ceil} p={[0, h + 0.05, D / 2]} s={[W, 0.1, D]} cast={false} recv={false} />
      {[1.5, 4.5, 7.5].flatMap((z) => [-3.2, 0, 3.2].map((x) => <B key={x + '_' + z} m={m.panel} p={[x, h - 0.02, z]} s={[1.6, 0.04, 0.5]} cast={false} recv={false} />))}
      {/* ---- sign + poster ---- */}
      <B m={m.sign} p={[-2.2, 2.55, 0.06]} s={[2.6, 0.65, 0.05]} cast={false} /><B m={m.kasirSign} p={[1.2, 2.45, 0.06]} s={[1.3, 0.4, 0.05]} cast={false} />
      {poster && <B m={m.poster} p={[-0.6, 1.75, 0.08]} s={[1.2, 0.75, 0.03]} cast={false} />}
      {/* ---- chiller (back-left) + back shelf behind the counter ---- */}
      <B m={m.dark} p={[-3.2, 1.0, 0.4]} s={[3.2, 2.0, 0.8]} />
      <B m={m.chiller} g={plane} p={[-3.2, 1.0, 0.805]} s={[3.0, 1.85, 1]} cast={false} /><B m={m.glass} g={plane} p={[-3.2, 1.0, 0.82]} s={[3.0, 1.85, 1]} cast={false} recv={false} />
      <B m={m.dark} p={[2.5, 1.0, 0.22]} s={[4.2, 2.0, 0.44]} /><B m={m.backShelf} g={plane} p={[2.5, 1.2, 0.45]} s={[4.0, 1.5, 1]} cast={false} />
      {/* ---- gondola shelves ---- */}
      <mesh geometry={gondolaGeo('gA', -1.6, -1.0, 3.3, 5.6, ['+x', '-x'], 11)} material={m.prod} castShadow receiveShadow />
      <mesh geometry={gondolaGeo('gB', -3.4, -2.8, 3.3, 8.0, ['+x', '-x'], 23)} material={m.prod} castShadow receiveShadow />
      {/* hero label on gondola A (+x face, level 2) */}
      <B m={m.tag} g={plane} p={[-0.99, 0.9, 4.2]} s={[0.34, 0.15, 1]} r={[0, Math.PI / 2, 0]} cast={false} recv={false} />
      {/* ---- checkout counter ---- */}
      <B m={m.white} p={[1.2, 0.46, 2.65]} s={[3.2, 0.92, 0.7]} /><B m={m.teal} p={[1.2, 0.4, 3.0]} s={[3.2, 0.7, 0.03]} cast={false} /><B m={m.dark} p={[1.2, 0.97, 2.65]} s={[3.3, 0.06, 0.8]} />
      <B m={m.white} p={[3.05, 0.46, 2.5]} s={[0.5, 0.92, 0.4]} /><B m={m.dark} p={[3.05, 0.97, 2.5]} s={[0.56, 0.06, 0.46]} />
      {/* customer display (faces +z) and cashier monitor (faces -z) */}
      <B m={m.black} p={[2.2, 1.12, 2.66]} s={[0.07, 0.2, 0.07]} /><B m={m.grey} p={[2.2, 1.27, 2.7]} s={[0.56, 0.34, 0.06]} />
      <B m={price ? m.pos18 : m.pos24} g={plane} p={[2.2, 1.27, 2.735]} s={[0.52, 0.3, 1]} cast={false} recv={false} />
      <B m={m.grey} p={[0.55, 1.2, 2.55]} s={[0.44, 0.3, 0.05]} r={[0, Math.PI, 0]} /><B m={m.black} p={[0.55, 1.07, 2.55]} s={[0.08, 0.14, 0.08]} />
      <B m={m.posScreen} g={plane} p={[0.55, 1.2, 2.52]} s={[0.4, 0.26, 1]} r={[0, Math.PI, 0]} cast={false} recv={false} />
      <B m={m.black} p={[1.1, 1.03, 2.45]} s={[0.3, 0.06, 0.28]} /><B m={m.yellow} p={[-0.1, 1.04, 2.85]} s={[0.35, 0.08, 0.3]} />
      {/* ---- glass door (right wall) ---- */}
      <B m={m.glass} g={plane} p={[x1 - 0.03, 1.15, 7.0]} s={[2.0, 2.3, 1]} r={[0, -Math.PI / 2, 0]} cast={false} recv={false} />
      <B m={m.grey} p={[x1 - 0.05, 1.15, 5.97]} s={[0.1, 2.35, 0.08]} cast={false} /><B m={m.grey} p={[x1 - 0.05, 1.15, 8.03]} s={[0.1, 2.35, 0.08]} cast={false} /><B m={m.grey} p={[x1 - 0.05, 2.33, 7.0]} s={[0.1, 0.08, 2.1]} cast={false} />
      <B m={m.buka} g={plane} p={[x1 - 0.06, 1.5, 6.4]} s={[0.4, 0.17, 1]} r={[0, -Math.PI / 2, 0]} cast={false} recv={false} />
    </group>
  );
};
export {SPOT};
