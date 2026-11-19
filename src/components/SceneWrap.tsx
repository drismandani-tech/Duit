import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/** Quick zoom/blur punch-in at the start and a zoom-out at the end of every scene. */
export const SceneWrap: React.FC<{children: React.ReactNode; durationInFrames: number}> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [0, 7], [0, 1], {extrapolateRight: 'clamp'});
  const outP = interpolate(frame, [durationInFrames - 6, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(inP, [0, 1], [1.12, 1]) * interpolate(outP, [0, 1], [1, 0.9]);
  const blur = (1 - inP) * 14 + outP * 10;
  const opacity = Math.min(inP * 1.5, 1) * (1 - outP);
  return (
    <AbsoluteFill style={{transform: `scale(${scale})`, filter: `blur(${blur}px)`, opacity}}>
      {children}
    </AbsoluteFill>
  );
};
