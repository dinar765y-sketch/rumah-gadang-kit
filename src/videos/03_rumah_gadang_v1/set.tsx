// Set Rumah Gadang: halaman kampung Minang, jalan sawah, kolong rumah (macro), layar HP. Hanya lokasi aktif yang digambar.
import React from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null; kuning: string[]} = {voice: null, bed: '03/bed.mp3',
  kuning: ['rizal', 'beton', 'gempa', 'paku', 'pasak', 'roboh', 'batu', 'ditanam', 'rumah', 'gadang', 'bergoyang', 'berdiri', 'ambruk', 'retak', 'nenek', 'angku', 'tukang', 'teh']};
export const useSetData = () => null;

type V = [number, number, number];
type G = CanvasRenderingContext2D;
const toon = new Map<string, THREE.Material>(), pics = new Map<string, THREE.MeshBasicMaterial>(), maps = new Map<string, THREE.Material>();
const M = (c: string) => { let m = toon.get(c); if (!m) { m = lookToon({color: c}); toon.set(c, m); } return m; };
const canvas = (w: number, h: number, draw: (g: G) => void) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d')!; g.scale(2, 2); draw(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };   // 2x: huruf tajam saat kamera dekat
/** gambar datar (papan, poster, langit) */
const pic = (key: string, w: number, h: number, draw: (g: G) => void) => { let m = pics.get(key); if (!m) { m = new THREE.MeshBasicMaterial({map: canvas(w, h, draw), transparent: true, side: THREE.DoubleSide, fog: false, alphaTest: key === 'panah' || key === 'silang' ? 0.5 : 0}); pics.set(key, m); } return m; };
/** permukaan bertekstur yang kena cahaya (lantai, dinding) */
const surf = (key: string, rx: number, ry: number, draw: (g: G) => void) => { let m = maps.get(key); if (!m) { const t = canvas(256, 256, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); m = lookToon({map: t}); maps.set(key, m); } return m; };
const text = (g: G, s: string, x: number, y: number, size: number, c: string, w = 1000) => { g.fillStyle = c; g.font = `900 ${size}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, w); };
const sign = (s: string, bg: string, fg: string, w = 512, h = 128, size = 70) => pic(`s:${s}:${bg}:${w}x${h}`, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = '#241726'; g.strokeRect(6, 6, w - 12, h - 12); text(g, s, w / 2, h / 2 + 4, size, fg, w - 44); });
const bricks = (base: string) => (g: G) => { g.fillStyle = '#d8c9a8'; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { g.fillStyle = base; g.globalAlpha = 0.82 + ((r * 7 + i * 3 + 9) % 5) * 0.045; g.fillRect(i * 64 + (r % 2) * 32 + 2, r * 32 + 2, 60, 28); } g.globalAlpha = 1; };
const tiles = (a: string, b: string, line: string) => (g: G) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); g.strokeStyle = line; g.lineWidth = 3; g.strokeRect(x * 64, y * 64, 64, 64); } };
const planks = (base: string) => (g: G) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.06)'; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = 'rgba(30,10,0,.5)'; g.fillRect(i * 32, 0, 3, 256); } };
const stripes = (a: string, b: string) => (g: G) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 32, 0, 32, 256); } };
const speck = (base: string) => (g: G) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.2)'; g.fillRect((i * 97) % 256, (i * 57 + i * i) % 256, 3, 3); } };

const B: React.FC<{p: V; s: V; c?: string; m?: THREE.Material; r?: V}> = ({p, s, c = '#888888', m, r}) => (<mesh position={p} rotation={r} material={m ?? M(c)} castShadow receiveShadow><boxGeometry args={s} /></mesh>);
const C: React.FC<{p: V; rad: number; h: number; c: string; top?: number; r?: V}> = ({p, rad, h, c, top, r}) => (<mesh position={p} rotation={r} material={M(c)} castShadow receiveShadow><cylinderGeometry args={[top ?? rad, rad, h, 16]} /></mesh>);
const O: React.FC<{p: V; rad: number; c: string; s?: V}> = ({p, rad, c, s}) => (<mesh position={p} scale={s} material={M(c)} castShadow><sphereGeometry args={[rad, 14, 12]} /></mesh>);
const F: React.FC<{p: V; w: number; h: number; m: THREE.Material; r?: V}> = ({p, w, h, m, r}) => (<mesh position={p} rotation={r} material={m}><planeGeometry args={[w, h]} /></mesh>);
const Floor: React.FC<{x: number; z: number; w: number; d: number; m: THREE.Material; y?: number}> = ({x, z, w, d, m, y = 0}) => (<mesh position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]} material={m} receiveShadow><planeGeometry args={[w, d]} /></mesh>);


const ukir = () => surf('ukir', 3, 1.1, (g) => { g.fillStyle = '#7a1620'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#e8b84a'; g.fillStyle = '#e8b84a'; g.lineWidth = 5;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = 32 + c * 64, y = 32 + r * 64; g.beginPath(); g.arc(x, y, 18, 0.3, 4.6); g.stroke(); g.beginPath(); g.arc(x + 14, y - 10, 7, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 26, y + 24); g.quadraticCurveTo(x, y + 6, x + 26, y + 24); g.stroke(); }
  g.fillStyle = '#12100e'; g.fillRect(0, 0, 256, 7); g.fillRect(0, 249, 256, 7); });
const ijuk = () => surf('ijuk', 6, 2, (g) => { g.fillStyle = '#2b1e1a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,230,190,.16)'; g.lineWidth = 2; for (let x = 0; x < 256; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + ((x * 7) % 5) - 2, 256); g.stroke(); } });
const kayuG = () => surf('kayuG', 1, 1, planks('#7a4a28'));
const gulung = (c: string) => (g: G) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.10)'; g.fillRect((i * 53) % 256, (i * 97) % 256, 14, 6); } };

const Langit: React.FC<{x: number; sore: boolean}> = ({x, sore}) => <F p={[x, 7, -7]} w={46} h={24} m={pic('langit' + sore, 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); if (sore) { gr.addColorStop(0, '#5a6fb8'); gr.addColorStop(0.55, '#f2a35a'); gr.addColorStop(1, '#ffd89a'); } else { gr.addColorStop(0, '#3f8ed8'); gr.addColorStop(0.7, '#a8d8f4'); gr.addColorStop(1, '#e8f4fa'); }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = sore ? 'rgba(255,225,190,.8)' : 'rgba(255,255,255,.9)'; for (const [cx, cy] of [[90, 120], [250, 80], [400, 150], [330, 230]]) for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(cx + i * 16 - 32, cy - (i % 3) * 7, 15 + (i % 3) * 6, 0, 7); g.fill(); }
  g.fillStyle = sore ? '#5a4a6a' : '#5f86a8'; g.beginPath(); g.moveTo(0, 400); g.lineTo(90, 330); g.lineTo(170, 380); g.lineTo(260, 250); g.lineTo(300, 255); g.lineTo(380, 360); g.lineTo(470, 320); g.lineTo(512, 370); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
  g.fillStyle = sore ? '#4a3f5a' : '#4f7a98'; g.beginPath(); g.moveTo(0, 450); g.lineTo(120, 400); g.lineTo(230, 440); g.lineTo(350, 390); g.lineTo(512, 440); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
})} />;
const Palma: React.FC<{p: V; k?: number}> = ({p, k = 1}) => (<group position={p} scale={k}>
  <C p={[0, 1.2, 0]} rad={0.1} top={0.07} h={2.4} c="#7a5a3a" r={[0, 0, 0.08]} />
  {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[0.1 + Math.cos(i * 1.05) * 0.5, 2.45, Math.sin(i * 1.05) * 0.5]} rotation={[Math.sin(i * 1.05) * 0.5, 0, -Math.cos(i * 1.05) * 0.9 - 0.2]} material={M('#3f8a3a')} castShadow><boxGeometry args={[1.1, 0.04, 0.22]} /></mesh>)}
  <O p={[0.1, 2.35, 0]} rad={0.12} c="#6b4a2a" />
</group>);
const Pohon: React.FC<{p: V; k?: number}> = ({p, k = 1}) => (<group position={p} scale={k}><C p={[0, 0.7, 0]} rad={0.13} top={0.09} h={1.4} c="#6b4424" />
  {([[0, 1.85, 0, 0.6], [-0.45, 1.55, 0.1, 0.42], [0.45, 1.6, 0, 0.45], [0.1, 2.3, -0.1, 0.4]] as const).map(([x, y, z, r], i) => <O key={i} p={[x, y, z]} rad={r} c={i % 2 ? '#3f7a3a' : '#4f9040'} />)}</group>);
/** tanduk atap (gonjong): busur dari balok-balok kecil yang menipis ke ujung */
const Horn: React.FC<{p: V; dir: number; k: number}> = ({p, dir, k}) => (<group position={p} scale={[dir * k, k, k]}>
  {Array.from({length: 7}, (_, i) => { const th = i * 0.27, R = 2.0; return <B key={i} p={[R * (1 - Math.cos(th)), R * Math.sin(th) + 0.1, 0]} s={[0.34 * (1 - i / 8.5), 0.46, 1.7 * (1 - i / 16)]} c={i > 4 ? '#c8a038' : '#2b1e1a'} r={[0, 0, -th]} />; })}
</group>);
const Rangkiang: React.FC<{p: V}> = ({p}) => (<group position={p}>
  {[[-0.55, -0.4], [0.55, -0.4], [-0.55, 0.4], [0.55, 0.4]].map(([x, z], i) => <C key={i} p={[x, 0.55, z]} rad={0.07} h={1.1} c="#6b4424" />)}
  <B p={[0, 1.4, 0]} s={[1.5, 0.8, 1.1]} m={kayuG()} /><B p={[0, 2.0, 0.28]} s={[1.9, 0.1, 0.8]} r={[0.5, 0, 0]} m={ijuk()} /><B p={[0, 2.0, -0.28]} s={[1.9, 0.1, 0.8]} r={[-0.5, 0, 0]} m={ijuk()} />
  <Horn p={[-0.9, 2.3, 0]} dir={-1} k={0.36} /><Horn p={[0.9, 2.3, 0]} dir={1} k={0.36} />
</group>);

const RumahGadang: React.FC<{st: Stage}> = ({st}) => {
  const sw = st.goyang * Math.sin(st.f * 0.55) * 0.03, sl = st.goyang * Math.sin(st.f * 0.37 + 1) * 0.045 + st.geser * 0.09;
  return (<>
    {Array.from({length: 18}, (_, i) => <C key={i} p={[-3.0 + (i % 6) * 1.2, 0.06, 6.2 - Math.floor(i / 6) * 1.2]} rad={0.24} h={0.12} c="#8a867e" />)}
    {st.geser > 0.15 && <F p={[-0.6, 0.128, 6.2]} w={0.5} h={0.5} r={[-Math.PI / 2, 0, 0]} m={pic('noda', 128, 128, (g) => { g.fillStyle = '#2a1f14'; g.beginPath(); g.arc(64, 64, 46, 0, 7); g.fill(); })} />}
    <group position={[sl, 0, 5.0]} rotation={[0, 0, sw]}>
      {Array.from({length: 18}, (_, i) => { const x = -3.0 + (i % 6) * 1.2; return <C key={i} p={[x, 0.7, 1.2 - Math.floor(i / 6) * 1.2]} rad={0.085} top={0.125} h={1.3} c="#5a3a1f" r={[0, 0, -x * 0.01]} />; })}
      <B p={[0, 1.38, 0]} s={[6.9, 0.14, 3.1]} m={kayuG()} />
      <B p={[0, 2.2, 1.45]} s={[6.6, 1.7, 0.12]} m={ukir()} />
      {[-2.4, -0.8, 0.8, 2.4].map((x) => <group key={x}><B p={[x, 2.25, 1.54]} s={[0.86, 0.96, 0.05]} c="#e8b84a" /><B p={[x, 2.25, 1.57]} s={[0.66, 0.76, 0.05]} c="#1a1210" /></group>)}
      <B p={[0, 2.2, -1.45]} s={[6.6, 1.7, 0.12]} m={surf('dindingB', 3, 1, planks('#6b3f22'))} /><B p={[-3.3, 2.2, 0]} s={[0.12, 1.7, 3.0]} m={surf('dindingB', 3, 1, planks('#6b3f22'))} /><B p={[3.3, 2.2, 0]} s={[0.12, 1.7, 3.0]} m={surf('dindingB', 3, 1, planks('#6b3f22'))} />
      {[0, 1, 2, 3, 4].map((i) => <B key={i} p={[0, 0.28 + i * 0.22, 2.55 - i * 0.22]} s={[1.3, 0.09, 0.42]} c="#8a5a32" />)}
      <B p={[0, 3.55, 1.1]} s={[7.6, 0.14, 2.7]} r={[0.5, 0, 0]} m={ijuk()} /><B p={[0, 3.55, -1.1]} s={[7.6, 0.14, 2.7]} r={[-0.5, 0, 0]} m={ijuk()} /><B p={[0, 4.12, 0]} s={[7.6, 0.18, 0.4]} c="#2b1e1a" />
      <B p={[0, 3.02, 2.18]} s={[7.5, 0.12, 0.16]} c="#e8b84a" />
      {[-3.4, -1.15, 1.15, 3.4].map((x, i) => <Horn key={x} p={[x - (i < 2 ? 0 : 0), 4.12, 0]} dir={i < 2 ? -1 : 1} k={i === 0 || i === 3 ? 1.1 : 0.82} />)}
    </group>
  </>);
};

const Beton: React.FC<{u: number; retak: number}> = ({u, retak}) => {
  const e = u * u, wall = surf('beton', 2, 2, speck('#cfcfc8'));
  const win = (x: number, y: number) => <group key={`${x}${y}`}><B p={[x, y, 0.13]} s={[0.9, 0.9, 0.05]} c="#6a6a64" /><B p={[x, y, 0.16]} s={[0.74, 0.74, 0.05]} c="#7fb4d0" /></group>;
  return (<group position={[6.4, 0, 5.2]}>
    <B p={[0, 0.1, 0]} s={[3.9, 0.2, 2.9]} c="#8a8a84" />
    <group position={[0, 0.2, 1.3]} rotation={[e * 1.25, 0, 0]} scale={[1, 1 - 0.62 * e, 1]}>
      <B p={[0, 1.5, 0]} s={[3.6, 3.0, 0.22]} m={wall} />{win(-1.0, 2.1)}{win(1.0, 2.1)}{win(1.0, 0.95)}<B p={[-0.9, 0.85, 0.13]} s={[0.9, 1.5, 0.05]} c="#6b3f22" />
      <F p={[0, 1.5, 0.125]} w={3.4} h={2.9} m={pic('retak' + retak, 512, 512, (g) => { g.strokeStyle = '#2a2622'; g.lineCap = 'round'; const L = [[[250, 20], [270, 90], [240, 150], [275, 210]], [[240, 150], [180, 180], [150, 250]], [[275, 210], [330, 250], [320, 330]], [[150, 250], [120, 330], [90, 420]], [[320, 330], [370, 400], [350, 480]], [[270, 90], [340, 110], [400, 170]]];
        L.forEach((p, i) => { if (i >= retak * 2) return; g.lineWidth = 11 - i; g.beginPath(); p.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }); })} />
    </group>
    <group position={[-1.8, 0.2, 0]} rotation={[0, 0, e * 1.15]} scale={[1, 1 - 0.5 * e, 1]}><B p={[0, 1.5, 0]} s={[0.22, 3.0, 2.6]} m={wall} /></group>
    <group position={[1.8, 0.2, 0]} rotation={[0, 0, -e * 1.15]} scale={[1, 1 - 0.5 * e, 1]}><B p={[0, 1.5, 0]} s={[0.22, 3.0, 2.6]} m={wall} /></group>
    <group position={[0, 0.2, -1.3]} rotation={[-e * 0.9, 0, 0]} scale={[1, 1 - 0.5 * e, 1]}><B p={[0, 1.5, 0]} s={[3.6, 3.0, 0.22]} m={wall} /></group>
    <group position={[0, 3.35 - e * 3.0, 0]} rotation={[e * 0.3, 0, e * 0.2]}><B p={[0, 0, 0]} s={[4.1, 0.26, 3.1]} c="#a6a6a0" />{[-1.6, -0.5, 0.6, 1.6].map((x) => <C key={x} p={[x, 0.45, 0.4]} rad={0.03} h={0.7} c="#7a4a2a" />)}</group>
    {u > 0.5 && [[-1.2, 1.0, 0.9, 0.6, 0.5, 0.3], [0.6, 1.5, 1.2, 0.8, 0.5, 1.1], [1.4, 0.6, 0.8, 0.5, 0.4, 2.0], [-0.2, 0.3, 1.6, 0.7, 0.6, 0.4], [-1.6, -0.6, 0.7, 0.5, 0.45, 1.4], [0.8, -0.4, 1.0, 0.6, 0.5, 2.6], [0.1, 1.8, 0.6, 0.45, 0.4, 0.9]].map(([x, z, w, h, d, r], i) => <B key={i} p={[x, 0.2 + h / 2 * Math.min(1, (u - 0.5) * 2.4), z]} s={[w, h * Math.min(1, (u - 0.5) * 2.4), d]} r={[0.1, r, 0.15]} c={i % 2 ? '#b8b8b0' : '#9a9a94'} />)}
  </group>);
};

const Halaman: React.FC<{st: Stage}> = ({st}) => (<>
  <Langit x={0} sore={st.sore} />
  <Floor x={0} z={4} w={60} d={40} m={surf('rumput', 14, 9, speck('#5f9a3c'))} />
  <Floor x={0} z={8.1} w={14} d={3.4} y={0.004} m={surf('tanah', 6, 1.6, speck('#b89868'))} />
  {[[2.2, 1.2], [1.0, 2.0], [0.0, 3.0]].map(([z, h], i) => <B key={i} p={[0, h / 2 - 0.1, -2 + z]} s={[44, h, 3.4]} m={surf('teras' + i, 14, 1, (g) => { g.fillStyle = i % 2 ? '#4f9a40' : '#62a84a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(30,80,30,.45)'; g.lineWidth = 3; for (let x = 0; x < 256; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } })} />)}
  <Palma p={[-8, 0, 4.4]} k={1.1} /><Palma p={[-6.5, 0, 3.4]} /><Palma p={[9.8, 0, 3.6]} k={1.05} /><Palma p={[11, 0, 4.8]} /><Pohon p={[-9, 0, 6.2]} /><Pohon p={[10.2, 0, 7.0]} k={0.9} />
  <Rangkiang p={[-5.6, 0, 5.4]} />
  <RumahGadang st={st} />
  <Beton u={st.u} retak={st.retak} />
  {/* bangku, meja teh */}
  <B p={[-1.6, 0.4, 7.0]} s={[0.9, 0.07, 0.38]} c="#8a5a32" />{[-0.38, 0.38].map((x) => <B key={x} p={[-1.6 + x, 0.2, 7.0]} s={[0.07, 0.4, 0.3]} c="#4a2418" />)}
  <B p={[-0.85, 0.3, 7.05]} s={[0.4, 0.05, 0.4]} c="#8a5a32" /><C p={[-0.85, 0.15, 7.05]} rad={0.05} h={0.3} c="#4a2418" />
  {!st.cangkir && <C p={[-0.85, 0.37, 7.05]} rad={0.05} top={0.06} h={0.1} c="#f4f4f4" />}
  {/* papan proyek */}
  <C p={[4.0, 0.6, 7.3]} rad={0.04} h={1.2} c="#6b4424" /><C p={[4.9, 0.6, 7.3]} rad={0.04} h={1.2} c="#6b4424" />
  <F p={[4.45, 1.15, 7.34]} w={1.0} h={0.56} m={pic('papan', 512, 288, (g) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#241726'; g.lineWidth = 12; g.strokeRect(6, 6, 500, 276); text(g, 'RUMAH BETON', 256, 90, 76, '#241726', 470); text(g, 'RIZAL', 256, 170, 70, '#c8432a', 470); text(g, 'SELESAI!', 256, 236, 56, '#241726', 470); })} />
</>);

const Sawah: React.FC = () => (<group position={[30, 0, 0]}>
  <Langit x={0} sore />
  <Floor x={0} z={4} w={60} d={40} m={surf('rumput', 14, 9, speck('#5f9a3c'))} />
  <Floor x={0} z={7.6} w={40} d={1.6} y={0.004} m={surf('tanah', 10, 1, speck('#b89868'))} />
  {[0, 1, 2, 3].map((i) => <B key={i} p={[0, 0.3 + i * 0.28, 3.0 - i * 1.5]} s={[44, 0.6 + i * 0.5, 1.7]} m={surf('teras' + (i % 2), 14, 1, (g) => { g.fillStyle = i % 2 ? '#4f9a40' : '#62a84a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(30,80,30,.45)'; g.lineWidth = 3; for (let x = 0; x < 256; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } })} />)}
  {[-9, -5, -1, 3, 7, 11].map((x, i) => <Palma key={x} p={[x, 0, 5.2 + (i % 2) * 0.4]} k={1 + (i % 3) * 0.1} />)}
  <Rangkiang p={[8.5, 0, 5.6]} /><Pohon p={[-7, 0, 6.0]} />
  {[-3, -2.2, -1.4].map((x) => <C key={x} p={[x, 0.2, 8.6]} rad={0.02} h={0.9} c="#7a5a3a" />)}
</group>);

const Kolong: React.FC<{st: Stage}> = ({st}) => {
  const sh = st.geser * 0.09 + st.goyang * Math.sin(st.f * 0.9) * 0.03;
  return (<group position={[-30, 0, 0]}>
    <F p={[0, 1.6, 4.4]} w={20} h={6} m={pic('kolongLatar', 64, 64, (g) => { g.fillStyle = '#2a2018'; g.fillRect(0, 0, 64, 64); })} />
    <Floor x={0} z={6.5} w={20} d={9} m={surf('debu', 8, 4, speck('#8a7050'))} />
    <B p={[0, 1.5, 6.0]} s={[14, 0.16, 5.0]} m={surf('kolongKayu', 5, 2, planks('#4a2f18'))} />
    {[-1.6, 0, 1.6].map((x, i) => <group key={x}><C p={[x, 0.06, 6.0]} rad={0.34} h={0.14} c="#8a867e" />
      <C p={[x + (i === 1 ? sh : 0), 0.82, 6.0]} rad={0.13} top={0.17} h={1.5} c="#5a3a1f" /></group>)}
    <F p={[0, 0.136, 6.0]} w={0.74} h={0.74} r={[-Math.PI / 2, 0, 0]} m={pic('noda2', 128, 128, (g) => { g.fillStyle = st.geser > 0.15 ? '#2a1f14' : 'rgba(0,0,0,0)'; g.beginPath(); g.arc(64, 64, 44, 0, 7); g.fill(); })} />
    <B p={[0.8, 1.05, 6.0]} s={[3.6, 0.2, 0.22]} c="#6b4424" /><C p={[0.0 + sh * 0.3, 1.05, 6.0]} rad={0.04} h={0.5} c="#e8c898" r={[Math.PI / 2, 0, 0]} />
    <C p={[1.6, 1.05, 5.9]} rad={0.045} h={0.55} c="#e8c898" r={[Math.PI / 2, 0, 0]} />
  </group>);
};

const Serambi: React.FC<{st: Stage}> = ({st}) => { const sw = st.goyang * Math.sin(st.f * 0.55), pg = st.goyang * Math.sin(st.f * 0.9) * 0.012; return (<group position={[-90, 0, 0]}>
  <Floor x={0} z={6.5} w={12} d={7} m={surf('lantaiRumah', 6, 3.5, planks('#8a5a32'))} />
  <B p={[0, 1.8, 3.4]} s={[12, 3.6, 0.2]} m={ukir()} /><B p={[-6, 1.8, 6.5]} s={[0.2, 3.6, 7]} m={surf('dindingB', 3, 1, planks('#6b3f22'))} /><B p={[6, 1.8, 6.5]} s={[0.2, 3.6, 7]} m={surf('dindingB', 3, 1, planks('#6b3f22'))} />
  <B p={[0, 3.6, 6.5]} s={[12, 0.2, 7]} m={ijuk()} />{[-4, -2, 0, 2, 4].map((x) => <B key={x} p={[x, 3.4, 6.5]} s={[0.18, 0.2, 7]} c="#4a2f18" />)}
  <B p={[-3.2, 1.9, 3.28]} s={[1.3, 1.5, 0.05]} c="#e8f0d8" /><B p={[-3.2, 1.9, 3.3]} s={[1.5, 1.7, 0.03]} c="#e8b84a" />
  {[-1.2, 1.4].map((x) => <F key={x} p={[x, 2.2, 3.29]} w={0.9} h={1.9} m={pic('songketKain' + x, 128, 256, (g) => { g.fillStyle = '#6a1620'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#e8b84a'; for (let y = 14; y < 256; y += 30) { g.fillRect(0, y, 128, 4); for (let xx = 12; xx < 128; xx += 26) { g.beginPath(); g.moveTo(xx, y + 8); g.lineTo(xx + 7, y + 17); g.lineTo(xx, y + 26); g.lineTo(xx - 7, y + 17); g.closePath(); g.fill(); } } })} />)}
  <B p={[0, 0.02, 5.4]} s={[4.4, 0.03, 2.4]} c="#c8432a" />
  {/* tiang utama + balok + pasak */}
  <C p={[1.0, 1.7, 5.6]} rad={0.2} top={0.24} h={3.4} c="#5a3a1f" />
  <B p={[1.0, 1.9, 5.6]} s={[3.4, 0.28, 0.3]} c="#6b4424" />
  <C p={[1.0 + pg, 1.9, 5.43]} rad={0.05} h={0.5} c="#e8c898" r={[Math.PI / 2, 0, 0]} /><C p={[1.0 + pg, 1.9, 5.78]} rad={0.05} h={0.2} c="#e8c898" r={[Math.PI / 2, 0, 0]} />
  {/* lampu gantung berayun */}
  <group position={[-0.7, 3.5, 5.2]} rotation={[0, 0, sw * 0.14]}><C p={[0, -0.45, 0]} rad={0.01} h={0.9} c="#241726" /><O p={[0, -1.0, 0]} rad={0.14} c="#ffd27a" /><C p={[0, -0.86, 0]} rad={0.06} top={0.1} h={0.1} c="#c8a038" /></group>
  <C p={[-1.2, 0.14, 6.4]} rad={0.2} top={0.24} h={0.28} c="#b85a32" /><B p={[-1.9, 0.18, 6.2]} s={[0.5, 0.05, 0.4]} c="#8a5a32" />
</group>); };

const Layar: React.FC<{st: Stage}> = ({st}) => { const j = st.goyang * 0.03 * Math.sin(st.f * 1.7); return (<group position={[-60 + j, j * 0.6, 6]}>
  <F p={[0, 1.3, -0.05]} w={12} h={14} m={sign(' ', '#0c2238', '#0c2238', 64, 64, 10)} />
  <B p={[0, 1.3, -0.012]} s={[1.08, 2.06, 0.05]} c="#16181e" />
  <F p={[0, 1.3, 0.02]} w={0.98} h={1.9} m={pic('hpgempa', 540, 1046, (g) => {
    g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 540, 1046); g.fillStyle = '#c8321f'; g.fillRect(0, 0, 540, 150);
    text(g, 'PERINGATAN', 270, 50, 62, '#fff', 480); text(g, 'GEMPA BUMI', 270, 112, 62, '#fff', 480);
    g.fillStyle = '#ffd52e'; g.strokeStyle = '#241726'; g.lineWidth = 12; g.beginPath(); g.moveTo(270, 190); g.lineTo(380, 370); g.lineTo(160, 370); g.closePath(); g.fill(); g.stroke(); text(g, '!', 270, 322, 110, '#241726', 70);
    text(g, 'Guncangan terasa di', 270, 440, 42, '#241726', 480); text(g, 'Sumatra Barat', 270, 505, 60, '#c8321f', 480); text(g, 'Segera keluar dari', 270, 600, 40, '#241726', 480); text(g, 'bangunan', 270, 650, 40, '#241726', 480);
    g.fillStyle = '#241726'; g.beginPath(); g.roundRect(150, 870, 240, 70, 35); g.fill(); text(g, '16.42', 270, 907, 40, '#fff', 200);
  })} />
</group>); };

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st}) => (<>
  {st.lokasi === 'halaman' && <Halaman st={st} />}{st.lokasi === 'sawah' && <Sawah />}{st.lokasi === 'kolong' && <Kolong st={st} />}{st.lokasi === 'layar' && <Layar st={st} />}{st.lokasi === 'serambi' && <Serambi st={st} />}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => {
  const fx = st.people.map((p, i) => ({p, q: charPts(p, f, cam, vel[i]), v: vel[i]}));
  const nenek = fx.find((e) => e.p.who === 'nenek'), tukang = fx.find((e) => e.p.who === 'tukang');
  return (<>
    {st.debu > 0 && st.lokasi === 'halaman' && Array.from({length: 26}, (_, k) => { const t = ((st.f * 0.012) + k / 26) % 1, a = k * 1.9;
      return <O key={`db${k}`} p={[6.4 + Math.cos(a) * (0.6 + 2.2 * t), 0.25 + t * 2.3 + (k % 3) * 0.2, 6.2 + Math.sin(a) * (0.5 + 1.2 * t)]} rad={(0.16 + (k % 4) * 0.07) * (0.5 + t) * st.debu} c={k % 3 ? '#e6dfcf' : '#d3c9b6'} />; })}
    {fx.filter((e) => e.p.act === 'walk' || e.p.act === 'angkut').map((e, i) => [0, 1, 2].map((k) => { const t = ((f * 0.06) + k / 3) % 1, d = e.v ? new THREE.Vector3(e.v.x, 0, e.v.z).normalize() : new THREE.Vector3(0, 0, 1); return <O key={`d${i}${k}`} p={[e.p.p[0] - d.x * (0.12 + 0.32 * t), 0.05 + 0.1 * t, e.p.p[2] - d.z * (0.12 + 0.32 * t)]} rad={0.02 + 0.07 * (1 - Math.abs(t - 0.35))} c="#d8c9a4" />; }))}
    {st.cangkir && nenek && <group position={[nenek.q.handL.x, nenek.q.handL.y + 0.02, nenek.q.handL.z + 0.08]}><C p={[0, 0, 0]} rad={0.05} top={0.06} h={0.1} c="#f4f4f4" /><O p={[0, 0.045, 0]} rad={0.045} s={[1, 0.3, 1]} c="#b8742a" /></group>}
    {st.cangkir2 && nenek && <group position={[nenek.q.handR.x, nenek.q.handR.y + 0.02, nenek.q.handR.z + 0.08]}><C p={[0, 0, 0]} rad={0.055} top={0.065} h={0.11} c="#f4f4f4" /><O p={[0, 0.05, 0]} rad={0.05} s={[1, 0.3, 1]} c="#b8742a" /></group>}
    {st.pasak && tukang && <C p={[tukang.q.handR.x, tukang.q.handR.y, tukang.q.handR.z + 0.1]} rad={0.035} h={0.34} c="#e8c898" r={[0, 0, Math.PI / 2 - 0.3]} />}
    {st.paku && tukang && <group position={[tukang.q.handL.x, tukang.q.handL.y, tukang.q.handL.z + 0.1]} rotation={[0, 0, 0.4]}><C p={[0, 0, 0]} rad={0.012} h={0.2} c="#aab0bc" /><C p={[0, 0.1, 0]} rad={0.035} h={0.015} c="#aab0bc" /></group>}
  </>);
};
