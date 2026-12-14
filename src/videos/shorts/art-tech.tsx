/** Hand-inked props for the week-3 tech Shorts (same style as art-science.tsx). */
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, TYPE} from '../money/archive/kit';

const ink = C.ink;

/** Moth with flapping wings. `flap` 0..1 closes the wings. */
export const Moth: React.FC<{s?: number; flap?: number; flat?: boolean}> = ({s = 1, flap = 0, flat = false}) => {
  const k = flat ? 1 : 1 - Math.abs(flap) * 0.7;
  return (
    <svg width={300 * s} height={240 * s} viewBox="0 0 300 240" style={{overflow: 'visible'}}>
      <g transform={`translate(150 120) scale(${k} 1) translate(-150 -120)`}>
        <path d="M150 105 C 110 40, 40 20, 18 55 C 0 90, 40 125, 140 125 Z" fill="#B99C72" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M150 105 C 190 40, 260 20, 282 55 C 300 90, 260 125, 160 125 Z" fill="#B99C72" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M140 128 C 90 130, 55 165, 75 200 C 95 220, 135 180, 146 140 Z" fill="#A38660" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M160 128 C 210 130, 245 165, 225 200 C 205 220, 165 180, 154 140 Z" fill="#A38660" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <circle cx="70" cy="70" r="14" fill="none" stroke={ink} strokeWidth="5" />
        <circle cx="230" cy="70" r="14" fill="none" stroke={ink} strokeWidth="5" />
        <path d="M60 100 q 30 -10 60 5 M240 100 q -30 -10 -60 5" stroke="#7E6545" strokeWidth="5" fill="none" />
      </g>
      <ellipse cx="150" cy="135" rx="17" ry="62" fill="#6E5A3E" stroke={ink} strokeWidth="6" />
      <path d="M140 160 h20 M138 180 h24" stroke={ink} strokeWidth="4" />
      <circle cx="150" cy="70" r="16" fill="#6E5A3E" stroke={ink} strokeWidth="6" />
      <path d="M144 58 C 130 30, 110 20, 95 22 M156 58 C 170 30, 190 20, 205 22" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="143" cy="68" r="4" fill={C.paper} />
      <circle cx="157" cy="68" r="4" fill={C.paper} />
    </svg>
  );
};

/** Modern smartphone; children are drawn on the screen (400x780 box). */
export const Phone: React.FC<{s?: number; children?: React.ReactNode; tone?: string}> = ({s = 1, children, tone = '#1B2330'}) => (
  <div style={{width: 460 * s, height: 900 * s}}>
    <div style={{width: 460, height: 900, transform: `scale(${s})`, transformOrigin: 'top left', position: 'relative', background: '#2B2620', border: `8px solid ${ink}`, borderRadius: 70, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', left: 22, top: 50, width: 400, height: 780, borderRadius: 40, background: tone, overflow: 'hidden', border: `5px solid ${ink}`}}>{children}</div>
      <div style={{position: 'absolute', left: 180, top: 18, width: 84, height: 18, borderRadius: 9, background: ink}} />
      <div style={{position: 'absolute', left: 175, top: 850, width: 96, height: 14, borderRadius: 7, background: '#5C5246'}} />
    </div>
  </div>
);

/** Error screen with glitch stripes. */
export const ErrorScreen: React.FC<{g?: number}> = ({g = 1}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, background: '#24303F'}}>
      {new Array(9).fill(0).map((_, i) => {
        const on = random(`gl${i}${Math.floor(f / 3)}`) < 0.55 * g;
        return on ? <div key={i} style={{position: 'absolute', left: (random(`glx${i}${Math.floor(f / 3)}`) - 0.3) * 200, top: random(`gly${i}${Math.floor(f / 3)}`) * 760, width: 420, height: 10 + random(`glh${i}`) * 40, background: ['#C94A3A', '#E8DCC0', '#5C93B8'][i % 3], opacity: 0.55}} /> : null;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: '#F0E2C4', transform: `translateX(${(random(`ex${Math.floor(f / 2)}`) - 0.5) * 18 * g}px)`}}>⚠</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', fontFamily: TYPE, fontSize: 52, color: '#F0E2C4', letterSpacing: '0.1em'}}>ERROR</div>
    </div>
  );
};

/** Harvard Mark II style relay cabinet (generic: rows of relays and lamps). */
export const RelayCabinet: React.FC<{w?: number; panels?: number}> = ({w = 900, panels = 3}) => {
  const f = useCurrentFrame();
  const pw = w / panels;
  return (
    <svg width={w} height={w * 0.95} viewBox={`0 0 ${w} ${w * 0.95}`} style={{overflow: 'visible'}}>
      {new Array(panels).fill(0).map((_, p) => (
        <g key={p} transform={`translate(${p * pw} 0)`}>
          <rect x="6" y="6" width={pw - 12} height={w * 0.95 - 12} fill="#8E8A7C" stroke={ink} strokeWidth="8" />
          <rect x="24" y="24" width={pw - 48} height={w * 0.95 - 48} fill="#3B3A34" stroke={ink} strokeWidth="5" />
          {new Array(10).fill(0).map((_, r) =>
            new Array(5).fill(0).map((__, c) => {
              const x = 40 + c * ((pw - 80) / 5);
              const y = 44 + r * ((w * 0.95 - 90) / 10);
              const lit = random(`lp${p}${r}${c}${Math.floor((f + p * 7 + c * 3) / 9)}`) > 0.72;
              return (
                <g key={`${r}${c}`}>
                  <rect x={x} y={y} width={(pw - 80) / 5 - 12} height={(w * 0.95 - 90) / 10 - 18} fill="#C9B98F" stroke={ink} strokeWidth="3" />
                  <circle cx={x + 10} cy={y + (w * 0.95 - 90) / 10 - 9} r="5" fill={lit ? '#FFB347' : '#5A4A2A'} />
                </g>
              );
            }),
          )}
          <text x={pw / 2} y={w * 0.95 - 30} textAnchor="middle" fontFamily="monospace" fontSize="26" fill={C.paper}>
            PANEL {String.fromCharCode(68 + p)}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** Close-up of an electromechanical relay. `gap` opens the contacts. */
export const Relay: React.FC<{s?: number; gap?: number}> = ({s = 1, gap = 0}) => (
  <svg width={600 * s} height={420 * s} viewBox="0 0 600 420" style={{overflow: 'visible'}}>
    <rect x="20" y="320" width="560" height="70" fill="#5C5246" stroke={ink} strokeWidth="8" />
    <rect x="60" y="120" width="150" height="200" rx="12" fill="#B8862B" stroke={ink} strokeWidth="8" />
    {new Array(8).fill(0).map((_, i) => (
      <line key={i} x1="60" x2="210" y1={140 + i * 22} y2={140 + i * 22} stroke="#7A5A1A" strokeWidth="5" />
    ))}
    <path d={`M230 ${110 - gap * 30} L 540 ${80 - gap * 60}`} stroke="#C9CCD1" strokeWidth="22" strokeLinecap="round" />
    <path d={`M230 ${110 - gap * 30} L 540 ${80 - gap * 60}`} stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <path d="M230 260 L 540 200" stroke="#C9CCD1" strokeWidth="22" strokeLinecap="round" />
    <path d="M230 260 L 540 200" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <circle cx="500" cy={88 - gap * 52} r="16" fill={C.gold} stroke={ink} strokeWidth="5" />
    <circle cx="500" cy="208" r="16" fill={C.gold} stroke={ink} strokeWidth="5" />
    <rect x="225" y="80" width="30" height="240" fill="#8E8A7C" stroke={ink} strokeWidth="6" />
  </svg>
);

/** Lined logbook page. children are positioned inside (720 x 900). */
export const Logbook: React.FC<{children?: React.ReactNode; w?: number; h?: number}> = ({children, w = 760, h = 920}) => (
  <div style={{position: 'relative', width: w, height: h, background: '#EFE6CC', border: `6px solid ${ink}`, boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
    {new Array(Math.floor(h / 56)).fill(0).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 70 + i * 56, height: 2, background: 'rgba(92,147,184,0.45)'}} />
    ))}
    <div style={{position: 'absolute', top: 0, bottom: 0, left: 110, width: 3, background: 'rgba(168,38,28,0.45)'}} />
    {children}
  </div>
);

/** Strip of clear tape. */
export const Tape: React.FC<{w?: number; r?: number; style?: React.CSSProperties}> = ({w = 180, r = 0, style}) => (
  <div style={{position: 'absolute', width: w, height: 52, background: 'rgba(240,232,200,0.62)', border: '2px solid rgba(140,120,80,0.35)', transform: `rotate(${r}deg)`, boxShadow: '0 4px 8px rgba(0,0,0,0.15)', ...style}} />
);

/** Glass museum case on a pedestal. */
export const MuseumCase: React.FC<{children?: React.ReactNode; label?: string}> = ({children, label = 'COMPUTER HISTORY'}) => (
  <div style={{position: 'relative', width: 760, height: 980}}>
    <div style={{position: 'absolute', left: 60, top: 0, width: 640, height: 620, background: 'linear-gradient(135deg, rgba(220,235,245,0.22), rgba(220,235,245,0.06))', border: `8px solid ${ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      {children}
      <div style={{position: 'absolute', left: -100, top: 0, width: 140, height: 900, background: 'rgba(255,255,255,0.18)', transform: 'rotate(25deg)'}} />
    </div>
    <div style={{position: 'absolute', left: 20, top: 620, width: 720, height: 60, background: '#5A4128', border: `8px solid ${ink}`}} />
    <div style={{position: 'absolute', left: 110, top: 680, width: 540, height: 300, background: '#7A5A3A', border: `8px solid ${ink}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center'}}>
      <div style={{marginTop: 40, background: C.paper, border: `4px solid ${ink}`, padding: '8px 20px', fontFamily: TYPE, fontSize: 30, color: ink, letterSpacing: '0.08em'}}>{label}</div>
    </div>
  </div>
);

/** Filter coffee machine with a glass pot. level 0..1. */
export const CoffeeMachine: React.FC<{s?: number; level?: number; steam?: boolean}> = ({s = 1, level = 0.7, steam = false}) => {
  const f = useCurrentFrame();
  const top = 470 - level * 150;
  return (
    <svg width={460 * s} height={620 * s} viewBox="0 0 460 620" style={{overflow: 'visible'}}>
      <rect x="40" y="20" width="380" height="120" rx="20" fill="#3A3632" stroke={ink} strokeWidth="8" />
      <rect x="330" y="140" width="90" height="420" fill="#3A3632" stroke={ink} strokeWidth="8" />
      <rect x="20" y="540" width="420" height="60" rx="12" fill="#3A3632" stroke={ink} strokeWidth="8" />
      <circle cx="375" cy="575" r="12" fill={level > 0 ? C.red : '#5A4A2A'} />
      <path d="M90 140 L 290 140 L 250 210 L 130 210 Z" fill="#4A4540" stroke={ink} strokeWidth="7" />
      <defs>
        <clipPath id="potclip">
          <path d="M80 300 Q 70 470 110 520 L 270 520 Q 310 470 300 300 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#potclip)">
        <rect x="60" y={top + Math.sin(f / 6) * 3} width="260" height="400" fill="#4A2A14" />
        <rect x="60" y={top + Math.sin(f / 6) * 3} width="260" height="10" fill="#8A5A30" />
      </g>
      <path d="M80 300 Q 70 470 110 520 L 270 520 Q 310 470 300 300 Z" fill="rgba(220,235,245,0.18)" stroke={ink} strokeWidth="8" />
      <path d="M70 260 L 310 260 L 300 300 L 80 300 Z" fill="#2B2620" stroke={ink} strokeWidth="7" />
      <path d="M300 320 q 50 10 40 80 q -5 40 -40 50" fill="none" stroke={ink} strokeWidth="14" />
      <path d="M100 330 q 10 80 20 150" stroke="#FFFFFF" strokeWidth="8" opacity="0.4" fill="none" strokeLinecap="round" />
      {steam
        ? [0, 1, 2].map((i) => (
            <path key={i} d={`M${150 + i * 40} 245 q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke={C.paper} strokeWidth="8" opacity={0.35 + 0.25 * Math.sin(f / 7 + i)} transform={`translate(${Math.sin(f / 9 + i) * 8} ${-((f * 1.5 + i * 20) % 30)})`} strokeLinecap="round" />
          ))
        : null}
    </svg>
  );
};

/** Coffee mug. */
export const Mug: React.FC<{s?: number; steam?: boolean; label?: string}> = ({s = 1, steam = true, label}) => {
  const f = useCurrentFrame();
  return (
    <svg width={260 * s} height={300 * s} viewBox="0 0 260 300" style={{overflow: 'visible'}}>
      {steam
        ? [0, 1, 2].map((i) => (
            <path key={i} d={`M${70 + i * 40} 80 q 18 -25 0 -50 q -18 -25 0 -50`} fill="none" stroke={C.paper} strokeWidth="8" opacity={0.4 + 0.3 * Math.sin(f / 6 + i)} transform={`translate(${Math.sin(f / 8 + i) * 6} 0)`} strokeLinecap="round" />
          ))
        : null}
      <path d="M190 130 q 60 0 55 55 q -5 50 -60 50" fill="none" stroke={ink} strokeWidth="22" />
      <path d="M190 130 q 60 0 55 55 q -5 50 -60 50" fill="none" stroke={C.paper} strokeWidth="10" />
      <path d="M30 100 L 210 100 L 195 280 Q 120 300 45 280 Z" fill={C.paper} stroke={ink} strokeWidth="8" strokeLinejoin="round" />
      <ellipse cx="120" cy="102" rx="90" ry="14" fill="#4A2A14" stroke={ink} strokeWidth="6" />
      {label ? (
        <text x="120" y="205" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="38" fill={C.red}>
          {label}
        </text>
      ) : null}
    </svg>
  );
};

/** Early-90s video camera on a stand. `look` rotates the body. */
export const OldCam: React.FC<{s?: number; look?: number; rec?: boolean}> = ({s = 1, look = 0, rec = true}) => {
  const f = useCurrentFrame();
  return (
    <svg width={380 * s} height={460 * s} viewBox="0 0 380 460" style={{overflow: 'visible'}}>
      <path d="M190 260 L 120 450 M190 260 L 260 450 M190 260 L 190 450" stroke={ink} strokeWidth="12" strokeLinecap="round" />
      <g transform={`rotate(${look} 190 200)`}>
        <rect x="60" y="120" width="230" height="150" rx="16" fill="#C9C2B0" stroke={ink} strokeWidth="8" />
        <rect x="290" y="150" width="60" height="90" fill="#8E8A7C" stroke={ink} strokeWidth="7" />
        <circle cx="350" cy="195" r="40" fill="#3A3632" stroke={ink} strokeWidth="8" />
        <circle cx="350" cy="195" r="22" fill="#5C93B8" stroke={ink} strokeWidth="5" />
        <circle cx="342" cy="187" r="7" fill="#E8F2F8" />
        <circle cx="95" cy="150" r="10" fill={rec && Math.floor(f / 10) % 2 === 0 ? C.red : '#5A2A1A'} stroke={ink} strokeWidth="3" />
        <rect x="90" y="180" width="160" height="16" fill="#8E8A7C" />
        <rect x="90" y="210" width="120" height="16" fill="#8E8A7C" />
      </g>
    </svg>
  );
};

/** Beige CRT monitor; children drawn in the 360x270 screen. */
export const CRT: React.FC<{s?: number; children?: React.ReactNode; keyboard?: boolean}> = ({s = 1, children, keyboard = false}) => (
  <div style={{width: 480 * s, height: (keyboard ? 560 : 460) * s}}>
    <div style={{position: 'relative', width: 480, height: keyboard ? 560 : 460, transform: `scale(${s})`, transformOrigin: 'top left'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 480, height: 380, background: '#D8CDB0', border: `8px solid ${ink}`, borderRadius: 26, boxShadow: '0 20px 40px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 40, top: 34, width: 384, height: 280, background: '#1A221C', borderRadius: 24, border: `6px solid ${ink}`, overflow: 'hidden'}}>
          {children}
          <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 6px)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 35% 30%, rgba(255,255,255,0.14), transparent 60%)'}} />
        </div>
        <div style={{position: 'absolute', right: 40, bottom: 14, width: 18, height: 18, borderRadius: 9, background: '#6FB04A', border: `3px solid ${ink}`}} />
      </div>
      <div style={{position: 'absolute', left: 170, top: 380, width: 140, height: 40, background: '#C9BE9F', border: `7px solid ${ink}`}} />
      {keyboard ? (
        <div style={{position: 'absolute', left: 10, top: 440, width: 460, height: 100, background: '#D8CDB0', border: `7px solid ${ink}`, borderRadius: 12, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 5, padding: 10, boxSizing: 'border-box'}}>
          {new Array(36).fill(0).map((_, i) => (
            <div key={i} style={{background: '#EFE6CC', border: `2px solid ${ink}`, borderRadius: 3}} />
          ))}
        </div>
      ) : null}
    </div>
  </div>
);

/** Grainy greyscale 'webcam' view of a coffee pot, made of chunky pixels. level 0..1. */
export const PixelPot: React.FC<{level?: number; px?: number}> = ({level = 0.6, px = 12}) => {
  const f = useCurrentFrame();
  const n = 32;
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const inPot = x > 9 && x < 23 && y > 10 && y < 29 && !(y > 26 && (x < 11 || x > 21));
      const coffee = inPot && y > 28 - level * 16;
      const handle = (x === 23 || x === 24) && y > 13 && y < 24;
      const lid = y > 8 && y <= 10 && x > 8 && x < 24;
      let v = 0.45 + random(`pp${x}${y}`) * 0.12;
      if (inPot) v = 0.7;
      if (coffee) v = 0.12;
      if (handle || lid) v = 0.2;
      v += (random(`pn${x}${y}${Math.floor(f / 4)}`) - 0.5) * 0.08;
      const g = Math.round(Math.max(0, Math.min(1, v)) * 255);
      cells.push(<div key={`${x}-${y}`} style={{position: 'absolute', left: x * px, top: y * px, width: px, height: px, background: `rgb(${g},${g},${g})`}} />);
    }
  }
  return <div style={{position: 'relative', width: n * px, height: n * px}}>{cells}</div>;
};

/** Auction gavel. `hit` 0..1 swings it down. */
export const Gavel: React.FC<{s?: number; hit?: number}> = ({s = 1, hit = 0}) => (
  <svg width={360 * s} height={300 * s} viewBox="0 0 360 300" style={{overflow: 'visible'}}>
    <rect x="20" y="240" width="200" height="40" rx="10" fill="#6A4A2A" stroke={ink} strokeWidth="7" />
    <g transform={`rotate(${-35 + hit * 35} 300 200)`}>
      <rect x="110" y="190" width="210" height="22" rx="8" fill="#8A5A30" stroke={ink} strokeWidth="6" />
      <rect x="60" y="140" width="80" height="120" rx="14" fill="#7A4A26" stroke={ink} strokeWidth="7" />
      <rect x="54" y="160" width="92" height="16" fill="#B8862B" stroke={ink} strokeWidth="4" />
      <rect x="54" y="224" width="92" height="16" fill="#B8862B" stroke={ink} strokeWidth="4" />
    </g>
  </svg>
);

/** Price tag on a string. */
export const PriceTag: React.FC<{text: string; s?: number; r?: number}> = ({text, s = 1, r = -8}) => (
  <div style={{transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: 'left center', display: 'flex', alignItems: 'center'}}>
    <div style={{width: 60, height: 4, background: ink}} />
    <div style={{position: 'relative', background: C.paper, border: `7px solid ${ink}`, padding: '18px 40px 18px 70px', clipPath: 'polygon(40px 0, 100% 0, 100% 100%, 40px 100%, 0 50%)', boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 34, top: '50%', width: 20, height: 20, borderRadius: 10, marginTop: -10, background: '#2A211A'}} />
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: C.red, lineHeight: 1}}>{text}</div>
    </div>
  </div>
);

/** Early-90s 'brick' mobile phone with antenna and a tiny green LCD. */
export const BrickPhone: React.FC<{s?: number; lcd?: React.ReactNode}> = ({s = 1, lcd}) => (
  <div style={{width: 300 * s, height: 760 * s}}>
    <div style={{position: 'relative', width: 300, height: 760, transform: `scale(${s})`, transformOrigin: 'top left'}}>
      <div style={{position: 'absolute', left: 190, top: 0, width: 34, height: 170, background: '#3A3632', border: `6px solid ${ink}`, borderRadius: 12}} />
      <div style={{position: 'absolute', left: 0, top: 140, width: 300, height: 620, background: '#4A4540', border: `8px solid ${ink}`, borderRadius: 30, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 90, top: 26, width: 120, height: 14, borderRadius: 7, background: '#2A2622'}} />
        <div style={{position: 'absolute', left: 34, top: 64, width: 232, height: 120, background: '#9DB07A', border: `6px solid ${ink}`, borderRadius: 6, overflow: 'hidden', fontFamily: TYPE, fontSize: 28, color: '#1E2A14', padding: 8, boxSizing: 'border-box', lineHeight: 1.1}}>{lcd}</div>
        <div style={{position: 'absolute', left: 34, top: 210, width: 232, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14}}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
            <div key={k} style={{height: 60, background: '#C9C2B0', border: `4px solid ${ink}`, borderRadius: 10, fontFamily: TYPE, fontSize: 30, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {k}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/** Chat bubble. */
export const Bubble: React.FC<{text: string; me?: boolean; size?: number; meta?: string}> = ({text, me = false, size = 44, meta}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: me ? 'flex-end' : 'flex-start'}}>
    <div style={{maxWidth: 320, background: me ? '#5C93B8' : '#ECE2CA', color: me ? '#fff' : ink, fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: size, padding: '14px 22px', borderRadius: 30, border: `4px solid ${ink}`, lineHeight: 1.1}}>{text}</div>
    {meta ? <div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 24, color: '#C9C2B0', marginTop: 6}}>{meta}</div> : null}
  </div>
);

/** String of Christmas lights across the top. */
export const XmasLights: React.FC<{w?: number; y?: number}> = ({w = 1080, y = 0}) => {
  const f = useCurrentFrame();
  const n = 11;
  return (
    <svg width={w} height={160} style={{position: 'absolute', left: 0, top: y, overflow: 'visible'}}>
      <path d={`M0 30 ${new Array(n).fill(0).map((_, i) => `Q ${(i + 0.5) * (w / n)} 110 ${(i + 1) * (w / n)} 30`).join(' ')}`} fill="none" stroke={ink} strokeWidth="5" />
      {new Array(n * 2).fill(0).map((_, i) => {
        const x = (i + 0.5) * (w / (n * 2));
        const t = ((i + 0.5) % 2) / 2;
        const yy = 30 + 80 * (1 - Math.abs(((x / (w / n)) % 1) - 0.5) * 2) * 0.75 + t;
        const on = Math.floor(f / 8 + i) % 3 !== 0;
        const col = [C.red, '#6FB04A', C.gold, '#5C93B8'][i % 4];
        return (
          <g key={i}>
            <rect x={x - 6} y={yy - 4} width="12" height="12" fill={ink} />
            <ellipse cx={x} cy={yy + 24} rx="13" ry="20" fill={col} stroke={ink} strokeWidth="4" opacity={on ? 1 : 0.45} />
            {on ? <circle cx={x} cy={yy + 24} r="30" fill={col} opacity="0.25" /> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** Bathroom-style scale showing a weight. */
export const Scale: React.FC<{s?: number; value: string}> = ({s = 1, value}) => (
  <div style={{width: 520 * s, height: 160 * s}}>
    <div style={{width: 520, height: 160, transform: `scale(${s})`, transformOrigin: 'top left', position: 'relative'}}>
      <div style={{position: 'absolute', left: 0, top: 40, width: 520, height: 110, background: '#C9C2B0', border: `8px solid ${ink}`, borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 150, top: 62, width: 220, height: 66, background: '#1A221C', border: `5px solid ${ink}`, borderRadius: 8, fontFamily: TYPE, fontSize: 48, color: '#9BE05A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{value}</div>
    </div>
  </div>
);
