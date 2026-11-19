import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, HEADLINE} from './theme';

type Props = {
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  highlight?: string;
  /** words (exact match) that get the highlight colour */
  highlightWords?: string[];
  style?: React.CSSProperties;
  stagger?: number;
};

/** Headline that slams in word by word. */
export const SlamText: React.FC<Props> = ({
  text,
  delay = 0,
  size = 120,
  color = COLORS.white,
  highlight = COLORS.copper,
  highlightWords = [],
  style,
  stagger = 4,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <div
      style={{
        fontFamily: HEADLINE,
        fontSize: size,
        lineHeight: 1.02,
        textAlign: 'center',
        textTransform: 'uppercase',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: `0 ${size * 0.22}px`,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const f = frame - delay - i * stagger;
        const s = spring({frame: f, fps, config: {damping: 11, stiffness: 180, mass: 0.6}});
        const scale = interpolate(s, [0, 1], [1.8, 1]);
        const opacity = interpolate(f, [0, 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const isHi = highlightWords.includes(w.replace(/[.,!?]/g, ''));
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `scale(${scale})`,
              opacity,
              color: isHi ? highlight : color,
              textShadow: '0 8px 30px rgba(0,0,0,0.6)',
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
