// SET: medieval castle (see engine/kits/castle/castle.tsx). No rain, no carts, no meters.
import React from 'react';
import * as THREE from 'three';
import type {Stage} from './stage';
import {Castle} from '../../engine/kits/castle/castle';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
export const SetBefore: React.FC<{f: number; d?: never; st: Stage; cam: THREE.Vector3; vel?: number[]; tod?: string}> =
  ({f, st, cam}) => <Castle f={f} cam={cam} props={st.props} />;
export const SetAfter: React.FC<{f: number; d?: never; st: Stage; cam: THREE.Vector3; vel?: number[]; tod?: string}> = () => null;
