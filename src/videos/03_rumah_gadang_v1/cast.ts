import type {Look} from '../../engine/chars/charparts';
// IDENTITAS "Rumah Gadang": tengkuluk tanduk, saluak, helm proyek, caping; songket, kotak-kotak; kepala lebar-kotak dan gempal.
const S = (w: number, h: number, sq: number, jaw = 0) => ({w, h, jaw, sq, sk: 0.02, lean: 0, tilt: 0.05});
export const CAST: {looks: Record<string, Look>; shapes: Record<string, ReturnType<typeof S>>} = {
  looks: {
    rizal: {skin: '#f2d6bd', hair: '#1f1a1a', hairStyle: 'spiky', hat: 'helm', hatCol: '#f2c230', outfit: 'vest', main: '#f26a1b', second: '#f4ead6', accent: '#241726', pants: '#33415c', shoe: '#2a1d1a', wide: 1.1},
    nenek: {skin: '#f0d2b6', hair: '#d8d4d0', hairStyle: 'bun', hat: 'tanduk', hatCol: '#b8232f', hatBand: '#e8b84a', outfit: 'dress', pattern: 'songket', main: '#6a1620', second: '#e8b84a', accent: '#e8b84a', glasses: true, shoe: '#2a1d1a', scale: 0.92, wide: 1.06},
    tukang: {skin: '#eccaa8', hair: '#d8d4d0', hairStyle: 'bald', hat: 'saluak', hatCol: '#1c1a20', hatBand: '#e8b84a', outfit: 'vest', main: '#26232c', second: '#e8b84a', accent: '#e8b84a', pants: '#26232c', mustache: true, glasses: true, shoe: '#1a1618', wide: 1.08},
    pakman: {skin: '#eccaa8', hair: '#1f1a1a', hairStyle: 'part', hat: 'caping', hatCol: '#d8b868', outfit: 'vest', pattern: 'checks', main: '#4a6a8a', second: '#f4ead6', accent: '#2c3449', pants: '#5a4a3a', mustache: true, shoe: '#3a2620'},
    uni: {skin: '#f2d6bd', hair: '#3a2420', hairStyle: 'bob', outfit: 'dress', dots: '#f4ead6', main: '#2f6f73', second: '#f4ead6', accent: '#f2b234', shoe: '#2a1d1a'},
    sari: {skin: '#f0d2b6', hair: '#1f1a1a', hairStyle: 'pigtail', outfit: 'kid', main: '#e85a8a', second: '#f4ead6', accent: '#f2b234', scale: 0.6, headK: 1.25, shoe: '#3a2620'},
  },
  shapes: {rizal: S(1.1, 0.95, 2.7), nenek: S(1.0, 0.98, 2.2), tukang: S(0.96, 1.06, 2.1, 0.05), pakman: S(1.06, 0.95, 2.7), uni: S(0.98, 1.02, 2.0), sari: S(1.1, 1.0, 2.2)},
};
