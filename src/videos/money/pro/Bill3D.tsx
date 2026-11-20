import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO, P, SANS, SERIF} from './theme';

type Tone = 'green' | 'gold' | 'worn' | 'ghost';

const TONES: Record<Tone, {a: string; b: string; c: string; ink: string; edge: string}> = {
  green: {a: '#D9F5E4', b: '#8FD4AE', c: '#3E8F67', ink: '#0D3B27', edge: '#2E6B4D'},
  gold: {a: '#FFF1C2', b: '#F2C55C', c: '#B07A12', ink: '#4A3203', edge: '#8A5A00'},
  worn: {a: '#D3D8C9', b: '#A6B19A', c: '#6C7A63', ink: '#2C3528', edge: '#545F4D'},
  ghost: {a: '#ffffff22', b: '#ffffff11', c: '#ffffff08', ink: '#ffffff55', edge: '#ffffff22'},
};

/** Spirograph rosette path (hypotrochoid): the fine-line "guilloche" look of security printing. */
const rosette = (R: number, r: number, d: number, steps = 900) => {
  let p = '';
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * (r / gcd(R, r));
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    p += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return p;
};
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Flat face of a banknote. Original design: no portraits, seals or real artwork. */
export const BillFace: React.FC<{value: string; tone?: Tone; id: string; shine?: number}> = ({value, tone = 'green', id, shine = -1}) => {
  const c = TONES[tone];
  const ros1 = useMemo(() => rosette(60, 23, 38), []);
  const ros2 = useMemo(() => rosette(40, 13, 26), []);
  const len = value.length;
  const big = len <= 2 ? 120 : len <= 3 ? 104 : len <= 5 ? 76 : 60;
  return (
    <svg viewBox="0 0 520 220" width="100%" height="100%" style={{display: 'block'}}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a} />
          <stop offset="0.55" stopColor={c.b} />
          <stop offset="1" stopColor={c.c} />
        </linearGradient>
        <pattern id={`${id}p`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={c.ink} strokeOpacity="0.08" strokeWidth="1.4" />
        </pattern>
        <clipPath id={`${id}c`}>
          <rect width="520" height="220" rx="10" />
        </clipPath>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="520" height="220" fill={`url(#${id}g)`} />
        <rect width="520" height="220" fill={`url(#${id}p)`} />
        {/* border frames */}
        <rect x="10" y="10" width="500" height="200" rx="6" fill="none" stroke={c.ink} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="18" y="18" width="484" height="184" rx="4" fill="none" stroke={c.ink} strokeOpacity="0.25" strokeWidth="1" strokeDasharray="1 3" />
        {/* rosettes */}
        <g transform="translate(260 110)" fill="none" stroke={c.ink} strokeOpacity="0.32" strokeWidth="0.8">
          <path d={ros1} />
        </g>
        <g transform="translate(70 150)" fill="none" stroke={c.ink} strokeOpacity="0.28" strokeWidth="0.7">
          <path d={ros2} />
        </g>
        <g transform="translate(450 70)" fill="none" stroke={c.ink} strokeOpacity="0.28" strokeWidth="0.7">
          <path d={ros2} />
        </g>
        {/* centre medallion */}
        <circle cx="260" cy="110" r="44" fill={c.a} fillOpacity="0.55" stroke={c.ink} strokeOpacity="0.45" strokeWidth="1.5" />
        <text x="260" y="128" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="54" fill={c.ink} fillOpacity="0.85">
          $
        </text>
        {/* values */}
        <text x="30" y="58" fontFamily={SANS} fontWeight={900} fontSize={big * 0.42} letterSpacing="-1" fill={c.ink}>
          {value}
        </text>
        <text x="494" y="196" textAnchor="end" fontFamily={SANS} fontWeight={900} fontSize={big * 0.62} letterSpacing="-2" fill={c.ink}>
          {value}
        </text>
        <text x="30" y="196" fontFamily={MONO} fontSize="11" letterSpacing="3" fill={c.ink} fillOpacity="0.6">
          {`DUIT · SERIES ${value.replace(/,/g, '')}`}
        </text>
        <text x="494" y="40" textAnchor="end" fontFamily={MONO} fontSize="11" letterSpacing="3" fill={c.ink} fillOpacity="0.6">
          NOT LEGAL TENDER · ILLUSTRATION
        </text>
        {shine >= 0 && shine <= 1 ? <rect x={-200 + shine * 900} y="-40" width="120" height="300" fill={`url(#${id}s)`} transform="rotate(18 260 110)" /> : null}
      </g>
    </svg>
  );
};

/**
 * A banknote with real thickness in 3D space. rx/ry/rz in degrees.
 * Use inside a Camera for proper perspective.
 */
export const Bill3D: React.FC<{
  value: string;
  w?: number;
  tone?: Tone;
  rx?: number;
  ry?: number;
  rz?: number;
  x?: number;
  y?: number;
  z?: number;
  id: string;
  float?: boolean;
  shine?: boolean;
  shadow?: boolean;
  opacity?: number;
}> = ({value, w = 520, tone = 'green', rx = 0, ry = 0, rz = 0, x = 0, y = 0, z = 0, id, float = true, shine = true, shadow = false, opacity = 1}) => {
  const f = useCurrentFrame();
  const h = w * (220 / 520);
  const seed = id.length;
  const fy = float ? Math.sin(f / 28 + seed) * 10 : 0;
  const frx = float ? Math.sin(f / 40 + seed) * 4 : 0;
  const fry = float ? Math.cos(f / 47 + seed) * 6 : 0;
  const shineT = shine ? ((f + seed * 17) % 150) / 90 : -1;
  const edge = TONES[tone].edge;
  const thick = Math.max(3, w * 0.008);
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        transformStyle: 'preserve-3d',
        transform: `translate3d(${x}px, ${y + fy}px, ${z}px) rotateX(${rx + frx}deg) rotateY(${ry + fry}deg) rotateZ(${rz}deg)`,
        opacity,
      }}
    >
      {shadow ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translateZ(-${thick + 60}px) translateY(40px)`,
            background: 'rgba(0,0,0,0.55)',
            filter: 'blur(30px)',
            borderRadius: 20,
          }}
        />
      ) : null}
      {/* back */}
      <div style={{position: 'absolute', inset: 0, transform: `translateZ(-${thick}px) rotateY(180deg)`, borderRadius: 10, overflow: 'hidden', backfaceVisibility: 'hidden'}}>
        <BillFace value={value} tone={tone} id={`${id}b`} />
      </div>
      {/* edges */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: thick, background: edge, transformOrigin: 'top', transform: 'rotateX(90deg)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: thick, background: edge, transformOrigin: 'bottom', transform: 'rotateX(-90deg)'}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: thick, background: edge, transformOrigin: 'left', transform: 'rotateY(-90deg)'}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, right: 0, width: thick, background: edge, transformOrigin: 'right', transform: 'rotateY(90deg)'}} />
      {/* front */}
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, overflow: 'hidden', backfaceVisibility: 'hidden', boxShadow: '0 0 0 1px rgba(0,0,0,0.15), 0 28px 60px rgba(0,0,0,0.45)'}}>
        <BillFace value={value} tone={tone} id={`${id}f`} shine={shineT} />
      </div>
    </div>
  );
};

export const BILL_TONES = TONES;
export {P};
