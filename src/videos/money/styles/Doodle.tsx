import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadPatrick} from '@remotion/google-fonts/PatrickHand';
import {loadFont as loadKalam} from '@remotion/google-fonts/Kalam';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: HAND} = loadPatrick('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: BOLD} = loadKalam('normal', {weights: ['700'], subsets: ['latin']});

const C = {
  paper: '#FBFAF5',
  ink: '#1E1E24',
  green: '#16A34A',
  hl: '#B9F5C9',
  yellow: '#FFE45C',
  red: '#E5372A',
  blue: '#2563EB',
  grey: '#9CA3AF',
};

const ease = Easing.inOut(Easing.cubic);
const prog = (f: number, from: number, len: number) => interpolate(f, [from, from + len], [0, 1], {...cl, easing: ease});

/** A slightly wobbly hand-drawn rectangle. */
const rect = (x: number, y: number, w: number, h: number, seed: string) => {
  const j = (k: string) => (random(seed + k) - 0.5) * 8;
  return `M${x + j('a')} ${y + j('b')} Q ${x + w / 2} ${y + j('c')} ${x + w + j('d')} ${y + j('e')} Q ${x + w + j('f')} ${y + h / 2} ${x + w + j('g')} ${y + h + j('h')} Q ${x + w / 2} ${y + h + j('i')} ${x + j('k')} ${y + h + j('l')} Q ${x + j('m')} ${y + h / 2} ${x + j('a') + 3} ${y + j('b') - 2}`;
};
const circ = (cx: number, cy: number, r: number) => `M${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx + r - 0.5} ${cy - 6}`;

/** A path that draws itself on, like a marker. */
const D: React.FC<{d: string; t: number; c?: string; w?: number; fill?: string}> = ({d, t, c = C.ink, w = 6, fill}) =>
  t <= 0 ? null : (
    <>
      {fill ? <path d={d} fill={fill} opacity={t >= 1 ? 1 : 0} /> : null}
      <path d={d} pathLength={1} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - t} />
    </>
  );

/** Handwritten text that appears left-to-right as if being written. */
const W: React.FC<{x: number; y: number; t: number; size: number; c?: string; font?: string; anchor?: 'start' | 'middle' | 'end'; children: string}> = ({x, y, t, size, c = C.ink, font = HAND, anchor = 'start', children}) => {
  if (t <= 0) return null;
  const n = Math.ceil(children.length * t);
  return (
    <text x={x} y={y} fontFamily={font} fontSize={size} fill={c} textAnchor={anchor}>
      {children.slice(0, n)}
    </text>
  );
};

/** Highlighter swipe behind something. */
const HL: React.FC<{x: number; y: number; w: number; h: number; t: number; c?: string}> = ({x, y, w, h, t, c = C.hl}) => (t <= 0 ? null : <rect x={x} y={y} width={w * t} height={h} fill={c} rx={6} transform={`rotate(-1.5 ${x} ${y})`} />);

const BillSketch: React.FC<{x: number; y: number; w: number; t: number; value: string; seed: string; fill?: string}> = ({x, y, w, t, value, seed, fill}) => {
  const h = w * 0.42;
  return (
    <g>
      <D d={rect(x, y, w, h, seed)} t={prog(t, 0, 0.4)} fill={fill} />
      <D d={rect(x + 16, y + 16, w - 32, h - 32, seed + 'i')} t={prog(t, 0.25, 0.35)} w={3} />
      <D d={circ(x + w / 2, y + h / 2, h * 0.26)} t={prog(t, 0.45, 0.3)} w={4} />
      <W x={x + w / 2} y={y + h / 2 + h * 0.12} t={prog(t, 0.6, 0.2)} size={h * 0.34} anchor="middle" font={BOLD}>
        $
      </W>
      <W x={x + 30} y={y + h * 0.36} t={prog(t, 0.7, 0.2)} size={h * 0.24} font={BOLD}>
        {value}
      </W>
      <W x={x + w - 30} y={y + h - 30} t={prog(t, 0.8, 0.2)} size={h * 0.24} font={BOLD} anchor="end">
        {value}
      </W>
    </g>
  );
};

/** Line boil: the whole drawing shimmers slightly, like real hand-drawn frames. */
const Boil: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 3) % 4;
  return (
    <>
      <defs>
        <filter id={`boil${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={seed + 1} />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </defs>
      <g filter={`url(#boil${seed})`}>{children}</g>
    </>
  );
};

/* Everything lives on one wide sheet of paper; the camera pans along it. */
const SceneA: React.FC<{f: number}> = ({f}) => {
  const t1 = prog(f, 4, 40) * 1;
  const t2 = prog(f, 16, 40);
  const n = interpolate(f, [40, 76], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <g>
      <BillSketch x={290} y={330} w={560} t={t1} value="100" seed="a" fill="#E7F8EC" />
      <BillSketch x={1110} y={360} w={460} t={t2} value="1" seed="b" />
      {/* the numbers */}
      <HL x={300} y={650} w={420} h={110} t={prog(f, 70, 14)} />
      <W x={320} y={630} t={prog(f, 36, 10)} size={46} c={C.green}>
        $100 bills
      </W>
      <W x={320} y={740} t={n} size={120} font={BOLD}>
        {`${(19.9 * Math.min(1, n * 1.2)).toFixed(1)} billion`}
      </W>
      <W x={1110} y={630} t={prog(f, 44, 10)} size={46} c={C.grey}>
        $1 bills
      </W>
      <W x={1110} y={740} t={n} size={120} font={BOLD} c="#4B5563">
        {`${(15.2 * Math.min(1, n * 1.2)).toFixed(1)} billion`}
      </W>
      {/* "Read that again" */}
      <D d="M890 520 C 960 470, 1010 470, 1040 520" t={prog(f, T.again, 10)} c={C.red} w={7} />
      <D d="M300 770 C 500 790, 700 760, 860 785 M310 795 C 500 810, 700 790, 850 808" t={prog(f, T.again + 4, 14)} c={C.red} w={7} />
      <W x={960} y={880} t={prog(f, T.again + 8, 18)} size={64} c={C.red} anchor="middle" font={BOLD}>
        read that again!!
      </W>
      {/* headline */}
      <W x={960} y={180} t={prog(f, T.never, 26)} size={96} anchor="middle" font={BOLD}>
        More hundreds than ones.
      </W>
      <D d="M560 205 C 700 225, 760 190, 900 210 S 1200 200, 1360 212" t={prog(f, T.never + 22, 14)} c={C.green} w={8} />
      <W x={1830} y={980} t={prog(f, 30, 20)} size={30} c={C.grey} anchor="end">
        source: Federal Reserve, end of 2025
      </W>
    </g>
  );
};

const OX = 1920; // scene B starts one screen to the right
const SLOTS = [
  {x: OX + 330, from: T.paper, label: 'not really paper'},
  {x: OX + 760, from: T.life, label: 'has a life expectancy'},
  {x: OX + 1180, from: T.gold, label: 'illegal to own'},
  {x: OX + 1600, from: T.coin, label: 'cost ~4x its value'},
];

const SceneB: React.FC<{f: number}> = ({f}) => {
  const w = prog(f, T.weird + 4, 30);
  return (
    <g>
      {/* wallet */}
      <D d={`M${OX + 800} 170 h 320 q 30 0 30 30 v 130 q 0 30 -30 30 h -320 q -30 0 -30 -30 v -130 q 0 -30 30 -30`} t={w} fill="#F5E6D3" />
      <D d={`M${OX + 1150} 240 h -90 q -20 0 -20 20 v 20 q 0 20 20 20 h 90`} t={prog(f, T.weird + 24, 12)} />
      <D d={circ(OX + 1075, 270, 9)} t={prog(f, T.weird + 32, 6)} w={4} />
      <D d={rect(OX + 830, 130, 230, 60, 'pk')} t={prog(f, T.weird + 30, 12)} w={4} fill="#E7F8EC" />
      <W x={OX + 960} y={110} t={prog(f, T.weird + 10, 20)} size={64} anchor="middle" font={BOLD}>
        weirder stuff in your wallet
      </W>
      {SLOTS.map((s, i) => {
        const a = prog(f, s.from - 4, 14);
        const t = prog(f, s.from, 40);
        const lt = prog(f, s.from + 26, 20);
        const cx = s.x;
        return (
          <g key={i}>
            {/* dashed arrow from the wallet */}
            <D d={`M${OX + 960} 380 C ${OX + 960} 450, ${cx} 420, ${cx} 470`} t={a} c={C.grey} w={4} />
            <D d={`M${cx - 14} 456 L ${cx} 474 L ${cx + 14} 456`} t={prog(f, s.from + 8, 6)} c={C.grey} w={4} />
            {i === 0 ? (
              <g>
                {new Array(7).fill(0).map((_, k) => (
                  <D key={k} d={`M${cx - 150} ${540 + k * 26} C ${cx - 60} ${525 + k * 26}, ${cx + 40} ${555 + k * 26}, ${cx + 150} ${540 + k * 26}`} t={prog(t, k * 0.08, 0.4)} w={5} />
                ))}
                {new Array(9).fill(0).map((_, k) => (
                  <D key={`v${k}`} d={`M${cx - 130 + k * 32} 525 L ${cx - 126 + k * 32} 715`} t={prog(t, 0.4 + k * 0.04, 0.3)} w={3} c={C.grey} />
                ))}
                <D d={`M${cx - 150} 600 C ${cx - 50} 570, ${cx + 50} 640, ${cx + 150} 590`} t={prog(t, 0.7, 0.3)} c={C.red} w={5} />
                <D d={`M${cx - 150} 660 C ${cx - 50} 690, ${cx + 50} 630, ${cx + 150} 670`} t={prog(t, 0.75, 0.25)} c={C.blue} w={5} />
              </g>
            ) : null}
            {i === 1 ? (
              <g>
                <D d={`M${cx - 80} 520 H ${cx + 80} M${cx - 80} 720 H ${cx + 80}`} t={prog(t, 0, 0.3)} w={8} />
                <D d={`M${cx - 66} 524 C ${cx - 66} 600, ${cx - 6} 610, ${cx - 6} 620 C ${cx - 6} 630, ${cx - 66} 640, ${cx - 66} 716 M${cx + 66} 524 C ${cx + 66} 600, ${cx + 6} 610, ${cx + 6} 620 C ${cx + 6} 630, ${cx + 66} 640, ${cx + 66} 716`} t={prog(t, 0.2, 0.5)} />
                {t >= 0.7 ? (
                  <>
                    <path d={`M${cx - 44 + (f - s.from) * 0.2} ${560 + Math.min(40, (f - s.from) * 0.3)} H ${cx + 44 - (f - s.from) * 0.2} L ${cx} 612 Z`} fill={C.yellow} />
                    <path d={`M${cx - 60} 712 Q ${cx} ${712 - Math.min(60, (f - s.from) * 0.5)} ${cx + 60} 712 Z`} fill={C.yellow} />
                  </>
                ) : null}
              </g>
            ) : null}
            {i === 2 ? (
              <g>
                <BillSketch x={cx - 170} y={530} w={340} t={t} value="100,000" seed="g" fill="#FFF6C9" />
                <D d={`M${cx + 70} 650 h 80 v 70 h -80 Z`} t={prog(t, 0.6, 0.2)} w={6} fill={C.ink} />
                <D d={`M${cx + 84} 650 v -20 a 26 26 0 0 1 52 0 v 20`} t={prog(t, 0.7, 0.2)} w={8} />
                <W x={cx - 150} y={760} t={prog(f, s.from + 60, 12)} size={56} c={C.red} font={BOLD}>
                  NOPE.
                </W>
              </g>
            ) : null}
            {i === 3 ? (
              <g>
                <D d={circ(cx - 20, 620, 92)} t={prog(t, 0, 0.4)} w={7} fill="#F3C9A6" />
                <D d={circ(cx - 20, 620, 74)} t={prog(t, 0.3, 0.3)} w={3} />
                <W x={cx - 20} y={650} t={prog(t, 0.5, 0.2)} size={86} anchor="middle" font={BOLD}>
                  1¢
                </W>
                <D d={`M${cx + 70} 540 C ${cx + 110} 520, ${cx + 130} 500, ${cx + 150} 470`} t={prog(t, 0.6, 0.2)} c={C.red} w={6} />
                <W x={cx + 60} y={460} t={prog(t, 0.75, 0.25)} size={54} c={C.red} font={BOLD}>
                  costs 3.7¢!
                </W>
              </g>
            ) : null}
            <W x={cx} y={830} t={lt} size={46} anchor="middle">
              {s.label}
            </W>
          </g>
        );
      })}
    </g>
  );
};

const DoodleCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: BOLD, fontSize: 48, color: C.ink, whiteSpace: 'pre', background: 'rgba(251,250,245,0.92)', padding: '2px 24px', borderRadius: 12}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{background: on ? `linear-gradient(transparent 55%, ${C.yellow} 55%, ${C.yellow} 92%, transparent 92%)` : 'none'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleDoodle: React.FC = () => {
  const f = useCurrentFrame();
  const pan = interpolate(f, [T.weird - 6, T.weird + 18], [0, 1], {...cl, easing: ease});
  const active = topicAt(f);
  // after the pan, drift gently toward the doodle being talked about
  const focusX = active >= 0 ? SLOTS[active].x - OX - 960 : 0;
  const lean = interpolate(f, [T.paper, T.paper + 20], [0, 1], cl);
  const camX = -OX * pan - focusX * 0.12 * lean;
  const zoom = lerp(1, 1.08, lean);
  return (
    <AbsoluteFill style={{background: C.paper}}>
      {/* faint dot grid */}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(30,30,36,0.12) 2px, transparent 2px)', backgroundSize: '44px 44px', backgroundPosition: `${camX % 44}px 0`}} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540) translate(${camX} 0)`}>
          <Boil>
            {f < T.weird + 20 ? <SceneA f={f} /> : null}
            {f >= T.weird - 6 ? <SceneB f={f} /> : null}
          </Boil>
        </g>
      </svg>
      <DoodleCaptions />
      <SampleAudio
        sfx={[
          {at: 4, file: 'tick', volume: 0.25},
          {at: 16, file: 'tick', volume: 0.25},
          {at: 70, file: 'pop', volume: 0.3},
          {at: T.again, file: 'ding', volume: 0.35},
          {at: T.weird - 6, file: 'whoosh', volume: 0.3},
          {at: T.paper, file: 'tick', volume: 0.3},
          {at: T.life, file: 'tick', volume: 0.3},
          {at: T.gold, file: 'tick', volume: 0.3},
          {at: T.gold + 60, file: 'stamp', volume: 0.35},
          {at: T.coin, file: 'tick', volume: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
