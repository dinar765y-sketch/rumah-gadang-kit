// Benda padat untuk pemeriksa logika dan kamera: [x0, x1, y0, y1, z0, z1, nama]
type Box = [number, number, number, number, number, number, string];
const DINDING: Box[] = [[-3.1, 3.1, 0, 2.8, 5.18, 5.38, 'dinding toko'], [-23.5, -16.5, 0, 3.4, 5.18, 5.38, 'dinding kantor'],
  [16.5, 23.5, 0, 3.4, 5.18, 5.38, 'dinding dapur'], [30.5, 37.5, 0, 3.4, 5.18, 5.38, 'dinding posyandu'], [-33.1, -31.6, 0, 2.0, 5.3, 6.0, 'pos polisi']];
export const SOLIDS: Box[] = [...DINDING];
export const LOGIC_SOLIDS: Box[] = [...DINDING, [-0.45, 0.45, 0, 0.3, 6.7, 7.2, 'meja timbang'],
  [-1.7, -0.8, 0, 0.9, 5.7, 6.15, 'tumpukan karung'], [1.18, 2.32, 0, 0.6, 5.8, 6.35, 'bak beras'], [-3.4, -2.2, 0, 0.9, 5.9, 6.45, 'motor kiri'], [2.3, 3.4, 0, 0.9, 6.2, 6.8, 'motor kanan'],
  [-19.45, -18.65, 0, 0.7, 6.2, 6.8, 'meja uang'], [20.85, 21.85, 0, 0.6, 5.75, 6.4, 'meja makan'], [-31.9, -30.7, 0, 1.0, 6.4, 7.4, 'mobil patroli']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
