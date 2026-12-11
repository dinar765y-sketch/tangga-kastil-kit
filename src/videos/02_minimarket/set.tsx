// Minimart story set: the convenience store kit; the register display / poster follow the staging.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {MiniMart} from '../../engine/kits/minimart/minimart';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st}) => <MiniMart price={st.pos} poster={st.poster} />;
export const SetAfter: React.FC<P> = () => null;
