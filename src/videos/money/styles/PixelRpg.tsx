import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadPixel} from '@remotion/google-fonts/Silkscreen';
import {SampleAudio, T, cl, topicAt, useCaptionPage} from './common';

/**
 * "Pixel RPG" sample: the hook told the way a mid-90s console role-playing game would tell it.
 * 320×180 pixels scaled ×6, a limited palette, a typing dialog box with a portrait, status and item menus.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all sprites and code here are original.
 */

const {fontFamily: PIX} = loadPixel('normal', {weights: ['400', '700'], subsets: ['latin']});

// Sweetie 16 palette (free palette by GrafxKid)
const P: Record<string, string> = {
  k: '#1a1c2c',
  p: '#5d275d',
  r: '#b13e53',
  o: '#ef7d57',
  y: '#ffcd75',
  l: '#a7f070',
  g: '#38b764',
  d: '#257179',
  n: '#29366f',
  b: '#3b5dc9',
  s: '#41a6f6',
  c: '#73eff7',
  w: '#f4f4f4',
  v: '#94b0c2',
  m: '#566c86',
  q: '#333c57',
};

/** Draw an ASCII sprite map as pixel rects ('.' = transparent). */
const Sprite: React.FC<{map: string[]; x: number; y: number; flip?: boolean; tint?: (c: string) => string}> = ({map, x, y, flip, tint}) => (
  <g>
    {map.flatMap((row, j) =>
      row.split('').map((ch, i) => {
        if (ch === '.') return null;
        const col = P[ch];
        const xx = flip ? x + row.length - 1 - i : x + i;
        return <rect key={`${i}-${j}`} x={Math.round(xx)} y={Math.round(y + j)} width={1} height={1} fill={tint ? tint(col) : col} />;
      }),
    )}
  </g>
);

const HERO_A = [
  '....kkkk....',
  '...kyyyyk...',
  '..kyywyyok..',
  '..kykyykok..',
  '..kyyyyyok..',
  '...kyooook..',
  '....kkkk....',
  '...krrrrk...',
  '..kbbwbbbk..',
  '..kbbbbbbk..',
  '...kbbbbk...',
  '...knk.knk..',
  '...kk...kk..',
];
const HERO_B = [...HERO_A.slice(0, 11), '....knknk...', '....kk.kk...'];

const PORTRAIT = [
  '....kkkkkkkk....',
  '..kkyyyyyyyykk..',
  '.kyyyyyywwyyyok.',
  '.kyyyyyywyyyyok.',
  'kyyyyyyyyyyyyyok',
  'kyykkyyyyykkyyok',
  'kyykwyyyyykwyyok',
  'kyyyyyyyyyyyyyok',
  'kyyyyyyyyyyyyyok',
  'kyyyyrrrrrryyyok',
  '.kyyyyrrrryyyok.',
  '.kyyyyyyyyyyook.',
  '..kkoooooooookk.',
  '....kkkkkkkk....',
];

const ICONS: string[][] = [
  [
    '............',
    '.kkkkkkkkkk.',
    '.kwvwvwvwvk.',
    '.kvwvwvwvwk.',
    '.kwvwvwvwvk.',
    '.kvwvwvwvwk.',
    '.kwvwvwvwvk.',
    '.kvwvwvwvwk.',
    '.kkkkkkkkkk.',
    '............',
  ],
  [
    '.kkkkkkkkkk.',
    '..kyyyyyyk..',
    '...kyyyyk...',
    '....kyyk....',
    '.....kk.....',
    '....k..k....',
    '...k.oo.k...',
    '..k.oooo.k..',
    '.kkkkkkkkkk.',
  ],
  [
    '............',
    'kkkkkkkkkkkk',
    'kllglllllglk',
    'klgggyygggl k',
    'klggyyyyggl k',
    'klgggyygggl k',
    'kllglllllglk',
    'kkkkkkkkkkkk',
    '............',
  ].map((r) => r.replace(/ /g, '')),
  [
    '...kkkkkk...',
    '..kooooook..',
    '.koyyooooook',
    '.koyoooooook',
    'koooookooook',
    'kooookkooook',
    'koooookooook',
    '.kooookooook',
    '..kooooook..',
    '...kkkkkk...',
  ],
];

/* ---------- UI ---------- */

/** RPG window: ink / white / silver border, dithered blue fill. */
const Win: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={P.k} />
    <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} fill={P.w} />
    <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} fill={P.v} />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="url(#dither)" />
    {children}
  </g>
);

const Txt: React.FC<{x: number; y: number; children: React.ReactNode; color?: string; size?: number; bold?: boolean}> = ({x, y, children, color = P.w, size = 8, bold}) => (
  <>
    <text x={x + 0.6} y={y + 0.6} fontFamily={PIX} fontWeight={bold ? 700 : 400} fontSize={size} fill={P.k}>{children}</text>
    <text x={x} y={y} fontFamily={PIX} fontWeight={bold ? 700 : 400} fontSize={size} fill={color}>{children}</text>
  </>
);

/** Typed text: characters appear at ~40 chars per second. */
const typed = (text: string, f: number, at: number) => text.slice(0, Math.max(0, Math.floor((f - at) * 1.35)));

const Dialog: React.FC = () => {
  const {page, ms} = useCaptionPage();
  const f = useCurrentFrame();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  const n = Math.floor(((ms - page.startMs) / 1000) * 40);
  const done = n >= text.length;
  return (
    <Win x={4} y={134} w={312} h={42}>
      <rect x={9} y={139} width={32} height={32} fill={P.n} />
      <Sprite map={PORTRAIT} x={17} y={148 - ((Math.floor(f / 8) % 2) && !done ? 1 : 0)} />
      <Txt x={48} y={147} color={P.y} size={7} bold>BUCK</Txt>
      <Txt x={48} y={160} size={6.4}>{text.slice(0, n)}</Txt>
      {done && Math.floor(f / 8) % 2 ? <path d="M303 166 h6 l-3 4 z" fill={P.w} /> : null}
    </Win>
  );
};

/** One-line system window at the top. */
const SysMsg: React.FC<{at: number; until: number; text: string}> = ({at, until, text}) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  const slide = Math.round(interpolate(f, [at, at + 6], [-20, 0], cl));
  return (
    <g transform={`translate(0 ${slide})`}>
      <Win x={60} y={4} w={200} h={18}>
        <Txt x={68} y={16} size={6}>{typed(text, f, at)}</Txt>
      </Win>
    </g>
  );
};

/* ---------- scenes ---------- */

const Vault: React.FC = () => (
  <g>
    <rect width={320} height={180} fill={P.q} />
    {/* brick wall */}
    {new Array(8).fill(0).map((_, j) =>
      new Array(21).fill(0).map((__, i) => <rect key={`${i}-${j}`} x={i * 16 - (j % 2) * 8 + 1} y={j * 9 + 1} width={14} height={7} fill={j % 3 === 0 ? P.n : P.m} opacity={0.55} />),
    )}
    {/* vault door */}
    <circle cx={160} cy={42} r={30} fill={P.v} />
    <circle cx={160} cy={42} r={26} fill={P.m} />
    <circle cx={160} cy={42} r={8} fill={P.v} />
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <rect key={k} x={159} y={20} width={2} height={14} fill={P.v} transform={`rotate(${k * 60} 160 42)`} />
    ))}
    {/* floor tiles */}
    {new Array(20).fill(0).map((_, i) =>
      new Array(5).fill(0).map((__, j) => <rect key={`f${i}-${j}`} x={i * 16} y={72 + j * 16} width={16} height={16} fill={(i + j) % 2 ? P.m : P.q} />),
    )}
  </g>
);

const Pile: React.FC<{x: number; value: number; a: string; b: string; at: number}> = ({x, value, a, b, at}) => {
  const f = useCurrentFrame();
  const layers = Math.round(value * 2);
  const shown = Math.min(layers, Math.max(0, Math.floor((f - at) / 1.2)));
  return (
    <g>
      {new Array(shown).fill(0).map((_, i) => (
        <g key={i}>
          <rect x={x} y={124 - i * 2} width={28} height={2} fill={i % 2 ? a : b} />
          <rect x={x} y={124 - i * 2} width={1} height={2} fill={P.k} />
          <rect x={x + 27} y={124 - i * 2} width={1} height={2} fill={P.k} />
        </g>
      ))}
      <rect x={x} y={126} width={28} height={1} fill={P.k} />
    </g>
  );
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const heroX = Math.round(interpolate(f, [0, 36], [-14, 70], cl));
  const walking = f < 36;
  const step = Math.floor(f / 4) % 2;
  const bars = interpolate(f, [46, 70], [0, 1], cl);
  const shake = f >= T.again && f < T.again + 8 ? [3, -3, 2, -2, 1, -1, 1, 0][f - T.again] : 0;
  return (
    <g transform={`translate(${shake} 0)`}>
      <Vault />
      <Pile x={150} value={19.9} a={P.g} b={P.l} at={20} />
      <Pile x={196} value={15.2} a={P.v} b={P.w} at={28} />
      <Txt x={150} y={133} size={6} color={P.l} bold>$100</Txt>
      <Txt x={200} y={133} size={6} color={P.w} bold>$1</Txt>
      <g transform={`translate(${heroX} ${100 - (walking && step ? 1 : 0)}) scale(2)`}>
        <Sprite map={walking && step ? HERO_B : HERO_A} x={0} y={0} />
      </g>
      {f >= T.again && f < T.again + 40 ? (
        <g>
          <rect x={heroX + 8} y={84} width={9} height={12} fill={P.w} />
          <rect x={heroX + 12} y={86} width={2} height={5} fill={P.r} />
          <rect x={heroX + 12} y={93} width={2} height={2} fill={P.r} />
        </g>
      ) : null}
      {/* status window */}
      {f >= 40 ? (
        <Win x={232} y={28} w={84} h={46}>
          <Txt x={238} y={39} size={6} color={P.y} bold>BILLIONS</Txt>
          <Txt x={238} y={51} size={5}>$100</Txt>
          <Txt x={286} y={51} size={6} color={P.l}>{(19.9 * bars).toFixed(1)}</Txt>
          <rect x={238} y={53} width={72 * bars} height={3} fill={P.g} />
          <Txt x={238} y={64} size={5}>$1</Txt>
          <Txt x={286} y={64} size={6}>{(15.2 * bars).toFixed(1)}</Txt>
          <rect x={238} y={66} width={72 * (15.2 / 19.9) * bars} height={3} fill={P.v} />
        </Win>
      ) : null}
      <SysMsg at={4} until={T.again} text="You entered the MONEY VAULT." />
      <SysMsg at={T.again} until={T.never} text="$100 NOTE leads by 4.7 billion!" />
      <SysMsg at={T.never} until={T.weird} text="Your wallet: 0 x $100 NOTE..." />
    </g>
  );
};

const ITEMS = [
  {name: 'COTTON NOTE', desc: ['Not paper at all!', '75% cotton, 25% linen.']},
  {name: 'WORN BILL', desc: ['Every note wears out', 'and gets replaced.']},
  {name: '$100,000 NOTE', desc: ['KEY ITEM. Real, but', "you can't own one."]},
  {name: 'PENNY', desc: ['Worth 1 cent.', 'Cost 3.7 cents to make.']},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const a = topicAt(f);
  const bob = Math.floor(f / 8) % 2;
  const sold = f >= T.coin + 50;
  return (
    <g>
      <rect width={320} height={180} fill={P.k} />
      {new Array(40).fill(0).map((_, i) => (
        <rect key={i} x={(i * 37) % 320} y={(i * 53 + Math.floor(f / 3)) % 130} width={1} height={1} fill={i % 3 ? P.m : P.c} />
      ))}
      <Win x={8} y={8} w={138} h={100}>
        <Txt x={16} y={21} size={8} color={P.y} bold>ITEMS</Txt>
        <rect x={16} y={24} width={122} height={1} fill={P.v} />
        {ITEMS.map((it, i) =>
          f >= STARTS[i] ? (
            <Txt key={i} x={26} y={38 + i * 16} size={6} color={i === 3 && sold ? P.m : a === i ? P.w : P.v}>
              {it.name}
              {i === 3 && sold ? ' x0' : ' x1'}
            </Txt>
          ) : null,
        )}
        {a >= 0 ? <path d={`M${16 + bob} ${33 + a * 16} h5 l2 2 l-2 2 h-5 z`} fill={P.w} /> : null}
        {a < 0 ? <Txt x={18} y={60} size={6} color={P.v}>Opening wallet...</Txt> : null}
      </Win>
      <Win x={154} y={8} w={158} h={100}>
        {a >= 0 ? (
          <>
            <g transform={`translate(${210} ${18}) scale(3)`}>
              <Sprite map={ICONS[a]} x={0} y={0} tint={i3(a, sold)} />
            </g>
            {f - STARTS[a] < 20
              ? [0, 1, 2, 3].map((k) => {
                  const ang = (k / 4) * Math.PI * 2 + (f - STARTS[a]) / 4;
                  const r = 10 + (f - STARTS[a]);
                  return <rect key={k} x={Math.round(228 + Math.cos(ang) * r)} y={Math.round(32 + Math.sin(ang) * r)} width={2} height={2} fill={P.y} />;
                })
              : null}
            <Txt x={162} y={72} size={7} color={P.y} bold>{ITEMS[a].name}</Txt>
            <Txt x={162} y={86} size={5.5}>{typed(ITEMS[a].desc[0], f, STARTS[a] + 4)}</Txt>
            <Txt x={162} y={97} size={5.5}>{typed(ITEMS[a].desc[1], f, STARTS[a] + 20)}</Txt>
          </>
        ) : null}
      </Win>
      <SysMsg at={T.coin + 50} until={T.end + 10} text="The PENNY was discontinued!" />
    </g>
  );
};

const i3 = (a: number, sold: boolean) => (c: string) => (a === 3 && sold ? (c === P.k ? P.k : P.m) : c);

/** Mosaic dissolve to white and back, in Bayer order. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const Mosaic: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const t = f - (at - 8);
  if (t < 0 || t > 16) return null;
  const level = t <= 8 ? t * 2 : (16 - t) * 2;
  return (
    <g>
      {new Array(20).fill(0).map((_, i) =>
        new Array(12).fill(0).map((__, j) => (BAYER[(i % 4) + (j % 4) * 4] < level ? <rect key={`${i}-${j}`} x={i * 16} y={j * 16} width={16} height={16} fill={P.w} /> : null)),
      )}
    </g>
  );
};

export const StylePixelRpg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: P.k}}>
      <svg width="1920" height="1080" viewBox="0 0 320 180" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="dither" width="2" height="2" patternUnits="userSpaceOnUse">
            <rect width="2" height="2" fill={P.n} />
            <rect width="1" height="1" fill={P.b} />
            <rect x="1" y="1" width="1" height="1" fill={P.b} />
          </pattern>
        </defs>
        {f < T.weird ? <SceneA /> : <SceneB />}
        <Dialog />
        <Mosaic at={T.weird} />
      </svg>
      <SampleAudio
        sfx={[
          {at: 4, file: 'pro/tick', volume: 0.25},
          {at: 40, file: 'pro/pop', volume: 0.3},
          {at: T.again, file: 'pro/impact', volume: 0.4},
          {at: T.weird - 8, file: 'pro/riser', volume: 0.3},
          {at: T.paper, file: 'pro/shimmer', volume: 0.3},
          {at: T.life, file: 'pro/shimmer', volume: 0.3},
          {at: T.gold, file: 'pro/shimmer', volume: 0.3},
          {at: T.coin, file: 'pro/shimmer', volume: 0.3},
          {at: T.coin + 50, file: 'pro/tick', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
