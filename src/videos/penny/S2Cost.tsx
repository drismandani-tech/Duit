import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Coin} from '../../components/Coin';
import {SlamText} from '../../components/SlamText';
import {COLORS, BODY, HEADLINE} from '../../components/theme';

const Tag: React.FC<{label: string; value: string; color: string; scale: number}> = ({label, value, color, scale}) => (
  <div
    style={{
      width: 400,
      padding: '30px 0 36px',
      borderRadius: 36,
      background: COLORS.bgSoft,
      border: `6px solid ${color}`,
      boxShadow: `0 0 60px ${color}55`,
      textAlign: 'center',
      transform: `scale(${scale})`,
    }}
  >
    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 44, color: COLORS.muted, letterSpacing: 4}}>{label}</div>
    <div style={{fontFamily: HEADLINE, fontSize: 170, color, lineHeight: 1.05}}>{value}</div>
  </div>
);

export const S2Cost: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame, fps, config: {damping: 12}});
  const b = spring({frame: frame - 8, fps, config: {damping: 12}});
  const cost = interpolate(frame, [14, 60], [1, 3.69], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const costColor = cost > 1.3 ? COLORS.red : COLORS.copper;
  // coins that "pay" for one penny: 3 full + 0.69 of one
  const coins = [1, 1, 1, 0.69];
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 300, width: 940}}>
        <SlamText text="It costs 3.69¢ to make 1¢" size={112} highlightWords={['3.69¢']} highlight={COLORS.red} delay={4} />
      </div>
      <div style={{position: 'absolute', top: 640, display: 'flex', gap: 60}}>
        <Tag label="VALUE" value="1¢" color={COLORS.copper} scale={a} />
        <Tag label="COST" value={`${cost.toFixed(2)}¢`} color={costColor} scale={b} />
      </div>
      <div style={{position: 'absolute', top: 1060, display: 'flex', gap: 24, alignItems: 'center'}}>
        {coins.map((part, i) => {
          const s = spring({frame: frame - 62 - i * 8, fps, config: {damping: 10}});
          return (
            <div key={i} style={{position: 'relative', width: 180, height: 180, transform: `scale(${s})`}}>
              <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - part) * 100}% 0 0)`}}>
                <Coin size={180} id={`cost${i}`} />
              </div>
              {part < 1 ? (
                <div style={{position: 'absolute', inset: 0, borderRadius: 999, border: `4px dashed ${COLORS.muted}`, opacity: 0.5}} />
              ) : null}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1290,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 52,
          color: COLORS.red,
          opacity: interpolate(frame, [100, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        Losing money on every coin
      </div>
    </AbsoluteFill>
  );
};
