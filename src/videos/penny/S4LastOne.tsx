import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Coin} from '../../components/Coin';
import {COLORS, BODY, HEADLINE} from '../../components/theme';

const Page: React.FC<{month: string; day: string; year: string; flip?: number; z: number}> = ({month, day, year, flip = 0, z}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      borderRadius: 40,
      overflow: 'hidden',
      background: '#F4EFE8',
      transformOrigin: 'top center',
      transform: `perspective(1600px) rotateX(${flip * 110}deg)`,
      opacity: flip > 0.85 ? 0 : 1,
      zIndex: z,
      boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
    }}
  >
    <div style={{height: 150, background: COLORS.red, color: 'white', fontFamily: HEADLINE, fontSize: 100, textAlign: 'center', lineHeight: '150px'}}>
      {month}
    </div>
    <div style={{fontFamily: HEADLINE, fontSize: 300, color: '#1A1A22', textAlign: 'center', lineHeight: '330px'}}>{day}</div>
    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 56, color: '#55556A', textAlign: 'center'}}>{year}</div>
  </div>
);

export const S4LastOne: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 13}});
  // pages flip quickly: Oct -> Nov 11 -> Nov 12
  const f1 = interpolate(frame, [12, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const f2 = interpolate(frame, [24, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const stamp = spring({frame: frame - 44, fps, config: {damping: 8, stiffness: 200}});
  const stampScale = interpolate(stamp, [0, 1], [3, 1]);
  const coinOut = spring({frame: frame - 90, fps, config: {damping: 12}});
  const place = interpolate(frame, [60, 72], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 260, width: 620, height: 640, transform: `translateY(${(1 - enter) * 300}px) scale(${enter})`}}>
        <Page month="OCT" day="31" year="2025" flip={f1} z={3} />
        <Page month="NOV" day="11" year="2025" flip={f2} z={2} />
        <Page month="NOV" day="12" year="2025" z={1} />
        <div
          style={{
            position: 'absolute',
            right: -60,
            bottom: -50,
            zIndex: 5,
            fontFamily: HEADLINE,
            fontSize: 96,
            color: COLORS.red,
            border: `10px solid ${COLORS.red}`,
            borderRadius: 24,
            padding: '0 28px',
            transform: `rotate(-14deg) scale(${stampScale})`,
            opacity: stamp > 0.02 ? 0.92 : 0,
            background: 'rgba(244,239,232,0.6)',
          }}
        >
          LAST ONE
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1010,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 58,
          letterSpacing: 6,
          color: COLORS.copperLight,
          opacity: place,
          transform: `translateY(${(1 - place) * 30}px)`,
        }}
      >
        📍 PHILADELPHIA
      </div>
      <div style={{position: 'absolute', top: 1110, transform: `translateY(${(1 - coinOut) * 200}px) scale(${coinOut})`}}>
        <Coin size={240} spin={interpolate(frame, [90, 130], [360, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} shine={interpolate(frame, [130, 160], [0, 1])} id="last" />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1380,
          width: 900,
          textAlign: 'center',
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 46,
          color: COLORS.white,
          opacity: interpolate(frame, [110, 120], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        The very last penny made for circulation
      </div>
    </AbsoluteFill>
  );
};
