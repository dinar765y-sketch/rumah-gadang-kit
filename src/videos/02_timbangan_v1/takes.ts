// Kamera: satu take per beat, dorong masuk mendarat pada kata penting (references/03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  dial: [[0, 1.3, 6.68], [0.4, 0.48, 0.04]],
  ganjal: [[0.27, 0.12, 7.22], [0.22, 0.16, 0.08]],
  karung: [[20.0, 0.2, 7.5], [0.34, 0.22, 0.2]],
  kucing: [[20.55, 0.25, 7.8], [0.18, 0.24, 0.12]],
  buku: [[-0.82, 1.82, 7.2], [0.32, 0.11, 0.02]],
  hari: [[20.75, 1.75, 5.42], [0.46, 0.24, 0.02]],
};
const go = (dur = 0.8) => ({move: 'arc' as const, lead: 0.25, dur, push: 1.06});
export const TAKES: Take[] = [
  {name: 'hook', keys: [K(R.hook, 'juragan', 'MS', -14, 6, 40, {push: 1.1}),
    K(T('hook', 'beras', 2), 'prop:dial', 'MS', 8, 4, 38, go(0.9))]},
  {name: 'santai', keys: [K(R.santai, 'juragan', 'FS', -16, 8, 40, {push: 1.05}),
    K(T('santai', 'kipasan'), 'arms:juragan', 'MS', -10, 4, 38, go()),
    K(T('santai', 'sementara'), ['karyawan', 'butini'], 'MS', 4, 6, 42, go(1.0)),
    K(T('santai', 'Lima'), 'karyawan', 'MCU', 14, 3, 38, go(0.6))]},
  {name: 'curiga', keys: [K(R.curiga, 'butini', 'MCU', 6, 5, 40, {push: 1.08}),
    K(T('curiga', 'Biasanya'), ['butini', 'prop:karung'], 'FS', -10, 12, 42, go()),
    K(T('curiga', 'Kamis'), 'prop:hari', 'MS', 0, 0, 36, go(0.6)),
    K(T('curiga', 'karungnya'), 'prop:karung', 'MS', 8, 18, 38, go(0.6))]},
  {name: 'rumah', keys: [K(R.rumah, 'suami', 'MCU', -8, 4, 40, {push: 1.07}),
    K(T('rumah', 'Anaknya'), 'ujang', 'MCU', 10, 6, 40, go(0.5)),
    K(T('rumah', 'Kucingnya'), 'prop:kucing', 'MS', 4, 14, 38, go(0.5))]},
  {name: 'protes', keys: [K(R.protes, ['butini', 'karyawan'], 'MS', 2, 6, 42, {push: 1.05}),
    K(T('protes', 'nunjuk'), ['karyawan', 'prop:dial'], 'MS', 10, 4, 40, go()),
    K(T('protes', 'Lima'), 'prop:dial', 'MS', 2, 2, 36, go(0.6))]},
  {name: 'petugas', keys: [K(R.petugas, ['petugas', 'prop:dial'], 'FS', -6, 8, 42, {push: 1.06}),
    K(T('petugas', 'stiker'), 'prop:dial', 'MS', -4, 2, 36, go(0.7))]},
  {name: 'balik', keys: [K(R.balik, 'butini', 'MS', -8, 5, 40, {push: 1.08}),
    K(T('balik', 'Bawa', 2), ['butini', 'ujang'], 'FS', -6, 8, 40, go(0.7))]},
  {name: 'posyandu', keys: [K(R.posyandu, ['butini', 'ujang', 'prop:buku'], 'MS', -4, 3, 40, {push: 1.08})]},
  {name: 'jarum', keys: [K(R.jarum, ['ujang', 'prop:dial'], 'FS', 6, 8, 40, {push: 1.05}),
    K(T('jarum', 'Jarumnya'), 'prop:dial', 'MS', 0, 2, 36, go(0.7))]},
  {name: 'keringat', keys: [K(R.keringat, 'karyawan', 'MCU', 14, 4, 40, {push: 1.1})]},
  {name: 'emak', keys: [K(R.emak, ['prop:buku', 'prop:dial', 'pos:0,0.55,7.3,0.25'], 'FS', 0, 8, 42, {push: 1.08}),
    K(T('emak', 'Semuanya'), ['prop:buku', 'prop:dial'], 'MS', -4, 4, 40, go(0.7))]},
  {name: 'ganjal', keys: [K(R.ganjal, 'pakrt', 'MS', 12, 8, 40, {push: 1.05}),
    K(T('ganjal', 'ngintip'), ['pakrt', 'prop:ganjal'], 'MS', 4, 10, 40, go()),
    K(T('ganjal', 'ganjalan'), 'prop:ganjal', 'MS', -6, 10, 38, go(0.7))]},
  {name: 'kaget', keys: [K(R.kaget, 'juragan', 'MCU', -12, 3, 38, {push: 1.14})]},
  {name: 'ganti', keys: [K(R.ganti, ['butini', 'juragan'], 'FS', 0, 8, 42, {push: 1.05}),
    K(T('ganti', 'karung'), 'prop:dial', 'MS', 4, 2, 36, go(0.7)),
    K(T('ganti', 'Bu'), 'butini', 'MCU', -10, 3, 38, go(0.7))]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
