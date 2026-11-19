import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {COLORS, BODY, HEADLINE} from '../../components/theme';

export const S5Years: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = interpolate(frame, [4, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const years = Math.round(p * 232);
  const done = spring({frame: frame - 68, fps, config: {damping: 8, stiffness: 220}});
  const flash = interpolate(frame, [66, 68, 80], [0, 0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ticks = 24;
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 380, fontFamily: HEADLINE, fontSize: 400, color: COLORS.copper, lineHeight: 1, textShadow: `0 0 80px ${COLORS.copper}66`}}>
        {years}
      </div>
      <div style={{position: 'absolute', top: 800, fontFamily: HEADLINE, fontSize: 130, color: COLORS.white}}>YEARS</div>
      {/* timeline */}
      <div style={{position: 'absolute', top: 1040, left: 90, width: 900, height: 80}}>
        <div style={{position: 'absolute', top: 38, left: 0, width: 900 * p, height: 8, borderRadius: 8, background: COLORS.copper}} />
        {new Array(ticks + 1).fill(0).map((_, i) => {
          const on = i / ticks <= p;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: (i / ticks) * 900 - 3,
                top: i % 4 === 0 ? 14 : 26,
                width: 6,
                height: i % 4 === 0 ? 56 : 32,
                borderRadius: 3,
                background: on ? COLORS.copperLight : '#ffffff22',
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1200,
          fontFamily: HEADLINE,
          fontSize: 170,
          color: COLORS.red,
          transform: `scale(${interpolate(done, [0, 1], [2.4, 1])})`,
          opacity: done > 0.02 ? 1 : 0,
        }}
      >
        DONE.
      </div>
      <AbsoluteFill style={{background: 'white', opacity: flash}} />
      <div style={{position: 'absolute', top: 290, fontFamily: BODY, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: COLORS.muted}}>
        A RUN THAT LASTED
      </div>
    </AbsoluteFill>
  );
};
