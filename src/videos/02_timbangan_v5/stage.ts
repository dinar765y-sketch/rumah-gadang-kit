// Posisi, gerak, dan benda per frame. Lima lokasi: toko (x=0), kantor (-20), dapur (20), posyandu (34), jalan (-34).
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Lokasi = 'toko' | 'kantor' | 'dapur' | 'posyandu' | 'jalan' | 'layar';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  lokasi: Lokasi; lf: number; jarum: number; karung: boolean; anakTimbang: boolean; batu: boolean; stiker: boolean; cap: number;
  ganjal: V3 | null; kucing: V3 | null; buku: string | null; hujanUang: number; silang: boolean; spanduk: boolean; panah: boolean; kempes: boolean; pegang: boolean; judul: boolean; copotK: number; datang: number; chat: number};
const KIRI: V3 = [-0.95, 0, 7.45], KANAN: V3 = [0.95, 0, 7.0], DUDUK: V3 = [0, 0, 7.32], ANTRE1: V3 = [-1.7, 0, 6.85], ANTRE2: V3 = [-2.15, 0, 7.55];
const GANJAL: V3 = [0.22, 0.06, 7.15];
const mix = (a: number, b: number, t: number) => a + (b - a) * cl(t);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const o = {lokasi: 'toko' as Lokasi, jarum: 0, karung: false, anakTimbang: false, batu: false, stiker: false, cap: -1,
    ganjal: null as V3 | null, kucing: null as V3 | null, buku: null as string | null, hujanUang: -1, silang: false, spanduk: false, panah: false, kempes: false, pegang: false, judul: false, copotK: 0, datang: 0, chat: 0};
  // tokoh tidak boleh diam: aksi 'idle' diganti rangkaian gerak yang cocok dengan perannya (standar: diam maksimal 1 detik)
  const CYC: Record<string, [PersonP['act'], PersonP['expr']][]> = {
    default: [['talk', 'neutral'], ['shrug', 'worried'], ['point', 'neutral'], ['present', 'neutral']],
    butini: [['talk', 'angry'], ['point', 'angry'], ['shrug', 'worried'], ['present', 'smirk']],
    karyawan: [['present', 'grin'], ['shrug', 'fake'], ['wave', 'happy'], ['talk', 'grin']],
    emak2: [['talk', 'neutral'], ['point', 'angry'], ['shrug', 'worried'], ['present', 'angry']],
    emak3: [['shrug', 'worried'], ['talk', 'angry'], ['cheer', 'surprised'], ['point', 'neutral']],
    ujang: [['wave', 'happy'], ['cheer', 'happy'], ['wave', 'grin']],
    suami: [['shrug', 'sad'], ['talk', 'worried'], ['point', 'neutral']],
    petugas: [['think', 'neutral'], ['present', 'neutral'], ['point', 'neutral']],
    juragan: [['goyang', 'smug'], ['talk', 'smirk']], cop: [['wave', 'happy'], ['shrug', 'surprised']], nurse: [['present', 'happy'], ['talk', 'happy']], pakrt: [['think', 'neutral'], ['talk', 'neutral']]};
  const HASH: Record<string, number> = {butini: 0, juragan: 11, karyawan: 23, emak2: 7, emak3: 31, ujang: 17, suami: 5, petugas: 13, pakrt: 3, cop: 9, nurse: 19};
  const add = (p: PersonP) => {
    if (p.act && p.act !== 'idle') return P.push(p);
    const c = CYC[p.who] ?? CYC.default, h = lf + (HASH[p.who] ?? 0), list: [number, NonNullable<PersonP['act']>, PersonP['expr']][] = [];
    for (let k = 0; k * 40 <= h + 40; k++) list.push([k * 40, c[k % c.length][0]!, p.expr && p.expr !== 'neutral' ? p.expr : c[k % c.length][1]]);
    const r = seq(h, list); return P.push({...p, ...r, talk: p.talk ?? r.act === 'talk'});
  };
  const naik = (at: number, v: number) => v * cl((lf - at) / 8);
  const buyer = (q: Partial<PersonP> = {}) => add({who: 'butini', p: KIRI, act: 'idle', expr: 'neutral', ...q});
  const boy = (q: Partial<PersonP> = {}) => add({who: 'karyawan', p: KANAN, act: 'idle', expr: 'happy', ...q});
  const antre = (e: PersonP['expr'] = 'neutral') => { add({who: 'emak2', p: ANTRE1, expr: e}); add({who: 'emak3', p: ANTRE2, expr: e}); };
  switch (s.name) {
    case 'hook': add({who: 'juragan', p: [-0.95, 0, 7.35], ...seq(lf, [[0, 'goyang', 'smug'], [24, 'goyang', 'grin']])}); boy({act: 'present', expr: 'grin'});
      add({who: 'emak2', p: ANTRE1, act: 'idle', expr: 'neutral'}); o.karung = true; o.jarum = 5; break;
    case 'santai': { o.lokasi = 'kantor'; const k = W('santai', 'kipasan');
      add({who: 'juragan', p: [-20, 0, 6.8], sit: true, ...seq(lf, [[0, 'goyang', 'closed'], [k, 'goyang', 'happy']])}); break; }
    case 'teriak': { const t = W('teriak', 'teriak'); buyer(); antre();
      boy({...seq(lf, [[0, 'idle', 'happy'], [t, 'cheer', 'grin']]), talk: lf > t}); o.karung = true; o.jarum = 5; break; }
    case 'curiga': { o.lokasi = 'dapur'; const b = W('curiga', 'Biasanya'), k = W('curiga', 'karungnya');
      add({who: 'butini', p: [19.55, 0, 7.0], ...seq(lf, [[0, 'think', 'worried'], [b, 'lookSide', 'worried'], [W('curiga', 'seminggu'), 'shrug', 'worried'], [k, 'pegang', 'shock']])}); o.kempes = lf >= k; break; }
    case 'rumah': { o.lokasi = 'dapur'; const a = W('rumah', 'Anaknya'), k = W('rumah', 'Kucingnya'), j = cl((lf - k - 4) / 14);
      add({who: 'suami', p: [19.1, 0, 7.0], act: lf < a ? 'makan' : 'idle', expr: lf < a ? 'happy' : 'sad'});
      add({who: 'butini', p: [20.0, 0, 6.8], ...seq(lf, [[0, 'point', 'angry'], [a, 'point', 'rage'], [k, 'point', 'rage']]), talk: true, gaze: lf < a ? [19.1, 1, 7] : [20.9, 0.8, 7.1]});
      add({who: 'ujang', p: [20.9, 0, 7.15], act: lf >= a && lf < k ? 'makan' : 'idle', expr: lf < a ? 'neutral' : lf < k ? 'happy' : 'worried'});
      if (lf >= k - 6) o.kucing = [20.55, 0.35 * Math.sin(Math.PI * j), 7.8]; break; }
    case 'protes': { const t = W('protes', 'nunjuk'); antre();
      buyer({act: 'pegang', expr: 'rage', talk: lf < t}); o.kempes = true;
      boy({...seq(lf, [[0, 'shrug', 'fake'], [t, 'point', 'grin']]), dir: -1, talk: lf > t}); o.karung = true; o.jarum = 5; break; }
    case 'petugas': { const t = W('petugas', 'Sah'), st = W('petugas', 'nempel'), u = lf / Math.max(1, W('petugas', 'ngecek'));
      add({who: 'petugas', p: [mix(-2.3, -0.85, u), 0, 7.05], ...(u < 1 ? {act: 'walk' as const, expr: 'neutral' as const} : seq(lf, [[0, 'think', 'neutral'], [st, 'stempel', 'proud']]))});
      boy({act: 'idle', expr: 'fake'}); o.batu = u >= 1; o.jarum = naik(W('petugas', 'ngecek') + 3, 5); o.stiker = lf >= t; o.cap = lf - t; break; }
    case 'balik': { o.lokasi = 'jalan'; const u = lf / 95;
      add({who: 'butini', p: [-35.6 + 1.9 * cl(u), 0, 7.4], act: u < 1 ? 'walk' : 'idle', expr: 'smirk', pace: 1.7});
      add({who: 'ujang', p: [-36.15 + 1.9 * cl(u), 0, 7.65], act: u < 1 ? 'walk' : 'idle', expr: 'happy', pace: 2.2});
      add({who: 'cop', p: [-32.7, 0, 6.5], act: 'wave', expr: 'happy'}); break; }
    case 'polisi': o.lokasi = 'jalan'; break;
  }
  if (s.name === 'polisi') { const a = W('polisi', 'anaknya');
    o.silang = lf < a - 8; add({who: 'cop', p: [-32.7, 0, 6.5], ...seq(lf, [[0, 'wave', 'happy'], [14, 'shrug', 'surprised']])});
    add({who: 'butini', p: [-33.7, 0, 7.4], act: 'present', expr: 'smug'});
    add({who: 'ujang', p: [-34.25, 0, 7.65], act: lf >= a - 6 ? 'cheer' : 'idle', expr: 'grin'}); }
  switch (s.name) {
    case 'posyandu': o.lokasi = 'posyandu';
      add({who: 'ujang', p: [34, 0, 7.32], sit: true, act: 'wave', expr: 'grin'});
      add({who: 'nurse', p: [34.9, 0, 7.0], act: 'present', expr: 'happy', dir: -1});
      add({who: 'butini', p: [33.1, 0, 7.4], act: 'talk', expr: 'proud', talk: true});
      add({who: 'emak3', p: [32.6, 0, 6.4], act: 'idle', expr: 'neutral'}); o.buku = '12 kg'; break;
    case 'jarum': { const t = W('jarum', 'nunjuk'), d = W('jarum', 'timbangan'), u = cl(lf / Math.max(1, d)); antre(lf < t + 8 ? 'neutral' : 'shock');
      buyer({expr: 'smirk', act: u < 1 ? 'present' : 'point'}); boy({...seq(lf, [[0, 'idle', 'fake'], [t + 10, 'kaget', 'shock']])});
      add({who: 'ujang', p: [mix(-0.5, DUDUK[0], u), 0.28 * Math.sin(Math.PI * u), mix(7.55, DUDUK[2], u)], sit: true, act: u < 1 ? 'cheer' : 'idle', expr: u < 1 ? 'grin' : 'happy'});
      o.anakTimbang = u >= 1; o.jarum = naik(t, 14); o.stiker = true; o.buku = '12 kg'; break; }
    case 'keringat': buyer({act: 'cross', expr: 'smug'}); boy({act: 'shrug', expr: 'worried', sweat: true, talk: true}); antre('angry');
      add({who: 'ujang', p: DUDUK, sit: true, act: 'wave', expr: 'happy'}); o.jarum = 14; o.stiker = true; break;
    case 'grup': o.lokasi = 'layar'; o.chat = 1 + (lf >= W('grup', 'ikut') ? 1 : 0) + (lf >= W('grup', 'nimbang') ? 1 : 0); break;
    case 'emak': { const a = W('emak', 'Satu'), b = W('emak', 'Dua'), c = W('emak', 'Semuanya');
      const i = lf >= c ? 2 : lf >= b ? 1 : 0, at = [a, b, c][i];
      const [ibu, anak, asli] = ([['emak2', 'kid', 15], ['emak3', 'paperboy', 18], ['butini', 'ujang', 12]] as const)[i];
      add({who: ibu, p: KIRI, act: lf < a ? 'present' : Math.floor((lf - a) / 26) % 2 ? 'cross' : 'point', expr: lf < a ? 'neutral' : 'rage'});
      add({who: anak, p: DUDUK, sit: true, act: 'wave', expr: 'happy'}); boy({act: 'tired', expr: 'worried', sweat: true});
      if (ibu !== 'emak2') add({who: 'emak2', p: ANTRE1, expr: 'angry'});
      if (ibu !== 'emak3') add({who: 'emak3', p: ANTRE2, ...(i === 2 ? {act: 'cheer' as const} : {}), expr: 'angry'});
      o.jarum = naik(at, asli + 2); o.buku = `${asli} kg`; o.stiker = true; break; }
    case 'ganjal': { const j = W('ganjal', 'jongkok'), n = W('ganjal', 'nemu');
      add({who: 'pakrt', p: [0.85, 0, 7.55], ...seq(lf, [[0, 'think', 'neutral'], [j, 'jongkok', 'smirk'], [n, 'jongkokTunjuk', 'surprised']])});
      buyer({expr: 'angry', act: 'cross'}); boy({p: [1.55, 0, 6.75], act: 'tired', expr: 'worried', sweat: true});
      o.ganjal = GANJAL; o.panah = lf >= n; o.stiker = true; break; }
    case 'copot': { const d = W('copot', 'dicopot'), a = W('copot', 'tiap'), u = cl((lf - d) / 10), w = cl((lf - a) / 26);
      add(lf < d + 12 ? {who: 'karyawan', p: [0.62, 0, 7.5], act: 'jongkok', expr: 'smirk', gaze: [0.3, 0.2, 7.2]} : {who: 'karyawan', ...seq(lf, [[0, 'present', 'grin'], [a, 'present', 'fake']]), p: [0.62, 0, 7.5]});
      add({who: 'petugas', p: [mix(-1.55, -0.95, w), 0, 7.15], act: w < 1 && lf >= a ? 'walk' : 'idle', expr: 'neutral'});
      o.ganjal = lf < d + 12 ? [mix(GANJAL[0], 0.62, u), GANJAL[1] + 0.22 * u, mix(GANJAL[2], 7.58, u)] : null; o.pegang = lf >= d + 12 && lf < d + 22; break; }
    case 'kaget': o.lokasi = 'kantor'; add({who: 'juragan', p: [-20, 0, 7.3], act: 'kaget', lf, expr: 'shock', sweat: true, gaze: 'cam'}); o.hujanUang = lf; break;
    case 'ganti': { const d = W('ganti', 'Dan'), g = W('ganti', 'geleng'), u = lf / Math.max(1, d); o.spanduk = true; o.judul = lf < 48; add({who: 'emak2', p: [-1.3, 0, 6.7], expr: 'smug'}); add({who: 'emak3', p: [-1.75, 0, 7.15], expr: 'smug'});
      add({who: 'juragan', p: [mix(1.05, 0.95, u), 0, mix(6.62, 7.0, u)], gaze: 'cam', act: u < 1 ? 'angkut' : 'tired', expr: 'tired', sweat: true});
      buyer({...seq(lf, [[0, 'present', 'neutral'], [W('ganti', 'karung'), 'point', 'neutral'], [g - 14, 'cross', 'smug']]), talk: lf > g + 8, ...(lf >= g && lf < g + 28 ? {turn: 0.6 * Math.sin((lf - g) * 0.55)} : {})});
      o.karung = lf >= d; o.jarum = naik(d, 4); break; }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, lf, ...o};
}
