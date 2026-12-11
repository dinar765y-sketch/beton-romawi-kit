// ENGINE kit "pinisi" (v3.3): a South Sulawesi shipyard on the beach (Tana Beru). Built for stories about wooden boatbuilding: the hull grows
// keel -> planks (shell first) -> pegs -> ribs, a village rope-pull launches it, plus labels, thought bubble, UNESCO stamp, sail board, sea, modern motorboat.
// Coordinates: hull centre (0,0,-3), hull axis along x, camera looks toward -z; sand z > -5.8, sea z < -5.8; drawer-free: the dark "inside" shot is INSIDE the hull.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import type {V3} from '../../core/clock';

export type PinisiProps = {
  prog: number;                    // shell progress 0..1 (7 planks per side, bottom to top)
  keel: number;                    // keel (lunas) 0..1
  pegs: number;                    // wooden pegs visible 0..1
  frames: number;                  // ribs installed 0..1 (9 ribs)
  launch: number;                  // hull slides toward the sea 0..1
  crowd: number;                   // village rope-pulling crowd 0..1
  tag: 'none' | 'lunas' | 'kulit' | 'rangka'; tagPop: number;
  thought: V3 | null; thoughtPop: number;   // thought bubble with a hull sketch
  stamp: number;                   // UNESCO stamp pop
  board: boolean; boardPop: number;         // "PINISI = LAYAR" board
  name: boolean; namePop: number;           // name plate "HORST LIEBNER"
  sails: number;                   // traditional two-masted sailing ship out at sea 0..1
  modern: number;                  // modern wooden motorboat with a decorative mast 0..1
  ritual: number;                  // keel-laying ritual bowl 0..1
  lantern: number;                 // lantern inside the hull (dark scene) 0..1
};
export const NO_PINISI: PinisiProps = {prog: 0, keel: 1, pegs: 0, frames: 0, launch: 0, crowd: 0, tag: 'none', tagPop: 0, thought: null, thoughtPop: 0, stamp: 0, board: false, boardPop: 0,
  name: false, namePop: 0, sails: 0, modern: 0, ritual: 0, lantern: 0};

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const SS = 3;   // in-world text/graphics supersampling (workflow point 19: HD graphics, no blur)
const cv = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep?: [number, number]) => {
  const c = document.createElement('canvas'); c.width = w * SS; c.height = h * SS; const g = c.getContext('2d')!; g.scale(SS, SS); draw(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t;
};
const label = (g: CanvasRenderingContext2D, lines: [string, number, string][], w: number, h: number) => {
  g.textAlign = 'center'; g.textBaseline = 'middle'; const tot = lines.reduce((a, l) => a + l[1] * 1.15, 0); let y = (h - tot) / 2;
  for (const [t, s, col] of lines) { y += s * 0.575; g.font = `${s}px ${FONT}`; g.fillStyle = col; g.fillText(t, w / 2, y); y += s * 0.575; }
};
const toon = (c: string, o: any = {}) => lookToon({color: c, ...o});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const HULL_L = 6.0, N_STRAKE = 7, N_RIB = 9, HULL_Z = -3;

export const usePinisi = () => useMemo(() => {
  const bubble = (txt: string[], col: string) => new THREE.MeshBasicMaterial({transparent: true, map: cv(512, 200, (g) => {
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(8, 8, 496, 184, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    label(g, txt.map((t) => [t, txt.length > 1 ? 70 : 96, col] as [string, number, string]), 512, 200); })});
  const plate = (txt: string[], bg: string, fg: string, w = 512, h = 300) => new THREE.MeshBasicMaterial({map: cv(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    label(g, txt.map((t) => [t, txt.length > 2 ? 60 : 80, fg] as [string, number, string]), w, h); })});
  const sea = toon('#ffffff', {map: cv(256, 256, (g) => { g.fillStyle = '#2aa7b8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#7fd6df'; g.lineWidth = 5; g.lineCap = 'round';
    for (let y = 20; y < 256; y += 46) for (let x = (y / 46 % 2) * 40; x < 256; x += 80) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 12, x + 40, y); g.stroke(); } }, [14, 12])});
  const sailBoard = new THREE.MeshBasicMaterial({map: cv(512, 380, (g) => {
    g.fillStyle = '#bfe8f0'; g.fillRect(0, 0, 512, 380); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, 498, 366);
    g.fillStyle = '#b5733a'; g.fillRect(90, 290, 330, 34); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(90, 290, 330, 34);
    for (const [mx, top] of [[190, 70], [330, 90]]) { g.fillStyle = '#5a3a1e'; g.fillRect(mx - 4, top, 8, 222);
      for (let k = 0; k < 3; k++) { g.fillStyle = k === 0 ? '#c8432a' : '#f4efe2'; g.beginPath(); g.moveTo(mx + 6, top + 8 + k * 62); g.lineTo(mx + 78 - k * 10, top + 60 + k * 62); g.lineTo(mx + 6, top + 60 + k * 62); g.closePath(); g.fill(); g.stroke(); } }
    g.font = `46px ${FONT}`; g.fillStyle = INK; g.textAlign = 'center'; g.fillText('PINISI = LAYAR', 256, 352); })});
  const thought = new THREE.MeshBasicMaterial({transparent: true, map: cv(512, 360, (g) => {
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(8, 8, 496, 280, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    for (const [x, y, r] of [[120, 318, 18], [76, 346, 10]]) { g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.stroke(); }
    g.strokeStyle = '#2a5f9a'; g.lineWidth = 7; g.setLineDash([16, 10]);
    g.beginPath(); g.moveTo(80, 170); g.quadraticCurveTo(256, 290, 432, 170); g.lineTo(400, 120); g.lineTo(112, 120); g.closePath(); g.stroke();
    for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(96 + k * 4, 120 + k * 12); g.lineTo(416 - k * 4, 120 + k * 12); g.stroke(); }
    g.setLineDash([]); g.beginPath(); g.moveTo(112, 120); g.lineTo(90, 60); g.moveTo(400, 120); g.lineTo(430, 56); g.stroke(); })});
  const crowdCols = ['#d0532f', '#2f6f7a', '#f2b234', '#5b7fb5', '#8f6aa8', '#3a7a5a'];
  return {
    sea, sailBoard, thought,
    tagLunas: bubble(['LUNAS'], '#7a1f2a'), tagKulit: bubble(['KULIT', 'DULU'], '#1f5a8a'), tagRangka: bubble(['RANGKA'], '#2f6f3a'),
    stamp: new THREE.MeshBasicMaterial({transparent: true, map: cv(640, 300, (g) => { g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, 640, 300); g.strokeStyle = '#c8432a'; g.lineWidth = 16; g.strokeRect(10, 10, 620, 280);
      label(g, [['UNESCO 2017', 80, '#c8432a'], ['WARISAN BUDAYA', 52, '#c8432a'], ['TAKBENDA', 52, '#c8432a']], 640, 300); })}),
    nameLiebner: plate(['HORST', 'LIEBNER'], '#e9dcc0', INK, 400, 220),
    signTana: plate(['TANA BERU'], '#8a5a32', '#f4ead6', 512, 180),
    sand: toon('#e8d3a0'), woodA: toon('#b5733a'), woodB: toon('#a1632f'), keel: toon('#4a2e1a'), inner: toon('#7a4a24'), rib: toon('#8a5a32'), peg: toon('#f2dc9a'),
    pole: toon('#c9a46c'), rope: toon('#d8c08a'), trunk: toon('#8a5a32'), frond: toon('#3f9a3a'), block: toon('#6a5a4a'), white: toon('#f4efe2'), teal: toon('#2f6f7a'),
    sail: toon('#f4efe2', {side: THREE.DoubleSide}), sailRed: toon('#c8432a', {side: THREE.DoubleSide}), hullDark: toon('#5a3a1e'), smoke: toon('#e4e4e4', {transparent: true, opacity: 0.8}),
    skin: toon('#c99a72'), crowd: crowdCols.map((c) => toon(c)), bowl: toon('#9a6a3a'), water: toon('#7fd6df'), leaf: toon('#6aa84f'), lamp: new THREE.MeshBasicMaterial({color: '#ffd27a'}),
  };
}, []);
export type Pinisi = ReturnType<typeof usePinisi>;

const Bx: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], sh = true}) => (
  <mesh material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow><boxGeometry args={[1, 1, 1]} /></mesh>);
const Cy: React.FC<{m: THREE.Material; p: V3; r: number; h: number; r2?: V3; sh?: boolean}> = ({m, p, r, h, r2 = [0, 0, 0], sh = true}) => (
  <mesh material={m} position={p} rotation={r2} castShadow={sh} receiveShadow><cylinderGeometry args={[r, r, h, 14]} /></mesh>);
const Sp: React.FC<{m: THREE.Material; p: V3; s?: V3; r?: number}> = ({m, p, s, r = 1}) => (<mesh material={m} position={p} scale={s ?? [r, r, r]} castShadow><sphereGeometry args={[1, 12, 9]} /></mesh>);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number]}> = ({m, p, s}) => (<mesh material={m} position={p}><planeGeometry args={s} /></mesh>);
const Pop: React.FC<{v: number; p: V3; children: React.ReactNode}> = ({v, p, children}) => (<group position={p} scale={Math.max(0.001, v)}>{children}</group>);

/** the hull: keel, 7 planks per side (shell first), pegs, bow/stern posts, ribs. `k` scales the whole boat (background hulls). */
const Hull: React.FC<{m: Pinisi; x: number; z: number; prog: number; keel: number; pegs: number; frames: number; k?: number}> = ({m, x, z, prog, keel, pegs, frames, k = 1}) => {
  const out: React.ReactNode[] = [], tilt = Math.atan(0.16 / 0.2);
  out.push(<group key="blocks">{[-2.4, -0.8, 0.8, 2.4].map((bx, i) => <Bx key={i} m={m.block} p={[bx, 0.16, 0]} s={[0.4, 0.32, 0.9]} />)}</group>);
  if (keel > 0.01) out.push(<Bx key="keel" m={m.keel} p={[0, 0.45, 0]} s={[HULL_L * clamp(keel), 0.2, 0.26]} />);
  for (let i = 0; i < N_STRAKE; i++) {
    const rv = clamp(prog * N_STRAKE - i); if (rv <= 0.001) continue;
    const yc = 0.55 + i * 0.2, zc = 0.22 + i * 0.16, L = HULL_L * (0.55 + 0.075 * i), mat = i % 2 ? m.woodB : m.woodA;
    for (const sg of [-1, 1]) {
      out.push(<group key={`p${i}${sg}`} position={[0, yc - (1 - rv) * 0.14, sg * zc]} rotation={[sg * tilt, 0, 0]} scale={[1, rv, 1]}><Bx m={mat} p={[0, 0, 0]} s={[L, 0.28, 0.05]} /></group>);
      if (pegs > 0.01 && rv > 0.9) for (let j = 0; j < 9; j++) out.push(<Sp key={`g${i}${sg}${j}`} m={m.peg} r={0.03 * pegs} p={[-L / 2 + 0.3 + j * (L - 0.6) / 8, yc + 0.12, sg * (zc + 0.03)]} />);
    }
  }
  if (prog > 0.12) for (const sg of [-1, 1]) out.push(<Bx key={`post${sg}`} m={m.keel} p={[sg * 2.95, 1.45, 0]} s={[0.14, 2.0, 0.14]} r={[0, 0, -sg * 0.28]} />);
  const nr = frames * N_RIB;
  for (let j = 0; j < N_RIB; j++) {
    const rv = clamp(nr - j); if (rv <= 0.001) continue; const xr = -2.6 + j * 0.65;
    out.push(<group key={`r${j}`} position={[xr, 0, 0]} scale={[1, rv, 1]}>
      <Bx m={m.rib} p={[0, 0.62, 0]} s={[0.08, 0.07, 0.8]} />
      {[-1, 1].map((sg) => <Bx key={sg} m={m.rib} p={[0, 1.28, sg * 0.7]} s={[0.08, 1.4, 0.06]} r={[sg * tilt, 0, 0]} />)}
    </group>);
  }
  return <group position={[x, 0, z]} scale={k}>{out}</group>;
};

const Palm: React.FC<{m: Pinisi; p: V3}> = ({m, p}) => (<group>
  <Cy m={m.trunk} p={[p[0], p[1] + 1.4, p[2]]} r={0.12} h={2.8} />
  {[0, 1, 2, 3, 4].map((i) => <Bx key={i} m={m.frond} p={[p[0] + Math.cos(i * 1.26) * 0.7, p[1] + 2.8, p[2] + Math.sin(i * 1.26) * 0.7]} s={[1.5, 0.06, 0.4]} r={[0, -i * 1.26, 0.35]} />)}
</group>);
const Folk: React.FC<{m: Pinisi; p: V3; i: number; f: number}> = ({m, p, i, f}) => {
  const lean = 0.35 + Math.sin(f / 10 + i) * 0.06;
  return (<group position={p} rotation={[0, 0, -lean]}>
    <Cy m={m.hullDark} p={[-0.06, 0.28, 0]} r={0.025} h={0.56} /><Cy m={m.hullDark} p={[0.06, 0.28, 0]} r={0.025} h={0.56} />
    <Sp m={m.crowd[i % m.crowd.length]} p={[0, 0.72, 0]} s={[0.17, 0.26, 0.15]} /><Sp m={m.white} p={[0, 1.08, 0]} r={0.14} />
  </group>);
};
const Tri: React.FC<{m: THREE.Material; p: V3; w: number; h: number}> = ({m, p, w, h}) => {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(0, h); s.closePath(); return new THREE.ShapeGeometry(s); }, [w, h]);
  return <mesh material={m} position={p} geometry={geo} />;
};

export const Yard: React.FC<{m: Pinisi; f: number; p: PinisiProps}> = ({m, f, p}) => {
  m.sea.map!.offset.x = -(f * 0.004) % 1; m.sea.map!.offset.y = (f * 0.002) % 1;
  const lz = HULL_Z - p.launch * 2.7;
  const rope: V3[] = [[-3.2, 1.0, lz], [-9.2, 0.85, -1.4]];
  return (<group>
    <mesh material={m.sand} position={[0, 0, -1.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 9.2]} /></mesh>
    <mesh material={m.sea} position={[0, -0.02, -26]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[90, 41]} /></mesh>
    {/* main hull + three background hulls at other stages */}
    <Hull m={m} x={0} z={lz} prog={p.prog} keel={p.keel} pegs={p.pegs} frames={p.frames} />
    <Hull m={m} x={-5.6} z={-6.4} prog={0.55} keel={1} pegs={0} frames={0} k={0.8} />
    <Hull m={m} x={6.2} z={-5.8} prog={1} keel={1} pegs={0} frames={0.6} k={0.8} />
    {/* scaffold behind the hull */}
    {[-2.8, -0.9, 1.0, 2.9].map((x, i) => <Cy key={i} m={m.pole} p={[x, 1.2, -4.7]} r={0.05} h={2.4} />)}
    <Bx m={m.pole} p={[0, 2.0, -4.7]} s={[6.6, 0.07, 0.07]} /><Bx m={m.pole} p={[0, 1.2, -4.7]} s={[6.6, 0.07, 0.07]} />
    {/* tools + props */}
    <Bx m={m.pole} p={[-1.8, 0.05, -0.4]} s={[0.7, 0.05, 0.1]} r={[0, 0.4, 0]} sh={false} /><Bx m={m.hullDark} p={[2.2, 0.08, -0.2]} s={[0.3, 0.16, 0.2]} />
    <Palm m={m} p={[-7.5, 0, -2.5]} /><Palm m={m} p={[7.8, 0, -3.5]} /><Palm m={m} p={[-4.8, 0, -7.2]} />
    <Cy m={m.trunk} p={[4.2, 0.55, 0.2]} r={0.05} h={1.1} /><Pl m={m.signTana} p={[4.2, 1.25, 0.25]} s={[1.5, 0.52]} />
    {/* keel-laying ritual bowl */}
    <Pop v={p.ritual} p={[-1.7, 0.1, -1.7]}><Cy m={m.bowl} p={[0, 0.08, 0]} r={0.2} h={0.16} /><Cy m={m.water} p={[0, 0.17, 0]} r={0.17} h={0.02} sh={false} />
      <Bx m={m.leaf} p={[0.05, 0.28, 0]} s={[0.04, 0.3, 0.12]} r={[0, 0, 0.4]} sh={false} /></Pop>
    {/* village rope pull */}
    {p.crowd > 0.01 && <group>
      <Bx m={m.rope} p={[(rope[0][0] + rope[1][0]) / 2, (rope[0][1] + rope[1][1]) / 2, (rope[0][2] + rope[1][2]) / 2]} s={[Math.hypot(rope[0][0] - rope[1][0], rope[0][2] - rope[1][2]), 0.05, 0.05]} r={[0, Math.atan2(rope[0][2] - rope[1][2], rope[1][0] - rope[0][0]), 0]} sh={false} />
      {Array.from({length: 12}, (_, i) => <Folk key={i} m={m} i={i} f={f} p={[-4.4 - i * 0.42 - (i % 2) * 0.1, 0, lz + (-1.4 - lz) * (i / 11) + (i % 2 ? 0.45 : -0.1)]} />)}</group>}
    {/* hull labels, bubble, board, stamp, name plate */}
    {p.tag !== 'none' && <Pop v={p.tagPop} p={p.tag === 'lunas' ? [-2.3, 1.3, -1.9] : p.tag === 'kulit' ? [0, 2.7, -1.7] : [0, 2.0, -2.5]}><Pl m={p.tag === 'lunas' ? m.tagLunas : p.tag === 'kulit' ? m.tagKulit : m.tagRangka} p={[0, 0, 0]} s={[1.5, 0.6]} /></Pop>}
    {p.thought && <Pop v={p.thoughtPop} p={p.thought}><Pl m={m.thought} p={[0, 0, 0]} s={[1.7, 1.2]} /></Pop>}
    {p.board && <Pop v={p.boardPop} p={[0.2, 1.5, -0.9]}><Pl m={m.sailBoard} p={[0, 0, 0]} s={[1.3, 0.96]} /></Pop>}
    {p.stamp > 0.01 && <Pop v={p.stamp} p={[0.4, 1.5, -0.9]}><Pl m={m.stamp} p={[0, 0, 0]} s={[1.3, 0.61]} /></Pop>}
    {p.name && <Pop v={p.namePop} p={[1.6, 1.15, -0.7]}><Pl m={m.nameLiebner} p={[0, 0, 0]} s={[0.7, 0.38]} /></Pop>}
    {/* the traditional two-masted ship at sea + the modern motorboat with a decorative mast */}
    {p.sails > 0.01 && <Pop v={p.sails} p={[-6.2, 0.2, -12]}><Bx m={m.woodA} p={[0, 0.25, 0]} s={[3.6, 0.5, 1.1]} />
      {[-0.9, 0.9].map((x, i) => <group key={i}><Cy m={m.hullDark} p={[x, 1.8, 0]} r={0.05} h={3.2} />
        <Tri m={m.sail} p={[x + 0.05, 0.7, 0.05]} w={0.9} h={1.5} /><Tri m={m.sail} p={[x + 0.05, 1.5, 0.05]} w={0.75} h={1.2} /><Tri m={m.sailRed} p={[x + 0.05, 2.3, 0.05]} w={0.55} h={0.9} /></group>)}</Pop>}
    {p.modern > 0.01 && <Pop v={p.modern} p={[6.4, 0.2, -10]}><Bx m={m.white} p={[0, 0.3, 0]} s={[3.4, 0.6, 1.1]} /><Bx m={m.teal} p={[0.5, 0.85, 0]} s={[1.2, 0.5, 0.8]} />
      <Cy m={m.hullDark} p={[-0.9, 1.5, 0]} r={0.05} h={2.4} /><Bx m={m.sail} p={[-0.9, 2.2, 0.06]} s={[0.04, 0.6, 0.2]} />
      {[0, 1, 2].map((i) => <Sp key={i} m={m.smoke} p={[1.2 + i * 0.3 + Math.sin(f / 8 + i) * 0.05, 1.3 + ((f * 0.01 + i * 0.4) % 1.4), 0]} r={0.12 + i * 0.05} />)}</Pop>}
    {/* lantern inside the hull (the dark scene) */}
    {p.lantern > 0.01 && <group><Sp m={m.lamp} p={[0, 1.55, lz]} r={0.1} /><pointLight position={[0, 1.4, lz]} intensity={9 * p.lantern} distance={6} decay={1.5} color="#ffb85a" />
      <pointLight position={[0, 0.9, lz + 2.2]} intensity={3 * p.lantern} distance={6} decay={1.5} color="#8fa8ff" /></group>}
  </group>);
};
