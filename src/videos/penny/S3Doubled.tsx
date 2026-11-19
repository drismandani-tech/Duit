import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {SlamText} from '../../components/SlamText';
import {COLORS, BODY, HEADLINE} from '../../components/theme';

const MAX_H = 640; // px for 3.69 cents

const Bar: React.FC<{value: number; shown: number; label: string; color: string}> = ({value, shown, label, color}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 300}}>
    <div style={{fontFamily: HEADLINE, fontSize: 110, color, marginBottom: 14, opacity: shown > 0.03 ? 1 : 0}}>{(value * shown).toFixed(2)}¢</div>
    <div
      style={{
        width: 240,
        height: (value / 3.69) * MAX_H * shown,
        borderRadius: '28px 28px 0 0',
        background: `linear-gradient(180deg, ${color}, ${color}66)`,
        boxShadow: `0 0 50px ${color}55`,
      }}
    />
    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 42, color: COLORS.muted, marginTop: 22, letterSpacing: 2, whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);

export const S3Doubled: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ease = Easing.out(Easing.cubic);
  const g1 = interpolate(frame, [4, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const g2 = interpolate(frame, [30, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const badge = spring({frame: frame - 70, fps, config: {damping: 9}});
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 1340, width: 940}}>
        <SlamText text="More than doubled" size={130} delay={66} highlightWords={['doubled']} highlight={COLORS.red} />
      </div>
      <div style={{position: 'absolute', bottom: 640, display: 'flex', gap: 80, alignItems: 'flex-end'}}>
        <Bar value={1.42} shown={g1} label="10 YEARS AGO" color={COLORS.copper} />
        <Bar value={3.69} shown={g2} label="TODAY" color={COLORS.red} />
      </div>
      <div style={{position: 'absolute', bottom: 640, width: 900, height: 2, background: '#ffffff33'}} />
      <div
        style={{
          position: 'absolute',
          top: 330,
          left: 140,
          fontFamily: HEADLINE,
          fontSize: 90,
          color: COLORS.bg,
          background: COLORS.red,
          padding: '6px 30px',
          borderRadius: 20,
          transform: `scale(${badge}) rotate(-8deg)`,
        }}
      >
        2.6X ↑
      </div>
    </AbsoluteFill>
  );
};
