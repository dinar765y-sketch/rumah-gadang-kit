// Posisi pemain dan benda per frame. Toko di sekitar x=0, rumah Bu Tini di sekitar x=20.
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  jarum: number; karung: boolean; stiker: boolean; ganjal: boolean; kucing: boolean; buku: string | null};
const KURSI: V3 = [-2.1, 0, 6.6], KIRI: V3 = [-0.95, 0, 7.45], KANAN: V3 = [0.95, 0, 7.0], DUDUK: V3 = [0, 0, 7.32];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  let jarum = 0, karung = false, stiker = false, ganjal = false, kucing = false, buku: string | null = null;
  const naik = (at: number, v: number) => v * cl((lf - at) / 8);
  const juragan = (o: Partial<PersonP> = {}) => P.push({who: 'juragan', p: KURSI, sit: true, act: 'talk', expr: 'smug', ...o});
  const buyer = (o: Partial<PersonP> = {}) => P.push({who: 'butini', p: KIRI, act: 'idle', expr: 'neutral', ...o});
  const boy = (o: Partial<PersonP> = {}) => P.push({who: 'karyawan', p: KANAN, act: 'idle', expr: 'happy', ...o});
  switch (s.name) {
    case 'hook': juragan({expr: 'grin'}); boy(); buyer(); karung = true; jarum = 5; break;
    case 'santai': { const t = W('santai', 'teriak'); juragan({expr: 'happy'}); buyer();
      boy({...seq(lf, [[0, 'idle', 'happy'], [t, 'present', 'grin']]), talk: lf > t}); karung = true; jarum = 5; break; }
    case 'curiga': P.push({who: 'butini', p: [19.5, 0, 7.0], ...seq(lf, [[0, 'idle', 'worried'], [W('curiga', 'kempes'), 'shrug', 'shock']])}); break;
    case 'rumah': { const a = W('rumah', 'Anaknya'), k = W('rumah', 'Kucingnya');
      P.push({who: 'suami', p: [19.15, 0, 7.0], act: 'idle', expr: lf < a ? 'surprised' : 'sad'});
      P.push({who: 'butini', p: [20.0, 0, 6.85], ...seq(lf, [[0, 'point', 'angry'], [a, 'point', 'rage'], [k, 'point', 'angry']]), talk: true, gaze: lf < a ? [19.15, 1, 7] : [20.9, 0.8, 7.1]});
      P.push({who: 'ujang', p: [20.9, 0, 7.1], act: 'idle', expr: lf < a ? 'neutral' : 'worried'}); kucing = true; break; }
    case 'protes': { const t = W('protes', 'nunjuk'); juragan();
      buyer({act: 'talk', expr: 'angry', talk: lf < t});
      boy({...seq(lf, [[0, 'idle', 'fake'], [t, 'point', 'grin']]), dir: -1, talk: lf > t}); karung = true; jarum = 5; break; }
    case 'petugas': { const t = W('petugas', 'Sah');
      P.push({who: 'petugas', p: [-0.85, 0, 7.05], ...seq(lf, [[0, 'idle', 'neutral'], [t - 6, 'point', 'proud']])});
      boy({expr: 'fake'}); juragan({act: 'idle', expr: 'smirk'}); jarum = 0; stiker = lf >= t; break; }
    case 'balik': { const a = W('balik', 'Bawa'); juragan(); boy({expr: 'neutral'});
      buyer({expr: 'smirk'}); if (lf >= a) P.push({who: 'ujang', p: [-1.45, 0, 7.55], act: 'wave', expr: 'happy'}); stiker = true; break; }
    case 'posyandu': buyer({act: 'talk', expr: 'smug', talk: true}); boy({expr: 'neutral'});
      P.push({who: 'ujang', p: [-1.45, 0, 7.55], act: 'idle', expr: 'happy'}); stiker = true; buku = 'UJANG 12 kg'; break;
    case 'jarum': { const t = W('jarum', 'nunjuk'); buyer({expr: 'smirk'}); boy({expr: lf < t + 8 ? 'fake' : 'shock'});
      P.push({who: 'ujang', p: DUDUK, sit: true, act: 'idle', expr: 'happy'}); jarum = naik(t, 14); stiker = true; buku = 'UJANG 12 kg'; break; }
    case 'keringat': buyer({act: 'cross', expr: 'smug'}); boy({act: 'shrug', expr: 'worried', sweat: true, talk: true});
      P.push({who: 'ujang', p: DUDUK, sit: true, act: 'idle', expr: 'happy'}); jarum = 14; stiker = true; break;
    case 'emak': { const a = W('emak', 'Satu'), b = W('emak', 'Dua'), c = W('emak', 'Semuanya');
      const i = lf >= c ? 2 : lf >= b ? 1 : 0, at = [a, b, c][i];
      const [ibu, anak, asli] = ([['emak2', 'kid', 15], ['emak3', 'paperboy', 18], ['butini', 'ujang', 12]] as const)[i];
      P.push({who: ibu, p: KIRI, act: i === 2 ? 'point' : 'idle', expr: lf < a ? 'neutral' : 'angry'});
      P.push({who: anak, p: DUDUK, sit: true, act: 'idle', expr: 'happy'}); boy({expr: 'worried', sweat: true});
      jarum = naik(at, asli + 2); buku = `ASLI ${asli} kg`; stiker = true; break; }
    case 'ganjal': { const t = W('ganjal', 'jongkok'), n = W('ganjal', 'nemu');
      P.push({who: 'pakrt', p: lf < t ? [0.8, 0, 7.6] : [0.8, -0.16, 7.6], sit: lf >= t, act: lf < n ? 'idle' : 'point', expr: lf < n ? 'neutral' : 'surprised', dir: -1});
      buyer(); boy({p: [1.5, 0, 6.8], expr: 'worried', sweat: true}); ganjal = true; stiker = true; break; }
    case 'kaget': juragan({act: 'idle', expr: 'shock', sweat: true}); break;
    case 'ganti': { const t = W('ganti', 'geleng');
      P.push({who: 'juragan', p: KANAN, act: 'tired', expr: 'tired', sweat: true});
      buyer({...seq(lf, [[0, 'cross', 'neutral'], [t, 'point', 'smug']]), talk: lf > t});
      karung = true; jarum = naik(10, 4); break; }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, jarum, karung, stiker, ganjal, kucing, buku};
}
