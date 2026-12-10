// Set v2: lima lokasi penuh detail. Hanya lokasi aktif yang digambar.
import React from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null; kuning: string[]} = {voice: null, bed: '02/bed.mp3',
  kuning: ['juragan', 'tini', 'ujang', 'lima', 'kilo', 'pas', 'sah', 'dua', 'belas', 'empat', 'kamis', 'kempes', 'ganjalan', 'posyandu', 'polisi', 'anaknya', 'dicopot', 'belum']};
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

const Sack: React.FC<{p: V; h?: number; k?: number; name?: boolean}> = ({p, h = 0.42, k = 1, name}) => (<group position={p} scale={k}>
  <C p={[0, h / 2, 0]} rad={0.23} top={0.19} h={h} c="#d9c49a" /><O p={[0, h, 0]} rad={0.19} s={[1, 0.35, 1]} c="#d9c49a" /><C p={[0, h + 0.09, 0]} rad={0.05} top={0.1} h={0.08} c="#cdb584" /><C p={[0, h + 0.06, 0]} rad={0.062} h={0.025} c="#8a4a22" />
  <F p={[0, h / 2, 0.235]} w={0.3} h={0.15} m={name ? sign('BERAS 5 kg', '#f4ead6', '#8a4a22', 384, 192, 60) : sign('PANDAN WANGI', '#e8d8b0', '#2f6f73', 384, 192, 48)} />
</group>);
const Bin: React.FC<{p: V; price: string}> = ({p, price}) => (<group position={p}>
  <B p={[0, 0.22, 0]} s={[0.52, 0.44, 0.45]} m={surf('kayu', 1, 1, planks('#8a5a32'))} /><O p={[0, 0.44, 0]} rad={0.23} s={[1, 0.5, 0.85]} c="#f4efe0" />
  <F p={[0, 0.25, 0.232]} w={0.36} h={0.14} m={sign(price, '#fff3c8', '#c8432a', 320, 128, 58)} />
</group>);
const Tree: React.FC<{p: V; k?: number}> = ({p, k = 1}) => (<group position={p} scale={k}>
  <C p={[0, 0.7, 0]} rad={0.13} top={0.09} h={1.4} c="#6b4424" />
  {([[0, 1.85, 0, 0.6], [-0.45, 1.55, 0.1, 0.42], [0.45, 1.6, 0, 0.45], [0.1, 2.3, -0.1, 0.4]] as const).map(([x, y, z, r], i) => <O key={i} p={[x, y, z]} rad={r} c={i % 2 ? '#3f7a3a' : '#4f9040'} />)}
</group>);
const Motor: React.FC<{p: V; c: string; ry?: number}> = ({p, c, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[-0.45, 0.45].map((x) => <group key={x}><mesh position={[x, 0.22, 0]} material={M('#241726')} castShadow><torusGeometry args={[0.17, 0.055, 10, 20]} /></mesh><C p={[x, 0.22, 0]} rad={0.06} h={0.07} c="#aab0bc" r={[Math.PI / 2, 0, 0]} /></group>)}
  <B p={[-0.08, 0.4, 0]} s={[0.62, 0.22, 0.2]} c={c} /><B p={[-0.2, 0.56, 0]} s={[0.46, 0.09, 0.2]} c="#241726" /><B p={[0.36, 0.55, 0]} s={[0.14, 0.45, 0.2]} c={c} r={[0, 0, -0.25]} />
  <C p={[0.44, 0.85, 0]} rad={0.022} h={0.42} c="#241726" r={[Math.PI / 2, 0, 0]} /><O p={[0.47, 0.74, 0]} rad={0.07} c="#f4e6a0" />
</group>);
const Pole: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C p={[0, 2, 0]} rad={0.07} h={4} c="#8a8f9c" /><B p={[0, 3.7, 0]} s={[0.8, 0.07, 0.07]} c="#6b5240" />
  {[3.6, 3.35].map((y) => <B key={y} p={[0, y, 0]} s={[12, 0.012, 0.012]} c="#241726" />)}
</group>);
const Sky: React.FC<{x: number; z?: number}> = ({x, z = 0}) => <F p={[x, 7, z]} w={34} h={20} m={pic('sky', 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3f8ed8'); gr.addColorStop(0.75, '#a8d8f4'); gr.addColorStop(1, '#e8f4fa'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = 'rgba(255,255,255,.92)'; for (const [cx, cy] of [[70, 250], [210, 180], [330, 290], [440, 215], [260, 350], [130, 330]]) for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(cx + i * 15 - 38, cy - (i % 3) * 8, 15 + (i % 3) * 5, 0, 7); g.fill(); }
})} />;
const Ruko: React.FC<{x: number; z: number; wall: string; name: string; sc: string}> = ({x, z, wall, name, sc}) => (<group position={[x, 0, z]}>
  <B p={[0, 1.6, 0]} s={[2.8, 3.2, 0.2]} m={surf('ruko' + wall, 2, 2, bricks(wall))} /><B p={[0, 3.3, 0.1]} s={[3.0, 0.18, 0.4]} c="#8a4a32" />
  <F p={[0, 2.15, 0.12]} w={2.0} h={0.45} m={sign(name, sc, '#ffffff')} />
  <B p={[-0.6, 0.75, 0.11]} s={[0.8, 1.5, 0.04]} c="#4a2f22" /><B p={[0.6, 1.2, 0.11]} s={[0.9, 0.7, 0.04]} c="#7fb4d0" />{[0.35, 0.6, 0.85].map((v) => <B key={v} p={[v, 1.2, 0.14]} s={[0.03, 0.7, 0.02]} c="#f4ead6" />)}
</group>);
const Clock: React.FC<{p: V}> = ({p}) => <mesh position={p} material={pic('jam', 256, 256, (g) => { g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 16; g.strokeStyle = '#241726'; g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 48); g.moveTo(128, 128); g.lineTo(186, 150); g.stroke(); })}><circleGeometry args={[0.18, 28]} /></mesh>;

const dialFace = () => pic('dial', 512, 512, (g) => {
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#241726'; g.stroke();
  for (let v = 0; v <= 25; v++) { const a = (-135 + v / 25 * 270) * Math.PI / 180, big = v % 5 === 0, r = big ? 196 : 214;
    g.lineWidth = big ? 10 : 4; g.beginPath(); g.moveTo(256 + r * Math.sin(a), 256 - r * Math.cos(a)); g.lineTo(256 + 232 * Math.sin(a), 256 - 232 * Math.cos(a)); g.stroke(); if (big) text(g, String(v), 256 + 150 * Math.sin(a), 256 - 150 * Math.cos(a), 58, '#241726'); }
});

const Toko: React.FC<{st: Stage}> = ({st}) => {
  const kayu = surf('kayu', 1, 1, planks('#8a5a32'));
  return (<>
    <Sky x={0} z={-1} />
    <Floor x={0} z={6.6} w={20} d={5.4} m={surf('ubin', 12, 3.4, tiles('#a89c8a', '#bcae98', '#7a6e60'))} />
    <Floor x={0} z={13} w={20} d={7.4} m={surf('aspal', 8, 3, speck('#54545e'))} />
    <B p={[0, 0.04, 9.35]} s={[20, 0.08, 0.14]} c="#e0d8c0" />{[-4, -2, 0, 2, 4].map((x) => <Floor key={x} x={x} z={11.2} w={0.9} d={0.12} y={0.004} m={M('#f4ead6')} />)}
    <Ruko x={-4.7} z={5.0} wall="#c8663a" name="WARUNG BAKSO" sc="#c8432a" /><Ruko x={4.7} z={5.0} wall="#5a8a7a" name="PULSA & KUOTA" sc="#2c5a9a" />
    {/* bangunan toko */}
    <B p={[0, 1.4, 5.28]} s={[6.2, 2.8, 0.2]} m={surf('dinding', 4, 2, bricks('#b8854f'))} />
    {[-3.1, 3.1].map((x) => <B key={x} p={[x, 1.45, 5.7]} s={[0.18, 2.9, 0.18]} m={kayu} />)}
    <B p={[0, 2.95, 5.85]} s={[6.6, 0.09, 1.25]} r={[0.2, 0, 0]} m={surf('tenda', 6, 1, stripes('#c8432a', '#f4ead6'))} />
    <F p={[0, 2.42, 5.62]} w={2.7} h={0.52} m={sign('TOKO BERAS MAKMUR', '#f2b234', '#241726', 768, 148, 62)} />
    {[0.72, 1.52].map((y) => <group key={y}><B p={[0, y, 5.48]} s={[6, 0.06, 0.24]} m={kayu} />
      {[-2.75, -2.25, -1.75, -1.25, -0.75, 0.75, 1.25, 1.75, 2.25, 2.75].map((x, i) => i % 3 === (y > 1 ? 1 : 2)
        ? <group key={x}>{[-0.1, 0.1].map((d) => <group key={d}><C p={[x + d, y + 0.17, 5.5]} rad={0.085} h={0.26} c={d < 0 ? '#e8a830' : '#4f9a8c'} /><C p={[x + d, y + 0.33, 5.5]} rad={0.05} h={0.05} c="#c8432a" /></group>)}</group>
        : <Sack key={x} p={[x, y + 0.03, 5.52]} h={0.36} k={0.9} />)}</group>)}
    <F p={[0.75, 2.06, 5.42]} w={0.9} h={0.25} m={sign('5 KG PAS!', '#fff3c8', '#c8432a', 384, 112)} />
    <F p={[-0.8, 2.06, 5.42]} w={0.85} h={0.25} m={sign('TERIMA BON', '#e8f0e0', '#2f6f73', 384, 112, 54)} />
    <Clock p={[-1.75, 2.12, 5.43]} />
    {[-1.9, 1.9].map((x) => <group key={x}><B p={[x, 2.7, 6.1]} s={[0.012, 0.3, 0.012]} c="#241726" /><O p={[x, 2.5, 6.1]} rad={0.07} c="#ffe39a" /></group>)}
    <Sack p={[-1.45, 0, 5.95]} h={0.5} /><Sack p={[-1.0, 0, 5.9]} h={0.42} /><Sack p={[-1.22, 0.55, 5.9]} h={0.34} />
    <Bin p={[1.45, 0, 6.05]} price="Rp14.000/kg" /><Bin p={[2.05, 0, 6.1]} price="Rp12.500/kg" />
    <Motor p={[-2.75, 0, 6.2]} c="#2c6ac0" ry={0.35} /><Motor p={[2.85, 0, 6.5]} c="#c8432a" ry={Math.PI - 0.4} />
    <Tree p={[-3.65, 0, 5.8]} /><Tree p={[3.7, 0, 5.7]} k={0.9} /><Pole p={[3.3, 0, 6.0]} />
    {/* beras tercecer */}
    {Array.from({length: 40}, (_, i) => <B key={i} p={[((i * 0.733) % 3.4) - 1.7, 0.008, 7.5 + ((i * 0.377) % 1.3)]} s={[0.028, 0.01, 0.014]} c="#f4efe0" r={[0, i, 0]} />)}
    {/* timbangan */}
    <B p={[0, 0.21, 6.98]} s={[0.9, 0.06, 0.56]} m={kayu} />{[-0.4, 0.4].map((x) => [6.76, 7.2].map((z) => <B key={`${x}${z}`} p={[x, 0.09, z]} s={[0.07, 0.18, 0.07]} c="#4a2418" />))}
    <B p={[0, 0.27, 6.98]} s={[0.82, 0.06, 0.58]} c="#8f97a8" />
    <B p={[0, 0.7, 6.62]} s={[0.09, 0.86, 0.06]} c="#c8432a" /><C p={[0, 1.38, 6.62]} rad={0.37} h={0.07} c="#c8432a" r={[Math.PI / 2, 0, 0]} />
    <mesh position={[0, 1.38, 6.662]} material={dialFace()}><circleGeometry args={[0.335, 40]} /></mesh>
    <mesh position={[0, 1.38, 6.7]} material={pic('kaca', 256, 256, (g) => { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(128, 128, 96, 3.4, 4.4); g.stroke(); g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 96, 4.6, 4.9); g.stroke(); })}><circleGeometry args={[0.335, 40]} /></mesh>
    {[[-0.3, 1.68], [0.3, 1.68], [-0.3, 1.08], [0.3, 1.08]].map(([x, y], i) => <O key={i} p={[x, y, 6.665]} rad={0.022} c="#aab0bc" />)}
    <group position={[0, 1.38, 6.675]} rotation={[0, 0, (135 - st.jarum / 25 * 270) * Math.PI / 180]}><B p={[0, 0.12, 0]} s={[0.024, 0.26, 0.006]} c="#c8432a" /></group>
    <O p={[0, 1.38, 6.69]} rad={0.033} c="#241726" />
    <F p={[0, 1.88, 6.7]} w={0.42} h={0.15} m={sign(`${Math.round(st.jarum)} kg`, '#ffffff', '#241726', 384, 136, 82)} />
    {st.stiker && <F p={[0.25, 1.12, 6.71]} w={0.26} h={0.13} r={[0, 0, -0.25]} m={sign('SAH', '#2f8a5a', '#ffffff', 256, 128, 84)} />}
    {st.karung && <Sack p={[0, 0.3, 6.98]} h={0.34} name />}
    {st.batu && <group position={[0, 0.3, 7.02]}><C p={[0, 0.12, 0]} rad={0.14} top={0.12} h={0.24} c="#5a5f6e" /><C p={[0, 0.28, 0]} rad={0.04} h={0.08} c="#5a5f6e" /><F p={[0, 0.12, 0.145]} w={0.18} h={0.09} m={sign('5 kg', '#f2b234', '#241726', 256, 128, 80)} /></group>}
    {st.ganjal && <group position={st.ganjal}><B p={[0, 0, 0]} s={[0.17, 0.1, 0.13]} c="#e82a2a" r={[0, 0, 0.22]} /></group>}
    {st.panah && <F p={[0.24, 0.52, 7.3]} w={0.42} h={0.46} m={pic('panah', 256, 288, (g) => { g.fillStyle = '#ffe02a'; g.strokeStyle = '#241726'; g.lineWidth = 12; g.beginPath(); for (const [x, y] of [[88, 96], [168, 96], [168, 190], [220, 190], [128, 280], [36, 190], [88, 190]]) g.lineTo(x, y); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c8432a'; g.fillRect(6, 6, 244, 76); text(g, 'GANJAL!', 128, 48, 52, '#fff', 224); })} />}
    {st.spanduk && !st.judul && <F p={[0, 2.14, 6.5]} w={1.7} h={0.28} m={sign('GANTI BERAS DI SINI', '#c8432a', '#ffffff', 768, 136, 58)} />}
  </>);
};

const Kantor: React.FC = () => (<group position={[-20, 0, 0]}>
  <Floor x={0} z={7.8} w={9} d={5} m={surf('lantaiKantor', 6, 3, tiles('#7a2f2a', '#a8523a', '#4a1f1a'))} />
  <B p={[0, 1.7, 5.28]} s={[7, 3.4, 0.2]} m={surf('wallpaper', 7, 1, stripes('#3f6a5a', '#4a7a66'))} /><B p={[0, 0.5, 5.4]} s={[7, 1.0, 0.06]} m={surf('panel', 6, 1, planks('#6b3f22'))} />
  <B p={[0, 1.78, 5.41]} s={[0.78, 0.9, 0.04]} c="#e0a830" /><F p={[0, 1.78, 5.45]} w={0.66} h={0.78} m={pic('gunung', 256, 300, (g) => { g.fillStyle = '#8ec4e8'; g.fillRect(0, 0, 256, 300); g.fillStyle = '#ffd52e'; g.beginPath(); g.arc(128, 96, 34, 0, 7); g.fill(); for (const [x0, x1, x2, c] of [[-40, 70, 180, '#3f6a8a'], [80, 190, 300, '#2f5470']] as const) { g.fillStyle = c; g.beginPath(); g.moveTo(x0, 215); g.lineTo(x1, 90); g.lineTo(x2, 215); g.fill(); } g.fillStyle = '#5a9a48'; g.fillRect(0, 200, 256, 100); g.fillStyle = '#d8c8a0'; g.beginPath(); g.moveTo(118, 200); g.lineTo(138, 200); g.lineTo(200, 300); g.lineTo(56, 300); g.fill(); })} />
  <F p={[-0.95, 1.85, 5.42]} w={0.55} h={0.5} m={sign('2026', '#f4ead6', '#c8432a', 256, 232, 80)} /><Clock p={[0.85, 2.1, 5.43]} />
  <F p={[0, 2.5, 5.42]} w={1.7} h={0.32} m={sign('BOS BERAS', '#241726', '#f2b234', 640, 120)} />
  <B p={[1.35, 1.65, 5.4]} s={[0.8, 0.9, 0.05]} c="#8ec4e0" />{[1.0, 1.35, 1.7].map((x) => <B key={x} p={[x, 1.65, 5.45]} s={[0.04, 0.9, 0.03]} c="#f4ead6" />)}
  {/* kursi goyang */}
  <B p={[0, 0.44, 6.75]} s={[0.58, 0.07, 0.48]} c="#7a3f1e" /><B p={[0, 0.92, 6.48]} s={[0.58, 0.92, 0.07]} c="#7a3f1e" />
  {[-0.27, 0.27].map((x) => <group key={x}><B p={[x, 0.26, 6.55]} s={[0.07, 0.36, 0.07]} c="#4a2418" /><B p={[x, 0.26, 6.93]} s={[0.07, 0.36, 0.07]} c="#4a2418" /><mesh position={[x, 0.62, 6.75]} rotation={[0, Math.PI / 2, Math.PI * 1.28]} material={M('#4a2418')} castShadow><torusGeometry args={[0.58, 0.035, 8, 24, Math.PI * 0.44]} /></mesh></group>)}
  {/* meja dan tumpukan uang */}
  <B p={[1.1, 0.68, 6.5]} s={[0.9, 0.08, 0.6]} m={surf('panel', 6, 1, planks('#6b3f22'))} /><B p={[1.1, 0.33, 6.5]} s={[0.78, 0.64, 0.48]} c="#5a3018" />
  {Array.from({length: 9}, (_, i) => <group key={i} position={[0.82 + (i % 3) * 0.26, 0.74 + Math.floor(i / 3) * 0.055, 6.5 + (i % 2) * 0.05]}><B p={[0, 0, 0]} s={[0.22, 0.05, 0.12]} c="#d85a62" /><B p={[0, 0.001, 0]} s={[0.05, 0.053, 0.123]} c="#f4ead6" /></group>)}
  <B p={[-1.25, 0.45, 5.85]} s={[0.66, 0.9, 0.55]} c="#5a6070" /><C p={[-1.25, 0.5, 6.15]} rad={0.1} h={0.05} c="#c8ccd6" r={[Math.PI / 2, 0, 0]} />
  <C p={[-0.85, 0.5, 6.0]} rad={0.025} h={1.0} c="#aab0bc" /><mesh position={[-0.85, 1.12, 6.02]} material={M('#e8e4d8')} castShadow><torusGeometry args={[0.2, 0.022, 8, 24]} /></mesh><O p={[-0.85, 1.12, 6.0]} rad={0.07} c="#2f6f73" />
  <C p={[2.0, 0.16, 6.0]} rad={0.14} top={0.19} h={0.32} c="#b85a32" />{[0, 1, 2, 3, 4].map((i) => <O key={i} p={[2.0 + Math.cos(i * 1.3) * 0.12, 0.52 + (i % 3) * 0.1, 6.0 + Math.sin(i * 1.3) * 0.08]} rad={0.13} c={i % 2 ? '#3f7a3a' : '#5a9a48'} />)}
  <Sack p={[-1.95, 0, 6.2]} h={0.5} /><Sack p={[-2.2, 0, 6.7]} h={0.4} />
</group>);

const Dapur: React.FC<{st: Stage}> = ({st}) => (<group position={[20, 0, 0]}>
  <Floor x={0} z={7.8} w={9} d={5} m={surf('lantaiDapur', 8, 4.5, tiles('#c8b48a', '#e0d0a8', '#8a7a58'))} />
  <B p={[0, 1.7, 5.28]} s={[7, 3.4, 0.2]} c="#d8a860" /><F p={[0, 0.65, 5.40]} w={7} h={1.3} m={surf('keramik', 9, 1.7, tiles('#e8f0f0', '#9cc8d0', '#5a8a98'))} />
  <B p={[-0.2, 1.85, 5.4]} s={[0.9, 0.8, 0.05]} c="#8ec4e0" /><B p={[-0.2, 1.85, 5.44]} s={[0.04, 0.8, 0.03]} c="#6b3f22" /><B p={[-0.2, 1.85, 5.44]} s={[0.9, 0.04, 0.03]} c="#6b3f22" />
  {[-0.72, 0.32].map((x) => <B key={x} p={[x, 1.85, 5.47]} s={[0.18, 0.92, 0.05]} c="#c8432a" />)}
  <F p={[0.8, 1.78, 5.43]} w={0.66} h={0.72} m={pic('kalender', 330, 360, (g) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 330, 360); g.fillStyle = '#c8432a'; g.fillRect(0, 0, 330, 92); text(g, 'KAMIS', 165, 50, 62, '#fff');
    (['SEN', 'SEL', 'RAB', 'KAM'] as const).forEach((d, k) => { const x = 90 + (k % 2) * 150, y = 158 + Math.floor(k / 2) * 126; text(g, d, x, y, 46, '#241726'); g.strokeStyle = '#c8432a'; g.lineWidth = 11; g.beginPath(); if (k < 3) { g.moveTo(x - 44, y - 40); g.lineTo(x + 44, y + 40); g.moveTo(x + 44, y - 40); g.lineTo(x - 44, y + 40); } else g.arc(x, y, 58, 0, 7); g.stroke(); }); })} />
  <B p={[-1.35, 1.7, 5.5]} s={[1.0, 0.05, 0.25]} c="#6b3f22" />{[-1.65, -1.35, -1.05].map((x, i) => <group key={x}><C p={[x, 1.84, 5.52]} rad={0.11} h={0.2} c={['#c8432a', '#2f6f73', '#aab0bc'][i]} /><C p={[x, 1.96, 5.52]} rad={0.12} h={0.03} c="#8f97a8" /></group>)}
  {[-1.6, -1.3].map((x) => <group key={x}><B p={[x, 1.52, 5.45]} s={[0.03, 0.2, 0.03]} c="#241726" /><C p={[x, 1.34, 5.45]} rad={0.12} h={0.04} c="#3a3f4c" r={[Math.PI / 2, 0, 0]} /></group>)}
  <B p={[-1.3, 0.4, 5.75]} s={[1.1, 0.8, 0.6]} c="#7a4a2a" /><B p={[-1.3, 0.83, 5.75]} s={[1.2, 0.06, 0.66]} c="#c8ccd6" />
  <C p={[-1.5, 0.98, 5.75]} rad={0.14} top={0.22} h={0.16} c="#3a3f4c" /><O p={[-1.02, 0.99, 5.75]} rad={0.15} s={[1, 0.85, 1]} c="#f4ead6" /><B p={[-1.02, 0.98, 5.9]} s={[0.08, 0.04, 0.02]} c="#c8432a" />
  {[0, 1, 2].map((i) => <O key={i} p={[-1.5 + 0.05 * Math.sin(i * 2 + st.lf * 0.08), 1.18 + ((i * 0.17 + st.lf * 0.006) % 0.5), 5.75]} rad={0.05 + i * 0.012} c="#f4f4f4" />)}
  <B p={[1.35, 0.5, 6.05]} s={[1.0, 0.07, 0.65]} c="#8a5a32" />{[0.92, 1.78].map((x) => <B key={x} p={[x, 0.24, 6.05]} s={[0.07, 0.46, 0.5]} c="#4a2418" />)}
  <C p={[1.15, 0.56, 6.05]} rad={0.16} h={0.03} c="#f4f4f4" /><O p={[1.15, 0.57, 6.05]} rad={0.11} s={[1, 0.6, 1]} c="#ffffff" /><C p={[1.58, 0.65, 6.0]} rad={0.07} h={0.22} c="#c8e0f0" />
  <Sack p={[1.9, 0, 6.6]} h={0.3} />
  {st.kucing && <group position={[st.kucing[0] - 20, st.kucing[1], st.kucing[2]]}>
    <O p={[0, 0.14, -0.04]} rad={0.13} s={[1, 0.95, 1.35]} c="#e8862a" /><O p={[0, 0.31, 0.08]} rad={0.105} s={[1.12, 0.95, 1]} c="#e8862a" /><O p={[0, 0.28, 0.17]} rad={0.045} s={[1.4, 0.8, 0.7]} c="#fbf3e0" />
    {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0.42, 0.08]} rotation={[0, 0, -x * 3]} material={M('#e8862a')} castShadow><coneGeometry args={[0.045, 0.1, 4]} /></mesh>)}
    {[-0.045, 0.045].map((x) => <O key={x} p={[x, 0.335, 0.175]} rad={0.02} c="#241726" />)}<O p={[0, 0.292, 0.205]} rad={0.012} c="#c8432a" />
    {[-0.06, 0.06].map((x) => <C key={x} p={[x, 0.06, 0.1]} rad={0.035} h={0.12} c="#e8862a" />)}<C p={[0.13, 0.27, -0.18]} rad={0.028} h={0.28} c="#c86a1a" r={[0.4, 0, -0.5]} />
  </group>}
</group>);

const Posyandu: React.FC = () => (<group position={[34, 0, 0]}>
  <Floor x={0} z={7.8} w={9} d={5} m={surf('lantaiPos', 8, 4.5, tiles('#c8d8c0', '#e8eede', '#8aa088'))} />
  <B p={[0, 1.7, 5.28]} s={[7, 3.4, 0.2]} c="#8cc4a0" /><B p={[0, 0.5, 5.4]} s={[7, 1.0, 0.04]} c="#4f9a78" />
  <F p={[0, 2.3, 5.42]} w={2.1} h={0.42} m={sign('POSYANDU MELATI', '#e85a8a', '#ffffff', 768, 152)} />
  {Array.from({length: 17}, (_, i) => <mesh key={i} position={[-2 + i * 0.25, 2.66 - 0.06 * Math.sin(Math.PI * ((i % 8) / 8)), 5.45]} rotation={[0, 0, Math.PI]} material={M(['#e8432a', '#f2b234', '#2c8ac0', '#4f9a48'][i % 4])}><coneGeometry args={[0.09, 0.17, 3]} /></mesh>)}
  {([[-1.1, 'IMUNISASI', '#f2b234'], [1.1, 'GIZI SEIMBANG', '#4f9a48']] as const).map(([x, t, c]) => <F key={t} p={[x, 1.55, 5.43]} w={0.7} h={0.85} m={pic(t, 256, 312, (g) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 256, 312); g.fillStyle = c; g.fillRect(0, 0, 256, 66); text(g, t, 128, 36, 30, '#fff', 236); for (let i = 0; i < 6; i++) { g.fillStyle = ['#e8432a', '#f2b234', '#2c8ac0'][i % 3]; g.beginPath(); g.arc(70 + (i % 2) * 116, 120 + Math.floor(i / 2) * 70, 28, 0, 7); g.fill(); } })} />)}
  <B p={[0, 0.21, 6.98]} s={[0.9, 0.06, 0.56]} c="#f4ead6" />{[-0.4, 0.4].map((x) => <B key={x} p={[x, 0.09, 6.98]} s={[0.07, 0.18, 0.4]} c="#2c8ac0" />)}<B p={[0, 0.27, 6.98]} s={[0.82, 0.06, 0.55]} c="#e85a8a" />
  <C p={[0, 0.75, 6.6]} rad={0.035} h={1.0} c="#c8ccd6" /><B p={[0, 1.32, 6.62]} s={[0.6, 0.3, 0.08]} c="#3a3f4c" /><F p={[0, 1.32, 6.67]} w={0.52} h={0.22} m={sign('12,0 kg', '#1f3a2a', '#7aff9a', 384, 164, 90)} />
  <B p={[-1.55, 0.35, 6.1]} s={[0.9, 0.07, 0.35]} c="#8a5a32" /><B p={[1.6, 0.55, 6.0]} s={[0.8, 0.06, 0.5]} c="#8a5a32" /><B p={[1.6, 0.27, 6.0]} s={[0.7, 0.52, 0.4]} c="#6b3f22" /><B p={[1.5, 0.61, 6.05]} s={[0.26, 0.05, 0.2]} c="#e85a8a" /><C p={[1.82, 0.68, 6.0]} rad={0.07} h={0.18} c="#f4ead6" />
</group>);

const Jalan: React.FC<{st: Stage}> = ({st}) => (<group position={[-34, 0, 0]}>
  <Sky x={0} z={-1} />
  <Floor x={0} z={6.4} w={16} d={5} m={surf('ubin', 12, 3.4, tiles('#a89c8a', '#bcae98', '#7a6e60'))} /><Floor x={0} z={12.4} w={16} d={7} m={surf('aspal', 8, 3, speck('#54545e'))} />
  {[-3, -1, 1, 3].map((x) => <Floor key={x} x={x} z={10.6} w={0.9} d={0.12} y={0.004} m={M('#f4ead6')} />)}<B p={[0, 0.05, 8.95]} s={[16, 0.1, 0.16]} c="#e0d8c0" />
  <Ruko x={-3.3} z={4.9} wall="#c8663a" name="BENGKEL" sc="#c8432a" /><Ruko x={-0.3} z={4.9} wall="#d8b060" name="WARUNG KOPI" sc="#6b3f22" /><Ruko x={4.3} z={4.9} wall="#7a9ac0" name="FOTOKOPI" sc="#2c5a9a" />
  {/* pos polisi */}
  <B p={[1.65, 1.0, 5.65]} s={[1.5, 2.0, 0.7]} c="#f4f4f4" /><B p={[1.65, 2.08, 5.75]} s={[1.75, 0.16, 1.0]} c="#2c4a9a" /><F p={[1.65, 1.72, 6.02]} w={1.2} h={0.3} m={sign('POS POLISI', '#2c4a9a', '#ffffff', 512, 128, 68)} />
  <B p={[1.65, 1.15, 6.01]} s={[0.9, 0.5, 0.03]} c="#8ec4e0" /><B p={[1.65, 0.45, 6.01]} s={[1.5, 0.24, 0.02]} c="#2c4a9a" />
  {/* mobil patroli */}
  <group position={[2.7, 0, 6.9]} rotation={[0, -0.5, 0]}><B p={[0, 0.42, 0]} s={[1.5, 0.36, 0.7]} c="#f4f4f4" /><B p={[-0.1, 0.72, 0]} s={[0.8, 0.28, 0.66]} c="#2c4a9a" /><B p={[-0.1, 0.9, 0]} s={[0.3, 0.09, 0.18]} c="#e82a2a" />{[-0.5, 0.5].map((x) => <C key={x} p={[x, 0.2, 0.36]} rad={0.2} h={0.12} c="#241726" r={[Math.PI / 2, 0, 0]} />)}</group>
  <Tree p={[-2.0, 0, 6.0]} /><Tree p={[0.35, 0, 5.7]} k={0.8} /><Tree p={[3.6, 0, 5.8]} /><Pole p={[-0.9, 0, 6.0]} /><Motor p={[-1.4, 0, 6.35]} c="#4f9a48" /><Motor p={[-3.1, 0, 6.4]} c="#241726" ry={Math.PI} />
  {[-2.7, -2.4, -2.1].map((x) => <group key={x}><C p={[x, 0.14, 6.7]} rad={0.1} top={0.13} h={0.28} c="#b85a32" /><O p={[x, 0.4, 6.7]} rad={0.14} c="#4f9040" /></group>)}
  {st.silang && <F p={[1.65, 1.2, 7.35]} w={1.0} h={1.0} m={pic('silang', 256, 256, (g) => { g.lineCap = 'round'; for (const [c, w] of [['#241726', 60], ['#e82a2a', 40]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(44, 44); g.lineTo(212, 212); g.moveTo(212, 44); g.lineTo(44, 212); g.stroke(); } })} />}
</group>);

const Diagram: React.FC<{k: number; p: number}> = ({k, p}) => { const q = Math.round(k * 20) / 20, w = Math.round(p * 10) / 10; return (<group position={[-48, 0, 6]}>
  <F p={[0, 1.5, -0.02]} w={9} h={12} m={sign(' ', '#12304a', '#12304a', 64, 64, 10)} />
  <F p={[0, 1.5, 0]} w={3.2} h={5.2} m={pic('diag' + q + ':' + w, 640, 1040, (g) => {
    g.fillStyle = '#12304a'; g.fillRect(0, 0, 640, 1040); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; for (let x = 0; x < 640; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1040); g.stroke(); } for (let y = 0; y < 1040; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(640, y); g.stroke(); }
    const box = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = '#06141f'; g.lineWidth = 5; g.strokeRect(x, y, w, h); };
    g.translate(320, 540); g.scale(0.93, 0.93); g.translate(-320, -540);
    box(230, 305, 180, 46, '#fbf3e0'); text(g, 'ILUSTRASI', 320, 329, 26, '#241726', 170);
    const kg = 2 * (1 - q), a = (-135 + kg / 8 * 270) * Math.PI / 180;
    g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(320, 450, 82, 0, 7); g.fill(); g.strokeStyle = '#c8432a'; g.lineWidth = 12; g.stroke();
    text(g, '0', 320 - 46, 497, 28, '#241726'); text(g, '2', 320 - 66, 428, 28, '#241726');
    g.strokeStyle = '#c8432a'; g.lineWidth = 9; g.beginPath(); g.moveTo(320, 450); g.lineTo(320 + 62 * Math.sin(a), 450 - 62 * Math.cos(a)); g.stroke();
    box(308, 535, 24, 90, '#c8432a'); box(205, 625, 230, 26, '#aab0bc'); box(225, 651, 190, 40, '#8a5a32'); box(235, 691, 22, 40, '#4a2418'); box(383, 691, 22, 40, '#4a2418');
    box(180, 731, 280, 12, '#7a6e60'); box(338 + q * 112, 700 - Math.sin(Math.PI * q) * 40, 44, 31, '#e82a2a');
    text(g, q < 0.5 ? 'DIPASANG: +2 kg' : 'DICOPOT: 0 kg', 320, 790, 34, q < 0.5 ? '#ff6a5a' : '#7aff9a', 300);
    if (w > 0) { const x = 186 + w * 22, y = 565; g.strokeStyle = '#fbf3e0'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 40); g.lineTo(x, y + 110); g.moveTo(x - 24, y + 166); g.lineTo(x, y + 110); g.lineTo(x + 24, y + 166); g.moveTo(x - 30, y + 90); g.lineTo(x, y + 60); g.lineTo(x + 38, y + 74); g.stroke();
      g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(x, y + 8, 34, 0, 7); g.fill(); box(x - 36, y - 40, 72, 24, '#a8935a'); box(x + 34, y + 56, 30, 40, '#d8a860'); g.fillStyle = '#241726'; g.beginPath(); g.arc(x + 4, y + 8, 5, 0, 7); g.arc(x + 24, y + 8, 5, 0, 7); g.fill(); text(g, 'PETUGAS', x, y - 66, 24, '#ffd52e', 110); }
  })} />
</group>); };
const Layar: React.FC<{n: number}> = ({n}) => (<group position={[-60, 0, 6]}>
  <F p={[0, 1.3, -0.05]} w={12} h={14} m={sign(' ', '#0c2238', '#0c2238', 64, 64, 10)} />
  <B p={[0, 1.3, -0.012]} s={[1.08, 2.06, 0.05]} c="#16181e" />
  <F p={[0, 1.3, 0.02]} w={0.98} h={1.9} m={pic('hp' + n, 540, 1046, (g) => {
    g.fillStyle = '#e6ddd0'; g.fillRect(0, 0, 540, 1046); g.fillStyle = '#128c7e'; g.fillRect(0, 0, 540, 150);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(78, 92, 36, 0, 7); g.fill(); text(g, 'RT', 78, 94, 30, '#128c7e', 60);
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '900 38px sans-serif'; g.fillText('GRUP RT 05', 134, 80); g.font = '600 26px sans-serif'; g.fillText('38 anggota', 134, 118);
    g.fillStyle = '#25d366'; g.beginPath(); g.arc(476, 90, 34, 0, 7); g.fill(); text(g, '99+', 476, 92, 28, '#fff', 56);
    const msgs: [string, string, string][] = [['Bu Tini', 'Anak saya 12 kg di posyandu, di timbangan juragan jadi 14!', '#d85a2a'], ['Bu Ani', 'Anak saya juga lebih 2 kilo!!', '#2c8ac0'], ['Bu Wati', 'Ayo timbang anak bareng sore ini', '#8f6aa8']];
    msgs.forEach(([who, t, c], i) => { if (i >= n) return; const y = 210 + i * 250; g.fillStyle = '#fff'; g.strokeStyle = '#c8bfb0'; g.lineWidth = 3; g.beginPath(); g.roundRect(28, y, 470, 212, 24); g.fill(); g.stroke();
      g.textAlign = 'left'; g.fillStyle = c; g.font = '900 30px sans-serif'; g.fillText(who, 52, y + 46); g.fillStyle = '#241726'; g.font = '600 31px sans-serif';
      const words = t.split(' '); let line = '', yy = y + 94; for (const w of words) { const tt = line + w + ' '; if (g.measureText(tt).width > 420 && line) { g.fillText(line, 52, yy); line = w + ' '; yy += 40; } else line = tt; } g.fillText(line, 52, yy);
      g.fillStyle = '#8a8478'; g.font = '600 22px sans-serif'; g.textAlign = 'right'; g.fillText('16.42', 478, y + 196); });
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(24, 950, 420, 70, 35); g.fill(); g.fillStyle = '#25d366'; g.beginPath(); g.arc(486, 985, 30, 0, 7); g.fill();
  })} />
</group>);
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st}) => (<>
  {st.lokasi === 'toko' && <Toko st={st} />}{st.lokasi === 'kantor' && <Kantor />}{st.lokasi === 'dapur' && <Dapur st={st} />}
  {st.lokasi === 'layar' && <Layar n={st.chat} />}{st.lokasi === 'diagram' && <Diagram k={st.copotK} p={st.datang} />}{st.lokasi === 'posyandu' && <Posyandu />}{st.lokasi === 'jalan' && <Jalan st={st} />}
</>);

const money = () => sign('100.000', '#e86a6a', '#7a1f1f', 384, 192, 76);
export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => {
  const yaw = (x: number, z: number): V => [0, Math.atan2(cam.x - x, cam.z - z), 0];
  const hands = (who: string, act: string) => { const i = st.people.findIndex((p) => p.who === who && p.act === act); return i < 0 ? null : charPts(st.people[i], f, cam, vel[i]); };
  const fan = hands('juragan', 'goyang'), eat = hands('suami', 'makan'), snack = hands('ujang', 'makan'), carry = hands('juragan', 'angkut'), cap = hands('petugas', 'stempel');
  const bi = st.people.findIndex((p) => p.who === 'butini'), lem = st.kempes && bi >= 0 ? charPts(st.people[bi], f, cam, vel[bi]) : null;
  const ki = st.people.findIndex((p) => p.who === 'karyawan'), peg = st.pegang && ki >= 0 ? charPts(st.people[ki], f, cam, vel[ki]) : null;
  const fx = st.people.map((p, i) => ({p, q: charPts(p, f, cam, vel[i]), v: vel[i]}));
  return (<>
    {fx.filter((e) => e.p.expr === 'rage').map((e, i) => [0, 1, 2].map((k) => { const t = ((f * 0.032) + k / 3 + i * 0.2) % 1; return <O key={`u${i}${k}`} p={[e.q.top.x + (k - 1) * 0.08, e.q.top.y + 0.05 + t * 0.42, e.q.top.z]} rad={0.055 * (1 - t * 0.55)} c="#ffffff" />; }))}
    {fx.filter((e) => e.p.act === 'walk' || e.p.act === 'angkut').map((e, i) => [0, 1, 2].map((k) => { const t = ((f * 0.06) + k / 3) % 1, d = e.v ? new THREE.Vector3(e.v.x, 0, e.v.z).normalize() : new THREE.Vector3(0, 0, 1); return <O key={`d${i}${k}`} p={[e.p.p[0] - d.x * (0.12 + 0.32 * t), 0.05 + 0.1 * t, e.p.p[2] - d.z * (0.12 + 0.32 * t)]} rad={0.02 + 0.07 * (1 - Math.abs(t - 0.35))} c="#e8dcc0" />; }))}
    {st.cap >= 0 && st.cap < 16 && Array.from({length: 10}, (_, k) => { const a = k / 10 * Math.PI * 2, r = 0.06 + 0.36 * (st.cap / 16); return <O key={`s${k}`} p={[-0.35 + Math.cos(a) * r, 1.78 + Math.sin(a) * r * 0.7, 7.02]} rad={0.022 * (1 - st.cap / 17)} c={k % 2 ? '#ffd52e' : '#ffffff'} />; })}
    {lem && <group position={[(lem.handL.x + lem.handR.x) / 2, (lem.handL.y + lem.handR.y) / 2 - 0.12, Math.max(lem.handL.z, lem.handR.z) + 0.09]} rotation={[0, 0, 0.1 * Math.sin(f * 0.25)]}>
      <B p={[0, 0, 0]} s={[0.26, 0.32, 0.03]} c="#d9c49a" /><B p={[0, 0.18, 0]} s={[0.11, 0.06, 0.035]} c="#8a4a22" /><F p={[0, -0.02, 0.025]} w={0.22} h={0.11} m={sign('BERAS 5 kg', '#f4ead6', '#8a4a22', 384, 192, 60)} /></group>}
    {peg && <B p={[peg.handR.x, peg.handR.y, peg.handR.z + 0.08]} s={[0.17, 0.1, 0.11]} c="#e82a2a" r={[0, 0, 0.3]} />}
    {st.judul && <F p={[0.4, 2.24, 7.0]} w={1.4} h={0.37} r={yaw(0.4, 7.0)} m={sign('BESOKNYA...', '#ffd52e', '#241726', 640, 168, 88)} />}
    {fan && <group position={[fan.handR.x, fan.handR.y + 0.06, fan.handR.z + 0.06]} rotation={yaw(fan.handR.x, fan.handR.z)}>
      {[-0.7, -0.23, 0.23, 0.7].map((a, k) => <group key={k} rotation={[0, 0, a + 0.22 * Math.sin(f * 0.9)]}><F p={[0, 0.13, k * 0.004]} w={0.13} h={0.26} m={money()} /></group>)}</group>}
    {eat && <group position={[eat.handL.x, eat.handL.y + 0.02, eat.handL.z + 0.1]}><C p={[0, 0, 0]} rad={0.15} top={0.2} h={0.05} c="#2c8ac0" /><O p={[0, 0.03, 0]} rad={0.14} s={[1, 0.75, 1]} c="#ffffff" /><O p={[0.03, 0.12, 0.05]} rad={0.035} s={[1.3, 0.8, 1]} c="#c87a2a" /></group>}
    {snack && <group position={[snack.handL.x, snack.handL.y - 0.02, snack.handL.z + 0.08]}><C p={[0, 0, 0]} rad={0.08} top={0.11} h={0.09} c="#2c8ac0" /><O p={[0, 0.045, 0]} rad={0.09} s={[1, 0.5, 1]} c="#ffffff" /></group>}
    {carry && <group position={[(carry.handL.x + carry.handR.x) / 2, carry.top.y - 0.03, carry.head.z - 0.16]} rotation={[0, 0, 0.18]}><C p={[0, 0, 0]} rad={0.19} h={0.55} c="#d9c49a" r={[0, 0, Math.PI / 2]} /><F p={[0, 0, 0.2]} w={0.32} h={0.16} m={sign('BERAS 5 kg', '#f4ead6', '#8a4a22', 384, 192, 60)} /></group>}
    {cap && <group position={[cap.handR.x, cap.handR.y - 0.05, cap.handR.z + 0.08]}><C p={[0, 0, 0]} rad={0.07} h={0.04} c="#c8432a" /><C p={[0, 0.07, 0]} rad={0.03} h={0.1} c="#6b3f22" /><O p={[0, 0.13, 0]} rad={0.045} c="#6b3f22" /></group>}
    {st.cap >= 0 && <F p={[-0.35, 1.78, 7.04]} w={0.75 * (1 + 0.6 * Math.max(0, 1 - st.cap / 6))} h={0.4 * (1 + 0.6 * Math.max(0, 1 - st.cap / 6))} r={[0, 0, 0.18]} m={pic('capSah', 384, 200, (g) => { g.strokeStyle = '#1f8a4a'; g.lineWidth = 18; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(8, 8, 368, 184); g.strokeRect(14, 14, 356, 172); text(g, 'SAH!', 192, 106, 130, '#1f8a4a'); })} />}
    {st.hujanUang >= 0 && Array.from({length: 22}, (_, i) => { const t = st.hujanUang / 30, x = -20 + ((i * 0.41) % 1.5) - 0.75 + 0.08 * Math.sin(t * 6 + i), y = Math.max(0.03, 2.0 - ((i * 0.23) % 0.8) - t * (0.6 + (i % 4) * 0.18));
      return <F key={i} p={[x, y, 6.95 + (i % 5) * 0.16]} w={0.2} h={0.1} r={[t * 4 + i, i, t * 3 + i]} m={money()} />; })}
    {st.buku && st.lokasi === 'toko' && <F p={[-0.82, 1.82, 7.2]} w={0.66} h={0.27} r={yaw(-0.82, 7.2)} m={pic('kms' + st.buku, 512, 208, (g) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 512, 208); g.fillStyle = '#e85a8a'; g.fillRect(0, 0, 512, 66); text(g, 'BUKU POSYANDU', 256, 36, 40, '#fff'); text(g, st.buku!, 256, 140, 100, '#241726'); g.strokeStyle = '#241726'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 198); })} />}
  </>);
};
