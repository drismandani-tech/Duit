import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadFredoka} from '@remotion/google-fonts/Fredoka';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: ROUND} = loadFredoka('normal', {weights: ['500', '600', '700'], subsets: ['latin']});

const C = {
  bg: '#FFF3DC',
  bg2: '#CFEFE0',
  ink: '#22223B',
  green: '#3DBE7A',
  greenD: '#23824F',
  grey: '#B8BFB3',
  greyD: '#7E877A',
  yellow: '#FFC83D',
  pink: '#FF6F91',
  blue: '#4C8DFF',
  orange: '#FF8A3D',
  white: '#FFFFFF',
};

const useSpr = (delay: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 11, stiffness: 140, ...cfg}});
};

type Mood = 'happy' | 'meh' | 'shock' | 'proud';

/** Original mascot: a little banknote with a face, arms and legs. */
const Buck: React.FC<{value: string; tone: 'green' | 'grey'; mood: Mood; x: number; y: number; s?: number; seed?: number; wave?: boolean}> = ({value, tone, mood, x, y, s = 1, seed = 0, wave}) => {
  const f = useCurrentFrame();
  const body = tone === 'green' ? C.green : C.grey;
  const dark = tone === 'green' ? C.greenD : C.greyD;
  const bounce = Math.abs(Math.sin((f + seed * 10) / 9));
  const hop = mood === 'happy' || mood === 'proud' ? bounce * 26 : Math.sin(f / 20 + seed) * 3;
  const squash = 1 - (mood === 'happy' ? (1 - bounce) * 0.06 : 0);
  const blink = (f + seed * 37) % 96 < 4 ? 0.1 : 1;
  const eyeR = mood === 'shock' ? 22 : 17;
  const pup = mood === 'shock' ? 6 : 9;
  const arm = wave ? Math.sin(f / 4) * 30 : mood === 'shock' ? -60 : 10;
  const mouth =
    mood === 'shock'
      ? <ellipse cx="150" cy="104" rx="14" ry="18" fill={C.ink} />
      : mood === 'meh'
        ? <path d="M132 104 Q150 98 168 104" stroke={C.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
        : <path d="M126 96 Q150 126 174 96 Z" fill={C.ink} />;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) translateY(${-hop}px) scale(${s}, ${s * squash})`, transformOrigin: 'bottom center'}}>
      <svg width="300" height="250" viewBox="0 0 300 250" style={{overflow: 'visible'}}>
        {/* legs */}
        <path d={`M110 170 L ${104 - bounce * 6} 236`} stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
        <path d={`M190 170 L ${196 + bounce * 6} 236`} stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
        <ellipse cx={98 - bounce * 6} cy="240" rx="20" ry="9" fill={C.ink} />
        <ellipse cx={202 + bounce * 6} cy="240" rx="20" ry="9" fill={C.ink} />
        {/* arms */}
        <g transform={`rotate(${-arm} 14 100)`}>
          <path d="M14 100 L -40 130" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
          <circle cx="-44" cy="132" r="13" fill={C.white} stroke={C.ink} strokeWidth="5" />
        </g>
        <g transform={`rotate(${mood === 'shock' ? 60 : -10} 286 100)`}>
          <path d="M286 100 L 340 130" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
          <circle cx="344" cy="132" r="13" fill={C.white} stroke={C.ink} strokeWidth="5" />
        </g>
        {/* body */}
        <rect x="10" y="20" width="280" height="160" rx="26" fill={body} stroke={C.ink} strokeWidth="7" />
        <rect x="26" y="36" width="248" height="128" rx="16" fill="none" stroke={dark} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        <text x="40" y="70" fontFamily={ROUND} fontWeight={700} fontSize="30" fill={dark}>
          {value}
        </text>
        <text x="262" y="160" textAnchor="end" fontFamily={ROUND} fontWeight={700} fontSize="30" fill={dark}>
          {value}
        </text>
        {/* face */}
        <g transform={`translate(0 ${mood === 'meh' ? 4 : 0})`}>
          <ellipse cx="118" cy="72" rx={eyeR} ry={eyeR * blink} fill={C.white} stroke={C.ink} strokeWidth="5" />
          <ellipse cx="182" cy="72" rx={eyeR} ry={eyeR * blink} fill={C.white} stroke={C.ink} strokeWidth="5" />
          {blink > 0.5 ? (
            <>
              <circle cx={mood === 'meh' ? 116 : 122} cy={mood === 'meh' ? 78 : 72} r={pup} fill={C.ink} />
              <circle cx={mood === 'meh' ? 180 : 186} cy={mood === 'meh' ? 78 : 72} r={pup} fill={C.ink} />
            </>
          ) : null}
          {mood === 'meh' ? (
            <>
              <path d="M98 62 H138" stroke={body} strokeWidth="14" />
              <path d="M162 62 H202" stroke={body} strokeWidth="14" />
              <path d="M100 66 H136 M164 66 H200" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
            </>
          ) : null}
          {mood === 'proud' ? <path d="M92 60 H208 L198 86 Q182 92 166 84 L156 70 H144 L134 84 Q118 92 102 86 Z" fill={C.ink} /> : null}
          {mouth}
          <circle cx="92" cy="100" r="10" fill={C.pink} opacity="0.45" />
          <circle cx="208" cy="100" r="10" fill={C.pink} opacity="0.45" />
        </g>
      </svg>
    </div>
  );
};

const Bubble: React.FC<{text: string; x: number; y: number; t: number; color?: string; size?: number}> = ({text, x, y, t, color = C.white, size = 48}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -100%) scale(${t})`,
      transformOrigin: 'bottom center',
      background: color,
      border: `6px solid ${C.ink}`,
      borderRadius: 40,
      padding: '12px 30px',
      fontFamily: ROUND,
      fontWeight: 700,
      fontSize: size,
      color: C.ink,
      whiteSpace: 'nowrap',
      boxShadow: `0 8px 0 ${C.ink}`,
    }}
  >
    {text}
  </div>
);

const Confetti: React.FC<{from: number; x: number; y: number}> = ({from, x, y}) => {
  const f = useCurrentFrame();
  const t = f - from;
  if (t < 0 || t > 45) return null;
  const cols = [C.yellow, C.pink, C.blue, C.green, C.orange];
  return (
    <>
      {new Array(18).fill(0).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const v = 14 + (i % 4) * 4;
        const px = x + Math.cos(a) * v * t * 0.9;
        const py = y + Math.sin(a) * v * t * 0.6 + 0.35 * t * t;
        return <div key={i} style={{position: 'absolute', left: px, top: py, width: 18, height: 10, borderRadius: 4, background: cols[i % 5], transform: `rotate(${t * 20 + i * 30}deg)`, opacity: 1 - t / 45}} />;
      })}
    </>
  );
};

/* ---------------- Scene A ---------------- */
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const a = useSpr(4);
  const b = useSpr(12);
  const bars = interpolate(f, [22, 70], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const head = useSpr(T.never);
  const again = useSpr(T.again);
  const out = interpolate(f, [T.weird - 10, T.weird], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  const oneMood: Mood = f >= T.again ? 'shock' : 'meh';
  return (
    <AbsoluteFill style={{transform: `translateX(${out * -1920}px)`}}>
      {/* ground */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, height: 260, background: '#F4DFB6'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 812, height: 12, background: C.ink, borderRadius: 6}} />
      {/* bars */}
      {[
        {x: 620, v: 19.9, c: C.green, label: '$100 bills'},
        {x: 1300, v: 15.2, c: C.grey, label: '$1 bills'},
      ].map((bar, i) => {
        const h = (bar.v / 19.9) * 330 * bars;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: bar.x - 150, width: 300, top: 812 - h, height: h, background: bar.c, border: `7px solid ${C.ink}`, borderBottom: 'none', borderRadius: '30px 30px 0 0', opacity: 0.35}} />
            <div style={{position: 'absolute', left: bar.x, top: 812 - h - 60, transform: 'translate(-50%,-100%)', textAlign: 'center', opacity: bars > 0.05 ? 1 : 0}}>
              <div style={{fontFamily: ROUND, fontWeight: 600, fontSize: 40, color: C.ink}}>{bar.label}</div>
              <div style={{fontFamily: ROUND, fontWeight: 700, fontSize: 110, lineHeight: 1, color: i === 0 ? C.greenD : C.greyD}}>{(bar.v * bars).toFixed(1)}B</div>
            </div>
          </React.Fragment>
        );
      })}
      <Buck value="$100" tone="green" mood={f > 70 ? 'proud' : 'happy'} x={lerp(-300, 620, a)} y={812} s={1.15} seed={1} />
      <Buck value="$1" tone="grey" mood={oneMood} x={lerp(2200, 1300, b)} y={812} s={0.95} seed={2} />
      <Confetti from={70} x={620} y={420} />
      {f >= T.again ? <Bubble text="Wait... WHAT?!" x={1440} y={560} t={again} color={C.yellow} size={44} /> : null}
      {/* headline */}
      <div style={{position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', transform: `translateY(${lerp(-260, 0, head)}px)`}}>
        <span style={{fontFamily: ROUND, fontWeight: 700, fontSize: 86, color: C.ink}}>
          More <span style={{color: C.white, background: C.green, borderRadius: 22, padding: '0 22px', border: `6px solid ${C.ink}`}}>hundreds</span> than ones!
        </span>
      </div>
      <div style={{position: 'absolute', right: 60, top: 860, fontFamily: ROUND, fontWeight: 500, fontSize: 26, color: C.greyD}}>Source: Federal Reserve, end of 2025</div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene B ---------------- */
const ICONS: {label: string; color: string; draw: (f: number) => React.ReactNode}[] = [
  {
    label: 'Not paper',
    color: C.blue,
    draw: (f) => (
      <g>
        {new Array(6).fill(0).map((_, i) => (
          <path key={i} d={`M30 ${50 + i * 20} Q 100 ${40 + i * 20 + Math.sin(f / 6 + i) * 8} 170 ${50 + i * 20}`} stroke={C.white} strokeWidth="9" fill="none" strokeLinecap="round" />
        ))}
        <path d="M30 90 Q100 70 170 100" stroke={C.pink} strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    label: 'Life expectancy',
    color: C.pink,
    draw: (f) => (
      <g>
        <path d="M100 168 C 20 110, 20 40, 70 40 C 90 40, 100 56, 100 66 C 100 56, 110 40, 130 40 C 180 40, 180 110, 100 168 Z" fill={C.white} />
        <path d={`M40 104 H70 L82 ${80 + Math.sin(f / 3) * 4} L96 128 L110 88 L120 104 H160`} stroke={C.pink} strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    ),
  },
  {
    label: 'Illegal to own',
    color: C.yellow,
    draw: () => (
      <g>
        <rect x="26" y="52" width="148" height="76" rx="10" fill="#FFF7D6" stroke={C.ink} strokeWidth="6" />
        <text x="100" y="102" textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize="26" fill={C.ink}>
          100,000
        </text>
        <rect x="118" y="112" width="58" height="48" rx="8" fill={C.ink} />
        <path d="M128 112 V98 A19 19 0 0 1 166 98 V112" stroke={C.ink} strokeWidth="8" fill="none" />
        <circle cx="147" cy="134" r="6" fill={C.yellow} />
      </g>
    ),
  },
  {
    label: 'Cost 4x its value',
    color: C.orange,
    draw: () => (
      <g>
        <circle cx="90" cy="100" r="58" fill="#E58A4E" stroke={C.ink} strokeWidth="6" />
        <text x="90" y="118" textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize="50" fill={C.ink}>
          1¢
        </text>
        <rect x="120" y="36" width="64" height="40" rx="10" fill={C.white} stroke={C.ink} strokeWidth="5" transform="rotate(14 152 56)" />
        <text x="152" y="64" textAnchor="middle" fontFamily={ROUND} fontWeight={700} fontSize="22" fill={C.ink} transform="rotate(14 152 56)">
          3.7¢
        </text>
      </g>
    ),
  },
];
const STARTS_B = [T.paper, T.life, T.gold, T.coin];

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = useSpr(T.weird, {damping: 14});
  const active = topicAt(f);
  const walletUp = interpolate(f, [T.paper - 8, T.paper + 10], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateX(${lerp(1920, 0, enter)}px)`}}>
      <AbsoluteFill style={{background: C.bg2}} />
      {/* sunburst */}
      <svg width="1920" height="1080" style={{position: 'absolute', opacity: 0.35}}>
        <g transform={`translate(960 600) rotate(${f * 0.3})`}>
          {new Array(16).fill(0).map((_, i) => (
            <path key={i} d="M0 0 L -120 -1400 L 120 -1400 Z" fill={C.white} transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
      </svg>
      <div style={{position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', fontFamily: ROUND, fontWeight: 700, fontSize: 74, color: C.ink}}>
        Even weirder stuff in your <span style={{color: C.greenD}}>wallet</span>
      </div>
      {/* wallet that opens, then slides down to a shelf */}
      <div style={{position: 'absolute', left: 960, top: lerp(600, 1300, walletUp), transform: `translate(-50%,-50%) scale(${lerp(1, 0.55, walletUp)})`}}>
        <svg width="460" height="300" viewBox="0 0 460 300" style={{overflow: 'visible'}}>
          <rect x="20" y="70" width="420" height="220" rx="36" fill="#9B5E34" stroke={C.ink} strokeWidth="8" />
          <rect x="60" y={40 - walletUp * 40} width="340" height="110" rx="14" fill={C.green} stroke={C.ink} strokeWidth="7" />
          <rect x="20" y="130" width="420" height="160" rx="36" fill="#B87445" stroke={C.ink} strokeWidth="8" />
          <circle cx="230" cy="190" r="20" fill={C.yellow} stroke={C.ink} strokeWidth="6" />
        </svg>
      </div>
      {ICONS.map((ic, i) => {
        const s = spring({frame: f - STARTS_B[i], fps, config: {damping: 10, stiffness: 160}});
        if (f < STARTS_B[i]) return null;
        const on = active === i;
        const x = 330 + i * 420;
        const y = lerp(780, 500, s);
        const sc = s * (on ? 1.08 + Math.sin(f / 6) * 0.02 : 0.9);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, textAlign: 'center'}}>
            <div style={{width: 300, height: 300, borderRadius: 150, background: ic.color, border: `8px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on ? 1 : 0.75}}>
              <svg width="220" height="220" viewBox="0 0 200 200">
                {ic.draw(f)}
              </svg>
            </div>
            <div style={{marginTop: 30, fontFamily: ROUND, fontWeight: 700, fontSize: 42, color: C.ink, whiteSpace: 'nowrap'}}>{ic.label}</div>
          </div>
        );
      })}
      <Buck value="$1" tone="grey" mood={f > T.gold ? 'shock' : 'happy'} x={lerp(2100, 1720, interpolate(f, [T.paper + 20, T.paper + 40], [0, 1], cl))} y={1080} s={0.7} seed={5} wave={f < T.gold} />
    </AbsoluteFill>
  );
};

const FlatCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.white, border: `6px solid ${C.ink}`, borderRadius: 999, padding: '10px 34px', boxShadow: `0 7px 0 ${C.ink}`, fontFamily: ROUND, fontWeight: 600, fontSize: 42, color: C.ink, whiteSpace: 'pre'}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? C.greenD : C.ink, display: 'inline-block', transform: on ? 'translateY(-4px) scale(1.08)' : 'none'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleFlat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {f < T.weird + 2 ? <SceneA /> : null}
      {f >= T.weird - 2 ? <SceneB /> : null}
      <FlatCaptions />
      <SampleAudio
        sfx={[
          {at: 4, file: 'pop', volume: 0.45},
          {at: 12, file: 'pop', volume: 0.45},
          {at: 70, file: 'ding', volume: 0.35},
          {at: T.again, file: 'pop', volume: 0.5},
          {at: T.weird, file: 'whoosh', volume: 0.35},
          {at: T.paper, file: 'pop', volume: 0.4},
          {at: T.life, file: 'pop', volume: 0.4},
          {at: T.gold, file: 'pop', volume: 0.4},
          {at: T.coin, file: 'pop', volume: 0.4},
        ]}
      />
    </AbsoluteFill>
  );
};
