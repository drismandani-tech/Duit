import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, Grain, TYPE} from './kit';

/* All illustrations are original, drawn in an ink-on-newsprint style. */

const INK = C.ink;
const hatch = (id: string, gap = 9, ang = 45, color = INK, w = 2) => (
  <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${ang})`}>
    <line x1="0" y1="0" x2="0" y2={gap} stroke={color} strokeWidth={w} />
  </pattern>
);

/** Deep navy paper with stars: the backdrop for space scenes. */
export const SpaceBG: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1F2C48 0%, #121A2E 60%, #0A0F1C 100%)'}}>
      {new Array(90).fill(0).map((_, i) => {
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / (14 + random(`tw${i}`) * 30) + i));
        const s = 2 + random(`ss${i}`) * 4;
        return <div key={i} style={{position: 'absolute', left: random(`sx${i}`) * 1920, top: random(`sy${i}`) * 1080, width: s, height: s, borderRadius: '50%', background: '#F2E8D2', opacity: tw * 0.85}} />;
      })}
      <Grain id="spacegrain" opacity={0.35} freq={0.7} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Smartphone showing a Wi-Fi icon whose arcs light up. */
export const Phone: React.FC<{w?: number; bars?: number; screen?: React.ReactNode}> = ({w = 360, bars = 3, screen}) => (
  <svg width={w} height={w * 2} viewBox="0 0 180 360">
    <rect x="4" y="4" width="172" height="352" rx="26" fill="#2B241C" stroke={INK} strokeWidth="4" />
    <rect x="14" y="20" width="152" height="318" rx="14" fill={C.paper} />
    <rect x="66" y="26" width="48" height="8" rx="4" fill="#2B241C" />
    {screen ?? (
      <g transform="translate(90 190)">
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${-24 - k * 22} ${-8 - k * 20} A ${34 + k * 30} ${34 + k * 30} 0 0 1 ${24 + k * 22} ${-8 - k * 20}`} fill="none" stroke={k < bars ? INK : 'rgba(28,24,20,0.2)'} strokeWidth="11" strokeLinecap="round" />
        ))}
        <circle cx="0" cy="14" r="9" fill={INK} />
      </g>
    )}
  </svg>
);

/** Wi-Fi symbol on its own. */
export const WifiIcon: React.FC<{size: number; color?: string; on?: number}> = ({size, color = INK, on = 3}) => (
  <svg width={size} height={size * 0.8} viewBox="-100 -90 200 160">
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${-26 - k * 26} ${-6 - k * 22} A ${36 + k * 34} ${36 + k * 34} 0 0 1 ${26 + k * 26} ${-6 - k * 22}`} fill="none" stroke={k < on ? color : 'rgba(28,24,20,0.18)'} strokeWidth="14" strokeLinecap="round" />
    ))}
    <circle cx="0" cy="22" r="11" fill={color} />
  </svg>
);

/** A small black hole with a glowing ring; `burst` 0..1 makes it flash and explode. */
export const BlackHole: React.FC<{size: number; burst?: number; spin?: number}> = ({size, burst = 0, spin = 0}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id="bhg">
        <stop offset="0.35" stopColor="#000" />
        <stop offset="0.5" stopColor="#F4D9A0" />
        <stop offset="0.7" stopColor="#C2612A" stopOpacity="0.6" />
        <stop offset="1" stopColor="#C2612A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <g transform={`rotate(${spin})`}>
      <ellipse cx="0" cy="0" rx="98" ry="26" fill="none" stroke="#F4D9A0" strokeWidth="6" opacity="0.8" />
      <circle r="80" fill="url(#bhg)" />
      <circle r="30" fill="#000" />
    </g>
    {burst > 0
      ? new Array(14).fill(0).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const r1 = 40 + burst * 60;
          const r2 = 60 + burst * 170;
          return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="#FFE9B8" strokeWidth={8 * (1 - burst) + 2} strokeLinecap="round" opacity={1 - burst * 0.7} />;
        })
      : null}
    {burst > 0 ? <circle r={30 + burst * 120} fill="#FFF3D6" opacity={(1 - burst) * 0.9} /> : null}
  </svg>
);

/** Radio telescope dish, engraved look. */
export const Dish: React.FC<{w: number; tilt?: number}> = ({w, tilt = -20}) => (
  <svg width={w} height={w} viewBox="0 0 300 300">
    <defs>{hatch('dishh', 8, 30)}</defs>
    <path d="M110 290 L150 200 L190 290 Z" fill={C.paper2} stroke={INK} strokeWidth="5" />
    <line x1="120" y1="270" x2="180" y2="270" stroke={INK} strokeWidth="4" />
    <g transform={`rotate(${tilt} 150 170)`}>
      <path d="M30 150 Q150 250 270 150 Z" fill={C.paper} stroke={INK} strokeWidth="6" />
      <path d="M30 150 Q150 250 270 150" fill="url(#dishh)" opacity="0.4" />
      <line x1="150" y1="200" x2="150" y2="70" stroke={INK} strokeWidth="5" />
      <line x1="60" y1="160" x2="150" y2="72" stroke={INK} strokeWidth="3" />
      <line x1="240" y1="160" x2="150" y2="72" stroke={INK} strokeWidth="3" />
      <circle cx="150" cy="66" r="10" fill={INK} />
    </g>
    <rect x="140" y="180" width="20" height="30" fill={INK} />
  </svg>
);

/** A wave line: `mess` 0 = clean sine, 1 = scrambled. */
export const Wave: React.FC<{w: number; h: number; mess: number; color?: string; seed?: string; freq?: number; sw?: number; phase?: number}> = ({w, h, mess, color = INK, seed = 'w', freq = 6, sw = 6, phase = 0}) => {
  const pts: string[] = [];
  const n = 120;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    const clean = Math.sin((i / n) * Math.PI * 2 * freq + phase) * h * 0.35;
    const noise = (random(`${seed}${i}`) - 0.5) * h * 0.9 + Math.sin(i * 1.7) * h * 0.2;
    pts.push(`${x.toFixed(1)},${(h / 2 + clean * (1 - mess) + noise * mess).toFixed(1)}`);
  }
  return (
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/** Judge's gavel. */
export const Gavel: React.FC<{w: number; a?: number}> = ({w, a = 0}) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <rect x="40" y="168" width="120" height="22" rx="6" fill="#6B4423" stroke={INK} strokeWidth="4" />
    <g transform={`rotate(${a} 150 150)`}>
      <rect x="20" y="100" width="130" height="14" rx="6" fill="#8A5A2E" stroke={INK} strokeWidth="4" transform="rotate(-35 150 150)" />
      <rect x="10" y="40" width="60" height="90" rx="10" fill="#7A4E28" stroke={INK} strokeWidth="5" transform="rotate(-35 150 150)" />
    </g>
  </svg>
);

/** Engraved bust of a Viking king (original drawing). `blue` 0..1 tints the tooth. */
export const Viking: React.FC<{w: number; blue?: number; grin?: number}> = ({w, blue = 0, grin = 1}) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 300 345">
    <defs>
      {hatch('vkh', 7, 40)}
      {hatch('vkh2', 6, -40)}
    </defs>
    {/* cloak */}
    <path d="M30 345 C 40 260, 90 240, 150 240 C 210 240, 260 260, 270 345 Z" fill={C.paper2} stroke={INK} strokeWidth="5" />
    <path d="M30 345 C 40 260, 90 240, 150 240 C 210 240, 260 260, 270 345 Z" fill="url(#vkh)" opacity="0.5" />
    <circle cx="150" cy="268" r="12" fill={C.gold} stroke={INK} strokeWidth="4" />
    {/* beard */}
    <path d="M85 160 C 80 250, 120 290, 150 295 C 180 290, 220 250, 215 160 Z" fill="#C9A66B" stroke={INK} strokeWidth="5" />
    <path d="M85 160 C 80 250, 120 290, 150 295 C 180 290, 220 250, 215 160 Z" fill="url(#vkh2)" opacity="0.35" />
    {/* face */}
    <ellipse cx="150" cy="150" rx="62" ry="72" fill={C.paper} stroke={INK} strokeWidth="5" />
    <path d="M118 135 q10 -8 20 0" stroke={INK} strokeWidth="5" fill="none" />
    <path d="M162 135 q10 -8 20 0" stroke={INK} strokeWidth="5" fill="none" />
    <circle cx="128" cy="143" r="5" fill={INK} />
    <circle cx="172" cy="143" r="5" fill={INK} />
    <path d="M150 145 l-8 26 h14" stroke={INK} strokeWidth="4" fill="none" />
    {/* moustache */}
    <path d="M110 188 C 130 176, 145 180, 150 184 C 155 180, 170 176, 190 188 C 175 194, 160 192, 150 190 C 140 192, 125 194, 110 188 Z" fill="#B48E52" stroke={INK} strokeWidth="4" />
    {/* grin with the famous tooth */}
    <path d={`M124 198 Q150 ${198 + 22 * grin} 176 198 Z`} fill="#3A1E14" stroke={INK} strokeWidth="4" />
    <rect x="132" y="198" width="10" height={8 + 6 * grin} fill="#F4EEDF" stroke={INK} strokeWidth="2" />
    <rect x="144" y="198" width="11" height={9 + 6 * grin} fill={blue > 0 ? `rgb(${Math.round(244 - 180 * blue)},${Math.round(238 - 150 * blue)},${Math.round(223 - 60 * blue)})` : '#F4EEDF'} stroke={INK} strokeWidth="2" />
    <rect x="157" y="198" width="10" height={8 + 6 * grin} fill="#F4EEDF" stroke={INK} strokeWidth="2" />
    {/* helmet: plain rounded cap with nose guard (historically no horns) */}
    <path d="M84 120 C 84 50, 216 50, 216 120 Z" fill="#9A9184" stroke={INK} strokeWidth="5" />
    <path d="M84 120 C 84 50, 216 50, 216 120 Z" fill="url(#vkh)" opacity="0.35" />
    <rect x="80" y="112" width="140" height="14" rx="4" fill="#7E766B" stroke={INK} strokeWidth="4" />
    <rect x="144" y="112" width="12" height="44" rx="3" fill="#7E766B" stroke={INK} strokeWidth="4" />
    <line x1="150" y1="58" x2="150" y2="112" stroke={INK} strokeWidth="4" />
  </svg>
);

/** Earbud. */
export const Earbud: React.FC<{w: number; flip?: boolean}> = ({w, flip}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 100 140" style={{transform: flip ? 'scaleX(-1)' : undefined}}>
    <ellipse cx="45" cy="38" rx="34" ry="30" fill="#F4EEDF" stroke={INK} strokeWidth="5" />
    <ellipse cx="34" cy="34" rx="12" ry="10" fill="#2B241C" />
    <rect x="52" y="50" width="22" height="84" rx="11" fill="#F4EEDF" stroke={INK} strokeWidth="5" />
  </svg>
);

/** The two runes and the bind-rune they make. t: 0 = apart, 1 = merged. */
export const Runes: React.FC<{size: number; t: number; color?: string}> = ({size, t, color = INK}) => {
  const dx = (1 - t) * 70;
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200" style={{overflow: 'visible'}}>
      {/* Hagall ᚼ : a vertical stave with a cross of two diagonals */}
      <g transform={`translate(${-dx} 0)`} stroke={color} strokeWidth="12" strokeLinecap="round" fill="none">
        <line x1="0" y1="-80" x2="0" y2="80" />
        <line x1="-34" y1="-30" x2="34" y2="30" />
        <line x1="34" y1="-30" x2="-34" y2="30" />
      </g>
      {/* Bjarkan ᛒ : a stave with two pointed bows */}
      <g transform={`translate(${dx} 0)`} stroke={t > 0.95 ? color : C.red} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="0" y1="-80" x2="0" y2="80" />
        <path d="M0 -80 L40 -40 L0 0 L40 40 L0 80" />
      </g>
    </svg>
  );
};

/** Bluetooth-style badge built from the merged runes. */
export const RuneBadge: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size * 1.3, borderRadius: size / 2, background: '#2E4A7A', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 -10px 0 rgba(0,0,0,0.2)'}}>
    <Runes size={size * 0.8} t={1} color="#F2E8D2" />
  </div>
);

/** Modern microwave oven. */
export const Microwave: React.FC<{w: number; glow?: number; time?: string}> = ({w, glow = 0, time = '0:30'}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 320 200">
    <rect x="6" y="6" width="308" height="180" rx="14" fill={C.paper2} stroke={INK} strokeWidth="6" />
    <rect x="24" y="26" width="200" height="140" rx="8" fill={`rgba(${Math.round(60 + 190 * glow)},${Math.round(50 + 150 * glow)},${Math.round(40 + 60 * glow)},1)`} stroke={INK} strokeWidth="5" />
    <ellipse cx="124" cy="150" rx="70" ry="8" fill="rgba(0,0,0,0.25)" />
    <rect x="240" y="30" width="60" height="26" rx="4" fill="#2B241C" />
    <text x="270" y="50" textAnchor="middle" fontFamily={TYPE} fontSize="18" fill="#E9A46A">{time}</text>
    {new Array(6).fill(0).map((_, i) => (
      <circle key={i} cx={255 + (i % 2) * 30} cy={78 + Math.floor(i / 2) * 26} r="8" fill={C.paper} stroke={INK} strokeWidth="3" />
    ))}
    <rect x="248" y="150" width="44" height="18" rx="4" fill={INK} />
  </svg>
);

/** Candy bar; melt 0..1 droops and drips it. */
export const Candy: React.FC<{w: number; melt?: number}> = ({w, melt = 0}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 300 180" style={{overflow: 'visible'}}>
    <path d={`M20 40 L280 40 L280 ${100 + melt * 30} Q150 ${100 + melt * 80} 20 ${100 + melt * 30} Z`} fill="#5A3420" stroke={INK} strokeWidth="5" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={30 + i * 63} y="48" width="52" height={40 + melt * 10} rx="4" fill="#6E412A" stroke={INK} strokeWidth="3" opacity={1 - melt * 0.8} />
    ))}
    <rect x="10" y="30" width="110" height={80} fill="#E3C27A" stroke={INK} strokeWidth="5" opacity={1 - melt * 0.2} />
    <text x="65" y="80" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="26" fill={C.red}>CANDY</text>
    {melt > 0.2
      ? [70, 160, 230].map((x, i) => <ellipse key={i} cx={x} cy={110 + melt * 70 + i * 10} rx={8} ry={12 + melt * 18} fill="#5A3420" stroke={INK} strokeWidth="3" />)
      : null}
  </svg>
);

/** Magnetron tube (simplified, engraved). */
export const Magnetron: React.FC<{w: number; hum?: number}> = ({w, hum = 0}) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <defs>{hatch('mgh', 7, 45)}</defs>
    <rect x="50" y="60" width="100" height="90" rx="10" fill="#B9A88A" stroke={INK} strokeWidth="5" />
    <rect x="50" y="60" width="100" height="90" rx="10" fill="url(#mgh)" opacity="0.4" />
    {new Array(7).fill(0).map((_, i) => (
      <rect key={i} x={40} y={66 + i * 12} width="120" height="6" fill="#8D7E66" stroke={INK} strokeWidth="2" />
    ))}
    <rect x="88" y="20" width="24" height="44" fill="#CFC2A6" stroke={INK} strokeWidth="4" />
    <rect x="80" y="150" width="40" height="30" fill="#8D7E66" stroke={INK} strokeWidth="4" />
    {hum > 0
      ? [0, 1, 2].map((k) => <path key={k} d={`M ${160 + k * 18} ${80 - k * 6} q 14 25 0 50`} stroke={C.red} strokeWidth="5" fill="none" opacity={hum * (1 - k * 0.25)} />)
      : null}
  </svg>
);

/** Popcorn kernel; pop 0..1. */
export const Kernel: React.FC<{size: number; pop: number}> = ({size, pop}) =>
  pop < 0.5 ? (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <path d="M20 6 C 32 10, 34 30, 20 34 C 6 30, 8 10, 20 6 Z" fill="#E6B24A" stroke={INK} strokeWidth="3" />
    </svg>
  ) : (
    <svg width={size * 1.8} height={size * 1.8} viewBox="0 0 60 60">
      {[[20, 22, 13], [36, 20, 12], [28, 36, 14], [40, 36, 10], [16, 36, 10]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FBF3DC" stroke={INK} strokeWidth="3" />
      ))}
    </svg>
  );

/** Kettle (egg experiment). */
export const Kettle: React.FC<{w: number; shake?: number}> = ({w, shake = 0}) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{transform: `rotate(${shake}deg)`}}>
    <path d="M40 170 L50 80 Q100 60 150 80 L160 170 Z" fill="#9A9184" stroke={INK} strokeWidth="6" />
    <path d="M150 100 Q195 90 185 50" stroke={INK} strokeWidth="10" fill="none" />
    <path d="M60 80 Q100 20 140 80" stroke={INK} strokeWidth="7" fill="none" />
    <circle cx="100" cy="125" r="18" fill="#2B241C" stroke={INK} strokeWidth="4" />
  </svg>
);

/** Splat of egg. */
export const Splat: React.FC<{size: number; t: number}> = ({size, t}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200" style={{overflow: 'visible', transform: `scale(${t})`}}>
    <path d="M0 -70 C 30 -80, 40 -40, 70 -50 C 90 -20, 60 0, 85 30 C 60 60, 30 40, 10 80 C -20 60, -40 80, -70 50 C -90 20, -60 0, -85 -30 C -60 -60, -30 -50, 0 -70 Z" fill="#F7F0DC" stroke={INK} strokeWidth="4" />
    <circle cx="5" cy="0" r="30" fill="#F0B43C" stroke={INK} strokeWidth="4" />
  </svg>
);

/** Person silhouette for scale (6 ft). */
export const Person: React.FC<{h: number; color?: string}> = ({h, color = '#3A3229'}) => (
  <svg width={h * 0.32} height={h} viewBox="0 0 64 200">
    <circle cx="32" cy="18" r="15" fill={color} />
    <path d="M12 40 Q32 32 52 40 L56 110 L46 110 L44 196 L34 196 L32 120 L30 196 L20 196 L18 110 L8 110 Z" fill={color} />
  </svg>
);

/** The 1940s cabinet microwave: tall steel box. */
export const Radarange: React.FC<{h: number}> = ({h}) => (
  <svg width={h * 0.5} height={h} viewBox="0 0 100 200">
    <defs>{hatch('rrh', 6, 90, '#5C5246', 1.5)}</defs>
    <rect x="4" y="4" width="92" height="192" rx="4" fill="#BDB3A2" stroke={INK} strokeWidth="4" />
    <rect x="4" y="4" width="92" height="192" fill="url(#rrh)" opacity="0.35" />
    <rect x="16" y="60" width="68" height="46" fill="#3A3229" stroke={INK} strokeWidth="3" />
    <rect x="16" y="20" width="68" height="26" fill={C.paper} stroke={INK} strokeWidth="3" />
    <text x="50" y="38" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="10" fill={INK}>RADARANGE</text>
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={30 + i * 20} cy="124" r="6" fill={C.paper} stroke={INK} strokeWidth="2" />
    ))}
    <rect x="16" y="140" width="68" height="44" fill="#A59B89" stroke={INK} strokeWidth="3" />
  </svg>
);

/** Sheet of bubble wrap; popped = set of indexes that are popped. */
export const BubbleWrap: React.FC<{cols: number; rows: number; r: number; popped?: (i: number) => number}> = ({cols, rows, r, popped}) => {
  const w = cols * r * 2.4;
  const h = rows * r * 2.2;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect width={w} height={h} fill="rgba(230,236,232,0.75)" stroke={INK} strokeWidth="3" />
      {new Array(cols * rows).fill(0).map((_, i) => {
        const cx = (i % cols) * r * 2.4 + r * 1.2 + (Math.floor(i / cols) % 2) * r * 0.6;
        const cy = Math.floor(i / cols) * r * 2.2 + r * 1.1;
        const p = popped ? popped(i) : 0;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r * (1 - p * 0.15)} fill={p > 0.5 ? 'rgba(200,205,200,0.4)' : 'rgba(255,255,255,0.7)'} stroke={INK} strokeWidth="2.5" />
            {p < 0.5 ? <ellipse cx={cx - r * 0.35} cy={cy - r * 0.35} rx={r * 0.25} ry={r * 0.15} fill="#fff" /> : <path d={`M${cx - r * 0.5} ${cy} l${r * 0.3} ${-r * 0.3} l${r * 0.3} ${r * 0.4} l${r * 0.3} ${-r * 0.3}`} stroke={INK} strokeWidth="2" fill="none" />}
          </g>
        );
      })}
    </svg>
  );
};

/** Greenhouse. */
export const Greenhouse: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 300 210">
    <path d="M20 200 L20 100 L150 20 L280 100 L280 200 Z" fill="rgba(220,232,220,0.55)" stroke={INK} strokeWidth="5" />
    {[60, 100, 150, 200, 240].map((x) => (
      <line key={x} x1={x} y1="200" x2={x} y2={x < 150 ? 100 - (x - 20) * 0.6 : 100 - (280 - x) * 0.6} stroke={INK} strokeWidth="3" />
    ))}
    <line x1="20" y1="100" x2="280" y2="100" stroke={INK} strokeWidth="3" />
    {[50, 90, 130, 170, 210, 250].map((x, i) => (
      <path key={i} d={`M${x} 200 q -6 -30 0 -40 q 6 10 0 40`} fill={C.green} stroke={INK} strokeWidth="2" />
    ))}
  </svg>
);

/** 1960s mainframe cabinet in a shipping crate. */
export const Computer: React.FC<{w: number; wrap?: number}> = ({w, wrap = 0}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270">
    <rect x="20" y="20" width="260" height="230" fill="#BDB3A2" stroke={INK} strokeWidth="5" />
    {[0, 1].map((k) => (
      <g key={k}>
        <circle cx={90 + k * 120} cy="80" r="34" fill={C.paper} stroke={INK} strokeWidth="4" />
        <circle cx={90 + k * 120} cy="80" r="8" fill={INK} />
      </g>
    ))}
    {new Array(10).fill(0).map((_, i) => (
      <circle key={i} cx={50 + i * 22} cy="150" r="6" fill={i % 3 ? '#E9A46A' : C.red} stroke={INK} strokeWidth="2" />
    ))}
    <rect x="40" y="180" width="220" height="50" fill="#A59B89" stroke={INK} strokeWidth="3" />
    {wrap > 0 ? (
      <g opacity={wrap}>
        <rect x="10" y="10" width="280" height="250" fill="rgba(235,240,236,0.55)" stroke={INK} strokeWidth="3" />
        {new Array(48).fill(0).map((_, i) => (
          <circle key={i} cx={30 + (i % 8) * 34} cy={30 + Math.floor(i / 8) * 40} r="13" fill="rgba(255,255,255,0.5)" stroke={INK} strokeWidth="1.5" />
        ))}
      </g>
    ) : null}
  </svg>
);

/** The first mouse: a wooden block, two wheels, one button, cord tail. tail 0..1 draws the cord. */
export const WoodMouse: React.FC<{w: number; tail?: number; xray?: number; ears?: number}> = ({w, tail = 1, xray = 0, ears = 0}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270" style={{overflow: 'visible'}}>
    <defs>
      <pattern id="woodg" width="300" height="20" patternUnits="userSpaceOnUse">
        <path d="M0 10 Q75 2 150 10 T300 10" stroke="#5A3A1C" strokeWidth="2" fill="none" opacity="0.5" />
      </pattern>
    </defs>
    <path d="M150 70 C 210 30, 290 10, 300 -40" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tail} stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
    {ears > 0 ? (
      <g opacity={ears}>
        <circle cx="90" cy="70" r="34" fill="#C08A55" stroke={INK} strokeWidth="5" />
        <circle cx="210" cy="70" r="34" fill="#C08A55" stroke={INK} strokeWidth="5" />
      </g>
    ) : null}
    <rect x="60" y="70" width="180" height="170" rx="16" fill="#B57B45" stroke={INK} strokeWidth="6" />
    <rect x="60" y="70" width="180" height="170" rx="16" fill="url(#woodg)" />
    <rect x="160" y="84" width="60" height="34" rx="6" fill="#C9302A" stroke={INK} strokeWidth="4" />
    {xray > 0 ? (
      <g opacity={xray}>
        <rect x="60" y="70" width="180" height="170" rx="16" fill="rgba(240,232,210,0.7)" />
        <ellipse cx="110" cy="190" rx="34" ry="10" fill="none" stroke={C.red} strokeWidth="5" />
        <ellipse cx="190" cy="160" rx="10" ry="34" fill="none" stroke={C.red} strokeWidth="5" />
        <line x1="76" y1="190" x2="144" y2="190" stroke={C.red} strokeWidth="3" />
        <line x1="190" y1="126" x2="190" y2="194" stroke={C.red} strokeWidth="3" />
      </g>
    ) : null}
    {ears > 0 ? (
      <g opacity={ears}>
        <circle cx="115" cy="140" r="9" fill={INK} />
        <circle cx="185" cy="140" r="9" fill={INK} />
        <ellipse cx="150" cy="180" rx="16" ry="11" fill="#5A2A1A" />
      </g>
    ) : null}
  </svg>
);

/** Modern computer mouse. */
export const ModernMouse: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 1.5} viewBox="0 0 100 150">
    <path d="M50 4 C 90 4, 96 40, 96 80 C 96 130, 70 146, 50 146 C 30 146, 4 130, 4 80 C 4 40, 10 4, 50 4 Z" fill={C.paper2} stroke={INK} strokeWidth="5" />
    <line x1="50" y1="4" x2="50" y2="60" stroke={INK} strokeWidth="4" />
    <rect x="44" y="20" width="12" height="24" rx="6" fill={INK} />
  </svg>
);

/** Glue tube. */
export const GlueTube: React.FC<{w: number; label?: string; drip?: number}> = ({w, label = 'GLUE', drip = 0}) => (
  <svg width={w} height={w * 0.4} viewBox="0 0 300 120" style={{overflow: 'visible'}}>
    <path d="M20 20 L200 30 L200 90 L20 100 Z" fill="#E9E1CC" stroke={INK} strokeWidth="5" />
    <rect x="20" y="20" width="14" height="80" fill="#9A9184" stroke={INK} strokeWidth="4" />
    <path d="M200 40 L240 50 L240 70 L200 80 Z" fill="#CFC2A6" stroke={INK} strokeWidth="4" />
    <path d="M240 54 L290 58 L290 62 L240 66 Z" fill="#CFC2A6" stroke={INK} strokeWidth="3" />
    <text x="115" y="72" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="30" fill={C.red}>{label}</text>
    {drip > 0 ? <ellipse cx="292" cy={62 + drip * 30} rx="6" ry={6 + drip * 6} fill="rgba(240,240,220,0.9)" stroke={INK} strokeWidth="2" /> : null}
  </svg>
);

/** Gun-sight reticle (a clear lens with crosshairs). */
export const Reticle: React.FC<{size: number; smear?: number}> = ({size, smear = 0}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200">
    <circle r="92" fill="rgba(220,230,232,0.5)" stroke={INK} strokeWidth="10" />
    <line x1="-80" y1="0" x2="80" y2="0" stroke={INK} strokeWidth="3" />
    <line x1="0" y1="-80" x2="0" y2="80" stroke={INK} strokeWidth="3" />
    <circle r="22" fill="none" stroke={C.red} strokeWidth="3" />
    {smear > 0 ? <path d="M-70 -30 C -20 -70, 40 -10, 70 -40 C 60 20, 0 60, -60 40 Z" fill="rgba(250,245,220,0.85)" stroke="#9A8F70" strokeWidth="3" opacity={smear} /> : null}
  </svg>
);

/** Jet fighter silhouette with a clear canopy (1950s). */
export const Jet: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.4} viewBox="0 0 400 160">
    <path d="M10 90 L300 80 Q380 82 395 92 Q380 102 300 104 L10 100 Z" fill="#B9B1A2" stroke={INK} strokeWidth="5" />
    <path d="M150 90 L230 20 L260 20 L210 90 Z" fill="#A59B89" stroke={INK} strokeWidth="4" />
    <path d="M150 100 L230 150 L260 150 L210 100 Z" fill="#A59B89" stroke={INK} strokeWidth="4" />
    <path d="M20 92 L40 40 L60 40 L60 92 Z" fill="#A59B89" stroke={INK} strokeWidth="4" />
    <path d="M280 82 Q310 60 345 84 Z" fill="rgba(200,222,235,0.85)" stroke={INK} strokeWidth="4" />
  </svg>
);

/** Small bottle labelled like a 1950s product (text only, original design). */
export const Bottle: React.FC<{w: number; label: string; sub?: string}> = ({w, label, sub}) => (
  <svg width={w} height={w * 1.6} viewBox="0 0 100 160">
    <rect x="38" y="4" width="24" height="26" rx="4" fill="#3A3229" stroke={INK} strokeWidth="3" />
    <path d="M30 30 L70 30 L80 50 L80 150 Q80 156 74 156 L26 156 Q20 156 20 150 L20 50 Z" fill="#E9E1CC" stroke={INK} strokeWidth="4" />
    <rect x="24" y="70" width="52" height="56" fill={C.paper} stroke={INK} strokeWidth="2" />
    <text x="50" y="96" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize={label.length > 8 ? 9 : 14} fill={C.red}>{label}</text>
    {sub ? <text x="50" y="114" textAnchor="middle" fontFamily={TYPE} fontSize="8" fill={INK}>{sub}</text> : null}
  </svg>
);

/** Hand (for glued-fingers gag): two fingers that may be stuck together. */
export const Hand: React.FC<{w: number; stuck?: number}> = ({w, stuck = 0}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 200 240">
    <path d="M50 230 L50 130 Q50 110 70 110 L140 110 Q160 110 160 130 L160 230 Z" fill="#E8C9A0" stroke={INK} strokeWidth="5" />
    {[0, 1, 2, 3].map((i) => {
      const x = 58 + i * 25 + (i === 1 ? stuck * 6 : i === 2 ? -stuck * 6 : 0);
      return <rect key={i} x={x} y={20 + Math.abs(1.5 - i) * 14} width="22" height="100" rx="11" fill="#E8C9A0" stroke={INK} strokeWidth="5" />;
    })}
    {stuck > 0.5 ? <rect x="86" y="40" width="34" height="50" rx="6" fill="rgba(250,245,220,0.8)" stroke="#9A8F70" strokeWidth="2" /> : null}
    <rect x="150" y="140" width="22" height="70" rx="11" fill="#E8C9A0" stroke={INK} strokeWidth="5" transform="rotate(30 160 170)" />
  </svg>
);

/** Shower curtain panel. */
export const Curtain: React.FC<{w: number; h: number; tone?: string}> = ({w, h, tone = '#D9E2DC'}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
    <path d={`M0 0 L${w} 0 L${w} ${h} ${new Array(6).fill(0).map((_, i) => `Q ${w - (i + 0.5) * (w / 6)} ${h - 20} ${w - (i + 1) * (w / 6)} ${h}`).join(' ')} Z`} fill={tone} stroke={INK} strokeWidth="4" />
    {new Array(6).fill(0).map((_, i) => (
      <line key={i} x1={(i + 0.5) * (w / 6)} y1="10" x2={(i + 0.5) * (w / 6)} y2={h - 16} stroke={INK} strokeWidth="1.5" opacity="0.35" />
    ))}
    {new Array(6).fill(0).map((_, i) => (
      <circle key={`r${i}`} cx={(i + 0.5) * (w / 6)} cy="10" r="6" fill="none" stroke={INK} strokeWidth="3" />
    ))}
  </svg>
);

/** Bag of cash for "billions". */
export const MoneyBag: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <path d="M70 40 L130 40 L120 66 Q190 100 180 160 Q172 196 100 196 Q28 196 20 160 Q10 100 80 66 Z" fill="#C9B48A" stroke={INK} strokeWidth="6" />
    <path d="M70 40 Q100 20 130 40" stroke={INK} strokeWidth="6" fill="none" />
    <text x="100" y="150" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="70" fill={C.green}>$</text>
  </svg>
);
