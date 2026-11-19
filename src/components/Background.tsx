import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from './theme';

/** Dark backdrop with a slowly drifting copper glow and floating dust. */
export const Background: React.FC<{glow?: string}> = ({glow = COLORS.copper}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const gx = 50 + Math.sin(frame / 90) * 15;
  const gy = 40 + Math.cos(frame / 120) * 10;
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${gx}% ${gy}%, ${glow}33 0%, transparent 55%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          backgroundPosition: `0 ${(frame * 0.6) % 90}px`,
        }}
      />
      {new Array(28).fill(0).map((_, i) => {
        const x = random(`x${i}`) * width;
        const speed = 0.4 + random(`s${i}`) * 1.2;
        const y = (random(`y${i}`) * height - frame * speed + height * 2) % height;
        const s = 3 + random(`r${i}`) * 6;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: s,
              height: s,
              borderRadius: s,
              background: COLORS.copperLight,
              opacity: 0.12 + random(`o${i}`) * 0.25,
              filter: 'blur(1px)',
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)'}}
      />
    </AbsoluteFill>
  );
};
