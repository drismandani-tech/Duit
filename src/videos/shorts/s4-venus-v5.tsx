/**
 * Short 4 · Venus, v5 visual upgrade (vintage newspaper style).
 * - Main objects ~50% of screen height, titles inside an 8% safe margin, red words on a cream chip.
 * - Constant motion: drifting camera, Venus cloud bands always moving, a change every 2-3 s.
 * - Orbit / spin scenes on a dark-blue paper "space" background with small stars.
 * - Earth character as the comparison, new narration line explaining 243 (full spin) vs 117 (sunrise to sunrise).
 * - Seamless loop back to the hook.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, Grain, Note, OLD_I, Pencil, Sfx, Stamp, TYPE, back, cl, lerp, out, prog, roll} from '../money/archive/kit';
import {Sun, Venus} from './art-science';
import {Center, Page, SP, ShortDef, VDesk, shake, useCue} from './engine';
import {cutCaptions} from './hook';
import cuts from './cuts-v2.json';
import venusCaps from './captions/venus.json';
import v5 from './venus-v5.json';

const W = 1080;
export const SAFE = Math.round(W * 0.08); // 86 px each side

/* ---------------- shared pieces ---------------- */

/** Title inside the safe area. `*word*` = red on a cream chip so it reads on any background. */
export const Title: React.FC<{text: string; size: number; color?: string; top?: number; delay?: number}> = ({text, size, color = C.paper, top = 130, delay = 0}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{position: 'absolute', top, left: SAFE, right: SAFE, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.24em', rowGap: '0.08em', fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1.04, color, textAlign: 'center', textShadow: color === C.paper ? '0 6px 18px rgba(0,0,0,0.6)' : undefined}}>
      {words.map((w, i) => {
        const t = prog(f, delay + i * 2, 8, back);
        const acc = w.startsWith('*') && w.endsWith('*');
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `scale(${lerp(1.5, 1, t)})`,
              opacity: delay < 0 ? 1 : Math.min(1, t * 2),
              ...(acc ? {color: C.red, background: C.paper, padding: '0 0.14em', border: `4px solid ${C.ink}`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', textShadow: 'none', transform: `scale(${lerp(1.5, 1, t)}) rotate(-2deg)`} : {}),
            }}
          >
            {acc ? w.slice(1, -1) : w}
          </span>
        );
      })}
    </div>
  );
};

/** Slow camera drift + push, so nothing is ever perfectly still. */
export const Cam: React.FC<{d: number; from?: number; to?: number; drift?: number; children: React.ReactNode}> = ({d, from = 1, to = 1.07, drift = 14, children}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, d + 12], [from, to], cl);
  return <AbsoluteFill style={{transform: `scale(${s}) translate(${Math.sin(f / 40) * drift}px, ${Math.cos(f / 52) * drift * 0.6}px)`}}>{children}</AbsoluteFill>;
};

/** Dark-blue paper with tiny twinkling stars. */
export const SpaceBG: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 45%, #1F3557 0%, #142640 55%, #0B1628 100%)'}}>
      {new Array(70).fill(0).map((_, i) => {
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(f / (10 + random(`st${i}`) * 25) + i));
        const s = 2 + random(`ss${i}`) * 5;
        return <div key={i} style={{position: 'absolute', left: random(`sx${i}`) * W, top: random(`sy${i}`) * 1920, width: s, height: s, borderRadius: '50%', background: '#F4E9CC', opacity: tw * 0.85}} />;
      })}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 380 + i * 420, height: 2, background: 'rgba(0,0,0,0.25)', boxShadow: '0 2px 0 rgba(255,240,210,0.05)'}} />
      ))}
      <Grain id="spacegrain" opacity={0.35} />
      <AbsoluteFill style={{background: 'rgba(214,190,140,0.07)', mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(3,6,14,0.7) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Earth, drawn in the same hand-inked style as Venus. `spin` scrolls the continents. */
export const Earth: React.FC<{s?: number; spin?: number; face?: 'happy' | 'party'}> = ({s = 1, spin = 0, face = 'happy'}) => {
  const id = `ea${Math.round(s * 100)}`;
  const off = ((spin % 300) + 300) % 300;
  const land = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M40 80 q 30 -30 70 -10 q 20 25 -5 45 q -30 10 -35 40 q -25 5 -30 -30 Z" fill="#6F9A4E" stroke={C.ink} strokeWidth="5" />
      <path d="M150 150 q 40 -20 70 10 q 10 40 -30 60 q -30 -10 -40 -70 Z" fill="#6F9A4E" stroke={C.ink} strokeWidth="5" />
      <path d="M220 60 q 30 -10 50 15 q -10 20 -40 15 Z" fill="#6F9A4E" stroke={C.ink} strokeWidth="5" />
    </g>
  );
  return (
    <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}g`} cx="38%" cy="32%">
          <stop offset="0%" stopColor="#CFE7F2" />
          <stop offset="55%" stopColor="#5C93B8" />
          <stop offset="100%" stopColor="#24496B" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <circle cx="150" cy="150" r="138" />
        </clipPath>
      </defs>
      <circle cx="150" cy="150" r="140" fill={`url(#${id}g)`} stroke={C.ink} strokeWidth="6" />
      <g clipPath={`url(#${id}c)`}>
        {land(off - 300)}
        {land(off)}
        <path d="M30 230 q 60 20 120 0 t 120 0" fill="none" stroke="#F4F1E6" strokeWidth="10" opacity="0.6" />
      </g>
      <g stroke={C.ink} strokeWidth="6" fill="none" strokeLinecap="round">
        <circle cx="112" cy="128" r="7" fill={C.ink} />
        <circle cx="188" cy="128" r="7" fill={C.ink} />
        <path d={face === 'party' ? 'M105 168 q 45 50 90 0 Z' : 'M110 172 q 40 30 80 0'} fill={face === 'party' ? '#7A2A1E' : 'none'} />
      </g>
    </svg>
  );
};

/** Striped party hat with a pom-pom. */
export const PartyHat: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={140 * s} height={170 * s} viewBox="0 0 140 170" style={{overflow: 'visible'}}>
    <path d="M70 10 L 125 160 L 15 160 Z" fill={C.red} stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${52 - i * 12} ${60 + i * 34} L ${88 + i * 12} ${60 + i * 34}`} stroke={C.paper} strokeWidth="12" />
    ))}
    <circle cx="70" cy="12" r="16" fill={C.gold} stroke={C.ink} strokeWidth="5" />
  </svg>
);

/** Small confetti burst from `at`. */
export const Confetti: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  return (
    <>
      {new Array(26).fill(0).map((_, i) => {
        const a = random(`cf${i}`) * Math.PI * 2;
        const v = 8 + random(`cv${i}`) * 12;
        const px = x + Math.cos(a) * v * t;
        const py = y + Math.sin(a) * v * t + 0.6 * t * t;
        return <div key={i} style={{position: 'absolute', left: px, top: py, width: 16, height: 9, background: [C.red, C.gold, C.paper, '#5C93B8'][i % 4], transform: `rotate(${t * 20 + i * 40}deg)`, opacity: Math.max(0, 1 - t / 40)}} />;
      })}
    </>
  );
};

/** Desk calendar stuck on one day, pages tearing off. */
export const DeskCal: React.FC<{s?: number; label?: string; every?: number; start?: number}> = ({s = 1, label = 'MONDAY', every = 8, start = 1}) => {
  const f = useCurrentFrame();
  const k = (f % every) / every;
  const n = start + Math.floor(f / every);
  const page = (v: number, extra: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', inset: 0, background: C.paper, border: `5px solid ${C.ink}`, display: 'flex', flexDirection: 'column', alignItems: 'center', ...extra}}>
      <div style={{width: '100%', background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 34, textAlign: 'center', padding: '6px 0', letterSpacing: '0.12em'}}>{label}</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1.1}}>{v}</div>
    </div>
  );
  return (
    <div style={{position: 'relative', width: 230 * s, height: 220 * s}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 230, height: 220, transform: `scale(${s}) rotate(6deg)`, transformOrigin: 'top left', filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.6))'}}>
        {page(n + 1)}
        {page(n, {transformOrigin: 'top center', transform: `translateY(${-k * 260}px) rotate(${k * -14}deg)`, opacity: k > 0.8 ? (1 - k) * 5 : 1})}
      </div>
    </div>
  );
};

export const Card: React.FC<{big: string; small: string; color?: string; size?: number; r?: number}> = ({big, small, color = C.red, size = 96, r = -2}) => (
  <div style={{background: C.paper, border: `5px solid ${C.ink}`, padding: '10px 28px 14px', textAlign: 'center', boxShadow: '0 16px 34px rgba(0,0,0,0.6)', transform: `rotate(${r}deg)`}}>
    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: size, color, lineHeight: 1}}>{big}</div>
    <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, letterSpacing: '0.1em'}}>{small}</div>
  </div>
);

export const pop = (f: number, at: number) => (f >= at ? lerp(1.5, 1, prog(f, at, 9, back)) : 0);

/* ---------------- scenes ---------------- */

/* 0 · HOOK "On Venus, a day is longer than a year." (frame 0 = loop target) */
const S0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 14], [1.12, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${z * interpolate(f, [14, d + 12], [1, 1.04], cl)})`}}>
        <VDesk tone="#2A170C" />
        <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(540 1010) rotate(${f * 0.8})`}>
            {new Array(18).fill(0).map((_, i) => {
              const a = (i / 18) * Math.PI * 2;
              const b = a + Math.PI / 30;
              return <path key={i} d={`M0 0 L ${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L ${Math.cos(b) * 1400} ${Math.sin(b) * 1400} Z`} fill="rgba(255,170,90,0.15)" />;
            })}
          </g>
        </svg>
        <div style={{position: 'absolute', left: 90, top: 560, transform: `rotate(${-f * 0.3}deg)`}}>
          <Venus s={3} spin={-f * 1.4} face="hot" />
        </div>
        <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1360, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <DeskCal s={1.05} />
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.paper, textShadow: '0 8px 24px rgba(0,0,0,0.7)'}}>=</div>
          <Card big="4 MONTHS" small="ONE MONDAY ON VENUS" size={80} />
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 110, left: SAFE, right: SAFE, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${interpolate(f, [0, 8], [1.04, 1], cl)}) rotate(-1.2deg)`}}>
        <div style={{background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 36, letterSpacing: '0.16em', padding: '8px 24px', marginBottom: 12, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>NOT A TYPO</div>
        <div style={{width: '100%', boxSizing: 'border-box', background: C.paper, border: `6px solid ${C.ink}`, padding: '16px 22px 22px', boxShadow: '0 24px 50px rgba(0,0,0,0.65)', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 104, lineHeight: 0.98, color: C.ink}}>
          A <span style={{color: C.red}}>DAY</span> ON VENUS IS LONGER THAN A <span style={{color: C.red}}>YEAR</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 1 · "Venus takes 225 Earth days to go around the Sun." */
const S1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const lapEnd = Math.min(d - 22, 78);
  const lap = prog(f, 0, lapEnd, Easing.inOut(Easing.cubic));
  const a = -Math.PI / 2 + lap * Math.PI * 2;
  const R = 380;
  const cx = 540;
  const cy = 960;
  return (
    <AbsoluteFill>
      <Cam d={d} from={1.04} to={1.0} drift={10}>
        <SpaceBG />
        <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#F4E9CC" strokeWidth="4" strokeDasharray="10 16" opacity="0.4" />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth="10" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lap} transform={`rotate(-90 ${cx} ${cy})`} />
        </svg>
        <div style={{position: 'absolute', left: cx - 195, top: cy - 195}}>
          <Sun s={1.5} spin={f * 0.8} />
        </div>
        <div style={{position: 'absolute', left: cx + Math.cos(a) * R - 120, top: cy + Math.sin(a) * R - 120}}>
          <Venus s={0.8} spin={-f * 0.8} face="hot" />
          <div style={{position: 'absolute', left: 60, top: -120, transform: `scale(${pop(f, lapEnd)}) rotate(-14deg)`}}>
            <PartyHat s={0.8} />
          </div>
        </div>
        <Confetti at={lapEnd} x={cx - 8} y={cy - R - 20} />
        <Sfx at={lapEnd} file="ding" volume={0.45} />
      </Cam>
      <Title text="ONE LAP AROUND THE SUN = ONE *YEAR*" size={88} top={120} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1390, display: 'flex', justifyContent: 'center', gap: 24, alignItems: 'center'}}>
        <Card big={roll(f, 4, lapEnd - 4, 225, 0)} small="EARTH DAYS" color={C.ink} size={110} />
        <div style={{transform: `scale(${pop(f, lapEnd + 4)})`}}>
          <Note text="happy Venus year!" at={lapEnd + 4} size={62} color="#FFD9A0" r={-6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 2 · "But it spins so slowly that one full turn takes 243 Earth days." */
const S2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const turn = useCue('243', 0.8);
  const spin = prog(f, 0, Math.max(30, turn + 6), Easing.inOut(Easing.sin));
  const flagX = lerp(-300, 300, spin);
  const flagVis = Math.cos(((flagX / 300) * Math.PI) / 2);
  const zs = [0.6, 1.6, 2.6, 3.6].map((t) => Math.round(t * 30));
  return (
    <AbsoluteFill>
      <Cam d={d} from={1} to={1.1} drift={12}>
        <SpaceBG />
        <div style={{position: 'absolute', left: 540 - 465, top: 960 - 465 + Math.sin(f / 18) * 10}}>
          <svg width={930} height={930} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <circle cx="465" cy="465" r="455" fill="none" stroke="#F4E9CC" strokeWidth="5" strokeDasharray="8 14" opacity="0.35" />
            <circle cx="465" cy="465" r="455" fill="none" stroke={C.gold} strokeWidth="12" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - spin} transform="rotate(-90 465 465)" strokeLinecap="round" />
          </svg>
          <div style={{position: 'absolute', left: 15, top: 15}}>
            <Venus s={3} spin={-f * 0.9} face="sleepy" />
          </div>
          {/* surface flag travelling across the face = one spin */}
          <div style={{position: 'absolute', left: 465 + flagX - 30, top: 300, opacity: flagVis, transform: `scaleX(${0.4 + 0.6 * flagVis})`}}>
            <svg width="60" height="110" viewBox="0 0 60 110">
              <line x1="8" y1="10" x2="8" y2="105" stroke={C.ink} strokeWidth="6" />
              <path d="M8 10 L 56 24 L 8 40 Z" fill={C.red} stroke={C.ink} strokeWidth="4" />
            </svg>
          </div>
        </div>
        {zs.map((at, i) =>
          f >= at ? (
            <div key={i} style={{position: 'absolute', left: 720 + i * 46 + Math.sin((f - at) / 6) * 14, top: 560 - (f - at) * 2.2 - i * 20, fontFamily: DISPLAY, fontWeight: 900, fontSize: 70 + i * 16, color: C.paper, opacity: Math.max(0, 1 - (f - at) / 60)}}>
              Z
            </div>
          ) : null,
        )}
      </Cam>
      <Sfx at={turn} file="ding" volume={0.45} />
      <Title text="ONE FULL SPIN TAKES..." size={92} top={130} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${f >= turn ? lerp(1.4, 1, prog(f, turn, 10, back)) : 1})`}}>
          <Card big={`${roll(f, 0, Math.max(20, turn), 243, 0)} DAYS`} small="EARTH DAYS · ONE FULL SPIN" size={120} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 3 · NEW LINE "That full spin is the day in our title." */
const S3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const g = prog(f, 6, 26, out);
  const win = Math.min(d - 14, 46);
  const bars = [
    {l: '1 FULL SPIN', v: 243, c: C.red},
    {l: '1 YEAR', v: 225, c: C.faded},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.02} to={1.07} drift={8}>
        <Center y={-40} r={-1}>
          <Page w={908} h={1300} id="s4v5b3" pad="40px 44px">
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em', textAlign: 'center'}}>THE SCIENCE GAZETTE · CORRECTION DESK</div>
            <div style={{borderTop: `4px double ${C.ink}`, margin: '14px 0 18px'}} />
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: C.ink, textAlign: 'center', lineHeight: 1.02}}>
              THE "<span style={{color: C.red}}>DAY</span>" IN OUR TITLE
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 40, color: C.faded, textAlign: 'center', marginTop: 8}}>= one full spin of Venus</div>
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 80, height: 620, marginTop: 30}}>
              {bars.map((b, i) => (
                <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: b.c}}>{Math.round(b.v * g)}</div>
                  <div style={{width: 250, height: (b.v / 243) * 400 * g, background: b.c, border: `5px solid ${C.ink}`, boxShadow: 'inset 0 0 0 8px rgba(255,255,255,0.15)'}} />
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 46, color: C.ink, marginTop: 12}}>{b.l}</div>
                </div>
              ))}
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, textAlign: 'center', marginTop: 14}}>measured in Earth days</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center'}}>
              <Stamp text="DAY WINS" at={win} size={84} r={-12} />
            </div>
          </Page>
        </Center>
      </Cam>
    </AbsoluteFill>
  );
};

/* 4 · "Venus spins backwards, so the Sun rises in the West and sets in the East." */
const S4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const rise = useCue('rises in the west', 0.45);
  const sets = useCue('sets in the east', 0.75);
  const up = prog(f, rise - 6, 26, out);
  const across = prog(f, sets - 4, 34, Easing.inOut(Easing.cubic));
  const sx = lerp(-300, 300, across);
  const sy = lerp(330, -60, up) + across * across * 380 - across * 60;
  return (
    <AbsoluteFill>
      <VDesk tone="#1C140D" />
      <Cam d={d} from={1} to={1.06} drift={10}>
        <div style={{position: 'absolute', left: SAFE, top: 420, width: W - SAFE * 2, height: 1000, overflow: 'hidden', background: 'linear-gradient(180deg, #E8B868 0%, #D98E46 55%, #9A5426 100%)', border: `6px solid ${C.ink}`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: 454 + sx - 160, top: 440 + sy - 160}}>
            <Sun s={1.25} spin={f} />
          </div>
          <svg width={W - SAFE * 2} height="1000" style={{position: 'absolute', inset: 0}}>
            <path d="M0 700 L 120 650 L 230 680 L 360 630 L 520 670 L 650 620 L 800 660 L 908 640 L 908 1000 L 0 1000 Z" fill="#5A3418" stroke={C.ink} strokeWidth="6" />
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: f >= rise ? C.paper : 'rgba(236,226,202,0.35)', transform: `scale(${f >= rise ? lerp(1.3, 1, prog(f, rise, 8, back)) : 1})`}}>← WEST</div>
          <div style={{position: 'absolute', right: 30, bottom: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: f >= sets ? C.paper : 'rgba(236,226,202,0.35)', transform: `scale(${f >= sets ? lerp(1.3, 1, prog(f, sets, 8, back)) : 1})`}}>EAST →</div>
          <div style={{position: 'absolute', left: 50, top: 50}}>
            <Note text="wrong way, buddy!" at={rise + 10} size={66} color={C.ink} />
          </div>
          {/* little Venus spinning the "wrong" way */}
          <div style={{position: 'absolute', right: 40, top: 40}}>
            <Venus s={0.6} spin={f * 2.5} />
            <svg width="200" height="60" style={{position: 'absolute', left: -10, top: 186}}>
              <path d="M170 20 Q 100 60 30 20" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <path d="M30 20 l 22 -4 M30 20 l 8 20" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </Cam>
      <Title text="IT SPINS *BACKWARDS*" size={104} top={150} />
    </AbsoluteFill>
  );
};

/* 5 · "Thanks to that backwards spin, sunrise to sunrise takes about 117 Earth days." */
export const FLIP_EVERY = 4;
const S5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const num = useCue('117', 0.65);
  const flipping = f >= 6 && f < num;
  const flips = Math.floor(Math.max(0, f - 6) / FLIP_EVERY);
  const shown = f < num ? Math.min(116, flips * 7 + 1) : 117;
  const k = flipping ? ((f - 6) % FLIP_EVERY) / FLIP_EVERY : 0;
  const sunA = prog(f, 0, d, Easing.linear);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.07} drift={10}>
        <svg width={W} height="1920" style={{position: 'absolute', inset: 0}}>
          <path d="M140 640 Q 540 280 940 640" fill="none" stroke="#F4E9CC" strokeWidth="5" strokeDasharray="10 14" opacity="0.5" />
        </svg>
        <div style={{position: 'absolute', left: lerp(140, 940, sunA) - 85, top: 640 - Math.sin(sunA * Math.PI) * 180 - 85}}>
          <Sun s={0.65} spin={f * 1.2} />
        </div>
        <div style={{position: 'absolute', left: (W - 760) / 2, top: 690, width: 760, height: 820}}>
          {new Array(4).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: i * 9, top: i * 9, width: 720, height: 780, background: C.paper2, border: `5px solid ${C.ink}`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} />
          ))}
          <div style={{position: 'absolute', left: 36, top: 36, width: 720, height: 780, background: C.paper, border: `5px solid ${C.ink}`, overflow: 'hidden'}}>
            <div style={{background: C.red, color: C.paper, fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, textAlign: 'center', padding: '16px 0', borderBottom: `5px solid ${C.ink}`}}>VENUS CALENDAR</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 330, color: f >= num ? C.red : C.ink, textAlign: 'center', lineHeight: 1.25, transform: f >= num ? `scale(${lerp(1.3, 1, prog(f, num, 10, back))})` : undefined}}>{shown}</div>
            <div style={{fontFamily: TYPE, fontSize: 38, color: C.faded, textAlign: 'center', letterSpacing: '0.1em'}}>EARTH DAYS · ONE SUNRISE</div>
            <div style={{fontFamily: OLD_I, fontSize: 32, color: C.faded, textAlign: 'center', marginTop: 10}}>(shorter than one full spin!)</div>
          </div>
          {flipping ? (
            <div style={{position: 'absolute', left: 36, top: 36, width: 720, height: 300, background: C.paper, border: `5px solid ${C.ink}`, transformOrigin: 'top center', transform: `perspective(1400px) rotateX(${k * 110}deg)`, opacity: 1 - k * 0.6}} />
          ) : null}
        </div>
      </Cam>
      {new Array(40).fill(0).map((_, i) => 6 + i * FLIP_EVERY * 2).filter((at) => at < num).map((at) => (
        <Sfx key={at} at={at} file="paper" volume={0.3} />
      ))}
      <Sfx at={num} file="ding" volume={0.45} />
      <Title text="SUNRISE TO *SUNRISE*" size={100} top={150} />
    </AbsoluteFill>
  );
};

/* 6 · "So a single Monday would last almost four months." (Earth vs Venus) */
const S6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const four = useCue('four months', 0.6);
  const months = ['JAN', 'FEB', 'MAR', 'APR'];
  return (
    <AbsoluteFill>
      <SpaceBG />
      <Cam d={d} from={1} to={1.06} drift={8}>
        <div style={{position: 'absolute', left: 50, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Venus s={1.45} spin={-f * 0.2} face="sleepy" />
          <div style={{marginTop: -30, transform: 'rotate(-4deg)'}}>
            <Card big="MONDAY" small="STILL." size={70} />
          </div>
        </div>
        <div style={{position: 'absolute', right: 50, top: 520 + shake(f, four + 4, 10, 8), display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Earth s={1.45} spin={f * 18} face="happy" />
          <div style={{marginTop: -30, transform: 'rotate(3deg)'}}>
            <Card big={`${Math.min(117, Math.round(interpolate(f, [0, Math.max(10, four)], [1, 117], cl)))}`} small="EARTH SUNRISES" color={C.ink} size={70} />
          </div>
        </div>
        <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1180, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
          {months.map((m, i) => {
            const at = 6 + i * Math.max(5, (four - 6) / 4);
            return (
              <div key={m} style={{position: 'relative', height: 150, border: `5px solid ${C.ink}`, background: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: f >= at ? 1 : 0.2, transform: `scale(${f >= at ? lerp(1.3, 1, prog(f, at, 8, back)) : 1})`}}>
                <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink}}>{m}</span>
                <Pencil w={190} h={140} t={prog(f, at + 3, 6)} style={{left: 0, top: 0}} d="M14 14 L 176 126 M 176 14 L 14 126" />
              </div>
            );
          })}
        </div>
      </Cam>
      <Sfx at={four} file="ding" volume={0.4} />
      <Title text="ONE *MONDAY* = 4 EARTH MONTHS" size={92} top={140} />
    </AbsoluteFill>
  );
};

/* ---------------- timing & definition ---------------- */
const keeps = (cuts as unknown as Record<string, [number, number][]>)['venus-loop'];
const head = cutCaptions(venusCaps, keeps.slice(0, 3));
const headMs = keeps.slice(0, 3).reduce((a, [x, y]) => a + (y - x), 0);
const lineWords = v5.line.split(' ');
const per = (v5.lineMs - 300) / lineWords.length;
const line: Caption[] = lineWords.map((w, i) => ({text: ` ${w}`, startMs: headMs + 60 + i * per, endMs: headMs + 60 + (i + 1) * per, timestampMs: headMs + 60 + i * per, confidence: 1}));
const tail = cutCaptions(venusCaps, keeps.slice(3)).map((c) => ({...c, startMs: c.startMs + headMs + v5.lineMs, endMs: c.endMs + headMs + v5.lineMs, timestampMs: (c.timestampMs ?? c.startMs) + headMs + v5.lineMs}));


export const SHORT_VENUS_V5: ShortDef = {
  id: 'venus-v5',
  voice: 'shorts/venus-v5-voice.mp3',
  captions: [...head, ...line, ...tail],
  music: {file: 'temple-of-air', gain: 1.1},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: 1560,
  beats: [
    {anchor: 'on venus a day', C: S0, sfx: [{at: 0, file: 'press', volume: 0.5}, {at: 3, file: 'stamp', volume: 0.35}, {at: 8, file: 'paper', volume: 0.25}, {at: 16, file: 'paper', volume: 0.25}]},
    {anchor: 'venus takes 225', C: S1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'but it spins', C: S2, trans: 'zoom'},
    {anchor: 'that full spin', C: S3, trans: 'drop', sfx: [{at: 32, file: 'ding', volume: 0.4}]},
    {anchor: 'venus spins backwards', C: S4, trans: 'whip'},
    {anchor: 'thanks to that', C: S5, trans: 'flip'},
    {anchor: 'so a single monday', C: S6, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};
