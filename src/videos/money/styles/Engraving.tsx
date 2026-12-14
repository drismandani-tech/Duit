import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadBodoni} from '@remotion/google-fonts/BodoniModa';
import {loadFont as loadPinyon} from '@remotion/google-fonts/PinyonScript';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Copperplate Engraving" sample: an intaglio plate that engraves itself. Tone is made of lines only, every line
 * swells and tapers like a burin cut, lettering is cut glyph by glyph, and colour arrives once, as a hand-laid wash.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: BODONI} = loadBodoni('normal', {weights: ['400', '600'], subsets: ['latin']});
const {fontFamily: BODONI_I} = loadBodoni('italic', {weights: ['400'], subsets: ['latin']});
const {fontFamily: SCRIPT} = loadPinyon('normal', {weights: ['400'], subsets: ['latin']});

const C = {
  paper: '#F1E8D2',
  paperD: '#E4D7B8',
  ink: '#1C1510',
  wash: '#6FA58E', // sea-green, the one wash
  copper: '#C07A4A',
};

/* ---------- the burin ---------- */

/** A cut line that swells in the middle and tapers to points at both ends. */
const lens = (x1: number, y1: number, x2: number, y2: number, w: number) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const nx = (-dy / L) * w;
  const ny = (dx / L) * w;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1} Q${mx + nx} ${my + ny} ${x2} ${y2} Q${mx - nx} ${my - ny} ${x1} ${y1} Z`;
};

/** A contour cut in one run: grows along its length. */
const Cut: React.FC<{pts: [number, number][]; at: number; dur?: number; w?: number}> = ({pts, at, dur = 10, w = 2.6}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], cl);
  if (p <= 0) return null;
  const segs = pts.length - 1;
  const shown = p * segs;
  return (
    <g>
      {pts.slice(0, -1).map((a, i) => {
        if (i >= shown) return null;
        const b = pts[i + 1];
        const k = Math.min(1, shown - i);
        return <path key={i} d={lens(a[0], a[1], lerp(a[0], b[0], k), lerp(a[1], b[1], k), w)} fill={C.ink} />;
      })}
    </g>
  );
};

/** A family of hatch lines over a clip shape, swept across in cutting order. */
const Hatch: React.FC<{id: string; clip: string; box: [number, number, number, number]; angle: number; gap: number; w: number; at: number; dur?: number}> = ({id, clip, box, angle, gap, w, at, dur = 18}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const [x, y, bw, bh] = box;
  const cx = x + bw / 2;
  const cy = y + bh / 2;
  const R = Math.hypot(bw, bh) / 2 + 10;
  const n = Math.ceil((2 * R) / gap);
  const shown = interpolate(f, [at, at + dur], [0, n], cl);
  const a = (angle * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={clip} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {new Array(Math.floor(shown)).fill(0).map((_, i) => {
          const o = -R + i * gap;
          const px = cx - uy * o;
          const py = cy + ux * o;
          const ww = w * (0.75 + random(`${id}${i}`) * 0.5);
          return <path key={i} d={lens(px - ux * R, py - uy * R, px + ux * R, py + uy * R, ww)} fill={C.ink} />;
        })}
      </g>
    </g>
  );
};

/** Roman capitals cut glyph by glyph. */
const Caps: React.FC<{x: number; y: number; at: number; text: string; size: number; anchor?: 'start' | 'middle'; spacing?: number; italic?: boolean}> = ({x, y, at, text, size, anchor = 'middle', spacing = 6, italic}) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at, at + text.length * 1.2], [0, text.length], cl));
  if (n <= 0) return null;
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={italic ? BODONI_I : BODONI} fontWeight={italic ? 400 : 600} fontSize={size} letterSpacing={spacing} fill={C.ink}>
      {text.slice(0, n)}
      <tspan fillOpacity={0}>{text.slice(n)}</tspan>
    </text>
  );
};

/* ---------- figures ---------- */

/** A stack of notes as an engraved block: top face nearly bare, front face one family, side face crossed. */
const Block: React.FC<{x: number; base: number; h: number; at: number; id: string; wash?: number}> = ({x, base, h, at, id, wash = 0}) => {
  const W = 260;
  const D = 80;
  const top = base - h;
  const front = `M${x} ${top} H${x + W} V${base} H${x} Z`;
  const side = `M${x + W} ${top} L${x + W + D} ${top - D * 0.6} V${base - D * 0.6} L${x + W} ${base} Z`;
  const lid = `M${x} ${top} L${x + D} ${top - D * 0.6} H${x + W + D} L${x + W} ${top} Z`;
  return (
    <g>
      {/* hand-laid wash, under the ink */}
      {wash > 0 ? (
        <g style={{mixBlendMode: 'multiply'}} filter="url(#washEdge)">
          <path d={`${front} ${side} ${lid}`} fill={C.wash} opacity={0.55} transform={`translate(4 3)`} style={{clipPath: `circle(${wash * 140}% at 30% 80%)`}} />
        </g>
      ) : null}
      <Hatch id={`${id}f`} clip={front} box={[x, top, W, h]} angle={0} gap={9} w={0.9} at={at + 12} dur={24} />
      <Hatch id={`${id}s`} clip={side} box={[x + W, top - D, D, h + D]} angle={0} gap={7} w={1.1} at={at + 20} dur={18} />
      <Hatch id={`${id}s2`} clip={side} box={[x + W, top - D, D, h + D]} angle={60} gap={8} w={0.9} at={at + 30} dur={16} />
      <Hatch id={`${id}l`} clip={lid} box={[x, top - D, W + D, D]} angle={-28} gap={14} w={0.5} at={at + 34} dur={10} />
      <Cut pts={[[x, base], [x, top], [x + W, top], [x + W, base], [x, base]]} at={at} dur={12} w={2.4} />
      <Cut pts={[[x, top], [x + D, top - D * 0.6], [x + W + D, top - D * 0.6], [x + W + D, base - D * 0.6], [x + W, base]]} at={at + 8} dur={10} w={2.2} />
      <Cut pts={[[x + W, top], [x + W + D, top - D * 0.6]]} at={at + 14} dur={4} w={1.8} />
      {/* paper band round the notes */}
      <path d={`M${x + 110} ${top} H${x + 150} V${base} H${x + 110} Z`} fill={C.paper} />
      <Cut pts={[[x + 110, top], [x + 110, base]]} at={at + 26} dur={8} w={1.3} />
      <Cut pts={[[x + 150, top], [x + 150, base]]} at={at + 26} dur={8} w={1.3} />
    </g>
  );
};

const Sheet: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill={C.paper} />
    <rect width={1920} height={1080} filter="url(#laid)" />
    {/* plate mark */}
    <rect x={70} y={50} width={1780} height={980} fill="none" stroke={C.paperD} strokeWidth={10} />
    <rect x={64} y={44} width={1792} height={992} fill="none" stroke="#FFF8E6" strokeWidth={2} />
    <rect x={110} y={84} width={1700} height={912} fill="none" stroke={C.ink} strokeWidth={2.2} />
    <rect x={118} y={92} width={1684} height={896} fill="none" stroke={C.ink} strokeWidth={0.7} />
  </g>
);

const PlateI: React.FC = () => {
  const f = useCurrentFrame();
  const wash = interpolate(f, [T.again + 6, T.again + 40], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
  return (
    <g>
      <Caps x={960} y={168} at={0} text="PLATE I. — OF THE NOTES IN CIRCULATION" size={44} />
      <path d={lens(640, 190, 1280, 190, 1.2)} fill={C.ink} opacity={f > 40 ? 1 : 0} />
      <Block x={560} base={860} h={19.9 * 26} at={10} id="b1" wash={wash} />
      <Block x={1060} base={860} h={15.2 * 26} at={28} id="b2" />
      <Cut pts={[[420, 862], [1500, 862]]} at={6} dur={14} w={1.6} />
      <Caps x={690} y={920} at={60} text="FIG. 1." size={22} spacing={3} />
      <Caps x={690} y={956} at={66} text="$100 notes, 19.9 billion" size={24} spacing={0} italic />
      <Caps x={1190} y={920} at={70} text="FIG. 2." size={22} spacing={3} />
      <Caps x={1190} y={956} at={76} text="$1 notes, 15.2 billion" size={24} spacing={0} italic />
      <Caps x={1560} y={975} at={90} text="Federal Reserve, end of 2025" size={18} spacing={1} italic anchor="start" />
      {f >= T.never ? (
        <text x={1430} y={472} fontFamily={SCRIPT} fontSize={38} fill={C.ink}>
          {'Seldom seen in the wild.'.slice(0, Math.floor((f - T.never) * 1.4))}
        </text>
      ) : null}
      <Cut pts={[[1340, 392], [1060, 378], [800, 372]]} at={T.again} dur={10} w={1.2} />
      <Cut pts={[[800, 372], [818, 362]]} at={T.again + 9} dur={2} w={1.2} />
      <Cut pts={[[800, 372], [818, 384]]} at={T.again + 9} dur={2} w={1.2} />
      {f >= T.again ? <Caps x={1350} y={402} at={T.again + 6} text="4.7 billion more" size={30} spacing={2} anchor="start" /> : null}
    </g>
  );
};

/* ---------- roundels ---------- */

const RND = [
  {x: 420, y: 560, title: 'NOT OF PAPER', note: 'cotton & linen'},
  {x: 780, y: 560, title: 'EVERY NOTE WEARS OUT', note: 'a life expectancy'},
  {x: 1140, y: 560, title: 'THE $100,000 NOTE', note: 'not for the public'},
  {x: 1500, y: 560, title: 'THE PENNY, ENDED', note: 'cost 3.7¢ to make 1¢'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const Emblem: React.FC<{i: number; at: number}> = ({i, at}) => {
  if (i === 0) {
    const spool = 'M-50 -70 H50 V70 H-50 Z';
    return (
      <g>
        <Hatch id="e0" clip={spool} box={[-50, -70, 100, 140]} angle={90} gap={6} w={0.9} at={at + 10} dur={14} />
        <Hatch id="e0b" clip="M10 -70 H50 V70 H10 Z" box={[10, -70, 40, 140]} angle={0} gap={6} w={0.8} at={at + 18} dur={10} />
        <Cut pts={[[-70, -76], [70, -76]]} at={at} dur={5} w={3} />
        <Cut pts={[[-70, 76], [70, 76]]} at={at + 2} dur={5} w={3} />
        <Cut pts={[[-50, -70], [-50, 70]]} at={at + 4} dur={5} w={2} />
        <Cut pts={[[50, -70], [50, 70]]} at={at + 4} dur={5} w={2.6} />
      </g>
    );
  }
  if (i === 1) {
    const sand = 'M-30 60 L0 20 L30 60 Z';
    return (
      <g>
        <Cut pts={[[-60, -80], [60, -80]]} at={at} dur={5} w={3} />
        <Cut pts={[[-60, 80], [60, 80]]} at={at} dur={5} w={3} />
        <Cut pts={[[-46, -74], [0, 0], [-46, 74]]} at={at + 4} dur={8} w={2} />
        <Cut pts={[[46, -74], [0, 0], [46, 74]]} at={at + 4} dur={8} w={2.6} />
        <Hatch id="e1" clip={sand} box={[-30, 20, 60, 40]} angle={-30} gap={4} w={0.8} at={at + 12} dur={10} />
      </g>
    );
  }
  if (i === 2) {
    const body = 'M-55 -10 H55 V70 H-55 Z';
    return (
      <g>
        <Hatch id="e2" clip={body} box={[-55, -10, 110, 80]} angle={0} gap={6} w={0.9} at={at + 10} dur={12} />
        <Hatch id="e2b" clip="M15 -10 H55 V70 H15 Z" box={[15, -10, 40, 80]} angle={50} gap={6} w={0.9} at={at + 16} dur={10} />
        <Cut pts={[[-55, -10], [55, -10], [55, 70], [-55, 70], [-55, -10]]} at={at} dur={8} w={2.4} />
        <Cut pts={[[-34, -10], [-34, -46], [-16, -72], [16, -72], [34, -46], [34, -10]]} at={at + 4} dur={10} w={2.4} />
        <path d="M-6 18 h12 v22 h-12 z" fill={C.paper} />
      </g>
    );
  }
  return (
    <g>
      {new Array(14).fill(0).map((_, k) => (
        <Cut key={k} pts={new Array(25).fill(0).map((__, j) => [Math.cos((j / 24) * Math.PI * 2) * (80 - k * 4), Math.sin((j / 24) * Math.PI * 2) * (80 - k * 4)] as [number, number])} at={at + k} dur={8} w={k === 0 ? 2.6 : 0.7} />
      ))}
      <path d="M-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0" fill={C.paper} />
      <text y={22} textAnchor="middle" fontFamily={BODONI} fontWeight={600} fontSize={60} fill={C.ink}>1¢</text>
    </g>
  );
};

const Roundel: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const at = STARTS[i];
  if (f < at - 10) return null;
  const r = RND[i];
  // flies in on an eased arc, growing log-linearly
  const t = interpolate(f, [at - 10, at + 4], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const x = lerp(960, r.x, t);
  const y = lerp(900, r.y, t) - Math.sin(t * Math.PI) * 80;
  const s = 1.1 * Math.exp(lerp(Math.log(0.2), 0, t));
  const on = topicAt(f) === i;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={150} fill={C.paper} />
      <circle r={150} fill="none" stroke={C.ink} strokeWidth={on ? 3.2 : 2.2} />
      <circle r={141} fill="none" stroke={C.ink} strokeWidth={0.8} />
      <Emblem i={i} at={at + 2} />
      <g transform="translate(0 205)">
        <Caps x={0} y={0} at={at + 16} text={r.title} size={20} spacing={2} />
        <Caps x={0} y={30} at={at + 24} text={r.note} size={22} spacing={0} italic />
      </g>
      <text x={-140} y={-120} fontFamily={BODONI_I} fontSize={24} fill={C.ink}>{i + 3}</text>
    </g>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [T.weird + 20, T.weird + 40], [0, 340], {...cl, easing: Easing.out(Easing.cubic)});
  return <path d={lens(960 - w, 192, 960 + w, 192, 1.2)} fill={C.ink} opacity={w > 2 ? 1 : 0} />;
};

const PlateII: React.FC = () => (
  <g>
    <Caps x={960} y={168} at={T.weird + 4} text="PLATE II. — STRANGER MATTERS OF MONEY" size={44} />
    <Rule />
    <Caps x={960} y={250} at={T.weird + 30} text="in four figures, drawn from the record" size={30} spacing={1} italic />
    {[0, 1, 2, 3].map((i) => (
      <Roundel key={i} i={i} />
    ))}
  </g>
);

const Slip: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  const n = Math.floor(interpolate(ms - page.startMs, [0, 400], [0, text.length], cl));
  return (
    <div style={{position: 'absolute', bottom: 22, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#F7F0DE', padding: '4px 40px 10px', fontFamily: SCRIPT, fontSize: 44, color: C.ink, boxShadow: '0 2px 4px rgba(0,0,0,0.25)', clipPath: 'polygon(0 6%, 3% 0, 20% 4%, 40% 0, 60% 5%, 80% 0, 97% 4%, 100% 0, 99% 50%, 100% 100%, 80% 96%, 60% 100%, 40% 95%, 20% 100%, 2% 96%, 0 100%, 1% 50%)'}}>
        {text.slice(0, n)}
        <span style={{opacity: 0}}>{text.slice(n)}</span>
      </div>
    </div>
  );
};

export const StyleEngraving: React.FC = () => {
  const f = useCurrentFrame();
  // the sheet is pressed: a tiny push-in, and a lift between the plates
  const z = f < T.weird ? lerp(1.04, 1.0, Math.min(1, f / 200)) : lerp(1.0, 1.03, Math.min(1, (f - T.weird) / 500));
  const lift = f >= T.weird - 6 && f < T.weird + 6 ? Math.sin(((f - T.weird + 6) / 12) * Math.PI) * 30 : 0;
  return (
    <AbsoluteFill style={{background: '#2A2420', overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="laid">
            <feTurbulence type="fractalNoise" baseFrequency="0.004 0.18" numOctaves="2" seed="3" />
            <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 0.78  0 0 0 0 0.62  0 0 0 0.18 0" />
          </filter>
          <filter id="washEdge">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="8" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="10" />
          </filter>
        </defs>
        <g transform={`translate(960 ${540 - lift}) scale(${z}) translate(-960 -540)`}>
          <Sheet />
          {f < T.weird ? <PlateI /> : <PlateII />}
        </g>
      </svg>
      <Slip />
      <SampleAudio
        sfx={[
          {at: 2, file: 'archive/press', volume: 0.3},
          {at: T.again + 6, file: 'archive/paper', volume: 0.3},
          {at: T.weird - 6, file: 'archive/press', volume: 0.35},
          ...STARTS.map((s) => ({at: s - 8, file: 'archive/whoosh', volume: 0.25})),
        ]}
      />
    </AbsoluteFill>
  );
};
