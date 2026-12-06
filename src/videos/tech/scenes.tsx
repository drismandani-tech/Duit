import React from 'react';
import {Trans} from './frame';
import {SP, H0, H1, H2, W1, W2, W3, W4, W5, W6, W7} from './scenesA';
import {B1, B2, B3, B4, B5, M1, M2, M3, M4, M5, M6} from './scenesB';
import {B1p, B3p, G3p, G4p, H0p, H2p, K2p, K3p, K4p, M1p, M2p, M4p, P1p, P2p, P4p, R1p, W1p, W6p} from './scenesP';
import {H0i, H1i, H2i, W1i, W2i, W3i, W4i} from './scenesI';
import {G1, G2, G3, G4, G5, K1, K2, K3, K4, P1, P2, P3, P4, P5, R1, R2, R3} from './scenesC';

export type SceneDef = {C: React.FC<SP>; trans?: Trans};

/** Scene for each beat (same order as BEATS in timing.ts). */
export const SCENES: SceneDef[] = [
  {C: H0p},
  {C: H1, trans: 'whip'},
  {C: H2p, trans: 'burn'},
  {C: W1p},
  {C: W2, trans: 'zoom'},
  {C: W3, trans: 'drop'},
  {C: W4, trans: 'ink'},
  {C: W5, trans: 'slide'},
  {C: W6p, trans: 'flip'},
  {C: W7, trans: 'burn'},
  {C: B1p},
  {C: B2, trans: 'slide'},
  {C: B3p, trans: 'flip'},
  {C: B4, trans: 'drop'},
  {C: B5, trans: 'ink'},
  {C: M1p},
  {C: M2p, trans: 'whip'},
  {C: M3, trans: 'zoom'},
  {C: M4p, trans: 'slide'},
  {C: M5, trans: 'flip'},
  {C: M6, trans: 'burn'},
  {C: P1p},
  {C: P2p, trans: 'slide'},
  {C: P3, trans: 'drop'},
  {C: P4p, trans: 'whip'},
  {C: P5, trans: 'zoom'},
  {C: K1},
  {C: K2p, trans: 'flip'},
  {C: K3p, trans: 'ink'},
  {C: K4p, trans: 'drop'},
  {C: G1},
  {C: G2, trans: 'slide'},
  {C: G3p, trans: 'whip'},
  {C: G4p, trans: 'flip'},
  {C: G5, trans: 'burn'},
  {C: R1p},
  {C: R2, trans: 'zoom'},
  {C: R3, trans: 'ink'},
];

/** Option 3: illustration-only (no photos). Upgraded HD illustrations for the opening beats. */
export const SCENES_ILLUS: SceneDef[] = SCENES.map((s, i) => {
  const up: Record<number, React.FC<SP>> = {0: H0i, 1: H1i, 2: H2i, 3: W1i, 4: W2i, 5: W3i, 6: W4i};
  const orig = [H0, H1, H2, W1, W2, W3, W4, W5, W6, W7, B1, B2, B3, B4, B5, M1, M2, M3, M4, M5, M6, P1, P2, P3, P4, P5, K1, K2, K3, K4, G1, G2, G3, G4, G5, R1, R2, R3];
  return {...s, C: up[i] ?? orig[i]};
});
