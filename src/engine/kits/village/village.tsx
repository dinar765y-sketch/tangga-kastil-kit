// ENGINE kit "village": a rural Indonesian village in real 3D (perspective depth, cast shadows, volcano on the horizon): ground with a pit,
// rice paddies (instanced clumps), river, houses, palms, a warung, bamboo fence, the well (hole -> ring + windlass), dynamic props,
// rain ripples + dust, and a cross-section mini-set of the dug shaft (P07). `season` 0 = wet green .. 1 = dry ochre drives colours, cracks, river, sky.
// Flat toon materials (lookToon), procedural canvas textures, no per-mesh outlines (ink is a post pass). Shell never casts shadows; objects do.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Weather} from '../streetcar/streetcar';
import {WorldText} from '../ui/worldtext';
import {HOUSES, PALMS, PADDIES, RIVER, SECTION, SHAFT, SURF, WARUNG, SPOT, type V3} from './villageData';

const FONT = '"Archivo Black", "Arial Black", "DejaVu Sans", sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep?: [number, number]) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerpC = (a: string, b: string, k: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const sm = (u: number) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

// ---------- textures ----------
const GROUND: Record<string, THREE.CanvasTexture> = {};
const drawGround = (dry: boolean) => { const k = dry ? 'd' : 'w'; if (GROUND[k]) return GROUND[k];
  const c = cv(1024, 1024), g = c.getContext('2d')!; g.fillStyle = dry ? '#c4a05a' : '#59693b'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 420; i++) { const x = hash(i * 3.1) * 1024, y = hash(i * 5.7) * 1024, r = 18 + hash(i * 9.3) * 60; g.fillStyle = dry ? (hash(i) > 0.5 ? 'rgba(214,180,114,.30)' : 'rgba(170,134,72,.30)') : (hash(i) > 0.5 ? 'rgba(112,134,72,.32)' : 'rgba(64,78,40,.32)'); g.beginPath(); g.ellipse(x, y, r * 1.6, r * 0.9, hash(i * 2.2) * 3, 0, 7); g.fill(); }
  if (dry) { g.strokeStyle = '#6b4a22'; g.lineCap = 'round'; for (let i = 0; i < 150; i++) { let x = hash(i * 4.1) * 1024, y = hash(i * 6.3) * 1024, a = hash(i * 8.9) * 6.28; g.lineWidth = 2 + hash(i) * 3; g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 9; s++) { a += (hash(i * 31 + s) - 0.5) * 1.3; x += Math.cos(a) * (22 + hash(s + i) * 26); y += Math.sin(a) * (22 + hash(s * 3 + i) * 26); g.lineTo(x, y); } g.stroke(); } }
  else { g.strokeStyle = '#7b9650'; g.lineWidth = 3; for (let i = 0; i < 900; i++) { const x = hash(i * 1.7) * 1024, y = hash(i * 2.9) * 1024; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (hash(i) - 0.5) * 10, y - 12 - hash(i * 3) * 14); g.stroke(); }
    for (let i = 0; i < 26; i++) { const x = hash(i * 7.7) * 1024, y = hash(i * 8.3) * 1024; g.fillStyle = 'rgba(150,175,190,.55)'; g.beginPath(); g.ellipse(x, y, 40 + hash(i) * 50, 16 + hash(i * 2) * 18, 0, 0, 7); g.fill(); } }
  return (GROUND[k] = tex(c, [1 / 12, 1 / 12])); };
const PADDY: Record<string, THREE.CanvasTexture> = {};
const drawPaddy = (dry: boolean) => { const k = dry ? 'd' : 'w'; if (PADDY[k]) return PADDY[k];
  const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = dry ? '#b8914c' : '#7f9a78'; g.fillRect(0, 0, 512, 512);
  if (!dry) { g.fillStyle = 'rgba(220,235,235,.35)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * 512, hash(i * 3) * 512, 30 + hash(i * 5) * 60, 4); }
  else { g.strokeStyle = '#6b4a22'; g.lineWidth = 3; for (let i = 0; i < 60; i++) { let x = hash(i * 4.1) * 512, y = hash(i * 6.3) * 512, a = hash(i * 8.9) * 6.28; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { a += (hash(i * 31 + s) - 0.5) * 1.3; x += Math.cos(a) * 24; y += Math.sin(a) * 24; g.lineTo(x, y); } g.stroke(); } }
  return (PADDY[k] = tex(c, [4, 3])); };
const drawSky = (dry: boolean) => { const c = cv(1024, 512), g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 512);
  if (dry) { gr.addColorStop(0, '#5f9bd6'); gr.addColorStop(0.55, '#a9cbe6'); gr.addColorStop(0.8, '#f1e6c8'); gr.addColorStop(1, '#f1e6c8'); } else { gr.addColorStop(0, '#6d7e8c'); gr.addColorStop(0.5, '#98a8b4'); gr.addColorStop(0.8, '#c6d0d6'); gr.addColorStop(1, '#c6d0d6'); }
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < (dry ? 14 : 46); i++) { const x = hash(i * 5.3) * 1024, y = 60 + hash(i * 7.1) * (dry ? 200 : 240), r = 40 + hash(i * 3.3) * (dry ? 60 : 110);
    const rg = g.createRadialGradient(x, y, 4, x, y, r); rg.addColorStop(0, dry ? 'rgba(255,255,255,.9)' : 'rgba(80,92,104,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.beginPath(); g.ellipse(x, y, r * 1.8, r * 0.7, 0, 0, 7); g.fill(); }
  const t = tex(c); return t; };
const softDot = () => { const c = cv(64, 64), g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return tex(c); };
/** the one blue of the story: bright cyan at the surface fading to deep blue, with a few light streaks (caustics) */
const waterTex = () => { const c = cv(256, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7fe6ff'); gr.addColorStop(0.35, '#2fb4ff'); gr.addColorStop(1, '#1565c0'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = 20 + i * 52 + hash(i) * 20; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(70, y - 14, 150, y + 14, 256, y - 6); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, 0, 256, 6); return tex(c); };
const drawWood = (text: string) => { const c = cv(768, 384), g = c.getContext('2d')!; g.fillStyle = '#8a5a30'; g.fillRect(0, 0, 768, 384);
  g.strokeStyle = 'rgba(60,35,15,.35)'; g.lineWidth = 3; for (let y = 20; y < 384; y += 38) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(200, y + 8, 500, y - 8, 768, y + 4); g.stroke(); }
  g.strokeStyle = '#4a2a10'; g.lineWidth = 14; g.strokeRect(7, 7, 754, 370); g.fillStyle = '#fff6dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = text.split('\n'); let fs = 120; g.font = `900 ${fs}px ${FONT}`; while (Math.max(...lines.map((l) => g.measureText(l).width)) > 690 && fs > 20) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; }
  lines.forEach((l, i) => g.fillText(l, 384, 192 + (i - (lines.length - 1) / 2) * fs * 1.1)); return tex(c); };

// ---------- geometry ----------
const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 16), cone4 = new THREE.CylinderGeometry(0, 1, 1, 4, 1), cone = new THREE.ConeGeometry(1, 1, 12), sph = new THREE.SphereGeometry(1, 12, 8);
const groundGeo = (() => { const s = new THREE.Shape(); s.moveTo(-90, -90); s.lineTo(90, -90); s.lineTo(90, 90); s.lineTo(-90, 90); s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, 0.8, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ShapeGeometry(s, 24); })();
const pitGeo = new THREE.CylinderGeometry(0.8, 0.8, 6, 20, 1, true), skyGeo = new THREE.SphereGeometry(260, 24, 12);
type MeshP = {m: THREE.Material; p: V3; s: V3; g?: THREE.BufferGeometry; r?: V3; cast?: boolean; recv?: boolean};
const M: React.FC<MeshP> = ({m, p, s, g = box, r, cast = true, recv = true}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow={recv} />;

const useMats = (s: number) => useMemo(() => {
  const T = lookToon, dry = s >= 0.5, L = (w: string, d: string) => lerpC(w, d, s);
  return {
    ground: T({map: drawGround(dry)}), paddy: T({map: drawPaddy(dry)}), bund: T({color: L('#6d7b45', '#a8844a')}), river: T({color: L('#8d7a4a', '#d5c08f')}), rock: T({color: '#8a8478'}),
    rice: T({color: L('#4f9d3a', '#d6b85a')}), leaf: T({color: L('#3f8f3a', '#9a9a42')}), trunk: T({color: '#7a5a3a'}), bamboo: T({color: L('#9aa94a', '#c9b45a')}), mount: T({color: L('#5f7f86', '#b09a74')}),
    cream: T({color: '#efe3c4'}), brick: T({color: '#b5543a'}), wood: T({color: '#8a5a30'}), darkwood: T({color: '#4a3220'}), zinc: T({color: '#aab2b8'}), straw: T({color: '#d8b46a'}),
    soil: T({color: '#6a4a2c'}), soilD: T({color: '#3a281a'}), black: T({color: '#1c1c22'}), steel: T({color: '#9aa1a9'}), yellow: T({color: '#f2c022'}), blue: T({color: '#2a6ad0'}), red: T({color: '#b83a2a'}),
    sky: new THREE.MeshBasicMaterial({map: drawSky(dry), side: THREE.BackSide, fog: false, depthWrite: false}),
    water: new THREE.MeshBasicMaterial({map: waterTex(), transparent: true, opacity: 0.92, depthWrite: false}),
    ripple: new THREE.MeshBasicMaterial({color: '#e8f2f8', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide}),
    dust: new THREE.MeshBasicMaterial({color: '#f1dcb0', map: softDot(), transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide}),
    wetsheen: new THREE.MeshBasicMaterial({color: '#c9d9e0', transparent: true, opacity: 0.18, depthWrite: false}),
  };
}, [s >= 0.5 ? 1 : 0, Math.round(s * 4)]);
type Mats = ReturnType<typeof useMats>;

// ---------- scenery ----------
const House: React.FC<{h: typeof HOUSES[0]; m: Mats}> = ({h, m}) => {
  const [x, , z] = h.p, wall = useMemo(() => lookToon({color: h.wall}), [h.wall]), roof = useMemo(() => lookToon({color: h.roof}), [h.roof]);
  return <group position={[x, 0, z]} rotation={[0, h.rot, 0]}>
    <M m={wall} p={[0, 1.15, 0]} s={[3.6, 2.3, 3.0]} /><M m={roof} g={cone4} p={[0, 2.95, 0]} s={[3.1, 1.3, 2.55]} r={[0, Math.PI / 4, 0]} />
    <M m={m.darkwood} p={[0, 0.85, 1.52]} s={[0.8, 1.7, 0.06]} cast={false} /><M m={m.black} p={[-1.1, 1.35, 1.52]} s={[0.7, 0.7, 0.06]} cast={false} /><M m={m.black} p={[1.1, 1.35, 1.52]} s={[0.7, 0.7, 0.06]} cast={false} />
    <M m={m.cream} p={[0, 0.06, 1.9]} s={[2.2, 0.12, 0.8]} />
  </group>; };
const Palm: React.FC<{p: V3; m: Mats; lean?: number}> = ({p, m, lean = 0.08}) => <group position={p} rotation={[0, hash(p[0] * 3 + p[2]) * 6, lean]}>
  <M m={m.trunk} g={cyl} p={[0, 3.2, 0]} s={[0.2, 6.4, 0.2]} />
  <group position={[0, 6.3, 0]}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <group key={i} rotation={[0, i * 0.785, 0]}><M m={m.leaf} p={[0.95, -0.25, 0]} s={[2.1, 0.05, 0.42]} r={[0, 0, -0.38]} cast={false} /></group>)}</group></group>;
const Banana: React.FC<{p: V3; m: Mats}> = ({p, m}) => <group position={p}>{[0, 1, 2, 3, 4].map((i) => <group key={i} rotation={[0, i * 1.26, 0]}><M m={m.leaf} p={[0.8, 1.2, 0]} s={[1.9, 0.04, 0.7]} r={[0, 0, 0.7]} cast={false} /></group>)}<M m={m.leaf} g={cyl} p={[0, 0.6, 0]} s={[0.09, 1.2, 0.09]} /></group>;
const Warung: React.FC<{m: Mats}> = ({m}) => { const sign = useMemo(() => new THREE.MeshBasicMaterial({map: tex((() => { const c = cv(1024, 256), g = c.getContext('2d')!; g.fillStyle = '#f2c022'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#a2271d'; g.lineWidth = 16; g.strokeRect(8, 8, 1008, 240); g.fillStyle = '#a2271d'; g.font = `900 104px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WARUNG BU SRI', 512, 138); return c; })())}), []);
  return <group position={WARUNG}>
    <M m={m.wood} p={[0, 0.12, 0]} s={[3.4, 0.24, 2.4]} />{[[-1.55, -1.05], [1.55, -1.05], [-1.55, 1.05], [1.55, 1.05]].map(([x, z], i) => <M key={i} m={m.bamboo} g={cyl} p={[x, 1.3, z]} s={[0.07, 2.4, 0.07]} />)}
    <M m={m.zinc} p={[0, 2.62, 0]} s={[3.9, 0.07, 2.9]} r={[0.12, 0, 0]} /><M m={m.straw} p={[0, 1.3, -1.1]} s={[3.1, 2.1, 0.07]} cast={false} />
    <M m={m.wood} p={[0, 0.78, 0.95]} s={[3.0, 0.1, 0.7]} /><M m={m.darkwood} p={[0, 0.4, 0.95]} s={[2.9, 0.72, 0.6]} />
    {[-1.0, -0.4, 0.2, 0.8].map((x, i) => <M key={i} m={[m.red, m.yellow, m.blue, m.cream][i]} p={[x, 1.0, 0.9]} s={[0.32, 0.32, 0.32]} />)}
    <M m={sign} g={plane} p={[0, 2.25, 1.28]} s={[2.6, 0.65, 1]} cast={false} recv={false} /></group>; };
const Fence: React.FC<{m: Mats}> = ({m}) => <group position={SPOT.fence}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <M key={i} m={m.bamboo} g={cyl} p={[-1.8 + i * 0.6, 0.55, 0]} s={[0.05, 1.1, 0.05]} />)}
  <M m={m.bamboo} p={[0, 0.9, 0]} s={[3.8, 0.05, 0.05]} /><M m={m.bamboo} p={[0, 0.5, 0]} s={[3.8, 0.05, 0.05]} /></group>;
const Well: React.FC<{state: number; m: Mats}> = ({state, m}) => state === 0 ? <group>
  {[[0.95, 0.15, 0.2, 0.55], [-0.9, 0.12, 0.5, 0.45], [0.7, 0.1, -0.8, 0.5], [-0.6, 0.1, -0.9, 0.4], [1.2, 0.08, -0.4, 0.35]].map(([x, y, z, r], i) => <M key={i} m={m.soil} g={sph} p={[x, y, z]} s={[r * 1.5, r * 0.55, r * 1.2]} />)}
  <M m={m.wood} p={[1.1, 0.55, 0.9]} s={[0.04, 1.1, 0.04]} r={[0, 0, 0.4]} /></group> : <group>
  <M m={m.brick} g={cyl} p={[0, 0.28, 0]} s={[0.82, 0.56, 0.82]} /><M m={m.cream} g={cyl} p={[0, 0.575, 0]} s={[0.9, 0.04, 0.9]} />
  <M m={m.bamboo} g={cyl} p={[-0.9, 0.95, 0]} s={[0.06, 1.9, 0.06]} /><M m={m.bamboo} g={cyl} p={[0.9, 0.95, 0]} s={[0.06, 1.9, 0.06]} /><M m={m.bamboo} g={cyl} p={[0, 1.88, 0]} s={[0.06, 1.9, 0.06]} r={[0, 0, Math.PI / 2]} />
  <M m={m.straw} p={[0, 2.05, 0]} s={[2.3, 0.07, 1.2]} r={[0.22, 0, 0]} /></group>;
const Papan: React.FC<{show: boolean}> = ({show}) => { const mat = useMemo(() => new THREE.MeshBasicMaterial({map: drawWood('GRATIS.\nBAWA EMBER\nSENDIRI.')}), []);
  return show ? <group position={SPOT.papan}><M m={lookToon({color: '#4a3220'})} p={[0, 0.5, 0]} s={[0.07, 1.0, 0.07]} /><M m={mat} g={plane} p={[0, 0.98, 0.05]} s={[0.95, 0.5, 1]} r={[0, -0.25, 0]} cast={false} /></group> : null; };

export type PropP = {kind: 'cangkul' | 'coin' | 'timba' | 'jerigen' | 'ember'; p: V3; r?: number; s?: number};
const Prop: React.FC<{q: PropP; m: Mats}> = ({q, m}) => { const s = q.s ?? 1;
  if (q.kind === 'cangkul') return <group position={q.p} rotation={[0, 0, q.r ?? 0]} scale={s}><M m={m.wood} g={cyl} p={[0, 0.55, 0]} s={[0.025, 1.1, 0.025]} /><M m={m.steel} p={[0.1, 1.1, 0]} s={[0.26, 0.22, 0.02]} r={[0, 0, -0.25]} /></group>;
  if (q.kind === 'coin') return <M m={m.yellow} g={cyl} p={q.p} s={[0.06 * s, 0.012, 0.06 * s]} r={[Math.PI / 2, 0, 0]} />;
  if (q.kind === 'timba') return <group position={q.p} scale={s}><M m={m.wood} g={cyl} p={[0, 0, 0]} s={[0.17, 0.26, 0.17]} /><M m={m.steel} g={cyl} p={[0, 0.14, 0]} s={[0.18, 0.02, 0.18]} /><M m={m.darkwood} p={[0, 0.5, 0]} s={[0.012, 0.75, 0.012]} /></group>;
  if (q.kind === 'ember') return <group position={q.p} scale={s}><M m={m.blue} g={cyl} p={[0, 0.16, 0]} s={[0.17, 0.32, 0.17]} /><M m={m.steel} p={[0, 0.34, 0]} s={[0.36, 0.015, 0.015]} /></group>;
  return <group position={q.p} rotation={[0, q.r ?? 0, 0]} scale={s}><M m={m.yellow} p={[0, 0.27, 0]} s={[0.34, 0.54, 0.2]} /><M m={m.black} p={[0.07, 0.58, 0]} s={[0.1, 0.08, 0.1]} /><M m={m.red} p={[-0.08, 0.57, 0]} s={[0.1, 0.04, 0.1]} /></group>; };

const Rice: React.FC<{s: number; m: Mats}> = ({s, m}) => { const ref = useMemo(() => {
    const out: {x: number; z: number; h: number}[] = [];
    for (const [pi, pd] of PADDIES.entries()) { const sp = pi === 2 ? 0.9 : 0.55; for (let x = pd.x0 + 0.4; x < pd.x1; x += sp) for (let z = pd.z0 + 0.4; z < pd.z1; z += sp) { const j = hash(x * 12.9 + z * 78.2 + pi); if (Math.abs(x) < 4.5 && z > -1 && z < 5) continue; out.push({x: x + (j - 0.5) * 0.18, z: z + (hash(j * 91) - 0.5) * 0.18, h: 0.8 + hash(j * 37) * 0.4}); } }
    return out; }, []);
  const im = useMemo(() => { const g = new THREE.InstancedMesh(cone, m.rice, ref.length); g.frustumCulled = false; g.castShadow = false; g.receiveShadow = true; return g; }, [ref, m.rice]);
  useMemo(() => { const o = new THREE.Object3D(), dry = sm((s - 0.4) / 0.4); ref.forEach((r, i) => { const hh = (0.62 - 0.42 * dry) * r.h; o.position.set(r.x, hh / 2 + 0.02, r.z); o.scale.set(0.09 + 0.02 * (1 - dry), hh, 0.09); o.rotation.set(0, i, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }, [im, ref, s]);
  return <primitive object={im} />; };

const Ripples: React.FC<{f: number; n?: number; center: V3; spread?: number; m: Mats}> = ({f, n = 36, center, spread = 6, m}) => { const im = useMemo(() => { const g = new THREE.InstancedMesh(new THREE.RingGeometry(0.88, 1, 20), m.ripple, n); g.frustumCulled = false; g.renderOrder = 4; return g; }, [m.ripple, n]);
  useMemo(() => { const o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const ph = (f / 22 + hash(i * 2.1) * 3) % 1, x = center[0] + (hash(i * 5.3) - 0.5) * 2 * spread, z = center[2] + (hash(i * 7.9) - 0.5) * 2 * spread, r = 0.04 + 0.34 * ph; o.position.set(x, 0.03, z); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.set(r, r, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.instanceMatrix.needsUpdate = true; }, [f, im, n, center[0], center[2], spread]);
  return <primitive object={im} />; };
const Dust: React.FC<{f: number; cam: THREE.Vector3; m: Mats; n?: number}> = ({f, cam, m, n = 140}) => { const im = useMemo(() => { const g = new THREE.InstancedMesh(plane, m.dust, n); g.frustumCulled = false; g.renderOrder = 4; return g; }, [m.dust, n]);
  useMemo(() => { const o = new THREE.Object3D(), t = f / 30; for (let i = 0; i < n; i++) { const R = 7, x = cam.x + ((hash(i * 3.3) * 2 * R + t * (0.8 + hash(i) * 0.9)) % (2 * R)) - R, y = 0.15 + hash(i * 5.1) * 2.6 + Math.sin(t * 1.3 + i) * 0.08, z = cam.z - 1 - hash(i * 7.7) * 9; o.position.set(x, y, z); o.rotation.set(0, Math.atan2(cam.x - x, cam.z - z), 0); const sc = 0.03 + hash(i * 9) * 0.05; o.scale.set(sc, sc, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.instanceMatrix.needsUpdate = true; }, [f, im, n, cam.x, cam.z]);
  return <primitive object={im} />; };

export type VillageP = {season?: number; well?: 0 | 1; papan?: boolean; props?: PropP[]; f: number; cam: THREE.Vector3; rain?: number; section?: {depth: number; water: number} | null; card?: {text: string; p: V3; w?: number} | null; fx?: 'sky' | 'none'};
export const Village: React.FC<VillageP> = ({season = 0, well = 0, papan = false, props = [], f, cam, rain = 0, section = null, card = null}) => {
  const m = useMats(season), dry = sm((season - 0.2) / 0.6), W = PADDIES;
  return (<group>
    <mesh geometry={skyGeo} material={m.sky} position={[0, 0, 0]} renderOrder={-10} />
    {/* ground with the pit hole, wet sheen while it rains, river, bunds */}
    <mesh geometry={groundGeo} material={m.ground} rotation={[-Math.PI / 2, 0, 0]} receiveShadow />
    <mesh geometry={pitGeo} position={[0, -3, 0]} receiveShadow><meshToonMaterial side={THREE.BackSide} color="#2a1d12" /></mesh>
    {rain > 0.05 && <M m={m.wetsheen} g={plane} p={[0, 0.02, 0]} s={[180, 180, 1]} r={[-Math.PI / 2, 0, 0]} cast={false} recv={false} />}
    {W.map((p, i) => <M key={i} m={m.paddy} g={plane} p={[(p.x0 + p.x1) / 2, 0.025, (p.z0 + p.z1) / 2]} s={[p.x1 - p.x0, p.z1 - p.z0, 1]} r={[-Math.PI / 2, 0, 0]} cast={false} />)}
    {W.map((p, i) => <group key={i}><M m={m.bund} p={[(p.x0 + p.x1) / 2, 0.07, p.z0]} s={[p.x1 - p.x0, 0.14, 0.3]} cast={false} /><M m={m.bund} p={[(p.x0 + p.x1) / 2, 0.07, p.z1]} s={[p.x1 - p.x0, 0.14, 0.3]} cast={false} /></group>)}
    <Rice s={season} m={m} />
    <M m={m.river} g={plane} p={[0, 0.03, (RIVER.z0 + RIVER.z1) / 2]} s={[120, (RIVER.z1 - RIVER.z0) * (1 - 0.55 * dry), 1]} r={[-Math.PI / 2, 0, 0]} cast={false} />
    {dry > 0.5 && [-14, -6, 2, 9, 17, -22, 24].map((x, i) => <M key={i} m={m.rock} g={sph} p={[x, 0.15, -15.2 + hash(i) * 2]} s={[0.5 + hash(i * 3) * 0.5, 0.3, 0.45]} />)}
    {/* far scenery: volcano + hills (haze through fog) */}
    <M m={m.mount} g={cone} p={[-22, 14, -88]} s={[34, 28, 34]} cast={false} recv={false} /><M m={m.mount} g={cone} p={[30, 8, -82]} s={[26, 16, 26]} cast={false} recv={false} /><M m={m.mount} g={cone} p={[6, 5, -78]} s={[22, 10, 22]} cast={false} recv={false} />
    {HOUSES.map((h, i) => <House key={i} h={h} m={m} />)}{PALMS.map((p, i) => <Palm key={i} p={p} m={m} lean={0.05 + 0.04 * (i % 3)} />)}
    <Banana p={[-3.5, 0, -2.4]} m={m} /><Banana p={[5.6, 0, -2.2]} m={m} /><Banana p={[-9.5, 0, -1.2]} m={m} />
    <Warung m={m} /><Fence m={m} /><Well state={well} m={m} /><Papan show={papan} />
    {props.map((q, i) => <Prop key={i} q={q} m={m} />)}
    {rain > 0.05 && <Ripples f={f} center={[cam.x * 0.3, 0, cam.z - 3]} m={m} />}
    {dry > 0.4 && <Dust f={f} cam={cam} m={m} />}
    {card && <WorldText text={card.text} p={card.p} w={card.w ?? 2.8} cam={cam} />}
    {section && <WellSection depth={section.depth} water={section.water} dry={dry} m={m} />}
    {rain > 0.05 && <Weather w={{kind: 'rain', amt: rain, c: [cam.x, 0, cam.z - 3]}} f={f} cam={cam} />}
  </group>); };

// ---------- cross-section mini-set (pattern P07): soil strata, shaft, depth marks, water ----------
const STRATA: [number, number, string][] = [[0, 0.6, '#2f2318'], [0.6, 3, '#684b30'], [3, 6, '#7f6446'], [6, 9, '#5a4632'], [9, 12.6, '#3a3024']];
const WellSection: React.FC<{depth: number; water: number; dry: number; m: Mats}> = ({depth, water, dry, m}) => {
  const [sx] = SECTION, mats = useMemo(() => STRATA.map(([, , c]) => lookToon({color: c})), []), top = useMemo(() => lookToon({color: lerpC('#5f8f3a', '#c4a05a', dry)}), [dry]);
  const wallW = 8 - SHAFT.w / 2; const marks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], H = 2.2 * water;
  return <group position={[0, depth, 0]}>
    {STRATA.map(([a, b], i) => <group key={i}>
      <M m={mats[i]} p={[sx - SHAFT.w / 2 - wallW / 2, -(a + b) / 2, 1.5]} s={[wallW, b - a, 3.4]} cast={false} /><M m={mats[i]} p={[sx + SHAFT.w / 2 + wallW / 2, -(a + b) / 2, 1.5]} s={[wallW, b - a, 3.4]} cast={false} />
      <M m={mats[i]} p={[sx, -(a + b) / 2, -0.55]} s={[16, b - a, 0.7]} cast={false} /></group>)}
    <M m={top} p={[sx - SHAFT.w / 2 - wallW / 2, 0.06, 1.5]} s={[wallW, 0.12, 3.4]} cast={false} /><M m={top} p={[sx + SHAFT.w / 2 + wallW / 2, 0.06, 1.5]} s={[wallW, 0.12, 3.4]} cast={false} />
    <M m={m.ground} g={plane} p={[sx, 0.01, -12]} s={[60, 24, 1]} r={[-Math.PI / 2, 0, 0]} cast={false} />
    {SHAFT.depth - depth > 0.01 && <M m={mats[Math.min(4, depth > 9 ? 4 : 3)]} p={[sx, -(SHAFT.depth + depth) / 2, 1.5]} s={[SHAFT.w, SHAFT.depth - depth, 3.4]} cast={false} />}
    {marks.map((k) => <group key={k}><WorldText text={`${k} M`} p={[sx + 0.55, -k, -0.16]} w={0.62} fixedYaw={0} bg="#fff3c4" px={[512, 256]} /><M m={m.black} p={[sx - 0.05, -k, -0.17]} s={[0.55, 0.025, 0.02]} cast={false} /></group>)}
    {H > 0.02 && <mesh position={[sx, -depth + H / 2, 1.5]} scale={[SHAFT.w - 0.02, H, 3.3]} material={m.water}><boxGeometry args={[1, 1, 1]} /></mesh>}
  </group>; };
