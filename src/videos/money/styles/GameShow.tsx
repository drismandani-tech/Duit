import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadFredoka} from '@remotion/google-fonts/Fredoka';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Game Show" sample: a flat-vector variety show. Toy bean contestants with thick ink outlines hop on a
 * fixed beat, candy-coloured sets change hue every round, round cards, scoreboards and judgement words.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code and characters here are original.
 */

const {fontFamily: ROUND} = loadFredoka('normal', {weights: ['600', '700'], subsets: ['latin']});

const INK = '#1B1530';
const CREAM = '#FFF4DC';
const SETS = {
  yellow: ['#FFC93C', '#FFD96B'],
  pink: ['#FF6FA8', '#FF8FBD'],
  sky: ['#45B7F5', '#6CC9FA'],
  orange: ['#FF9A3C', '#FFB466'],
  lime: ['#8FD14F', '#A8E070'],
  navy: ['#283A8F', '#344AA6'],
};
const GREEN = '#2FBF71';
const GREY = '#B9BCC9';

const BEAT = 15; // 120 bpm
const back = Easing.bezier(0.34, 1.7, 0.64, 1);

const hopY = (f: number, phase = 0, h = 22) => {
  const t = (((f + phase) % BEAT) + BEAT) % BEAT / BEAT;
  return -4 * h * t * (1 - t);
};
const hitSq = (f: number, at: number) => {
  const t = (f - at) / 30;
  if (t < 0 || t > 0.4) return 1;
  return 1 + Math.sin(t * 30) * Math.exp(-t * 10) * 0.25;
};

/** Outlined telop text: ink stroke painted under the fill. */
const Telop: React.FC<{x: number; y: number; text: string; size: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; rot?: number}> = ({x, y, text, size, fill = '#FFFFFF', anchor = 'middle', rot = 0}) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <text x={x + size * 0.06} y={y + size * 0.08} textAnchor={anchor} fontFamily={ROUND} fontWeight={700} fontSize={size} fill={INK} stroke={INK} strokeWidth={size * 0.28} strokeLinejoin="round">
      {text}
    </text>
    <text x={x} y={y} textAnchor={anchor} fontFamily={ROUND} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.28} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
  </g>
);

/** Set: one hue, scrolling diagonal stripes, a floor band with an ink line. */
const Set: React.FC<{hue: [string, string] | string[]}> = ({hue}) => {
  const f = useCurrentFrame();
  const off = (f * 2) % 120;
  return (
    <g>
      <rect width={1920} height={1080} fill={hue[0]} />
      {new Array(30).fill(0).map((_, i) => (
        <path key={i} d={`M${i * 120 - 1080 + off} 0 l1080 1080 h60 l-1080 -1080 Z`} fill={hue[1]} />
      ))}
      <rect y={820} width={1920} height={260} fill={INK} opacity={0.25} />
      <rect y={814} width={1920} height={10} fill={INK} />
    </g>
  );
};

/** Bean contestant: rounded body, mitten arms, oval eyes, accessory, name tag. */
const Bean: React.FC<{x: number; y: number; color: string; name: string; acc: 'crown' | 'curl'; phase?: number; shout?: boolean; sad?: boolean; sq?: number; s?: number}> = ({x, y, color, name, acc, phase = 0, shout, sad, sq = 1, s = 1}) => {
  const f = useCurrentFrame();
  const hy = sad ? 0 : hopY(f, phase);
  const blink = (f + phase * 7) % 80 < 3;
  return (
    <g transform={`translate(${x} ${y + hy}) scale(${s / sq} ${s * sq})`}>
      {/* hard offset shadow */}
      <path d="M-90 -40 Q-100 -240 0 -250 Q100 -240 90 -40 Q90 0 0 0 Q-90 0 -90 -40 Z" fill={INK} transform="translate(12 10)" />
      {/* arms */}
      <g transform={`rotate(${shout ? -140 : sad ? 20 : -20 + Math.sin(f / 4) * 10} -80 -120)`}>
        <path d="M-80 -120 L-150 -110" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M-80 -120 L-150 -110" stroke={color} strokeWidth={10} strokeLinecap="round" />
        <circle cx={-158} cy={-110} r={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      </g>
      <g transform={`rotate(${shout ? 140 : sad ? -20 : 20 - Math.sin(f / 4) * 10} 80 -120)`}>
        <path d="M80 -120 L150 -110" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M80 -120 L150 -110" stroke={color} strokeWidth={10} strokeLinecap="round" />
        <circle cx={158} cy={-110} r={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      </g>
      <path d="M-90 -40 Q-100 -240 0 -250 Q100 -240 90 -40 Q90 0 0 0 Q-90 0 -90 -40 Z" fill={color} stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={-70} rx={50} ry={40} fill="#FFFFFF" opacity={0.35} />
      {/* accessory */}
      {acc === 'crown' ? <path d="M-40 -244 L-46 -290 L-20 -266 L0 -298 L20 -266 L46 -290 L40 -244 Z" fill="#FFD23F" stroke={INK} strokeWidth={7} strokeLinejoin="round" /> : <path d="M0 -250 q-10 -40 20 -44 q24 0 8 24" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {/* face */}
      {[-30, 30].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-170} rx={15} ry={blink ? 3 : 22} fill={INK} />
          {blink ? null : <circle cx={ex + 5} cy={-178} r={5} fill="#FFFFFF" />}
        </g>
      ))}
      {shout ? <ellipse cx={0} cy={-122} rx={22} ry={18} fill={INK} /> : sad ? <path d="M-20 -116 Q0 -130 20 -116" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /> : <path d="M-22 -128 Q0 -106 22 -128" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
      {/* name tag */}
      <rect x={-56} y={-62} width={112} height={44} rx={10} fill={CREAM} stroke={INK} strokeWidth={6} />
      <text x={0} y={-30} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={30} fill={INK}>{name}</text>
    </g>
  );
};

/** Burst: star + ring + speed lines. */
const Burst: React.FC<{x: number; y: number; at: number; color: string}> = ({x, y, at, color}) => {
  const f = useCurrentFrame();
  const t = (f - at) / 14;
  if (t < 0 || t > 1) return null;
  const r = lerp(40, 260, Easing.out(Easing.cubic)(t));
  return (
    <g opacity={1 - t}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={18 * (1 - t)} />
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M${x + Math.cos(a) * r * 0.8} ${y + Math.sin(a) * r * 0.8} L${x + Math.cos(a) * r * 1.3} ${y + Math.sin(a) * r * 1.3}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Round card that pops in, holds, then shrinks into a corner sticker banner. */
const RoundCard: React.FC<{at: number; round: string; title: string; color: string}> = ({at, round, title, color}) => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [at, at + 8], [0, 1], {...cl, easing: back});
  const tuck = interpolate(f, [at + 16, at + 23], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  if (pop <= 0) return null;
  const x = lerp(960, 300, tuck);
  const y = lerp(470, 90, tuck);
  const s = lerp(1, 0.42, tuck) * pop;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lerp(-3, -5, tuck)})`}>
      <rect x={-520} y={-170} width={1040} height={340} rx={40} fill={INK} transform="translate(14 14)" />
      <rect x={-520} y={-170} width={1040} height={340} rx={40} fill={color} stroke={INK} strokeWidth={10} />
      <rect x={-490} y={-140} width={980} height={280} rx={28} fill={CREAM} stroke={INK} strokeWidth={6} />
      <text x={0} y={-50} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={54} fill={INK} letterSpacing={6}>{round}</text>
      <Telop x={0} y={90} text={title} size={110} fill="#FFD23F" />
    </g>
  );
};

/** Scoreboard: typewriter number in a cream plate. */
const Score: React.FC<{x: number; y: number; at: number; value: number; color: string}> = ({x, y, at, value, color}) => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [at, at + 8], [0, 1], {...cl, easing: back});
  if (pop <= 0) return null;
  const steps = Math.floor(interpolate(f, [at + 4, at + 4 + BEAT * 2], [0, 8], cl));
  const v = ((value * steps) / 8).toFixed(1);
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <rect x={-170} y={-80} width={340} height={160} rx={28} fill={INK} transform="translate(12 12)" />
      <rect x={-170} y={-80} width={340} height={160} rx={28} fill={color} stroke={INK} strokeWidth={8} />
      <Telop x={0} y={30} text={`${v}B`} size={96} />
      <text x={0} y={66} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={17} fill={INK}>NOTES IN CIRCULATION</text>
    </g>
  );
};

/* ---------- scenes ---------- */

const RoundOne: React.FC = () => {
  const f = useCurrentFrame();
  const sad = f >= T.again;
  return (
    <g>
      <Set hue={SETS.yellow} />
      <RoundCard at={0} round="ROUND 1" title="WHO'S MORE?" color={SETS.orange[0]} />
      <Score x={620} y={240} at={40} value={19.9} color={GREEN} />
      <Score x={1300} y={240} at={48} value={15.2} color={GREY} />
      <Bean x={620} y={812} color={GREEN} name="$100" acc="crown" shout={f >= T.again && f < T.again + 20} sq={hitSq(f, T.again)} />
      <Bean x={1300} y={812} color={GREY} name="$1" acc="curl" phase={7} sad={sad} sq={hitSq(f, T.again)} />
      <Burst x={620} y={540} at={T.again} color="#FFFFFF" />
      {f >= T.again ? (
        <g transform={`translate(620 500) scale(${interpolate(f, [T.again, T.again + 6], [0, 1], {...cl, easing: back})})`}>
          <Telop x={0} y={0} text="WINNER!" size={104} fill="#FF6FA8" rot={-6} />
        </g>
      ) : null}
      {f >= T.never ? (
        <g transform={`translate(1500 600) scale(${interpolate(f, [T.never, T.never + 6], [0, 1], {...cl, easing: back})}) rotate(6)`}>
          <rect x={-230} y={-50} width={460} height={100} rx={20} fill={INK} transform="translate(10 10)" />
          <rect x={-230} y={-50} width={460} height={100} rx={20} fill={SETS.pink[0]} stroke={INK} strokeWidth={8} />
          <Telop x={0} y={20} text="SEEN ONE LATELY?" size={50} />
        </g>
      ) : null}
    </g>
  );
};

const ROUNDS = [
  {set: SETS.pink, round: 'ROUND 2', title: 'IS IT PAPER?', judge: 'NOPE!', note: '75% cotton · 25% linen'},
  {set: SETS.sky, round: 'ROUND 3', title: 'BILL LIFESPAN', judge: 'EXPIRES!', note: 'every note wears out'},
  {set: SETS.lime, round: 'ROUND 4', title: '$100,000 BILL', judge: 'LOCKED!', note: "real, but you can't own one"},
  {set: SETS.orange, round: 'ROUND 5', title: 'THE PENNY', judge: 'STOPPED!', note: 'cost 3.7¢ to make 1¢'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const Prop: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const sq = 1 + Math.sin((f / BEAT) * Math.PI * 2) * 0.03;
  const body =
    i === 0 ? (
      <g>
        <rect x={-180} y={-110} width={360} height={220} rx={24} fill={CREAM} stroke={INK} strokeWidth={10} />
        {new Array(5).fill(0).map((_, k) => <path key={k} d={`M-150 ${-70 + k * 36} Q0 ${-90 + k * 36} 150 ${-70 + k * 36}`} stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" />)}
      </g>
    ) : i === 1 ? (
      <g>
        <circle r={150} fill={CREAM} stroke={INK} strokeWidth={10} />
        <path d={`M0 0 V-110 M0 0 L${Math.cos(f / 6) * 80} ${Math.sin(f / 6) * 80}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle r={14} fill={INK} />
      </g>
    ) : i === 2 ? (
      <g>
        <rect x={-220} y={-110} width={440} height={220} rx={24} fill={GREEN} stroke={INK} strokeWidth={10} />
        <text x={-50} y={26} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={78} fill={INK}>100,000</text>
        <rect x={150} y={20} width={120} height={100} rx={16} fill="#FFD23F" stroke={INK} strokeWidth={9} />
        <path d="M174 20 V-10 A36 36 0 0 1 246 -10 V20" stroke={INK} strokeWidth={14} fill="none" />
      </g>
    ) : (
      <g>
        <circle r={150} fill="#E08A4F" stroke={INK} strokeWidth={10} />
        <circle r={120} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="6 12" />
        <text y={50} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={150} fill={CREAM} stroke={INK} strokeWidth={10} paintOrder="stroke">1¢</text>
      </g>
    );
  return <g transform={`translate(960 520) scale(${2 - sq} ${sq})`}>{body}</g>;
};

const Bonus: React.FC = () => (
  <g>
    <Set hue={SETS.navy} />
    <RoundCard at={T.weird} round="BONUS ROUNDS" title="WEIRDER STUFF!" color={SETS.pink[0]} />
    <Bean x={300} y={812} color={GREEN} name="$100" acc="crown" />
    <Bean x={1620} y={812} color={GREY} name="$1" acc="curl" phase={7} />
  </g>
);

const LaterRounds: React.FC = () => {
  const f = useCurrentFrame();
  const a = topicAt(f);
  const r = ROUNDS[a];
  const st = STARTS[a];
  const judgeAt = st + 26;
  return (
    <g>
      <Set hue={r.set} />
      <RoundCard at={st} round={r.round} title={r.title} color={CREAM} />
      {f >= st + 18 ? <Prop i={a} /> : null}
      <Bean x={240} y={812} color={GREEN} name="$100" acc="crown" s={0.8} shout={f >= judgeAt && f < judgeAt + 12} sq={hitSq(f, judgeAt)} />
      <Bean x={1680} y={812} color={GREY} name="$1" acc="curl" phase={7} s={0.8} shout={f >= judgeAt && f < judgeAt + 12} sq={hitSq(f, judgeAt)} />
      <Burst x={960} y={520} at={judgeAt} color="#FFFFFF" />
      {f >= judgeAt ? (
        <g transform={`translate(960 320) scale(${interpolate(f, [judgeAt, judgeAt + 6], [0, 1], {...cl, easing: back})})`}>
          <Telop x={0} y={0} text={r.judge} size={130} fill="#FFD23F" rot={-5} />
        </g>
      ) : null}
      {f >= st + 32 ? (
        <g transform={`translate(960 760) scale(${interpolate(f, [st + 32, st + 38], [0, 1], {...cl, easing: back})})`}>
          <rect x={-r.note.length * 14 - 30} y={-40} width={r.note.length * 28 + 60} height={80} rx={18} fill={CREAM} stroke={INK} strokeWidth={7} />
          <text y={16} textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize={44} fill={INK}>{r.note}</text>
        </g>
      ) : null}
    </g>
  );
};

const Subs: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 26, left: 0, right: 0, textAlign: 'center'}}>
      <span style={{fontFamily: ROUND, fontWeight: 700, fontSize: 52, color: '#FFFFFF', WebkitTextStroke: `14px ${INK}`, paintOrder: 'stroke fill'}}>{text}</span>
    </div>
  );
};

export const StyleGameShow: React.FC = () => {
  const f = useCurrentFrame();
  const cuts = [T.weird, ...STARTS];
  const flash = cuts.some((c) => f >= c && f < c + 2);
  return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {f < T.weird ? <RoundOne /> : f < T.paper ? <Bonus /> : <LaterRounds />}
        {flash ? <rect width={1920} height={1080} fill="#FFFFFF" opacity={0.85} /> : null}
      </svg>
      <Subs />
      <SampleAudio
        sfx={[
          {at: 0, file: 'pro/whoosh', volume: 0.3},
          {at: 40, file: 'pro/pop', volume: 0.35},
          {at: 48, file: 'pro/pop', volume: 0.35},
          {at: T.again, file: 'pro/impact', volume: 0.45},
          {at: T.again, file: 'ding', volume: 0.35},
          {at: T.never, file: 'pro/pop', volume: 0.35},
          {at: T.weird, file: 'pro/whoosh', volume: 0.35},
          ...STARTS.flatMap((s) => [
            {at: s, file: 'pro/whoosh', volume: 0.3},
            {at: s + 26, file: 'pro/impact', volume: 0.35},
          ]),
        ]}
      />
    </AbsoluteFill>
  );
};
