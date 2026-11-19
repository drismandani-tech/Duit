import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Background} from '../../components/Background';
import {SceneWrap} from '../../components/SceneWrap';
import {COLORS} from '../../components/theme';
import {SCENES} from './timing';
import {S1Hook} from './S1Hook';
import {S2Cost} from './S2Cost';
import {S3Doubled} from './S3Doubled';
import {S4LastOne} from './S4LastOne';
import {S5Years} from './S5Years';
import {S6StillOut} from './S6StillOut';
import {S7Retired} from './S7Retired';

const LIST: {d: number; C: React.FC; glow?: string}[] = [
  {d: SCENES.hook, C: S1Hook},
  {d: SCENES.cost, C: S2Cost, glow: COLORS.red},
  {d: SCENES.doubled, C: S3Doubled, glow: COLORS.red},
  {d: SCENES.lastOne, C: S4LastOne},
  {d: SCENES.years, C: S5Years},
  {d: SCENES.stillOut, C: S6StillOut, glow: COLORS.green},
  {d: SCENES.retired, C: S7Retired},
];

export const PENNY_DURATION = LIST.reduce((a, s) => a + s.d, 0);

export const PennyVideo: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill>
      {LIST.map(({d, C, glow}, i) => {
        const start = from;
        from += d;
        return (
          <Sequence key={i} from={start} durationInFrames={d} name={`Scene ${i + 1}`}>
            <Background glow={glow} />
            <SceneWrap durationInFrames={d}>
              <C />
            </SceneWrap>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
