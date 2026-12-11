// 04_pinisi_kulit_dulu staging. Cast: panrita (master boatbuilder, red passapu), tukang (senior builder, stocky), sawi (young apprentice),
// sambalu (customer/trader in a peci), pejabat (expert / UNESCO-style official, glasses), anak (child). Yard layout: kits/pinisi (hull centre z=-3).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {NO_PINISI, type PinisiProps} from '../../engine/kits/pinisi/pinisi';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const PA: V3 = [-1.2, 0, -0.9], TU: V3 = [1.3, 0, -0.9], SA: V3 = [2.5, 0, -0.7], SM: V3 = [-2.8, 0, -0.6], PJ: V3 = [3.0, 0, -0.6], AN: V3 = [-3.8, 0, -0.4];
const panrita = (o: Partial<PersonP> = {}): PersonP => ({who: 'panrita', p: PA, act: 'idle', expr: 'neutral', ...o});
const tukang = (o: Partial<PersonP> = {}): PersonP => ({who: 'tukang', p: TU, act: 'idle', expr: 'neutral', ...o});
const sawi = (o: Partial<PersonP> = {}): PersonP => ({who: 'sawi', p: SA, act: 'idle', expr: 'neutral', ...o});
const sambalu = (o: Partial<PersonP> = {}): PersonP => ({who: 'sambalu', p: SM, act: 'idle', expr: 'neutral', ...o});
const pejabat = (o: Partial<PersonP> = {}): PersonP => ({who: 'pejabat', p: PJ, act: 'idle', expr: 'neutral', ...o});
const anak = (o: Partial<PersonP> = {}): PersonP => ({who: 'anak', p: AN, act: 'idle', expr: 'neutral', ...o});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook1': P.push(tukang({act: 'present', expr: 'smug', gaze: 'cam'}), sawi({act: 'idle', expr: 'neutral'})); break;
    case 'hook2': P.push(panrita({act: 'present', expr: 'smug', gaze: 'cam'})); break;
    case 'hook3': P.push(panrita({...seq(lf, [[0, 'idle', 'neutral'], [W('hook3', 'Rangkanya'), 'proud', 'smug']]), gaze: 'cam'})); break;
    case 'nama': P.push(panrita({act: 'point', expr: 'proud', gaze: 'cam', talk: true})); break;
    case 'lunas': P.push(panrita({...seq(lf, [[0, 'idle', 'neutral'], [18, 'present', 'neutral']]), p: [-1.2, 0, -0.8]}), sawi({p: [-0.1, 0, -0.7], act: 'idle', expr: 'neutral', gaze: [-1.7, 0.3, -1.7]})); break;
    case 'pasak': P.push(tukang({...seq(lf, [[0, 'flex', 'proud'], [40, 'bounce', 'grin']]), p: [0.5, 0, -0.9]}), sawi({act: 'bounce', expr: 'happy', p: [1.9, 0, -0.8]})); break;
    case 'kenapa': P.push(panrita({...seq(lf, [[0, 'idle', 'neutral'], [W('kenapa', 'bukan'), 'point', 'proud']]), gaze: 'cam'})); break;
    case 'rangka': break;
    case 'mitos': P.push(sambalu({...seq(lf, [[0, 'idle', 'neutral'], [W('mitos', 'tanpa'), 'shrug', 'smug']]), gaze: 'cam'}), anak({p: [-1.6, 0, -0.5], act: 'lookSide', expr: 'worried'})); break;
    case 'liebner': P.push(pejabat({p: [0.9, 0, -0.5], ...seq(lf, [[0, 'idle', 'neutral'], [12, 'present', 'proud']]), gaze: 'cam'})); break;
    case 'pola': P.push(panrita({...seq(lf, [[0, 'think', 'smug'], [W('pola', 'letak'), 'point', 'proud']]), gaze: 'cam'})); break;
    case 'tarik': P.push(tukang({p: [-4.0, 0, -1.7], act: 'pull', expr: 'proud', gaze: [-3.2, 1, -3]}), sawi({p: [-3.2, 0, -0.9], act: 'cheer', expr: 'happy'}), anak({p: [-2.2, 0, -0.5], act: 'cheer', expr: 'grin'})); break;
    case 'unesco': P.push(pejabat({p: [1.2, 0, -0.5], ...seq(lf, [[0, 'idle', 'neutral'], [10, 'present', 'proud']])}), panrita({p: [-0.4, 0, -0.5], act: 'proud', expr: 'happy'}), sambalu({p: [-1.8, 0, -0.4], ...seq(lf, [[0, 'idle', 'neutral'], [W('unesco', 'warisan'), 'cheer', 'grin']])})); break;
    case 'catatan': P.push(pejabat({p: [1.0, 0, -0.5], act: 'shrug', expr: 'worried', gaze: 'cam'})); break;
    case 'layar': P.push(panrita({p: [-1.4, 0, -0.5], act: 'point', expr: 'proud', gaze: [0.2, 1.5, -0.9]})); break;
    case 'mesin': P.push(tukang({p: [-0.4, 0, -0.6], act: 'shrug', expr: 'sad', gaze: [6.4, 1, -10]}), sambalu({p: [-2.2, 0, -0.5], act: 'cross', expr: 'smug', gaze: [6.4, 1, -10]})); break;
    case 'akhir1': P.push(panrita({p: [-0.3, 0, -0.9], act: 'proud', expr: 'neutral', gaze: 'cam'})); break;
    case 'akhir2': P.push(panrita({p: [-0.5, 0, -0.9], act: 'present', expr: 'proud', gaze: [0.7, 0.8, -0.9]}), anak({p: [0.5, 0, -0.8], act: 'wave', expr: 'happy', gaze: 'cam'})); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

/** hull + yard props per frame (used by set.tsx). Frame counts are rough shot lengths (30 fps) from the estimated timeline. */
export function pinisiProps(f: number): PinisiProps {
  const s = shotAt(f), lf = s.lf, p: PinisiProps = {...NO_PINISI};
  const pop = (a: number, n = 8) => Math.max(0, Math.min(1, (lf - a) / n));
  switch (s.name) {
    case 'hook1': p.prog = 0; p.frames = 1; break;
    case 'hook2': p.prog = 0.5; break;
    case 'hook3': p.prog = Math.min(1, 0.5 + lf / 120); p.tag = 'kulit'; p.tagPop = pop(14); break;
    case 'nama': p.prog = 1; break;
    case 'lunas': p.prog = 0; p.keel = Math.min(1, lf / 20); p.ritual = pop(10); p.tag = 'lunas'; p.tagPop = pop(30); break;
    case 'pasak': p.prog = Math.min(1, 0.1 + lf / 110); p.pegs = 1; break;
    case 'kenapa': p.prog = 1; p.pegs = 1; break;
    case 'rangka': p.prog = 1; p.pegs = 1; p.frames = Math.min(1, lf / 80); p.lantern = 1; p.tag = 'rangka'; p.tagPop = pop(30); break;
    case 'mitos': p.prog = 1; p.pegs = 1; p.frames = 1; break;
    case 'liebner': p.prog = 1; p.pegs = 1; p.frames = 1; p.name = true; p.namePop = pop(6); break;
    case 'pola': p.prog = 1; p.pegs = 1; p.frames = 1; p.thought = [-1.1, 2.3, -0.9]; p.thoughtPop = pop(6, 10); break;
    case 'tarik': p.prog = 1; p.pegs = 1; p.frames = 1; p.crowd = 1; p.launch = Math.min(1, lf / 75); break;
    case 'unesco': p.prog = 1; p.pegs = 1; p.frames = 1; p.launch = 1; p.stamp = pop(W('unesco', 'UNESCO'), 8); break;
    case 'catatan': p.prog = 1; p.pegs = 1; p.frames = 1; p.launch = 1; break;
    case 'layar': p.prog = 1; p.pegs = 1; p.frames = 1; p.launch = 1; p.board = true; p.boardPop = pop(4); p.sails = pop(W('layar', 'tiangnya') - 8, 10); break;
    case 'mesin': p.prog = 1; p.pegs = 1; p.frames = 1; p.launch = 1; p.sails = 1; p.modern = pop(2, 10); break;
    case 'akhir1': case 'akhir2': p.prog = 1; p.pegs = 1; p.frames = 1; break;
  }
  return p;
}
