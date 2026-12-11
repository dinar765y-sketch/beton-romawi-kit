// 05_beton_romawi set: Roman yard (kits/romawi) + the dark crack scene + the modern lab; props come from stage.ts romProps(f).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useRoma, Site, Micro, Lab, type Roma} from '../../engine/kits/romawi/romawi';
import {romProps, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useRoma();
type P = {d: Roma; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => { const p = romProps(f); return (<><Site m={d} f={f} p={p} /><Micro m={d} f={f} p={p} /><Lab m={d} f={f} p={p} /></>); };
export const SetAfter: React.FC<P> = () => null;
