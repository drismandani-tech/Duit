import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Coin} from '../../components/Coin';
import {SlamText} from '../../components/SlamText';
import {COLORS, BODY} from '../../components/theme';

const Shades: React.FC<{size: number}> = ({size}) => (
  <svg viewBox="0 0 200 60" width={size} height={size * 0.3}>
    <path d="M10 12 H190" stroke="#111" strokeWidth="8" strokeLinecap="round" />
    <path d="M18 12 h70 q-2 40 -36 40 q-32 0 -34 -40z" fill="#111" />
    <path d="M112 12 h70 q-2 40 -36 40 q-32 0 -34 -40z" fill="#111" />
    <path d="M28 18 l18 0 l-14 18z" fill="#ffffff" opacity="0.35" />
    <path d="M122 18 l18 0 l-14 18z" fill="#ffffff" opacity="0.35" />
  </svg>
);

export const S7Retired: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slide = spring({frame, fps, config: {damping: 14}});
  const shades = spring({frame: frame - 18, fps, config: {damping: 9}});
  const q = spring({frame: frame - 70, fps, config: {damping: 9}});
  const bob = Math.sin(frame / 8) * 10;
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 280, width: 960}}>
        <SlamText text="Not dead. Just retired." size={130} delay={10} highlightWords={['retired']} />
      </div>
      <div style={{position: 'absolute', top: 640, transform: `translateX(${(1 - slide) * 900}px) translateY(${bob}px) rotate(${(1 - slide) * 90 - 6}deg)`}}>
        <Coin size={440} id="retired" shine={interpolate(frame, [40, 70], [0, 1])} />
        <div style={{position: 'absolute', top: 120 - (1 - shades) * 500, left: 50, transform: `rotate(-4deg)`}}>
          <Shades size={340} />
        </div>
        <div style={{position: 'absolute', top: -40, right: -60, fontSize: 110, transform: `rotate(18deg) scale(${shades})`}}>🌴</div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1200,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 72,
          color: COLORS.bg,
          background: COLORS.white,
          padding: '20px 44px',
          borderRadius: 30,
          transform: `scale(${q})`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        Would you miss it? 💬
      </div>
    </AbsoluteFill>
  );
};
