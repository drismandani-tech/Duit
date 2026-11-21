import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadHand} from '@remotion/google-fonts/ArchitectsDaughter';
import {loadFont as loadTech} from '@remotion/google-fonts/B612';
import {SampleAudio, T, cl, lerp, useCaptionPage} from './common';

/**
 * "Blueprint" sample: the hook drawn as an engineering sheet. White line work on Prussian blue, drawn in
 * drafting order, a camera that reads the drawing, notes as subtitles, and one red stamp used exactly once.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: HAND} = loadHand('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: TECH} = loadTech('normal', {weights: ['400', '700'], subsets: ['latin']});

const C = {
  table: '#0D1116',
  blueA: '#18336B',
  blueB: '#2A58A6',
  line: '#E7F0F9',
  red: '#D8362B',
};

type P = [number, number];

/* ---------- camera ---------- */

type Cam = {x: number; y: number; z: number};
const KEYS: [number, Cam][] = [
  [0, {x: 1040, y: 800, z: 0.7}],
  [80, {x: 1040, y: 790, z: 0.74}],
  [T.again, {x: 900, y: 640, z: 1.0}],
  [T.never + 20, {x: 1040, y: 790, z: 0.76}],
  [T.weird - 6, {x: 1080, y: 790, z: 0.78}],
  [T.weird + 26, {x: 2560, y: 880, z: 0.74}],
  [T.coin + 10, {x: 2600, y: 890, z: 0.76}],
  [T.coin + 40, {x: 2860, y: 1180, z: 1.15}],
  [T.coin + 90, {x: 2860, y: 1180, z: 1.15}],
  [T.end, {x: 1720, y: 1040, z: 0.47}],
];
const camAt = (f: number): Cam => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [f0, a] = KEYS[i];
    const [f1, b] = KEYS[i + 1];
    if (f <= f1) {
      const t = interpolate(f, [f0, f1], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
      return {x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t)};
    }
  }
  return KEYS[KEYS.length - 1][1];
};

/* ---------- drawing primitives (drawn on by arc length, with a glowing nib) ---------- */

const Ctx = React.createContext({f: 0, z: 1});
const W = {outline: 3.2, detail: 2.0, thin: 1.25, hair: 0.9};

/** A polyline truncated to the fraction drawn between frames a and b. */
const Poly: React.FC<{pts: P[]; a: number; b: number; w?: number; closed?: boolean; dash?: string; nib?: boolean}> = ({pts, a, b, w = W.detail, closed, dash, nib = true}) => {
  const {f, z} = React.useContext(Ctx);
  const t = interpolate(f, [a, b], [0, 1], cl);
  if (t <= 0) return null;
  const all = closed ? [...pts, pts[0]] : pts;
  const lens = all.slice(1).map((p, i) => Math.hypot(p[0] - all[i][0], p[1] - all[i][1]));
  const total = lens.reduce((s, l) => s + l, 0);
  let left = total * t;
  const out: P[] = [all[0]];
  for (let i = 0; i < lens.length; i++) {
    if (left >= lens[i]) {
      out.push(all[i + 1]);
      left -= lens[i];
    } else {
      const k = left / lens[i];
      out.push([lerp(all[i][0], all[i + 1][0], k), lerp(all[i][1], all[i + 1][1], k)]);
      break;
    }
  }
  const head = out[out.length - 1];
  const sw = w * Math.pow(z, 0.65);
  return (
    <>
      <polyline points={out.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.line} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} vectorEffect="non-scaling-stroke" />
      {nib && t < 1 ? <circle cx={head[0]} cy={head[1]} r={7 / z} fill="#FFFFFF" filter="url(#nib)" /> : null}
    </>
  );
};

const rect = (x: number, y: number, w: number, h: number): P[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];
const circ = (cx: number, cy: number, r: number, n = 48): P[] => new Array(n).fill(0).map((_, i) => [cx + Math.cos((i / n) * Math.PI * 2 - Math.PI / 2) * r, cy + Math.sin((i / n) * Math.PI * 2 - Math.PI / 2) * r]);

/** Hand-lettered text, written on left to right. */
const Letter: React.FC<{x: number; y: number; at: number; text: string; size?: number; font?: string; anchor?: 'start' | 'middle' | 'end'; rot?: number; cps?: number}> = ({x, y, at, text, size = 34, font = HAND, anchor = 'start', rot = 0, cps = 1.4}) => {
  const {f} = React.useContext(Ctx);
  const n = Math.floor(interpolate(f, [at, at + text.length / cps], [0, text.length], cl));
  if (n <= 0) return null;
  return (
    <text x={x} y={y} fontFamily={font} fontSize={size} fill={C.line} textAnchor={anchor} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {anchor === 'start' ? text.slice(0, n) : n < text.length ? text.slice(0, n) : text}
    </text>
  );
};

/** Numbered balloon with a leader line. */
const Balloon: React.FC<{n: string; at: number; x: number; y: number; to: P}> = ({n, at, x, y, to}) => (
  <>
    <Poly pts={[[x, y + 34], to]} a={at} b={at + 8} w={W.thin} />
    <Poly pts={circ(x, y, 34, 32)} a={at + 6} b={at + 14} w={W.detail} closed nib={false} />
    <Letter x={x} y={y + 12} at={at + 12} text={n} size={36} font={TECH} anchor="middle" cps={2} />
  </>
);

/** Vertical dimension line with arrowheads and a rotated value. */
const DimV: React.FC<{x: number; y1: number; y2: number; at: number; label: string; side?: -1 | 1}> = ({x, y1, y2, at, label, side = -1}) => (
  <>
    <Poly pts={[[x - side * 70, y1], [x + side * 14, y1]]} a={at} b={at + 4} w={W.hair} nib={false} />
    <Poly pts={[[x - side * 70, y2], [x + side * 14, y2]]} a={at} b={at + 4} w={W.hair} nib={false} />
    <Poly pts={[[x, y1], [x, y2]]} a={at + 3} b={at + 18} w={W.thin} />
    <Poly pts={[[x - 10, y1 - 22], [x, y1], [x + 10, y1 - 22]]} a={at + 3} b={at + 6} w={W.thin} nib={false} />
    <Poly pts={[[x - 10, y2 + 22], [x, y2], [x + 10, y2 + 22]]} a={at + 16} b={at + 19} w={W.thin} nib={false} />
    <Letter x={x + side * 22} y={(y1 + y2) / 2} at={at + 18} text={label} size={40} font={TECH} anchor="middle" rot={-90} cps={2} />
  </>
);

/* ---------- FIG. 1: two stacks of notes ---------- */

const GROUND = 1250;
const DX = 90;
const DY = -60;

const Stack: React.FC<{x: number; w: number; h: number; at: number}> = ({x, w, h, at}) => {
  const top = GROUND - h;
  const layers = Math.floor(h / 26);
  return (
    <>
      {/* centre line first */}
      <Poly pts={[[x + w / 2, GROUND + 40], [x + w / 2, top - 120]]} a={at} b={at + 10} w={W.hair} dash="18 6 3 6" nib={false} />
      <Poly pts={rect(x, top, w, h)} a={at + 4} b={at + 22} w={W.outline} closed />
      <Poly pts={[[x, top], [x + DX, top + DY], [x + w + DX, top + DY], [x + w, top]]} a={at + 20} b={at + 28} w={W.outline} />
      <Poly pts={[[x + w + DX, top + DY], [x + w + DX, GROUND + DY], [x + w, GROUND]]} a={at + 26} b={at + 32} w={W.outline} />
      {/* the notes in the stack */}
      {new Array(layers).fill(0).map((_, i) => {
        const y = GROUND - (i + 1) * 26;
        return <Poly key={i} pts={[[x + 6, y], [x + w - 6, y], [x + w + DX - 6, y + DY]]} a={at + 26 + i * 0.7} b={at + 30 + i * 0.7} w={W.hair} nib={false} />;
      })}
      {/* note on top, seen in oblique */}
      <Poly pts={[[x + 40, top - 10], [x + DX + 40, top + DY + 4], [x + w + DX - 40, top + DY + 4], [x + w - 40, top - 10]]} a={at + 34} b={at + 42} w={W.thin} closed nib={false} />
    </>
  );
};

const Fig1: React.FC = () => {
  const {f} = React.useContext(Ctx);
  const hA = 830;
  const hB = Math.round((830 * 15.2) / 19.9);
  return (
    <g>
      <Letter x={160} y={190} at={2} text="FIG. 1  -  U.S. NOTES IN CIRCULATION" size={58} cps={2.2} />
      <Poly pts={[[160, 214], [1100, 214]]} a={14} b={24} w={W.detail} nib={false} />
      {/* ground line with hatching */}
      <Poly pts={[[220, GROUND], [1900, GROUND]]} a={4} b={16} w={W.outline} />
      {new Array(42).fill(0).map((_, i) => (
        <Poly key={i} pts={[[240 + i * 40, GROUND], [215 + i * 40, GROUND + 25]]} a={10 + i * 0.25} b={12 + i * 0.25} w={W.hair} nib={false} />
      ))}
      <Stack x={420} w={460} h={hA} at={10} />
      <Stack x={1250} w={460} h={hB} at={30} />
      <DimV x={330} y1={GROUND - hA} y2={GROUND} at={52} label="19.9 BILLION" side={-1} />
      <DimV x={1850} y1={GROUND - hB} y2={GROUND} at={62} label="15.2 BILLION" side={1} />
      <Balloon n="1" at={70} x={650} y={240} to={[650, GROUND - hA - 40]} />
      <Letter x={700} y={252} at={80} text="$100 NOTES" size={44} />
      <Balloon n="2" at={78} x={1480} y={470} to={[1480, GROUND - hB - 40]} />
      <Letter x={1530} y={482} at={88} text="$1 NOTES" size={44} />
      {/* "read that again": the difference, measured */}
      <Poly pts={[[900, GROUND - hA], [1240, GROUND - hA]]} a={T.again + 4} b={T.again + 14} w={W.thin} dash="10 8" nib={false} />
      <Poly pts={[[1180, GROUND - hA], [1180, GROUND - hB]]} a={T.again + 12} b={T.again + 22} w={W.thin} />
      <Letter x={1000} y={GROUND - hA + 100} at={T.again + 22} text="+4.7 B" size={52} font={TECH} cps={1.5} />
      <Letter x={960} y={GROUND - hA + 150} at={T.again + 30} text="more hundreds" size={34} />
      {/* "the one you almost never touch" */}
      {f >= T.never ? (
        <>
          <Poly pts={circ(650, 300, 300, 64).map(([x, y]) => [x, y + 0] as P)} a={T.never + 10} b={T.never + 30} w={W.detail} closed dash="14 10" nib />
          <Letter x={240} y={330} at={T.never + 28} text="seen one lately?" size={40} rot={-8} />
        </>
      ) : null}
      <Letter x={240} y={GROUND + 90} at={96} text="SOURCE: FEDERAL RESERVE, END OF 2025. SCALE: 1 UNIT = 24 M NOTES" size={26} font={TECH} cps={4} />
    </g>
  );
};

/* ---------- FIG. 2: the wallet, exploded ---------- */

const WX = 2560;
const WY = 820;

const Wallet: React.FC<{at: number}> = ({at}) => (
  <>
    <Poly pts={[[WX, WY - 330], [WX, WY + 330]]} a={at} b={at + 8} w={W.hair} dash="18 6 3 6" nib={false} />
    <Poly pts={[[WX - 330, WY], [WX + 330, WY]]} a={at} b={at + 8} w={W.hair} dash="18 6 3 6" nib={false} />
    <Poly pts={rect(WX - 260, WY - 150, 520, 300)} a={at + 6} b={at + 24} w={W.outline} closed />
    <Poly pts={[[WX - 260, WY - 150], [WX - 260 + 50, WY - 150 - 34], [WX + 260 + 50, WY - 150 - 34], [WX + 260 + 50, WY + 150 - 34], [WX + 260, WY + 150]]} a={at + 22} b={at + 30} w={W.outline} />
    <Poly pts={[[WX - 240, WY - 40], [WX + 240, WY - 40]]} a={at + 28} b={at + 34} w={W.detail} nib={false} />
    <Poly pts={rect(WX + 150, WY - 70, 110, 60)} a={at + 30} b={at + 36} w={W.detail} closed nib={false} />
    <Poly pts={circ(WX + 205, WY - 40, 12, 16)} a={at + 34} b={at + 38} w={W.thin} closed nib={false} />
    {new Array(6).fill(0).map((_, i) => (
      <Poly key={i} pts={[[WX - 240, WY + i * 22], [WX + 240, WY + i * 22]]} a={at + 32 + i} b={at + 36 + i} w={W.hair} dash="4 8" nib={false} />
    ))}
  </>
);

const PARTS: {at: number; x: number; y: number; letter: string; label: string; label2: string; draw: (at: number, x: number, y: number) => React.ReactNode}[] = [
  {
    at: T.paper,
    x: 2060,
    y: 360,
    letter: 'a',
    label: 'NOT PAPER:',
    label2: '75% COTTON + 25% LINEN',
    draw: (at, x, y) => (
      <>
        <Poly pts={rect(x - 170, y - 70, 340, 140)} a={at} b={at + 12} w={W.outline} closed />
        {new Array(9).fill(0).map((_, i) => (
          <Poly key={i} pts={[[x - 150 + i * 34, y - 60], [x - 150 + i * 34 + 30, y + 60]]} a={at + 10 + i * 0.6} b={at + 13 + i * 0.6} w={W.hair} nib={false} />
        ))}
        {new Array(5).fill(0).map((_, i) => (
          <Poly key={`w${i}`} pts={new Array(12).fill(0).map((_, k) => [x - 160 + k * 29, y - 48 + i * 24 + (k % 2 ? 5 : -5)] as P)} a={at + 14 + i} b={at + 18 + i} w={W.thin} nib={false} />
        ))}
      </>
    ),
  },
  {
    at: T.life,
    x: 3060,
    y: 360,
    letter: 'b',
    label: 'SERVICE LIFE:',
    label2: 'EVERY NOTE WEARS OUT',
    draw: (at, x, y) => (
      <>
        <Poly pts={[[x - 80, y - 110], [x + 80, y - 110]]} a={at} b={at + 4} w={W.outline} />
        <Poly pts={[[x - 80, y + 110], [x + 80, y + 110]]} a={at + 2} b={at + 6} w={W.outline} />
        <Poly pts={[[x - 60, y - 104], [x - 60, y - 70], [x, y], [x - 60, y + 70], [x - 60, y + 104]]} a={at + 4} b={at + 12} w={W.outline} nib={false} />
        <Poly pts={[[x + 60, y - 104], [x + 60, y - 70], [x, y], [x + 60, y + 70], [x + 60, y + 104]]} a={at + 4} b={at + 12} w={W.outline} />
        {new Array(6).fill(0).map((_, i) => (
          <Poly key={i} pts={[[x - 50 + i * 4, y + 100 - i * 14], [x + 50 - i * 4, y + 100 - i * 14]]} a={at + 12 + i} b={at + 14 + i} w={W.hair} nib={false} />
        ))}
      </>
    ),
  },
  {
    at: T.gold,
    x: 2060,
    y: 1290,
    letter: 'c',
    label: '$100,000 NOTE:',
    label2: 'NOT FOR THE PUBLIC',
    draw: (at, x, y) => (
      <>
        <Poly pts={rect(x - 190, y - 80, 380, 160)} a={at} b={at + 12} w={W.outline} closed />
        <Poly pts={rect(x - 172, y - 62, 344, 124)} a={at + 10} b={at + 18} w={W.hair} closed nib={false} />
        <Poly pts={circ(x, y, 50, 32)} a={at + 14} b={at + 20} w={W.detail} closed nib={false} />
        <Letter x={x - 150} y={y - 22} at={at + 18} text="100,000" size={30} font={TECH} cps={3} />
        <Letter x={x + 150} y={y + 46} at={at + 20} text="100,000" size={30} font={TECH} anchor="end" cps={3} />
        {/* padlock */}
        <Poly pts={rect(x + 120, y - 150, 70, 56)} a={at + 24} b={at + 30} w={W.detail} closed />
        <Poly pts={[[x + 132, y - 150], [x + 132, y - 172], [x + 155, y - 190], [x + 178, y - 172], [x + 178, y - 150]]} a={at + 28} b={at + 34} w={W.detail} />
      </>
    ),
  },
  {
    at: T.coin,
    x: 3060,
    y: 1290,
    letter: 'd',
    label: '1 CENT COIN:',
    label2: 'UNIT COST 3.7 CENTS',
    draw: (at, x, y) => (
      <>
        <Poly pts={circ(x, y, 110, 64)} a={at} b={at + 12} w={W.outline} closed />
        <Poly pts={circ(x, y, 92, 64)} a={at + 8} b={at + 16} w={W.hair} closed nib={false} />
        <Letter x={x} y={y + 30} at={at + 14} text="1¢" size={86} font={TECH} anchor="middle" cps={1} />
        <DimV x={x + 170} y1={y - 110} y2={y + 110} at={at + 16} label="19.05 mm" side={1} />
      </>
    ),
  },
];

const Fig2: React.FC = () => (
  <g>
    <Letter x={2000} y={190} at={T.weird + 18} text="FIG. 2  -  WALLET, EXPLODED VIEW" size={58} cps={2.2} />
    <Poly pts={[[2000, 214], [2880, 214]]} a={T.weird + 30} b={T.weird + 40} w={W.detail} nib={false} />
    <Wallet at={T.weird + 4} />
    {PARTS.map((p, i) => (
      <React.Fragment key={i}>
        {/* phantom line from the wallet to the part */}
        <Poly pts={[[WX + (p.x > WX ? 200 : -200), WY + (p.y > WY ? 120 : -120)], [p.x + (p.x > WX ? -120 : 120), p.y + (p.y > WY ? -110 : 90)]]} a={p.at - 4} b={p.at + 6} w={W.thin} dash="22 6 4 6 4 6" nib={false} />
        {p.draw(p.at, p.x, p.y)}
        <Letter x={p.x - 180} y={p.y + (p.y > WY ? 150 : 140)} at={p.at + 20} text={`(${p.letter}) ${p.label}`} size={38} cps={2.5} />
        <Letter x={p.x - 180} y={p.y + (p.y > WY ? 196 : 186)} at={p.at + 28} text={p.label2} size={32} font={TECH} cps={3} />
      </React.Fragment>
    ))}
  </g>
);

/* ---------- sheet furniture ---------- */

const TitleBlock: React.FC = () => {
  const x = 2380;
  const y = 1590;
  return (
    <g>
      <Poly pts={rect(x, y, 880, 210)} a={T.weird + 40} b={T.weird + 60} w={W.outline} closed nib={false} />
      <Poly pts={[[x, y + 70], [x + 880, y + 70]]} a={T.weird + 50} b={T.weird + 56} w={W.thin} nib={false} />
      <Poly pts={[[x, y + 140], [x + 880, y + 140]]} a={T.weird + 52} b={T.weird + 58} w={W.thin} nib={false} />
      <Poly pts={[[x + 560, y + 70], [x + 560, y + 210]]} a={T.weird + 54} b={T.weird + 60} w={W.thin} nib={false} />
      <Letter x={x + 24} y={y + 48} at={T.weird + 56} text="THE WALLET FILES  -  CHAPTER 0" size={32} font={TECH} cps={4} />
      <Letter x={x + 24} y={y + 116} at={T.weird + 60} text="DATA: FED RESERVE / U.S. MINT" size={26} font={TECH} cps={4} />
      <Letter x={x + 24} y={y + 186} at={T.weird + 64} text="CHECKED: DUIT" size={26} font={TECH} cps={4} />
      <Letter x={x + 584} y={y + 116} at={T.weird + 66} text="SHEET 1 OF 1" size={26} font={TECH} cps={4} />
      <Letter x={x + 584} y={y + 186} at={T.weird + 68} text="REV. 2026" size={26} font={TECH} cps={4} />
    </g>
  );
};

/** The red stamp: the only non-blue colour in the film, used once. */
const RedStamp: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const {f} = React.useContext(Ctx);
  if (f < at) return null;
  const t = f - at;
  const s = t < 3 ? lerp(2.4, 1, t / 3) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(-12) scale(${s})`} opacity={0.9} filter="url(#ink)">
      <rect x={-250} y={-58} width={500} height={116} rx={14} fill="none" stroke={C.red} strokeWidth={10} />
      <rect x={-236} y={-44} width={472} height={88} rx={8} fill="none" stroke={C.red} strokeWidth={4} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TECH} fontWeight={700} fontSize={60} letterSpacing={4} fill={C.red}>
        DISCONTINUED
      </text>
    </g>
  );
};

/* ---------- subtitles as drawing notes ---------- */

const Notes: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('');
  const shown = Math.floor(interpolate(ms - page.startMs, [0, 350], [0, text.length], cl));
  const n = Math.floor(page.startMs / 1000) + 1;
  return (
    <div style={{position: 'absolute', left: 340, bottom: 34, width: 1240, background: 'rgba(16,40,86,0.82)', border: `2px solid ${C.line}`, outline: `1px solid ${C.line}`, outlineOffset: 5, display: 'flex', alignItems: 'stretch'}}>
      <div style={{borderRight: `2px solid ${C.line}`, padding: '10px 16px', fontFamily: TECH, fontWeight: 700, fontSize: 20, color: C.line, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center'}}>
        NOTE
        <span style={{fontSize: 28}}>{n}</span>
      </div>
      <div style={{padding: '12px 22px', fontFamily: HAND, fontSize: 34, lineHeight: 1.2, color: C.line, minHeight: 50}}>
        {text.slice(0, shown)}
      </div>
    </div>
  );
};

/* ---------- film ---------- */

export const StyleBlueprint: React.FC = () => {
  const f = useCurrentFrame();
  const cam = camAt(f);
  const z = cam.z;
  // a small paper slap when the stamp lands
  const bump = f >= T.coin + 50 && f < T.coin + 58 ? Math.sin((f - T.coin - 50) * 2.4) * 6 * (1 - (f - T.coin - 50) / 8) : 0;
  const tx = 960 - cam.x * z;
  const ty = 540 - cam.y * z + bump;
  return (
    <AbsoluteFill style={{background: C.table, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="sheet" x="0" y="0" width="1" height="1">
            <feTurbulence type="fractalNoise" baseFrequency="0.0016 0.004" numOctaves="4" seed="11" />
            <feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.35  0 0 0 0 0.66  0 0 0 0.85 0" />
          </filter>
          <filter id="fibres" x="0" y="0" width="1" height="1">
            <feTurbulence type="fractalNoise" baseFrequency="0.5 0.02" numOctaves="2" seed="3" />
            <feColorMatrix values="0 0 0 0 0.9  0 0 0 0 0.94  0 0 0 0 1  0 0 0 0.09 0" />
          </filter>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="nib" x="-2" y="-2" width="5" height="5">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter id="ink">
            <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="5" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="8" />
          </filter>
          <linearGradient id="crease" x1="0" x2="1">
            <stop offset="0.497" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.499" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="0.501" stopColor="#000000" stopOpacity="0.22" />
            <stop offset="0.506" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform={`translate(${tx} ${ty}) scale(${z})`}>
          {/* drop shadow and sheet */}
          <rect x={40} y={60} width={3440} height={1960} fill="#000" opacity={0.5} />
          <rect x={0} y={0} width={3440} height={1960} fill={C.blueA} />
          <rect x={0} y={0} width={3440} height={1960} filter="url(#sheet)" />
          <rect x={0} y={0} width={3440} height={1960} filter="url(#fibres)" />
          <rect x={0} y={0} width={3440} height={1960} fill="url(#crease)" />
          <rect x={10} y={10} width={3420} height={1940} fill="none" stroke="#5B8CC4" strokeOpacity={0.35} strokeWidth={26} />
          <rect x={70} y={70} width={3300} height={1820} fill="none" stroke={C.line} strokeWidth={2} vectorEffect="non-scaling-stroke" />
          <Ctx.Provider value={{f, z}}>
            <g filter="url(#glow)">
              <Fig1 />
              <Fig2 />
              <TitleBlock />
            </g>
            <RedStamp at={T.coin + 50} x={3060} y={1130} />
          </Ctx.Provider>
        </g>
      </svg>
      <Notes />
      <SampleAudio
        sfx={[
          {at: 2, file: 'archive/paper', volume: 0.35},
          {at: 52, file: 'archive/tick', volume: 0.3},
          {at: 62, file: 'archive/tick', volume: 0.3},
          {at: T.again, file: 'archive/whoosh', volume: 0.3},
          {at: T.never + 10, file: 'archive/tick', volume: 0.3},
          {at: T.weird - 4, file: 'archive/whoosh', volume: 0.4},
          {at: T.paper, file: 'archive/tick', volume: 0.3},
          {at: T.life, file: 'archive/tick', volume: 0.3},
          {at: T.gold, file: 'archive/tick', volume: 0.3},
          {at: T.coin, file: 'archive/tick', volume: 0.3},
          {at: T.coin + 50, file: 'archive/stamp', volume: 0.6},
          {at: T.coin + 92, file: 'archive/whoosh', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};

