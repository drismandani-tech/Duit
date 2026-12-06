import React from 'react';
import {Trans} from './frame';
import {SP, H0, H1, H2, W1, W2, W3, W4, W5, W6, W7} from './scenesA';
import {B1, B2, B3, B4, B5, M1, M2, M3, M4, M5, M6} from './scenesB';
import {G1, G2, G3, G4, G5, K1, K2, K3, K4, P1, P2, P3, P4, P5, R1, R2, R3} from './scenesC';

export type SceneDef = {C: React.FC<SP>; trans?: Trans};

/** Scene for each beat (same order as BEATS in timing.ts). */
export const SCENES: SceneDef[] = [
  {C: H0},
  {C: H1, trans: 'whip'},
  {C: H2, trans: 'burn'},
  {C: W1},
  {C: W2, trans: 'zoom'},
  {C: W3, trans: 'drop'},
  {C: W4, trans: 'ink'},
  {C: W5, trans: 'slide'},
  {C: W6, trans: 'flip'},
  {C: W7, trans: 'burn'},
  {C: B1},
  {C: B2, trans: 'slide'},
  {C: B3, trans: 'flip'},
  {C: B4, trans: 'drop'},
  {C: B5, trans: 'ink'},
  {C: M1},
  {C: M2, trans: 'whip'},
  {C: M3, trans: 'zoom'},
  {C: M4, trans: 'slide'},
  {C: M5, trans: 'flip'},
  {C: M6, trans: 'burn'},
  {C: P1},
  {C: P2, trans: 'slide'},
  {C: P3, trans: 'drop'},
  {C: P4, trans: 'whip'},
  {C: P5, trans: 'zoom'},
  {C: K1},
  {C: K2, trans: 'flip'},
  {C: K3, trans: 'ink'},
  {C: K4, trans: 'drop'},
  {C: G1},
  {C: G2, trans: 'slide'},
  {C: G3, trans: 'whip'},
  {C: G4, trans: 'flip'},
  {C: G5, trans: 'burn'},
  {C: R1},
  {C: R2, trans: 'zoom'},
  {C: R3, trans: 'ink'},
];
