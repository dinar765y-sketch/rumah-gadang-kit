// Kamera: satu take per beat; pindah subjek tiap 1-2 detik (references/03_CAMERA_GRAMMAR.md). Tanda tangan video ini: guncangan genggam saat gempa + sudut rendah.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  rgadang: [[0, 2.3, 5.0], [3.6, 2.3, 1.2]],
  beton: [[6.4, 1.7, 5.2], [2.1, 1.7, 1.4]],
  batu: [[-0.6, 0.12, 6.2], [0.32, 0.12, 0.32]],
  tiang: [[-0.6, 1.0, 6.2], [0.3, 0.9, 0.3]],
  hp: [[-60, 1.3, 6], [0.4, 0.74, 0.02]],
  tiang2: [[-30, 0.8, 6.0], [0.5, 0.8, 0.5]],
  batu2: [[-30, 0.1, 6.0], [0.42, 0.1, 0.42]],
  sambung: [[-89, 1.9, 5.6], [0.5, 0.3, 0.3]],
  lampu: [[-90.7, 2.5, 5.2], [0.4, 0.7, 0.3]],
  reruntuhan: [[6.4, 0.5, 5.8], [1.9, 0.6, 1.5]],
};
const go = (dur = 0.7) => ({move: 'dolly' as const, lead: 0.25, dur, push: 1.06});   // lurus: tidak menembus rumah saat pindah subjek
export const TAKES: Take[] = [
  {name: 'hook', keys: [K(R.hook, 'prop:rgadang', 'FS', -14, -4, 46, {push: 1.1}),
    K(T('hook', 'meruntuhkan'), 'prop:beton', 'FS', 12, 2, 46, go(0.45)),
    K(T('hook', 'kayu'), 'prop:rgadang', 'MS', -10, 6, 46, go(0.6)),
    K(T('hook', 'berdiri'), 'prop:rgadang', 'FS', 0, 9, 52, go(0.7))]},
  {name: 'rizal', keys: [K(R.rizal, 'rizal', 'MS', -12, -6, 42, {push: 1.1}),
    K(T('rizal', 'rumah'), ['rizal', 'prop:beton'], 'FS', 8, 6, 50, go(0.7)),
    K(T('rizal', 'bangga'), 'rizal', 'MCU', 8, 3, 38, go(0.5))]},
  {name: 'ejek', keys: [K(R.ejek, ['rizal', 'prop:rgadang'], 'FS', 20, 6, 52, {push: 1.05}),
    K(T('ejek', 'neneknya'), 'nenek', 'MS', 10, 4, 40, go(0.55)),
    K(T('ejek', 'tua'), 'rizal', 'MCU', -12, 2, 38, go(0.5)),
    K(T('ejek', 'roboh'), 'prop:rgadang', 'FS', 0, -5, 48, go(0.6))]},
  {name: 'nenek', keys: [K(R.nenek, 'nenek', 'MCU', 8, 4, 38, {push: 1.08}),
    K(T('nenek', 'bertumpu'), 'prop:batu', 'MS', 6, 5, 40, go(0.55)),
    K(T('nenek', 'tiangnya'), 'prop:tiang', 'CU', -8, 4, 40, go(0.45)),
    K(T('nenek', 'ditanam'), ['nenek', 'sari'], 'MS', -10, 4, 42, go(0.55))]},
  {name: 'tetangga', keys: [K(R.tetangga, ['pakman', 'uni'], 'MS', 6, 6, 44, {push: 1.05}),
    K(T('tetangga', 'Disenggol'), 'pakman', 'MCU', -10, 3, 38, go(0.5)),
    K(T('tetangga', 'Nek'), 'nenek', 'MCU', 14, 3, 38, go(0.45))]},
  {name: 'gempa', keys: [K(R.gempa, 'prop:hp', 'FS', 0, 0, 38, {push: 1.08})]},
  {name: 'beton', keys: [K(R.beton, ['rizal', 'prop:beton'], 'FS', -10, 6, 50, {push: 1.04}),
    K(T('beton', 'retak'), 'prop:beton', 'MS', 8, 3, 44, go(0.4)),
    K(T('beton', 'ambruk'), 'prop:beton', 'FS', -6, -4, 50, {...go(0.3), roll: 6})]},
  {name: 'lari', keys: [K(R.lari, 'rizal', 'MS', 75, 6, 40, {push: 1.0}),
    K(T('lari', 'yakin'), 'rizal', 'MCU', 22, 4, 38, go(0.5)),
    K(T('lari', 'rata'), 'rizal', 'MS', -72, 26, 42, go(0.6))]},
  {name: 'goyang', keys: [K(R.goyang, 'prop:rgadang', 'FS', -10, -4, 48, {push: 1.06}),
    K(T('goyang', 'berderit'), ['nenek', 'pakman', 'uni'], 'MS', 6, 32, 46, go(0.5)),
    K(T('goyang', 'menari'), 'prop:rgadang', 'FS', 8, 5, 52, go(0.6))]},
  {name: 'reda', keys: [K(R.reda, 'prop:rgadang', 'FS', 0, 7, 52, {push: 1.04}),
    K(T('reda', 'berdiri'), ['rizal', 'nenek'], 'MS', -6, 6, 44, go(0.6))]},
  {name: 'geser', keys: [K(R.geser, 'prop:tiang2', 'MS', 0, 6, 40, {push: 1.08}),
    K(T('geser', 'bergeser'), 'prop:batu2', 'MS', -8, 18, 38, go(0.5))]},
  {name: 'tukang', keys: [K(R.tukang, ['tukang', 'rizal'], 'FS', -8, 6, 48, {push: 1.04}),
    K(T('tukang', 'pasak'), 'prop:sambung', 'MS', 10, 4, 38, go(0.5)),
    K(T('tukang', 'paku'), 'arms:tukang', 'MS', -10, 4, 40, go(0.45)),
    K(T('tukang', 'bergoyang'), ['tukang', 'prop:lampu'], 'FS', 8, 6, 48, go(0.6)),
    K(T('tukang', 'melawan'), 'rizal', 'MS', 6, 3, 40, go(0.5))]},
  {name: 'akhir', keys: [K(R.akhir, ['rizal', 'prop:reruntuhan'], 'MS', 10, 5, 44, {push: 1.06}),
    K(T('akhir', 'menyodorkan'), ['nenek', 'rizal'], 'MS', -4, 6, 44, go(0.6)),
    K(T('akhir', 'Siapa'), 'nenek', 'MCU', -10, -3, 38, go(0.5)),
    K(T('akhir', 'roboh'), 'rizal', 'MCU', 8, 3, 38, go(0.4))]},
];
export const KICKS: Kick[] = [{t: T('beton', 'ambruk'), a: 10, z: 0.05}, {t: T('geser', 'bergeser'), a: 6, z: 0.03}, {t: T('tukang', 'paku'), a: 5, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
// guncangan genggam: awal (cuplikan hook) dan seluruh gempa (dari "gempa datang" sampai reda)
export const SHAKES = [{t: R.hook + 0.15, d: 3.4, a: 0.035}, {t: R.gempa, d: R.reda - R.gempa + 1.2, a: 0.03}];
