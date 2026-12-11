import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {PROPS as MART_PROPS} from '../../engine/kits/minimart/minimartData';
export const PROPS: Props = MART_PROPS;
export const TAKES: Take[] = [
  {name: 'label', keys: [K(R.label, 'prop:label', 'CU', 80, 4, 34, {push: 1.12})]},
  {name: 'pos', keys: [K(R.pos, 'prop:display', 'CU', 10, 4, 34, {push: 1.12})]},
  {name: 'rina', keys: [K(R.rina, 'woman', 'MCU', -30, 4, 38, {push: 1.08})]},
  {name: 'queue', keys: [K(R.queue, ['woman','oldman'], 'FS', 20, 24, 44, {push: 1.05})]},
  {name: 'bapak', keys: [K(R.bapak, 'bapakhijau', 'MCU', 60, 4, 38, {push: 1.08})]},
  {name: 'anak', keys: [K(R.anak, 'anakmuda', 'MCU', -50, 4, 38, {push: 1.06})]},
  {name: 'kasir', keys: [K(R.kasir, 'kasir', 'MCU', 50, 14, 38, {push: 1.08})]},
  {name: 'retype', keys: [K(R.retype, 'arms:kasir', 'MCU', 30, 14, 40, {push: 1.06})]},
  {name: 'point', keys: [K(R.point, 'woman', 'MS', -25, 40, 40, {push: 1.05})]},
  {name: 'finger', keys: [K(R.finger, 'arms:woman', 'MCU', 70, 14, 40, {push: 1.08})]},
  {name: 'sigh', keys: [K(R.sigh, ['bapakhijau','anakmuda'], 'MS', 50, 4, 42, {push: 1.05})]},
  {name: 'manager', keys: [K(R.manager, 'manajer', 'MS', 0, 14, 40, {push: 1.08})]},
  {name: 'pusat', keys: [K(R.pusat, 'manajer', 'MCU', 60, 4, 38, {push: 1.08})]},
  {name: 'bukan', keys: [K(R.bukan, ['manajer','kasir'], 'MS', 30, 4, 42, {push: 1.04})]},
  {name: 'aturan', keys: [K(R.aturan, 'prop:poster', 'CU', -10, 4, 36, {push: 1.1})]},
  {name: 'tiga', keys: [K(R.tiga, 'woman', 'MCU', 40, 14, 38, {push: 1.12})]},
  {name: 'pulang', keys: [K(R.pulang, 'woman', 'FS', 5, 24, 40, {push: 1.04})]},
  {name: 'diam', keys: [K(R.diam, ['bapakhijau','anakmuda'], 'MS', 50, 4, 42, {push: 1.05})]},
  {name: 'struk', keys: [K(R.struk, 'bapakhijau', 'CU', -60, -4, 36, {push: 1.14})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
