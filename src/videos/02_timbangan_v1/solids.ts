// Benda padat untuk pemeriksa logika dan kamera: [x0, x1, y0, y1, z0, z1, nama]
type Box = [number, number, number, number, number, number, string];
const DINDING: Box[] = [[-4.5, 4.5, 0, 3.4, 5.2, 5.4, 'dinding toko'], [16, 24, 0, 3.4, 5.2, 5.4, 'dinding rumah']];
export const SOLIDS: Box[] = [...DINDING];
export const LOGIC_SOLIDS: Box[] = [...DINDING, [-0.45, 0.45, 0, 0.3, 6.7, 7.2, 'meja timbang'],
  [-3.85, -2.85, 0, 0.9, 5.5, 6.0, 'tumpukan karung'], [2.15, 3.75, 0, 0.9, 5.5, 6.0, 'tumpukan karung']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
