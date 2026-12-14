import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadShrik} from '@remotion/google-fonts/Shrikhand';
import {loadFont as loadFell} from '@remotion/google-fonts/IMFellEnglishSC';
import {loadFont as loadLime} from '@remotion/google-fonts/Limelight';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Rubber Hose" sample: an early-sound-era black-and-white cartoon. Noodle limbs, white gloves, pie eyes,
 * everything breathing on the beat, title-card subtitles, and a worn film print in a 4:3 gate.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code and characters here are original.
 */

const {fontFamily: SCRIPT} = loadShrik('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: FELL} = loadFell('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: DECO} = loadLime('normal', {weights: ['400'], subsets: ['latin']});

const G = {
  white: '#FBFAF6',
  g1: '#D6D1C7',
  g2: '#B3ADA2',
  g3: '#918B80',
  g4: '#6C675E',
  g5: '#4A4640',
  ink: '#121110',
};

const BEAT = 16; // frames per beat; drawings on twos
const GX = 240; // 4:3 gate left edge

/** Frame number held on twos. */
const twos = (f: number) => Math.floor(f / 2) * 2;
/** Breathing: stretch on the beat, squash on the off-beat. */
const breathe = (f: number, amp = 0.05) => 1 + Math.cos((twos(f) / BEAT) * Math.PI * 2) * amp;

/* ---------- character kit ---------- */

const Glove: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 26, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.9} fill={G.white} stroke={G.ink} strokeWidth={6} />
    <path d={`M${-r * 0.5} ${-r * 0.2} V${r * 0.5} M0 ${-r * 0.3} V${r * 0.55} M${r * 0.5} ${-r * 0.2} V${r * 0.5}`} stroke={G.ink} strokeWidth={3} />
    <rect x={-r * 0.75} y={r * 0.7} width={r * 1.5} height={r * 0.5} rx={6} fill={G.white} stroke={G.ink} strokeWidth={5} />
  </g>
);

const PieEye: React.FC<{x: number; y: number; s?: number; blink?: boolean; look?: number}> = ({x, y, s = 1, blink, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={22} ry={blink ? 3 : 30} fill={G.white} stroke={G.ink} strokeWidth={5} />
    {blink ? null : (
      <path d={`M${look} ${-4} m-13 0 a14 19 0 1 0 26 0 a14 19 0 0 0 -4 -12 L${look + 2} ${-4} Z`} fill={G.ink} transform="translate(0 8)" />
    )}
  </g>
);

/** Hose limb from a to b with one smooth bend. */
const Hose: React.FC<{a: [number, number]; b: [number, number]; bend: number; w?: number}> = ({a, b, bend, w = 13}) => {
  const mx = (a[0] + b[0]) / 2 + bend;
  const my = (a[1] + b[1]) / 2 - Math.abs(bend) * 0.3;
  return <path d={`M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`} stroke={G.ink} strokeWidth={w} fill="none" strokeLinecap="round" />;
};

type Mood = 'grin' | 'o' | 'wavy' | 'smile';

/** A banknote with rubber-hose limbs, gloves, pie eyes and big shoes (original character). */
const BillGuy: React.FC<{x: number; y: number; value: string; mood: Mood; s?: number; armsUp?: boolean; take?: number; wink?: boolean; tone?: string; seed?: number}> = ({x, y, value, mood, s = 1, armsUp, take = 0, wink, tone = G.white, seed = 0}) => {
  const f = useCurrentFrame();
  const br = breathe(f + seed * 8);
  const sy = br * (1 + take * 0.35);
  const sx = (2 - br) * (1 - take * 0.12);
  const blink = (twos(f) + seed * 40) % 110 < 4;
  const swing = Math.sin((twos(f) / BEAT) * Math.PI) * 18;
  const W = 300;
  const H = 160;
  const armA: [number, number] = armsUp ? [-60, -150] : [-90, 70 + swing * 0.3];
  const armB: [number, number] = armsUp ? [W + 60, -150] : [W + 90, 70 - swing * 0.3];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs + shoes */}
      <Hose a={[100, H - 10]} b={[80 - swing * 0.4, H + 120]} bend={-20} />
      <Hose a={[200, H - 10]} b={[220 + swing * 0.4, H + 120]} bend={20} />
      <ellipse cx={60 - swing * 0.4} cy={H + 130} rx={46} ry={22} fill={G.ink} />
      <ellipse cx={240 + swing * 0.4} cy={H + 130} rx={46} ry={22} fill={G.ink} />
      <ellipse cx={44 - swing * 0.4} cy={H + 122} rx={10} ry={5} fill={G.white} />
      <g transform={`translate(${W / 2} ${H}) scale(${sx} ${sy}) translate(${-W / 2} ${-H})`}>
        {/* arms */}
        <Hose a={[20, 70]} b={armA} bend={armsUp ? -30 : 30} />
        <Hose a={[W - 20, 70]} b={armB} bend={armsUp ? 30 : -30} />
        <Glove x={armA[0]} y={armA[1]} rot={armsUp ? 180 : 20} />
        <Glove x={armB[0]} y={armB[1]} rot={armsUp ? 180 : -20} />
        {/* body with one hard form-shadow band */}
        <rect x={0} y={0} width={W} height={H} rx={20} fill={tone} stroke={G.ink} strokeWidth={7} />
        <path d={`M${W - 50} 4 H${W - 20} Q${W - 4} 4 ${W - 4} 24 V${H - 24} Q${W - 4} ${H - 4} ${W - 20} ${H - 4} H${W - 50} Z`} fill={G.g1} />
        <rect x={14} y={14} width={W - 28} height={H - 28} rx={12} fill="none" stroke={G.g4} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />
        <text x={22} y={46} fontFamily={DECO} fontSize={30} fill={G.ink}>{value}</text>
        <text x={W - 22} y={H - 20} textAnchor="end" fontFamily={DECO} fontSize={30} fill={G.ink}>{value}</text>
        {/* face */}
        <PieEye x={120} y={62} s={1 + take * 0.5} blink={blink || wink} />
        <PieEye x={180} y={62} s={1 + take * 0.5} blink={blink} />
        {mood === 'grin' ? <path d="M112 104 Q150 146 188 104 Z" fill={G.ink} /> : null}
        {mood === 'smile' ? <path d="M116 108 Q150 132 184 108 M110 104 l8 8 M190 104 l-8 8" stroke={G.ink} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
        {mood === 'o' ? <ellipse cx={150} cy={118} rx={14} ry={18} fill={G.ink} /> : null}
        {mood === 'wavy' ? <path d="M118 116 q8 -8 16 0 t16 0 t16 0 t16 0" stroke={G.ink} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
      </g>
    </g>
  );
};

/** A sign held up by gloves. */
const Sign: React.FC<{x: number; y: number; text: string; sub: string}> = ({x, y, text, sub}) => {
  const f = useCurrentFrame();
  const br = breathe(f, 0.03);
  return (
    <g transform={`translate(${x} ${y}) scale(${2 - br} ${br})`}>
      <rect x={-200} y={-80} width={400} height={150} rx={10} fill={G.white} stroke={G.ink} strokeWidth={7} />
      <rect x={-200} y={30} width={400} height={40} fill={G.g1} />
      <text x={0} y={2} textAnchor="middle" fontFamily={SCRIPT} fontSize={66} fill={G.ink}>{text}</text>
      <text x={0} y={58} textAnchor="middle" fontFamily={DECO} fontSize={28} fill={G.ink}>{sub}</text>
    </g>
  );
};

/* ---------- backgrounds (painted, never boil) ---------- */

const Room: React.FC<{wall: string; floorA: string; floorB: string}> = ({wall, floorA, floorB}) => (
  <g>
    <rect x={GX} y={0} width={1440} height={1080} fill={wall} />
    {new Array(12).fill(0).map((_, i) =>
      new Array(10).fill(0).map((__, j) => <path key={`${i}-${j}`} d={`M${GX + 60 + i * 120 + (j % 2) * 60} ${50 + j * 80} l14 18 l-14 18 l-14 -18 Z`} fill={G.g3} opacity={0.35} />),
    )}
    <rect x={GX} y={700} width={1440} height={20} fill={G.g4} />
    {new Array(16).fill(0).map((_, i) =>
      new Array(5).fill(0).map((__, j) => <rect key={`f${i}-${j}`} x={GX + i * 90} y={720 + j * 72} width={90} height={72} fill={(i + j) % 2 ? floorA : floorB} />),
    )}
    <rect x={GX} y={0} width={1440} height={1080} filter="url(#wash)" opacity={0.5} />
  </g>
);

/* ---------- title card subtitles ---------- */

const TitleCard: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', left: GX + 160, width: 1120, bottom: 40, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: G.ink, border: `3px solid ${G.white}`, outline: `2px solid ${G.white}`, outlineOffset: -10, padding: '18px 44px', fontFamily: FELL, fontSize: 38, color: G.white, textAlign: 'center', position: 'relative'}}>
        {['left', 'right'].map((side) => (
          <span key={side} style={{position: 'absolute', top: '50%', [side]: -14, width: 22, height: 22, borderRadius: 11, border: `3px solid ${G.white}`, background: G.ink, transform: 'translateY(-50%)'}} />
        ))}
        {text}
      </div>
    </div>
  );
};

/* ---------- film print ---------- */

const FilmDamage: React.FC = () => {
  const f = useCurrentFrame();
  const scratches = new Array(3).fill(0).map((_, i) => ({x: GX + random(`sx${Math.floor(f / 6)}-${i}`) * 1440, on: random(`so${Math.floor(f / 6)}-${i}`) > 0.5}));
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <defs>
        <radialGradient id="rhvig" cx="50%" cy="50%" r="62%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.62" />
        </radialGradient>
      </defs>
      <rect x={GX} y={0} width={1440} height={1080} fill="url(#rhvig)" />
      {scratches.map((s, i) => (s.on ? <rect key={i} x={s.x} y={0} width={2} height={1080} fill={i % 2 ? G.white : G.ink} opacity={0.35} /> : null))}
      {new Array(6).fill(0).map((_, i) => (
        <circle key={i} cx={GX + random(`dx${f}-${i}`) * 1440} cy={random(`dy${f}-${i}`) * 1080} r={1.5 + random(`dr${f}-${i}`) * 3} fill={random(`dc${f}-${i}`) > 0.5 ? G.ink : G.white} opacity={0.7} />
      ))}
      {f % 47 < 3 ? <path d={`M${GX + 300 + (f % 400)} 200 q40 60 10 130 t30 120`} stroke={G.ink} strokeWidth={2} fill="none" opacity={0.6} /> : null}
      <rect x={GX} y={0} width={1440} height={1080} fill={G.white} opacity={0.03 + random(`fl${f}`) * 0.05} />
    </svg>
  );
};

/* ---------- scenes ---------- */

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const enterA = interpolate(f, [6, 24], [0, 1], {...cl, easing: Easing.out(Easing.back(1.6))});
  const enterB = interpolate(f, [24, 42], [0, 1], {...cl, easing: Easing.out(Easing.back(1.6))});
  const take = f >= T.again && f < T.again + 40 ? interpolate(f, [T.again, T.again + 4, T.again + 30, T.again + 40], [0, 1, 1, 0], cl) : 0;
  const titleOut = interpolate(f, [70, 80], [0, 1], cl);
  return (
    <g>
      <Room wall={G.g2} floorA={G.g1} floorB={G.g4} />
      {/* title with letters hopping on the beat */}
      {titleOut < 1 ? (
        <g transform={`translate(960 170) scale(${1 - titleOut})`}>
          {'Money Facts!'.split('').map((ch, i) => (
            <text key={i} x={-400 + i * 73} y={-Math.abs(Math.sin(((twos(f) + i * 3) / BEAT) * Math.PI)) * 22} fontFamily={SCRIPT} fontSize={120} fill={G.white} stroke={G.ink} strokeWidth={16} paintOrder="stroke" textAnchor="middle">
              {ch}
            </text>
          ))}
        </g>
      ) : null}
      <g transform={`translate(${lerp(-500, 0, enterA)} 0)`}>
        <BillGuy x={420} y={500} value="$100" mood={f > T.again ? 'grin' : 'smile'} armsUp={f > 80} wink={f > T.never && f < T.never + 40} seed={1} />
        {f > 80 ? <Sign x={570} y={250} text="19.9 Billion" sub="$100 NOTES" /> : null}
      </g>
      <g transform={`translate(${lerp(700, 0, enterB)} 0)`}>
        <BillGuy x={1150} y={540} value="$1" mood={take > 0 ? 'o' : f > T.again ? 'wavy' : 'smile'} s={0.86} armsUp={f > 86} take={take} tone={G.g1} seed={2} />
        {f > 86 ? <Sign x={1280} y={330} text="15.2 Billion" sub="$1 NOTES" /> : null}
      </g>
      {take > 0 ? <text x={1530} y={460} fontFamily={SCRIPT} fontSize={150} fill={G.white} stroke={G.ink} strokeWidth={14} paintOrder="stroke">!</text> : null}
    </g>
  );
};

const ITEMS = [
  {label: 'NOT PAPER', sub: 'cotton & linen'},
  {label: 'IT WEARS OUT', sub: 'every bill'},
  {label: '$100,000', sub: 'not yours to own'},
  {label: 'THE PENNY', sub: 'cost 3.7¢'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const Icon: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  if (i === 0) return <g>{new Array(5).fill(0).map((_, k) => <path key={k} d={`M-60 ${-40 + k * 20} q30 ${Math.sin(twos(f) / 4 + k) * 10} 60 0 t60 0`} stroke={G.ink} strokeWidth={6} fill="none" />)}</g>;
  if (i === 1) return <g><circle r={60} fill={G.white} stroke={G.ink} strokeWidth={7} /><path d={`M0 0 L0 -44 M0 0 L${Math.cos(twos(f) / 6) * 34} ${Math.sin(twos(f) / 6) * 34}`} stroke={G.ink} strokeWidth={7} strokeLinecap="round" /></g>;
  if (i === 2) return <g><rect x={-80} y={-40} width={160} height={80} rx={8} fill={G.white} stroke={G.ink} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={DECO} fontSize={34} fill={G.ink}>100,000</text></g>;
  return <g><circle r={62} fill={G.g3} stroke={G.ink} strokeWidth={7} /><text y={22} textAnchor="middle" fontFamily={SCRIPT} fontSize={66} fill={G.white} stroke={G.ink} strokeWidth={6} paintOrder="stroke">1¢</text></g>;
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const active = topicAt(f);
  const mouth = active >= 0 && f - STARTS[active] < 14 ? 1 : 0.2;
  const br = breathe(f, 0.04);
  return (
    <g>
      <Room wall={G.g3} floorA={G.g2} floorB={G.g5} />
      <text x={960} y={140} textAnchor="middle" fontFamily={SCRIPT} fontSize={96} fill={G.white} stroke={G.ink} strokeWidth={14} paintOrder="stroke">
        What's in the Wallet?
      </text>
      {/* the wallet, a character */}
      <g transform={`translate(960 760) scale(${2 - br} ${br})`}>
        <rect x={-230} y={-150} width={460} height={260} rx={40} fill={G.g4} stroke={G.ink} strokeWidth={8} />
        <path d={`M-230 -40 Q0 ${-40 + mouth * 90} 230 -40`} stroke={G.ink} strokeWidth={8} fill={mouth > 0.5 ? G.ink : 'none'} />
        <rect x={150} y={-150} width={60} height={260} fill={G.g5} />
        <PieEye x={-70} y={-90} s={1.1} blink={twos(f) % 120 < 4} />
        <PieEye x={10} y={-90} s={1.1} blink={twos(f) % 120 < 4} />
        <Hose a={[-230, 20]} b={[-330, -40]} bend={-30} />
        <Glove x={-336} y={-48} rot={150} />
        <Hose a={[230, 20]} b={[330, -40]} bend={30} />
        <Glove x={336} y={-48} rot={-150} />
      </g>
      {ITEMS.map((it, i) => {
        if (f < STARTS[i]) return null;
        const t = interpolate(f, [STARTS[i], STARTS[i] + 16], [0, 1], cl);
        const hop = Math.sin(t * Math.PI) * -220;
        const tx = lerp(960, 420 + i * 360, t);
        const ty = lerp(700, 430, t) + hop * (1 - t);
        const on = active === i;
        const b = breathe(f + i * 4, on ? 0.07 : 0.03);
        return (
          <g key={i} transform={`translate(${tx} ${ty}) scale(${(2 - b) * (on ? 1.05 : 0.9)} ${b * (on ? 1.05 : 0.9)})`}>
            <circle r={130} fill={G.white} stroke={G.ink} strokeWidth={8} />
            <circle r={112} fill="none" stroke={G.g3} strokeWidth={3} strokeDasharray="3 9" />
            <g transform="translate(0 -20) scale(0.8)">
              <Icon i={i} />
            </g>
            <text y={68} textAnchor="middle" fontFamily={DECO} fontSize={23} fill={G.ink}>{it.label}</text>
            <text y={96} textAnchor="middle" fontFamily={FELL} fontSize={19} fill={G.g5}>{it.sub}</text>
          </g>
        );
      })}
    </g>
  );
};

export const StyleRubberHose: React.FC = () => {
  const f = useCurrentFrame();
  // iris out / in around the scene change
  const iris = f < T.weird ? interpolate(f, [T.weird - 12, T.weird], [1, 0], {...cl, easing: Easing.in(Easing.cubic)}) : interpolate(f, [T.weird, T.weird + 12], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const weave = {x: (random(`wx${twos(f)}`) - 0.5) * 2.4, y: (random(`wy${twos(f)}`) - 0.5) * 2.4 + (f % 97 === 0 ? 6 : 0)};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${weave.x}px, ${weave.y}px)`, filter: 'grayscale(1) contrast(1.12)'}}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs>
            <filter id="wash">
              <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed="2" />
              <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0.5 0" />
            </filter>
            <clipPath id="iris">
              <circle cx={960} cy={540} r={iris * 1250} />
            </clipPath>
            <clipPath id="gate">
              <rect x={GX} y={0} width={1440} height={1080} rx={28} />
            </clipPath>
          </defs>
          <g clipPath="url(#gate)">
            <rect x={GX} y={0} width={1440} height={1080} fill={G.ink} />
            <g clipPath="url(#iris)">{f < T.weird ? <SceneA /> : <SceneB />}</g>
          </g>
        </svg>
        <TitleCard />
        <FilmDamage />
      </AbsoluteFill>
      <SampleAudio
        sfx={[
          {at: 6, file: 'archive/whoosh', volume: 0.3},
          {at: 24, file: 'archive/whoosh', volume: 0.3},
          {at: 80, file: 'pop', volume: 0.35},
          {at: T.again, file: 'ding', volume: 0.4},
          {at: T.weird - 12, file: 'archive/whoosh', volume: 0.35},
          {at: T.paper, file: 'pop', volume: 0.35},
          {at: T.life, file: 'pop', volume: 0.35},
          {at: T.gold, file: 'pop', volume: 0.35},
          {at: T.coin, file: 'pop', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
