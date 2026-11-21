import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadOleo} from '@remotion/google-fonts/OleoScript';
import {loadFont as loadSlab} from '@remotion/google-fonts/AlfaSlabOne';
import {loadFont as loadJost} from '@remotion/google-fonts/Jost';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Mid-century Toon" sample: 1950s flat colour, limited animation. Every fill is a cel printed a few
 * pixels off its broken ink line, a presenter whose body holds still while the hands work, colour-block rooms.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code and characters here are original.
 */

const {fontFamily: SCRIPT} = loadOleo('normal', {weights: ['700'], subsets: ['latin']});
const {fontFamily: SLAB} = loadSlab('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: SANS} = loadJost('normal', {weights: ['500', '600'], subsets: ['latin']});

const C = {
  paper: '#F3E8D0',
  ink: '#2B2320',
  coral: '#E5735A',
  mustard: '#E0B23E',
  teal: '#3E9E98',
  powder: '#A9CBD6',
  money: '#86B07A', // the "product": money keeps this one colour all film
  skin: '#F1C9A4',
};

const backPop = Easing.bezier(0.34, 1.8, 0.64, 1);
const twos = (f: number) => Math.floor(f / 2);

/** Off-register cel: fill offset down-right (jitters on twos), then a breathing, broken ink line. */
const Cel: React.FC<{d: string; fill: string; w?: number; seed?: number; noLine?: boolean}> = ({d, fill, w = 4, seed = 0, noLine}) => {
  const f = useCurrentFrame();
  const k = twos(f);
  const jx = 5 + (random(`jx${k}-${seed}`) - 0.5) * 3;
  const jy = 4 + (random(`jy${k}-${seed}`) - 0.5) * 3;
  const dash = `${140 + random(`da${k}-${seed}`) * 60} ${10 + random(`db${seed}`) * 12} ${50 + random(`dc${seed}`) * 30} ${8}`;
  return (
    <>
      <path d={d} fill={fill} transform={`translate(${jx} ${jy})`} />
      {noLine ? null : <path d={d} fill="none" stroke={C.ink} strokeWidth={w * (0.85 + random(`dw${k}-${seed}`) * 0.3)} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />}
    </>
  );
};

const circleD = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** 4-point atomic sparkle. */
const Sparkle: React.FC<{x: number; y: number; s: number; color: string}> = ({x, y, s, color}) => (
  <path d={`M${x} ${y - 30 * s} Q${x + 4 * s} ${y - 4 * s} ${x + 30 * s} ${y} Q${x + 4 * s} ${y + 4 * s} ${x} ${y + 30 * s} Q${x - 4 * s} ${y + 4 * s} ${x - 30 * s} ${y} Q${x - 4 * s} ${y - 4 * s} ${x} ${y - 30 * s} Z`} fill={color} />
);

const Starburst: React.FC<{x: number; y: number; r: number; color: string; seed: number}> = ({x, y, r, color, seed}) => {
  const pts = new Array(28).fill(0).map((_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const rr = i % 2 ? r * 0.78 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  });
  return <Cel d={`M${pts.join(' L')} Z`} fill={color} seed={seed} w={3} />;
};

/* ---------- the presenter: held body, moving hands, eyes and mouth ---------- */

const Presenter: React.FC<{x: number; point: number; talking: boolean; flip?: boolean}> = ({x, point, talking, flip}) => {
  const f = useCurrentFrame();
  const k = twos(f);
  const mouthOpen = talking && k % 3 !== 0;
  const blink = k % 50 < 2;
  const armRot = lerp(70, -28, point);
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      {/* legs */}
      <Cel d="M-40 930 L-46 1080 L-10 1080 L-6 930 Z M14 930 L18 1080 L52 1080 L46 930 Z" fill={C.ink} seed={1} w={3} />
      {/* suit */}
      <Cel d="M-90 640 Q0 600 90 640 L110 940 L-110 940 Z" fill={C.teal} seed={2} />
      <Cel d="M-20 640 L0 720 L20 640 Z" fill={C.paper} seed={3} w={3} />
      {/* idle arm */}
      <Cel d="M-80 660 Q-120 760 -96 860" fill="none" seed={4} w={14} />
      <Cel d={circleD(-96, 872, 22)} fill={C.paper} seed={5} w={3} />
      {/* pointing arm (the only moving part of the body) */}
      <g transform={`rotate(${armRot} 80 660)`}>
        <Cel d="M80 660 L250 660" fill="none" seed={6} w={14} />
        <Cel d="M240 640 Q275 636 300 650 L330 650 Q338 660 330 668 L270 672 Q244 676 240 660 Z" fill={C.paper} seed={7} w={3} />
      </g>
      {/* egg head with the nose part of the outline */}
      <Cel d="M-70 470 Q-80 380 -10 360 Q70 350 80 440 Q86 470 112 486 Q90 500 80 510 Q70 590 0 600 Q-66 596 -70 470 Z" fill={C.skin} seed={8} />
      <Cel d="M-74 450 Q-60 340 40 350 Q90 360 84 420 Q20 380 -74 450 Z" fill={C.ink} seed={9} w={2} />
      <ellipse cx={40} cy={blink ? 470 : 466} rx={8} ry={blink ? 2 : 11} fill={C.ink} />
      {mouthOpen ? <ellipse cx={46} cy={548} rx={18} ry={12} fill={C.ink} /> : <path d="M28 548 Q46 556 64 546" stroke={C.ink} strokeWidth={4} fill="none" />}
    </g>
  );
};

/** Medallion: a big disc with a slab numeral on an offset plate. */
const Medallion: React.FC<{x: number; y: number; at: number; r: number; color: string; big: string; small: string; seed: number}> = ({x, y, at, r, color, big, small, seed}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 8], [0, 1], {...cl, easing: backPop});
  if (t <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${t})`}>
      <path d={circleD(10, 12, r)} fill={C.ink} opacity={0.18} />
      <Cel d={circleD(0, 0, r)} fill={color} seed={seed} />
      <Cel d={circleD(0, 0, r - 22)} fill="none" seed={seed + 1} w={2} />
      <text x={6} y={18} textAnchor="middle" fontFamily={SLAB} fontSize={r * 0.5} fill={C.paper}>{big}</text>
      <text x={0} y={12} textAnchor="middle" fontFamily={SLAB} fontSize={r * 0.5} fill={C.ink}>{big}</text>
      <text x={0} y={r * 0.5} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={r * 0.17} letterSpacing={3} fill={C.ink}>{small}</text>
    </g>
  );
};

/** Detail tag: a paper card with a star bullet. */
const Tag: React.FC<{x: number; y: number; at: number; text: string; seed: number}> = ({x, y, at, text, seed}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 7], [0, 1], {...cl, easing: backPop});
  if (t <= 0) return null;
  const w = text.length * 19 + 90;
  return (
    <g transform={`translate(${x} ${y}) scale(${t}) rotate(-3)`}>
      <Cel d={`M0 0 H${w} V70 H0 Z`} fill={C.paper} seed={seed} w={3} />
      <Sparkle x={36} y={35} s={0.6} color={C.coral} />
      <text x={66} y={46} fontFamily={SANS} fontWeight={600} fontSize={32} fill={C.ink}>{text}</text>
    </g>
  );
};

/* ---------- scenes ---------- */

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const point = interpolate(f, [16, 22, T.again - 4, T.again + 2, T.never, T.never + 6], [0, 1, 1, 0.4, 0.4, 1], cl);
  const write = interpolate(f, [2, 30], [0, 100], cl);
  return (
    <g>
      <rect width={1920} height={1080} fill={C.powder} />
      <rect y={820} width={1920} height={260} fill={C.teal} opacity={0.55} />
      {/* horizon line with gaps */}
      <path d="M0 820 H520 M560 820 H1300 M1340 820 H1920" stroke={C.ink} strokeWidth={4} />
      <Presenter x={300} point={point} talking={f % 60 < 50} />
      <g style={{clipPath: `inset(0 ${100 - write}% 0 0)`}}>
        <text x={560} y={150} fontFamily={SCRIPT} fontWeight={700} fontSize={92} fill={C.coral}>Did you know?</text>
      </g>
      <Starburst x={900} y={480} r={240} color={C.mustard} seed={20} />
      <Medallion x={900} y={480} at={18} r={190} color={C.money} big="19.9B" small="$100 NOTES" seed={30} />
      <Medallion x={1450} y={560} at={40} r={150} color={C.paper} big="15.2B" small="$1 NOTES" seed={40} />
      {f >= T.again ? (
        <>
          <Sparkle x={680} y={300} s={interpolate(f, [T.again, T.again + 6], [0, 1.4], cl)} color={C.coral} />
          <Sparkle x={1120} y={280} s={interpolate(f, [T.again + 3, T.again + 9], [0, 1], cl)} color={C.paper} />
        </>
      ) : null}
      <Tag x={1180} y={240} at={T.again + 4} text="4.7 billion more!" seed={50} />
      <Tag x={1240} y={760} at={T.never + 4} text="Seen one lately?" seed={60} />
      <text x={1880} y={1000} textAnchor="end" fontFamily={SANS} fontWeight={500} fontSize={22} fill={C.ink}>Source: Federal Reserve, end of 2025</text>
    </g>
  );
};

const FACTS = [
  {title: 'Cash isn’t paper', detail: '75% cotton, 25% linen', ground: C.mustard, disc: C.paper},
  {title: 'Bills wear out', detail: 'Each one has a lifespan', ground: C.coral, disc: C.paper},
  {title: 'The $100,000 bill', detail: 'You may not own one', ground: '#D9BE8C', disc: C.coral},
  {title: 'Goodbye, penny', detail: 'Cost 3.7¢ to make 1¢', ground: C.powder, disc: C.coral},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const FactIcon: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  if (i === 0) return <g>{new Array(5).fill(0).map((_, k) => <Cel key={k} d={`M-90 ${-60 + k * 30} Q0 ${-75 + k * 30} 90 ${-60 + k * 30}`} fill="none" seed={100 + k} w={7} />)}</g>;
  if (i === 1) return <g><Cel d={circleD(0, 0, 90)} fill={C.paper} seed={110} /><Cel d={`M0 0 L0 -64 M0 0 L${Math.cos(twos(f) / 3) * 50} ${Math.sin(twos(f) / 3) * 50}`} fill="none" seed={111} w={8} /></g>;
  if (i === 2) return <g><Cel d="M-130 -60 H130 V60 H-130 Z" fill={C.money} seed={120} /><text y={18} textAnchor="middle" fontFamily={SLAB} fontSize={50} fill={C.ink}>100,000</text></g>;
  return <g><Cel d={circleD(0, 0, 90)} fill="#C98A5A" seed={130} /><text y={30} textAnchor="middle" fontFamily={SLAB} fontSize={90} fill={C.ink}>1¢</text></g>;
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.max(0, topicAt(f));
  const fact = FACTS[a];
  const start = f < T.paper ? T.weird : STARTS[a];
  const slide = interpolate(twos(f - start), [0, 5], [-700, 0], {...cl, easing: Easing.out(Easing.cubic)});
  const wipe = interpolate(f, [start, start + 8], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const prevGround = a > 0 ? FACTS[a - 1].ground : C.powder;
  return (
    <g>
      <rect width={1920} height={1080} fill={prevGround} />
      <rect width={1920 * wipe} height={1080} fill={f < T.paper ? C.powder : fact.ground} />
      <rect y={830} width={1920} height={250} fill={C.ink} opacity={0.12} />
      <path d="M0 830 H700 M740 830 H1920" stroke={C.ink} strokeWidth={4} />
      <Presenter x={1640} point={interpolate(f - start, [4, 10], [0, 1], cl)} talking={f % 60 < 50} flip />
      {f < T.paper ? (
        <text x={140} y={300} fontFamily={SCRIPT} fontWeight={700} fontSize={110} fill={C.coral}>Even weirder…</text>
      ) : (
        <>
          {/* step header */}
          <g transform={`translate(${slide} 0)`}>
            <Cel d={circleD(170, 170, 62)} fill={C.ink} seed={200 + a} />
            <text x={170} y={194} textAnchor="middle" fontFamily={SLAB} fontSize={64} fill={C.paper}>{a + 1}</text>
            <text x={260} y={128} fontFamily={SANS} fontWeight={600} fontSize={24} letterSpacing={6} fill={C.ink}>FACT {a + 1} OF 4</text>
            <Cel d={`M252 146 H${270 + fact.title.length * 40} V216 H252 Z`} fill={C.paper} seed={210 + a} w={3} />
            <text x={272} y={200} fontFamily={SLAB} fontSize={56} fill={C.ink}>{fact.title}</text>
          </g>
          <g transform={`translate(720 540) scale(${interpolate(f, [start + 4, start + 12], [0, 1], {...cl, easing: backPop})})`}>
            <Starburst x={0} y={0} r={250} color={fact.disc} seed={220 + a} />
            <FactIcon i={a} />
          </g>
          <Tag x={1000} y={720} at={start + 14} text={fact.detail} seed={230 + a} />
        </>
      )}
    </g>
  );
};

const CaptionCard: React.FC = () => {
  const {page} = useCaptionPage();
  const f = useCurrentFrame();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${5 + (twos(f) % 3)}px, 5px)`, background: C.mustard, borderRadius: 26}} />
        <div style={{position: 'relative', border: `3px solid ${C.ink}`, borderRadius: 26, padding: '12px 64px', fontFamily: SANS, fontWeight: 500, fontSize: 40, color: C.ink, background: 'rgba(243,232,208,0.9)'}}>
          <span style={{position: 'absolute', left: 18, top: '50%', transform: `translateY(-50%) rotate(${twos(f) * 9}deg)`, color: C.coral, fontSize: 30}}>✦</span>
          {text}
          <span style={{position: 'absolute', right: 18, top: '50%', transform: `translateY(-50%) rotate(${-twos(f) * 9}deg)`, color: C.coral, fontSize: 30}}>✦</span>
        </div>
      </div>
    </div>
  );
};

export const StyleMidcentury: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {f < T.weird ? <SceneA /> : <SceneB />}
      </svg>
      {/* print grain + warm vignette */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
        <defs>
          <filter id="mcgrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" />
            <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 0.78  0 0 0 0 0.66  0 0 0 0.25 0" />
          </filter>
          <radialGradient id="mcvig" r="75%">
            <stop offset="60%" stopColor="#fff" />
            <stop offset="100%" stopColor="#D8C3A0" />
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" filter="url(#mcgrain)" />
        <rect width="1920" height="1080" fill="url(#mcvig)" />
      </svg>
      <CaptionCard />
      <SampleAudio
        sfx={[
          {at: 18, file: 'pop', volume: 0.4},
          {at: 40, file: 'pop', volume: 0.35},
          {at: T.again, file: 'ding', volume: 0.35},
          {at: T.never + 4, file: 'pop', volume: 0.3},
          {at: T.weird, file: 'whoosh', volume: 0.3},
          {at: T.paper, file: 'whoosh', volume: 0.3},
          {at: T.life, file: 'whoosh', volume: 0.3},
          {at: T.gold, file: 'whoosh', volume: 0.3},
          {at: T.coin, file: 'whoosh', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
