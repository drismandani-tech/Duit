/**
 * Comic History Cartoon — the money hook told as a page from an illustrated
 * history comic: ink-framed panels on a cream page lying on a table, a printed
 * map of a made-up country, paper puppets with brass split pins, territory
 * patches slapped onto the map, speech bubbles and yellow caption cards.
 * Original code; the visual grammar is inspired by the "Comic History
 * Cartoon" style of lemo-opuscar (adapted, not copied). All places and
 * characters are fictional.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadLilita} from '@remotion/google-fonts/LilitaOne';
import {loadFont as loadOld} from '@remotion/google-fonts/OldStandardTT';
import {loadFont as loadFellSC} from '@remotion/google-fonts/IMFellEnglishSC';
import {SampleAudio, T, cl, lerp, popEase, useCaptionPage} from './common';

const {fontFamily: BUBBLE} = loadLilita('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: OLD} = loadOld('normal', {weights: ['400', '700'], subsets: ['latin']});
const {fontFamily: PLACE} = loadFellSC('normal', {weights: ['400'], subsets: ['latin']});

const C = {
  paper: '#F1E8D2',
  ink: '#2B2219',
  a: '#6E93D6',
  aD: '#4C6FB0',
  b: '#5D6672',
  bD: '#434A55',
  sea: '#A6CCD3',
  red: '#C8463A',
  brass: '#D9B158',
  cap: '#F5E9C4',
  table: '#7B6A57',
  land: '#E7D9B4',
};

/* ---------- page layout (page coordinates) ---------- */
type R = [number, number, number, number];
const P1: R = [100, 80, 1720, 760];
const P2: R = [100, 870, 1720, 420];
const ROW: R = [100, 1320, 1720, 560];
const SMALL: R[] = [0, 1, 2, 3].map((i) => [100 + i * 437, 1320, 410, 560]);
const PAGE: R = [40, 20, 1840, 1920];

/* ---------- camera: travels between panels ---------- */
const fit = (r: R, pad = 0.94, dy = 0) => ({x: r[0] + r[2] / 2, y: r[1] + r[3] / 2 + dy, s: Math.min(1920 / r[2], 1080 / r[3]) * pad});
const KEYS: {f: number; r: R; pad?: number; dy?: number}[] = [
  {f: 0, r: P1, pad: 1.02},
  {f: T.again - 10, r: P1},
  {f: T.again + 6, r: [700, 120, 1100, 620]},
  {f: T.never - 8, r: [700, 120, 1100, 620]},
  {f: T.never + 10, r: P2},
  {f: T.weird - 10, r: P2},
  {f: T.weird + 12, r: ROW},
  {f: T.paper - 4, r: ROW},
  {f: T.paper + 10, r: SMALL[0]},
  {f: T.life - 6, r: SMALL[0]},
  {f: T.life + 10, r: SMALL[1]},
  {f: T.gold - 6, r: SMALL[1]},
  {f: T.gold + 10, r: SMALL[2]},
  {f: T.coin - 6, r: SMALL[2]},
  {f: T.coin + 10, r: SMALL[3]},
  {f: T.end - 60, r: SMALL[3]},
  {f: T.end - 20, r: PAGE, pad: 0.98},
];
const camAt = (f: number) => {
  const fs = KEYS.map((k) => k.f);
  const v = KEYS.map((k) => (k.r[2] === 410 ? fit(k.r, 0.84, 40) : fit(k.r, k.pad)));
  const o = {...cl, easing: Easing.inOut(Easing.cubic)};
  return {
    x: interpolate(f, fs, v.map((k) => k.x), o),
    y: interpolate(f, fs, v.map((k) => k.y), o),
    s: Math.exp(interpolate(f, fs, v.map((k) => Math.log(k.s)), o)),
  };
};

/* ---------- pieces ---------- */
const Panel: React.FC<{r: R; children?: React.ReactNode; bg?: string; id: string}> = ({r, children, bg = C.paper, id}) => (
  <g>
    <clipPath id={id}>
      <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} />
    </clipPath>
    <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} fill={bg} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} fill="none" stroke={C.ink} strokeWidth={7} filter="url(#inkEdge)" />
  </g>
);

const Caption: React.FC<{x: number; y: number; w: number; at: number; lines: string[]; size?: number}> = ({x, y, w, at, lines, size = 30}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 8], [0, 1], cl);
  if (t <= 0) return null;
  const h = lines.length * size * 1.25 + 26;
  return (
    <g opacity={t} transform={`translate(${x} ${y - (1 - t) * 14})`}>
      <rect width={w} height={h} fill={C.cap} stroke={C.ink} strokeWidth={3.5} />
      {lines.map((l, i) => (
        <text key={i} x={18} y={18 + size * 0.95 + i * size * 1.25} fontFamily={OLD} fontWeight={700} fontSize={size} fill={C.ink} letterSpacing={0.5}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Bubble: React.FC<{x: number; y: number; w: number; h: number; at: number; text: string[]; tail: [number, number]; size?: number; shout?: boolean}> = ({x, y, w, h, at, text, tail, size = 40, shout}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 9], [0, 1], {...cl, easing: popEase});
  if (f < at) return null;
  const cx = x + w / 2;
  const cy = y + h / 2;
  let body: string;
  if (shout) {
    const pts: string[] = [];
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const r = i % 2 ? 0.86 : 1.08;
      pts.push(`${cx + Math.cos(a) * (w / 2) * r},${cy + Math.sin(a) * (h / 2) * r}`);
    }
    body = `M${pts.join(' L')} Z`;
  } else {
    body = `M${cx - w / 2} ${cy} a${w / 2} ${h / 2} 0 1 0 ${w} 0 a${w / 2} ${h / 2} 0 1 0 ${-w} 0`;
  }
  const tx = tail[0];
  const ty = tail[1];
  const tailD = `M${cx - 26} ${cy + h * 0.3} Q${lerp(cx, tx, 0.5)} ${lerp(cy, ty, 0.6)} ${tx} ${ty} Q${lerp(cx, tx, 0.4) + 30} ${lerp(cy, ty, 0.5)} ${cx + 26} ${cy + h * 0.3} Z`;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${t}) translate(${-cx} ${-cy})`}>
      <path d={tailD} fill="#FFFDF6" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={body} fill="#FFFDF6" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${cx - 24} ${cy + h * 0.3 - 6} L${cx + 24} ${cy + h * 0.3 - 6} L${cx} ${cy + h * 0.3 + 14} Z`} fill="#FFFDF6" />
      {text.map((l, i) => (
        <text key={i} x={cx} y={cy + (i - (text.length - 1) / 2) * size * 1.08 + size * 0.36} textAnchor="middle" fontFamily={BUBBLE} fontSize={size} fill={C.ink}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Pin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 9}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.brass} stroke="#8A6A2A" strokeWidth={2} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#FFF1C2" />
  </g>
);

/** Paper puppet: round head with the denomination, cut-out body, arms on brass split pins. */
const Puppet: React.FC<{x: number; y: number; s?: number; label: string; color: string; dark: string; at: number; wave?: number; mood?: 'proud' | 'shock' | 'old' | 'happy'; flip?: boolean}> = ({x, y, s = 1, label, color, dark, at, wave = 0, mood = 'happy', flip}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 12], [0, 1], {...cl, easing: popEase});
  if (t <= 0) return null;
  const bob = Math.sin((f - at) * 0.18) * 4;
  const armL = -20 + Math.sin((f - at) * 0.22) * 10 * wave;
  const armR = 30 + Math.sin((f - at) * 0.3 + 1) * 28 * wave;
  const eyeY = mood === 'shock' ? -18 : -10;
  return (
    <g transform={`translate(${x} ${y + (1 - t) * 120 + bob}) scale(${s * (flip ? -1 : 1)} ${s})`} opacity={Math.min(1, t * 2)}>
      <g filter="url(#cutShadow)">
        {/* legs */}
        <path d="M-40 60 L-50 170 L-20 170 L-12 60 Z" fill={dark} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M12 60 L20 170 L50 170 L40 60 Z" fill={dark} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        {/* body */}
        <path d="M-62 -30 L62 -30 L50 80 L-50 80 Z" fill={color} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-40 -10 H40 M-36 20 H36" stroke={C.paper} strokeWidth={5} opacity={0.6} />
        {/* arms on pins */}
        <g transform={`translate(-58 -16) rotate(${armL})`}>
          <path d="M-12 -6 L-80 40 L-70 58 L6 12 Z" fill={color} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={-78} cy={50} r={14} fill={C.paper} stroke={C.ink} strokeWidth={4} />
          <Pin x={0} y={0} />
        </g>
        <g transform={`translate(58 -16) rotate(${-armR})`}>
          <path d="M12 -6 L80 40 L70 58 L-6 12 Z" fill={color} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={78} cy={50} r={14} fill={C.paper} stroke={C.ink} strokeWidth={4} />
          <Pin x={0} y={0} />
        </g>
        {/* head */}
        <circle cx={0} cy={-110} r={92} fill={C.paper} stroke={C.ink} strokeWidth={5} />
        <circle cx={0} cy={-110} r={78} fill="none" stroke={color} strokeWidth={5} strokeDasharray="2 9" />
        <g transform={`translate(0 -110) scale(${flip ? -1 : 1} 1)`}>
          <text y={56} textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize={label.length > 3 ? 34 : 40} fill={dark}>
            {label}
          </text>
          {/* face */}
          {mood === 'shock' ? (
            <>
              <circle cx={-28} cy={eyeY} r={13} fill="#fff" stroke={C.ink} strokeWidth={3} />
              <circle cx={28} cy={eyeY} r={13} fill="#fff" stroke={C.ink} strokeWidth={3} />
              <circle cx={-28} cy={eyeY} r={4} fill={C.ink} />
              <circle cx={28} cy={eyeY} r={4} fill={C.ink} />
              <ellipse cx={0} cy={22} rx={12} ry={16} fill={C.ink} />
            </>
          ) : (
            <>
              <circle cx={-28} cy={eyeY} r={7} fill={C.ink} />
              <circle cx={28} cy={eyeY} r={7} fill={C.ink} />
              {mood === 'old' ? (
                <path d="M-22 22 Q0 10 22 22" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
              ) : (
                <path d="M-26 12 Q0 38 26 12" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
              )}
              {mood === 'proud' ? <path d="M-44 -30 L-14 -24 M44 -30 L14 -24" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /> : null}
              {mood === 'old' ? <path d="M-40 -36 Q-28 -30 -16 -36 M16 -36 Q28 -30 40 -36 M-50 0 l-12 -4 M50 0 l12 -4" stroke={C.ink} strokeWidth={3} fill="none" /> : null}
            </>
          )}
        </g>
        <Pin x={0} y={-24} r={7} />
      </g>
    </g>
  );
};

/* ---------- panel 1: the map ---------- */
const ISLAND = 'M330 300 C420 200 640 190 760 230 C900 180 1080 200 1200 260 C1330 230 1480 290 1500 400 C1560 500 1470 620 1330 640 C1200 720 980 690 860 700 C700 740 520 700 430 640 C300 620 250 520 290 440 C250 380 280 330 330 300 Z';

const Patch: React.FC<{d: string; color: string; at: number; rot: number; cx: number; cy: number}> = ({d, color, at, rot, cx, cy}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 7], [0, 1], {...cl, easing: Easing.in(Easing.quad)});
  if (t <= 0) return null;
  const s = lerp(1.35, 1, t);
  const r = lerp(rot, 0, t);
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`} opacity={Math.min(1, t * 3)}>
      <path d={d} fill={color} stroke={C.ink} strokeWidth={3} filter="url(#cutShadow)" />
      <path d={d} fill="url(#dots)" opacity={0.25} />
    </g>
  );
};

const MapPanel: React.FC = () => {
  const f = useCurrentFrame();
  const waves = (f * 0.6) % 60;
  // the blue side claims more ground: 19.9 vs 15.2
  const A = 'M330 300 C420 200 640 190 760 230 C900 180 1000 196 1040 210 L980 420 L1020 700 C900 700 880 698 860 700 C700 740 520 700 430 640 C300 620 250 520 290 440 C250 380 280 330 330 300 Z';
  const B = 'M1040 210 C1100 214 1160 236 1200 260 C1330 230 1480 290 1500 400 C1560 500 1470 620 1330 640 C1200 720 1080 696 1020 700 L980 420 Z';
  return (
    <Panel r={P1} id="p1" bg={C.sea}>
      <g transform={`translate(${P1[0]} ${P1[1]})`}>
        {new Array(12).fill(0).map((_, i) => (
          <path key={i} d={`M${-60 + waves + (i % 2) * 30} ${40 + i * 62} q15 -10 30 0 t30 0 M${600 + waves} ${70 + i * 62} q15 -10 30 0 t30 0 M${1400 + waves - (i % 3) * 20} ${30 + i * 62} q15 -10 30 0 t30 0`} stroke="#6F9EA8" strokeWidth={3} fill="none" />
        ))}
        <path d={ISLAND} fill={C.land} stroke={C.ink} strokeWidth={6} filter="url(#inkEdge)" />
        <Patch d={A} color={C.a} at={22} rot={-8} cx={640} cy={460} />
        <Patch d={B} color={C.b} at={40} rot={7} cx={1260} cy={460} />
        <path d="M1040 210 L980 420 L1020 700" stroke={C.ink} strokeWidth={4} strokeDasharray="14 10" fill="none" opacity={f > 46 ? 1 : 0} />
        <text x={860} y={130} textAnchor="middle" fontFamily={PLACE} fontSize={56} fill={C.ink} letterSpacing={6}>Wallet Land</text>
        <text x={1640} y={700} textAnchor="end" fontFamily={PLACE} fontSize={30} fill="#3E6770" fontStyle="italic">Sea of Small Change</text>
        {f > 30 ? <text x={640} y={560} textAnchor="middle" fontFamily={PLACE} fontSize={34} fill={C.paper}>Hundredshire</text> : null}
        {f > 48 ? <text x={1180} y={565} textAnchor="middle" fontFamily={PLACE} fontSize={34} fill={C.paper}>Onesbury</text> : null}
        <Puppet x={560} y={360} s={0.85} label="$100" color={C.a} dark={C.aD} at={56} wave={f > T.again ? 1 : 0.3} mood="proud" />
        <Puppet x={1250} y={360} s={0.85} label="$1" color={C.b} dark={C.bD} at={64} mood={f > T.again ? 'shock' : 'happy'} flip />
      </g>
      <Caption x={P1[0] + 24} y={P1[1] + 24} w={470} at={8} lines={['Wallet Land, end of 2025.']} />
      <Caption x={P1[0] + 24} y={P1[1] + 600} w={430} at={70} size={34} lines={['$100 notes: 19.9 billion']} />
      <Caption x={P1[0] + 1266} y={P1[1] + 600} w={430} at={84} size={34} lines={['$1 notes: 15.2 billion']} />
      <Bubble x={P1[0] + 1020} y={P1[1] + 110} w={420} h={150} at={T.again + 4} text={['Since', 'WHEN?!']} tail={[P1[0] + 1230, P1[1] + 280]} size={46} shout />
    </Panel>
  );
};

/* ---------- panel 2: close-up ---------- */
const TalkPanel: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.never - 20) return <Panel r={P2} id="p2" />;
  return (
    <Panel r={P2} id="p2" bg="#EADFC4">
      <g transform={`translate(${P2[0]} ${P2[1]})`}>
        {/* speed lines behind */}
        {new Array(22).fill(0).map((_, i) => {
          const a = (i / 22) * Math.PI * 2;
          return <path key={i} d={`M${860 + Math.cos(a) * 200} ${230 + Math.sin(a) * 120} L${860 + Math.cos(a) * 1100} ${230 + Math.sin(a) * 700}`} stroke="#D6C7A2" strokeWidth={10} />;
        })}
        <Puppet x={560} y={300} s={0.9} label="$100" color={C.a} dark={C.aD} at={T.never - 18} mood="proud" wave={0.6} />
        <Puppet x={1240} y={300} s={0.9} label="$1" color={C.b} dark={C.bD} at={T.never - 14} mood="shock" flip />
      </g>
      <Bubble x={P2[0] + 720} y={P2[1] + 40} w={470} h={150} at={T.never + 8} text={['Ever seen one of', 'us in the wild?']} tail={[P2[0] + 640, P2[1] + 170]} size={38} />
      <Caption x={P2[0] + 24} y={P2[1] + 24} w={420} at={T.never + 2} lines={['4.7 billion more hundreds.']} size={28} />
    </Panel>
  );
};

/* ---------- row 3: four small panels ---------- */
const Stamp: React.FC<{x: number; y: number; at: number; text: string; rot?: number}> = ({x, y, at, text, rot = -12}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 6], [0, 1], {...cl, easing: Easing.in(Easing.quad)});
  if (t <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lerp(1.8, 1, t)})`} opacity={t}>
      <rect x={-150} y={-38} width={300} height={76} fill="none" stroke={C.red} strokeWidth={7} />
      <text y={16} textAnchor="middle" fontFamily={BUBBLE} fontSize={44} fill={C.red} letterSpacing={3}>{text}</text>
    </g>
  );
};

const Small: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const r = SMALL[i];
  const at = [T.paper, T.life, T.gold, T.coin][i];
  const live = f >= at - 12;
  const ox = r[0];
  const oy = r[1];
  const bgs = ['#E6EEF0', '#F0E2D0', '#E9E4F0', '#F1E1C9'];
  return (
    <Panel r={r} id={`s${i}`} bg={live ? bgs[i] : C.paper}>
      {live ? (
        <g>
          <g transform={`translate(${ox} ${oy})`}>
            {i === 0 ? (
              <>
                {/* cotton boll + linen sheaf */}
                {[[110, 300], [140, 268], [170, 300], [140, 320]].map(([x, y], k) => (
                  <circle key={k} cx={x} cy={y} r={34} fill="#FFFDF6" stroke={C.ink} strokeWidth={4} opacity={f > at + 4 + k * 2 ? 1 : 0} />
                ))}
                <path d="M140 340 L140 420" stroke="#6B7F3A" strokeWidth={8} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <path key={k} d={`M${280 + k * 10} 420 Q${270 + k * 14} 330 ${250 + k * 20} 250`} stroke="#B9A15F" strokeWidth={6} fill="none" opacity={f > at + 10 ? 1 : 0} />
                ))}
                <text x={140} y={470} textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize={40} fill={C.ink}>75%</text>
                <text x={300} y={470} textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize={40} fill={C.ink}>25%</text>
                <text x={140} y={505} textAnchor="middle" fontFamily={PLACE} fontSize={26} fill={C.ink}>cotton</text>
                <text x={300} y={505} textAnchor="middle" fontFamily={PLACE} fontSize={26} fill={C.ink}>linen</text>
              </>
            ) : null}
            {i === 1 ? (
              <>
                <Puppet x={205} y={330} s={0.72} label="$1" color={C.b} dark={C.bD} at={at - 6} mood="old" />
                <path d="M280 330 L300 500" stroke="#7A5232" strokeWidth={9} strokeLinecap="round" opacity={f > at + 6 ? 1 : 0} />
              </>
            ) : null}
            {i === 2 ? (
              <>
                {/* a big note behind a velvet rope */}
                <rect x={45} y={210} width={320} height={150} fill="#D8E3C8" stroke={C.ink} strokeWidth={5} />
                <circle cx={205} cy={285} r={46} fill="none" stroke={C.ink} strokeWidth={3} />
                <text x={205} y={298} textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize={34} fill={C.ink}>100,000</text>
                <path d="M20 430 Q205 480 390 430" stroke={C.red} strokeWidth={14} fill="none" />
                <rect x={10} y={380} width={20} height={150} fill={C.brass} stroke={C.ink} strokeWidth={3} />
                <rect x={380} y={380} width={20} height={150} fill={C.brass} stroke={C.ink} strokeWidth={3} />
                <Stamp x={205} y={250} at={at + 18} text="NOT FOR YOU" />
              </>
            ) : null}
            {i === 3 ? (
              <>
                <g transform={`translate(205 300) rotate(${interpolate(f, [at, at + 20], [-30, 0], cl)})`}>
                  <circle r={120} fill="#C9773F" stroke={C.ink} strokeWidth={5} filter="url(#cutShadow)" />
                  <circle r={100} fill="none" stroke="#8F4C22" strokeWidth={4} />
                  <text y={26} textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize={84} fill="#5E3014">1¢</text>
                </g>
                <Stamp x={205} y={440} at={T.coin + 60} text="RETIRED" rot={-8} />
              </>
            ) : null}
          </g>
          {i === 1 ? <Bubble x={ox + 20} y={oy + 60} w={300} h={110} at={at + 10} text={["I'm getting", 'old!']} tail={[ox + 170, oy + 200]} size={32} /> : null}
          {i === 3 ? <Bubble x={ox + 30} y={oy + 30} w={350} h={110} at={T.coin + 24} text={['3.7¢ to make', 'ME?!']} tail={[ox + 200, oy + 180]} size={32} shout /> : null}
          <Caption x={ox + 16} y={oy + (i === 0 ? 20 : i === 2 ? 20 : 470)} w={378} at={at - 2} size={26} lines={[['Not paper at all.', ''], ['Every bill wears out.', ''], ['$100,000 note:', 'never for the public.'], ['The penny: retired.', '']][i].filter(Boolean)} />
        </g>
      ) : null}
      <text x={ox + 390} y={oy + 545} textAnchor="end" fontFamily={OLD} fontSize={22} fill={C.ink}>{i + 3}</text>
    </Panel>
  );
};

/* ---------- subtitle: a narrator caption card ---------- */
const Narr: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 34, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.cap, border: `4px solid ${C.ink}`, padding: '8px 28px', fontFamily: OLD, fontWeight: 700, fontSize: 42, color: C.ink, boxShadow: `6px 6px 0 ${C.ink}`}}>{text}</div>
    </div>
  );
};

export const StyleComicHistory: React.FC = () => {
  const f = useCurrentFrame();
  const c = camAt(f);
  return (
    <AbsoluteFill style={{background: C.table, overflow: 'hidden'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="inkEdge">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
          </filter>
          <filter id="cutShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="6" dy="8" stdDeviation="3" floodColor="#2B2219" floodOpacity="0.35" />
          </filter>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" />
            <feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.33  0 0 0 0 0.22  0 0 0 0.12 0" />
          </filter>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2.4" fill={C.ink} />
          </pattern>
          <pattern id="wood" width="400" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q100 10 200 22 T400 18 M0 48 Q120 40 240 50 T400 44" stroke="#6A5A48" strokeWidth={3} fill="none" />
          </pattern>
        </defs>
        <g transform={`translate(960 540) scale(${c.s}) translate(${-c.x} ${-c.y})`}>
          <rect x={-3000} y={-3000} width={8000} height={8000} fill={C.table} />
          <rect x={-3000} y={-3000} width={8000} height={8000} fill="url(#wood)" />
          <rect x={PAGE[0] + 14} y={PAGE[1] + 18} width={PAGE[2]} height={PAGE[3]} fill="#3A2F24" opacity={0.45} />
          <rect x={PAGE[0]} y={PAGE[1]} width={PAGE[2]} height={PAGE[3]} fill={C.paper} />
          <MapPanel />
          <TalkPanel />
          {[0, 1, 2, 3].map((i) => (
            <Small key={i} i={i} />
          ))}
          <rect x={PAGE[0]} y={PAGE[1]} width={PAGE[2]} height={PAGE[3]} filter="url(#grain)" />
        </g>
      </svg>
      <Narr />
      <SampleAudio
        sfx={[
          {at: 22, file: 'archive/stamp', volume: 0.35},
          {at: 40, file: 'archive/stamp', volume: 0.35},
          {at: T.again + 4, file: 'pop', volume: 0.45},
          {at: T.never + 8, file: 'pop', volume: 0.4},
          {at: T.weird, file: 'archive/paper', volume: 0.35},
          {at: T.paper + 2, file: 'archive/whoosh', volume: 0.25},
          {at: T.life + 2, file: 'archive/whoosh', volume: 0.25},
          {at: T.gold + 18, file: 'archive/stamp', volume: 0.45},
          {at: T.coin + 24, file: 'pop', volume: 0.45},
          {at: T.coin + 60, file: 'archive/stamp', volume: 0.45},
        ]}
      />
    </AbsoluteFill>
  );
};
