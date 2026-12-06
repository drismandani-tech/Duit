import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C, DISPLAY} from './kit';

/* Richer, shaded vintage-print illustrations (option 3: "better illustrations, no photos"). */

const INK = C.ink;

/** Smartphone with glass, bezel shading and a glowing Wi-Fi icon. */
export const PhoneHD: React.FC<{h: number; bars?: number; glow?: number}> = ({h, bars = 3, glow = 1}) => (
  <svg width={h * 0.5} height={h} viewBox="0 0 200 400" style={{overflow: 'visible'}}>
    <defs>
      <linearGradient id="phb" x1="0" x2="1">
        <stop offset="0" stopColor="#4A4036" />
        <stop offset="0.5" stopColor="#2A231C" />
        <stop offset="1" stopColor="#14100C" />
      </linearGradient>
      <radialGradient id="phs" cx="0.5" cy="0.45" r="0.7">
        <stop offset="0" stopColor="#FFF6DE" />
        <stop offset="1" stopColor="#E3D3AE" />
      </radialGradient>
      <linearGradient id="phg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <filter id="phglow"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    <rect x="2" y="2" width="196" height="396" rx="30" fill="url(#phb)" stroke={INK} strokeWidth="3" />
    <rect x="12" y="14" width="176" height="372" rx="22" fill="url(#phs)" />
    <rect x="76" y="22" width="48" height="12" rx="6" fill="#1A1510" />
    <text x="24" y="52" fontFamily={DISPLAY} fontWeight={700} fontSize="14" fill={INK}>9:41</text>
    <g transform="translate(100 200)">
      {[0, 1, 2].map((k) => (
        <path key={`g${k}`} d={`M ${-26 - k * 24} ${-8 - k * 22} A ${36 + k * 33} ${36 + k * 33} 0 0 1 ${26 + k * 24} ${-8 - k * 22}`} fill="none" stroke="#E9A46A" strokeWidth="18" strokeLinecap="round" opacity={k < bars ? 0.55 * glow : 0} filter="url(#phglow)" />
      ))}
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${-26 - k * 24} ${-8 - k * 22} A ${36 + k * 33} ${36 + k * 33} 0 0 1 ${26 + k * 24} ${-8 - k * 22}`} fill="none" stroke={k < bars ? C.red : 'rgba(28,24,20,0.15)'} strokeWidth="12" strokeLinecap="round" />
      ))}
      <circle cx="0" cy="16" r="10" fill={C.red} />
    </g>
    <rect x="12" y="14" width="176" height="372" rx="22" fill="url(#phg)" />
    <rect x="70" y="360" width="60" height="6" rx="3" fill="#1A1510" opacity="0.5" />
  </svg>
);

/** Black hole, "movie" look: black shadow, thin bright photon ring, disk in front and its lensed image arching over the top. */
export const BlackHoleHD: React.FC<{size: number; spin?: number; burst?: number}> = ({size, spin = 0, burst = 0}) => (
  <svg width={size} height={size} viewBox="-200 -200 400 400" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id="bhglow">
        <stop offset="0.25" stopColor="#FFE6B0" stopOpacity="0.75" />
        <stop offset="0.5" stopColor="#E07A2E" stopOpacity="0.35" />
        <stop offset="1" stopColor="#7A2A10" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="bhdisk" x1="0" x2="1">
        <stop offset="0" stopColor="#8A3412" stopOpacity="0.2" />
        <stop offset="0.25" stopColor="#F4A24E" />
        <stop offset="0.5" stopColor="#FFF6E0" />
        <stop offset="0.75" stopColor="#F4A24E" />
        <stop offset="1" stopColor="#8A3412" stopOpacity="0.2" />
      </linearGradient>
      <filter id="bhb"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
    <circle r="190" fill="url(#bhglow)" />
    {/* lensed image of the far side of the disk: arches over the top and under the bottom */}
    <path d="M -150 -6 C -150 -150, 150 -150, 150 -6" fill="none" stroke="url(#bhdisk)" strokeWidth="34" strokeLinecap="round" filter="url(#bhb)" />
    <path d="M -150 -6 C -150 -150, 150 -150, 150 -6" fill="none" stroke="url(#bhdisk)" strokeWidth="16" strokeLinecap="round" />
    <path d="M -110 10 C -110 112, 110 112, 110 10" fill="none" stroke="url(#bhdisk)" strokeWidth="6" opacity="0.6" />
    <circle r="82" fill="#000" />
    <circle r="86" fill="none" stroke="#FFF3D6" strokeWidth="4" opacity="0.9" />
    {/* disk in front */}
    <path d="M -196 0 A 196 30 0 0 0 196 0" fill="none" stroke="url(#bhdisk)" strokeWidth="34" filter="url(#bhb)" opacity="0.7" />
    <path d="M -196 0 A 196 30 0 0 0 196 0" fill="none" stroke="url(#bhdisk)" strokeWidth="22" />
    {new Array(10).fill(0).map((_, i) => {
      const a = ((spin * 2 + i * 36) % 360) * (Math.PI / 180);
      return <circle key={i} cx={Math.cos(a) * 186} cy={Math.sin(a) * 28} r="3.5" fill="#FFF6E0" opacity={Math.sin(a) > 0 ? 0.9 : 0} />;
    })}
    {burst > 0 ? (
      <g>
        <circle r={80 + burst * 220} fill="#FFF3D6" opacity={(1 - burst) * 0.85} />
        {new Array(16).fill(0).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <line key={i} x1={Math.cos(a) * (90 + burst * 60)} y1={Math.sin(a) * (90 + burst * 60)} x2={Math.cos(a) * (120 + burst * 260)} y2={Math.sin(a) * (120 + burst * 260)} stroke="#FFE6B0" strokeWidth={10 * (1 - burst) + 2} strokeLinecap="round" />;
        })}
      </g>
    ) : null}
  </svg>
);

/** Night landscape with a big lattice radio telescope (shaded engraving look). */
export const TelescopeScene: React.FC<{w: number; h: number; tilt?: number}> = ({w, h, tilt = -18}) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={h} viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E1528" />
          <stop offset="0.7" stopColor="#24345A" />
          <stop offset="1" stopColor="#3B4A6E" />
        </linearGradient>
        <linearGradient id="tdish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2E8D2" />
          <stop offset="1" stopColor="#9C9480" />
        </linearGradient>
        <pattern id="tlat" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <path d="M0 0 L26 26 M26 0 L0 26" stroke="#3A3229" strokeWidth="1.6" />
        </pattern>
        <radialGradient id="tmoon">
          <stop offset="0" stopColor="#FFF6DE" />
          <stop offset="1" stopColor="#E9D9B6" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#tsky)" />
      {new Array(120).fill(0).map((_, i) => (
        <circle key={i} cx={random(`ts${i}`) * 1920} cy={random(`ty${i}`) * 700} r={1 + random(`tr${i}`) * 2.4} fill="#F2E8D2" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / (12 + i % 17) + i))} />
      ))}
      <circle cx="1620" cy="190" r="70" fill="url(#tmoon)" opacity="0.95" />
      <circle cx="1600" cy="175" r="12" fill="#D8C8A2" opacity="0.6" />
      {/* hills */}
      <path d="M0 860 C 300 790, 600 840, 900 800 C 1200 760, 1500 830, 1920 790 L1920 1080 L0 1080 Z" fill="#141A2A" />
      <path d="M0 930 C 400 880, 800 930, 1200 900 C 1500 880, 1700 920, 1920 900 L1920 1080 L0 1080 Z" fill="#0A0E18" />
      {/* trees */}
      {new Array(14).fill(0).map((_, i) => {
        const x = 60 + i * 140 + random(`tx${i}`) * 60;
        const th = 60 + random(`th${i}`) * 70;
        return <path key={i} d={`M${x} 930 L${x - th * 0.35} 930 L${x} ${930 - th} L${x + th * 0.35} 930 Z`} fill="#0A0E18" />;
      })}
      {/* telescope */}
      <g transform="translate(700 520)">
        <path d="M-120 410 L0 140 L120 410 Z" fill="#2A2E3A" stroke="#0A0E18" strokeWidth="6" />
        <path d="M-80 410 L0 210 L80 410" fill="none" stroke="#4A5266" strokeWidth="6" />
        <rect x="-160" y="400" width="320" height="30" fill="#1A1E28" />
        <g transform={`rotate(${tilt} 0 120)`}>
          <path d="M-360 60 Q0 330 360 60 Z" fill="url(#tdish)" stroke="#0A0E18" strokeWidth="8" />
          <path d="M-360 60 Q0 330 360 60 Z" fill="url(#tlat)" opacity="0.55" />
          <path d="M-360 60 Q0 120 360 60" fill="none" stroke="#0A0E18" strokeWidth="6" />
          <line x1="0" y1="190" x2="0" y2="-160" stroke="#0A0E18" strokeWidth="9" />
          <line x1="-250" y1="110" x2="0" y2="-160" stroke="#0A0E18" strokeWidth="5" />
          <line x1="250" y1="110" x2="0" y2="-160" stroke="#0A0E18" strokeWidth="5" />
          <rect x="-22" y="-190" width="44" height="40" rx="6" fill="#C2612A" stroke="#0A0E18" strokeWidth="5" />
        </g>
      </g>
      {/* small hut with a lit window */}
      <rect x="1080" y="860" width="160" height="80" fill="#1A1E28" />
      <path d="M1070 862 L1160 820 L1250 862 Z" fill="#1A1E28" />
      <rect x="1110" y="885" width="34" height="26" fill="#F4C47A" opacity={0.75 + Math.sin(f / 9) * 0.15} />
    </svg>
  );
};

/** Old oscilloscope / CRT showing a wave. */
export const Scope: React.FC<{w: number; children: React.ReactNode; label?: string}> = ({w, children, label = 'SIGNAL'}) => (
  <div style={{width: w, padding: w * 0.04, background: 'linear-gradient(160deg, #8E8572, #5A5244)', borderRadius: w * 0.04, boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 4px 0 rgba(255,255,255,0.25), inset 0 -8px 0 rgba(0,0,0,0.3)', position: 'relative'}}>
    <div style={{display: 'flex', gap: w * 0.03}}>
      <div style={{flex: 1, aspectRatio: '4 / 3', borderRadius: w * 0.05, background: 'radial-gradient(ellipse at 50% 45%, #1E3A26 0%, #0C1A10 80%)', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.9), 0 0 0 10px #2A261E', overflow: 'hidden', position: 'relative'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(120,255,160,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,255,160,0.12) 1px, transparent 1px)', backgroundSize: '10% 12.5%'}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'drop-shadow(0 0 6px #7CFFA0)'}}>{children}</div>
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 4px)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.12), transparent 40%)'}} />
      </div>
      <div style={{width: w * 0.16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: w * 0.03, paddingTop: w * 0.02}}>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{width: w * 0.1, height: w * 0.1, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #E9E1CC, #3A3229)', boxShadow: '0 4px 8px rgba(0,0,0,0.5)'}} />
        ))}
        <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: w * 0.03, color: '#2A231C', letterSpacing: 2, marginTop: w * 0.02}}>{label}</div>
      </div>
    </div>
  </div>
);

/** Laptop with a screen slot. */
export const Laptop: React.FC<{w: number; children: React.ReactNode}> = ({w, children}) => (
  <div style={{width: w, position: 'relative'}}>
    <div style={{width: w * 0.84, margin: '0 auto', aspectRatio: '16 / 10', background: 'linear-gradient(160deg, #3A3229, #14100C)', borderRadius: `${w * 0.02}px ${w * 0.02}px 0 0`, padding: w * 0.02, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
      <div style={{width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 40%, #FFF6DE, #E3D3AE)', position: 'relative', overflow: 'hidden'}}>
        {children}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.3), transparent 35%)'}} />
      </div>
    </div>
    <div style={{width: w, height: w * 0.035, background: 'linear-gradient(#B9AF9A, #6E6656)', borderRadius: `0 0 ${w * 0.03}px ${w * 0.03}px`, boxShadow: '0 20px 30px rgba(0,0,0,0.5)'}} />
  </div>
);

/** Shaded Viking helmet (spectacle-guard type, no horns). */
export const HelmetHD: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <defs>
      <radialGradient id="hm" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#C9C3B6" />
        <stop offset="0.5" stopColor="#7E766B" />
        <stop offset="1" stopColor="#3A3229" />
      </radialGradient>
    </defs>
    <path d="M40 150 C 40 40, 260 40, 260 150 Z" fill="url(#hm)" stroke={INK} strokeWidth="5" />
    <path d="M150 52 L150 150 M60 110 C 110 96, 190 96, 240 110" stroke="#2A231C" strokeWidth="10" fill="none" />
    {new Array(9).fill(0).map((_, i) => <circle key={i} cx={66 + i * 21} cy={108 + Math.abs(4 - i) * 0.6} r="3.5" fill="#E9E1CC" />)}
    <path d="M70 150 C 80 205, 140 205, 150 168 C 160 205, 220 205, 230 150 Z" fill="#5A5244" stroke={INK} strokeWidth="5" />
    <ellipse cx="112" cy="168" rx="26" ry="18" fill="#14100C" />
    <ellipse cx="188" cy="168" rx="26" ry="18" fill="#14100C" />
    <path d="M70 100 C 90 70, 130 60, 150 58" stroke="#fff" strokeOpacity="0.35" strokeWidth="8" fill="none" strokeLinecap="round" />
  </svg>
);

/** Shaded chocolate bar with foil, half unwrapped. */
export const CandyHD: React.FC<{w: number; melt?: number}> = ({w, melt = 0}) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 300 165" style={{overflow: 'visible'}}>
    <defs>
      <linearGradient id="choc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8A5434" />
        <stop offset="1" stopColor="#3E2213" />
      </linearGradient>
      <linearGradient id="wrap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C9302A" />
        <stop offset="1" stopColor="#7A1A14" />
      </linearGradient>
    </defs>
    <path d={`M120 30 L285 30 L285 ${110 + melt * 30} Q200 ${110 + melt * 70} 120 ${110 + melt * 30} Z`} fill="url(#choc)" stroke={INK} strokeWidth="4" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={130 + i * 52} y="40" width="44" height={60 + melt * 10} rx="6" fill="#7A4A2C" stroke="#2A1408" strokeWidth="3" opacity={1 - melt * 0.8} />
    ))}
    <rect x="10" y="22" width="130" height="100" rx="4" fill="url(#wrap)" stroke={INK} strokeWidth="4" />
    <path d="M134 22 L150 30 L140 48 L152 64 L140 82 L152 100 L138 122" fill="#D9D2C2" stroke={INK} strokeWidth="3" />
    <text x="74" y="80" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="30" fill="#F2E8D2">CANDY</text>
    {melt > 0.2 ? [180, 235, 270].map((x, i) => <ellipse key={i} cx={x} cy={118 + melt * 60 + i * 8} rx={8} ry={10 + melt * 16} fill="#4A2A18" />) : null}
  </svg>
);

/** Shaded wooden mouse with cord. */
export const MouseHD: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 300 210" style={{overflow: 'visible'}}>
    <defs>
      <linearGradient id="mw" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#D49A5E" />
        <stop offset="1" stopColor="#7A4A24" />
      </linearGradient>
      <pattern id="mgrain" width="300" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 8 Q75 2 150 8 T300 8" stroke="#5A3418" strokeWidth="1.6" fill="none" opacity="0.5" />
      </pattern>
    </defs>
    <path d="M200 90 C 250 70, 280 40, 300 0" stroke="#5C5246" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M40 200 L60 80 Q70 60 100 58 L200 58 Q225 60 230 80 L250 200 Z" fill="url(#mw)" stroke={INK} strokeWidth="5" />
    <path d="M40 200 L60 80 Q70 60 100 58 L200 58 Q225 60 230 80 L250 200 Z" fill="url(#mgrain)" />
    <rect x="182" y="70" width="34" height="22" rx="5" fill="#C9302A" stroke={INK} strokeWidth="3" />
    <path d="M70 90 Q120 72 190 72" stroke="#fff" strokeOpacity="0.3" strokeWidth="6" fill="none" />
  </svg>
);
