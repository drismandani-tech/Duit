import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadBarlow} from '@remotion/google-fonts/BarlowSemiCondensed';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "80s Cel Anime" sample: flat two-tone cels with hard shadow and highlight shapes and coloured outlines,
 * over an airbrushed night city with backlit neon, played back as videotape on a CRT.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code and characters here are original.
 */

const {fontFamily: COND} = loadBarlow('normal', {weights: ['600', '800'], subsets: ['latin']});
const {fontFamily: CONDI} = loadBarlow('italic', {weights: ['800'], subsets: ['latin']});

const C = {
  sky0: '#120C35',
  sky1: '#3B1F6E',
  sky2: '#B23F86',
  bldg: '#150F33',
  bldg2: '#231A4D',
  win: '#FFD36B',
  magenta: '#FF3FA4',
  cyan: '#3FE6FF',
  cream: '#FFF1B0',
  // cel colours for the $100 hero (fill / shadow / highlight / line)
  g: '#7ED6A0',
  gS: '#3E9A78',
  gH: '#D6FFE6',
  gL: '#1D5A4A',
  scarf: '#FF4B5C',
};

const twos = (f: number) => Math.floor(f / 2);
const threes = (f: number) => Math.floor(f / 3);

/* ---------- painted plate (built once) ---------- */

const City: React.FC<{offset: number}> = ({offset}) => {
  const bldgs = useMemo(
    () =>
      new Array(26).fill(0).map((_, i) => {
        const w = 90 + random(`bw${i}`) * 140;
        const h = 260 + random(`bh${i}`) * 520;
        return {x: i * 150 - 200, w, h, far: i % 2 === 0};
      }),
    [],
  );
  return (
    <g transform={`translate(${-offset} 0)`}>
      {bldgs.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={820 - b.h * (b.far ? 0.8 : 1)} width={b.w} height={b.h} fill={b.far ? C.bldg2 : C.bldg} />
          {new Array(Math.floor(b.h / 40)).fill(0).map((_, r) =>
            new Array(Math.floor(b.w / 30)).fill(0).map((__, c) =>
              random(`w${i}-${r}-${c}`) > 0.62 ? (
                <rect key={`${r}-${c}`} x={b.x + 10 + c * 30} y={820 - b.h * (b.far ? 0.8 : 1) + 20 + r * 40} width={14} height={20} fill={C.win} opacity={b.far ? 0.45 : 0.85} filter="url(#glowS)" />
              ) : null,
            ),
          )}
        </g>
      ))}
    </g>
  );
};

/** Backlit neon sign: text glowing through the frame. */
const Neon: React.FC<{x: number; y: number; text: string; color: string; size: number; flicker?: boolean}> = ({x, y, text, color, size, flicker}) => {
  const f = useCurrentFrame();
  const on = flicker ? random(`fl${threes(f)}`) > 0.18 : true;
  return (
    <g opacity={on ? 1 : 0.35}>
      <text x={x} y={y} fontFamily={CONDI} fontWeight={800} fontSize={size} fill="none" stroke={color} strokeWidth={size * 0.09} filter="url(#glowL)" textAnchor="middle">
        {text}
      </text>
      <text x={x} y={y} fontFamily={CONDI} fontWeight={800} fontSize={size} fill="none" stroke="#FFFFFF" strokeWidth={size * 0.025} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

/* ---------- the cel: a $100 bill hero with a scarf ---------- */

const Hero: React.FC<{x: number; y: number; s: number; eyes: 'calm' | 'wide' | 'shut'}> = ({x, y, s, eyes}) => {
  const f = useCurrentFrame();
  const k = twos(f);
  const bob = (k % 4 < 2 ? 0 : 3);
  // scarf as a ribbon driven by a travelling sine, 4-drawing cycle
  const ph = (k % 4) * (Math.PI / 2);
  const scarf = new Array(9).fill(0).map((_, i) => [150 + i * 46, 70 + Math.sin(ph + i * 0.8) * (8 + i * 3) + i * 4] as [number, number]);
  const top = scarf.map((p) => `${p[0]},${p[1] - 14}`).join(' L');
  const bot = scarf.slice().reverse().map((p) => `${p[0]},${p[1] + 14}`).join(' L');
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d={`M${top} L${bot} Z`} fill={C.scarf} stroke="#8A1C2E" strokeWidth={4} />
      {/* body: fill, hard shadow crescent, hard highlight, coloured outline */}
      <rect x={-170} y={-100} width={340} height={200} rx={18} fill={C.g} />
      <path d="M60 -100 H152 Q170 -100 170 -82 V82 Q170 100 152 100 H-40 Q60 60 60 -100 Z" fill={C.gS} />
      <path d="M-160 -86 Q-150 -96 -120 -96 H-40 Q-120 -80 -150 -10 Z" fill={C.gH} />
      <rect x={-170} y={-100} width={340} height={200} rx={18} fill="none" stroke={C.gL} strokeWidth={6} />
      <text x={-150} y={-56} fontFamily={COND} fontWeight={800} fontSize={40} fill={C.gL}>100</text>
      <text x={150} y={84} textAnchor="end" fontFamily={COND} fontWeight={800} fontSize={40} fill={C.gL}>100</text>
      {/* almond eyes, lash line flicking outward, two highlights */}
      {[-50, 50].map((ex, i) => (
        <g key={i} transform={`translate(${ex} -6) scale(${i ? -1 : 1} 1)`}>
          {eyes === 'shut' ? (
            <path d="M-34 4 Q0 14 30 2" stroke={C.gL} strokeWidth={6} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <path d={`M-34 6 Q-4 ${eyes === 'wide' ? -40 : -28} 30 -6 Q8 ${eyes === 'wide' ? 34 : 24} -34 6 Z`} fill="#FFFFFF" />
              <ellipse cx={0} cy={2} rx={eyes === 'wide' ? 9 : 13} ry={eyes === 'wide' ? 14 : 19} fill="#2A2F7A" />
              <circle cx={-4} cy={-6} r={5} fill="#FFFFFF" />
              <circle cx={5} cy={8} r={2.5} fill="#FFFFFF" />
              <path d={`M-38 8 Q-4 ${eyes === 'wide' ? -46 : -34} 36 -10`} stroke={C.gL} strokeWidth={7} fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
      ))}
      <path d="M-14 56 Q0 62 14 56" stroke={C.gL} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- scenes ---------- */

const SpeedLines: React.FC<{color: string; seed: number}> = ({color, seed}) => {
  const f = useCurrentFrame();
  const k = twos(f);
  return (
    <g>
      {new Array(60).fill(0).map((_, i) => {
        const a = random(`a${seed}-${i}`) * Math.PI * 2;
        const r0 = 260 + random(`r${k}-${i}`) * 200;
        return <path key={i} d={`M${960 + Math.cos(a) * r0} ${540 + Math.sin(a) * r0} L${960 + Math.cos(a) * 1400} ${540 + Math.sin(a) * 1400}`} stroke={color} strokeWidth={4 + random(`w${seed}-${i}`) * 10} opacity={0.75} />;
      })}
    </g>
  );
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const pan = f * 1.2;
  const impact = f >= T.again && f < T.again + 2;
  const zoom = interpolate(f, [T.again + 2, T.again + 40], [1, 1.18], {...cl, easing: Easing.out(Easing.cubic)});
  const titleOn = f >= 4 && (f > 14 || threes(f) % 2 === 0);
  if (impact) {
    return (
      <g>
        <rect width={1920} height={1080} fill="#FFFFFF" />
        <SpeedLines color="#000" seed={1} />
        <g style={{filter: 'brightness(0)'}}>
          <Hero x={960} y={560} s={1.4} eyes="wide" />
        </g>
      </g>
    );
  }
  return (
    <>
    <g transform={`translate(960 600) scale(${zoom}) translate(-960 -600)`}>
      <City offset={pan} />
      <Neon x={lerp(560, 520, f / 266)} y={330} text="$100 × 19.9B" color={C.magenta} size={92} />
      <Neon x={lerp(1420, 1380, f / 266)} y={470} text="$1 × 15.2B" color={C.cyan} size={64} flicker />
      {/* wet street with reflections */}
      <rect y={820} width={1920} height={260} fill="#0A0720" />
      <g transform="translate(0 1640) scale(1 -1)" opacity={0.35} filter="url(#wet)">
        <City offset={pan} />
      </g>
      {/* rooftop ledge + hero */}
      <path d="M1100 1080 L1220 760 L1920 760 L1920 1080 Z" fill="#0E0A24" />
      <path d="M1220 760 L1920 760" stroke={C.magenta} strokeWidth={4} filter="url(#glowS)" />
      <Hero x={1420} y={640} s={1.1} eyes={f > T.again ? 'wide' : f % 90 < 4 ? 'shut' : 'calm'} />
    </g>
      {titleOn && f < T.again ? (
        <text x={110} y={190} fontFamily={CONDI} fontWeight={800} fontSize={96} fill="url(#chrome)" stroke="#2A0B4A" strokeWidth={4} paintOrder="stroke" filter="url(#glowS)">
          MORE HUNDREDS THAN ONES
        </text>
      ) : null}
      {f >= T.never ? (
        <text x={110} y={190} fontFamily={CONDI} fontWeight={800} fontSize={72} fill="url(#chrome)" stroke="#2A0B4A" strokeWidth={4} paintOrder="stroke">
          SEEN ONE LATELY?
        </text>
      ) : null}
    </>
  );
};

const CARDS = [
  {title: 'NOT PAPER', sub: '75% COTTON / 25% LINEN', color: '#2D6BFF'},
  {title: 'IT WEARS OUT', sub: 'EVERY BILL HAS A LIFESPAN', color: '#FF7A2D'},
  {title: '$100,000 BILL', sub: "YOU CAN'T OWN ONE", color: '#B03CFF'},
  {title: 'THE PENNY', sub: 'COST 3.7¢ TO MAKE 1¢', color: '#FF2D55'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const CardIcon: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  if (i === 0)
    return (
      <g>
        {new Array(6).fill(0).map((_, k) => (
          <path key={k} d={`M-140 ${-70 + k * 28} Q0 ${-90 + k * 28 + Math.sin(twos(f) / 2 + k) * 8} 140 ${-70 + k * 28}`} stroke="#FFFFFF" strokeWidth={10} fill="none" />
        ))}
      </g>
    );
  if (i === 1)
    return (
      <g>
        <path d="M-80 -120 H80 L10 0 L80 120 H-80 L-10 0 Z" fill="#FFE2C4" stroke="#7A2A00" strokeWidth={6} />
        <path d="M-60 -100 H60 L0 -10 Z" fill="#FFB347" />
        <path d="M-12 110 H12 L0 90 Z" fill="#FFB347" transform={`scale(${1 + (twos(f) % 20) / 6} 1)`} />
      </g>
    );
  if (i === 2)
    return (
      <g>
        <circle r={130} fill="#6A5A8A" stroke="#2A1A4A" strokeWidth={8} />
        <path d="M90 -90 A130 130 0 0 1 120 40 L100 30 A110 110 0 0 0 76 -76 Z" fill="#B7A6E0" />
        {new Array(6).fill(0).map((_, k) => (
          <rect key={k} x={-8} y={-128} width={16} height={36} fill="#2A1A4A" transform={`rotate(${k * 60 + twos(f) * 3})`} />
        ))}
        <circle r={40} fill="#2A1A4A" />
      </g>
    );
  return (
    <g>
      <circle r={120} fill="#D9824A" stroke="#6A2A10" strokeWidth={8} />
      <path d="M-100 -50 Q-60 -110 0 -116 Q-70 -80 -90 -20 Z" fill="#FFD0A8" />
      <path d="M100 40 Q60 110 0 116 Q80 80 110 0 Z" fill="#A4552A" />
      <text y={36} textAnchor="middle" fontFamily={CONDI} fontWeight={800} fontSize={110} fill="#6A2A10">1¢</text>
    </g>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const a = topicAt(f);
  if (a < 0) {
    // light sweep across the held hero cel
    const sweep = interpolate(f, [T.weird, T.paper], [-600, 2400], cl);
    return (
      <g>
        <rect width={1920} height={1080} fill={C.sky0} />
        <SpeedLines color={C.sky1} seed={4} />
        <Hero x={960} y={520} s={1.6} eyes="calm" />
        <rect x={sweep} y={0} width={180} height={1080} fill="#FFFFFF" opacity={0.25} transform="skewX(-20)" />
        <text x={960} y={900} textAnchor="middle" fontFamily={CONDI} fontWeight={800} fontSize={90} fill="url(#chrome)" stroke="#2A0B4A" strokeWidth={4} paintOrder="stroke" filter="url(#glowS)">
          EVEN WEIRDER
        </text>
      </g>
    );
  }
  const card = CARDS[a];
  const t = f - STARTS[a];
  const slide = interpolate(twos(t), [0, 4], [1400, 0], {...cl, easing: Easing.out(Easing.cubic)});
  const sweep = interpolate(t, [6, 30], [-600, 2400], cl);
  return (
    <g>
      <rect width={1920} height={1080} fill={card.color} />
      <SpeedLines color="#FFFFFF" seed={10 + a} />
      <g transform={`translate(${620 + slide} 520) scale(1.45)`}>
        <CardIcon i={a} />
      </g>
      <g transform={`translate(${-slide} 0)`}>
        <text x={1000} y={500} fontFamily={CONDI} fontWeight={800} fontSize={110} fill="url(#chrome)" stroke="#1A0630" strokeWidth={6} paintOrder="stroke">
          {card.title}
        </text>
        <rect x={1000} y={530} width={card.sub.length * 26} height={60} fill="#1A0630" />
        <text x={1016} y={574} fontFamily={COND} fontWeight={800} fontSize={40} fill={C.cream}>{card.sub}</text>
        <text x={1000} y={380} fontFamily={COND} fontWeight={800} fontSize={34} fill="#FFFFFF" letterSpacing={8}>FILE 0{a + 1}</text>
      </g>
      <rect x={sweep} y={0} width={140} height={1080} fill="#FFFFFF" opacity={0.28} transform="skewX(-20)" />
    </g>
  );
};

/* ---------- tape + CRT ---------- */

const Subs: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 96, left: 0, right: 0, textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 54, color: C.cream, textShadow: '3px 3px 0 #1A0F12, -3px -3px 0 #1A0F12, 3px -3px 0 #1A0F12, -3px 3px 0 #1A0F12, 0 4px 0 #1A0F12, 0 -4px 0 #1A0F12, 4px 0 0 #1A0F12, -4px 0 0 #1A0F12, -6px 0 2px rgba(255,0,80,0.5), 6px 0 2px rgba(0,200,255,0.5)'}}>
      {text}
    </div>
  );
};

const Crt: React.FC = () => {
  const f = useCurrentFrame();
  const band = (f * 7) % 1200 - 60;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 4px)'}} />
      <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, rgba(255,0,0,0.04) 0px, rgba(0,255,0,0.04) 2px, rgba(0,0,255,0.04) 4px)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: band, height: 40, background: 'rgba(255,255,255,0.05)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

export const StyleCelAnime: React.FC = () => {
  const f = useCurrentFrame();
  const flash = (f >= T.weird && f < T.weird + 3) || STARTS.some((s) => f >= s && f < s + 2);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, filter: 'saturate(1.15) contrast(1.05)'}}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.sky0} />
            <stop offset="0.55" stopColor={C.sky1} />
            <stop offset="0.8" stopColor={C.sky2} />
          </linearGradient>
          <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7FD4FF" />
            <stop offset="0.48" stopColor="#FFFFFF" />
            <stop offset="0.52" stopColor="#7A4BD6" />
            <stop offset="0.78" stopColor="#FF6FB0" />
            <stop offset="1" stopColor="#FFD36B" />
          </linearGradient>
          <filter id="glowS" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowL" x="-30%" y="-80%" width="160%" height="260%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="wet">
            <feGaussianBlur stdDeviation="3 8" />
          </filter>
        </defs>
        <rect width={1920} height={1080} fill="url(#sky)" />
        {f < T.weird ? <SceneA /> : <SceneB />}
        {flash ? <rect width={1920} height={1080} fill="#FFFFFF" opacity={0.8} /> : null}
      </svg>
      <Subs />
      <Crt />
      <SampleAudio
        sfx={[
          {at: 4, file: 'pro/shimmer', volume: 0.3},
          {at: T.again, file: 'pro/impact', volume: 0.5},
          {at: T.weird, file: 'pro/whoosh', volume: 0.4},
          {at: T.paper, file: 'pro/whoosh', volume: 0.3},
          {at: T.life, file: 'pro/whoosh', volume: 0.3},
          {at: T.gold, file: 'pro/whoosh', volume: 0.3},
          {at: T.coin, file: 'pro/whoosh', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
