// 05_beton_romawi solids: nothing blocks the camera; the wall, the pit and the lab bench stop people (logic only).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [[-4.4, -1.2, 0, 2.2, -2.7, -2.1, 'wall block'], [1.7, 4.3, 0, 0.6, -3.9, -1.3, 'pit'], [56.8, 63.2, 0, 1.05, -3.7, -2.3, 'bench']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
