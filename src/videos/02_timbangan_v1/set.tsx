// Set: toko beras (x=0) dan ruang makan Bu Tini (x=20), timbangan duduk, uang kipas, kartu berat.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};

const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const label = (text: string, bg: string, fg: string, w = 512, h = 128, size = 72) => tex(w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = fg; g.font = `900 ${size}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4, w - 40);
});
const face = () => tex(512, 512, (g) => {
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#241726'; g.stroke();
  g.fillStyle = '#241726'; g.font = '900 52px Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let v = 0; v <= 25; v++) { const a = (-135 + v / 25 * 270) * Math.PI / 180, big = v % 5 === 0, r = big ? 196 : 214;
    g.lineWidth = big ? 9 : 4; g.beginPath(); g.moveTo(256 + r * Math.sin(a), 256 - r * Math.cos(a)); g.lineTo(256 + 232 * Math.sin(a), 256 - 232 * Math.cos(a)); g.stroke();
    if (big) g.fillText(String(v), 256 + 152 * Math.sin(a), 256 - 152 * Math.cos(a)); }
});
const basic = (map: THREE.Texture) => new THREE.MeshBasicMaterial({map, transparent: true, toneMapped: false, side: THREE.DoubleSide});

export const useSetData = () => useMemo(() => {
  const t = (color: string) => lookToon({color});
  return {
    ground: t('#b9b3a8'), wall: t('#3f8a86'), home: t('#e8d8b0'), wood: t('#8a5a32'), dark: t('#4a2418'), metal: t('#8f97a8'), red: t('#c8432a'),
    sack: t('#efe0c0'), cream: t('#f4ead6'), orange: t('#f2992a'), cat: t('#f2992a'), ink: t('#241726'),
    sign: basic(label('TOKO BERAS', '#f2b234', '#241726')), price: basic(label('5 KG PAS!', '#f4ead6', '#c8432a')),
    day: basic(label('KAMIS', '#f4ead6', '#c8432a', 384, 192, 96)), sah: basic(label('SAH', '#3f9a8c', '#ffffff', 256, 128, 84)),
    rice: basic(label('BERAS 5 kg', '#f4ead6', '#8a4a22', 384, 192, 62)), dial: basic(face()),
    money: basic(label('100.000', '#e86a6a', '#7a1f1f', 384, 192, 76)),
    cards: new Map<string, THREE.MeshBasicMaterial>(),
  };
}, []);
type D = ReturnType<typeof useSetData>;
const card = (d: D, text: string) => { let m = d.cards.get(text); if (!m) { m = basic(label(text, '#ffffff', '#241726', 512, 160, 80)); d.cards.set(text, m); } return m; };

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; m: THREE.Material; r?: [number, number, number]; shadow?: boolean}> = ({p, s, m, r, shadow = true}) => (
  <mesh position={p} rotation={r} material={m} castShadow={shadow} receiveShadow><boxGeometry args={s} /></mesh>);
const Flat: React.FC<{p: [number, number, number]; w: number; h: number; m: THREE.Material; r?: [number, number, number]}> = ({p, w, h, m, r}) => (
  <mesh position={p} rotation={r} material={m}><planeGeometry args={[w, h]} /></mesh>);
const Sack: React.FC<{d: D; p: [number, number, number]; h?: number; label?: boolean}> = ({d, p, h = 0.42, label: l}) => (
  <group position={p}>
    <mesh material={d.sack} position={[0, h / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[0.2, 0.24, h, 14]} /></mesh>
    <mesh material={d.sack} position={[0, h + 0.05, 0]} castShadow><coneGeometry args={[0.12, 0.12, 8]} /></mesh>
    {l && <Flat p={[0, h / 2, 0.25]} w={0.34} h={0.17} m={d.rice} />}
  </group>);

type P = {d: D; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, st}) => (<>
  <Box p={[10, -0.1, 10]} s={[60, 0.2, 30]} m={d.ground} shadow={false} />
  {/* toko */}
  <Box p={[0, 1.7, 5.3]} s={[9, 3.4, 0.2]} m={d.wall} />
  <Flat p={[0, 2.35, 5.42]} w={2.8} h={0.7} m={d.sign} />
  <Flat p={[1.35, 1.55, 5.42]} w={1.1} h={0.28} m={d.price} />
  {[-3.6, -3.1, 2.4, 2.9, 3.4].map((x) => <group key={x}><Sack d={d} p={[x, 0, 5.75]} /><Sack d={d} p={[x + 0.1, 0.46, 5.7]} h={0.36} /></group>)}
  {/* kursi juragan */}
  <Box p={[-2.1, 0.44, 6.55]} s={[0.55, 0.07, 0.45]} m={d.wood} /><Box p={[-2.1, 0.86, 6.3]} s={[0.55, 0.8, 0.07]} m={d.wood} />
  {[-2.34, -1.86].map((x) => <Box key={x} p={[x, 0.22, 6.4]} s={[0.07, 0.44, 0.07]} m={d.dark} />)}
  {/* meja timbang, pelat, tiang, jarum */}
  <Box p={[0, 0.21, 6.98]} s={[0.9, 0.06, 0.56]} m={d.wood} />
  {[-0.4, 0.4].map((x) => [6.76, 7.2].map((z) => <Box key={`${x}${z}`} p={[x, 0.09, z]} s={[0.07, 0.18, 0.07]} m={d.dark} />))}
  <Box p={[0, 0.27, 6.98]} s={[0.82, 0.06, 0.58]} m={d.metal} />
  <Box p={[0, 0.7, 6.62]} s={[0.09, 0.86, 0.06]} m={d.red} />
  <mesh position={[0, 1.38, 6.62]} rotation={[Math.PI / 2, 0, 0]} material={d.red} castShadow><cylinderGeometry args={[0.37, 0.37, 0.07, 32]} /></mesh>
  <Flat p={[0, 1.38, 6.66]} w={0.68} h={0.68} m={d.dial} />
  <group position={[0, 1.38, 6.675]} rotation={[0, 0, (135 - st.jarum / 25 * 270) * Math.PI / 180]}><Box p={[0, 0.12, 0]} s={[0.022, 0.26, 0.006]} m={d.red} shadow={false} /></group>
  <mesh position={[0, 1.38, 6.69]} material={d.ink}><sphereGeometry args={[0.032, 12, 10]} /></mesh>
  <Flat p={[0, 0.93, 6.7]} w={0.36} h={0.115} m={card(d, `${Math.round(st.jarum)} kg`)} />
  {st.stiker && <Flat p={[0.24, 1.14, 6.7]} w={0.22} h={0.11} m={d.sah} r={[0, 0, -0.25]} />}
  {st.karung && <Sack d={d} p={[0, 0.3, 6.98]} h={0.34} label />}
  {st.ganjal && <Box p={[0.27, 0.05, 7.2]} s={[0.15, 0.09, 0.11]} m={d.orange} r={[0, 0, 0.2]} />}
  {/* rumah Bu Tini */}
  <Box p={[20, 1.7, 5.3]} s={[8, 3.4, 0.2]} m={d.home} />
  <Flat p={[20.75, 1.75, 5.42]} w={0.9} h={0.45} m={d.day} />
  <Box p={[18.9, 0.5, 5.8]} s={[1.0, 0.07, 0.6]} m={d.wood} /><Box p={[18.9, 0.25, 5.8]} s={[0.8, 0.5, 0.4]} m={d.dark} />
  <mesh position={[18.9, 0.68, 5.8]} material={d.metal} castShadow><cylinderGeometry args={[0.16, 0.14, 0.28, 16]} /></mesh>
  {/* karung kempes */}
  <group position={[20.0, 0, 7.5]}>
    <mesh material={d.sack} position={[0, 0.09, 0]} scale={[1.25, 0.42, 0.9]} castShadow receiveShadow><sphereGeometry args={[0.24, 16, 12]} /></mesh>
    <Flat p={[0, 0.1, 0.23]} w={0.3} h={0.14} m={d.rice} />
  </group>
  {st.kucing && <group position={[20.55, 0, 7.8]}>
    <mesh material={d.cat} position={[0, 0.13, 0]} scale={[1, 1.1, 0.9]} castShadow><sphereGeometry args={[0.13, 14, 12]} /></mesh>
    <mesh material={d.cat} position={[0, 0.33, 0.03]} castShadow><sphereGeometry args={[0.1, 14, 12]} /></mesh>
    {[-0.06, 0.06].map((x) => <mesh key={x} material={d.cat} position={[x, 0.43, 0.03]}><coneGeometry args={[0.035, 0.08, 6]} /></mesh>)}
    {[-0.035, 0.035].map((x) => <mesh key={x} material={d.ink} position={[x, 0.35, 0.125]}><sphereGeometry args={[0.014, 8, 6]} /></mesh>)}
  </group>}
</>);

export const SetAfter: React.FC<P> = ({d, f, st, cam, vel}) => {
  const yaw = (x: number, z: number): [number, number, number] => [0, Math.atan2(cam.x - x, cam.z - z), 0];
  const i = st.people.findIndex((p) => p.who === 'juragan' && p.sit && p.expr !== 'shock' && p.act === 'talk');
  const hand = i >= 0 ? charPts(st.people[i], f, cam, vel[i]).handR : null;
  return (<>
    {hand && <group position={[hand.x, hand.y + 0.08, hand.z + 0.06]} rotation={yaw(hand.x, hand.z)}>
      {[-0.45, 0, 0.45].map((a, k) => <group key={k} rotation={[0, 0, a + 0.18 * Math.sin(f * 0.5)]}><Flat p={[0, 0.12, k * 0.004]} w={0.13} h={0.24} m={d.money} /></group>)}
    </group>}
    {st.buku && <Flat p={[-0.82, 1.82, 7.2]} w={0.62} h={0.2} m={card(d, st.buku)} r={yaw(-0.82, 7.2)} />}
  </>);
};
