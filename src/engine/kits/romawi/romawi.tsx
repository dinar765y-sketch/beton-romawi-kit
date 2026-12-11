// ENGINE kit "romawi" (v3.4): ancient-Roman building site with the Pantheon behind it, a hot-mixing pit, a cut-away concrete wall with white lime clasts and a crack that heals,
// a modern crumbling building, a cement plant, a Vesuvius cone; plus two separate scenes: the DARK crack interior (x=30) and a modern lab bench (x=60).
// Coordinates: yard origin at the camera's feet, Pantheon at z=-24, camera looks toward -z.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import type {V3} from '../../core/clock';

export const MICRO: V3 = [30, 0, 0];
export const LAB: V3 = [60, 0, 0];
export type RomProps = {
  steam: number;                  // hot-mixing pit steam 0..1
  heal: number; crack: number;    // crack in the wall / in the micro scene: healed 0..1, how visible 0..1
  glow: number;                   // lime clasts glow 0..1
  water: number;                  // water drops in the micro scene 0..1
  flowA: number; flowB: number; healA: number;   // lab: water flow through sample A (with quicklime) and B (without); crack healed on A
  count: number; stamp: number; name: number; board: number;   // plates popping 0..1: "2 MINGGU", "HIPOTESIS", "ADMIR MASIC", "8%"
  tagK: 'none' | 'abu' | 'kapur' | 'cadangan'; tagPop: number;
  ilustrasi: number; ruin: number;   // "ILUSTRASI" tag pop; modern building crumbling 0..1
};
export const NO_ROM: RomProps = {steam: 0, heal: 0, crack: 0.6, glow: 0, water: 0, flowA: 0, flowB: 0, healA: 0, count: 0, stamp: 0, name: 0, board: 0, tagK: 'none', tagPop: 0, ilustrasi: 0, ruin: 0};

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

export const useRoma = () => useMemo(() => {
  const bubble = (txt: string[], col: string) => new THREE.MeshBasicMaterial({transparent: true, map: cv(512, 200, (g) => {
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(8, 8, 496, 184, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    label(g, txt.map((t) => [t, txt.length > 1 ? 66 : 84, col] as [string, number, string]), 512, 200); })});
  const plate = (txt: string[], bg: string, fg: string, w = 512, h = 260, s = 70) => new THREE.MeshBasicMaterial({map: cv(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    label(g, txt.map((t) => [t, s, fg] as [string, number, string]), w, h); })});
  const concrete = toon('#ffffff', {map: cv(512, 360, (g) => {
    g.fillStyle = '#9a948a'; g.fillRect(0, 0, 512, 360);
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 3 ? '#a79b8a' : '#6e6a62'; g.beginPath(); g.ellipse(rnd(i) * 512, rnd(i + 90) * 360, 8 + rnd(i + 7) * 20, 6 + rnd(i + 3) * 14, rnd(i + 5) * 3, 0, 6.3); g.fill(); }
    for (let i = 0; i < 9; i++) { g.fillStyle = '#f4f4f0'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(40 + rnd(i + 200) * 430, 30 + rnd(i + 300) * 300, 12 + rnd(i + 8) * 14, 9 + rnd(i + 4) * 10, rnd(i) * 3, 0, 6.3); g.fill(); g.stroke(); }
  })});
  const facade = toon('#ffffff', {map: cv(256, 320, (g) => {
    g.fillStyle = '#8f939a'; g.fillRect(0, 0, 256, 320);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#c4d0da'; g.fillRect(24 + x * 76, 24 + y * 74, 44, 44); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(24 + x * 76, 24 + y * 74, 44, 44); }
  })});
  const cracks = new THREE.MeshBasicMaterial({transparent: true, opacity: 1, map: cv(256, 320, (g) => {
    g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(120, 0);
    for (let i = 1; i <= 8; i++) g.lineTo(120 + (i % 2 ? -26 : 22) + rnd(i) * 10, i * 40); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(190, 60); g.lineTo(176, 110); g.lineTo(196, 150); g.stroke();
    g.fillStyle = '#9a5a2a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(100 + rnd(i + 40) * 60, 100 + i * 40, 4, 12, 0, 0, 6.3); g.fill(); }
  })});
  return {
    concrete, facade, cracks,
    tagAbu: bubble(['ABU', 'VULKANIK'], '#6a4a2a'), tagKapur: bubble(['KAPUR', 'TOHOR'], '#7a1f2a'), tagCadangan: bubble(['CADANGAN', 'KALSIUM'], '#1f5a8a'),
    nameMasic: plate(['ADMIR MASIC', 'MIT'], '#e9dcc0', INK, 512, 220, 62), stamp: new THREE.MeshBasicMaterial({transparent: true, map: cv(640, 220, (g) => { g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, 640, 220); g.strokeStyle = '#c8432a'; g.lineWidth = 16; g.strokeRect(10, 10, 620, 200); label(g, [['HIPOTESIS', 96, '#c8432a']], 640, 220); })}),
    board8: plate(['8%', 'EMISI GAS', 'RUMAH KACA'], '#1f2f5a', '#f7d046', 400, 360, 80), count: plate(['2 MINGGU'], '#1f2f5a', '#f7d046', 512, 200, 84),
    labA: plate(['DENGAN', 'KAPUR TOHOR'], '#ffffff', '#1f5a8a', 512, 220, 56), labB: plate(['TANPA', 'KAPUR TOHOR'], '#ffffff', '#7a1f2a', 512, 220, 56),
    tagIlus: plate(['ILUSTRASI'], '#e9dcc0', INK, 300, 90, 40), sign: plate(['PANTHEON', '128 M'], '#e9dcc0', INK, 400, 240, 64),
    ground: toon('#d9b98a'), marble: toon('#e6d8bd'), dome: toon('#d8cfbe'), column: toon('#f4efe2'), stone: toon('#7a7468'), slurry: toon('#5a4a3a'), lime: toon('#f4f4f0'),
    clast: toon('#f4f4f0', {emissive: '#ffffa0', emissiveIntensity: 0}), steam: toon('#ffffff', {transparent: true, opacity: 0.8}), sackA: toon('#d9c9a0'), sackB: toon('#8a8a8a'),
    smoke: toon('#c8c8c8', {transparent: true, opacity: 0.75}), factory: toon('#9a8a7a'), cone: toon('#6a5a4a'), rebar: toon('#9a5a2a'), chunk: toon('#8f939a'),
    wallC: toon('#4a4a52'), floorL: toon('#e8eef2'), wallL: toon('#cfe3ef'), bench: toon('#8a8f98'), glassL: toon('#dff3f5', {transparent: true, opacity: 0.4}), water: new THREE.MeshBasicMaterial({color: '#4aa8d8'}),
    calcite: toon('#f4f4f0', {emissive: '#ffffff', emissiveIntensity: 0.25}), dust: new THREE.MeshBasicMaterial({color: '#cfe0ea', transparent: true, opacity: 0.7}), sky: new THREE.MeshBasicMaterial({color: '#9ad4f0'}),
    dark: toon('#2a2530'),
  };
}, []);
export type Roma = ReturnType<typeof useRoma>;

const Bx: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], sh = true}) => (
  <mesh material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow><boxGeometry args={[1, 1, 1]} /></mesh>);
const Cy: React.FC<{m: THREE.Material; p: V3; r: number; h: number; sh?: boolean}> = ({m, p, r, h, sh = true}) => (
  <mesh material={m} position={p} castShadow={sh} receiveShadow><cylinderGeometry args={[r, r, h, 18]} /></mesh>);
const Sp: React.FC<{m: THREE.Material; p: V3; s?: V3; r?: number}> = ({m, p, s, r = 1}) => (<mesh material={m} position={p} scale={s ?? [r, r, r]} castShadow><sphereGeometry args={[1, 12, 9]} /></mesh>);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number]}> = ({m, p, s}) => (<mesh material={m} position={p}><planeGeometry args={s} /></mesh>);
const Pop: React.FC<{v: number; p: V3; children: React.ReactNode}> = ({v, p, children}) => (<group position={p} scale={Math.max(0.001, v)}>{children}</group>);
const Tri: React.FC<{m: THREE.Material; p: V3; w: number; h: number}> = ({m, p, w, h}) => {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return new THREE.ShapeGeometry(s); }, [w, h]);
  return <mesh material={m} position={p} geometry={geo} />;
};
const Puffs: React.FC<{m: THREE.Material; p: V3; f: number; n: number; rise: number; k: number; v: number}> = ({m, p, f, n, rise, k, v}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.012 + i / n) % 1; return <Sp key={i} m={m} p={[p[0] + Math.sin(f / 30 + i * 2) * 0.18, p[1] + u * rise, p[2]]} r={Math.max(0.001, (0.12 + u * k) * v)} />; })}
</group>);

/** crack as a chain of segments; `heal` turns them white from the bottom up (calcium carbonate filling the crack) */
const Crack: React.FC<{m: Roma; c: V3; h: number; n: number; w: number; heal: number; open: number; zz?: number}> = ({m, c, h, n, w, heal, open, zz = 0}) => (<group>
  {Array.from({length: n}, (_, i) => {
    const t = i / (n - 1), y = c[1] + h / 2 - t * h, x = c[0] + (i % 2 ? -0.1 : 0.1) * (0.6 + rnd(i) * 0.6), hv = clamp(heal * n - (n - 1 - i));
    return <mesh key={i} position={[x, y, c[2] + zz]} rotation={[0, 0, (i % 2 ? 0.5 : -0.5)]} scale={[w * (0.4 + 0.6 * open), (h / n) * 1.5, 0.02]}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={hv > 0.5 ? '#f4f4f0' : '#1c1410'} /></mesh>;
  })}
</group>);

export const Site: React.FC<{m: Roma; f: number; p: RomProps}> = ({m, f, p}) => {
  m.clast.emissiveIntensity = p.glow * 1.3;
  const clasts: V3[] = [[-3.6, 1.7, 0], [-2.1, 0.6, 0], [-3.2, 0.4, 0], [-2.5, 1.5, 0], [-3.9, 0.9, 0], [-1.8, 1.9, 0]];
  return (<group>
    <mesh material={m.ground} position={[0, 0, -20]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[140, 120]} /></mesh>
    {/* Pantheon */}
    <group position={[0, 0, -24]} scale={1.2}>
      <Cy m={m.marble} p={[0, 3.5, 0]} r={7} h={7} />
      <mesh material={m.dome} position={[0, 7, 0]} castShadow><sphereGeometry args={[7, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <Cy m={m.sky} p={[0, 13.98, 0]} r={1.1} h={0.1} sh={false} />
      {Array.from({length: 8}, (_, i) => <Cy key={i} m={m.column} p={[-5.25 + i * 1.5, 3, 8.5]} r={0.38} h={6} />)}
      <Bx m={m.marble} p={[0, 6.35, 8.5]} s={[12.2, 0.7, 1.6]} /><Tri m={m.marble} p={[0, 6.7, 9.3]} w={12.2} h={2.6} /><Bx m={m.marble} p={[0, 0.15, 9.4]} s={[13, 0.3, 2.6]} />
    </group>
    <Pl m={m.sign} p={[-6.5, 1.1, -14]} s={[2.0, 1.2]} />
    {/* Vesuvius cone + smoke */}
    <mesh material={m.cone} position={[-22, 3.5, -34]}><coneGeometry args={[7, 7, 18]} /></mesh>
    <Puffs m={m.smoke} p={[-22, 7, -34]} f={f} n={5} rise={5} k={0.5} v={1} />
    {/* hot-mixing pit with quicklime chunks + steam, sacks */}
    <Cy m={m.stone} p={[3, 0.25, -2.6]} r={1.3} h={0.5} /><Cy m={m.slurry} p={[3, 0.52, -2.6]} r={1.1} h={0.04} sh={false} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sp key={i} m={m.lime} p={[3 + (rnd(i) - 0.5) * 1.5, 0.6, -2.6 + (rnd(i + 9) - 0.5) * 1.5]} r={0.1 + rnd(i + 4) * 0.06} />)}
    <Puffs m={m.steam} p={[3, 0.7, -2.6]} f={f} n={9} rise={2.6} k={0.28} v={p.steam} />
    <Bx m={m.sackA} p={[1.4, 0.35, -1.5]} s={[0.6, 0.7, 0.4]} /><Bx m={m.sackB} p={[-1.2, 0.35, -1.0]} s={[0.6, 0.7, 0.4]} />
    {/* cut-away concrete wall with white lime clasts and a crack */}
    <Bx m={m.concrete} p={[-2.8, 1.15, -2.4]} s={[3.0, 2.1, 0.5]} />
    {clasts.map((c, i) => <mesh key={i} material={m.clast} position={[c[0] + 0.8 * (rnd(i) - 0.5) + 0.7, c[1], -2.4 + 0.27]} scale={[0.17 + rnd(i + 3) * 0.1, 0.13 + rnd(i + 8) * 0.07, 0.04]}><sphereGeometry args={[1, 12, 9]} /></mesh>)}
    <Crack m={m} c={[-2.8, 1.15, -2.4]} h={2.0} n={14} w={0.07} heal={p.heal} open={p.crack} zz={0.28} />
    {/* modern building cracking apart */}
    <group position={[-10.5, 0, -7]}>
      <Bx m={m.facade} p={[0, 2.5, 0]} s={[4, 5, 3]} />
      <Pl m={m.facade} p={[0, 2.5, 1.52]} s={[4, 5]} />
      <mesh position={[0, 2.5, 1.53]}><planeGeometry args={[4, 5]} /><meshBasicMaterial map={m.cracks.map} transparent opacity={clamp(p.ruin * 1.2)} /></mesh>
      {p.ruin > 0.2 && [0, 1, 2, 3, 4].map((i) => <Bx key={i} m={m.chunk} p={[-1.6 + i * 0.8, 4.8 - ((f * 0.03 * (0.6 + rnd(i)) + i * 1.1) % 4.8), 1.7]} s={[0.22, 0.2, 0.2]} r={[f * 0.05, f * 0.04, 0]} />)}
      {[-1.4, -0.4, 0.8, 1.6].map((x, i) => <Cy key={i} m={m.rebar} p={[x, 5.2, 0.4]} r={0.03} h={0.6 + (i % 2) * 0.3} />)}
    </group>
    {/* cement plant (8 % of emissions) */}
    <Bx m={m.factory} p={[9.5, 1, -9]} s={[3, 2, 2]} /><Cy m={m.factory} p={[10.4, 3.5, -9]} r={0.35} h={5} />
    <Puffs m={m.smoke} p={[10.4, 6, -9]} f={f} n={6} rise={3.4} k={0.6} v={p.board} />
    {/* labels, plates */}
    {p.tagK !== 'none' && <Pop v={p.tagPop} p={p.tagK === 'abu' ? [-1.2, 1.5, -0.9] : p.tagK === 'kapur' ? [1.4, 1.5, -1.4] : [-2.8, 2.9, -1.9]}><Pl m={p.tagK === 'abu' ? m.tagAbu : p.tagK === 'kapur' ? m.tagKapur : m.tagCadangan} p={[0, 0, 0]} s={[1.5, 0.6]} /></Pop>}
    {p.board > 0.01 && <Pop v={p.board} p={[6.2, 1.8, -3.2]}><Pl m={m.board8} p={[0, 0, 0]} s={[1.8, 1.62]} /></Pop>}
  </group>);
};

/** DARK scene inside the crack: two rough walls, the lime clast glowing, water drops, calcium settling into the gap */
export const Micro: React.FC<{m: Roma; f: number; p: RomProps}> = ({m, f, p}) => {
  const [cx, , cz] = MICRO, parts: React.ReactNode[] = [], hh = clamp(p.heal);
  const clast: V3 = [cx - 0.7, 1.8, cz - 2.2], gap: V3 = [cx, 0.6, cz - 2.5];
  for (let i = 0; i < 14; i++) { const u = (f * 0.018 + i * 0.11) % 1, vis = p.water > 0.3 && hh < 0.98 ? 1 : 0;
    parts.push(<Sp key={`c${i}`} m={m.lime} p={[clast[0] + (gap[0] - clast[0]) * u, clast[1] + (gap[1] + 0.6 * i % 3 - clast[1]) * u - Math.sin(u * 3.14) * 0.3, clast[2] + (gap[2] - clast[2]) * u]} r={0.035 * vis} />); }
  for (let i = 0; i < 8; i++) parts.push(<Sp key={`w${i}`} m={m.water} p={[cx + Math.sin(i * 2) * 0.16, 3.3 - ((f * 0.03 + i * 0.45) % 3.4), cz - 2.5]} s={[0.05 * p.water, 0.08 * p.water, 0.05 * p.water]} />);
  for (let i = 0; i < 24; i++) parts.push(<Sp key={`d${i}`} m={m.dust} r={0.012 + rnd(i) * 0.012} p={[cx - 2 + rnd(i + 3) * 4 + Math.sin(f / 40 + i) * 0.08, 0.2 + ((rnd(i + 9) * 2.4 + f * 0.004 * (0.4 + rnd(i))) % 2.6), cz - 4 + rnd(i + 7) * 3.2]} />);
  return (<group>
    <Bx m={m.dark} p={[cx, -0.05, cz - 2.5]} s={[7, 0.1, 6]} /><Bx m={m.dark} p={[cx, 3.2, cz - 2.5]} s={[7, 0.1, 6]} /><Bx m={m.dark} p={[cx, 1.5, cz - 5.2]} s={[7, 3.2, 0.2]} />
    <Bx m={m.wallC} p={[cx - 2.0, 1.5, cz - 2.5]} s={[3.0, 3.2, 3]} /><Bx m={m.wallC} p={[cx + 2.0, 1.5, cz - 2.5]} s={[3.0, 3.2, 3]} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Bx key={`j${i}`} m={m.wallC} p={[cx - 0.45 + rnd(i) * 0.12, 0.3 + i * 0.55, cz - 2.5]} s={[0.3 + rnd(i + 5) * 0.2, 0.4, 2.9]} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <Bx key={`k${i}`} m={m.wallC} p={[cx + 0.45 - rnd(i + 11) * 0.12, 0.55 + i * 0.5, cz - 2.5]} s={[0.3 + rnd(i + 6) * 0.2, 0.4, 2.9]} />)}
    <mesh material={m.clast} position={clast} scale={[0.36, 0.3, 0.2]}><sphereGeometry args={[1, 14, 10]} /></mesh>
    <Bx m={m.calcite} p={[cx, hh * 1.6, cz - 2.5]} s={[0.5, Math.max(0.001, hh * 3.2), 0.9]} />
    {parts}
    <Pop v={p.ilustrasi} p={[cx - 1.9, 2.9, cz - 0.9]}><Pl m={m.tagIlus} p={[0, 0, 0]} s={[1.1, 0.33]} /></Pop>
    <pointLight position={[cx, 2.2, cz - 0.8]} intensity={6} distance={7} decay={1.5} color="#b8d6ff" />
    <pointLight position={[clast[0], clast[1], clast[2] + 0.8]} intensity={3 + 8 * p.glow} distance={4} decay={1.5} color="#fff2b0" />
  </group>);
};

/** modern lab bench: two cracked samples; with quicklime (A) the crack heals and the flow stops, without (B) it keeps flowing */
export const Lab: React.FC<{m: Roma; f: number; p: RomProps}> = ({m, f, p}) => {
  const [lx, , lz] = LAB, flow = (x: number, k: number) => Array.from({length: 4}, (_, i) => {
    const u = (f * 0.04 + i * 0.25) % 1; return <Bx key={i} m={m.water} sh={false} p={[x, 2.1 - u * 1.0, lz - 2.6 + 0.4]} s={[0.04 * k, 0.12 * k, 0.02]} />; });
  return (<group>
    <mesh material={m.floorL} position={[lx, 0, lz - 3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 9]} /></mesh>
    <Bx m={m.wallL} p={[lx, 1.8, lz - 6.2]} s={[14, 3.6, 0.2]} />
    <Bx m={m.bench} p={[lx, 0.5, lz - 3.0]} s={[6.4, 1.0, 1.4]} />
    {[-1.3, 1.3].map((dx, i) => <group key={i}>
      <Cy m={m.concrete} p={[lx + dx, 1.55, lz - 3.0]} r={0.38} h={1.0} />
      <Crack m={m} c={[lx + dx, 1.55, lz - 3.0]} h={0.9} n={7} w={0.05} heal={i === 0 ? p.healA : 0} open={1} zz={0.4} />
      {flow(lx + dx, i === 0 ? p.flowA : p.flowB)}
      <Bx m={m.glassL} p={[lx + dx + 0.9, 1.25, lz - 2.6]} s={[0.3, 0.5, 0.3]} sh={false} />
    </group>)}
    <Pl m={m.labA} p={[lx - 1.3, 3.0, lz - 3.0]} s={[1.5, 0.64]} /><Pl m={m.labB} p={[lx + 1.3, 3.0, lz - 3.0]} s={[1.5, 0.64]} />
    <Pop v={p.count} p={[lx, 3.9, lz - 3.0]}><Pl m={m.count} p={[0, 0, 0]} s={[1.4, 0.55]} /></Pop>
    <Pop v={p.name} p={[lx + 2.4, 2.0, lz - 1.0]}><Pl m={m.nameMasic} p={[0, 0, 0]} s={[1.3, 0.55]} /></Pop>
    <Pop v={p.stamp} p={[lx, 2.4, lz - 0.9]}><Pl m={m.stamp} p={[0, 0, 0]} s={[1.5, 0.52]} /></Pop>
  </group>);
};
