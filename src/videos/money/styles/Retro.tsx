import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadLime} from '@remotion/google-fonts/Limelight';
import {loadFont as loadUltra} from '@remotion/google-fonts/Ultra';
import {loadFont as loadCoustard} from '@remotion/google-fonts/Coustard';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: DECO} = loadLime('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: FAT} = loadUltra('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: SLAB} = loadCoustard('normal', {weights: ['400', '900'], subsets: ['latin']});

const C = {
  bg: '#EADFC4',
  bg2: '#D9CBA8',
  ink: '#16120D',
  mid: '#8C7D63',
  light: '#F7F0DC',
  shade: '#B9A882',
};

/** Rubber-hose cartoons move in time: everyone bobs on the same 12-frame beat. */
const useBeat = () => {
  const f = useCurrentFrame();
  return Math.sin((f / 12) * Math.PI);
};

/** A noodle limb from a to b that sags/bends with the beat. */
const Hose: React.FC<{ax: number; ay: number; bx: number; by: number; bend: number; w?: number}> = ({ax, ay, bx, by, bend, w = 11}) => {
  const mx = (ax + bx) / 2 + bend;
  const my = (ay + by) / 2 - Math.abs(bend) * 0.4;
  return <path d={`M${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`} stroke={C.ink} strokeWidth={w} fill="none" strokeLinecap="round" />;
};

const Glove: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-20 -6 C -26 -26, 0 -30, 6 -18 C 18 -28, 30 -14, 22 -2 C 32 6, 24 22, 10 20 C 2 28, -18 24, -20 10 Z" fill={C.light} stroke={C.ink} strokeWidth="6" />
    <path d="M-4 -14 L0 2 M8 -12 L10 4" stroke={C.ink} strokeWidth="3" />
    <rect x="-22" y="14" width="30" height="10" rx="4" fill={C.light} stroke={C.ink} strokeWidth="5" transform="rotate(10)" />
  </g>
);

type Mood = 'grin' | 'gulp' | 'pop';

/** Original rubber-hose banknote character. */
const Toon: React.FC<{value: string; big?: boolean; mood: Mood; x: number; y: number; s?: number; phase?: number; sign?: string; hat?: boolean}> = ({value, big, mood, x, y, s = 1, phase = 0, sign, hat}) => {
  const f = useCurrentFrame();
  const beat = Math.sin(((f + phase) / 12) * Math.PI);
  const bob = Math.abs(beat) * 18;
  const sq = 1 + beat * 0.04;
  const blink = (f + phase * 7) % 80 < 3;
  const pop = mood === 'pop';
  const fill = big ? C.light : C.shade;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${s})`, transformOrigin: 'bottom center'}}>
      <svg width="420" height="460" viewBox="-60 -80 420 460" style={{overflow: 'visible'}}>
        {/* legs + big shoes */}
        <Hose ax={110} ay={240} bx={90 - beat * 14} by={360 - bob * 0.2} bend={-30 * beat} w={13} />
        <Hose ax={190} ay={240} bx={210 + beat * 14} by={360 - bob * 0.2} bend={30 * beat} w={13} />
        <ellipse cx={74 - beat * 14} cy={366} rx="40" ry="18" fill={C.ink} />
        <ellipse cx={226 + beat * 14} cy={366} rx="40" ry="18" fill={C.ink} />
        <g transform={`translate(0 ${-bob}) scale(1 ${sq})`} style={{transformOrigin: '150px 240px'}}>
          {/* arms (right arm holds the sign) */}
          <Hose ax={20} ay={150} bx={-30} by={sign ? -40 : 200 + beat * 20} bend={-40 * beat} />
          <Glove x={-34} y={sign ? -50 : 206 + beat * 20} r={sign ? -20 : 30} />
          <Hose ax={280} ay={150} bx={330} by={sign ? -40 : 200 - beat * 20} bend={40 * beat} />
          <Glove x={336} y={sign ? -50 : 206 - beat * 20} r={sign ? 20 : -30} s={-1} />
          {/* body: a banknote with a face */}
          <rect x="10" y="80" width="280" height="170" rx="22" fill={fill} stroke={C.ink} strokeWidth="9" />
          <rect x="26" y="96" width="248" height="138" rx="12" fill="none" stroke={C.ink} strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
          <text x="34" y="132" fontFamily={FAT} fontSize="28" fill={C.ink}>
            {value}
          </text>
          <text x="266" y="232" textAnchor="end" fontFamily={FAT} fontSize="28" fill={C.ink}>
            {value}
          </text>
          {/* pie eyes */}
          {[118, 182].map((ex, i) => (
            <g key={i} transform={`translate(${ex} ${pop ? 120 : 140}) scale(${pop ? 1.6 : 1}, ${blink ? 0.12 : pop ? 1.9 : 1})`}>
              <ellipse cx="0" cy="0" rx="20" ry="30" fill={C.light} stroke={C.ink} strokeWidth="6" />
              <ellipse cx="2" cy="6" rx="11" ry="18" fill={C.ink} />
              <path d="M2 6 L 14 -8 L 16 4 Z" fill={C.light} />
            </g>
          ))}
          {/* mouth */}
          {mood === 'grin' ? <path d="M108 190 Q 150 236 192 190 Q 150 206 108 190 Z" fill={C.ink} /> : null}
          {mood === 'gulp' ? <path d="M124 204 Q 150 192 176 204" stroke={C.ink} strokeWidth="7" fill="none" strokeLinecap="round" /> : null}
          {mood === 'pop' ? <ellipse cx="150" cy="208" rx="18" ry="22" fill={C.ink} /> : null}
          {/* hat for the big shot */}
          {hat ? (
            <g transform="translate(150 84) rotate(-8)">
              <rect x="-60" y="-12" width="120" height="16" rx="6" fill={C.ink} />
              <rect x="-38" y="-86" width="76" height="80" rx="6" fill={C.ink} />
              <rect x="-38" y="-30" width="76" height="12" fill={C.mid} />
            </g>
          ) : null}
          {/* sign */}
          {sign ? (
            <g transform={`translate(150 ${-100 + beat * 4})`}>
              <line x1="-170" y1="40" x2="-170" y2="60" stroke={C.ink} strokeWidth="8" />
              <rect x="-200" y="-70" width="400" height="104" rx="10" fill={C.light} stroke={C.ink} strokeWidth="8" />
              <text x="0" y="6" textAnchor="middle" fontFamily={FAT} fontSize="46" fill={C.ink}>
                {sign}
              </text>
            </g>
          ) : null}
        </g>
        {pop ? (
          <g stroke={C.ink} strokeWidth="7" strokeLinecap="round">
            <path d="M40 30 L 10 -10 M150 10 L150 -40 M260 30 L 290 -10" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** Old-film finish: gate weave, flicker, grain, scratches, vignette. */
const Film: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const jx = (random(`jx${f}`) - 0.5) * 3;
  const jy = (random(`jy${f}`) - 0.5) * 3;
  const flick = 0.92 + random(`fl${f}`) * 0.08;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <AbsoluteFill style={{transform: `translate(${jx}px, ${jy}px)`, filter: `brightness(${flick}) sepia(0.35)`}}>
        {children}
      </AbsoluteFill>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: 0.55, mixBlendMode: 'multiply'}}>
        <filter id="rgrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed={f % 9} />
          <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0.7 0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#rgrain)" />
      </svg>
      {random(`sc${Math.floor(f / 4)}`) > 0.45 ? (
        <div style={{position: 'absolute', left: random(`sx${Math.floor(f / 4)}`) * 1920, top: 0, bottom: 0, width: 2, background: 'rgba(20,15,10,0.35)'}} />
      ) : null}
      {new Array(4).fill(0).map((_, i) =>
        random(`dd${i}${f}`) > 0.7 ? (
          <div key={i} style={{position: 'absolute', left: random(`dx${i}${f}`) * 1920, top: random(`dy${i}${f}`) * 1080, width: 6 + random(`dw${i}${f}`) * 10, height: 6 + random(`dw${i}${f}`) * 10, borderRadius: '50%', background: 'rgba(20,15,10,0.5)'}} />
        ) : null,
      )}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(10,6,2,0.75) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Classic iris wipe (circle opens or closes). */
const Iris: React.FC<{open: number}> = ({open}) => {
  const r = open * 1200;
  return (
    <AbsoluteFill style={{background: C.ink, maskImage: `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 2}px)`, WebkitMaskImage: `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 2}px)`}} />
  );
};

/** Vintage title card with a double ornamental frame. */
const TitleCard: React.FC<{text: string; t: number; y?: number; size?: number}> = ({text, t, y = 120, size = 74}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', transform: `scale(${t})`}}>
    <div style={{border: `8px double ${C.ink}`, outline: `3px solid ${C.ink}`, outlineOffset: 8, background: C.light, padding: '14px 48px', fontFamily: DECO, fontSize: size, color: C.ink, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

const Ground: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 820, bottom: 0, background: C.bg2}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 816, height: 8, background: C.ink}} />
    {new Array(10).fill(0).map((_, i) => (
      <div key={i} style={{position: 'absolute', top: 860 + (i % 2) * 50, left: i * 210 + (i % 2) * 90, width: 90, height: 6, borderRadius: 3, background: C.mid, opacity: 0.6}} />
    ))}
  </>
);

/* ---------------- Scene A ---------------- */
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inA = spring({frame: f - 6, fps, config: {damping: 12, stiffness: 120}});
  const inB = spring({frame: f - 16, fps, config: {damping: 12, stiffness: 120}});
  const n = interpolate(f, [26, 70], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const title = spring({frame: f - T.never, fps, config: {damping: 10, stiffness: 140}});
  const mood: Mood = f >= T.again && f < T.again + 40 ? 'pop' : 'gulp';
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {/* sunburst behind the stage */}
      <svg width="1920" height="1080" style={{position: 'absolute', opacity: 0.25}}>
        <g transform={`translate(960 820) rotate(${f * 0.2})`}>
          {new Array(18).fill(0).map((_, i) => (
            <path key={i} d="M0 0 L -90 -1300 L 90 -1300 Z" fill={C.mid} transform={`rotate(${i * 20})`} />
          ))}
        </g>
      </svg>
      <Ground />
      <Toon value="$100" big hat mood="grin" x={lerp(-400, 600, inA)} y={826} s={1.3} sign={`${(19.9 * n).toFixed(1)} BILLION`} />
      <Toon value="$1" mood={mood} x={lerp(2300, 1340, inB)} y={826} s={1.1} phase={6} sign={`${(15.2 * n).toFixed(1)} BILLION`} />
      {f >= T.never ? <TitleCard text="More Hundreds Than Ones!" t={title} y={70} /> : null}
      <div style={{position: 'absolute', right: 50, bottom: 140, fontFamily: SLAB, fontSize: 24, color: C.ink, opacity: 0.7}}>Source: Federal Reserve, end of 2025</div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene B ---------------- */
const Spool: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="220" height="220" viewBox="0 0 220 220">
      <rect x="50" y="30" width="120" height="22" rx="6" fill={C.ink} />
      <rect x="50" y="168" width="120" height="22" rx="6" fill={C.ink} />
      <rect x="64" y="52" width="92" height="116" fill={C.light} stroke={C.ink} strokeWidth="6" />
      {new Array(9).fill(0).map((_, i) => (
        <line key={i} x1="64" x2="156" y1={60 + i * 12} y2={64 + i * 12} stroke={C.ink} strokeWidth="3" />
      ))}
      <path d={`M156 120 C 190 ${120 + Math.sin(f / 5) * 20}, 200 170, 214 200`} stroke={C.ink} strokeWidth="5" fill="none" />
      <text x="110" y="214" textAnchor="middle" fontFamily={SLAB} fontWeight={900} fontSize="20" fill={C.ink}>
        COTTON + LINEN
      </text>
    </svg>
  );
};

const Clock: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.6) * 4;
  return (
    <svg width="220" height="220" viewBox="0 0 220 220">
      <g transform={`rotate(${shake} 110 120)`}>
        <circle cx="68" cy="40" r="24" fill={C.ink} />
        <circle cx="152" cy="40" r="24" fill={C.ink} />
        <circle cx="110" cy="120" r="80" fill={C.light} stroke={C.ink} strokeWidth="9" />
        <line x1="110" y1="120" x2="110" y2="64" stroke={C.ink} strokeWidth="8" strokeLinecap="round" transform={`rotate(${f * 12} 110 120)`} />
        <line x1="110" y1="120" x2="146" y2="120" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
        <path d="M60 200 L 44 214 M160 200 L 176 214" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
      </g>
    </svg>
  );
};

const Vault: React.FC = () => (
  <svg width="240" height="220" viewBox="0 0 240 220">
    <rect x="20" y="70" width="200" height="100" rx="10" fill={C.light} stroke={C.ink} strokeWidth="8" />
    <text x="120" y="136" textAnchor="middle" fontFamily={FAT} fontSize="34" fill={C.ink}>
      100,000
    </text>
    <rect x="150" y="120" width="76" height="66" rx="10" fill={C.ink} />
    <path d="M164 120 V100 A24 24 0 0 1 212 100 V120" stroke={C.ink} strokeWidth="11" fill="none" />
    <circle cx="188" cy="150" r="9" fill={C.light} />
  </svg>
);

const PennyToon: React.FC = () => {
  const f = useCurrentFrame();
  const drop = (f % 30) / 30;
  return (
    <svg width="220" height="220" viewBox="0 0 220 220">
      <circle cx="100" cy="120" r="78" fill={C.shade} stroke={C.ink} strokeWidth="9" />
      <text x="100" y="146" textAnchor="middle" fontFamily={FAT} fontSize="62" fill={C.ink}>
        1¢
      </text>
      {/* nervous sweat drop */}
      <path d={`M180 ${50 + drop * 40} q 10 14 0 22 q -10 -8 0 -22 Z`} fill={C.light} stroke={C.ink} strokeWidth="4" opacity={1 - drop} />
      <g transform="rotate(16 170 40)">
        <rect x="130" y="16" width="86" height="46" rx="8" fill={C.light} stroke={C.ink} strokeWidth="6" />
        <text x="173" y="50" textAnchor="middle" fontFamily={FAT} fontSize="26" fill={C.ink}>
          3.7¢
        </text>
      </g>
    </svg>
  );
};

const ITEMS = [
  {label: 'NOT PAPER', C: Spool, from: T.paper},
  {label: 'IT AGES', C: Clock, from: T.life},
  {label: 'OFF LIMITS', C: Vault, from: T.gold},
  {label: 'COSTS 4×', C: PennyToon, from: T.coin},
];

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = topicAt(f);
  const title = spring({frame: f - T.weird - 10, fps, config: {damping: 10, stiffness: 140}});
  const beat = useBeat();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {/* stage curtains */}
      <svg width="1920" height="1080" style={{position: 'absolute'}}>
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(1920 0) scale(-1 1)' : ''}>
            <path d={`M0 0 H 210 C 190 300, 260 600, 200 1080 H0 Z`} fill={C.mid} />
            {new Array(5).fill(0).map((_, i) => (
              <path key={i} d={`M${30 + i * 36} 0 C ${20 + i * 36} 300, ${50 + i * 40} 600, ${20 + i * 36} 1080`} stroke={C.ink} strokeOpacity="0.35" strokeWidth="5" fill="none" />
            ))}
          </g>
        ))}
        <path d="M0 0 H1920 V 70 C 1700 120, 1500 60, 1280 110 C 1080 60, 840 60, 640 110 C 420 60, 220 120, 0 70 Z" fill={C.mid} stroke={C.ink} strokeWidth="6" />
      </svg>
      <Ground />
      <TitleCard text="The Weird Stuff In Your Wallet" t={title} y={140} size={62} />
      {ITEMS.map((it, i) => {
        if (f < it.from) return null;
        const s = spring({frame: f - it.from, fps, config: {damping: 9, stiffness: 160}});
        const on = active === i;
        const x = 390 + i * 380;
        const hop = on ? Math.abs(beat) * 26 : Math.abs(beat) * 6;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 800, transform: `translate(-50%,-100%) translateY(${-hop + (1 - s) * 400}px) scale(${on ? 1.1 : 0.88})`, transformOrigin: 'bottom center', textAlign: 'center'}}>
            <div style={{width: 300, height: 300, borderRadius: '50%', background: C.light, border: `8px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 0 10px ${C.bg}, 0 0 0 16px ${C.ink}` : 'none'}}>
              <it.C />
            </div>
            <div style={{marginTop: 18, fontFamily: DECO, fontSize: 44, color: C.ink, whiteSpace: 'nowrap'}}>{it.label}</div>
          </div>
        );
      })}
      {/* a spotlight follows the item being talked about */}
      {active >= 0 ? (
        <AbsoluteFill style={{background: `radial-gradient(circle at ${390 + active * 380}px 640px, transparent 220px, rgba(20,14,8,0.35) 420px)`}} />
      ) : null}
    </AbsoluteFill>
  );
};

const RetroCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 44, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.ink, border: `3px solid ${C.light}`, outline: `3px solid ${C.ink}`, padding: '8px 30px', fontFamily: SLAB, fontWeight: 900, fontSize: 40, color: C.light, whiteSpace: 'pre'}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? '#FFE7A8' : ms >= t.fromMs ? C.light : 'rgba(247,240,220,0.5)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleRetro: React.FC = () => {
  const f = useCurrentFrame();
  // iris in at the start, iris out/in between the two scenes
  const iris = f < 20 ? interpolate(f, [0, 18], [0, 1], cl) : f < T.weird ? interpolate(f, [T.weird - 14, T.weird], [1, 0], cl) : interpolate(f, [T.weird, T.weird + 14], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Film>
        {f < T.weird ? <SceneA /> : <SceneB />}
        <Iris open={iris} />
      </Film>
      <RetroCaptions />
      <SampleAudio
        sfx={[
          {at: 6, file: 'pop', volume: 0.4},
          {at: 16, file: 'pop', volume: 0.4},
          {at: T.again, file: 'ding', volume: 0.45},
          {at: T.never, file: 'stamp', volume: 0.35},
          {at: T.weird - 14, file: 'whoosh', volume: 0.3},
          {at: T.paper, file: 'pop', volume: 0.4},
          {at: T.life, file: 'pop', volume: 0.4},
          {at: T.gold, file: 'pop', volume: 0.4},
          {at: T.coin, file: 'pop', volume: 0.4},
        ]}
      />
    </AbsoluteFill>
  );
};
