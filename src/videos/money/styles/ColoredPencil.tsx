import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadKlee} from '@remotion/google-fonts/KleeOne';
import {SampleAudio, T, cl, useCaptionPage} from './common';

/**
 * "Colored-Pencil Science Illustration" sample: a cutaway plate drawn in coloured pencil on toothed paper.
 * Above the ground a little bank; below it, the soil and what is hidden in it. Every surface is drawn in
 * while you watch: graphite contour, a soft side-of-the-lead fill, then hatching, then cool cross-hatching.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: HAND} = loadKlee('normal', {weights: ['400', '600'], subsets: ['latin']});

const C = {
  paper: '#F8F4EA',
  sky: '#B3D4E6',
  grass: '#8DAA45',
  grassD: '#5E8A3A',
  litter: '#4D3018',
  top: '#66402A',
  sub: '#BD763B',
  weath: '#B38C5C',
  bedrock: '#7F8A99',
  struct: '#DCB990',
  white: '#FCFAF0',
  graphite: '#33241C',
  money: '#4E9A5B', // accent 1: the $100 note
  grey: '#9DA3A0',
  amber: '#E0A030', // accent 2: what matters
  copper: '#C9733F',
};

const GROUND = 520;

/* ---------- pencil primitives ---------- */

/** Hatch pattern for a colour at an angle. */
const Hatch: React.FC<{id: string; color: string; angle: number; gap?: number; w?: number}> = ({id, color, angle, gap = 6, w = 2.3}) => (
  <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
    <line x1={0} y1={0} x2={0} y2={gap} stroke={color} strokeWidth={w} />
  </pattern>
);

/**
 * A surface drawn in pencil: contour first, then the four layers arrive one after another,
 * revealed in the direction the hand moves.
 */
const Pencil: React.FC<{d: string; box: [number, number, number, number]; color: string; dark?: string; at: number; angle?: number; contour?: boolean; speed?: number}> = ({d, box, color, dark, at, angle = 35, contour = true, speed = 1}) => {
  const f = useCurrentFrame();
  const id = `cp${at}-${box.map(Math.round).join('-')}-${color.slice(1)}`;
  const t = (f - at) * speed;
  if (t < 0) return null;
  const line = interpolate(t, [0, 12], [0, 1], cl);
  const l0 = interpolate(t, [6, 22], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const l1 = interpolate(t, [12, 30], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const l2 = interpolate(t, [20, 36], [0, 1], cl);
  const [x, y, w, h] = box;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-s`}>
          <path d={d} />
        </clipPath>
        <Hatch id={`${id}-h1`} color={color} angle={angle} />
        <Hatch id={`${id}-h2`} color={dark ?? C.graphite} angle={angle + 70} gap={8} w={1.6} />
        <clipPath id={`${id}-r0`}>
          <rect x={x - 10} y={y - 10} width={(w + 20) * l0} height={h + 20} />
        </clipPath>
        <clipPath id={`${id}-r1`}>
          <rect x={x - 10} y={y - 10} width={(w + 20) * l1} height={h + 20} />
        </clipPath>
        <clipPath id={`${id}-r2`}>
          <rect x={x - 10} y={y - 10} width={(w + 20) * l2} height={h + 20} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-s)`}>
        <g clipPath={`url(#${id}-r0)`}>
          <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill={color} opacity={0.72} filter="url(#tooth)" />
        </g>
        <g clipPath={`url(#${id}-r1)`}>
          <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill={`url(#${id}-h1)`} opacity={0.85} filter="url(#tooth)" />
        </g>
        <g clipPath={`url(#${id}-r2)`}>
          <rect x={x + w * 0.55} y={y - 10} width={w * 0.5 + 20} height={h + 20} fill={`url(#${id}-h2)`} opacity={0.55} filter="url(#tooth)" />
        </g>
      </g>
      {contour ? <path d={d} fill="none" stroke={C.graphite} strokeWidth={2.4} pathLength={1} strokeDasharray={`${line} 1`} filter="url(#wobble)" strokeLinejoin="round" /> : null}
    </g>
  );
};

/** Handwriting written on: revealed along the line at writing speed. */
const Write: React.FC<{x: number; y: number; at: number; text: string; size?: number; color?: string; weight?: number}> = ({x, y, at, text, size = 40, color = C.graphite, weight = 600}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + text.length * 1.4], [0, 1], cl);
  if (p <= 0) return null;
  const id = `w${x}-${y}-${at}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - 4} y={y - size * 1.1} width={text.length * size * 0.62 * p + 6} height={size * 1.5} />
        </clipPath>
      </defs>
      <text x={x} y={y} fontFamily={HAND} fontWeight={weight} fontSize={size} fill={color} clipPath={`url(#${id})`} filter="url(#wobble)" opacity={0.92}>
        {text}
      </text>
    </g>
  );
};

/** Cream paper tag with a pencilled edge and a short leader. */
const Tag: React.FC<{x: number; y: number; at: number; text: string; to?: [number, number]}> = ({x, y, at, text, to}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const w = text.length * 17 + 40;
  return (
    <g>
      {to ? <path d={`M${x + 10} ${y + 24} L${to[0]} ${to[1]}`} stroke={C.paper} strokeWidth={8} /> : null}
      {to ? <path d={`M${x + 10} ${y + 24} L${to[0]} ${to[1]}`} stroke={C.graphite} strokeWidth={2} pathLength={1} strokeDasharray={`${interpolate(f, [at, at + 8], [0, 1], cl)} 1`} filter="url(#wobble)" /> : null}
      <rect x={x} y={y} width={w} height={48} rx={6} fill="#F3E9CF" stroke={C.graphite} strokeWidth={2} filter="url(#wobble)" />
      <Write x={x + 20} y={y + 34} at={at + 4} text={text} size={27} />
    </g>
  );
};

const rectD = (x: number, y: number, w: number, h: number) => `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
const circD = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------- the plate ---------- */

const NoteStack: React.FC<{x: number; base: number; h: number; color: string; at: number}> = ({x, base, h, color, at}) => {
  const f = useCurrentFrame();
  const rows = Math.floor(h / 18);
  return (
    <g>
      <Pencil d={rectD(x, base - h, 200, h)} box={[x, base - h, 200, h]} color={color} at={at} angle={0} />
      {new Array(rows).fill(0).map((_, i) => (
        <line key={i} x1={x + 6} x2={x + 194} y1={base - i * 18} y2={base - i * 18} stroke={C.white} strokeWidth={2} opacity={f > at + 30 ? 0.9 : 0} />
      ))}
      <line x1={x + 100} x2={x + 100} y1={base - h} y2={base} stroke={C.white} strokeWidth={10} opacity={f > at + 34 ? 0.7 : 0} />
    </g>
  );
};

const Plate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* sky: a loose blue wash with clouds left as paper */}
      <Pencil d={rectD(0, 0, 1920, GROUND)} box={[0, 0, 1920, GROUND]} color={C.sky} at={0} angle={-20} contour={false} speed={1.6} />
      <ellipse cx={420} cy={150} rx={170} ry={46} fill={C.paper} />
      <ellipse cx={520} cy={120} rx={110} ry={50} fill={C.paper} />
      <ellipse cx={1500} cy={210} rx={200} ry={44} fill={C.paper} />
      {/* soil horizons on the cut face */}
      <Pencil d={rectD(0, GROUND + 40, 1920, 260)} box={[0, GROUND + 40, 1920, 260]} color={C.top} at={6} angle={45} contour={false} speed={1.5} />
      <Pencil d={rectD(0, GROUND + 300, 1920, 900)} box={[0, GROUND + 300, 1920, 900]} color={C.sub} at={12} angle={45} contour={false} speed={1.5} />
      <Pencil d={rectD(0, GROUND + 1200, 1920, 900)} box={[0, GROUND + 1200, 1920, 900]} color={C.weath} at={T.weird - 20} angle={45} contour={false} speed={1.5} />
      <Pencil d={rectD(0, GROUND, 1920, 40)} box={[0, GROUND, 1920, 40]} color={C.litter} at={4} angle={45} speed={1.5} />
      {/* grass */}
      <Pencil d={`M0 ${GROUND} ${new Array(48).fill(0).map((_, i) => `L${i * 40 + 20} ${GROUND - 22 - (i % 3) * 6} L${i * 40 + 40} ${GROUND}`).join(' ')} Z`} box={[0, GROUND - 40, 1920, 40]} color={C.grass} dark={C.grassD} at={8} angle={80} speed={1.4} />
      {/* stones */}
      {[
        [240, 700, 40],
        [1720, 760, 52],
        [520, 1200, 34],
        [1500, 1240, 46],
      ].map(([x, y, r], i) => (
        <Pencil key={i} d={circD(x, y, r)} box={[x - r, y - r, 2 * r, 2 * r]} color={C.bedrock} at={20 + i * 3} />
      ))}
      {/* the bank on the surface */}
      <Pencil d="M800 520 V330 H1120 V520 Z" box={[800, 330, 320, 190]} color={C.struct} at={14} angle={90} />
      <Pencil d="M780 330 L960 250 L1140 330 Z" box={[780, 250, 360, 80]} color={C.struct} at={20} angle={20} />
      {[840, 910, 1000, 1070].map((x, i) => (
        <Pencil key={i} d={rectD(x, 350, 22, 160)} box={[x, 350, 22, 160]} color={C.white} dark={C.struct} at={24 + i * 2} angle={90} />
      ))}
      <Write x={905} y={312} at={30} text="BANK" size={30} />
      {/* the vault below: a cutaway room */}
      <Pencil d="M640 640 H1280 V1120 H640 Z" box={[640, 640, 640, 480]} color={C.struct} dark={C.top} at={26} angle={0} />
      <path d="M940 520 V640 M980 520 V640" stroke={C.graphite} strokeWidth={2} filter="url(#wobble)" opacity={f > 30 ? 1 : 0} />
      <NoteStack x={720} base={1100} h={19.9 * 20} color={C.money} at={34} />
      <NoteStack x={1000} base={1100} h={15.2 * 20} color={C.grey} at={46} />
      <Tag x={680} y={600} at={70} text="$100 notes: 19.9 billion" to={[820, 690]} />
      <Tag x={1150} y={760} at={80} text="$1 notes: 15.2 billion" to={[1100, 798]} />
      {/* amber accent: the difference */}
      {f >= T.again ? (
        <g>
          <Pencil d={rectD(720, 1100 - 19.9 * 20, 200, 4.7 * 20)} box={[720, 1100 - 19.9 * 20, 200, 94]} color={C.amber} at={T.again} angle={-30} contour={false} speed={1.6} />
          <Tag x={1300} y={680} at={T.again + 6} text="+4.7 billion more" to={[920, 760]} />
        </g>
      ) : null}
      <Tag x={1180} y={420} at={T.never} text="seen one lately?" to={[1120, 470]} />
      <Write x={90} y={420} at={4} text="More hundreds than ones" size={56} />
      {/* below: buried finds */}
      <Write x={90} y={GROUND + 920} at={T.weird + 10} text="Dig deeper: four odd finds" size={46} />
      {/* (a) cotton + linen threads */}
      <g>
        {[0, 1, 2, 3, 4].map((k) => (
          <Pencil key={k} d={`M260 ${1560 + k * 22} Q400 ${1540 + k * 22} 560 ${1560 + k * 22} L560 ${1572 + k * 22} Q400 ${1552 + k * 22} 260 ${1572 + k * 22} Z`} box={[260, 1530 + k * 22, 300, 44]} color={k % 4 === 3 ? C.struct : C.white} dark={C.weath} at={T.paper + k * 2} angle={10} />
        ))}
        <Tag x={250} y={1470} at={T.paper + 14} text="75% cotton, 25% linen" />
      </g>
      {/* (b) hourglass */}
      <g>
        <Pencil d="M760 1640 H900 L840 1740 L900 1840 H760 L820 1740 Z" box={[760, 1640, 140, 200]} color={C.white} dark={C.weath} at={T.life} angle={90} />
        <Pencil d="M790 1800 L830 1760 L870 1800 L880 1830 H780 Z" box={[780, 1760, 100, 70]} color={C.amber} at={T.life + 10} angle={30} />
        <Tag x={700} y={1870} at={T.life + 16} text="every bill wears out" />
      </g>
      {/* (c) the $100,000 note, locked in a box */}
      <g>
        <Pencil d="M1100 1520 H1420 V1680 H1100 Z" box={[1100, 1520, 320, 160]} color={C.struct} dark={C.top} at={T.gold} angle={0} />
        <Pencil d="M1130 1550 H1390 V1650 H1130 Z" box={[1130, 1550, 260, 100]} color={C.money} at={T.gold + 8} angle={15} />
        <Write x={1172} y={1615} at={T.gold + 18} text="100,000" size={40} color={C.white} />
        <Tag x={1080} y={1440} at={T.gold + 24} text="you can't own one" />
      </g>
      {/* (d) the penny */}
      <g>
        <Pencil d={circD(1640, 1820, 90)} box={[1550, 1730, 180, 180]} color={C.copper} dark={C.litter} at={T.coin} angle={40} />
        <Write x={1604} y={1840} at={T.coin + 14} text="1¢" size={58} />
        <Tag x={1450} y={1950} at={T.coin + 20} text="cost 3.7¢ to make" />
      </g>
    </g>
  );
};

/** Camera: craning down through the cut face. */
const camY = (f: number) =>
  interpolate(f, [0, 70, T.again, T.never + 20, T.weird - 10, T.weird + 40, T.coin - 10, T.coin + 40, T.end], [0, 230, 300, 230, 250, 1170, 1200, 1250, 1250], {...cl, easing: Easing.inOut(Easing.cubic)});

const Subs: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 34, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(248,244,234,0.94)', border: `2px solid ${C.graphite}`, borderRadius: 8, padding: '8px 30px', fontFamily: HAND, fontWeight: 600, fontSize: 38, color: C.graphite}}>{text}</div>
    </div>
  );
};

export const StyleColoredPencil: React.FC = () => {
  const f = useCurrentFrame();
  const y = camY(f);
  const sway = Math.sin(f / 50) * 6;
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="tooth" x="0" y="0" width="1" height="1">
            <feTurbulence type="fractalNoise" baseFrequency="1.1 0.7" numOctaves="2" seed="5" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.6" result="m" />
            <feComposite in="SourceGraphic" in2="m" operator="in" />
          </filter>
          <filter id="wobble">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={Math.floor(f / 3) % 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" />
          </filter>
        </defs>
        <g transform={`translate(${sway} ${-y})`}>
          <Plate />
        </g>
      </svg>
      {/* paper grain fixed to the screen */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="2" />
          <feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.88  0 0 0 0 0.8  0 0 0 0.35 0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#grain)" />
      </svg>
      <Subs />
      <SampleAudio
        sfx={[
          {at: 2, file: 'archive/paper', volume: 0.3},
          {at: T.again, file: 'ding', volume: 0.3},
          {at: T.weird, file: 'archive/whoosh', volume: 0.3},
          {at: T.paper, file: 'archive/paper', volume: 0.3},
          {at: T.life, file: 'archive/paper', volume: 0.3},
          {at: T.gold, file: 'archive/paper', volume: 0.3},
          {at: T.coin, file: 'archive/paper', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
