/**
 * Week 5 · Short 2 (science, Christmas Eve in the US): "Your Christmas Tree Drinks a Gallon a Day"
 * Visual upgrade: real pine-bark photo texture (Poly Haven CC0) for the trunk, layered flame + ember particles,
 * heat shimmer, Earshot fire/match/pour sounds, risers and booms from the SFX kit.
 */
import React from 'react';
import {AbsoluteFill, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, Note, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {SP, ShortDef, shake, useCue} from './engine';
import {Cam, pop} from './s4-venus-v5';
import {HookArt} from './s5-neutron-v5';
import {Burst} from './hook';
import {BOX, CAP_TOP, QCard, R, Row, SHook, STitle, Src, useQuestionAt} from './week4-money';
import {Embers, Flame, Odo, Panel, S5, Shadow, Small, TexBG, flash} from './week5-kit';
import treeCaps from './captions/tree.json';

const mix = (a: string, b: string, t: number) => {
  const pa = a.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  const pb = b.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], t))).join(',')})`;
};

/** Christmas tree. dry 0 = green and lit, 1 = brown and dead. burn 0..1 chars it black. */
export const XTree: React.FC<{s?: number; dry?: number; burn?: number; lights?: boolean}> = ({s = 1, dry = 0, burn = 0, lights = true}) => {
  const f = useCurrentFrame();
  const leaf = burn > 0 ? mix('8A6A2E', '1E1A16', burn) : mix('2F6B3A', '8A6A2E', dry);
  const leafDark = burn > 0 ? mix('5E4520', '0F0D0B', burn) : mix('1F4A28', '5E4520', dry);
  const tiers = [
    {y: 60, w: 150},
    {y: 170, w: 250},
    {y: 290, w: 350},
    {y: 420, w: 450},
  ];
  const bulbs = ['#E8473B', '#F2C84B', '#4FA3E0', '#F28BC7', '#7ED957'];
  return (
    <svg width={520 * s} height={700 * s} viewBox="0 0 520 700" style={{overflow: 'visible'}}>
      <rect x="230" y="560" width="60" height="90" fill="#5A3A22" stroke={C.ink} strokeWidth="7" />
      <path d="M170 640 H350 L330 700 H190 Z" fill="#A8261C" stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
      {tiers
        .slice()
        .reverse()
        .map((t, i) => (
          <g key={i}>
            <path d={`M260 ${t.y - 40} L${260 + t.w / 2} ${t.y + 150} Q260 ${t.y + 175} ${260 - t.w / 2} ${t.y + 150} Z`} fill={leaf} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
            <path d={`M260 ${t.y - 30} L${260 - t.w / 2 + 20} ${t.y + 145} Q240 ${t.y + 160} 260 ${t.y + 140} Z`} fill={leafDark} opacity="0.6" />
          </g>
        ))}
      {lights && burn < 0.3
        ? new Array(16).fill(0).map((_, i) => {
            const row = Math.floor(i / 4);
            const t = tiers[row];
            const x = 260 + ((i % 4) - 1.5) * (t.w / 5);
            const y = t.y + 110 + ((i % 2) * 14);
            const on = (Math.floor(f / 8) + i) % 3 !== 0 && dry < 0.7;
            const col = bulbs[i % bulbs.length];
            return <circle key={i} cx={x} cy={y} r="11" fill={on ? col : '#4a4036'} stroke={C.ink} strokeWidth="3" style={{filter: on ? `drop-shadow(0 0 10px ${col})` : undefined}} />;
          })
        : null}
      {burn < 0.5 ? <path d="M260 0 L272 28 L302 30 L278 48 L287 78 L260 60 L233 78 L242 48 L218 30 L248 28 Z" fill={dry > 0.6 ? '#9A8A5A' : '#F2C84B'} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" /> : null}
    </svg>
  );
};

/** Falling dry needles. */
const Needles: React.FC<{from: number; n?: number}> = ({from, n = 40}) => {
  const f = useCurrentFrame() - from;
  if (f < 0) return null;
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const y = 500 + random(`ny${i}`) * 400 + f * (3 + random(`nv${i}`) * 4);
        if (y > 1250) return null;
        return <div key={i} style={{position: 'absolute', left: 300 + random(`nx${i}`) * 480 + Math.sin(f / 6 + i) * 14, top: y, width: 4, height: 22, background: '#8A6A2E', transform: `rotate(${f * 6 + i * 40}deg)`}} />;
      })}
    </>
  );
};

/** Watering can pouring. */
const Can: React.FC<{s?: number; tilt?: number}> = ({s = 1, tilt = -25}) => (
  <svg width={300 * s} height={220 * s} viewBox="0 0 300 220" style={{overflow: 'visible', transform: `rotate(${tilt}deg)`, transformOrigin: '70% 50%'}}>
    <path d="M120 60 H250 V190 H120 Z" fill="#4F7FA8" stroke={C.ink} strokeWidth="8" strokeLinejoin="round" />
    <path d="M250 80 Q300 90 290 160" fill="none" stroke={C.ink} strokeWidth="12" />
    <path d="M120 150 L20 70 L36 58 L130 120" fill="#4F7FA8" stroke={C.ink} strokeWidth="8" strokeLinejoin="round" />
    <ellipse cx="22" cy="62" rx="16" ry="22" fill="#3E6A90" stroke={C.ink} strokeWidth="6" />
  </svg>
);

const Stream: React.FC<{x: number; y: number; len: number}> = ({x, y, len}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${x + i * 8} ${y} Q${x - 30 + i * 6} ${y + len * 0.5} ${x - 20 + i * 10} ${y + len}`} fill="none" stroke="rgba(140,200,255,0.75)" strokeWidth={6 - i} strokeDasharray="30 14" strokeDashoffset={-f * 12 - i * 9} />
      ))}
    </svg>
  );
};

/* 0 · HOOK "Your Christmas tree can drink about a gallon of water a day." */
const T0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [6, d], [0.1, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <TexBG src="dark_wooden_planks" tint="rgba(20,30,20,0.45)" light="rgba(255,210,140,0.32)" />
        <Burst color="rgba(255,226,150,0.10)" />
        <Shadow w={520} y={1210} x={430} />
        <div style={{position: 'absolute', left: 150, top: 520}}>
          <XTree s={1.08} />
        </div>
        <div style={{position: 'absolute', left: 640, top: 600}}>
          <Can s={1.1} tilt={-30 + Math.sin(f / 10) * 4} />
        </div>
        <Stream x={660} y={720} len={430} />
        <div style={{position: 'absolute', left: 720, top: 930, width: 130, height: 300, border: `7px solid ${C.ink}`, borderTop: 'none', background: 'rgba(255,255,255,0.12)', borderRadius: '0 0 18px 18px', overflow: 'hidden'}}>
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${fill * 100}%`, background: 'linear-gradient(180deg, rgba(140,200,255,0.9), rgba(60,130,200,0.9))'}} />
          <div style={{position: 'absolute', top: 10, width: '100%', textAlign: 'center', fontFamily: TYPE, fontSize: 26, color: C.paper}}>1 gal</div>
        </div>
      </HookArt>
      <SHook kicker="1 GALLON = 3.8 LITERS" size={92}>
        YOUR TREE DRINKS <R>A GALLON</R> A DAY
      </SHook>
      <S5 at={0} file="pour" volume={0.5} />
    </AbsoluteFill>
  );
};

/* 1 · "Let it go thirsty... and it turns into a torch." (2nd hook: tension) */
const T1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const torch = useCue('torch', 0.7);
  const dry = interpolate(f, [0, torch - 6], [0, 1], cl);
  const fl = interpolate(f, [torch - 6, torch + 8], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill style={{transform: `translate(${shake(f, torch, 20)}px, ${shake(f + 2, torch, 12)}px)`}}>
      <TexBG src="dark_wooden_planks" tint={`rgba(${Math.round(lerp(20, 60, fl))},20,10,0.55)`} light={`rgba(255,${Math.round(lerp(210, 120, fl))},80,${lerp(0.25, 0.55, fl)})`} />
      <Cam d={d} from={1} to={1.08}>
        <Shadow w={520} y={1210} />
        <div style={{position: 'absolute', left: 280, top: 520}}>
          <XTree s={1.0} dry={dry} burn={fl * 0.4} />
        </div>
        <Needles from={6} />
        <Flame x={540} y={1180} h={760 * fl} w={560} />
        <Embers from={torch - 4} power={fl} bottom={1150} />
      </Cam>
      <AbsoluteFill style={{background: `rgba(255,120,30,${flash(f, torch, 12) * 0.5})`, mixBlendMode: 'screen'}} />
      {f < torch - 6 ? <STitle text="LET IT GO *THIRSTY*..." size={110} /> : <STitle text="IT BECOMES A *TORCH*" size={116} delay={torch - 6} />}
      <S5 at={torch - 6} file="fire-burst" volume={0.6} />
      <S5 at={torch - 2} file="cinematic-slam-big" volume={0.35} />
      <S5 at={torch} file="fire-large" volume={0.4} trim={Math.max(1, d - torch + 12)} />
    </AbsoluteFill>
  );
};

/* 2 · "The rule: about a quart of water for every inch of trunk." */
const T2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const quart = useCue('a quart', 0.35);
  const inch = useCue('every inch', 0.65);
  const marks = Math.min(4, Math.max(0, Math.floor((f - inch) / 6) + 1));
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(40,30,16,0.4)" size={1100} />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 140, top: 430, width: 600, height: 600, borderRadius: '50%', border: `10px solid ${C.ink}`, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', transform: `scale(${pop(f, 0)})`}}>
          <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${staticFile('tex/pine_bark.jpg')})`, backgroundSize: '700px auto'}} />
          <div style={{position: 'absolute', inset: 60, borderRadius: '50%', background: 'radial-gradient(circle, #E9C98E 0%, #D9B070 40%, #C79A58 70%, #B4864A 100%)'}}>
            {new Array(9).fill(0).map((_, i) => (
              <div key={i} style={{position: 'absolute', inset: 18 + i * 26, borderRadius: '50%', border: '3px solid rgba(120,80,30,0.45)'}} />
            ))}
          </div>
        </div>
        <div style={{position: 'absolute', left: 200, top: 1060, width: 480, height: 40, background: '#F2D36B', border: `6px solid ${C.ink}`, display: 'flex'}}>
          {new Array(4).fill(0).map((_, i) => (
            <div key={i} style={{flex: 1, borderRight: i < 3 ? `5px solid ${C.ink}` : 'none', background: i < marks ? '#F7E7A8' : undefined, fontFamily: TYPE, fontSize: 24, textAlign: 'center', lineHeight: '30px'}}>{i + 1}"</div>
          ))}
        </div>
        {new Array(marks).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 760, top: 930 - i * 150, transform: `scale(${pop(f, inch + i * 6)})`}}>
            <svg width={150} height={164} viewBox="0 0 110 120">
              <path d="M20 20 H90 L84 112 H26 Z" fill="rgba(140,200,255,0.85)" stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
              <text x="55" y="80" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="30" fill={C.ink}>1 qt</text>
            </svg>
          </div>
        ))}
      </Cam>
      {f < quart - 4 ? <STitle text="THE *RULE*" size={120} /> : <STitle text="1 QUART PER *INCH*" size={116} delay={quart - 4} />}
      <Row y={1150}>
        <Note text="4-inch trunk = 4 quarts = 1 gallon" at={inch + 20} size={42} color="#FFD9A0" />
      </Row>
      <Src text="PENN STATE EXTENSION" y={1225} at={inch} />
      {new Array(4).fill(0).map((_, i) => (
        <S5 key={i} at={inch + i * 6} file="impact-medium-firm" volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};

/** Match stick with optional flame. */
const Match: React.FC<{lit: number; r?: number}> = ({lit, r = -30}) => (
  <div style={{position: 'relative', transform: `rotate(${r}deg)`, width: 30, height: 260}}>
    <div style={{position: 'absolute', left: 9, top: 30, width: 14, height: 230, background: '#E7C48A', border: `4px solid ${C.ink}`, borderRadius: 4}} />
    <div style={{position: 'absolute', left: 2, top: 0, width: 28, height: 40, background: '#A8261C', border: `4px solid ${C.ink}`, borderRadius: '50%'}} />
    {lit > 0 ? <Flame x={16} y={20} h={110 * lit} w={60} seed={3} /> : null}
  </div>
);

/** Blowtorch with a blue jet. */
const Torch: React.FC<{on: number}> = ({on}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'relative', width: 380, height: 200}}>
      <div style={{position: 'absolute', left: 200, top: 40, width: 170, height: 120, background: '#C8442E', border: `6px solid ${C.ink}`, borderRadius: 30}} />
      <div style={{position: 'absolute', left: 90, top: 80, width: 120, height: 34, background: '#9A9A9A', border: `6px solid ${C.ink}`}} />
      {on > 0 ? <div style={{position: 'absolute', left: 90 - 150 * on, top: 76, width: 150 * on, height: 42, background: 'linear-gradient(270deg, rgba(120,180,255,0.95), rgba(200,230,255,0.9) 60%, rgba(255,255,255,0))', borderRadius: '50% 0 0 50%', filter: 'blur(2px)', transform: `scaleY(${1 + Math.sin(f) * 0.08})`}} /> : null}
    </div>
  );
};

/* 3 · "Fire scientists at NIST tested it. A well-watered tree? A match couldn't light it. It only burned while a blowtorch was on it." */
const T3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const wet = useCue('wellwatered', 0.25);
  const match = useCue('a match', 0.4);
  const bt = useCue('blowtorch', 0.75);
  const off = useCue('on it', 0.92);
  const matchLit = f >= match && f < match + 22 ? interpolate(f, [match, match + 4, match + 16, match + 22], [0, 1, 1, 0], cl) : 0;
  const torchOn = f >= bt - 4 && f < off + 4 ? 1 : 0;
  const lick = torchOn ? 0.35 + Math.sin(f / 2) * 0.05 : interpolate(f, [off + 4, off + 12], [0.35, 0], cl) * (f > off ? 1 : 0);
  return (
    <AbsoluteFill>
      <TexBG src="white_plaster_rough_01" tint="rgba(60,60,70,0.55)" light="rgba(220,235,255,0.25)" size={1000} />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 86, top: 380, transform: `scale(${pop(f, 0)}) rotate(-2deg)`}}>
          <Panel pad="6px 20px 8px">
            <Small size={28}>FIRE LAB TEST</Small>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink}}>N.I.S.T.</div>
          </Panel>
        </div>
        <Shadow w={480} y={1210} x={420} />
        <div style={{position: 'absolute', left: 170, top: 520, opacity: f >= wet - 6 ? 1 : 0.6}}>
          <XTree s={1.0} lights={false} />
        </div>
        {f >= wet - 6 ? (
          <div style={{position: 'absolute', left: 610, top: 470, transform: `scale(${pop(f, wet - 6)})`}}>
            <Panel bg="#DDEFFF" r={3} pad="6px 18px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 48, color: '#1D5A9A'}}>WELL-WATERED</div>
            </Panel>
          </div>
        ) : null}
        {f >= match - 6 && f < bt - 6 ? (
          <div style={{position: 'absolute', left: 640, top: interpolate(f, [match - 6, match + 2], [1100, 760], {...cl, easing: out})}}>
            <Match lit={matchLit} />
          </div>
        ) : null}
        {f >= match + 18 && f < bt - 6 ? (
          <Row y={680}>
            <div style={{transform: `scale(${pop(f, match + 18)}) rotate(-6deg)`, background: C.paper, border: `6px solid ${C.ink}`, padding: '6px 24px', fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: '#1D5A9A'}}>WON'T LIGHT</div>
          </Row>
        ) : null}
        {f >= bt - 6 ? (
          <div style={{position: 'absolute', left: 630, top: 860, transform: `translateX(${interpolate(f, [bt - 6, bt, off + 4, off + 14], [500, 0, 0, 500], cl)}px)`}}>
            <Torch on={torchOn} />
          </div>
        ) : null}
        {lick > 0 ? <Flame x={560} y={980} h={300 * lick * 2} w={160} seed={5} /> : null}
      </Cam>
      <STitle text={f < bt - 6 ? 'A WATERED TREE *RESISTS*' : 'ONLY WITH A *BLOWTORCH*'} size={96} delay={f < bt - 6 ? 0 : bt - 6} />
      <Src text="NIST FIRE RESEARCH (VIA PBS)" y={1225} at={10} />
      <S5 at={match} file="match" volume={0.5} />
      <S5 at={match + 18} file="impact-light-soft" volume={0.4} />
      <S5 at={bt - 4} file="fire-crackle" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 4 · "A dried-out tree? A few matches. Flames hit the ceiling in seconds." */
const T4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const few = useCue('few matches', 0.35);
  const ceil = useCue('hit the ceiling', 0.6);
  const fire = interpolate(f, [few + 6, ceil + 6], [0.05, 1], {...cl, easing: (x) => x * x});
  return (
    <AbsoluteFill style={{transform: `translate(${shake(f, ceil, 24, 14)}px, ${shake(f + 5, ceil, 14, 14)}px)`}}>
      <TexBG src="white_plaster_rough_01" tint={`rgba(${Math.round(lerp(70, 90, fire))},40,20,0.6)`} light={`rgba(255,${Math.round(lerp(220, 130, fire))},60,${lerp(0.2, 0.7, fire)})`} size={1000} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, height: 26, background: '#2A1E16', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
      <Cam d={d} from={1} to={1.1}>
        <div style={{position: 'absolute', left: 280, top: 520}}>
          <XTree s={1.0} dry={1} burn={fire * 0.8} lights={false} />
        </div>
        {f >= few - 4
          ? [0, 1, 2].map((i) => (
              <div key={i} style={{position: 'absolute', left: 300 + i * 140, top: 1100 - i * 20, transform: `scale(${pop(f, few - 4 + i * 4)})`}}>
                <Match lit={1} r={-20 + i * 20} />
              </div>
            ))
          : null}
        <Flame x={540} y={1200} h={lerp(80, 900, fire)} w={lerp(200, 720, fire)} seed={7} />
        <Flame x={400} y={1200} h={lerp(40, 700, fire)} w={lerp(120, 400, fire)} seed={9} />
        <Flame x={700} y={1200} h={lerp(40, 650, fire)} w={lerp(120, 400, fire)} seed={11} />
        <Embers from={few} power={fire * 1.4} n={60} w={800} bottom={1150} />
      </Cam>
      <AbsoluteFill style={{background: `rgba(255,140,40,${flash(f, ceil, 14) * 0.55})`, mixBlendMode: 'screen'}} />
      <STitle text={f < ceil - 4 ? 'A *DRY* TREE: A FEW MATCHES' : 'FLAMES HIT THE *CEILING*'} size={96} delay={f < ceil - 4 ? 0 : ceil - 4} />
      {[0, 1, 2].map((i) => (
        <S5 key={i} at={few - 4 + i * 4} file="match" volume={0.35} trim={20} />
      ))}
      <S5 at={few + 4} file="fire-large" volume={0.55} />
      <S5 at={ceil - 4} file="fire-burst" volume={0.7} />
      <S5 at={ceil} file="boom-drop-medium" volume={0.45} />
    </AbsoluteFill>
  );
};

/** Little microwave icon. */
const Micro: React.FC<{s?: number; on?: boolean}> = ({s = 1, on = true}) => (
  <svg width={150 * s} height={96 * s} viewBox="0 0 150 96">
    <rect x="4" y="4" width="142" height="88" rx="10" fill={C.paper} stroke={C.ink} strokeWidth="6" />
    <rect x="16" y="16" width="86" height="64" rx="6" fill={on ? '#FFD27A' : '#5A5047'} stroke={C.ink} strokeWidth="5" />
    <circle cx="124" cy="32" r="8" fill={C.ink} />
    <rect x="114" y="52" width="20" height="8" fill={C.ink} />
  </svg>
);

/* 5 · "At its peak, it pumped out up to five megawatts. That's like thousands of microwaves running at once." (own math) */
const T5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const mw = useCue('five megawatts', 0.3);
  const micro = useCue('thousands of microwaves', 0.6);
  const count = Math.min(42, Math.max(0, Math.floor((f - micro + 4) * 1.6)));
  return (
    <AbsoluteFill>
      <TexBG src="dark_wooden_planks" tint="rgba(50,20,8,0.55)" light="rgba(255,150,60,0.4)" />
      <Embers n={30} power={0.6} bottom={1500} />
      <Cam d={d} from={1.04} to={1}>
        {f < micro - 6 ? (
          <div style={{position: 'absolute', left: 140, top: 480, width: 600, height: 600}}>
            <svg width={600} height={600} viewBox="0 0 600 600">
              <path d="M60 420 A250 250 0 0 1 540 420" fill="none" stroke={C.paper} strokeWidth="30" />
              <path d="M60 420 A250 250 0 0 1 540 420" fill="none" stroke="#E8473B" strokeWidth="30" strokeDasharray={`${prog(f, mw - 10, 24) * 760} 999`} />
              <line x1="300" y1="420" x2={300 + Math.cos(Math.PI + prog(f, mw - 10, 24) * Math.PI) * 220} y2={420 + Math.sin(Math.PI + prog(f, mw - 10, 24) * Math.PI) * 220} stroke={C.paper} strokeWidth="12" strokeLinecap="round" />
              <circle cx="300" cy="420" r="22" fill={C.paper} />
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 460, display: 'flex', justifyContent: 'center'}}>
              <Panel pad="4px 24px 8px">
                <Odo to={5} at={mw - 10} len={24} suffix=" MEGAWATTS" size={84} color={C.red} />
              </Panel>
            </div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: 86, top: 560, width: 820, display: 'grid', gridTemplateColumns: 'repeat(6, 130px)', gap: '12px 8px'}}>
            {new Array(count).fill(0).map((_, i) => (
              <div key={i} style={{transform: `scale(${pop(f, micro - 4 + i / 1.6)})`}}>
                <Micro s={0.86} />
              </div>
            ))}
          </div>
        )}
      </Cam>
      {f < micro - 6 ? <STitle text="AT ITS *PEAK*" size={120} /> : <STitle text="= THOUSANDS OF *MICROWAVES*" size={92} delay={micro - 6} />}
      <Row y={1180}>
        <Note text="our math: 5,000,000 W ÷ ~1,000 W ≈ 5,000" at={micro + 10} size={38} color="#FFD9A0" />
      </Row>
      <S5 at={mw - 12} file="riser-1s-strong" volume={0.4} />
      <S5 at={mw + 14} file="impact-heavy-hard" volume={0.45} />
      {new Array(6).fill(0).map((_, i) => (
        <S5 key={i} at={micro - 4 + i * 5} file="pop" volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};

/* 6 · "Honestly? Your tree is a houseplant with a deadline." (channel opinion) */
const T6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(30,40,24,0.4)" size={1100} />
      <Cam d={d} from={1} to={1.06}>
        <Shadow w={480} y={1210} x={420} />
        <div style={{position: 'absolute', left: 160, top: 520}}>
          <XTree s={1.0} />
        </div>
        <div style={{position: 'absolute', left: 650, top: 640, transform: `rotate(${8 + Math.sin(f / 8) * 4}deg) scale(${pop(f, 6)})`, transformOrigin: 'top center'}}>
          <div style={{width: 6, height: 80, background: C.ink, margin: '0 auto'}} />
          <Panel r={0} pad="10px 20px 14px">
            <Small size={26}>HOUSEPLANT</Small>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.red}}>DUE: JAN 1</div>
          </Panel>
        </div>
      </Cam>
      <STitle text="A HOUSEPLANT WITH A *DEADLINE*" size={92} />
      <Row y={1300}>
        <Note text="— honestly" at={24} size={46} color="#FFD9A0" />
      </Row>
      <S5 at={6} file="foley-paper-slide" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 7 · "And the scary part: the whole 8-foot tree burned to ash in under a minute. That's why..." -> question */
const T7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ash = useCue('burned to ash', 0.4);
  const minute = useCue('under a minute', 0.6);
  const q = useQuestionAt(d);
  const burn = interpolate(f, [8, minute + 10], [0, 1], cl);
  const secs = Math.min(59, Math.floor(interpolate(f, [8, minute + 10], [0, 59], cl)));
  const fireH = burn < 0.85 ? lerp(200, 900, Math.min(1, burn * 1.6)) : lerp(900, 0, (burn - 0.85) / 0.15);
  return (
    <AbsoluteFill>
      <TexBG src="white_plaster_rough_01" tint="rgba(80,40,20,0.6)" light={`rgba(255,140,60,${lerp(0.6, 0.2, burn)})`} size={1000} />
      <Cam d={d} from={1.06} to={1}>
        <div style={{position: 'absolute', left: 200, top: 560, opacity: lerp(1, 0.25, Math.max(0, burn - 0.7) / 0.3)}}>
          <XTree s={0.95} dry={1} burn={burn} lights={false} />
        </div>
        <Flame x={450} y={1200} h={fireH} w={560} seed={13} />
        <Embers n={50} power={1 - burn * 0.6} x={450} bottom={1150} />
        <div style={{position: 'absolute', left: 660, top: 520, transform: `scale(${pop(f, 0)})`}}>
          <svg width={230} height={260} viewBox="0 0 230 260">
            <rect x="95" y="0" width="40" height="30" fill={C.ink} />
            <circle cx="115" cy="145" r="105" fill={C.paper} stroke={C.ink} strokeWidth="10" />
            <path d={`M115 145 L115 55 A90 90 0 ${secs > 30 ? 1 : 0} 1 ${115 + Math.sin((secs / 60) * Math.PI * 2) * 90} ${145 - Math.cos((secs / 60) * Math.PI * 2) * 90} Z`} fill="rgba(168,38,28,0.6)" />
            <text x="115" y="165" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="56" fill={C.ink}>0:{String(secs).padStart(2, '0')}</text>
          </svg>
        </div>
      </Cam>
      {f < q ? (
        f < minute - 4 ? <STitle text="THE WHOLE *8-FOOT* TREE..." size={100} /> : <STitle text="ASH IN UNDER *1 MINUTE*" size={104} delay={minute - 4} />
      ) : null}
      <QCard q="WATERED YOURS TODAY?" a="YES" b="NO" at={q} />
      <S5 at={0} file="time-clock-fast" volume={0.35} trim={Math.max(1, minute + 10)} />
      <S5 at={ash} file="fire-large" volume={0.45} />
      <S5 at={minute + 8} file="cinematic-drum-big" volume={0.45} />
      <S5 at={q} file="whoosh-medium-medium" volume={0.4} />
    </AbsoluteFill>
  );
};

export const SHORT_TREE: ShortDef = {
  id: 'tree',
  voice: 'shorts/tree-voice.mp3',
  captions: treeCaps as Caption[],
  music: {file: 'twinkle', gain: 0.88},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'your christmas tree', C: T0},
    {anchor: 'let it go thirsty', C: T1, trans: 'burn'},
    {anchor: 'the rule', C: T2, trans: 'slide'},
    {anchor: 'fire scientists', C: T3, trans: 'flip'},
    {anchor: 'a driedout tree', C: T4, trans: 'burn'},
    {anchor: 'at its peak', C: T5, trans: 'zoom'},
    {anchor: 'honestly your tree', C: T6, trans: 'slide'},
    {anchor: 'and the scary part', C: T7, trans: 'ink', sfx: [{at: 0, file: 'w5/whoosh-medium-medium', volume: 0.4}]},
  ],
};

void back;
void Burst;
