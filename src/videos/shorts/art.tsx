/** Hand-drawn, ink-on-newsprint illustrations for the Shorts (all original). */
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C} from '../money/archive/kit';

const ink = C.ink;

/** Office paper shredder seen from the front. */
export const Shredder: React.FC<{w?: number; on?: boolean}> = ({w = 520, on}) => {
  const f = useCurrentFrame();
  const j = on ? Math.sin(f * 2.2) * 2 : 0;
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 520 320" style={{overflow: 'visible', transform: `translateY(${j}px)`}}>
      <rect x="20" y="20" width="480" height="70" rx="14" fill="#3A332B" stroke={ink} strokeWidth="6" />
      <rect x="70" y="44" width="380" height="14" rx="7" fill="#0E0A06" />
      <circle cx="465" cy="56" r="11" fill={on ? C.red : '#6B5E4E'} />
      <path d="M40 90 L480 90 L455 310 L65 310 Z" fill="#5B5044" stroke={ink} strokeWidth="6" />
      {new Array(9).fill(0).map((_, i) => (
        <line key={i} x1={95 + i * 41} y1="115" x2={100 + i * 38} y2="290" stroke={ink} strokeWidth="4" opacity="0.35" />
      ))}
      <text x="260" y="220" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="34" fill={C.paper} opacity="0.85">
        FED-O-MATIC
      </text>
    </svg>
  );
};

/** Light bulb. */
export const Bulb: React.FC<{s?: number; glow?: number}> = ({s = 1, glow = 0}) => (
  <svg width={220 * s} height={300 * s} viewBox="0 0 220 300" style={{overflow: 'visible'}}>
    {glow > 0
      ? new Array(10).fill(0).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <line key={i} x1={110 + Math.cos(a) * 110} y1={110 + Math.sin(a) * 110} x2={110 + Math.cos(a) * (110 + 40 * glow)} y2={110 + Math.sin(a) * (110 + 40 * glow)} stroke={C.gold} strokeWidth="8" strokeLinecap="round" />;
        })
      : null}
    <path d="M110 20 C 50 20, 20 70, 30 120 C 38 160, 75 175, 78 215 L142 215 C 145 175, 182 160, 190 120 C 200 70, 170 20, 110 20 Z" fill={glow > 0 ? '#F6D98A' : C.paper} stroke={ink} strokeWidth="7" />
    <path d="M90 200 L100 130 L110 160 L120 130 L130 200" fill="none" stroke={ink} strokeWidth="5" />
    <rect x="78" y="215" width="64" height="20" fill="#8D8270" stroke={ink} strokeWidth="6" />
    <rect x="82" y="235" width="56" height="18" fill="#8D8270" stroke={ink} strokeWidth="6" />
    <path d="M92 253 L128 253 L118 272 L102 272 Z" fill={ink} />
  </svg>
);

/** Sack of cement. */
export const CementBag: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={240 * s} height={280 * s} viewBox="0 0 240 280">
    <path d="M30 40 C 60 20, 180 20, 210 40 L 225 250 C 160 270, 80 270, 15 250 Z" fill="#CFC2A4" stroke={ink} strokeWidth="7" />
    <path d="M40 40 C 80 55, 160 55, 200 40" fill="none" stroke={ink} strokeWidth="5" />
    <rect x="50" y="110" width="140" height="70" fill="none" stroke={ink} strokeWidth="5" />
    <text x="120" y="158" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="38" fill={ink}>
      CEMENT
    </text>
  </svg>
);

/** Tomato plant growing out of a mound of shredded money. */
export const TomatoPlant: React.FC<{grow: number; w?: number}> = ({grow, w = 520}) => {
  const g = Math.max(0, Math.min(1, grow));
  return (
    <svg width={w} height={w * 1.1} viewBox="0 0 520 570" style={{overflow: 'visible'}}>
      {/* stem */}
      <path d="M260 480 C 250 400, 280 330, 255 250 C 240 200, 265 150, 260 110" fill="none" stroke={C.green} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - g} />
      {[
        {x: 255, y: 380, r: -40, t: 0.3},
        {x: 265, y: 300, r: 30, t: 0.5},
        {x: 252, y: 220, r: -30, t: 0.7},
        {x: 262, y: 150, r: 35, t: 0.85},
      ].map((l, i) => {
        const k = Math.max(0, Math.min(1, (g - l.t) * 6));
        return (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${k})`}>
            <path d="M0 0 C 40 -30, 100 -20, 120 0 C 90 20, 40 25, 0 0 Z" fill="#5E7A4E" stroke={ink} strokeWidth="5" />
            <path d="M0 0 C -40 -30, -100 -20, -120 0 C -90 20, -40 25, 0 0 Z" fill="#5E7A4E" stroke={ink} strokeWidth="5" />
          </g>
        );
      })}
      {[
        {x: 330, y: 270, t: 0.8},
        {x: 185, y: 200, t: 0.9},
      ].map((m, i) => {
        const k = Math.max(0, Math.min(1, (g - m.t) * 8));
        return (
          <g key={i} transform={`translate(${m.x} ${m.y}) scale(${k})`}>
            <circle r="46" fill={C.red} stroke={ink} strokeWidth="6" />
            <path d="M-18 -42 L0 -30 L18 -42 L8 -50 L0 -40 L-8 -50 Z" fill="#5E7A4E" stroke={ink} strokeWidth="3" />
            <ellipse cx="-16" cy="-12" rx="10" ry="6" fill="#fff" opacity="0.45" />
          </g>
        );
      })}
      {/* mound of shreds */}
      <path d="M40 560 C 120 450, 400 450, 480 560 Z" fill="#7F8E6A" stroke={ink} strokeWidth="6" />
      {new Array(40).fill(0).map((_, i) => {
        const x = 70 + random(`sx${i}`) * 380;
        const y = 500 + random(`sy${i}`) * 55;
        return <rect key={i} x={x} y={y} width="6" height={26 + random(`sh${i}`) * 18} fill={i % 3 ? '#A9B98F' : C.paper} stroke={ink} strokeWidth="1.5" transform={`rotate(${(random(`sr${i}`) - 0.5) * 120} ${x} ${y})`} />;
      })}
    </svg>
  );
};

/** A coin seen face-on, with reeded edge. */
export const Coin: React.FC<{s?: number; label?: string; shine?: number; reeded?: boolean; tone?: string; shaved?: number}> = ({s = 1, label = '25¢', shine = 0, reeded = true, tone = '#C9CCD1', shaved = 0}) => (
  <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id={`cg${label}${tone}`} cx="35%" cy="30%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor={tone} />
        <stop offset="100%" stopColor="#6E7076" />
      </radialGradient>
    </defs>
    <circle cx="150" cy="150" r="140" fill={`url(#cg${label}${tone})`} stroke={ink} strokeWidth="6" />
    {reeded ? <circle cx="150" cy="150" r="136" fill="none" stroke={ink} strokeWidth="9" strokeDasharray="3 4" opacity="0.75" /> : null}
    {shaved > 0 ? <path d={`M ${150 + 140 * Math.cos(-0.9)} ${150 + 140 * Math.sin(-0.9)} A 140 140 0 0 1 ${150 + 140 * Math.cos(-0.9 + shaved)} ${150 + 140 * Math.sin(-0.9 + shaved)}`} fill="none" stroke="#E9E4DA" strokeWidth="14" /> : null}
    <circle cx="150" cy="150" r="112" fill="none" stroke={ink} strokeWidth="3" opacity="0.6" />
    <text x="150" y="172" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="72" fill={ink} opacity="0.8">
      {label}
    </text>
    {shine > 0 ? <ellipse cx={90 + shine * 120} cy={90 + shine * 120} rx="20" ry="90" fill="#fff" opacity={0.5 * Math.sin(shine * Math.PI)} transform={`rotate(-45 ${90 + shine * 120} ${90 + shine * 120})`} /> : null}
  </svg>
);

/** A coin seen edge-on (a short cylinder) showing the ridges. */
export const CoinEdge: React.FC<{w?: number; shift?: number; gap?: number; tone?: string}> = ({w = 760, shift = 0, gap = 0, tone = '#C9CCD1'}) => {
  const ridges = 46;
  return (
    <svg width={w} height={w * 0.32} viewBox="0 0 760 240" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="edgeg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F4F4F4" />
          <stop offset="0.45" stopColor={tone} />
          <stop offset="1" stopColor="#5C5E63" />
        </linearGradient>
        <linearGradient id="edgeshade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="edgeclip">
          <rect x="20" y="40" width="720" height="160" rx="20" />
        </clipPath>
      </defs>
      <rect x="20" y="40" width="720" height="160" rx="20" fill="url(#edgeg)" stroke={ink} strokeWidth="6" />
      <g clipPath="url(#edgeclip)">
        {new Array(ridges + 2).fill(0).map((_, i) => {
          // ridges wrap around a cylinder: spacing shrinks toward the sides
          const a = ((i / ridges) * Math.PI + shift) % Math.PI;
          const x = 380 - Math.cos(a) * 360;
          const inGap = gap > 0 && x > 300 && x < 300 + gap * 260;
          return inGap ? null : <rect key={i} x={x - 4} y="40" width={Math.max(2, 9 * Math.sin(a))} height="160" fill={ink} opacity={0.55} />;
        })}
        {gap > 0 ? <rect x="300" y="40" width={gap * 260} height="160" fill="#E4E2DD" opacity="0.9" /> : null}
        <rect x="20" y="40" width="720" height="160" fill="url(#edgeshade)" />
      </g>
    </svg>
  );
};

/** A metal file (tool) for shaving coins. */
export const FileTool: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={520 * s} height={90 * s} viewBox="0 0 520 90">
    <rect x="10" y="25" width="340" height="40" rx="6" fill="#9DA1A8" stroke={ink} strokeWidth="5" />
    {new Array(30).fill(0).map((_, i) => (
      <line key={i} x1={22 + i * 11} y1="28" x2={30 + i * 11} y2="62" stroke={ink} strokeWidth="2" opacity="0.6" />
    ))}
    <rect x="350" y="15" width="160" height="60" rx="26" fill="#7A4E2A" stroke={ink} strokeWidth="5" />
  </svg>
);

/** Shady figure in a hat and mask (coin shaver). */
export const Shady: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={360 * s} height={460 * s} viewBox="0 0 360 460">
    <path d="M40 460 C 40 330, 100 280, 180 280 C 260 280, 320 330, 320 460 Z" fill="#2E2822" stroke={ink} strokeWidth="6" />
    <path d="M140 280 L180 360 L220 280" fill={C.paper} stroke={ink} strokeWidth="5" />
    <circle cx="180" cy="190" r="92" fill="#E3C9A4" stroke={ink} strokeWidth="6" />
    <rect x="92" y="165" width="176" height="44" rx="20" fill={ink} />
    <circle cx="140" cy="187" r="12" fill={C.paper} />
    <circle cx="220" cy="187" r="12" fill={C.paper} />
    <circle cx="144" cy="189" r="5" fill={ink} />
    <circle cx="224" cy="189" r="5" fill={ink} />
    <path d="M150 245 C 170 235, 195 238, 212 248" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M60 128 L300 128 L280 108 L250 108 L240 40 C 200 30, 160 30, 120 40 L110 108 L80 108 Z" fill="#3A3129" stroke={ink} strokeWidth="6" />
    <rect x="110" y="88" width="140" height="18" fill={C.red} opacity="0.85" />
  </svg>
);

/** Cartoon dog face. */
export const Dog: React.FC<{s?: number; guilty?: number; halo?: number}> = ({s = 1, guilty = 0, halo = 0}) => {
  const f = useCurrentFrame();
  const wag = Math.sin(f / 3) * 4;
  return (
    <svg width={420 * s} height={420 * s} viewBox="0 0 420 420" style={{overflow: 'visible'}}>
      {halo > 0 ? <ellipse cx="210" cy={40 - 10 * halo} rx={110 * halo} ry={24 * halo} fill="none" stroke={C.gold} strokeWidth="12" /> : null}
      <path d={`M90 110 C 30 120, 20 240, 70 270 C 100 230, 110 170, 120 130 Z`} fill="#7A5A3A" stroke={ink} strokeWidth="7" transform={`rotate(${wag} 110 120)`} />
      <path d={`M330 110 C 390 120, 400 240, 350 270 C 320 230, 310 170, 300 130 Z`} fill="#7A5A3A" stroke={ink} strokeWidth="7" transform={`rotate(${-wag} 310 120)`} />
      <ellipse cx="210" cy="210" rx="130" ry="140" fill="#C69A64" stroke={ink} strokeWidth="7" />
      <ellipse cx="210" cy="290" rx="86" ry="64" fill="#EAD7B4" stroke={ink} strokeWidth="6" />
      {/* eyes: big and innocent */}
      <ellipse cx="160" cy={190 - guilty * 6} rx="26" ry={32 + guilty * 6} fill="#fff" stroke={ink} strokeWidth="5" />
      <ellipse cx="260" cy={190 - guilty * 6} rx="26" ry={32 + guilty * 6} fill="#fff" stroke={ink} strokeWidth="5" />
      <circle cx="164" cy={198 - guilty * 4} r={16 + guilty * 4} fill={ink} />
      <circle cx="264" cy={198 - guilty * 4} r={16 + guilty * 4} fill={ink} />
      <circle cx="170" cy={190 - guilty * 4} r="6" fill="#fff" />
      <circle cx="270" cy={190 - guilty * 4} r="6" fill="#fff" />
      {guilty > 0 ? (
        <>
          <path d="M130 145 L185 158" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          <path d="M290 145 L235 158" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </>
      ) : null}
      <ellipse cx="210" cy="262" rx="30" ry="20" fill={ink} />
      <path d="M210 282 L210 304 M180 310 C 195 322, 225 322, 240 310" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
};

/** Magnifying glass. */
export const Magnifier: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{overflow: 'visible'}}>
    <circle cx="120" cy="120" r="95" fill="rgba(220,235,245,0.25)" stroke={ink} strokeWidth="14" />
    <path d="M60 80 C 75 60, 100 50, 125 52" fill="none" stroke="#fff" strokeWidth="8" opacity="0.6" strokeLinecap="round" />
    <path d="M190 190 L280 280" stroke="#5A3A20" strokeWidth="30" strokeLinecap="round" />
    <path d="M190 190 L280 280" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.4" />
  </svg>
);

/** Hourglass with sand running. */
export const Hourglass: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const k = Math.max(0, Math.min(1, t));
  return (
    <svg width={220 * s} height={340 * s} viewBox="0 0 220 340">
      <rect x="20" y="10" width="180" height="22" rx="6" fill="#7A4E2A" stroke={ink} strokeWidth="5" />
      <rect x="20" y="308" width="180" height="22" rx="6" fill="#7A4E2A" stroke={ink} strokeWidth="5" />
      <path d="M45 32 C 45 120, 105 140, 105 170 C 105 200, 45 220, 45 308 L175 308 C 175 220, 115 200, 115 170 C 115 140, 175 120, 175 32 Z" fill="rgba(230,240,245,0.35)" stroke={ink} strokeWidth="6" />
      <path d={`M${60 + k * 35} ${40 + k * 110} L${160 - k * 35} ${40 + k * 110} L110 165 Z`} fill={C.gold} opacity={1 - k * 0.9} />
      <line x1="110" y1="165" x2="110" y2="300" stroke={C.gold} strokeWidth="4" opacity={k < 1 ? 1 : 0} />
      <path d={`M50 305 C 70 ${305 - k * 90}, 150 ${305 - k * 90}, 170 305 Z`} fill={C.gold} />
    </svg>
  );
};

/** Scanner arch with a moving laser line. */
export const Scanner: React.FC<{t: number; w?: number}> = ({t, w = 800}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 800 400" style={{overflow: 'visible'}}>
    <rect x="40" y="300" width="720" height="40" rx="8" fill="#3A332B" stroke={ink} strokeWidth="6" />
    {new Array(14).fill(0).map((_, i) => (
      <circle key={i} cx={70 + i * 50} cy="320" r="10" fill="#6B5E4E" stroke={ink} strokeWidth="3" />
    ))}
    <path d="M250 300 L250 60 L550 60 L550 300" fill="none" stroke={ink} strokeWidth="18" />
    <rect x="236" y="40" width="328" height="44" rx="8" fill="#5B5044" stroke={ink} strokeWidth="6" />
    <circle cx="530" cy="62" r="9" fill={C.red} />
    <line x1={260 + t * 280} y1="90" x2={260 + t * 280} y2="296" stroke={C.red} strokeWidth="6" opacity="0.85" />
  </svg>
);
