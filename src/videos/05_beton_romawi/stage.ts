// 05_beton_romawi staging. Cast: tukangbatu (Roman mason, orange tunic), arsitek (toga + laurel), kuli (porter, red pileus), ilmuwan (lab coat, glasses), mandor (modern foreman, hard hat).
// Three places: the Roman yard (origin, Pantheon behind), the DARK crack interior (x=30, no people), the modern lab (x=60).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {NO_ROM, type RomProps} from '../../engine/kits/romawi/romawi';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const LX = 60;   // lab x offset
const mason = (o: Partial<PersonP> = {}): PersonP => ({who: 'tukangbatu', p: [-1.4, 0, -0.7], act: 'idle', expr: 'neutral', ...o});
const archi = (o: Partial<PersonP> = {}): PersonP => ({who: 'arsitek', p: [1.5, 0, -0.5], act: 'idle', expr: 'neutral', ...o});
const porter = (o: Partial<PersonP> = {}): PersonP => ({who: 'kuli', p: [4.8, 0, -1.7], act: 'idle', expr: 'neutral', ...o});
const sci = (o: Partial<PersonP> = {}): PersonP => ({who: 'ilmuwan', p: [LX, 0, -0.9], act: 'idle', expr: 'neutral', ...o});
const boss = (o: Partial<PersonP> = {}): PersonP => ({who: 'mandor', p: [0.4, 0, -0.7], act: 'idle', expr: 'neutral', ...o});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook1': P.push(archi({act: 'present', expr: 'proud', gaze: 'cam'})); break;
    case 'hook2': P.push(archi({act: 'point', expr: 'proud', gaze: [0, 11, -24]})); break;
    case 'hook3': P.push(boss({p: [-8.4, 0, -4.2], ...seq(lf, [[0, 'idle', 'neutral'], [20, 'slump', 'worried']]), gaze: [-10.5, 3, -6]})); break;
    case 'abu': P.push(archi({p: [0.6, 0, -0.5], act: 'point', expr: 'proud', gaze: [-1.2, 1, -1]}), porter({p: [-0.8, 0, -0.3], act: 'idle', expr: 'neutral', gaze: [-1.2, 1, -1]})); break;
    case 'putih': P.push(mason({act: 'lookSide', expr: 'worried', gaze: [-2.7, 1.2, -2.1]})); break;
    case 'ceroboh': P.push(boss({p: [0.1, 0, -0.7], act: 'point', expr: 'angry', gaze: [-1.6, 1, -0.7]}), mason({p: [-1.6, 0, -0.7], ...seq(lf, [[0, 'idle', 'neutral'], [W('ceroboh', 'tukang'), 'shrug', 'sad']])})); break;
    case 'masic': P.push(sci({act: 'present', expr: 'proud', gaze: 'cam'})); break;
    case 'panas': P.push(mason({p: [1.0, 0, -0.9], ...seq(lf, [[0, 'flex', 'proud'], [50, 'bounce', 'grin']])}), porter({p: [4.8, 0, -1.4], act: 'pull', expr: 'neutral', gaze: [3, 1, -2.6]})); break;
    case 'cadangan': P.push(mason({act: 'proud', expr: 'happy', gaze: 'cam'})); break;
    case 'retak': break;
    case 'uji': P.push(sci({p: [LX + 0.1, 0, -0.9], ...seq(lf, [[0, 'idle', 'neutral'], [14, 'present', 'proud']])})); break;
    case 'dua': P.push(sci({p: [LX - 3.0, 0, -0.9], act: 'cheer', expr: 'happy', gaze: [LX - 1.3, 1.5, -3]})); break;
    case 'kontrol': P.push(sci({p: [LX + 3.0, 0, -0.9], ...seq(lf, [[0, 'idle', 'neutral'], [W('kontrol', 'tidak'), 'shrug', 'smug']]), gaze: [LX + 1.3, 1.5, -3]})); break;
    case 'catatan': P.push(sci({p: [LX + 0.3, 0, -0.5], ...seq(lf, [[0, 'idle', 'neutral'], [W('catatan', 'bukti'), 'think', 'worried']]), gaze: 'cam'})); break;
    case 'emisi': P.push(boss({p: [6.8, 0, -2.0], act: 'cross', expr: 'tired', gaze: [9.8, 3, -9]})); break;
    case 'akhir1': P.push(archi({p: [-0.2, 0, -0.5], act: 'proud', expr: 'happy', gaze: 'cam'}), mason({p: [-1.6, 0, -0.5], act: 'proud', expr: 'happy', gaze: 'cam'})); break;
    case 'akhir2': P.push(mason({p: [-1.0, 0, -0.6], ...seq(lf, [[0, 'idle', 'smug'], [24, 'proud', 'smug']]), gaze: 'cam'})); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

/** props per frame for set.tsx (frame counts are rough 30 fps shot lengths from the estimated timeline) */
export function romProps(f: number): RomProps {
  const s = shotAt(f), lf = s.lf, p: RomProps = {...NO_ROM};
  const pop = (a: number, n = 8) => Math.max(0, Math.min(1, (lf - a) / n));
  switch (s.name) {
    case 'hook3': p.ruin = Math.min(1, lf / 40); break;
    case 'abu': p.tagK = 'abu'; p.tagPop = pop(14); break;
    case 'putih': p.glow = 0.25; break;
    case 'masic': p.name = pop(18, 10); break;
    case 'panas': p.steam = Math.min(1, lf / 20); break;
    case 'cadangan': p.glow = Math.min(1, lf / 30); p.tagK = 'cadangan'; p.tagPop = pop(20); break;
    case 'retak': p.crack = 1; p.water = Math.min(1, lf / 20); p.glow = 0.7; p.heal = Math.min(1, Math.max(0, (lf - W('retak', 'mengendap')) / 50)); p.ilustrasi = pop(4); break;
    case 'uji': p.flowA = 1; p.flowB = 1; break;
    case 'dua': p.count = pop(2, 8); p.healA = Math.min(1, lf / 70); p.flowA = 1 - p.healA; p.flowB = 1; break;
    case 'kontrol': p.count = 1; p.healA = 1; p.flowA = 0; p.flowB = 1; break;
    case 'catatan': p.count = 1; p.healA = 1; p.flowB = 1; p.stamp = pop(4, 8); break;
    case 'emisi': p.board = pop(8, 10); break;
    case 'akhir1': case 'akhir2': p.heal = 1; break;
  }
  return p;
}
