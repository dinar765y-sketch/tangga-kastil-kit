// Tangga Kastil camera: 16 takes, one per beat. K(t, sub, size, AZ, EL, fov, {push}).
// Characters big (MCU/MS, push 1.08-1.12, fov 34-40); inserts are true evidence CU
// (diagram top-down, board, 1902 book). All prop subjects use the 'prop:' prefix.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {PROPS as CASTLE_PROPS} from '../../engine/kits/castle/castleData';
export const PROPS: Props = CASTLE_PROPS;
export const TAKES: Take[] = [
  {name: 'hook', keys: [K(R.hook, 'penyerang', 'MS', -30, 10, 38, {push: 1.1})]},
  {name: 'tangga', keys: [K(R.tangga, 'prop:stair', 'WS', 40, 25, 44, {push: 1.0}), K(T('tangga', 'berputar'), 'prop:stair', 'FS', 25, 45, 38, {push: 1.08})]},
  {name: 'serbuan', keys: [K(R.serbuan, ['kapten', 'penyerang'], 'WS', 0, 35, 46, {push: 1.0})]},
  {name: 'selamat', keys: [K(R.selamat, 'selamat', 'MCU', -20, 0, 36, {push: 1.1})]},
  {name: 'nah', keys: [K(R.nah, 'pembela', 'MCU', 25, 5, 36, {push: 1.1})]},
  {name: 'diagram', keys: [K(R.diagram, 'prop:diagram', 'CU', 0, 78, 34, {push: 1.05})]},
  {name: 'tangan', keys: [K(R.tangan, 'penyerang', 'CU', -20, 0, 34, {push: 1.02, arc: 0})]},
  {name: 'ayunan', keys: [K(R.ayunan, 'penyerang', 'MS', -45, 0, 38, {push: 1.08}), K(T('ayunan', 'batu'), 'penyerang', 'MS', 20, 0, 38, {push: 1.08})]},
  {name: 'pembela', keys: [K(R.pembela, 'pembela', 'MS', 30, 0, 38, {push: 1.1}), K(T('pembela', 'bebas'), 'pembela', 'MS', -20, 0, 38, {push: 1.1})]},
  {name: 'tusuk', keys: [K(R.tusuk, ['penyerang', 'pembela'], 'MS', 0, 0, 40, {push: 1.08})]},
  {name: 'papan', keys: [K(R.papan, 'prop:board', 'MCU', 15, 5, 36, {push: 1.1})]},
  {name: 'buku', keys: [K(R.buku, 'prop:book', 'MCU', -20, 10, 36, {push: 1.1})]},
  {name: 'survei', keys: [K(R.survei, 'prop:castle2', 'WS', 30, 15, 46, {push: 1.0}), K(T('survei', 'Tangga'), 'tukang', 'MCU', -25, 5, 36, {push: 1.1})]},
  {name: 'kidal', keys: [K(R.kidal, 'kidal', 'MCU', 20, 0, 36, {push: 1.1})]},
  {name: 'tanya', keys: [K(R.tanya, 'selamat', 'MCU', -15, 0, 36, {push: 1.12})]},
  {name: 'akhir', keys: [K(R.akhir, 'prop:stair', 'CU', 45, 5, 34, {push: 1.05, arc: 0, smooth: 0}), K(T('akhir', 'senjata'), 'prop:tower', 'WS', 0, 10, 46, {push: 1.0})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
