import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadKalam} from '@remotion/google-fonts/Kalam';
import {loadFont as loadPatrick} from '@remotion/google-fonts/PatrickHand';
import {SampleAudio, T, cl, lerp} from './common';
import {useCaptionPage} from './common';

/**
 * "Sketchnote" sample: one page of visual notes on dot-grid paper, drawn while you watch. A black fineliner,
 * a grey marker in three strengths, and one yellow marker for the thing that matters. The camera rides the
 * pen and ends by pulling back until the page reads as a poster.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: BOLD} = loadKalam('normal', {weights: ['700'], subsets: ['latin']});
const {fontFamily: THIN} = loadPatrick('normal', {weights: ['400'], subsets: ['latin']});

const C = {
  paper: '#FBFAF6',
  dot: '#D9D4C8',
  ink: '#1E1E22',
  note: '#5B5852',
  g1: 'rgba(100,100,110,0.16)',
  g2: 'rgba(80,80,92,0.28)',
  g3: 'rgba(52,52,64,0.45)',
  yellow: 'rgba(255,205,40,0.80)',
  yellowD: '#F5AA00',
};

const PAGE_W = 2600;
const PAGE_H = 1500;

/* ---------- tools ---------- */

/** Fineliner: drawn along its path at pen speed, twice (a second thinner, lighter, wobblier pass). */
const Pen: React.FC<{d: string; at: number; dur?: number; w?: number; color?: string}> = ({d, at, dur = 12, w = 3.2, color = C.ink}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], {...cl, easing: Easing.inOut(Easing.sin)});
  if (p <= 0) return null;
  return (
    <g filter="url(#boil)">
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} />
      <path d={d} fill="none" stroke={color} strokeWidth={w * 0.6} strokeLinecap="round" opacity={0.5} pathLength={1} strokeDasharray={`${p} 1.01`} transform="translate(1.2 0.8)" />
    </g>
  );
};

/** Marker: broad translucent strokes at one angle, clipped to the shape, laid one by one (multiply). */
const Marker: React.FC<{id: string; d: string; box: [number, number, number, number]; at: number; color: string; dur?: number; angle?: number}> = ({id, d, box, at, color, dur = 14, angle = -20}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const [x, y, w, h] = box;
  const txAll = Math.abs(Math.tan((angle * Math.PI) / 180) * (h + 80));
  const n = Math.max(2, Math.ceil((w + txAll + 40) / 34));
  const shown = interpolate(f, [at, at + dur], [0, n], cl);
  return (
    <g style={{mixBlendMode: 'multiply'}}>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {new Array(Math.ceil(shown)).fill(0).map((_, i) => {
          const sx = x + i * 34 - 20;
          const part = Math.min(1, shown - i);
          const tx = Math.tan((angle * Math.PI) / 180) * (h + 80);
          const ex = lerp(sx, sx + tx, part);
          const ey = lerp(y + h + 40, y - 40, part);
          const bow = 8 + random(`${id}${i}`) * 10;
          return <path key={i} d={`M${sx} ${y + h + 40} Q${(sx + ex) / 2 + bow} ${(y + h + 40 + ey) / 2} ${ex} ${ey}`} stroke={color} strokeWidth={44} fill="none" strokeLinecap="butt" />;
        })}
      </g>
    </g>
  );
};

/** Hand lettering revealed as it is written. */
const Hand: React.FC<{x: number; y: number; at: number; text: string; size: number; bold?: boolean; color?: string; anchor?: 'start' | 'middle'}> = ({x, y, at, text, size, bold, color, anchor = 'start'}) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at, at + text.length * (bold ? 1.6 : 1.1)], [0, text.length], cl));
  if (n <= 0) return null;
  return (
    <g filter="url(#boil)">
      <text x={x} y={y} fontFamily={bold ? BOLD : THIN} fontWeight={bold ? 700 : 400} fontSize={size} fill={color ?? (bold ? C.ink : C.note)} textAnchor={anchor}>
        {text.slice(0, n)}
      </text>
    </g>
  );
};

const box = (x: number, y: number, w: number, h: number, r = 18) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;

/** Numbered banner: outline, paper fill, yellow marker, then the title. */
const Banner: React.FC<{x: number; y: number; w: number; n: string; title: string; at: number}> = ({x, y, w, n, title, at}) => {
  const f = useCurrentFrame();
  const d = `M${x} ${y} H${x + w} L${x + w - 30} ${y + 50} L${x + w} ${y + 100} H${x} Z`;
  return (
    <g>
      {f >= at ? <path d={`M${x + 12} ${y + 12} H${x + w + 12} L${x + w - 18} ${y + 62} L${x + w + 12} ${y + 112} H${x + 12} Z`} fill={C.g2} opacity={interpolate(f, [at + 10, at + 16], [0, 1], cl)} /> : null}
      {f >= at + 6 ? <path d={d} fill={C.paper} /> : null}
      <Marker id={`bn${at}`} d={d} box={[x, y, w, 100]} at={at + 8} color={C.yellow} dur={14} />
      <Pen d={d} at={at} dur={12} />
      <circle cx={x + 55} cy={y + 50} r={34} fill={C.paper} opacity={f > at + 10 ? 1 : 0} />
      <Pen d={`M${x + 21} ${y + 50} a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0`} at={at + 10} dur={8} />
      <Hand x={x + 55} y={y + 66} at={at + 16} text={n} size={46} bold anchor="middle" />
      <Hand x={x + 110} y={y + 68} at={at + 18} text={title} size={54} bold />
    </g>
  );
};

/** A stack of notes drawn as a box with notes inside, shaded with grey marker. */
const Stack: React.FC<{x: number; base: number; h: number; at: number; hi?: boolean}> = ({x, base, h, at, hi}) => {
  const d = box(x, base - h, 220, h, 10);
  return (
    <g>
      <Marker id={`st${at}s`} d={box(x + 10, base - h + 10, 220, h, 10)} box={[x + 10, base - h + 10, 220, h]} at={at + 12} color={C.g2} dur={8} />
      <path d={d} fill={C.paper} />
      <Marker id={`st${at}`} d={d} box={[x, base - h, 220, h]} at={at + 10} color={hi ? C.yellow : C.g1} dur={14} />
      <Pen d={d} at={at} dur={14} />
      {new Array(Math.floor(h / 40)).fill(0).map((_, i) => (
        <Pen key={i} d={`M${x + 14} ${base - 20 - i * 40} H${x + 206}`} at={at + 14 + i * 0.8} dur={4} w={2} color={C.note} />
      ))}
    </g>
  );
};

const Card: React.FC<{x: number; y: number; at: number; title: string; note: string; icon: React.ReactNode; loop?: boolean}> = ({x, y, at, title, note, icon, loop}) => {
  const d = box(x, y, 500, 420, 24);
  return (
    <g>
      <Marker id={`cd${at}s`} d={box(x + 10, y + 10, 500, 420, 24)} box={[x + 10, y + 10, 500, 420]} at={at + 8} color={C.g1} dur={8} />
      <path d={d} fill={C.paper} />
      <Pen d={d} at={at} dur={14} />
      <g>{icon}</g>
      <Hand x={x + 250} y={y + 330} at={at + 20} text={title} size={50} bold anchor="middle" />
      <Hand x={x + 250} y={y + 385} at={at + 30} text={note} size={36} anchor="middle" />
      {loop ? <Pen d={`M${x + 120} ${y + 300} Q${x + 250} ${y + 250} ${x + 390} ${y + 300} Q${x + 420} ${y + 350} ${x + 250} ${y + 352} Q${x + 80} ${y + 350} ${x + 130} ${y + 296}`} at={at + 44} dur={10} color={C.yellowD} w={5} /> : null}
    </g>
  );
};

const STARTS = [T.paper, T.life, T.gold, T.coin];

const Page: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      
      {new Array(Math.ceil(PAGE_W / 26) + 60).fill(0).map((_, i) =>
        new Array(Math.ceil(PAGE_H / 26) + 40).fill(0).map((__, j) => <circle key={`${i}-${j}`} cx={i * 26 + 13 - 780} cy={j * 26 + 13 - 520} r={1.3} fill={C.dot} />),
      )}
      {/* section 1 */}
      <Banner x={100} y={100} w={980} n="1" title="More $100s than $1s" at={2} />
      <Stack x={220} base={760} h={19.9 * 20} at={22} hi />
      <Stack x={620} base={760} h={15.2 * 20} at={34} />
      <Pen d="M160 760 H920" at={20} dur={10} w={3.6} />
      <Hand x={330} y={820} at={44} text="$100 notes" size={38} anchor="middle" />
      <Hand x={730} y={820} at={50} text="$1 notes" size={38} anchor="middle" />
      <Marker id="sw1" d="M250 300 H430 V350 H250 Z" box={[250, 300, 180, 50]} at={56} color={C.yellow} dur={8} angle={-60} />
      <Hand x={340} y={340} at={56} text="19.9 B" size={56} bold anchor="middle" />
      <Hand x={730} y={420} at={64} text="15.2 B" size={56} bold anchor="middle" />
      <Hand x={160} y={880} at={70} text="(Federal Reserve, end of 2025)" size={28} />
      {/* read that again: a loop + fat arrow */}
      <Pen d="M240 340 Q340 270 450 320 Q480 370 340 372 Q220 370 250 320" at={T.again} dur={12} w={5} color={C.yellowD} />
      <g>
        {f >= T.again + 8 ? <path d="M870 300 Q990 220 1060 330 L1090 310 L1080 380 L1015 360 L1040 345 Q990 270 890 330 Z" fill={C.paper} /> : null}
        <Marker id="ar1" d="M870 300 Q990 220 1060 330 L1090 310 L1080 380 L1015 360 L1040 345 Q990 270 890 330 Z" box={[870, 220, 220, 160]} at={T.again + 12} color={C.yellow} dur={8} />
        <Pen d="M870 300 Q990 220 1060 330 L1090 310 L1080 380 L1015 360 L1040 345 Q990 270 890 330 Z" at={T.again + 4} dur={10} />
        <Hand x={950} y={460} at={T.again + 16} text="+4.7 billion!" size={48} bold />
      </g>
      {/* the bill you never touch: a doodle wallet with a thought */}
      <g>
        <Marker id="wl" d={box(960, 600, 200, 130, 20)} box={[960, 600, 200, 130]} at={T.never + 10} color={C.g2} dur={8} />
        <Pen d={box(960, 600, 200, 130, 20)} at={T.never} dur={10} />
        <Pen d="M1010 650 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M1090 650 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M1030 690 Q1056 676 1082 690" at={T.never + 8} dur={8} w={3} />
        <Pen d={box(1080, 470, 230, 90, 40)} at={T.never + 12} dur={10} />
        <Pen d="M1110 560 L1090 600" at={T.never + 20} dur={4} />
        <Hand x={1195} y={528} at={T.never + 22} text="seen one?" size={40} anchor="middle" />
      </g>
      {/* link to section 2 */}
      <Pen d="M1180 230 Q1290 160 1380 200" at={T.weird} dur={10} w={4} />
      <Pen d="M1360 180 L1384 202 L1356 222" at={T.weird + 8} dur={4} w={4} />
      {/* section 2 */}
      <Banner x={1400} y={100} w={1060} n="2" title="Even weirder wallet stuff" at={T.weird + 6} />
      <Card
        x={1400}
        y={280}
        at={STARTS[0]}
        title="NOT PAPER"
        note="75% cotton + 25% linen"
        icon={new Array(5).fill(0).map((_, k) => (
          <Pen key={k} d={`M${1520} ${340 + k * 36} Q1650 ${320 + k * 36} 1780 ${340 + k * 36}`} at={STARTS[0] + 8 + k} dur={6} w={4} />
        ))}
      />
      <Card
        x={1950}
        y={280}
        at={STARTS[1]}
        title="IT EXPIRES"
        note="every bill wears out"
        icon={
          <>
            <Marker id="hg" d="M2160 440 L2200 400 L2240 440 L2250 480 H2150 Z" box={[2150, 400, 100, 80]} at={STARTS[1] + 16} color={C.yellow} dur={6} />
            <Pen d="M2130 320 H2270 L2210 400 L2270 480 H2130 L2190 400 Z" at={STARTS[1] + 6} dur={12} w={4} />
          </>
        }
      />
      <Card
        x={1400}
        y={760}
        at={STARTS[2]}
        title="$100,000 BILL"
        note="you can't own one"
        icon={
          <>
            <Marker id="bk" d={box(1540, 810, 220, 120, 10)} box={[1540, 810, 220, 120]} at={STARTS[2] + 14} color={C.g1} dur={8} />
            <Pen d={box(1540, 810, 220, 120, 10)} at={STARTS[2] + 6} dur={10} w={4} />
            <Hand x={1650} y={885} at={STARTS[2] + 14} text="100,000" size={44} bold anchor="middle" />
            <Pen d={`${box(1740, 900, 60, 50, 8)} M1752 900 V885 Q1770 860 1788 885 V900`} at={STARTS[2] + 20} dur={8} w={4} />
          </>
        }
      />
      <Card
        x={1950}
        y={760}
        at={STARTS[3]}
        loop
        title="PENNY: STOPPED"
        note="cost 3.7¢ to make 1¢"
        icon={
          <>
            <Marker id="pn" d="M2140 870 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0" box={[2140, 810, 120, 120]} at={STARTS[3] + 12} color={C.g2} dur={8} />
            <Pen d="M2140 870 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0" at={STARTS[3] + 6} dur={10} w={4} />
            <Hand x={2200} y={890} at={STARTS[3] + 14} text="1¢" size={56} bold anchor="middle" />
            <Pen d="M2120 950 L2280 790" at={STARTS[3] + 30} dur={6} w={6} color={C.yellowD} />
          </>
        }
      />
    </g>
  );
};

/* ---------- camera that rides the pen ---------- */

type Cam = [number, number, number, number]; // frame, cx, cy, zoom
const CAM: Cam[] = [
  [0, 620, 260, 1.35],
  [40, 560, 470, 1.15],
  [T.again, 680, 430, 1.1],
  [T.never + 4, 860, 500, 1.1],
  [T.weird - 4, 900, 450, 1.05],
  [T.weird + 26, 1930, 330, 1.05],
  [T.paper + 4, 1650, 470, 1.35],
  [T.life + 4, 2200, 470, 1.35],
  [T.gold + 4, 1650, 960, 1.35],
  [T.coin + 4, 2200, 960, 1.35],
  [T.coin + 70, 2200, 960, 1.3],
  [T.end, 1300, 760, 0.72],
];
const camAt = (f: number) => {
  const o = {...cl, easing: Easing.inOut(Easing.cubic)};
  const fs = CAM.map((c) => c[0]);
  return [1, 2, 3].map((k) => interpolate(f, fs, CAM.map((c) => c[k]), o));
};

const Slip: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  const t = interpolate(ms - page.startMs, [0, 200], [0, 1], cl);
  return (
    <div style={{position: 'absolute', bottom: 34, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: t, transform: `translateY(${(1 - t) * 6}px)`}}>
      <div style={{position: 'relative', background: C.paper, boxShadow: '4px 6px 0 rgba(52,52,64,0.25)', padding: '10px 36px', fontFamily: THIN, fontSize: 40, color: C.ink, border: '1px solid #E3DED2'}}>
        <div style={{position: 'absolute', left: -18, top: -12, width: 90, height: 26, background: 'rgba(150,150,160,0.45)', transform: 'rotate(-18deg)'}} />
        {text}
      </div>
    </div>
  );
};

export const StyleSketchnote: React.FC = () => {
  const f = useCurrentFrame();
  const [cx, cy, z] = camAt(f);
  return (
    <AbsoluteFill style={{background: '#EDEAE2', overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="boil">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed={Math.floor(f / 2) % 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
          </filter>
        </defs>
        <g transform={`translate(${960 - cx * z} ${540 - cy * z}) scale(${z})`}>
          <rect x={-2000} y={-2000} width={PAGE_W + 4000} height={PAGE_H + 4000} fill={C.paper} />
          <Page />
        </g>
      </svg>
      <Slip />
      <SampleAudio
        sfx={[
          {at: 2, file: 'archive/paper', volume: 0.25},
          {at: T.again, file: 'pop', volume: 0.3},
          {at: T.weird, file: 'archive/whoosh', volume: 0.3},
          ...STARTS.map((s) => ({at: s, file: 'archive/paper', volume: 0.25})),
          {at: T.coin + 70, file: 'archive/whoosh', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};

