// 04_pinisi look: bright day on the beach; ONE dark "inside" beat (inside the hull, shot 'rangka'); golden hour for the closing beats.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [Math.round(SHOT_REAL.akhir1 * 30), 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'rangka' ? 0.75 : 0);
/** caption keywords shown yellow */
export const HILITE = ['pinisi', 'kulitnya', 'rangkanya', 'lunas', 'pasak', 'unesco', 'liebner', 'layar'];
