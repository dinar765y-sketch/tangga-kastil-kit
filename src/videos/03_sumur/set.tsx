// Sumur di Musim Hujan set: the village kit driven by the staging (season, rain, well state, props, section, time card).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Village} from '../../engine/kits/village/village';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st, f, cam}) => <Village season={st.season} well={st.well} papan={st.papan} props={st.props} f={f} cam={cam} rain={st.rain} section={st.section} card={st.card} />;
export const SetAfter: React.FC<P> = () => null;
