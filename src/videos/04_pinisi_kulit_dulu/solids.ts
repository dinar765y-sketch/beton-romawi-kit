// 04_pinisi solids: the yard is open; the hull is a LOGIC solid (people must not walk through it) but not a camera solid (a shot goes inside it).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [[-3.2, 3.2, 0, 1.6, -4.5, -1.6, 'hull']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
