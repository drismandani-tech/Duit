import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadArchivo} from '@remotion/google-fonts/ArchivoBlack';
import {loadFont as loadMarker} from '@remotion/google-fonts/PermanentMarker';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {BillFace} from '../pro/Bill3D';
import {SampleAudio, T, cl, lerp, popEase, topicAt, useCaptionPage} from './common';

const {fontFamily: BLOCK} = loadArchivo('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: MARKER} = loadMarker('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: HAND} = loadCaveat('normal', {weights: ['700'], subsets: ['latin']});

const C = {
  paper: '#EFE5CF',
  kraft: '#D8C29A',
  ink: '#1D1A16',
  red: '#E0372B',
  blue: '#2B5FD9',
  yellow: '#FFD84A',
  green: '#2F8F5B',
  cream: '#FBF7EE',
};

/** Stop-motion: everything moves "on twos" like hand-animated paper. */
const useQ = () => Math.floor(useCurrentFrame() / 2) * 2;
const at = (q: number, from: number, len: number, ease = popEase) => interpolate(q, [from, from + len], [0, 1], {...cl, easing: ease});
/** Tiny per-step wobble so paper never sits perfectly still. */
const wob = (q: number, seed: string, amt = 1) => (random(`${seed}${Math.floor(q / 4)}`) - 0.5) * amt;

const CUT = 'drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(7px 10px 0 rgba(40,25,10,0.22))';

const Cut: React.FC<{x: number; y: number; r?: number; s?: number; seed: string; children: React.ReactNode; z?: number}> = ({x, y, r = 0, s = 1, seed, children, z}) => {
  const q = useQ();
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r + wob(q, seed, 1.6)}deg) scale(${s})`, filter: CUT, zIndex: z}}>
      {children}
    </div>
  );
};

const Tape: React.FC<{x: number; y: number; r: number; w?: number}> = ({x, y, r, w = 150}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: 42,
      transform: `translate(-50%, -50%) rotate(${r}deg)`,
      background: 'rgba(246,231,170,0.78)',
      boxShadow: '0 1px 2px rgba(0,0,0,0.12)',
      clipPath: 'polygon(0 8%,4% 0,8% 10%,12% 0,100% 0,96% 12%,100% 25%,96% 40%,100% 55%,96% 70%,100% 85%,96% 100%,0 100%,4% 88%,0 74%,4% 60%,0 46%,4% 32%,0 20%)',
    }}
  />
);

/** Torn paper strip holding text. */
const Strip: React.FC<{children: React.ReactNode; bg?: string; seed: string; pad?: string}> = ({children, bg = C.cream, seed, pad = '18px 34px'}) => {
  const pts: string[] = [];
  const n = 18;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${random(`${seed}t${i}`) * 7}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${100 - random(`${seed}b${i}`) * 7}%`);
  return <div style={{background: bg, padding: pad, clipPath: `polygon(${pts.join(',')})`}}>{children}</div>;
};

/** A hand-drawn marker stroke that draws itself on. */
const Scribble: React.FC<{d: string; t: number; color?: string; w?: number; width: number; height: number; style?: React.CSSProperties}> = ({d, t, color = C.red, w = 9, width, height, style}) => (
  <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', overflow: 'visible', ...style}}>
    <path d={d} pathLength={1} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - t} />
  </svg>
);

const Stamp: React.FC<{text: string; t: number; color?: string; r?: number; size?: number}> = ({text, t, color = C.red, r = -12, size = 46}) => (
  <div
    style={{
      fontFamily: BLOCK,
      fontSize: size,
      color,
      border: `6px solid ${color}`,
      borderRadius: 10,
      padding: '6px 20px',
      letterSpacing: '0.06em',
      transform: `rotate(${r}deg) scale(${lerp(1.9, 1, t)})`,
      opacity: t > 0 ? 0.88 : 0,
      mixBlendMode: 'multiply',
      maskImage: 'radial-gradient(circle at 30% 40%, #000 55%, rgba(0,0,0,0.65) 70%, #000 85%)',
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

const PaperBG: React.FC = () => {
  const q = useQ();
  const seed = Math.floor(q / 4) % 3;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <filter id="cgrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
          <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.55 0" />
        </filter>
        <filter id="cblot">
          <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed={4} />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.2  0 0 0 0.35 0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#cblot)" />
        <rect width="1920" height="1080" filter="url(#cgrain)" opacity="0.45" />
        {/* faint ruled lines like a notebook page */}
        {new Array(22).fill(0).map((_, i) => (
          <line key={i} x1="0" x2="1920" y1={60 + i * 48} y2={60 + i * 48} stroke="#6E8FB5" strokeOpacity="0.12" strokeWidth="2" />
        ))}
        <line x1="150" x2="150" y1="0" y2="1080" stroke={C.red} strokeOpacity="0.18" strokeWidth="3" />
      </svg>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(80,50,20,0.35)'}} />
    </AbsoluteFill>
  );
};

/* ---------------- Scene A: more hundreds than ones ---------------- */
const SceneA: React.FC = () => {
  const q = useQ();
  const a = at(q, 4, 10);
  const b = at(q, 14, 10);
  const nums = interpolate(q, [20, 60], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const circle = at(q, 64, 16, Easing.inOut(Easing.quad));
  const again = at(q, T.again, 8);
  const head = at(q, T.never, 10);
  const out = interpolate(q, [T.weird - 8, T.weird], [0, 1], cl);
  return (
    <AbsoluteFill style={{transform: `translateY(${out * -1200}px) rotate(${out * -6}deg)`}}>
      {/* $100 pile */}
      {[0, 1, 2].map((k) => (
        <Cut key={k} x={lerp(-500, 560 + k * 14, a)} y={430 - k * 16} r={-8 + k * 5} seed={`h${k}`}>
          <div style={{width: 600, height: 254}}>
            <BillFace value="100" id={`col100${k}`} />
          </div>
        </Cut>
      ))}
      <Cut x={lerp(2400, 1380, b)} y={420} r={9} seed="one">
        <div style={{width: 470, height: 199}}>
          <BillFace value="1" tone="worn" id="col1" />
        </div>
      </Cut>
      <Tape x={lerp(2400, 1380, b) - 160} y={330} r={-24} />
      {/* numbers on torn strips */}
      <div style={{position: 'absolute', left: 560, top: 640, transform: `translateX(-50%) rotate(-3deg) scale(${at(q, 20, 8)})`}}>
        <Strip seed="n1">
          <div style={{fontFamily: HAND, fontSize: 46, color: C.green, lineHeight: 1}}>$100 bills</div>
          <div style={{fontFamily: BLOCK, fontSize: 124, color: C.ink, lineHeight: 1}}>{(19.9 * nums).toFixed(1)}B</div>
        </Strip>
        <Scribble width={420} height={220} t={circle} style={{left: -30, top: -20}} d="M40 120 C 30 30, 330 10, 380 80 C 420 150, 260 210, 140 200 C 40 190, 0 120, 70 60" />
      </div>
      <div style={{position: 'absolute', left: 1380, top: 640, transform: `translateX(-50%) rotate(3deg) scale(${at(q, 28, 8)})`}}>
        <Strip seed="n2">
          <div style={{fontFamily: HAND, fontSize: 46, color: '#6C6458', lineHeight: 1}}>$1 bills</div>
          <div style={{fontFamily: BLOCK, fontSize: 124, color: '#6C6458', lineHeight: 1}}>{(15.2 * nums).toFixed(1)}B</div>
        </Strip>
      </div>
      {/* "Read that again" */}
      <div style={{position: 'absolute', left: 960, top: 520, transform: `translate(-50%,-50%) rotate(-8deg) scale(${again})`, opacity: again > 0 ? 1 : 0}}>
        <Stamp text="READ THAT AGAIN" t={again} size={58} r={0} />
      </div>
      {/* headline */}
      <div style={{position: 'absolute', left: 960, top: 150, transform: `translate(-50%,-50%) rotate(-1.5deg) translateY(${lerp(-300, 0, head)}px)`}}>
        <Strip seed="hd" bg={C.ink} pad="20px 50px">
          <div style={{fontFamily: BLOCK, fontSize: 76, color: C.cream, whiteSpace: 'nowrap'}}>
            More <span style={{color: C.yellow}}>hundreds</span> than ones.
          </div>
        </Strip>
      </div>
      <div style={{position: 'absolute', right: 120, top: 860, transform: `rotate(4deg) scale(${at(q, 30, 8)})`}}>
        <div style={{background: '#FFF08A', padding: '16px 22px', boxShadow: '4px 6px 0 rgba(40,25,10,0.15)', fontFamily: HAND, fontSize: 34, color: C.ink, lineHeight: 1.05}}>
          Source: Federal Reserve
          <br />
          end of 2025
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene B: what's in your wallet ---------------- */
const Weave: React.FC = () => {
  const q = useQ();
  return (
    <svg width="300" height="190" viewBox="0 0 300 190">
      <rect width="300" height="190" fill="#F4EEDD" />
      {new Array(16).fill(0).map((_, i) => (
        <path key={`h${i}`} d={`M0 ${8 + i * 12} Q 75 ${4 + i * 12 + Math.sin(q / 8 + i) * 3} 150 ${8 + i * 12} T 300 ${8 + i * 12}`} stroke="#B9AE92" strokeWidth="5" fill="none" />
      ))}
      {new Array(25).fill(0).map((_, i) => (
        <line key={`v${i}`} x1={6 + i * 12} x2={6 + i * 12} y1="0" y2="190" stroke="#D8CFB5" strokeWidth="4" strokeDasharray="10 14" />
      ))}
      <path d="M10 60 C 90 20, 160 120, 290 70" stroke={C.red} strokeWidth="4" fill="none" />
      <path d="M10 140 C 120 170, 190 90, 290 130" stroke={C.blue} strokeWidth="4" fill="none" />
      <text x="150" y="182" textAnchor="middle" fontFamily={HAND} fontSize="28" fill={C.ink}>
        75% cotton · 25% linen
      </text>
    </svg>
  );
};

const Hourglass: React.FC<{t: number}> = ({t}) => (
  <svg width="200" height="190" viewBox="0 0 200 190">
    <path d="M50 10 H150 M50 180 H150" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
    <path d="M60 14 C 60 70, 98 80, 98 95 C 98 110, 60 120, 60 176 H140 C 140 120, 102 110, 102 95 C 102 80, 140 70, 140 14 Z" fill="#fff" stroke={C.ink} strokeWidth="5" />
    <path d={`M${66 + t * 26} ${20 + t * 60} H${134 - t * 26} C 130 60, 104 80, 100 92 C 96 80, 70 60, ${66 + t * 26} ${20 + t * 60} Z`} fill="#E7B95A" />
    <path d={`M64 172 C 70 ${172 - t * 60}, 130 ${172 - t * 60}, 136 172 Z`} fill="#E7B95A" />
    <line x1="100" y1="95" x2="100" y2="170" stroke="#E7B95A" strokeWidth="3" strokeDasharray="4 6" />
  </svg>
);

const Penny: React.FC = () => (
  <svg width="200" height="200" viewBox="0 0 200 200">
    <defs>
      <radialGradient id="cpenny" cx="35%" cy="30%" r="80%">
        <stop offset="0" stopColor="#F7B985" />
        <stop offset="0.55" stopColor="#C8682E" />
        <stop offset="1" stopColor="#7A3612" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="86" fill="url(#cpenny)" stroke="#5E2A0E" strokeWidth="4" />
    <circle cx="100" cy="100" r="72" fill="none" stroke="#5E2A0E" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="3 5" />
    <text x="100" y="124" textAnchor="middle" fontFamily={BLOCK} fontSize="64" fill="#5E2A0E">
      1¢
    </text>
  </svg>
);

const CARDS = [
  {x: 330, y: 560, r: -6, label: 'not really paper', from: T.paper},
  {x: 760, y: 590, r: 4, label: 'has a life expectancy', from: T.life},
  {x: 1180, y: 560, r: -3, label: 'illegal to own', from: T.gold},
  {x: 1600, y: 590, r: 6, label: 'cost ~4x its value', from: T.coin},
];

const SceneB: React.FC = () => {
  const q = useQ();
  const f = useCurrentFrame();
  const enter = at(q, T.weird, 12);
  const open = at(q, T.weird + 30, 14, Easing.out(Easing.back(2)));
  const active = topicAt(q);
  // camera leans toward the active card
  const tgt = active >= 0 ? CARDS[active] : {x: 960, y: 540};
  const cam = interpolate(q, [T.paper - 10, T.paper + 10], [0, 1], cl);
  const camX = lerp(0, (960 - tgt.x) * 0.25, cam);
  const camY = lerp(0, (540 - tgt.y) * 0.25, cam);
  const walletGone = interpolate(q, [T.paper - 12, T.paper + 6], [0, 1], cl);
  return (
    <AbsoluteFill style={{transform: `translate(${camX}px, ${camY}px) scale(${lerp(1, 1.06, cam)})`, transition: 'none'}}>
      {/* headline */}
      <div style={{position: 'absolute', left: 960, top: 140, transform: `translate(-50%,-50%) rotate(1.5deg) translateY(${lerp(-300, 0, enter)}px)`}}>
        <Strip seed="hb" bg={C.ink} pad="18px 46px">
          <div style={{fontFamily: BLOCK, fontSize: 62, color: C.cream, whiteSpace: 'nowrap'}}>
            The <span style={{color: C.yellow}}>weirdest</span> things in your wallet
          </div>
        </Strip>
      </div>
      {/* the wallet */}
      <div style={{position: 'absolute', left: 960, top: lerp(1400, 580, enter) + walletGone * 1100, opacity: 1 - walletGone, transform: `translate(-50%,-50%) rotate(${-4 + wob(q, 'w', 2)}deg)`, filter: CUT}}>
        <svg width="560" height="360" viewBox="0 0 560 360" style={{overflow: 'visible'}}>
          {/* bills peeking out */}
          <g transform={`translate(0 ${-open * 120})`}>
            <rect x="70" y="40" width="420" height="180" rx="8" fill="#9ED4B0" stroke="#2F6B4A" strokeWidth="3" />
            <rect x="100" y="20" width="400" height="180" rx="8" fill="#BFE6CB" stroke="#2F6B4A" strokeWidth="3" />
            <text x="470" y="80" textAnchor="end" fontFamily={BLOCK} fontSize="44" fill="#2F6B4A">
              100
            </text>
          </g>
          <rect x="20" y="110" width="520" height="240" rx="26" fill="#7A4A26" />
          <rect x="34" y="124" width="492" height="212" rx="18" fill="none" stroke="#E3B98A" strokeWidth="3" strokeDasharray="10 8" />
          <path d={`M20 ${130} Q 280 ${130 - 40 * (1 - open)} 540 130 L540 ${210 - open * 60} Q 280 ${250 - open * 60} 20 ${210 - open * 60} Z`} fill="#5E3519" />
          <circle cx="280" cy={225 - open * 60} r="14" fill="#C9A36A" />
        </svg>
      </div>
      {/* the four cards */}
      {CARDS.map((c, i) => {
        const t = at(q, c.from, 12);
        if (t <= 0) return null;
        const on = active === i;
        const x = lerp(960, c.x, t);
        const y = lerp(760, c.y, t);
        return (
          <React.Fragment key={i}>
            <Cut x={x} y={y} r={lerp(30, c.r, t)} s={lerp(0.3, on ? 1.06 : 0.94, t)} seed={`card${i}`} z={on ? 5 : 1}>
              <div style={{width: 360, height: 400, background: C.cream, padding: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{width: 308, height: 250, background: i === 2 ? '#2A2318' : '#E9E0CB', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
                  {i === 0 ? <Weave /> : null}
                  {i === 1 ? <Hourglass t={interpolate(f, [T.life, T.gold], [0, 1], cl)} /> : null}
                  {i === 2 ? (
                    <div style={{width: 290, height: 123, transform: 'rotate(-4deg)'}}>
                      <BillFace value="100,000" tone="gold" id="colgold" />
                    </div>
                  ) : null}
                  {i === 3 ? <Penny /> : null}
                </div>
                <div style={{fontFamily: MARKER, fontSize: 36, color: C.ink, textAlign: 'center', lineHeight: 1}}>{c.label}</div>
              </div>
            </Cut>
            <Tape x={x} y={y - 205} r={c.r * 2} w={130} />
            {i === 2 ? (
              <div style={{position: 'absolute', left: x, top: y - 30, transform: 'translate(-50%,-50%)', zIndex: 6}}>
                <Stamp text="NOT FOR YOU" t={at(q, T.gold + 70, 8)} size={42} r={-14} />
              </div>
            ) : null}
            {i === 3 ? (
              <div style={{position: 'absolute', left: x + 120, top: y - 250, zIndex: 6, opacity: at(q, T.coin + 60, 8), transform: `rotate(8deg) scale(${at(q, T.coin + 60, 8)})`}}>
                <div style={{fontFamily: MARKER, fontSize: 40, color: C.red}}>3.7¢ to make!</div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      {/* marker arrow pointing at the active card */}
      {active >= 0 ? (
        <div style={{position: 'absolute', left: CARDS[active].x - 260, top: CARDS[active].y - 330, zIndex: 7}} key={active}>
          <Scribble width={200} height={130} t={at(q, CARDS[active].from + 10, 10, Easing.out(Easing.quad))} d="M10 20 C 60 10, 120 40, 160 100 M160 100 L 120 92 M160 100 L 158 62" />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Subtitles on a torn strip, the spoken word under a highlighter. */
const CollageCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 46, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 20}}>
      <div style={{transform: 'rotate(-0.8deg)'}}>
        <Strip seed={`cap${page.startMs}`} pad="12px 30px">
          <div style={{fontFamily: BLOCK, fontSize: 40, color: C.ink, whiteSpace: 'pre'}}>
            {page.tokens.map((t, i) => {
              const on = ms >= t.fromMs && ms < t.toMs;
              return (
                <span key={i} style={{background: on ? `linear-gradient(transparent 20%, ${C.yellow} 20%, ${C.yellow} 88%, transparent 88%)` : 'none'}}>
                  {t.text}
                </span>
              );
            })}
          </div>
        </Strip>
      </div>
    </div>
  );
};

export const StyleCollage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <PaperBG />
      {f < T.weird + 2 ? <SceneA /> : null}
      {f >= T.weird - 8 ? <SceneB /> : null}
      <CollageCaptions />
      <SampleAudio
        sfx={[
          {at: 4, file: 'thud', volume: 0.5},
          {at: 14, file: 'thud', volume: 0.4},
          {at: T.again, file: 'stamp', volume: 0.5},
          {at: T.never, file: 'whoosh', volume: 0.3},
          {at: T.weird, file: 'whoosh', volume: 0.3},
          {at: T.paper, file: 'pop', volume: 0.35},
          {at: T.life, file: 'pop', volume: 0.35},
          {at: T.gold, file: 'pop', volume: 0.35},
          {at: T.gold + 70, file: 'stamp', volume: 0.5},
          {at: T.coin, file: 'pop', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
