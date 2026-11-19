import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Coin} from '../../components/Coin';
import {COLORS, BODY, HEADLINE} from '../../components/theme';

const COINS = 46;

export const S6StillOut: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const digits = '300,000,000,000'.split('');
  const badge = spring({frame: frame - 110, fps, config: {damping: 10}});
  const warn = spring({frame, fps, config: {damping: 12}});
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {/* raining coins that pile up at the bottom */}
      {new Array(COINS).fill(0).map((_, i) => {
        const start = 6 + random(`d${i}`) * 70;
        const x = 40 + random(`x${i}`) * 1000;
        const size = 90 + random(`s${i}`) * 90;
        const restY = 1500 + random(`ry${i}`) * 300;
        const fall = spring({frame: frame - start, fps, config: {damping: 14, stiffness: 90}});
        const y = interpolate(fall, [0, 1], [-300, restY]);
        return (
          <div key={i} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `rotate(${random(`r${i}`) * 360}deg)`}}>
            <Coin size={size} spin={(1 - fall) * 540} id={`rain${i}`} />
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          top: 300,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 60,
          color: COLORS.white,
          transform: `scale(${warn})`,
        }}
      >
        ✋ DON&apos;T TOSS YOURS
      </div>
      <div style={{position: 'absolute', top: 470, display: 'flex', fontFamily: HEADLINE, fontSize: 132, color: COLORS.copper, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>
        <span style={{opacity: interpolate(frame, [20, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>~</span>
        {digits.map((d, i) => {
          const f = frame - 22 - i * 3;
          const s = spring({frame: f, fps, config: {damping: 12, stiffness: 200}});
          return (
            <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - s) * -80}px)`, opacity: f > 0 ? 1 : 0}}>
              {d}
            </span>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 680, fontFamily: HEADLINE, fontSize: 100, color: COLORS.white, opacity: interpolate(frame, [70, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        STILL OUT THERE
      </div>
      <div
        style={{
          position: 'absolute',
          top: 880,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 58,
          color: COLORS.bg,
          background: COLORS.green,
          padding: '18px 40px',
          borderRadius: 999,
          transform: `scale(${badge})`,
          boxShadow: `0 0 60px ${COLORS.green}66`,
        }}
      >
        ✔ STILL LEGAL MONEY
      </div>
    </AbsoluteFill>
  );
};
