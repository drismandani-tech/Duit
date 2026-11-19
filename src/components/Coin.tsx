import React from 'react';
import {COLORS, HEADLINE} from './theme';

type Props = {
  size: number;
  /** rotation around the vertical axis in degrees (for a 3D flip look) */
  spin?: number;
  /** 0..1 position of the shine sweep */
  shine?: number;
  label?: string;
  style?: React.CSSProperties;
  id?: string;
};

/** A stylised copper coin drawn in SVG (not a copy of any real coin design). */
export const Coin: React.FC<Props> = ({size, spin = 0, shine = -1, label = '1¢', style, id = 'c'}) => {
  const scaleX = Math.cos((spin * Math.PI) / 180);
  const showFace = scaleX > 0;
  return (
    <div style={{width: size, height: size, ...style}}>
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        style={{transform: `scaleX(${Math.max(Math.abs(scaleX), 0.04)})`, overflow: 'visible'}}
      >
        <defs>
          <radialGradient id={`${id}-face`} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor={COLORS.copperLight} />
            <stop offset="45%" stopColor={COLORS.copper} />
            <stop offset="100%" stopColor={COLORS.copperDark} />
          </radialGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD2A6" />
            <stop offset="50%" stopColor="#A85A1E" />
            <stop offset="100%" stopColor="#5E3010" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <circle cx="100" cy="100" r="92" />
          </clipPath>
        </defs>
        <circle cx="100" cy="106" r="96" fill="#000" opacity="0.35" />
        <circle cx="100" cy="100" r="98" fill={`url(#${id}-rim)`} />
        <circle cx="100" cy="100" r="88" fill={`url(#${id}-face)`} />
        <circle cx="100" cy="100" r="78" fill="none" stroke={COLORS.copperDark} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="2 5" />
        {showFace ? (
          <text
            x="100"
            y="128"
            textAnchor="middle"
            fontFamily={HEADLINE}
            fontSize="78"
            fill={COLORS.copperDark}
            fillOpacity="0.85"
            style={{paintOrder: 'stroke'}}
            stroke={COLORS.copperLight}
            strokeOpacity="0.6"
            strokeWidth="2"
          >
            {label}
          </text>
        ) : null}
        {shine >= 0 && shine <= 1 ? (
          <g clipPath={`url(#${id}-clip)`}>
            <rect
              x={-120 + shine * 340}
              y="-40"
              width="40"
              height="280"
              fill="#FFFFFF"
              opacity="0.45"
              transform="rotate(25 100 100)"
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
};
