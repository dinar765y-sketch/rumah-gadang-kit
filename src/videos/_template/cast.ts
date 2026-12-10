import type {Look} from '../../engine/chars/charparts';
// Cast khusus video ini (tidak perlu mengubah engine). Tambah/timpa tokoh di sini; lihat references/10_VARIASI_ANTAR_VIDEO.md
export const CAST: {looks: Record<string, Look>; shapes: Record<string, {w: number; h: number; jaw: number; sq: number; sk: number; lean: number; tilt: number}>} = {looks: {}, shapes: {}};
