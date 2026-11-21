import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, MONO, P, SANS, SERIF} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.bezier(...EASE.out);
const inOut = Easing.bezier(...EASE.inOut);

/** Eased 0..1 between two frames. */
export const useT = (from: number, to: number, ease: 'out' | 'inOut' | 'linear' = 'out') => {
  const f = useCurrentFrame();
  return interpolate(f, [from, Math.max(from + 1, to)], [0, 1], {
    ...clamp,
    easing: ease === 'out' ? out : ease === 'inOut' ? inOut : (x) => x,
  });
};

export const useSpring = (delay = 0, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 18, stiffness: 120, mass: 0.9, ...cfg}});
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------------------------------------------------------------- world

/**
 * The environment every scene lives in: deep gradient, drifting colour light,
 * a perspective floor grid, depth-of-field bokeh, film grain and vignette.
 */
export const World: React.FC<{accent: string; accent2?: string}> = ({accent, accent2 = P.blue}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const ax = 30 + Math.sin(f / 140) * 12;
  const ay = 35 + Math.cos(f / 170) * 10;
  const bx = 72 + Math.cos(f / 160) * 10;
  const by = 70 + Math.sin(f / 130) * 8;
  const bokeh = useMemo(
    () =>
      new Array(26).fill(0).map((_, i) => ({
        x: random(`bx${i}`),
        y: random(`by${i}`),
        z: random(`bz${i}`),
        s: 0.4 + random(`bs${i}`),
      })),
    [],
  );
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, ${P.navy} 0%, ${P.ink} 60%)`, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(40% 50% at ${ax}% ${ay}%, ${accent}2E 0%, transparent 70%), radial-gradient(35% 45% at ${bx}% ${by}%, ${accent2}1F 0%, transparent 70%)`,
        }}
      />
      {/* perspective floor */}
      <div style={{position: 'absolute', left: -width * 0.5, right: -width * 0.5, bottom: -height * 0.15, height: height * 0.75, perspective: 900}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: 'rotateX(78deg)',
            transformOrigin: 'bottom',
            backgroundImage: `linear-gradient(${P.line} 1.5px, transparent 1.5px), linear-gradient(90deg, ${P.line} 1.5px, transparent 1.5px)`,
            backgroundSize: '120px 120px',
            backgroundPosition: `0 ${(f * 1.2) % 120}px`,
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent 75%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent 75%)',
          }}
        />
      </div>
      {/* bokeh with depth */}
      {bokeh.map((b, i) => {
        const size = lerp(6, 70, b.z) * b.s;
        const y = ((b.y * height - f * lerp(0.15, 0.9, b.z) + height * 3) % (height * 1.2)) - height * 0.1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: b.x * width,
              top: y,
              width: size,
              height: size,
              borderRadius: size,
              background: i % 3 === 0 ? accent : P.paper,
              opacity: lerp(0.05, 0.16, 1 - b.z),
              filter: `blur(${lerp(0, 14, b.z)}px)`,
            }}
          />
        );
      })}
      <Grain />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(0,0,0,0.75) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Animated film grain (SVG noise with a new seed each frame). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 12} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- camera

/**
 * A virtual camera: the scene sits in 3D space and the camera slowly dollies in
 * and drifts, so nothing is ever perfectly static.
 */
export const Camera: React.FC<{d: number; children: React.ReactNode; push?: number; drift?: number; style?: React.CSSProperties}> = ({
  d,
  children,
  push = 90,
  drift = 1,
  style,
}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, d], [0, 1], clamp);
  const z = lerp(-push * 0.5, push * 0.5, t);
  const ry = Math.sin(f / 110) * 2.2 * drift;
  const rx = Math.cos(f / 140) * 1.4 * drift;
  return (
    <AbsoluteFill style={{perspective: 1700, perspectiveOrigin: '50% 45%'}}>
      <AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`, ...style}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Places content at a depth inside the Camera (parallax). */
export const Layer: React.FC<{z?: number; x?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  z = 0,
  x = 0,
  y = 0,
  children,
  style,
}) => (
  <AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${x}px, ${y}px, ${z}px)`, alignItems: 'center', justifyContent: 'center', ...style}}>
    {children}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- type

/**
 * Kinetic headline: words rise out of a mask one by one.
 * Wrap a word in *asterisks* to set it in the italic serif accent.
 */
export const Headline: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  accent?: string;
  stagger?: number;
  align?: 'center' | 'left' | 'right';
  weight?: number;
  style?: React.CSSProperties;
  maxWidth?: number;
}> = ({text, delay = 0, size = 110, color = P.paper, accent = P.green, stagger = 3, align = 'center', weight = 900, style, maxWidth}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end',
        gap: `0 ${size * 0.24}px`,
        maxWidth,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const serif = /^\*.*\*[.,!?]?$/.test(w);
        const clean = w.replace(/\*/g, '');
        const t = interpolate(f, [delay + i * stagger, delay + i * stagger + 18], [0, 1], {...clamp, easing: out});
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.12, marginBottom: -size * 0.12}}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - t) * 105}%) rotate(${(1 - t) * 6}deg)`,
                filter: `blur(${(1 - t) * 8}px)`,
                opacity: t,
                fontFamily: serif ? SERIF : SANS,
                fontWeight: serif ? 400 : weight,
                fontStyle: serif ? 'italic' : 'normal',
                fontSize: serif ? size * 1.12 : size,
                letterSpacing: serif ? '-0.01em' : '-0.035em',
                lineHeight: 1.02,
                color: serif ? accent : color,
              }}
            >
              {clean}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Small mono label with an animated rule in front of it. */
export const Label: React.FC<{children: React.ReactNode; delay?: number; color?: string; size?: number; rule?: boolean; style?: React.CSSProperties}> = ({
  children,
  delay = 0,
  color = P.dim,
  size = 24,
  rule = true,
  style,
}) => {
  const t = useT(delay, delay + 20);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: t, ...style}}>
      {rule ? <div style={{width: 46 * t, height: 2, background: color}} /> : null}
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: '0.16em', textTransform: 'uppercase', color, transform: `translateX(${(1 - t) * 20}px)`}}>
        {children}
      </div>
    </div>
  );
};

/** A number that rolls up; slightly blurred while it moves. */
export const Num: React.FC<{
  to: number;
  from?: number;
  start?: number;
  end?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
  suffixStyle?: React.CSSProperties;
}> = ({to, from = 0, start = 0, end = 45, decimals = 0, prefix = '', suffix = '', size = 180, color = P.paper, weight = 900, style, suffixStyle}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [start, end], [0, 1], {...clamp, easing: out});
  const moving = t > 0 && t < 1;
  const v = from + (to - from) * t;
  const appear = interpolate(f, [start - 6, start + 4], [0, 1], clamp);
  return (
    <div
      style={{
        fontFamily: SANS,
        fontWeight: weight,
        fontSize: size,
        letterSpacing: '-0.045em',
        lineHeight: 0.95,
        color,
        fontVariantNumeric: 'tabular-nums',
        filter: moving ? `blur(${(1 - t) * 3}px)` : undefined,
        opacity: appear,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {prefix}
      {v.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}
      <span style={{fontSize: '0.5em', letterSpacing: '-0.02em', marginLeft: '0.08em', ...suffixStyle}}>{suffix}</span>
    </div>
  );
};

/** Glass panel with a thin gradient border and inner glow. */
export const Panel: React.FC<{children: React.ReactNode; accent?: string; style?: React.CSSProperties; delay?: number}> = ({
  children,
  accent = P.green,
  style,
  delay = 0,
}) => {
  const s = useSpring(delay, {damping: 20, stiffness: 110});
  return (
    <div
      style={{
        position: 'relative',
        padding: '34px 44px',
        borderRadius: 28,
        background: `linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))`,
        boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.18), 0 30px 80px rgba(0,0,0,0.55), 0 0 90px ${accent}14`,
        transform: `translateY(${(1 - s) * 60}px) scale(${lerp(0.94, 1, s)})`,
        opacity: Math.min(1, s * 1.5),
        ...style,
      }}
    >
      <div style={{position: 'absolute', left: 30, right: 30, top: 0, height: 2, background: `linear-gradient(90deg, transparent, ${accent}, transparent)`, opacity: 0.8}} />
      {children}
    </div>
  );
};

/** Citation tag (top right) so every number shows where it came from. */
export const Source: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 10}) => {
  const t = useT(delay, delay + 20);
  return (
    <div style={{position: 'absolute', top: 92, right: 70, display: 'flex', alignItems: 'center', gap: 12, opacity: t * 0.85}}>
      <div style={{width: 8, height: 8, borderRadius: 8, background: P.green, boxShadow: `0 0 12px ${P.green}`}} />
      <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: '0.14em', color: P.dim, textTransform: 'uppercase'}}>Source · {children}</div>
    </div>
  );
};

/** Thin animated line from (x1,y1) to (x2,y2), for callouts. */
export const Leader: React.FC<{x1: number; y1: number; x2: number; y2: number; delay?: number; color?: string}> = ({x1, y1, x2, y2, delay = 0, color = P.paper}) => {
  const t = useT(delay, delay + 18);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={lerp(x1, x2, t)} y2={lerp(y1, y2, t)} stroke={color} strokeWidth={2} opacity={0.7} />
      <circle cx={x1} cy={y1} r={6 * t} fill={color} />
    </svg>
  );
};
