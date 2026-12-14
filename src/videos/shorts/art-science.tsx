/** Hand-drawn, ink-on-newsprint science illustrations for the week-2 Shorts (all original). */
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C} from '../money/archive/kit';

const ink = C.ink;

/** Venus: a cloudy, banded yellow planet. `spin` scrolls the cloud bands (negative = backwards). */
export const Venus: React.FC<{s?: number; spin?: number; face?: 'none' | 'hot' | 'sleepy'}> = ({s = 1, spin = 0, face = 'none'}) => {
  const id = `ven${Math.round(s * 100)}`;
  return (
    <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}g`} cx="38%" cy="32%">
          <stop offset="0%" stopColor="#FFF3C8" />
          <stop offset="50%" stopColor="#E2B661" />
          <stop offset="100%" stopColor="#8A5A22" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <circle cx="150" cy="150" r="138" />
        </clipPath>
      </defs>
      <circle cx="150" cy="150" r="140" fill={`url(#${id}g)`} stroke={ink} strokeWidth="6" />
      <g clipPath={`url(#${id}c)`} opacity="0.55">
        {new Array(7).fill(0).map((_, i) => {
          const y = 45 + i * 36;
          const off = ((spin * (1 + i * 0.07)) % 300 + 300) % 300;
          return (
            <path
              key={i}
              d={`M ${-300 + off} ${y} q 37 ${12 - (i % 2) * 24} 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0`}
              fill="none"
              stroke={i % 2 ? '#A06A28' : '#FFF1C4'}
              strokeWidth={10 + (i % 3) * 4}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      {face === 'hot' ? (
        <g stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M100 130 q 15 -12 30 0" />
          <path d="M170 130 q 15 -12 30 0" />
          <path d="M115 195 q 35 -25 70 0" />
          <path d="M215 95 q 6 18 0 26" stroke="#5DA3D9" strokeWidth="8" />
        </g>
      ) : null}
      {face === 'sleepy' ? (
        <g stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M100 135 h 30" />
          <path d="M170 135 h 30" />
          <ellipse cx="150" cy="190" rx="14" ry="10" fill={ink} />
        </g>
      ) : null}
    </svg>
  );
};

/** A cartoon sun with rays. */
export const Sun: React.FC<{s?: number; spin?: number; face?: boolean}> = ({s = 1, spin = 0, face = true}) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 260 260" style={{overflow: 'visible'}}>
    <g transform={`rotate(${spin} 130 130)`}>
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M ${130 + Math.cos(a - 0.12) * 92} ${130 + Math.sin(a - 0.12) * 92} L ${130 + Math.cos(a) * 128} ${130 + Math.sin(a) * 128} L ${130 + Math.cos(a + 0.12) * 92} ${130 + Math.sin(a + 0.12) * 92} Z`} fill={C.gold} stroke={ink} strokeWidth="4" />;
      })}
    </g>
    <circle cx="130" cy="130" r="84" fill="#F2C14E" stroke={ink} strokeWidth="6" />
    {face ? (
      <g stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round">
        <circle cx="103" cy="118" r="5" fill={ink} />
        <circle cx="157" cy="118" r="5" fill={ink} />
        <path d="M100 152 q 30 22 60 0" />
      </g>
    ) : null}
  </svg>
);

/** Thermometer; `t` = 0..1 fill. */
export const Thermo: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const h = 420 * Math.max(0, Math.min(1, t));
  return (
    <svg width={160 * s} height={600 * s} viewBox="0 0 160 600" style={{overflow: 'visible'}}>
      <rect x="50" y="20" width="60" height="480" rx="30" fill={C.paper} stroke={ink} strokeWidth="7" />
      <rect x="66" y={490 - h} width="28" height={h + 20} rx="14" fill={C.red} />
      <circle cx="80" cy="530" r="55" fill={C.red} stroke={ink} strokeWidth="7" />
      {new Array(9).fill(0).map((_, i) => (
        <line key={i} x1="110" x2={i % 2 ? 130 : 145} y1={80 + i * 48} y2={80 + i * 48} stroke={ink} strokeWidth="5" />
      ))}
    </svg>
  );
};

/** Bar of lead that melts as `m` goes 0..1. */
export const LeadBar: React.FC<{m: number; s?: number}> = ({m, s = 1}) => {
  const k = Math.max(0, Math.min(1, m));
  const top = 60 + k * 120;
  return (
    <svg width={360 * s} height={260 * s} viewBox="0 0 360 260" style={{overflow: 'visible'}}>
      <ellipse cx="180" cy="235" rx={120 + k * 70} ry={14 + k * 12} fill="#7D838B" stroke={ink} strokeWidth="5" opacity={0.4 + k * 0.6} />
      <path d={`M 70 230 L ${80 + k * 10} ${top} Q 180 ${top - 30 + k * 40} ${280 - k * 10} ${top} L 290 230 Z`} fill="#9BA1A9" stroke={ink} strokeWidth="6" />
      <text x="180" y={top + (230 - top) / 2 + 20} textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize={Math.max(20, 60 - k * 40)} fill={ink} opacity={1 - k * 0.7}>
        Pb
      </text>
      {k > 0.2
        ? [0, 1, 2].map((i) => <path key={i} d={`M ${110 + i * 70} ${top + 20} q 6 ${20 + k * 30} 0 ${30 + k * 50}`} stroke="#B5BBC3" strokeWidth="12" strokeLinecap="round" fill="none" />)
        : null}
    </svg>
  );
};

/** Sugar cube in rough isometric. `glow` turns it into neutron-star blue. */
export const SugarCube: React.FC<{s?: number; glow?: number}> = ({s = 1, glow = 0}) => {
  const g = Math.max(0, Math.min(1, glow));
  const top = g > 0 ? `rgb(${236 - g * 120}, ${232 - g * 40}, ${226 + g * 29})` : '#F6F3EC';
  const left = g > 0 ? `rgb(${210 - g * 130}, ${206 - g * 70}, ${200 + g * 40})` : '#DCD6C8';
  const right = g > 0 ? `rgb(${190 - g * 140}, ${186 - g * 90}, ${180 + g * 40})` : '#C6BFAE';
  return (
    <svg width={200 * s} height={210 * s} viewBox="0 0 200 210" style={{overflow: 'visible', filter: g > 0 ? `drop-shadow(0 0 ${30 * g}px rgba(120,190,255,${g}))` : undefined}}>
      <path d="M100 10 L190 55 L100 100 L10 55 Z" fill={top} stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <path d="M10 55 L100 100 L100 200 L10 155 Z" fill={left} stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <path d="M190 55 L100 100 L100 200 L190 155 Z" fill={right} stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      {new Array(14).fill(0).map((_, i) => (
        <circle key={i} cx={30 + random(`sc${i}`) * 140} cy={40 + random(`sd${i}`) * 140} r="3" fill="#fff" opacity="0.7" />
      ))}
    </svg>
  );
};

/** Ink mountain with snow cap. */
export const Mountain: React.FC<{w?: number}> = ({w = 520}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 520 364" style={{overflow: 'visible'}}>
    <path d="M10 360 L 200 40 L 280 160 L 340 90 L 510 360 Z" fill="#7A6A55" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M150 125 L 200 40 L 245 110 L 220 100 L 200 125 L 180 105 Z" fill={C.paper} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M310 135 L 340 90 L 370 140 L 345 130 Z" fill={C.paper} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${120 + i * 80} ${330 - (i % 2) * 40} l 30 -40`} stroke={ink} strokeWidth="4" opacity="0.4" />
    ))}
  </svg>
);

/** Old-fashioned balance scale. `tilt` in degrees (positive = right pan down). */
export const Balance: React.FC<{w?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode}> = ({w = 900, tilt = 0, left, right}) => {
  const r = (tilt * Math.PI) / 180;
  const arm = 360;
  const ly = -Math.sin(r) * arm;
  const ry = Math.sin(r) * arm;
  return (
    <div style={{position: 'relative', width: w, height: 760}}>
      <svg width={w} height={760} viewBox={`0 0 ${w} 760`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={`M ${w / 2 - 120} 740 L ${w / 2 + 120} 740 L ${w / 2 + 40} 700 L ${w / 2 - 40} 700 Z`} fill={C.gold} stroke={ink} strokeWidth="6" />
        <rect x={w / 2 - 14} y="250" width="28" height="455" fill={C.gold} stroke={ink} strokeWidth="6" />
        <g transform={`rotate(${tilt} ${w / 2} 250)`}>
          <rect x={w / 2 - arm} y="238" width={arm * 2} height="24" rx="12" fill={C.gold} stroke={ink} strokeWidth="6" />
        </g>
        <circle cx={w / 2} cy="250" r="26" fill={C.gold} stroke={ink} strokeWidth="6" />
        {[
          {x: w / 2 - arm, y: 250 + ly},
          {x: w / 2 + arm, y: 250 + ry},
        ].map((p, i) => (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={p.x - 110} y2={p.y + 220} stroke={ink} strokeWidth="4" />
            <line x1={p.x} y1={p.y} x2={p.x + 110} y2={p.y + 220} stroke={ink} strokeWidth="4" />
            <path d={`M ${p.x - 140} ${p.y + 220} Q ${p.x} ${p.y + 290} ${p.x + 140} ${p.y + 220} Z`} fill={C.gold} stroke={ink} strokeWidth="6" />
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', left: w / 2 - arm - 200, width: 400, top: 250 + ly + 222, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>{left}</div>
      <div style={{position: 'absolute', left: w / 2 + arm - 200, width: 400, top: 250 + ry + 222, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>{right}</div>
    </div>
  );
};

/** Neutron star / pulsar: hot blue-white ball with two lighthouse beams. */
export const Pulsar: React.FC<{s?: number; angle?: number; beams?: number}> = ({s = 1, angle = 0, beams = 1}) => (
  <svg width={600 * s} height={600 * s} viewBox="0 0 600 600" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id="pulg" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#9FD3FF" />
        <stop offset="100%" stopColor="#2C5C9A" />
      </radialGradient>
      <linearGradient id="pulb" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#CFEAFF" stopOpacity="0" />
        <stop offset="1" stopColor="#CFEAFF" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="pulb2" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#CFEAFF" stopOpacity="0.9" />
        <stop offset="1" stopColor="#CFEAFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g transform={`rotate(${angle} 300 300)`} opacity={beams}>
      <path d="M300 300 L 250 -60 L 350 -60 Z" fill="url(#pulb)" />
      <path d="M300 300 L 250 660 L 350 660 Z" fill="url(#pulb2)" />
    </g>
    <circle cx="300" cy="300" r="130" fill="#9FD3FF" opacity="0.25" />
    <circle cx="300" cy="300" r="95" fill="url(#pulg)" stroke={ink} strokeWidth="6" />
    <ellipse cx="300" cy="300" rx="95" ry="26" fill="none" stroke={ink} strokeWidth="3" opacity="0.4" transform={`rotate(${angle * 0.5} 300 300)`} />
  </svg>
);

/** A bloated red giant star (for the collapse). */
export const GiantStar: React.FC<{s?: number}> = ({s = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={500 * s} height={500 * s} viewBox="0 0 500 500" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="gsg" cx="45%" cy="40%">
          <stop offset="0%" stopColor="#FFE2A8" />
          <stop offset="55%" stopColor="#E0702E" />
          <stop offset="100%" stopColor="#8A2A14" />
        </radialGradient>
      </defs>
      <circle cx="250" cy="250" r={232 + Math.sin(f / 6) * 6} fill="#E0702E" opacity="0.25" />
      <circle cx="250" cy="250" r="210" fill="url(#gsg)" stroke={ink} strokeWidth="7" />
      {new Array(9).fill(0).map((_, i) => (
        <circle key={i} cx={130 + random(`gx${i}`) * 240} cy={130 + random(`gy${i}`) * 240} r={10 + random(`gr${i}`) * 22} fill="#8A2A14" opacity="0.35" />
      ))}
    </svg>
  );
};

/** Little city skyline. */
export const Skyline: React.FC<{w?: number}> = ({w = 700}) => {
  const b = [60, 130, 90, 180, 110, 220, 80, 150, 100, 170, 70];
  const bw = 700 / b.length;
  return (
    <svg width={w} height={w * 0.36} viewBox="0 0 700 250" style={{overflow: 'visible'}}>
      {b.map((h, i) => (
        <g key={i}>
          <rect x={i * bw} y={250 - h} width={bw - 6} height={h} fill={i % 2 ? '#4A4036' : '#5E5246'} stroke={ink} strokeWidth="4" />
          {new Array(Math.floor(h / 34)).fill(0).map((_, k) => (
            <rect key={k} x={i * bw + 12} y={250 - h + 14 + k * 34} width={bw - 30} height="10" fill="#F2C14E" opacity={random(`win${i}${k}`) > 0.4 ? 0.8 : 0.15} />
          ))}
        </g>
      ))}
      <line x1="0" x2="700" y1="250" y2="250" stroke={ink} strokeWidth="6" />
    </svg>
  );
};

/** Teacup on a saucer. */
export const Teacup: React.FC<{s?: number; steam?: boolean}> = ({s = 1, steam = true}) => {
  const f = useCurrentFrame();
  return (
    <svg width={340 * s} height={300 * s} viewBox="0 0 340 300" style={{overflow: 'visible'}}>
      {steam
        ? [0, 1, 2].map((i) => <path key={i} d={`M ${120 + i * 45} ${70 - ((f + i * 10) % 30)} q 15 -20 0 -40 q -15 -20 0 -40`} stroke={C.paper} strokeWidth="6" fill="none" opacity={0.6} strokeLinecap="round" />)
        : null}
      <ellipse cx="170" cy="270" rx="160" ry="24" fill={C.paper} stroke={ink} strokeWidth="6" />
      <path d="M60 100 L 280 100 Q 270 260 170 262 Q 70 260 60 100 Z" fill={C.paper} stroke={ink} strokeWidth="7" />
      <ellipse cx="170" cy="100" rx="110" ry="22" fill="#5A3A22" stroke={ink} strokeWidth="6" />
      <path d="M278 130 q 60 0 50 50 q -8 40 -66 40" fill="none" stroke={ink} strokeWidth="12" />
      <path d="M90 170 q 80 30 160 0" fill="none" stroke={C.red} strokeWidth="6" opacity="0.6" />
    </svg>
  );
};

/** A teaspoon. */
export const Spoon: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={120 * s} height={420 * s} viewBox="0 0 120 420" style={{overflow: 'visible'}}>
    <ellipse cx="60" cy="70" rx="48" ry="64" fill="#C9CCD1" stroke={ink} strokeWidth="6" />
    <ellipse cx="48" cy="55" rx="14" ry="28" fill="#fff" opacity="0.6" />
    <path d="M52 132 L 46 400 Q 60 416 74 400 L 68 132 Z" fill="#C9CCD1" stroke={ink} strokeWidth="6" />
  </svg>
);

/** A banana, gently curved. `peel` > 0 draws the empty peel instead. */
export const Banana: React.FC<{s?: number; peel?: boolean; face?: boolean}> = ({s = 1, peel = false, face = false}) =>
  peel ? (
    <svg width={340 * s} height={200 * s} viewBox="0 0 340 200" style={{overflow: 'visible'}}>
      <path d="M170 140 C 120 120, 60 150, 20 120 C 70 110, 120 90, 160 110 Z" fill="#F2CF4A" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <path d="M170 140 C 220 120, 280 150, 320 120 C 270 110, 220 90, 180 110 Z" fill="#E8C23A" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <path d="M170 140 C 160 90, 175 50, 150 20 C 200 40, 200 100, 185 135 Z" fill="#F2CF4A" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <rect x="160" y="130" width="22" height="34" rx="6" fill="#6B4A22" stroke={ink} strokeWidth="5" />
    </svg>
  ) : (
    <svg width={420 * s} height={260 * s} viewBox="0 0 420 260" style={{overflow: 'visible'}}>
      <path d="M30 70 C 60 220, 330 250, 400 90 C 380 120, 330 170, 230 170 C 130 170, 70 120, 50 70 Z" fill="#F2CF4A" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
      <path d="M60 95 C 120 170, 300 190, 380 110" fill="none" stroke="#C59A1E" strokeWidth="6" opacity="0.7" />
      <path d="M30 70 L 18 50 L 44 44 L 50 70" fill="#6B4A22" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M400 90 L 410 100" stroke={ink} strokeWidth="10" strokeLinecap="round" />
      {face ? (
        <g stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round">
          <circle cx="190" cy="150" r="6" fill={ink} />
          <circle cx="250" cy="150" r="6" fill={ink} />
          <path d="M200 180 q 20 14 40 0" />
        </g>
      ) : null}
    </svg>
  );

/** Radiation trefoil. */
export const Trefoil: React.FC<{s?: number; color?: string; bg?: string}> = ({s = 1, color = ink, bg = '#F2CF4A'}) => (
  <svg width={240 * s} height={240 * s} viewBox="0 0 240 240">
    <circle cx="120" cy="120" r="114" fill={bg} stroke={color} strokeWidth="8" />
    {[0, 120, 240].map((a) => (
      <path key={a} d="M120 120 L 120 30 A 90 90 0 0 1 198 75 Z" fill={color} transform={`rotate(${a - 30} 120 120)`} />
    ))}
    <circle cx="120" cy="120" r="26" fill={bg} />
    <circle cx="120" cy="120" r="18" fill={color} />
  </svg>
);

/** Geiger counter with a needle; `v` = 0..1. */
export const Geiger: React.FC<{v: number; s?: number}> = ({v, s = 1}) => {
  const a = -60 + Math.max(0, Math.min(1, v)) * 120;
  return (
    <svg width={460 * s} height={420 * s} viewBox="0 0 460 420" style={{overflow: 'visible'}}>
      <rect x="20" y="60" width="420" height="300" rx="26" fill="#5E6B4E" stroke={ink} strokeWidth="7" />
      <rect x="60" y="100" width="340" height="170" rx="12" fill={C.paper} stroke={ink} strokeWidth="6" />
      <path d="M100 250 A 130 130 0 0 1 360 250" fill="none" stroke={ink} strokeWidth="4" />
      <path d="M300 160 A 130 130 0 0 1 360 250" fill="none" stroke={C.red} strokeWidth="14" />
      <line x1="230" y1="250" x2={230 + Math.sin((a * Math.PI) / 180) * 120} y2={250 - Math.cos((a * Math.PI) / 180) * 120} stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <circle cx="230" cy="250" r="12" fill={ink} />
      <circle cx="110" cy="315" r="20" fill={C.red} stroke={ink} strokeWidth="5" />
      <circle cx="350" cy="315" r="20" fill="#2B241C" stroke={ink} strokeWidth="5" />
      <path d="M140 60 L 160 20 L 300 20 L 320 60" fill="none" stroke={ink} strokeWidth="10" />
      <text x="230" y="140" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="24" fill={ink}>
        COUNTS
      </text>
    </svg>
  );
};

/** A stick figure slipping on a peel; `t` = 0..1 through the fall. */
export const Slipper: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const k = Math.max(0, Math.min(1, t));
  const rot = k * -75;
  return (
    <svg width={360 * s} height={420 * s} viewBox="0 0 360 420" style={{overflow: 'visible'}}>
      <g transform={`rotate(${rot} 180 380) translate(0 ${-k * 40})`} stroke={ink} strokeWidth="9" strokeLinecap="round" fill="none">
        <circle cx="180" cy="90" r="42" fill={C.paper} />
        <line x1="180" y1="132" x2="180" y2="270" />
        <line x1="180" y1="170" x2={120 - k * 30} y2={220 - k * 70} />
        <line x1="180" y1="170" x2={240 + k * 30} y2={220 - k * 70} />
        <line x1="180" y1="270" x2={140} y2="380" />
        <line x1="180" y1="270" x2={220 + k * 80} y2={380 - k * 120} />
        <circle cx="166" cy="84" r="5" fill={ink} />
        <circle cx="194" cy="84" r="5" fill={ink} />
        <ellipse cx="180" cy="110" rx={6 + k * 8} ry={5 + k * 10} fill={ink} />
      </g>
    </svg>
  );
};
