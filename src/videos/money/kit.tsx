import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY, COLORS, HEADLINE} from '../../components/theme';

/** Extra colours for the money video (greens and gold on top of the channel's copper theme). */
export const C = {
  ...COLORS,
  cash: '#57C785',
  cashDark: '#1E5E3B',
  cashLight: '#B8F2CF',
  gold: '#F5C542',
  goldDark: '#8C6510',
  blue: '#4DA3FF',
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Spring that starts at `delay` frames. */
export const useIn = (delay = 0, damping = 12, stiffness = 170) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness}});
};

/** 0 -> 1 progress between two frames, eased. */
export const useProgress = (from: number, to: number, ease = Easing.out(Easing.cubic)) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {...clamp, easing: ease});
};

/** Pops its children in with a spring (scale + fade). */
export const Pop: React.FC<{delay?: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({
  delay = 0,
  children,
  style,
  from = 0.4,
}) => {
  const s = useIn(delay);
  return (
    <div style={{transform: `scale(${interpolate(s, [0, 1], [from, 1])})`, opacity: Math.min(1, s * 1.6), ...style}}>
      {children}
    </div>
  );
};

/** Slides in from a direction. */
export const Slide: React.FC<{
  delay?: number;
  dx?: number;
  dy?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, dx = 0, dy = 60, children, style}) => {
  const s = useIn(delay, 16, 140);
  return (
    <div style={{transform: `translate(${(1 - s) * dx}px, ${(1 - s) * dy}px)`, opacity: Math.min(1, s * 1.4), ...style}}>
      {children}
    </div>
  );
};

/** Small all-caps label above things. */
export const Kicker: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({
  children,
  color = C.muted,
  size = 34,
  style,
}) => (
  <div style={{fontFamily: BODY, fontWeight: 800, fontSize: size, letterSpacing: size * 0.18, color, textTransform: 'uppercase', ...style}}>
    {children}
  </div>
);

/** Big headline text (Anton). */
export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({
  children,
  size = 120,
  color = C.white,
  style,
}) => (
  <div style={{fontFamily: HEADLINE, fontSize: size, lineHeight: 1, color, textTransform: 'uppercase', textShadow: '0 8px 30px rgba(0,0,0,0.6)', ...style}}>
    {children}
  </div>
);

/** Number that counts up from 0 to `to` between two frames. */
export const Counter: React.FC<{
  to: number;
  from?: number;
  start?: number;
  end?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  size?: number;
  color?: string;
  comma?: boolean;
  style?: React.CSSProperties;
}> = ({to, from = 0, start = 0, end = 40, decimals = 0, prefix = '', suffix = '', size = 160, color = C.white, comma = true, style}) => {
  const p = useProgress(start, end);
  const v = from + (to - from) * p;
  const txt = comma
    ? v.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})
    : v.toFixed(decimals);
  return (
    <Big size={size} color={color} style={{fontVariantNumeric: 'tabular-nums', ...style}}>
      {prefix}
      {txt}
      {suffix}
    </Big>
  );
};

/** Rubber stamp that slams onto the screen. */
export const Stamp: React.FC<{text: string; delay?: number; color?: string; size?: number; rotate?: number; style?: React.CSSProperties}> = ({
  text,
  delay = 0,
  color = C.red,
  size = 90,
  rotate = -8,
  style,
}) => {
  const frame = useCurrentFrame();
  const s = useIn(delay, 9, 260);
  if (frame < delay) return null;
  return (
    <div
      style={{
        fontFamily: HEADLINE,
        fontSize: size,
        color,
        border: `${size * 0.08}px solid ${color}`,
        borderRadius: size * 0.16,
        padding: `${size * 0.08}px ${size * 0.3}px`,
        textTransform: 'uppercase',
        transform: `rotate(${rotate}deg) scale(${interpolate(s, [0, 1], [2.6, 1])})`,
        opacity: Math.min(1, s * 2),
        background: 'rgba(10,10,15,0.55)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Rounded glass card. */
export const Card: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.copper, style}) => (
  <div
    style={{
      background: C.bgSoft,
      border: `5px solid ${color}`,
      borderRadius: 32,
      boxShadow: `0 0 50px ${color}44`,
      padding: '28px 40px',
      textAlign: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Centered full-frame column (landscape layout leaves the bottom for subtitles). */
export const Stage: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 30, style}) => (
  <AbsoluteFill
    style={{
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap,
      paddingBottom: 150,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

export const Row: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 50, style}) => (
  <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap, ...style}}>{children}</div>
);

/**
 * A stylised banknote drawn in SVG. Deliberately NOT a copy of real currency:
 * no portraits, no seals, generic pattern, just the number.
 */
export const Bill: React.FC<{
  value: string;
  width?: number;
  tone?: 'cash' | 'gold' | 'worn';
  rotate?: number;
  style?: React.CSSProperties;
  id?: string;
  shine?: number;
}> = ({value, width = 420, tone = 'cash', rotate = 0, style, id = 'b', shine = -1}) => {
  const h = width * 0.43;
  const pal =
    tone === 'gold'
      ? {a: '#FFE59A', b: C.gold, c: C.goldDark, ink: '#5A3E06'}
      : tone === 'worn'
        ? {a: '#C9D6C4', b: '#8FA48A', c: '#4E5E4B', ink: '#2F3A2D'}
        : {a: C.cashLight, b: C.cash, c: C.cashDark, ink: '#0F3A23'};
  const len = value.length;
  const fs = len <= 2 ? 120 : len <= 4 ? 96 : len <= 6 ? 74 : 60;
  return (
    <div style={{width, height: h, transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))', ...style}}>
      <svg viewBox="0 0 500 215" width={width} height={h}>
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={pal.a} />
            <stop offset="55%" stopColor={pal.b} />
            <stop offset="100%" stopColor={pal.c} />
          </linearGradient>
          <pattern id={`${id}-p`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="14" stroke={pal.ink} strokeOpacity="0.12" strokeWidth="3" />
          </pattern>
          <clipPath id={`${id}-clip`}>
            <rect x="0" y="0" width="500" height="215" rx="16" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="500" height="215" rx="16" fill={`url(#${id}-g)`} />
        <rect x="0" y="0" width="500" height="215" rx="16" fill={`url(#${id}-p)`} />
        <rect x="14" y="14" width="472" height="187" rx="10" fill="none" stroke={pal.ink} strokeOpacity="0.45" strokeWidth="4" />
        <ellipse cx="250" cy="107" rx="78" ry="70" fill="none" stroke={pal.ink} strokeOpacity="0.35" strokeWidth="5" />
        <ellipse cx="250" cy="107" rx="62" ry="54" fill={pal.a} fillOpacity="0.35" />
        <text x="250" y="132" textAnchor="middle" fontFamily={HEADLINE} fontSize="72" fill={pal.ink} fillOpacity="0.8">
          $
        </text>
        <text x="34" y="62" fontFamily={HEADLINE} fontSize={fs * 0.5} fill={pal.ink}>
          {value}
        </text>
        <text x="466" y="196" textAnchor="end" fontFamily={HEADLINE} fontSize={fs * 0.62} fill={pal.ink}>
          {value}
        </text>
        {shine >= 0 && shine <= 1 ? (
          <g clipPath={`url(#${id}-clip)`}>
            <rect x={-150 + shine * 800} y="-60" width="60" height="340" fill="#fff" opacity="0.4" transform="rotate(20 250 107)" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** Simple progress bar. */
export const Bar: React.FC<{value: number; max: number; color: string; width?: number; height?: number; label?: string; right?: string}> = ({
  value,
  max,
  color,
  width = 900,
  height = 56,
  label,
  right,
}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
    {label ? (
      <div style={{width: 150, textAlign: 'right', fontFamily: HEADLINE, fontSize: height * 0.9, color: C.white}}>{label}</div>
    ) : null}
    <div style={{width, height, borderRadius: height, background: '#ffffff12', overflow: 'hidden'}}>
      <div style={{width: `${Math.max(0, Math.min(1, value / max)) * 100}%`, height: '100%', borderRadius: height, background: color, boxShadow: `0 0 30px ${color}88`}} />
    </div>
    {right ? <div style={{width: 200, fontFamily: HEADLINE, fontSize: height * 0.9, color}}>{right}</div> : null}
  </div>
);

/** Emoji-free icon set drawn with SVG so the video renders the same everywhere. */
export const Icon: React.FC<{name: 'safe' | 'globe' | 'check' | 'lock' | 'question' | 'ship' | 'station' | 'jar' | 'hat' | 'scale'; size?: number; color?: string}> = ({
  name,
  size = 200,
  color = C.white,
}) => {
  const st = {fill: 'none', stroke: color, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const shapes: Record<string, React.ReactNode> = {
    safe: (
      <>
        <rect x="20" y="20" width="160" height="150" rx="14" {...st} />
        <circle cx="100" cy="95" r="38" {...st} />
        <line x1="100" y1="95" x2="122" y2="73" {...st} />
        <line x1="45" y1="170" x2="45" y2="186" {...st} />
        <line x1="155" y1="170" x2="155" y2="186" {...st} />
      </>
    ),
    globe: (
      <>
        <circle cx="100" cy="100" r="80" {...st} />
        <ellipse cx="100" cy="100" rx="35" ry="80" {...st} />
        <line x1="20" y1="100" x2="180" y2="100" {...st} />
        <path d="M35 60 H165 M35 140 H165" {...st} />
      </>
    ),
    check: <path d="M40 105 L85 150 L165 55" {...st} strokeWidth={16} />,
    lock: (
      <>
        <rect x="40" y="90" width="120" height="95" rx="14" {...st} />
        <path d="M65 90 V60 a35 35 0 0 1 70 0 V90" {...st} />
        <circle cx="100" cy="135" r="10" fill={color} />
      </>
    ),
    question: (
      <>
        <path d="M65 70 a35 35 0 1 1 50 32 c-12 6 -15 14 -15 28" {...st} strokeWidth={14} />
        <circle cx="100" cy="165" r="9" fill={color} />
      </>
    ),
    ship: (
      <>
        <path d="M15 120 H185 L160 165 H40 Z" {...st} />
        <rect x="45" y="85" width="30" height="35" {...st} />
        <rect x="80" y="70" width="30" height="50" {...st} />
        <rect x="115" y="85" width="30" height="35" {...st} />
        <path d="M10 185 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" {...st} strokeWidth={5} />
      </>
    ),
    station: (
      <>
        <rect x="85" y="85" width="30" height="30" {...st} />
        <line x1="20" y1="100" x2="180" y2="100" {...st} />
        <rect x="20" y="55" width="40" height="90" {...st} strokeWidth={6} />
        <rect x="140" y="55" width="40" height="90" {...st} strokeWidth={6} />
      </>
    ),
    jar: (
      <>
        <path d="M55 40 H145 V60 C170 75 170 90 170 110 V170 a15 15 0 0 1 -15 15 H45 a15 15 0 0 1 -15 -15 V110 C30 90 30 75 55 60 Z" {...st} />
        <circle cx="75" cy="150" r="14" fill={C.copper} />
        <circle cx="110" cy="160" r="14" fill={C.copper} />
        <circle cx="130" cy="130" r="14" fill={C.copper} />
        <circle cx="90" cy="120" r="14" fill={C.copper} />
      </>
    ),
    hat: (
      <>
        <rect x="55" y="40" width="90" height="105" rx="6" {...st} />
        <ellipse cx="100" cy="150" rx="85" ry="18" {...st} />
        <rect x="55" y="115" width="90" height="16" fill={color} opacity="0.4" />
      </>
    ),
    scale: (
      <>
        <line x1="100" y1="30" x2="100" y2="175" {...st} />
        <line x1="30" y1="60" x2="170" y2="60" {...st} />
        <path d="M30 60 L10 115 H50 Z M170 60 L150 115 H190 Z" {...st} />
        <line x1="60" y1="178" x2="140" y2="178" {...st} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{overflow: 'visible'}}>
      {shapes[name]}
    </svg>
  );
};
