import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadUncial} from '@remotion/google-fonts/UncialAntiqua';
import {loadFont as loadFell} from '@remotion/google-fonts/IMFellEnglish';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Gilded Illumination" sample: the whole frame is one gilded miniature painting. Flat mineral pigments inside
 * firm ink outlines, white-lead highlights and dots, and gold leaf laid in squares that only shines when a light
 * inside the picture crosses it.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: UNCIAL} = loadUncial('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: FELL} = loadFell('normal', {weights: ['400'], subsets: ['latin']});

const P = {
  ultra: '#22379A',
  ultraD: '#16226A',
  ultraL: '#3A55C0',
  verm: '#C8321F',
  vermD: '#8E2014',
  verd: '#3F8F7A',
  verdD: '#28604F',
  rose: '#D97A8A',
  roseD: '#A85060',
  lilac: '#9A94B0',
  lilacD: '#6E6886',
  ochre: '#B8863A',
  ink: '#2A1A10',
  lead: '#FBF6E8',
  vellum: '#EFE2C4',
  gold: '#C99A3E',
};

/* ---------- materials ---------- */

/** Gold leaf laid in squares: each square its own tone, thin seams, specks of red bole. */
const GoldLeafDefs: React.FC = () => {
  const squares = useMemo(
    () =>
      new Array(16).fill(0).map((_, i) => {
        const t = random(`g${i}`);
        return {x: (i % 4) * 30, y: Math.floor(i / 4) * 30, c: `hsl(${38 + t * 6}, ${52 + t * 12}%, ${40 + t * 14}%)`, bole: random(`b${i}`) > 0.8};
      }),
    [],
  );
  return (
    <pattern id="leaf" width={120} height={120} patternUnits="userSpaceOnUse">
      {squares.map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={s.y} width={30} height={30} fill={s.c} />
          <path d={`M${s.x} ${s.y + 30} H${s.x + 30} V${s.y}`} stroke="#7A5A1E" strokeWidth={0.8} fill="none" />
          <path d={`M${s.x} ${s.y + 0.8} H${s.x + 30}`} stroke="#F2D38A" strokeWidth={0.8} opacity={0.6} />
          {s.bole ? <circle cx={s.x + 8 + random(`bx${i}`) * 14} cy={s.y + 6 + random(`by${i}`) * 16} r={1.6} fill="#9B3A22" /> : null}
        </g>
      ))}
    </pattern>
  );
};

/** Granular ultramarine ground: coarse grains between a dark and a light tone. */
const UltraDefs: React.FC = () => (
  <pattern id="lapis" width={64} height={64} patternUnits="userSpaceOnUse">
    <rect width={64} height={64} fill={P.ultra} />
    {new Array(60).fill(0).map((_, i) => (
      <circle key={i} cx={random(`ux${i}`) * 64} cy={random(`uy${i}`) * 64} r={0.8 + random(`ur${i}`) * 1.6} fill={random(`uc${i}`) > 0.5 ? P.ultraD : P.ultraL} opacity={0.7} />
    ))}
  </pattern>
);

/** Pigment shape: flat fill, a darker rim inside, a firm ink outline, a white-lead edge toward the light. */
const Pig: React.FC<{d: string; fill: string; rim: string; id: string; w?: number; lead?: boolean}> = ({d, fill, rim, id, w = 4, lead = true}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
    </defs>
    <path d={d} fill={fill} />
    <path d={d} fill="none" stroke={rim} strokeWidth={w * 4} clipPath={`url(#${id})`} />
    {lead ? <path d={d} fill="none" stroke={P.lead} strokeWidth={w * 0.9} clipPath={`url(#${id})`} transform="translate(5 5)" opacity={0.85} /> : null}
    <path d={d} fill="none" stroke={P.ink} strokeWidth={w} strokeLinejoin="round" />
  </g>
);

/** Gold path: leaf, a light from inside the picture crossing it, an ink outline. */
const Gold: React.FC<{d: string; w?: number}> = ({d, w = 3}) => (
  <g>
    <path d={d} fill="url(#leaf)" />
    <path d={d} fill="url(#goldLight)" style={{mixBlendMode: 'screen'}} />
    <path d={d} fill="none" stroke={P.ink} strokeWidth={w} />
  </g>
);

/** White-lead dots in triads. */
const Dots: React.FC<{pts: [number, number][]}> = ({pts}) => (
  <g>
    {pts.map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={3} fill={P.lead} />
        <circle cx={x + 7} cy={y} r={3} fill={P.lead} />
        <circle cx={x + 3.5} cy={y - 6} r={3} fill={P.lead} />
      </g>
    ))}
  </g>
);

const Star: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => {
  const pts = new Array(16).fill(0).map((_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const rr = i % 2 ? r * 0.4 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  });
  return <Gold d={`M${pts.join(' L')} Z`} w={1.5} />;
};

const useSpr = (at: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - at, fps, config: {damping: 12, stiffness: 140}});
};

/* ---------- the picture ---------- */

const Frame: React.FC = () => (
  <g>
    <Gold d="M0 0 H1920 V1080 H0 Z M44 44 V1036 H1876 V44 Z" w={4} />
    {new Array(60).fill(0).map((_, i) => (
      <circle key={i} cx={60 + i * 30.5} cy={24} r={3} fill="#6A4A16" />
    ))}
    {new Array(60).fill(0).map((_, i) => (
      <circle key={`b${i}`} cx={60 + i * 30.5} cy={1058} r={3} fill="#6A4A16" />
    ))}
    <rect x={50} y={50} width={1820} height={980} fill="none" stroke={P.verm} strokeWidth={8} />
    {new Array(46).fill(0).map((_, i) => (
      <circle key={`p${i}`} cx={70 + i * 39.5} cy={50} r={3.2} fill={P.lead} />
    ))}
  </g>
);

const Mountains: React.FC = () => (
  <g>
    <Pig id="m1" d="M54 1030 L160 760 L210 800 L280 640 L340 720 L420 600 L480 760 L560 700 L640 1030 Z" fill={P.lilac} rim={P.lilacD} />
    <Pig id="m2" d="M1280 1030 L1380 720 L1440 760 L1520 610 L1590 700 L1680 580 L1760 740 L1870 690 L1870 1030 Z" fill={P.verd} rim={P.verdD} />
    <Dots pts={[[200, 860], [330, 780], [460, 820], [1420, 820], [1560, 740], [1700, 790]]} />
    <Pig id="m3" d="M54 1030 Q960 900 1870 1030 Z" fill={P.ochre} rim="#8A6024" lead={false} />
  </g>
);

const Cloud: React.FC<{x: number; y: number; s: number; id: string}> = ({x, y, s, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Pig id={id} d="M0 40 Q10 0 50 10 Q70 -20 110 0 Q150 -16 170 20 Q210 20 200 50 Z" fill={P.lead} rim="#C8CFE8" w={3} lead={false} />
  </g>
);

/** A tower of stacked notes, painted: body, darker rim, white-lead edge, gold capital. */
const Tower: React.FC<{x: number; h: number; fill: string; rim: string; numeral: string; at: number; id: string}> = ({x, h, fill, rim, numeral, at, id}) => {
  const s = useSpr(at);
  const top = 950 - h * s;
  return (
    <g>
      <Pig id={`${id}b`} d={`M${x} 950 V${top} H${x + 220} V950 Z`} fill={fill} rim={rim} />
      {new Array(Math.floor((h * s) / 34)).fill(0).map((_, i) => (
        <path key={i} d={`M${x + 12} ${950 - (i + 1) * 34} H${x + 208}`} stroke={P.ink} strokeWidth={2} />
      ))}
      <Gold d={`M${x - 26} ${top} H${x + 246} L${x + 220} ${top - 40} H${x} Z`} />
      <Gold d={`M${x + 70} ${top - 40} Q${x + 110} ${top - 130} ${x + 150} ${top - 40} Z`} />
      <text x={x + 110} y={top - 56} textAnchor="middle" fontFamily={UNCIAL} fontSize={46} fill={P.verm} stroke={P.ink} strokeWidth={1}>
        {numeral}
      </text>
    </g>
  );
};

/** Vellum plaque with ink lettering, wiped on. */
const Plaque: React.FC<{x: number; y: number; w: number; at: number; text: string; size?: number; font?: string}> = ({x, y, w, at, text, size = 40, font = FELL}) => {
  const f = useCurrentFrame();
  const s = useSpr(at);
  if (f < at) return null;
  const wipe = interpolate(f, [at + 4, at + 4 + text.length * 0.8], [0, 1], cl);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-w / 2} -34 H${w / 2} Q${w / 2 + 22} 0 ${w / 2} 34 H${-w / 2} Q${-w / 2 - 22} 0 ${-w / 2} -34 Z`} fill={P.vellum} stroke={P.ink} strokeWidth={3} />
      <path d={`M${-w / 2 + 10} -26 H${w / 2 - 10}`} stroke={P.verm} strokeWidth={2} />
      <defs>
        <clipPath id={`pl${at}`}>
          <rect x={-w / 2} y={-40} width={w * wipe} height={80} />
        </clipPath>
      </defs>
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={font} fontSize={size} fill={P.ink} clipPath={`url(#pl${at})`}>
        {text}
      </text>
    </g>
  );
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={44} y={44} width={1832} height={992} fill="url(#lapis)" />
      {[
        [240, 180, 14],
        [520, 260, 10],
        [800, 150, 12],
        [1180, 230, 10],
        [1450, 140, 14],
        [1700, 300, 10],
        [380, 420, 9],
        [1620, 470, 9],
      ].map(([x, y, r], i) => (
        <Star key={i} x={x} y={y} r={r} />
      ))}
      {/* the sun of the picture: its light moves across the gold */}
      <Gold d={`M${1660} 190 m-70 0 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0`} />
      <Cloud x={160} y={300} s={1.1} id="c1" />
      <Cloud x={1250} y={360} s={0.9} id="c2" />
      <Mountains />
      <Tower x={640} h={19.9 * 26} fill={P.verd} rim={P.verdD} numeral="C" at={10} id="t1" />
      <Tower x={1060} h={15.2 * 26} fill={P.lilac} rim={P.lilacD} numeral="I" at={24} id="t2" />
      <Plaque x={750} y={870} w={330} at={40} text="$100 · 19.9 billion" size={34} />
      <Plaque x={1170} y={870} w={300} at={48} text="$1 · 15.2 billion" size={34} />
      <Plaque x={960} y={120} w={760} at={2} text="Of Hundreds and Ones" size={54} font={UNCIAL} />
      {f >= T.again ? <Plaque x={420} y={560} w={330} at={T.again + 4} text="more by 4.7 billion" size={32} /> : null}
      {f >= T.never ? <Plaque x={1500} y={620} w={300} at={T.never + 4} text="seen one lately?" size={32} /> : null}
    </g>
  );
};

const ROUNDELS = [
  {title: 'Not of paper', sub: 'cotton & linen', fill: P.verd, rim: P.verdD},
  {title: 'Every note perisheth', sub: 'bills wear out', fill: P.rose, rim: P.roseD},
  {title: 'The $100,000 note', sub: 'none may own it', fill: P.verm, rim: P.vermD},
  {title: 'The penny, ended', sub: 'cost 3.7¢ to make 1¢', fill: P.ochre, rim: '#8A6024'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const Emblem: React.FC<{i: number}> = ({i}) => {
  if (i === 0)
    return (
      <g>
        <Pig id="e0" d="M-50 -60 H50 L40 -40 V40 L50 60 H-50 L-40 40 V-40 Z" fill={P.lead} rim="#D8CFB8" />
        {new Array(6).fill(0).map((_, k) => (
          <path key={k} d={`M-40 ${-30 + k * 13} H40`} stroke={P.verdD} strokeWidth={5} />
        ))}
      </g>
    );
  if (i === 1)
    return (
      <g>
        <Gold d="M-55 -70 H55 V-58 H-55 Z M-55 58 H55 V70 H-55 Z" />
        <Pig id="e1" d="M-45 -58 H45 L6 0 L45 58 H-45 L-6 0 Z" fill={P.lead} rim="#D8CFB8" />
        <path d="M-25 50 L0 22 L25 50 Z" fill={P.ochre} />
      </g>
    );
  if (i === 2)
    return (
      <g>
        <Pig id="e2" d="M-70 -30 H70 V60 H-70 Z" fill="#7A4A26" rim="#4E2C14" />
        <Pig id="e2b" d="M-70 -30 Q0 -80 70 -30 Z" fill="#7A4A26" rim="#4E2C14" lead={false} />
        <Gold d="M-14 0 H14 V30 H-14 Z" />
      </g>
    );
  return (
    <g>
      <Gold d="M-62 0 a62 62 0 1 0 124 0 a62 62 0 1 0 -124 0" />
      <text y={22} textAnchor="middle" fontFamily={UNCIAL} fontSize={62} fill={P.ink}>1¢</text>
    </g>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const a = topicAt(f);
  return (
    <g>
      <rect x={44} y={44} width={1832} height={992} fill="url(#lapis)" />
      {new Array(24).fill(0).map((_, i) => (
        <Star key={i} x={90 + ((i * 263) % 1740)} y={80 + ((i * 137) % 860)} r={7} />
      ))}
      <Plaque x={960} y={130} w={820} at={T.weird + 4} text="Yet Stranger Wonders" size={54} font={UNCIAL} />
      {ROUNDELS.map((r, i) => (
        <Roundel key={i} i={i} at={STARTS[i]} x={300 + i * 440} y={500} on={a === i} r={r} />
      ))}
    </g>
  );
};

const Roundel: React.FC<{i: number; at: number; x: number; y: number; on: boolean; r: (typeof ROUNDELS)[number]}> = ({i, at, x, y, on, r}) => {
  const f = useCurrentFrame();
  const s = useSpr(at);
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (on ? 1.06 : 0.94)})`}>
      <Gold d="M-170 0 a170 170 0 1 0 340 0 a170 170 0 1 0 -340 0 M-140 0 a140 140 0 1 1 280 0 a140 140 0 1 1 -280 0" w={4} />
      <Pig id={`rd${i}`} d="M-140 0 a140 140 0 1 0 280 0 a140 140 0 1 0 -280 0" fill={r.fill} rim={r.rim} />
      {new Array(24).fill(0).map((_, k) => (
        <circle key={k} cx={Math.cos((k / 24) * Math.PI * 2) * 155} cy={Math.sin((k / 24) * Math.PI * 2) * 155} r={3.5} fill={P.lead} />
      ))}
      <g transform="scale(1.3)">
        <Emblem i={i} />
      </g>
      <g transform="translate(0 260)">
        <path d="M-190 -36 H190 Q210 0 190 36 H-190 Q-210 0 -190 -36 Z" fill={P.vellum} stroke={P.ink} strokeWidth={3} />
        <text y={-2} textAnchor="middle" fontFamily={FELL} fontSize={32} fill={P.ink}>{r.title}</text>
        <text y={28} textAnchor="middle" fontFamily={FELL} fontSize={22} fontStyle="italic" fill={P.vermD}>{r.sub}</text>
      </g>
    </g>
  );
};

/** Speech scroll: fixed width, bottom centre, unrolls when a line is spoken. */
const Scroll: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  const u = interpolate(ms - page.startMs, [0, 260], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', bottom: 70, left: '50%', width: 1040, marginLeft: -520, height: 70, transform: `scaleX(${lerp(0.15, 1, u)})`}}>
      <svg width={1040} height={70} style={{position: 'absolute', inset: 0}}>
        <path d="M30 6 H1010 Q1036 35 1010 64 H30 Q4 35 30 6 Z" fill={P.vellum} stroke={P.ink} strokeWidth={3} />
        <path d="M10 6 Q30 20 30 35 Q30 50 10 64 Z M1030 6 Q1010 20 1010 35 Q1010 50 1030 64 Z" fill="#D9C79E" stroke={P.ink} strokeWidth={2} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FELL, fontSize: 36, color: P.ink, opacity: u}}>{text}</div>
    </div>
  );
};

export const StyleGilded: React.FC = () => {
  const f = useCurrentFrame();
  // the light inside the picture: a soft travelling hotspot that makes the gold flash
  const lx = f < T.weird ? interpolate(f, [0, T.again, T.weird], [1700, 600, 1300], cl) : 300 + Math.max(0, topicAt(f)) * 440 + Math.sin(f / 12) * 120;
  const ly = f < T.weird ? interpolate(f, [0, T.weird], [180, 500], cl) : 480;
  return (
    <AbsoluteFill style={{background: P.ultraD, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <GoldLeafDefs />
          <UltraDefs />
          <radialGradient id="goldLight" gradientUnits="userSpaceOnUse" cx={lx} cy={ly} r={520}>
            <stop offset="0" stopColor="#FFE9A8" stopOpacity={0.85} />
            <stop offset="0.35" stopColor="#F5C860" stopOpacity={0.35} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
        </defs>
        {f < T.weird ? <SceneA /> : <SceneB />}
        <Frame />
        {/* star flashes where the light is brightest */}
        {[0, 1, 2].map((k) => {
          const ph = (f + k * 11) % 33;
          if (ph > 10) return null;
          const x = lx + Math.cos(k * 2.1) * 90;
          const y = ly + Math.sin(k * 2.1) * 60;
          const r = 22 * Math.sin((ph / 10) * Math.PI);
          return <path key={k} d={`M${x} ${y - r} L${x + r * 0.15} ${y} L${x} ${y + r} L${x - r * 0.15} ${y} Z M${x - r} ${y} L${x} ${y + r * 0.15} L${x + r} ${y} L${x} ${y - r * 0.15} Z`} fill="#FFF6D8" opacity={0.9} />;
        })}
      </svg>
      <Scroll />
      <SampleAudio
        sfx={[
          {at: 10, file: 'pro/shimmer', volume: 0.3},
          {at: T.again, file: 'ding', volume: 0.3},
          {at: T.weird, file: 'pro/shimmer', volume: 0.3},
          ...STARTS.map((s) => ({at: s, file: 'pop', volume: 0.3})),
        ]}
      />
    </AbsoluteFill>
  );
};
