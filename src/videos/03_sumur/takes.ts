// Sumur di Musim Hujan camera: 22 takes, one per beat (patterns P01-P17 of references/10). Angles found with the gates search, then refined on stills.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {PROPS as VILLAGE_PROPS} from '../../engine/kits/village/villageData';
export const PROPS: Props = VILLAGE_PROPS;
export const TAKES: Take[] = [
  {name: 'hook_a', keys: [K(R.hook_a, ['buwarung','warga3'], 'WS', -20, 14, 44, {push: 1.06})]},
  {name: 'hook_b', keys: [K(R.hook_b, 'pakkarto', 'MS', 60, 6, 38, {push: 1.1})]},
  {name: 'sungai', keys: [K(R.sungai, 'prop:river', 'WS', -40, 46, 46, {push: 1.04})]},
  {name: 'lurah', keys: [K(R.lurah, 'lurah', 'MCU', -40, 4, 38, {push: 1.1})]},
  {name: 'warung', keys: [K(R.warung, 'buwarung', 'MCU', -40, 3, 38, {push: 1.06})]},
  {name: 'anak', keys: [K(R.anak, 'anaksd', 'MCU', -60, 3, 38, {push: 1.06})]},
  {name: 'gali', keys: [K(R.gali, 'pakkarto', 'MS', 20, 5, 40, {push: 1.08})]},
  {name: 'meter', keys: [K(R.meter, 'pakkarto', 'MS', 0, 0, 40, {push: 1.04})]},
  {name: 'hari', keys: [K(R.hari, 'prop:tangan', 'CU', -40, 6, 34, {push: 1.12})]},
  {name: 'tangan', keys: [K(R.tangan, 'prop:tali', 'CU', -40, 6, 34, {push: 1.1})]},
  {name: 'koin', keys: [K(R.koin, 'pemuda', 'MCU', 40, 4, 38, {push: 1.06})]},
  {name: 'dalam', keys: [K(R.dalam, 'pakkarto', 'FS', 0, 0, 38, {push: 1.08})]},
  {name: 'basah', keys: [K(R.basah, 'prop:bottom', 'CU', 0, 0, 34, {push: 1.1})]},
  {name: 'berhenti', keys: [K(R.berhenti, ['buwarung','warga1'], 'WS', 0, 14, 44, {push: 1.02})]},
  {name: 'retak', keys: [K(R.retak, 'pos:2,0,2,1.4', 'CU', 0, 78, 36, {push: 1.06})]},
  {name: 'kering', keys: [K(R.kering, 'buwarung', 'MCU', -40, 4, 38, {push: 1.08})]},
  {name: 'antre', keys: [K(R.antre, 'pos:-4,0,4,3.6', 'WS', -20, 52, 44, {push: 1.04})]},
  {name: 'penuh', keys: [K(R.penuh, 'prop:bottom', 'CU', 0, 12, 34, {push: 1.08})]},
  {name: 'lurah2', keys: [K(R.lurah2, 'lurah', 'MS', -40, 6, 40, {push: 1.05})]},
  {name: 'isi', keys: [K(R.isi, 'pakkarto', 'MCU', -20, 4, 38, {push: 1.08})]},
  {name: 'papan', keys: [K(R.papan, 'prop:papan', 'MCU', -20, 4, 36, {push: 1.08})]},
  {name: 'akhir', why: 'P05 low angle: the kid says Pak Sumur, then Karto, deadpan', keys: [K(R.akhir, 'anaksd', 'MCU', 20, -6, 36, {push: 1.14}), K(T('akhir', 'tidak'), 'pakkarto', 'MCU', -20, -4, 36, {push: 1.1})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
