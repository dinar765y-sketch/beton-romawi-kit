// 04_pinisi set: South Sulawesi beach shipyard (kits/pinisi). Props come from stage.ts pinisiProps(f).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {usePinisi, Yard, type Pinisi} from '../../engine/kits/pinisi/pinisi';
import {pinisiProps, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => usePinisi();
type P = {d: Pinisi; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => <Yard m={d} f={f} p={pinisiProps(f)} />;
export const SetAfter: React.FC<P> = () => null;
