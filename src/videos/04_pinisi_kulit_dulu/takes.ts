// 04_pinisi_kulit_dulu camera. Signature of THIS video (differs from 02 and 03): ORBITS around the growing hull (arc), a crane-style wide of the sea launch,
// a dark POV from INSIDE the hull, macro inserts on pegs/labels. Every key pushes or orbits; none is static.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hullAll: [[0, 1.2, -3], [3.4, 1.2, 1.5]], ribsP: [[0, 1.1, -3], [2.7, 0.9, 0.8]], plankL: [[0, 1.1, -1.7], [2.8, 0.7, 0.2]], keelP: [[0, 0.5, -3], [3.0, 0.2, 0.3]],
  ritualP: [[-1.7, 0.3, -1.7], 0.5], pegsP: [[-0.5, 1.0, -1.6], [0.9, 0.35, 0.15]], inside: [[0, 1.0, -3], [1.3, 1.0, 0.9]],
  thoughtP: [[-1.1, 2.3, -0.9], 0.9], nameP: [[1.6, 1.15, -0.7], [0.4, 0.22, 0.05]], tagKulitP: [[0, 2.7, -1.7], [0.75, 0.3, 0.05]],
  crowdP: [[-6.8, 0.8, -2.2], [2.8, 0.8, 1.0]], seaWide: [[-1.5, 0.8, -4.5], [6, 1.5, 3]], stampP: [[0.4, 1.5, -0.9], [0.65, 0.3, 0.05]], boardP: [[0.2, 1.5, -0.9], [0.65, 0.48, 0.05]],
  modernBoat: [[6.4, 0.9, -10], [1.8, 1.0, 0.8]], sailShip: [[-6.2, 1.4, -12], [2.0, 1.8, 0.8]],
};
export const TAKES: Take[] = [
  {name: 'hook1', why: 'WS orbit around a hull that is only ribs (the usual way), cut to the ribs on "rangkanya"', keys: [
    K(R.hook1, 'hullAll', 'WS', -22, 12, 44, {arc: 26, push: 1.04}),
    K(T('hook1', 'rangkanya'), 'ribsP', 'MCU', 10, 6, 38, {push: 1.08})]},
  {name: 'hook2', why: 'the Sulawesi master, then the planks on "pinisi"', keys: [
    K(R.hook2, ['panrita', 'hullAll'], 'MS', 16, 6, 42, {push: 1.04}),
    K(T('hook2', 'pinisi'), 'plankL', 'CU', 6, 8, 36, {arc: 16, push: 1.08})]},
  {name: 'hook3', why: 'the shell grows up from the keel; big orbit, label KULIT DULU, then the master on "Rangkanya"', keys: [
    K(R.hook3, 'hullAll', 'WS', 0, 18, 46, {arc: -34, push: 1.03}),
    K(T('hook3', 'Rangkanya'), 'panrita', 'MCU', -14, 3, 40, {push: 1.06})]},
  {name: 'nama', why: 'naming the master', keys: [K(R.nama, 'panrita', 'MCU', -12, 3, 40, {push: 1.08})]},
  {name: 'lunas', why: 'keel-laying: master pours water, then the keel on "lunas", the ritual bowl on "upacara"', keys: [
    K(R.lunas, ['panrita', 'ritualP'], 'MS', 14, 8, 40, {push: 1.04}),
    K(T('lunas', 'lunas'), 'keelP', 'CU', -10, 12, 34, {arc: 18, push: 1.08})]},
  {name: 'pasak', why: 'planks go up; orbit, then ECU on the pegs on "pasak", builder flexing on "tradisional"', keys: [
    K(R.pasak, 'hullAll', 'WS', 30, 10, 46, {arc: -32, push: 1.03}),
    K(T('pasak', 'pasak'), 'pegsP', 'ECU', 0, 6, 30, {ecu: true, push: 1.1}),
    K(T('pasak', 'tradisional'), 'tukang', 'MCU', 14, 3, 40, {push: 1.06})]},
  {name: 'kenapa', why: 'a long orbit round the finished shell to show the form, master points on "bukan"', keys: [
    K(R.kenapa, 'hullAll', 'WS', -46, 8, 46, {arc: 62, push: 1.02}),
    K(T('kenapa', 'bukan'), 'panrita', 'MCU', -12, 3, 40, {push: 1.07})]},
  {name: 'rangka', why: 'DARK: POV from inside the empty shell by lantern light, ribs go up on "rangka", close on the ribs on "penguat"', keys: [
    K(R.rangka, 'inside', 'MS', 0, 8, 48, {arc: 18, push: 1.05, occOK: true}),
    K(T('rangka', 'kulitnya'), 'ribsP', 'CU', 0, 20, 38, {push: 1.1, occOK: true})]},
  {name: 'mitos', why: 'the doubter two-shot, CU on "tanpa"', keys: [
    K(R.mitos, ['sambalu', 'anak'], 'MS', 12, 5, 42, {push: 1.04}),
    K(T('mitos', 'tanpa'), 'sambalu', 'CU', 8, 3, 36, {push: 1.08})]},
  {name: 'liebner', why: 'the expert on the yard, name plate pops on "Horst"', keys: [
    K(R.liebner, 'pejabat', 'MCU', -14, 3, 40, {push: 1.06}),
    K(T('liebner', 'Horst'), 'nameP', 'CU', 0, 6, 30, {push: 1.1})]},
  {name: 'pola', why: 'thought bubble with the hull sketch over the master, then the last peg on "pasak"', keys: [
    K(R.pola, ['panrita', 'thoughtP'], 'MS', -10, 8, 42, {push: 1.04}),
    K(T('pola', 'pasak'), 'pegsP', 'ECU', 0, 6, 30, {ecu: true, push: 1.1})]},
  {name: 'tarik', why: 'launch: wide side-on orbit over the sea, cut to the rope-pulling village on "menariknya"', keys: [
    K(R.tarik, 'seaWide', 'WS', -50, 12, 48, {arc: 34, push: 1.03}),
    K(T('tarik', 'menariknya'), 'crowdP', 'MS', 18, 6, 42, {push: 1.05})]},
  {name: 'unesco', why: 'the hull afloat; official + master two-shot, stamp CU on "UNESCO", cheer on "warisan"', keys: [
    K(R.unesco, ['pejabat', 'panrita'], 'MS', 0, 4, 42, {push: 1.04}),
    K(T('unesco', 'UNESCO'), 'stampP', 'CU', 0, 3, 32, {push: 1.1}),
    K(T('unesco', 'warisan'), ['sambalu', 'panrita'], 'MS', -10, 4, 42, {push: 1.04})]},
  {name: 'catatan', why: 'the official hedges: "one caveat"', keys: [K(R.catatan, 'pejabat', 'CU', 10, 3, 36, {push: 1.1})]},
  {name: 'layar', why: 'master points at the sail board, ship under sail far out on "tiangnya"', keys: [
    K(R.layar, ['panrita', 'boardP'], 'MS', -12, 4, 42, {push: 1.04}),
    K(T('layar', 'merujuk'), 'sailShip', 'MS', 10, 6, 44, {arc: 14, push: 1.04})]},
  {name: 'mesin', why: 'the modern motorboat with its decorative mast; builder shrugs', keys: [
    K(R.mesin, 'modernBoat', 'MS', -22, 6, 44, {arc: 20, push: 1.04}),
    K(T('mesin', 'aksesoris'), 'modernBoat', 'CU', -10, 12, 34, {push: 1.1})]},
  {name: 'akhir1', why: 'golden hour: the master looks at us', keys: [K(R.akhir1, 'panrita', 'MCU', 0, 3, 38, {push: 1.06})]},
  {name: 'akhir2', why: 'master and child, hull behind; final slow push', keys: [
    K(R.akhir2, ['panrita', 'anak'], 'MS', 0, 3, 40, {push: 1.09})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
