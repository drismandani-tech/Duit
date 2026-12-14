import React from 'react';
import {Trans} from './frame';
import {A0, A1, A2, C1a, C1b, C1c, C1d, C1e, SP} from './scenes1';
import {C4a, C4b, C4c, C4d, C4e, C5a, C5b, C5c, C5d, C5e, C5f, C6a, C6b, C6c, C6d, R1, R2, R3, R4} from './scenes3';
import {C2a, C2b, C2c, C2d, C2e, C3a, C3b, C3c, C3d, C3e, C3f} from './scenes2';

export type SceneDef = {C: React.FC<SP>; trans?: Trans; sfx?: {at: number; file: string; volume?: number}[]};

/** Archive-style scene for each beat (same order as BEATS). */
export const SCENES: Record<number, SceneDef> = {
  0: {C: A0, sfx: [{at: 0, file: 'whoosh', volume: 0.4}, {at: 22, file: 'thud', volume: 0.5}]},
  1: {C: A1, trans: 'flip'},
  2: {C: A2, trans: 'burn'},
  3: {C: C1a},
  4: {C: C1b, trans: 'drop'},
  5: {C: C1c, trans: 'slide'},
  6: {C: C1d, trans: 'ink'},
  7: {C: C1e, trans: 'whip'},
  8: {C: C2a},
  9: {C: C2b, trans: 'zoom'},
  10: {C: C2c, trans: 'slide'},
  11: {C: C2d, trans: 'drop'},
  12: {C: C2e, trans: 'burn'},
  13: {C: C3a},
  14: {C: C3b, trans: 'flip'},
  15: {C: C3c, trans: 'whip'},
  16: {C: C3d, trans: 'ink'},
  17: {C: C3e, trans: 'slide'},
  18: {C: C3f, trans: 'burn'},
  19: {C: C4a},
  20: {C: C4b, trans: 'flip'},
  21: {C: C4c, trans: 'zoom'},
  22: {C: C4d, trans: 'slide'},
  23: {C: C4e, trans: 'drop'},
  24: {C: C5a},
  25: {C: C5b, trans: 'burn'},
  26: {C: C5c, trans: 'flip'},
  27: {C: C5d, trans: 'ink'},
  28: {C: C5e, trans: 'slide'},
  29: {C: C5f, trans: 'whip'},
  30: {C: C6a},
  31: {C: C6b, trans: 'burn'},
  32: {C: C6c, trans: 'slide'},
  33: {C: C6d, trans: 'flip'},
  34: {C: R1},
  35: {C: R2, trans: 'zoom'},
  36: {C: R3, trans: 'drop'},
  37: {C: R4, trans: 'ink'},
};
