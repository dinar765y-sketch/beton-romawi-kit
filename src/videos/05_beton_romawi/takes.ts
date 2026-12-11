// 05_beton_romawi camera. Signature of THIS video (differs from 02, 03, 04): CRANE moves up/down the Pantheon, ROLL (dutch tilt) on the crumbling modern building,
// ZOOM-IN (fov1) dives into the concrete and the crack, a dark POV inside the crack. Every key moves; none is static.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  pantheon: [[0, 7.5, -24], [9, 8, 5]], domeP: [[0, 11, -24], [7, 4, 5]], ruinB: [[-10.5, 2.5, -6], [2.4, 2.7, 1.8]],
  block: [[-2.8, 1.15, -2.1], [1.6, 1.1, 0.4]], clastP: [[-2.7, 1.2, -2.1], [0.5, 0.4, 0.2]], pitP: [[3, 0.8, -2.6], [1.5, 0.9, 1.3]], sackAbu: [[-1.2, 0.8, -1.0], [0.5, 0.6, 0.4]],
  volcano: [[-22, 4, -34], [7, 6, 5]], factoryP: [[9.8, 2.5, -9], [2, 3, 1.5]], boardP: [[6.2, 1.8, -3.2], [0.9, 0.8, 0.1]],
  microWide: [[30, 1.5, -2.5], [2.8, 1.6, 1.5]], microWater: [[30, 2.6, -2.5], [0.5, 0.8, 0.4]], microGap: [[30, 1.5, -2.5], [0.5, 1.6, 0.6]],
  labBench: [[60, 1.5, -3], [3.2, 1.3, 0.9]], sampleA: [[58.7, 1.6, -3], [0.5, 0.55, 0.4]], sampleB: [[61.3, 1.6, -3], [0.5, 0.55, 0.4]],
  countP: [[60, 3.9, -3], [0.7, 0.28, 0.05]], namePlate: [[62.4, 2.0, -1.0], [0.65, 0.28, 0.05]], stampLab: [[60, 2.4, -0.9], [0.75, 0.26, 0.05]],
};
export const TAKES: Take[] = [
  {name: 'hook1', why: 'WS of the Pantheon, crane up the facade', keys: [K(R.hook1, 'prop:pantheon', 'WS', 0, 6, 50, {crane: 22, push: 1.03})]},
  {name: 'hook2', why: 'crane down onto the dome, roll CU on "tanpa" (unreinforced)', keys: [
    K(R.hook2, 'prop:domeP', 'MS', 0, 28, 44, {crane: -14, push: 1.05}),
    K(T('hook2', 'tanpa'), 'prop:domeP', 'MS', 10, 14, 40, {roll: 2, roll1: -3, push: 1.08})]},
  {name: 'hook3', why: 'modern building tilts and cracks (roll), CU on "rapuh"', keys: [
    K(R.hook3, ['prop:ruinB', 'mandor'], 'MS', -16, 10, 44, {roll: -3, roll1: 3, push: 1.04}),
    K(T('hook3', 'rapuh'), 'prop:ruinB', 'CU', -8, 12, 36, {roll: 3, roll1: -2, push: 1.08})]},
  {name: 'abu', why: 'architect points at the ash sack; far crane to the volcano on "Teluk"', keys: [
    K(R.abu, ['arsitek', 'prop:sackAbu'], 'MS', 10, 6, 42, {push: 1.04}),
    K(T('abu', 'Teluk'), 'prop:volcano', 'WS', -10, 8, 46, {crane: 10, push: 1.03})]},
  {name: 'putih', why: 'the wall, then a zoom-in dive onto the white chunks on "bongkahan"', keys: [
    K(R.putih, ['prop:block', 'tukangbatu'], 'MS', 0, 8, 42, {push: 1.03}),
    K(T('putih', 'bongkahan'), 'prop:clastP', 'ECU', 0, 4, 38, {ecu: true, fov1: 24, push: 1.04})]},
  {name: 'ceroboh', why: 'the modern foreman accuses; CU on the mason on "tukang"', keys: [
    K(R.ceroboh, ['mandor', 'tukangbatu'], 'MS', 0, 4, 42, {push: 1.04}),
    K(T('ceroboh', 'tukang'), 'tukangbatu', 'CU', 8, 3, 36, {push: 1.08})]},
  {name: 'masic', why: 'the scientist in the lab, name plate pops on "Admir"', keys: [
    K(R.masic, 'ilmuwan', 'MCU', -14, 3, 40, {push: 1.06}),
    K(T('masic', 'Admir'), 'prop:namePlate', 'MCU', 0, 6, 34, {push: 1.1})]},
  {name: 'panas', why: 'hot mixing: mason by the steaming pit (crane), CU on the pit on "kapur"', keys: [
    K(R.panas, ['tukangbatu', 'prop:pitP'], 'MS', -16, 10, 42, {crane: 12, push: 1.04}),
    K(T('panas', 'kapur'), 'prop:pitP', 'CU', 14, 18, 36, {crane: -8, push: 1.08})]},
  {name: 'cadangan', why: 'the white chunk glows: a reservoir of calcium', keys: [K(R.cadangan, 'prop:clastP', 'CU', 0, 6, 36, {push: 1.08, fov1: 28})]},
  {name: 'retak', why: 'DARK: inside the crack; water on "air", calcium settles on "mengendap" (zoom-in dive)', keys: [
    K(R.retak, 'prop:microWide', 'MS', 0, 6, 46, {roll: -4, roll1: 2, push: 1.04, occOK: true}),
    K(T('retak', 'air'), 'prop:microWater', 'CU', 0, 8, 38, {push: 1.08, occOK: true}),
    K(T('retak', 'mengendap'), 'prop:microGap', 'CU', 0, 6, 38, {fov1: 24, push: 1.06, occOK: true})]},
  {name: 'uji', why: 'lab: the two samples, CU with quicklime on "dengan", ECU of the crack on "sengaja"', keys: [
    K(R.uji, ['ilmuwan', 'prop:labBench'], 'MS', 12, 6, 44, {push: 1.04}),
    K(T('uji', 'dengan'), 'prop:sampleA', 'CU', 0, 6, 36, {push: 1.08}),
    K(T('uji', 'sengaja'), 'prop:sampleA', 'ECU', 0, 4, 32, {ecu: true, fov1: 22, push: 1.05})]},
  {name: 'dua', why: 'the "2 MINGGU" plate, then ECU as the crack closes on "menutup"', keys: [
    K(R.dua, 'prop:countP', 'CU', 0, 6, 34, {push: 1.08}),
    K(T('dua', 'menutup'), 'prop:sampleA', 'ECU', 0, 4, 32, {ecu: true, fov1: 22, push: 1.05})]},
  {name: 'kontrol', why: 'the control sample keeps leaking; scientist shrugs on "tidak"', keys: [
    K(R.kontrol, 'prop:sampleB', 'CU', 0, 6, 36, {push: 1.08}),
    K(T('kontrol', 'tidak'), 'ilmuwan', 'MCU', -12, 3, 40, {push: 1.06})]},
  {name: 'catatan', why: 'HIPOTESIS stamp, then the scientist hedges on "bukti"', keys: [
    K(R.catatan, ['ilmuwan', 'prop:stampLab'], 'MS', 8, 6, 42, {push: 1.04}),
    K(T('catatan', 'bukti'), 'ilmuwan', 'MCU', 10, 3, 38, {push: 1.08})]},
  {name: 'emisi', why: 'cement plant smoking (crane), board 8% on "delapan"', keys: [
    K(R.emisi, ['prop:factoryP', 'mandor'], 'WS', -30, 10, 46, {crane: 14, push: 1.03}),
    K(T('emisi', 'delapan'), 'prop:boardP', 'MS', 0, 6, 40, {push: 1.08})]},
  {name: 'akhir1', why: 'golden hour: architect and mason by the healed wall, Pantheon behind', keys: [K(R.akhir1, ['arsitek', 'tukangbatu', 'prop:block'], 'MS', 0, 4, 44, {crane: 4, push: 1.04})]},
  {name: 'akhir2', why: 'the mason, proud and smug, looks at us: the chunk was no mistake', keys: [K(R.akhir2, 'tukangbatu', 'MCU', 0, 3, 38, {push: 1.09, crane: 6})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
