import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadTitan} from '@remotion/google-fonts/TitanOne';
import {loadFont as loadLilita} from '@remotion/google-fonts/LilitaOne';
import {loadFont as loadMarker} from '@remotion/google-fonts/PermanentMarker';
import {loadFont as loadVT} from '@remotion/google-fonts/VT323';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {SampleAudio, T, cl, lerp} from './common';
import {useCaptionPage} from './common';

/**
 * "Microgame" sample: a rapid-fire party game. One shouted command, a few seconds, one action, one result,
 * and every microgame drawn in a different medium (crayon, Swiss type, pixel, riso, terminal, blueprint, woodcut),
 * held together by a party stage with a TV, a lives board and a fuse timer.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code and characters here are original.
 */

const {fontFamily: TITAN} = loadTitan('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: LILITA} = loadLilita('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: MARKER} = loadMarker('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: VT} = loadVT('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: INTER} = loadInter('normal', {weights: ['500', '900'], subsets: ['latin']});

const H = {
  ground: '#2A0F5C',
  ray: '#3A1878',
  magenta: '#FF2E88',
  gold: '#FFC928',
  cyan: '#1FD1D1',
  ink: '#140A26',
  ok: '#2FD37A',
  fail: '#FF3B3B',
};

// TV screen rectangle on the home stage
const SX = 470;
const SY = 140;
const SW = 980;
const SH = 560;

type Game = {from: number; to: number; cmd: string; result: 'ok' | 'fail'; medium: string};
const GAMES: Game[] = [
  {from: 0, to: T.again, cmd: 'COUNT!', result: 'ok', medium: 'crayon'},
  {from: T.again, to: T.never, cmd: 'AGAIN!', result: 'ok', medium: 'swiss'},
  {from: T.never, to: T.weird, cmd: 'FIND A $100!', result: 'fail', medium: 'pixel'},
  {from: T.paper, to: T.life, cmd: 'FEEL IT!', result: 'ok', medium: 'riso'},
  {from: T.life, to: T.gold, cmd: 'SURVIVE!', result: 'fail', medium: 'terminal'},
  {from: T.gold, to: T.coin, cmd: 'GRAB IT!', result: 'fail', medium: 'blueprint'},
  {from: T.coin, to: T.end + 3, cmd: 'MINT IT!', result: 'fail', medium: 'woodcut'},
];
const resultAt = (g: Game) => g.to - Math.min(22, Math.floor((g.to - g.from) * 0.3));

/* ---------- media (each drawn inside the TV screen, 980 × 560) ---------- */

const Crayon: React.FC<{t: number}> = ({t}) => {
  const n100 = Math.min(10, Math.floor(t / 5));
  const n1 = Math.min(8, Math.floor(t / 6));
  return (
    <g>
      <rect width={SW} height={SH} fill="#F4EFE3" />
      <g filter="url(#crayon)">
        {new Array(n100).fill(0).map((_, i) => (
          <rect key={i} x={220 + (i % 2) * 8} y={420 - i * 32} width={200} height={26} rx={4} fill="#5BBF6A" stroke="#2B3A8C" strokeWidth={5} />
        ))}
        {new Array(n1).fill(0).map((_, i) => (
          <rect key={i} x={560 + (i % 2) * 8} y={420 - i * 32} width={200} height={26} rx={4} fill="#C9C3B5" stroke="#2B3A8C" strokeWidth={5} />
        ))}
        <path d="M120 460 Q490 450 860 462" stroke="#2B3A8C" strokeWidth={7} fill="none" />
      </g>
      <text x={320} y={520} textAnchor="middle" fontFamily={MARKER} fontSize={44} fill="#2B3A8C">$100: {(19.9 * Math.min(1, t / 50)).toFixed(1)}B</text>
      <text x={660} y={520} textAnchor="middle" fontFamily={MARKER} fontSize={44} fill="#2B3A8C">$1: {(15.2 * Math.min(1, t / 50)).toFixed(1)}B</text>
      {/* hero: a little bill with a red bow tie */}
      <g transform="translate(830 330) rotate(-8)" filter="url(#crayon)">
        <rect x={-50} y={-30} width={100} height={60} rx={6} fill="#C9C3B5" stroke="#2B3A8C" strokeWidth={5} />
        <circle cx={-15} cy={-6} r={5} fill="#2B3A8C" />
        <circle cx={15} cy={-6} r={5} fill="#2B3A8C" />
        <path d="M-10 30 l10 8 l10 -8 l-10 -8 z" fill="#E0362C" />
      </g>
    </g>
  );
};

const Swiss: React.FC<{t: number}> = ({t}) => {
  const w = interpolate(t, [0, 10], [0, 1], {...cl, easing: Easing.bezier(0.7, 0, 0.2, 1)});
  return (
    <g>
      <rect width={SW} height={SH} fill="#F2F0EA" />
      <rect x={60} y={60} width={860 * w} height={3} fill="#111" />
      <text x={60} y={110} fontFamily={INTER} fontWeight={500} fontSize={22} fill="#111">Read that again — notes in circulation</text>
      <text x={52} y={330} fontFamily={INTER} fontWeight={900} fontSize={190} letterSpacing={-8} fill="#111">19.9</text>
      <text x={560} y={330} fontFamily={INTER} fontWeight={900} fontSize={190} letterSpacing={-8} fill="#9A978F">15.2</text>
      <circle cx={505} cy={262} r={34 * w} fill="#E30613" />
      <text x={60} y={400} fontFamily={INTER} fontWeight={500} fontSize={26} fill="#111">$100 notes, billions</text>
      <text x={566} y={400} fontFamily={INTER} fontWeight={500} fontSize={26} fill="#111">$1 notes, billions</text>
      <rect x={60} y={460} width={70} height={42} fill="#C9C3B5" />
      <rect x={124} y={500} width={14} height={8} fill="#E30613" />
    </g>
  );
};

const Pixel: React.FC<{t: number}> = ({t}) => {
  const items = ['RECEIPT', 'RECEIPT', 'GYM CARD', '$5 BILL'];
  const cur = Math.min(3, Math.floor(t / 18));
  return (
    <g shapeRendering="crispEdges">
      <rect width={SW} height={SH} fill="#1A1C2C" />
      <rect x={80} y={70} width={520} height={420} fill="#5D275D" />
      <rect x={100} y={90} width={480} height={380} fill="#B13E53" />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={140} y={120 + i * 85} width={400} height={64} fill={i === 3 ? '#A7F070' : '#F4F4F4'} />
          <text x={170} y={164 + i * 85} fontFamily={VT} fontSize={44} fill="#1A1C2C">{it}</text>
        </g>
      ))}
      <path d={`M${560 + (Math.floor(t / 4) % 2) * 6} ${140 + cur * 85} h30 v-10 l20 22 l-20 22 v-10 h-30 z`} fill="#FFCD75" transform={`rotate(180 ${590} ${152 + cur * 85})`} />
      <rect x={660} y={120} width={260} height={150} fill="#29366F" />
      <text x={680} y={170} fontFamily={VT} fontSize={40} fill="#73EFF7">$100 FOUND:</text>
      <text x={680} y={230} fontFamily={VT} fontSize={64} fill="#FFCD75">0</text>
    </g>
  );
};

const Riso: React.FC<{t: number}> = ({t}) => {
  const k = Math.floor(t / 3);
  return (
    <g>
      <rect width={SW} height={SH} fill="#F5EEDC" />
      <g style={{mixBlendMode: 'multiply'}}>
        {new Array(9).fill(0).map((_, i) => (
          <rect key={`a${i}`} x={180 + i * 70} y={80} width={34} height={330} fill="#FF48B0" opacity={0.85} />
        ))}
      </g>
      <g style={{mixBlendMode: 'multiply'}} transform={`translate(${4 + (k % 2)} 3)`}>
        {new Array(6).fill(0).map((_, i) => (
          <path key={`b${i}`} d={`M160 ${110 + i * 52} Q490 ${90 + i * 52 + Math.sin(t / 5 + i) * 10} 820 ${110 + i * 52}`} stroke="#0078BF" strokeWidth={26} fill="none" opacity={0.85} />
        ))}
      </g>
      <text x={490} y={480} textAnchor="middle" fontFamily={LILITA} fontSize={54} fill="#0078BF">75% COTTON · 25% LINEN</text>
      <text x={494} y={484} textAnchor="middle" fontFamily={LILITA} fontSize={54} fill="#FF48B0" style={{mixBlendMode: 'multiply'}}>75% COTTON · 25% LINEN</text>
    </g>
  );
};

const Terminal: React.FC<{t: number}> = ({t}) => {
  const life = Math.max(0, 1 - t / 80);
  const lines = ['> RUN BILL.EXE', '> CHECKING CONDITION...', `> LIFESPAN [${'#'.repeat(Math.round(life * 20)).padEnd(20, '.')}]`, life <= 0.05 ? '> NOTE WORN OUT. SHRED.' : '> FOLDING... CRUMPLING...'];
  return (
    <g>
      <rect width={SW} height={SH} fill="#120A02" />
      {lines.map((l, i) => (
        <text key={i} x={60} y={110 + i * 80} fontFamily={VT} fontSize={58} fill="#FFB000" filter="url(#phosphor)">
          {l.slice(0, Math.max(0, Math.floor((t - i * 8) * 2.2)))}
          {i === lines.length - 1 && Math.floor(t / 8) % 2 ? '█' : ''}
        </text>
      ))}
      {new Array(70).fill(0).map((_, i) => (
        <rect key={i} x={0} y={i * 8} width={SW} height={3} fill="#000" opacity={0.35} />
      ))}
    </g>
  );
};

const Blueprint: React.FC<{t: number}> = ({t}) => {
  const reach = interpolate(t, [0, 50], [0, 1], cl);
  const denied = t > 60;
  return (
    <g>
      <rect width={SW} height={SH} fill="#1D3F80" />
      {new Array(25).fill(0).map((_, i) => (
        <path key={i} d={`M${i * 40} 0 V${SH}`} stroke="#3A6DA8" strokeWidth={1} />
      ))}
      <rect x={560} y={150} width={320} height={160} fill="none" stroke="#E7F0F9" strokeWidth={4} />
      <text x={720} y={246} textAnchor="middle" fontFamily={INTER} fontWeight={900} fontSize={52} fill="#E7F0F9">$100,000</text>
      <rect x={530} y={110} width={380} height={240} fill="none" stroke="#E7F0F9" strokeWidth={2} strokeDasharray="14 8" />
      <text x={530} y={96} fontFamily={INTER} fontWeight={500} fontSize={22} fill="#E7F0F9">GLASS CASE · NOT FOR PUBLIC</text>
      {/* reaching hand */}
      <g transform={`translate(${lerp(-60, denied ? 300 : 420, reach)} 230)`}>
        <path d="M-400 0 H0" stroke="#E7F0F9" strokeWidth={4} />
        <path d="M0 -30 h50 q20 0 20 15 v30 q0 15 -20 15 h-50 z" fill="none" stroke="#E7F0F9" strokeWidth={4} />
      </g>
      {denied ? <text x={490} y={470} textAnchor="middle" fontFamily={INTER} fontWeight={900} fontSize={60} fill="#E7F0F9">ACCESS DENIED</text> : null}
    </g>
  );
};

const Woodcut: React.FC<{t: number}> = ({t}) => {
  const press = Math.abs(Math.sin(t / 6));
  const cost = Math.min(3.7, (t / 40) * 3.7);
  return (
    <g>
      <rect width={SW} height={SH} fill="#F2EBDD" />
      {new Array(40).fill(0).map((_, i) => (
        <path key={i} d={`M0 ${i * 14} q490 ${random(`wc${i}`) * 10 - 5} ${SW} 0`} stroke="#111" strokeWidth={1.4} opacity={0.18} />
      ))}
      <rect x={180} y={60 + press * 120} width={180} height={120} fill="#111" />
      <rect x={260} y={0} width={20} height={60 + press * 120} fill="#111" />
      <circle cx={270} cy={380} r={90} fill="#111" />
      <circle cx={270} cy={380} r={74} fill="#F2EBDD" />
      <text x={270} y={410} textAnchor="middle" fontFamily={TITAN} fontSize={80} fill="#111">1¢</text>
      <text x={500} y={200} fontFamily={TITAN} fontSize={40} fill="#111">VALUE</text>
      <rect x={500} y={220} width={100} height={40} fill="#111" />
      <text x={500} y={330} fontFamily={TITAN} fontSize={40} fill="#111">COST</text>
      <rect x={500} y={350} width={100 * cost} height={40} fill="#D7261E" />
      <text x={510 + 100 * cost} y={384} fontFamily={TITAN} fontSize={34} fill="#D7261E">{cost.toFixed(1)}¢</text>
    </g>
  );
};

const MEDIA: Record<string, React.FC<{t: number}>> = {crayon: Crayon, swiss: Swiss, pixel: Pixel, riso: Riso, terminal: Terminal, blueprint: Blueprint, woodcut: Woodcut};

/* ---------- home stage ---------- */

const Stage: React.FC<{lives: number; stage: number}> = ({lives, stage}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={1920} height={1080} fill={H.ground} />
      <g transform={`translate(960 420) rotate(${f * 0.4})`}>
        {new Array(18).fill(0).map((_, i) => (
          <path key={i} d="M0 0 L-140 -1500 L140 -1500 Z" fill={H.ray} transform={`rotate(${i * 20})`} />
        ))}
      </g>
      {/* TV cabinet */}
      <rect x={SX - 50} y={SY - 50} width={SW + 100} height={SH + 140} rx={46} fill={H.ink} transform="translate(14 14)" />
      <rect x={SX - 50} y={SY - 50} width={SW + 100} height={SH + 140} rx={46} fill={H.magenta} stroke={H.ink} strokeWidth={9} />
      <rect x={SX - 12} y={SY - 12} width={SW + 24} height={SH + 24} rx={20} fill={H.ink} />
      {/* lives board */}
      <g transform="translate(90 220)">
        <rect width={300} height={170} rx={24} fill={H.ink} transform="translate(10 10)" />
        <rect width={300} height={170} rx={24} fill={H.gold} stroke={H.ink} strokeWidth={8} />
        <text x={150} y={52} textAnchor="middle" fontFamily={TITAN} fontSize={34} fill={H.ink}>LIVES</text>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} transform={`translate(${45 + i * 70} 110) scale(${i < lives ? 1 : 0.8})`} d="M0 10 C-30 -10 -24 -36 0 -22 C24 -36 30 -10 0 10 L0 26 Z" fill={i < lives ? H.fail : '#5a4a2a'} stroke={H.ink} strokeWidth={5} />
        ))}
      </g>
      {/* stage badge */}
      <g transform="translate(1550 230) rotate(6)">
        <circle r={110} fill={H.ink} transform="translate(10 10)" />
        <circle r={110} fill={H.cyan} stroke={H.ink} strokeWidth={8} />
        <text y={-14} textAnchor="middle" fontFamily={TITAN} fontSize={30} fill={H.ink}>STAGE</text>
        <text y={58} textAnchor="middle" fontFamily={TITAN} fontSize={84} fill="#FFFFFF" stroke={H.ink} strokeWidth={8} paintOrder="stroke">{stage}</text>
      </g>
    </g>
  );
};

/** The fuse timer under the screen: one knot per beat, the spark passes each knot on the beat. */
const Fuse: React.FC<{g: Game}> = ({g}) => {
  const f = useCurrentFrame();
  const r = resultAt(g);
  const p = interpolate(f, [g.from, r], [0, 1], cl);
  const knots = Math.max(2, Math.round((r - g.from) / 15));
  const y = SY + SH + 46;
  const x0 = SX + 40;
  const x1 = SX + SW - 40;
  const sx = lerp(x0, x1, p);
  return (
    <g>
      <path d={`M${sx} ${y} H${x1}`} stroke="#FFF2D0" strokeWidth={8} strokeLinecap="round" />
      {new Array(knots + 1).fill(0).map((_, i) => {
        const kx = lerp(x0, x1, i / knots);
        return kx >= sx ? <circle key={i} cx={kx} cy={y} r={9} fill="#FFF2D0" stroke={H.ink} strokeWidth={3} /> : null;
      })}
      {p < 1 ? (
        <g>
          <circle cx={sx} cy={y} r={16 + (f % 4) * 2} fill={H.gold} />
          <circle cx={sx} cy={y} r={8} fill="#FFFFFF" />
        </g>
      ) : null}
    </g>
  );
};

/** Command word: slams in over ~3 frames, holds, then shrinks into a corner tag. */
const Command: React.FC<{g: Game}> = ({g}) => {
  const f = useCurrentFrame();
  const t = f - g.from;
  if (t < 0) return null;
  const slam = t < 3 ? lerp(2.4, 1, t / 3) : 1;
  const tag = interpolate(t, [16, 22], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const x = lerp(960, SX + 150, tag);
  const y = lerp(470, SY + 50, tag);
  const s = slam * lerp(1, 0.36, tag);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) skewX(-8) rotate(-4)`}>
      {tag < 0.5 ? (
        <g>
          {new Array(16).fill(0).map((_, i) => (
            <path key={i} d="M0 0 L-60 -520 L60 -520 Z" fill={H.gold} opacity={0.9} transform={`rotate(${i * 22.5 + t * 2})`} />
          ))}
        </g>
      ) : null}
      <text x={10} y={50} textAnchor="middle" fontFamily={TITAN} fontSize={150} fill={H.magenta} stroke={H.ink} strokeWidth={22} strokeLinejoin="round">{g.cmd}</text>
      <text x={0} y={40} textAnchor="middle" fontFamily={TITAN} fontSize={150} fill="#FFFFFF" stroke={H.ink} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">{g.cmd}</text>
    </g>
  );
};

const ResultStamp: React.FC<{g: Game}> = ({g}) => {
  const f = useCurrentFrame();
  const r = resultAt(g);
  if (f < r) return null;
  const t = f - r;
  const s = t < 3 ? lerp(2.2, 1, t / 3) : 1;
  const ok = g.result === 'ok';
  return (
    <g transform={`translate(${SX + SW - 150} ${SY + SH - 130}) scale(${s}) rotate(-10)`}>
      <circle r={100} fill={ok ? H.ok : H.fail} stroke={H.ink} strokeWidth={10} />
      <path d={ok ? 'M-48 0 L-12 38 L52 -40' : 'M-40 -40 L40 40 M40 -40 L-40 40'} stroke="#FFFFFF" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
};

const Card: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 36, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#FFF2D0', border: `6px solid ${H.ink}`, borderRadius: 22, boxShadow: `8px 8px 0 ${H.ink}`, padding: '8px 30px', fontFamily: LILITA, fontSize: 44, color: H.ink}}>
        🔊 {text}
      </div>
    </div>
  );
};

export const StyleMicrogame: React.FC = () => {
  const f = useCurrentFrame();
  const g = GAMES.find((x) => f >= x.from && f < x.to);
  const fails = GAMES.filter((x) => x.result === 'fail' && f >= resultAt(x) + 4).length;
  const lives = 4 - fails;
  const stage = f < T.weird ? 1 : 2;
  const Medium = g ? MEDIA[g.medium] : null;
  // push into the screen at each game start
  const push = g ? interpolate(f - g.from, [0, 7], [1.12, 1], {...cl, easing: Easing.out(Easing.cubic)}) : 1;
  const intermission = !g;
  return (
    <AbsoluteFill style={{background: H.ground, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="crayon">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(f / 2) % 5} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
          </filter>
          <filter id="phosphor">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="screen">
            <rect x={SX} y={SY} width={SW} height={SH} rx={10} />
          </clipPath>
        </defs>
        <Stage lives={lives} stage={stage} />
        <g clipPath="url(#screen)">
          {Medium && g ? (
            <g transform={`translate(${SX + SW / 2} ${SY + SH / 2}) scale(${push}) translate(${-SW / 2} ${-SH / 2})`}>
              <Medium t={f - g.from} />
            </g>
          ) : (
            <g>
              <rect x={SX} y={SY} width={SW} height={SH} fill={H.ink} />
              <text x={960} y={400} textAnchor="middle" fontFamily={TITAN} fontSize={110} fill={H.gold} transform={`rotate(${Math.sin(f / 4) * 3} 960 400)`}>
                SPEED UP!
              </text>
              <text x={960} y={500} textAnchor="middle" fontFamily={LILITA} fontSize={48} fill="#FFFFFF">weirder wallet facts ahead</text>
            </g>
          )}
        </g>
        {g ? (
          <>
            <Fuse g={g} />
            <ResultStamp g={g} />
            <Command g={g} />
          </>
        ) : null}
        {intermission && f >= T.weird && f < T.weird + 16 ? (
          <text x={960} y={1000} textAnchor="middle" fontFamily={TITAN} fontSize={60} fill={H.cyan}>STAGE 2</text>
        ) : null}
      </svg>
      <Card />
      <SampleAudio
        sfx={[
          ...GAMES.flatMap((x) => [
            {at: x.from, file: 'pro/impact', volume: 0.35},
            {at: resultAt(x), file: x.result === 'ok' ? 'ding' : 'thud', volume: 0.45},
          ]),
          {at: T.weird, file: 'pro/riser', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
