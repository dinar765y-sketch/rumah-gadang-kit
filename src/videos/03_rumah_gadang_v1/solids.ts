// Benda padat untuk pemeriksa logika dan kamera: [x0, x1, y0, y1, z0, z1, nama]
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];   // rumah adalah subjek kamera, bukan penghalang
export const LOGIC_SOLIDS: Box[] = [[-3.6, 3.6, 0, 4.6, 3.4, 6.7, 'rumah gadang'], [4.3, 8.5, 0, 3.4, 3.8, 6.8, 'rumah beton'], [-6.5, -4.7, 0, 2.5, 4.9, 6.0, 'rangkiang'], [3.9, 5.0, 0, 1.3, 7.2, 7.5, 'papan proyek']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
