// ENGINE kit "castle": a medieval stone keep + spiral-stair mini-set in real 3D.
// Yard at the origin (keep, gate, banners, hills); the spiral stair lives far away at
// STAIR x=40 (like the sumur cross-section) so interior shots never collide with the yard.
// Steps ascend CLOCKWISE seen from above (T1); the newel is the central stone column (T2).
// Flat toon materials (lookToon), procedural canvas textures, no per-mesh outlines (ink is a post pass).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {WorldText} from '../ui/worldtext';
import {STAIR, NEWEL, STEPS, stepPos, stepYaw, TOWER, CASTLE2, type V3} from './castleData';

const FONT = '"Archivo Black", "Arial Black", "DejaVu Sans", sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep?: [number, number]) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const drawStone = () => { const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#8d8578'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const ox = (y % 2) * 32, bx = x * 128 + ox, by = y * 64;
    g.fillStyle = hash(x * 7 + y * 13) > 0.5 ? '#968e80' : '#847c6e'; g.fillRect(bx + 2, by + 2, 124, 60);
    g.strokeStyle = 'rgba(40,32,24,.55)'; g.lineWidth = 3; g.strokeRect(bx + 2, by + 2, 124, 60); }
  for (let i = 0; i < 260; i++) { g.fillStyle = hash(i * 3.7) > 0.5 ? 'rgba(60,50,40,.18)' : 'rgba(255,250,235,.10)'; g.beginPath(); g.ellipse(hash(i * 1.3) * 512, hash(i * 2.9) * 512, 3 + hash(i) * 9, 2 + hash(i * 5) * 5, 0, 0, 7); g.fill(); }
  return tex(c, [3, 2]); };
const drawGround = () => { const c = cv(1024, 1024), g = c.getContext('2d')!; g.fillStyle = '#5d7040'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { g.fillStyle = hash(i * 3.1) > 0.5 ? 'rgba(110,134,70,.4)' : 'rgba(70,88,44,.4)'; g.beginPath(); g.ellipse(hash(i * 1.7) * 1024, hash(i * 2.9) * 1024, 8 + hash(i) * 26, 5 + hash(i * 4) * 12, hash(i * 2.2) * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#7b9650'; g.lineWidth = 3; for (let i = 0; i < 500; i++) { const x = hash(i * 1.7) * 1024, y = hash(i * 2.9) * 1024; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (hash(i) - 0.5) * 8, y - 10 - hash(i * 3) * 10); g.stroke(); }
  return tex(c, [1 / 14, 1 / 14]); };
const drawBook = () => { const c = cv(1024, 512), g = c.getContext('2d')!; g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#3a2a1a'; g.fillRect(496, 0, 32, 512); g.strokeStyle = 'rgba(58,42,26,.4)'; g.lineWidth = 2;
  for (let y = 90; y < 480; y += 26) { g.beginPath(); g.moveTo(60, y); g.lineTo(460, y); g.stroke(); g.beginPath(); g.moveTo(564, y); g.lineTo(964, y); g.stroke(); }
  g.fillStyle = '#241726'; g.textAlign = 'center'; g.font = `900 120px ${FONT}`; g.fillText('1902', 512, 120);
  g.font = `900 54px ${FONT}`; g.fillText('THEODORE COOK', 512, 200);
  g.font = `900 40px ${FONT}`; g.fillStyle = '#5a3a22'; g.fillText('SPIRALS IN NATURE AND ART', 512, 470);
  return tex(c); };
const drawDiagram = () => { const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#b8ab90'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 210, 0, 7); g.stroke();
  // clockwise arrow (canvas y-down: increasing angle = clockwise on screen)
  g.strokeStyle = '#c8432a'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.arc(256, 256, 150, -Math.PI / 2, Math.PI * 0.9); g.stroke();
  const a = Math.PI * 0.9, ax = 256 + 150 * Math.cos(a), ay = 256 + 150 * Math.sin(a);
  g.fillStyle = '#c8432a'; g.beginPath(); g.moveTo(ax + 34, ay - 6); g.lineTo(ax - 14, ay - 34); g.lineTo(ax - 6, ay + 30); g.closePath(); g.fill();
  g.fillStyle = '#241726'; g.beginPath(); g.arc(256, 256, 26, 0, 7); g.fill();
  g.font = `900 44px ${FONT}`; g.textAlign = 'center'; g.fillStyle = '#241726'; g.fillText('ATAS', 256, 470);
  return tex(c); };

const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20), cone = new THREE.ConeGeometry(1, 1, 12), sph = new THREE.SphereGeometry(1, 12, 8);
type MeshP = {m: THREE.Material; p: V3; s: V3; g?: THREE.BufferGeometry; r?: V3; cast?: boolean; recv?: boolean};
const M: React.FC<MeshP> = ({m, p, s, g = box, r, cast = true, recv = true}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow={recv} />;

const useMats = () => useMemo(() => { const T = lookToon; return {
  ground: T({map: drawGround()}), stone: T({map: drawStone()}), stoneD: T({color: '#6a6258'}),
  wood: T({color: '#8a5a30'}), darkwood: T({color: '#4a3220'}), steel: T({color: '#9aa1a9'}),
  black: T({color: '#1c1c22'}), red: T({color: '#a83226'}), blue: T({color: '#2f5a9a'}),
  purple: T({color: '#5a3a8a'}), gold: T({color: '#c8a232'}), cream: T({color: '#efe3c4'}),
  hill: T({color: '#5f7f6a'}), hill2: T({color: '#7a8a7a'}),
  flame: new THREE.MeshBasicMaterial({color: '#ff9a2a', toneMapped: false}),
  flameIn: new THREE.MeshBasicMaterial({color: '#ffe9a8', toneMapped: false}),
  glow: new THREE.MeshBasicMaterial({color: '#ffb35e', map: (() => { const c = cv(64, 64), g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return tex(c); })(), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}),
  shaft: new THREE.MeshBasicMaterial({color: '#ffe0a8', transparent: true, opacity: 0.10, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}),
  book: new THREE.MeshBasicMaterial({map: drawBook()}),
  diagram: new THREE.MeshBasicMaterial({map: drawDiagram()}),
}; }, []);
type Mats = ReturnType<typeof useMats>;

const Torch: React.FC<{p: V3; m: Mats; f: number; s?: number}> = ({p, m, f, s = 1}) => { const fl = 1 + 0.16 * Math.sin(f * 0.7 + p[0] * 3.1) + 0.08 * Math.sin(f * 1.7); return (
  <group position={p} scale={s}>
    <M m={m.darkwood} g={cyl} p={[0, 0.35, 0]} s={[0.05, 0.7, 0.05]} />
    <M m={m.flame} g={cone} p={[0, 0.95, 0]} s={[0.16 * fl, 0.5 * fl, 0.16 * fl]} cast={false} />
    <M m={m.flameIn} g={cone} p={[0, 0.85, 0]} s={[0.08, 0.28, 0.08]} cast={false} />
    <M m={m.glow} g={plane} p={[0, 0.95, 0.1]} s={[1.4, 1.4, 1]} cast={false} recv={false} />
  </group>); };

const Banner: React.FC<{p: V3; m: Mats; col: 'red' | 'purple' | 'blue'; f: number}> = ({p, m, col, f}) => { const mat = col === 'red' ? m.red : col === 'purple' ? m.purple : m.blue; const wave = 0.06 * Math.sin(f * 0.12 + p[0]); return (
  <group position={p}>
    <M m={m.darkwood} g={cyl} p={[0, 1.7, 0]} s={[0.06, 3.4, 0.06]} />
    <M m={mat} g={plane} p={[0.55, 2.9, 0]} s={[1.1, 0.7, 1]} r={[0, 0, wave]} cast={false} />
    <M m={m.gold} g={sph} p={[0, 3.45, 0]} s={[0.09, 0.09, 0.09]} cast={false} />
  </group>); };

const Tower: React.FC<{p: V3; m: Mats; r?: number; h?: number; banner: 'red' | 'purple' | 'blue'; f: number}> = ({p, m, r = 4.5, h = 15, banner, f}) => (
  <group position={p}>
    <M m={m.stone} g={cyl} p={[0, h / 2, 0]} s={[r, h, r]} />
    {Array.from({length: 8}).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <M key={i} m={m.stoneD} p={[Math.sin(a) * (r - 0.1), h + 0.35, Math.cos(a) * (r - 0.1)]} s={[0.9, 0.7, 0.9]} />; })}
    <M m={m.black} p={[0, 1.4, r - 0.05]} s={[1.8, 2.8, 0.15]} cast={false} />
    <M m={m.wood} p={[0, 1.4, r + 0.02]} s={[1.9, 0.12, 0.06]} cast={false} />
    {[-1.2, 1.2].map((x, i) => <M key={i} m={m.black} p={[x, 6.5, r - 0.05]} s={[0.5, 1.4, 0.12]} cast={false} />)}
    <M m={m.black} p={[0, 10.5, r - 0.05]} s={[0.5, 1.4, 0.12]} cast={false} />
    <Banner p={[r + 1.2, 0, r - 1]} m={m} col={banner} f={f} />
  </group>);

export type PropP = {kind: 'sword' | 'shield' | 'torch' | 'hammer'; p: V3; r?: number; s?: number};
const Prop: React.FC<{q: PropP; m: Mats; f: number}> = ({q, m, f}) => { const s = q.s ?? 1;
  if (q.kind === 'sword') return <group position={q.p} rotation={[0, 0, q.r ?? 0]} scale={s}>
    <M m={m.steel} p={[0, 0.45, 0]} s={[0.05, 0.75, 0.015]} /><M m={m.gold} p={[0, 0.08, 0]} s={[0.24, 0.04, 0.03]} />
    <M m={m.darkwood} g={cyl} p={[0, -0.06, 0]} s={[0.035, 0.22, 0.035]} /></group>;
  if (q.kind === 'shield') return <group position={q.p} rotation={[0, 0, q.r ?? 0]} scale={s}>
    <M m={m.wood} g={cyl} p={[0, 0, 0]} s={[0.3, 0.05, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.steel} g={sph} p={[0, 0, 0.05]} s={[0.08, 0.08, 0.05]} /></group>;
  if (q.kind === 'hammer') return <group position={q.p} rotation={[0, 0, q.r ?? 0]} scale={s}>
    <M m={m.darkwood} g={cyl} p={[0, 0.25, 0]} s={[0.035, 0.5, 0.035]} /><M m={m.steel} p={[0, 0.52, 0]} s={[0.22, 0.09, 0.09]} /></group>;
  return <Torch p={q.p} m={m} f={f} s={s} />; };

export type CastleP = {f: number; cam: THREE.Vector3; props?: PropP[]};
export const Castle: React.FC<CastleP> = ({f, cam, props = []}) => { const m = useMats();
  const wallGeo = useMemo(() => new THREE.CylinderGeometry(3.4, 3.4, 6, 24, 1, true, Math.PI / 2, Math.PI), []);
  return (<>
    <M m={m.ground} g={plane} p={[20, -0.01, -6]} s={[130, 130, 1]} r={[-Math.PI / 2, 0, 0]} cast={false} />
    <M m={m.stoneD} g={cyl} p={[0, 0.02, 0]} s={[8, 0.06, 8]} cast={false} />
    <M m={m.hill} g={cone} p={[-30, 2.5, -38]} s={[16, 7, 16]} cast={false} />
    <M m={m.hill2} g={cone} p={[28, 2, -42]} s={[20, 6, 20]} cast={false} />
    <M m={m.hill} g={cone} p={[0, 1.8, -48]} s={[24, 5, 24]} cast={false} />
    <Tower p={TOWER} m={m} banner="red" f={f} />
    <Tower p={CASTLE2} m={m} r={3} h={10} banner="purple" f={f} />
    <Banner p={[-7, 0, -4.2]} m={m} col="red" f={f} />
    <Banner p={[7, 0, -4.2]} m={m} col="blue" f={f} />
    {/* ---- spiral stair mini-set (x=40) ---- */}
    <M m={m.stoneD} g={cyl} p={[STAIR[0], 0.03, -1]} s={[5.2, 0.08, 5.2]} cast={false} />
    <mesh geometry={wallGeo} material={m.stoneWall} position={[NEWEL[0], 3, NEWEL[2]]} castShadow receiveShadow />
    <M m={m.stoneD} g={cyl} p={[NEWEL[0], 2.5, NEWEL[2]]} s={[0.35, 5, 0.35]} />
    {Array.from({length: STEPS}).map((_, k) => { const p = stepPos(k); return (
      <M key={k} m={k % 2 ? m.stone : m.stoneD} p={[p[0], p[1], p[2]]} s={[1.3, 0.18, 0.9]} r={[0, stepYaw(k), 0]} />); })}
    <Torch p={[37.23, 0, -2.6]} m={m} f={f} />
    <Torch p={[42.77, 0, -2.6]} m={m} f={f} />
    <M m={m.shaft} g={plane} p={[39.2, 3.2, -1.5]} s={[0.9, 5.5, 1]} r={[0, 0.4, 0.3]} cast={false} recv={false} />
    <WorldText text={'300 → 11'} p={[37.0, 1.6, -1.0]} w={2.2} cam={cam} bg="#8a5a30" fg="#fff6dc" />
    <M m={m.diagram} g={cyl} p={[46, 0.12, 2.5]} s={[1.3, 0.24, 1.3]} cast={false} />
    <M m={m.stoneD} p={[44.5, 0.4, 1.5]} s={[0.6, 0.8, 0.6]} />
    <M m={m.darkwood} p={[44.5, 0.92, 1.55]} s={[0.55, 0.08, 0.55]} r={[-0.5, 0, 0]} />
    <M m={m.book} g={plane} p={[44.5, 1.08, 1.55]} s={[1.5, 0.75, 1]} r={[-0.5, 0, 0]} cast={false} recv={false} />
    <M m={m.darkwood} p={[44, 0.6, -3]} s={[0.9, 1.2, 0.12]} />
    <M m={m.purple} g={plane} p={[44, 2.2, -3.3]} s={[1.2, 1.6, 1]} cast={false} />
    <M m={m.stoneD} p={[43, 0.4, 3.2]} s={[0.7, 0.8, 0.7]} />
    {props.map((q, i) => <Prop key={i} q={q} m={m} f={f} />)}
  </>); };
