import type {Look} from '../../engine/chars/charparts';
// IDENTITAS "Warung Besar": kepala lonjong/kotak berbeda tiap peran, pola kain, rambut dan topi yang tidak dipakai video lain.
const S = (w: number, h: number, sq: number, jaw = 0) => ({w, h, jaw, sq, sk: 0.02, lean: 0, tilt: 0.05});
export const CAST: {looks: Record<string, Look>; shapes: Record<string, ReturnType<typeof S>>} = {
  looks: {
    juragan: {skin: '#f2d6bd', hair: '#1f1a1a', hairStyle: 'bald', outfit: 'vest', pattern: 'batik', main: '#7a3b22', second: '#f2d6a0', accent: '#e8b84a', pants: '#3a2c22', mustache: true, wide: 1.34, shoe: '#2a1d1a'},
    butini: {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'bun', outfit: 'dress', pattern: 'floral', main: '#d0532f', second: '#fbe7c8', accent: '#7a2f1c', shoe: '#4a2418'},
    suami: {skin: '#eccaa8', hair: '#1f1a1a', hairStyle: 'spiky', outfit: 'vest', pattern: 'stripes', main: '#5b7fb5', second: '#f4ead6', accent: '#2c3449', pants: '#384a6b', shoe: '#3a2620', wide: 1.1},
    karyawan: {skin: '#eccaa8', hair: '#1f1a1a', hairStyle: 'kid', hat: 'bandana', hatCol: '#c8432a', hatBand: '#f4ead6', outfit: 'overalls', pattern: 'checks', main: '#ece0c6', second: '#3d4a66', accent: '#f2b234', shoe: '#2a1d1a', scale: 0.94},
    petugas: {skin: '#f2d6bd', hair: '#2a2024', hairStyle: 'part', hat: 'cap', hatCol: '#8a7a4a', outfit: 'suit', main: '#a8935a', second: '#f4ead6', accent: '#7a2f1c', pants: '#6b5a38', glasses: true, shoe: '#1a1618', scale: 1.05},
    pakrt: {skin: '#eccaa8', hair: '#6a6466', hairStyle: 'part', hat: 'peci', hatCol: '#26222c', outfit: 'vest', pattern: 'batik', main: '#2f6f73', second: '#f2e3c0', accent: '#f2b234', pants: '#2c3449', glasses: true, mustache: true, shoe: '#1a1618', wide: 1.12},
    ujang: {skin: '#f0d2b6', hair: '#1f1a1a', hairStyle: 'afro', outfit: 'kid', main: '#3f9a8c', second: '#3d4a66', accent: '#7a3b22', scale: 0.58, headK: 1.28, shoe: '#3a2620'},
    emak2: {skin: '#f2d6bd', hair: '#3a2420', hairStyle: 'wave', outfit: 'dress', pattern: 'batik', main: '#3f9a8c', second: '#e8f4f0', accent: '#2f6f73', shoe: '#2a1d1a', wide: 1.06},
    emak3: {skin: '#eccaa8', hair: '#2a1f1a', hairStyle: 'bun', outfit: 'dress', pattern: 'floral', main: '#8f6aa8', second: '#f4ead6', accent: '#f2b234', glasses: true, shoe: '#2a1d1a', wide: 0.94},
  },
  shapes: {
    juragan: S(1.1, 0.95, 2.6, 0.1), butini: S(0.94, 1.07, 2.0), suami: S(1.04, 1.0, 2.4), karyawan: S(1.08, 0.94, 2.7), petugas: S(0.92, 1.05, 2.1),
    pakrt: S(1.0, 0.95, 2.5, 0.08), ujang: S(1.1, 1.0, 2.2), emak2: S(1.0, 1.0, 2.1), emak3: S(0.96, 1.04, 2.0),
  },
};
