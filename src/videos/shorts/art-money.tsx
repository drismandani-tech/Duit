/**
 * Week 4 (money) art: original flat-ink drawings in the vintage-newspaper style.
 * No real portraits, official seals or agency insignia: everything here is a generic drawing.
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, DISPLAY, TYPE} from '../money/archive/kit';

const ink = C.ink;

/** Leather wallet, open, with bills peeking out (children are drawn inside the pocket). */
export const Wallet: React.FC<{s?: number; children?: React.ReactNode}> = ({s = 1, children}) => (
  <div style={{width: 640 * s, height: 460 * s}}>
    <div style={{position: 'relative', width: 640, height: 460, transform: `scale(${s})`, transformOrigin: 'top left'}}>
      <div style={{position: 'absolute', left: 40, top: 0, width: 560, height: 260, overflow: 'visible'}}>{children}</div>
      <div style={{position: 'absolute', left: 0, top: 150, width: 640, height: 310, background: 'linear-gradient(180deg, #7A4A26, #5A3418)', border: `8px solid ${ink}`, borderRadius: 34, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, border: '4px dashed rgba(236,226,202,0.45)', borderRadius: 22}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 8, background: 'rgba(0,0,0,0.25)'}} />
      </div>
    </div>
  </div>
);

/** Generic five-point star badge (no agency text or seal). */
export const Badge: React.FC<{s?: number; shine?: number}> = ({s = 1, shine = 0}) => {
  const pts = new Array(10)
    .fill(0)
    .map((_, i) => {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 150 : 66;
      return `${160 + Math.cos(a) * r},${160 + Math.sin(a) * r}`;
    })
    .join(' ');
  return (
    <svg width={320 * s} height={320 * s} viewBox="0 0 320 320" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="badgeG" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#FFF4C8" />
          <stop offset="50%" stopColor={C.gold} />
          <stop offset="100%" stopColor="#6A4A12" />
        </radialGradient>
      </defs>
      <polygon points={pts} fill="url(#badgeG)" stroke={ink} strokeWidth="8" strokeLinejoin="round" />
      {new Array(5).fill(0).map((_, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={160 + Math.cos(a) * 140} cy={160 + Math.sin(a) * 140} r="12" fill={C.gold} stroke={ink} strokeWidth="5" />;
      })}
      <circle cx="160" cy="160" r="54" fill="none" stroke={ink} strokeWidth="6" />
      <polygon points="160,122 170,150 200,150 176,168 185,196 160,179 135,196 144,168 120,150 150,150" fill={ink} opacity="0.75" />
      {shine > 0 ? <rect x={-80 + shine * 420} y="-40" width="40" height="400" fill="#fff" opacity="0.45" transform="rotate(25 160 160)" /> : null}
    </svg>
  );
};

/** Gold coin, face-on. */
export const GoldCoin: React.FC<{s?: number; label?: string; sub?: string; shine?: number; spin?: number}> = ({s = 1, label = '$20', sub = '1933', shine = 0, spin = 0}) => (
  <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{overflow: 'visible', transform: `scaleX(${Math.cos(spin)})`}}>
    <defs>
      <radialGradient id="gcG" cx="35%" cy="30%">
        <stop offset="0%" stopColor="#FFF6CF" />
        <stop offset="45%" stopColor="#E2B54A" />
        <stop offset="100%" stopColor="#7A5310" />
      </radialGradient>
    </defs>
    <circle cx="150" cy="150" r="140" fill="url(#gcG)" stroke={ink} strokeWidth="7" />
    <circle cx="150" cy="150" r="136" fill="none" stroke={ink} strokeWidth="8" strokeDasharray="3 4" opacity="0.6" />
    <circle cx="150" cy="150" r="110" fill="none" stroke={ink} strokeWidth="3" opacity="0.55" />
    {new Array(13).fill(0).map((_, i) => {
      const a = (i / 13) * Math.PI * 2;
      return <circle key={i} cx={150 + Math.cos(a) * 122} cy={150 + Math.sin(a) * 122} r="4" fill={ink} opacity="0.5" />;
    })}
    <text x="150" y="160" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="78" fill={ink} opacity="0.85">
      {label}
    </text>
    <text x="150" y="208" textAnchor="middle" fontFamily="serif" fontWeight="700" fontSize="34" fill={ink} opacity="0.75">
      {sub}
    </text>
    {shine > 0 ? <ellipse cx={80 + shine * 140} cy={80 + shine * 140} rx="22" ry="100" fill="#fff" opacity={0.55 * Math.sin(shine * Math.PI)} transform={`rotate(-45 ${80 + shine * 140} ${80 + shine * 140})`} /> : null}
  </svg>
);

/** Yapese stone money (rai): a big disc with a hole in the middle. */
export const RaiStone: React.FC<{s?: number; tone?: string}> = ({s = 1, tone = '#BDB4A2'}) => (
  <svg width={520 * s} height={540 * s} viewBox="0 0 520 540" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id={`rai${tone}`} cx="38%" cy="32%">
        <stop offset="0%" stopColor="#F2EADA" />
        <stop offset="55%" stopColor={tone} />
        <stop offset="100%" stopColor="#6E665A" />
      </radialGradient>
      <filter id="raiN">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.06  0 0 0 0.35 0" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
    </defs>
    <ellipse cx="260" cy="510" rx="200" ry="24" fill="rgba(0,0,0,0.35)" />
    <path d="M260 20 C 400 18, 500 130, 498 262 C 496 400, 392 500, 258 500 C 120 500, 24 396, 22 262 C 20 128, 124 22, 260 20 Z" fill={`url(#rai${tone})`} stroke={ink} strokeWidth="9" />
    <path d="M260 20 C 400 18, 500 130, 498 262 C 496 400, 392 500, 258 500 C 120 500, 24 396, 22 262 C 20 128, 124 22, 260 20 Z" fill="#000" filter="url(#raiN)" />
    <ellipse cx="260" cy="262" rx="62" ry="66" fill="#1A140E" stroke={ink} strokeWidth="8" />
    <path d="M120 150 C 150 120, 190 104, 230 100" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="10" strokeLinecap="round" />
    <path d="M330 420 l 30 -20 M120 360 l 24 12 M400 200 l 18 26" stroke={ink} strokeWidth="5" opacity="0.5" strokeLinecap="round" />
  </svg>
);

/** Simple standing person silhouette for scale (6 ft). */
export const Person: React.FC<{h?: number}> = ({h = 300}) => (
  <svg width={h * 0.4} height={h} viewBox="0 0 120 300">
    <circle cx="60" cy="34" r="28" fill="#3A3129" stroke={ink} strokeWidth="5" />
    <path d="M24 76 C 24 66, 96 66, 96 76 L 104 170 L 86 172 L 82 300 L 64 300 L 60 196 L 56 300 L 38 300 L 34 172 L 16 170 Z" fill="#3A3129" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
  </svg>
);

/** Outrigger canoe / raft carrying something (children sit on top). */
export const Canoe: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 760, children}) => (
  <div style={{position: 'relative', width: w, height: w * 0.36}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: w * 0.16}}>{children}</div>
    <svg width={w} height={w * 0.36} viewBox="0 0 760 270" style={{position: 'absolute', left: 0, bottom: 0, overflow: 'visible'}}>
      <path d="M20 150 C 120 250, 640 250, 740 150 L 700 200 C 560 260, 200 260, 60 200 Z" fill="#7A4E2A" stroke={ink} strokeWidth="8" />
      <path d="M40 150 L 720 150" stroke={ink} strokeWidth="10" />
      <line x1="180" y1="150" x2="140" y2="90" stroke={ink} strokeWidth="9" />
      <line x1="580" y1="150" x2="620" y2="90" stroke={ink} strokeWidth="9" />
      <path d="M90 90 L 670 90" stroke="#6A4022" strokeWidth="14" />
    </svg>
  </div>
);

/** Cartoon wave band (water surface). */
export const Waves: React.FC<{y: number; w?: number; color?: string; speed?: number; amp?: number}> = ({y, w = 1080, color = '#2F5B7A', speed = 1, amp = 18}) => {
  const f = useCurrentFrame();
  const off = (f * 2 * speed) % 120;
  let d = `M ${-120 + off} ${y}`;
  for (let x = -120; x < w + 240; x += 120) d += ` q 30 ${-amp} 60 0 t 60 0`;
  d += ` L ${w + 240} 4000 L -240 4000 Z`;
  return (
    <svg width={w} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} fill={color} stroke={ink} strokeWidth="7" />
    </svg>
  );
};

/** Old paper sea map with a dotted route and two islands. t 0..1 draws the route. */
export const SeaMap: React.FC<{w?: number; t?: number; from?: string; to?: string; dist?: string}> = ({w = 900, t = 1, from = 'PALAU', to = 'YAP', dist}) => (
  <div style={{width: w, height: w * 0.9, position: 'relative', background: C.paper, border: `8px solid ${ink}`, boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
    <svg width={w} height={w * 0.9} viewBox="0 0 900 810" style={{position: 'absolute', inset: 0}}>
      {new Array(9).fill(0).map((_, i) => (
        <path key={i} d={`M0 ${80 + i * 85} q 50 -14 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0`} fill="none" stroke="#5C93B8" strokeOpacity="0.35" strokeWidth="3" />
      ))}
      <path d="M200 600 C 180 560, 240 540, 250 580 C 270 620, 220 640, 200 600 Z" fill="#8AA56A" stroke={ink} strokeWidth="6" />
      <path d="M690 200 C 670 170, 720 150, 735 180 C 760 220, 710 240, 690 200 Z" fill="#8AA56A" stroke={ink} strokeWidth="6" />
      <path d="M240 580 C 380 520, 560 300, 700 210" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} fill="none" stroke={C.red} strokeWidth="9" strokeLinecap="round" />
      <text x="150" y="690" fontFamily="serif" fontWeight="900" fontSize="46" fill={ink}>{from}</text>
      <text x="700" y="290" fontFamily="serif" fontWeight="900" fontSize="46" fill={ink}>{to}</text>
      <g transform="translate(790 690)">
        <circle r="54" fill="none" stroke={ink} strokeWidth="4" />
        <path d="M0 -60 L 10 0 L 0 60 L -10 0 Z" fill={ink} />
        <text y="-66" textAnchor="middle" fontFamily="serif" fontSize="26" fill={ink}>N</text>
      </g>
    </svg>
    {dist ? (
      <div style={{position: 'absolute', left: 300, top: 330, background: C.paper, border: `5px solid ${ink}`, padding: '6px 18px', fontFamily: DISPLAY, fontWeight: 900, fontSize: 50, color: C.red, transform: 'rotate(-28deg)', opacity: t}}>{dist}</div>
    ) : null}
  </div>
);

/** Phone showing a banking app balance. */
export const BankScreen: React.FC<{balance: string; label?: string}> = ({balance, label = 'CHECKING'}) => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #ECE2CA, #D8C8A2)', padding: 30, boxSizing: 'border-box', fontFamily: 'Helvetica, Arial, sans-serif'}}>
    <div style={{fontSize: 26, color: C.faded, marginTop: 70}}>MY BANK</div>
    <div style={{fontSize: 28, color: ink, marginTop: 30, fontWeight: 700}}>{label}</div>
    <div style={{fontSize: 64, color: ink, fontWeight: 900, marginTop: 6}}>{balance}</div>
    <div style={{fontSize: 22, color: C.faded}}>Available balance</div>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{marginTop: i === 0 ? 50 : 16, height: 56, background: 'rgba(28,24,20,0.08)', borderRadius: 14}} />
    ))}
  </div>
);

/** Contactless "tap" icon (four arcs). */
export const TapIcon: React.FC<{s?: number; color?: string; t?: number}> = ({s = 1, color = ink, t = 1}) => (
  <svg width={160 * s} height={160 * s} viewBox="0 0 160 160">
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${40 + i * 26} ${40 - i * 4} q ${30 + i * 4} 40 0 ${80 + i * 8}`} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" opacity={t * 4 > i ? 1 : 0.15} />
    ))}
  </svg>
);

/** Payment card. */
export const PayCard: React.FC<{s?: number}> = ({s = 1}) => (
  <div style={{width: 480 * s, height: 300 * s}}>
    <div style={{width: 480, height: 300, transform: `scale(${s})`, transformOrigin: 'top left', position: 'relative', background: 'linear-gradient(135deg, #3E5B3A, #22331F)', border: `8px solid ${ink}`, borderRadius: 28, boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', left: 44, top: 90, width: 86, height: 66, borderRadius: 10, background: 'linear-gradient(135deg, #F2D58A, #B8862B)', border: `4px solid ${ink}`}} />
      <div style={{position: 'absolute', left: 44, top: 196, fontFamily: TYPE, fontSize: 38, color: C.paper, letterSpacing: '0.12em'}}>•••• 2026</div>
      <div style={{position: 'absolute', right: 30, top: 70}}>
        <TapIcon s={0.7} color={C.paper} />
      </div>
    </div>
  </div>
);

/** Ink crown (for "the King of Egypt"). */
export const Crown: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={300 * s} height={220 * s} viewBox="0 0 300 220" style={{overflow: 'visible'}}>
    <path d="M20 200 L 20 60 L 90 130 L 150 30 L 210 130 L 280 60 L 280 200 Z" fill="#E2B54A" stroke={ink} strokeWidth="9" strokeLinejoin="round" />
    <rect x="20" y="170" width="260" height="30" fill="#B8862B" stroke={ink} strokeWidth="8" />
    {[20, 150, 280].map((x, i) => (
      <circle key={i} cx={x} cy={i === 1 ? 30 : 60} r="16" fill={C.red} stroke={ink} strokeWidth="6" />
    ))}
  </svg>
);

/** Handcuffs. */
export const Cuffs: React.FC<{s?: number; open?: number}> = ({s = 1, open = 0}) => (
  <svg width={420 * s} height={220 * s} viewBox="0 0 420 220" style={{overflow: 'visible'}}>
    <g transform={`rotate(${-open * 25} 110 110)`}>
      <circle cx="110" cy="110" r="80" fill="none" stroke="#9DA1A8" strokeWidth="26" />
      <circle cx="110" cy="110" r="80" fill="none" stroke={ink} strokeWidth="4" />
    </g>
    <circle cx="310" cy="110" r="80" fill="none" stroke="#9DA1A8" strokeWidth="26" />
    <circle cx="310" cy="110" r="80" fill="none" stroke={ink} strokeWidth="4" />
    <path d="M190 110 C 210 90, 220 130, 230 110" fill="none" stroke={ink} strokeWidth="12" />
  </svg>
);

/** Melting pot (crucible) with glowing metal. */
export const Crucible: React.FC<{s?: number}> = ({s = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={520 * s} height={420 * s} viewBox="0 0 520 420" style={{overflow: 'visible'}}>
      <ellipse cx="260" cy="120" rx="230" ry="60" fill={`rgba(255,160,40,${0.35 + Math.sin(f / 4) * 0.1})`} />
      <path d="M40 110 L 80 380 C 90 410, 430 410, 440 380 L 480 110 Z" fill="#3A332B" stroke={ink} strokeWidth="10" />
      <ellipse cx="260" cy="110" rx="220" ry="46" fill="#FFB64A" stroke={ink} strokeWidth="10" />
      <ellipse cx="260" cy="110" rx="160" ry="26" fill="#FFE29A" opacity={0.7 + Math.sin(f / 3) * 0.2} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${170 + i * 90} 80 q -20 ${-40 - ((f * 2 + i * 30) % 60)} 10 ${-90 - ((f * 2 + i * 30) % 60)}`} fill="none" stroke="rgba(236,226,202,0.4)" strokeWidth="10" strokeLinecap="round" />
      ))}
    </svg>
  );
};

/** Wanted poster frame (children = the face). */
export const Wanted: React.FC<{w?: number; title?: string; children: React.ReactNode; foot?: string}> = ({w = 620, title = 'WANTED', children, foot = 'FOR COUNTERFEITING'}) => (
  <div style={{width: w, background: C.paper2, border: `8px solid ${ink}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', textAlign: 'center', padding: '24px 30px 30px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: w * 0.2, color: ink, lineHeight: 1, letterSpacing: '0.04em'}}>{title}</div>
    <div style={{margin: '18px auto', width: w * 0.72, height: w * 0.72, background: C.paper3, border: `5px solid ${ink}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}>{children}</div>
    <div style={{fontFamily: TYPE, fontSize: w * 0.06, color: C.red, letterSpacing: '0.1em'}}>{foot}</div>
  </div>
);
