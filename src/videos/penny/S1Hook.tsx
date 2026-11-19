import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Coin} from '../../components/Coin';
import {SlamText} from '../../components/SlamText';
import {COLORS, BODY} from '../../components/theme';

export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame, fps, config: {damping: 9, stiffness: 120}});
  const y = interpolate(drop, [0, 1], [-900, 0]);
  const spin = interpolate(frame, [0, 24], [720, 0], {extrapolateRight: 'clamp'});
  // the red X is drawn after the coin lands
  const x1 = interpolate(frame, [26, 32], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x2 = interpolate(frame, [31, 37], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shake = frame > 26 && frame < 42 ? Math.sin(frame * 3) * (42 - frame) * 1.2 : 0;
  const tag = spring({frame: frame - 60, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translateX(${shake}px)`}}>
      <div style={{position: 'absolute', top: 330}}>
        <SlamText text="No more pennies" delay={0} size={150} highlightWords={['pennies']} />
      </div>
      <div style={{position: 'relative', transform: `translateY(${y + 80}px)`}}>
        <Coin size={520} spin={spin} shine={interpolate(frame, [40, 70], [0, 1])} id="hook" />
        <svg viewBox="0 0 520 520" width={520} height={520} style={{position: 'absolute', inset: 0}}>
          <line x1="60" y1="60" x2="460" y2="460" stroke={COLORS.red} strokeWidth="46" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={x1} />
          <line x1="460" y1="60" x2="60" y2="460" stroke={COLORS.red} strokeWidth="46" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={x2} />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1310,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 50,
          color: COLORS.bg,
          background: COLORS.copper,
          padding: '14px 34px',
          borderRadius: 18,
          transform: `scale(${tag}) rotate(-3deg)`,
        }}
      >
        It makes zero cents.
      </div>
    </AbsoluteFill>
  );
};
