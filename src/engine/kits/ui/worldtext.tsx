// ENGINE kit "ui": text that lives IN the world (time cards "HARI KE-100", depth marks "10 M", signs). Sharp canvas texture (>= 512 px wide),
// billboards around Y towards the camera unless `fixed`. Used for the infographic-in-the-world pattern (P15) from the reference shorts.
import React, {useMemo} from 'react';
import * as THREE from 'three';

const cache = new Map<string, THREE.CanvasTexture>();
export const labelTex = (text: string, bg: string, fg: string, w = 1024, h = 256, border = '#241726', radius = 0.18) => {
  const key = [text, bg, fg, w, h, border].join('|'); const hit = cache.get(key); if (hit) return hit;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  const r = h * radius; g.beginPath(); g.moveTo(r, 4); g.lineTo(w - r, 4); g.quadraticCurveTo(w - 4, 4, w - 4, r); g.lineTo(w - 4, h - r); g.quadraticCurveTo(w - 4, h - 4, w - r, h - 4); g.lineTo(r, h - 4); g.quadraticCurveTo(4, h - 4, 4, h - r); g.lineTo(4, r); g.quadraticCurveTo(4, 4, r, 4); g.closePath();
  g.fillStyle = bg; g.fill(); g.lineWidth = h * 0.045; g.strokeStyle = border; g.stroke();
  const lines = text.split('\n'); let fs = h * (lines.length > 1 ? 0.34 : 0.52);
  g.font = `900 ${fs}px "Archivo Black", "Arial Black", "DejaVu Sans", sans-serif`; while (Math.max(...lines.map((l) => g.measureText(l).width)) > w * 0.86 && fs > 12) { fs -= 2; g.font = `900 ${fs}px "Archivo Black", "Arial Black", "DejaVu Sans", sans-serif`; }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cache.set(key, t); return t;
};
const plane = new THREE.PlaneGeometry(1, 1);
export const WorldText: React.FC<{text: string; p: [number, number, number]; w?: number; bg?: string; fg?: string; cam?: THREE.Vector3; fixedYaw?: number; px?: [number, number]}> =
  ({text, p, w = 2.4, bg = '#fff3c4', fg = '#241726', cam, fixedYaw, px = [1024, 256]}) => {
    const mat = useMemo(() => new THREE.MeshBasicMaterial({map: labelTex(text, bg, fg, px[0], px[1]), transparent: true, toneMapped: false}), [text, bg, fg]);
    const yaw = fixedYaw ?? (cam ? Math.atan2(cam.x - p[0], cam.z - p[2]) : 0);
    return <mesh geometry={plane} material={mat} position={p} rotation={[0, yaw, 0]} scale={[w, w * px[1] / px[0], 1]} renderOrder={6} />;
  };
