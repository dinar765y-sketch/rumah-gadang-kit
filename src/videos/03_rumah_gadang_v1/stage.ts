// Posisi, gerak, dan benda per frame. Lokasi: halaman kampung (x=0), sawah (x=30), kolong rumah (x=-30), layar HP (x=-60).
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
export type Lokasi = 'halaman' | 'sawah' | 'kolong' | 'layar' | 'serambi';
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number;
  lokasi: Lokasi; f: number; lf: number; u: number; retak: number; goyang: number; geser: number; debu: number; sore: boolean;
  cangkir: boolean; cangkir2: boolean; pasak: boolean; paku: boolean};
const BANGKU: V3 = [-1.6, 0, 7.0];
const mix = (a: number, b: number, t: number) => a + (b - a) * cl(t);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const o = {lokasi: 'halaman' as Lokasi, u: 0, retak: 0, goyang: 0, geser: 0, debu: 0, sore: false, cangkir: false, cangkir2: false, pasak: false, paku: false};
  // tokoh tidak boleh diam: 'idle' diganti rangkaian gerak sesuai peran (standar: diam maksimal 1 detik)
  const CYC: Record<string, [PersonP['act'], PersonP['expr']][]> = {
    default: [['talk', 'neutral'], ['shrug', 'worried'], ['point', 'neutral']],
    rizal: [['talk', 'smug'], ['point', 'smug'], ['shrug', 'smirk'], ['cheer', 'grin']], nenek: [['present', 'smirk'], ['talk', 'smirk']],
    tukang: [['talk', 'happy'], ['present', 'happy'], ['point', 'happy']], pakman: [['shrug', 'worried'], ['talk', 'worried'], ['point', 'neutral']],
    uni: [['talk', 'worried'], ['shrug', 'worried']], sari: [['wave', 'happy'], ['cheer', 'happy']]};
  const HASH: Record<string, number> = {rizal: 0, nenek: 11, tukang: 23, pakman: 7, uni: 31, sari: 17};
  const add = (p: PersonP) => {
    if (p.act && p.act !== 'idle') return P.push(p);
    const c = CYC[p.who] ?? CYC.default, h = lf + (HASH[p.who] ?? 0), list: [number, NonNullable<PersonP['act']>, PersonP['expr']][] = [];
    for (let k = 0; k * 40 <= h + 40; k++) list.push([k * 40, c[k % c.length][0]!, p.expr && p.expr !== 'neutral' ? p.expr : c[k % c.length][1]]);
    const r = seq(h, list); return P.push({...p, ...r, talk: p.talk ?? r.act === 'talk'});
  };
  const nenek = (q: Partial<PersonP> = {}) => add({who: 'nenek', p: BANGKU, sit: true, expr: 'smirk', ...q});
  switch (s.name) {
    case 'hook': { const m = W('hook', 'meruntuhkan'), pk = W('hook', 'paku'), b = W('hook', 'berdiri');
      o.u = cl((lf - m) / 26); o.retak = 3; o.goyang = lf < pk + 10 ? 1 : cl(1 - (lf - pk - 10) / 26); o.debu = o.u > 0.05 ? cl((lf - m) / 18) * (1 - cl((lf - b) / 70)) : 0;
      nenek({act: 'makan'}); o.cangkir = true; break; }
    case 'rizal': add({who: 'rizal', p: [3.3, 0, 8.0], ...seq(lf, [[0, 'proud', 'grin'], [W('rizal', 'bangga'), 'cheer', 'grin']]), talk: lf < W('rizal', 'bangga')}); break;
    case 'ejek': { const n = W('ejek', 'neneknya');
      add({who: 'rizal', p: [3.3, 0, 8.0], act: 'point', expr: 'smug', dir: -1, talk: true}); nenek({expr: lf < n ? 'neutral' : 'smirk'});
      add({who: 'pakman', p: [2.0, 0, 8.2], expr: 'smirk'}); break; }
    case 'nenek': nenek({act: 'present'}); add({who: 'sari', p: [-2.6, 0, 7.5]}); break;
    case 'tetangga': nenek({expr: 'smirk'}); add({who: 'pakman', p: [-0.4, 0, 7.9], act: 'shrug', expr: 'worried', talk: true, dir: 1}); add({who: 'uni', p: [0.7, 0, 7.7], expr: 'worried'}); add({who: 'rizal', p: [3.3, 0, 8.0], expr: 'smug'}); break;
    case 'gempa': o.lokasi = 'layar'; o.sore = true; o.goyang = 1; break;
    case 'beton': { const r = W('beton', 'retak'), a = W('beton', 'ambruk'); o.sore = true; o.retak = lf < r ? 1 : lf < a ? 2 : 3; o.goyang = 1; o.u = cl((lf - a) / 26); o.debu = o.u > 0 ? cl((lf - a) / 20) : 0;
      add({who: 'rizal', p: [3.0, 0, 8.1], ...seq(lf, [[0, 'think', 'worried'], [r, 'kaget', 'shock']]), sweat: lf >= r}); break; }
    case 'lari': o.lokasi = 'sawah'; o.sore = true; add({who: 'rizal', p: [mix(23, 37, lf / 120), 0, 7.6], act: 'walk', expr: 'worried', pace: 2.8, sweat: true}); break;
    case 'goyang': o.sore = true; o.goyang = 1; o.u = 1; o.debu = 1 - cl(lf / 90) * 0.4; o.cangkir = true; nenek({act: 'makan'});
      add({who: 'pakman', p: [-0.4, 0, 8.1], act: 'jongkok', expr: 'shock'}); add({who: 'uni', p: [0.5, 0, 7.9], act: 'jongkok', expr: 'shock'}); break;
    case 'reda': o.sore = true; o.u = 1; o.goyang = 1 - cl(lf / 40); o.debu = 0.6 * (1 - cl(lf / 70)); o.cangkir = true; nenek({act: 'makan'});
      add({who: 'rizal', p: [mix(3.4, 0.9, lf / 50), 0, 8.2], act: lf < 50 ? 'walk' : 'kaget', expr: 'shock', pace: 2.0, sweat: true}); add({who: 'pakman', p: [2.3, 0, 7.3], act: 'shrug', expr: 'surprised'}); break;
    case 'geser': o.lokasi = 'kolong'; o.sore = true; o.geser = cl(lf / 24); break;
    case 'tukang': { const ps = W('tukang', 'pasak'), pk = W('tukang', 'paku'), g = W('tukang', 'bergoyang');
      o.lokasi = 'serambi'; o.sore = true; o.goyang = lf >= g ? 0.9 : 0; o.pasak = lf >= ps + 12 && lf < pk; o.paku = lf >= pk;
      add({who: 'tukang', p: [-90.2, 0, 7.6], ...seq(lf, [[0, 'talk', 'happy'], [ps, 'present', 'happy'], [pk - 4, 'shrug', 'smug'], [g - 4, 'goyang', 'happy']]), talk: true});
      add({who: 'rizal', p: [-88.8, 0, 8.0], act: 'think', expr: 'worried'}); break; }
    case 'akhir': { const m = W('akhir', 'menyodorkan'), r = W('akhir', 'roboh'); o.sore = true; o.u = 1; o.cangkir2 = lf >= m - 4;
      add({who: 'rizal', p: [4.4, 0, 7.9], sit: true, act: 'tired', expr: lf < r ? 'sad' : 'tired', sweat: true});
      add({who: 'nenek', p: [3.1, 0, 7.8], ...seq(lf, [[0, 'talk', 'smirk'], [m - 4, 'present', 'smirk'], [W('akhir', 'Siapa'), 'talk', 'smug']]), talk: lf >= W('akhir', 'Siapa') || lf < m - 4, dir: 1}); break; }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17, nStoryCars: 0, lf, f, ...o};
}
