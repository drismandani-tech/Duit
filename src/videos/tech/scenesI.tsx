import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, OLD_I, Note, Sfx, Stage, Stamp, TYPE, Typed, lerp, out, prog, useCam, useCue} from './kit';
import {BubbleWrap, GlueTube, Wave} from './art';
import {BlackHoleHD, CandyHD, HelmetHD, Laptop, MouseHD, PhoneHD, Scope, TelescopeScene} from './artHD';
import {SP} from './scenesA';

/* Option 3: illustration-only versions (no photos) with big, shaded objects. */

/** Deep-space backdrop with a soft nebula, paper texture and twinkling stars. */
export const SpaceHD: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 40%, #3A2A52 0%, #1A2240 35%, #0B1020 75%)'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 25% 75%, rgba(194,97,42,0.22), transparent 45%)'}} />
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {new Array(160).fill(0).map((_, i) => (
          <circle key={i} cx={random(`sx${i}`) * 1920} cy={random(`sy${i}`) * 1080} r={0.8 + random(`sr${i}`) * 2.6} fill="#F2E8D2" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / (10 + (i % 13)) + i))} />
        ))}
      </svg>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(45deg, rgba(242,232,210,0.03) 0 2px, transparent 2px 6px)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

const Headline: React.FC<{f: number}> = ({f}) => (
  <div style={{position: 'absolute', top: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 5}}>
    <div style={{background: C.paper, padding: '12px 44px 16px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', transform: `rotate(-1.2deg) scale(${lerp(1.06, 1, prog(f, 0, 12))})`, textAlign: 'center'}}>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.ink, lineHeight: 1.02}}>
        YOUR WI-FI CAME FROM A<br />
        <span style={{color: C.red}}>BLACK HOLE</span> HUNT
      </div>
    </div>
  </div>
);

/** 0 · Hook: big phone with glowing Wi-Fi, then a glowing black hole takes over the sky. */
export const H0i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bh = useCue('exploding black holes', 0.45);
  const bars = Math.min(3, Math.floor(f / 6));
  const space = prog(f, bh - 10, 16);
  const cam = useCam([
    {f: 0, x: 0, y: 150, s: 1.0},
    {f: bh - 8, x: 0, y: 140, s: 0.94},
    {f: bh + 14, x: -260, y: 140, s: 0.86},
    {f: d, x: -290, y: 150, s: 0.9},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{opacity: space}}>
        <SpaceHD />
      </AbsoluteFill>
      <Stage cam={cam}>
        <At x={0} y={0} r={-5}>
          <div style={{filter: 'drop-shadow(0 40px 50px rgba(0,0,0,0.65))', transform: `translateY(${Math.sin(f / 14) * 8}px)`}}>
            <PhoneHD h={720} bars={bars} glow={0.6 + 0.4 * Math.sin(f / 5)} />
          </div>
        </At>
        <At x={760} y={0}>
          <div style={{opacity: space, transform: `scale(${lerp(0.4, 1, prog(f, bh - 10, 24, out))})`}}>
            <BlackHoleHD size={680} spin={f * 1.5} burst={f > bh + 20 ? prog(f, bh + 20, 30) : 0} />
          </div>
        </At>
        <svg width="900" height="300" style={{position: 'absolute', left: 140, top: -150, overflow: 'visible'}}>
          <path d="M470 120 C 340 -20, 180 260, 40 110" pathLength={1} strokeDasharray="0.025 0.02" strokeDashoffset={-f * 0.01} stroke="#F4D9A0" strokeWidth="8" fill="none" opacity={space * prog(f, bh + 12, 20)} />
        </svg>
      </Stage>
      <Headline f={f} />
      <Sfx at={bh - 6} file="flash" volume={0.45} />
    </AbsoluteFill>
  );
};

/** 1 · "They never found one" -> but it makes your video stop buffering. */
export const H1i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const buf = useCue('fix your buffering', 0.55);
  const kind = useCue('kind of', 0.85);
  const loaded = prog(f, buf + 20, 14);
  const cam = useCam([
    {f: 0, x: 40, y: 0, s: 0.9},
    {f: buf + 20, x: 0, y: 0, s: 0.92},
    {f: d, x: -20, y: 0, s: 0.94},
  ]);
  const spin = f * 9;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-560} y={-30} r={-4}>
          <div style={{position: 'relative', width: 640, height: 640}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 14px #F4EEDF, 0 40px 80px rgba(0,0,0,0.6)'}}>
              <SpaceHD />
              <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                <BlackHoleHD size={460} spin={f * 1.5} />
              </AbsoluteFill>
            </div>
            <svg width="640" height="640" style={{position: 'absolute', inset: 0}}>
              <path d="M110 110 L530 530 M530 110 L110 530" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - prog(f, 10, 14)} stroke={C.red} strokeWidth="34" strokeLinecap="round" />
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -110, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.paper}}>FOUND: <span style={{color: '#FF8A6A'}}>0</span></div>
          </div>
        </At>
        <At x={380} y={-20}>
          <Laptop w={1000}>
            <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
              {loaded < 1 ? (
                <svg width="220" height="220" viewBox="-50 -50 100 100" style={{opacity: 1 - loaded}}>
                  {new Array(8).fill(0).map((_, i) => (
                    <circle key={i} cx={Math.cos(((i * 45 + spin) * Math.PI) / 180) * 30} cy={Math.sin(((i * 45 + spin) * Math.PI) / 180) * 30} r={4 + i * 0.6} fill={C.ink} opacity={0.2 + i * 0.1} />
                  ))}
                </svg>
              ) : null}
              <div style={{position: 'absolute', fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: C.green, opacity: loaded, transform: `scale(${lerp(1.4, 1, loaded)})`}}>▶ PLAYING</div>
              <div style={{position: 'absolute', bottom: 34, left: 40, right: 40, height: 14, background: 'rgba(28,24,20,0.15)', borderRadius: 7}}>
                <div style={{width: `${lerp(8, 70, loaded)}%`, height: '100%', background: C.red, borderRadius: 7}} />
              </div>
            </AbsoluteFill>
          </Laptop>
          <Note text="...kind of." at={kind} size={74} r={-4} color="#F2E8D2" style={{position: 'absolute', left: 340, top: 600}} />
        </At>
      </Stage>
      <Sfx at={buf + 20} file="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

const TEASE = [
  {t: 'Wi-Fi from a space hunt', cue: 'the wifi that'},
  {t: 'A Viking in your earbuds', cue: 'the viking king'},
  {t: 'A snack that melted', cue: 'the snack that'},
  {t: 'Wallpaper nobody wanted', cue: 'the wallpaper nobody'},
  {t: 'A wooden box with a tail', cue: 'the wooden box'},
  {t: 'Too sticky to use', cue: 'and the glue'},
];

const TeaseHD: React.FC<{i: number; f: number}> = ({i, f}) => {
  if (i === 0)
    return (
      <AbsoluteFill>
        <SpaceHD />
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 60}}>
          <BlackHoleHD size={300} spin={f * 1.5} />
          <PhoneHD h={360} bars={1 + (Math.floor(f / 8) % 3)} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  if (i === 1) return <HelmetHD w={480} />;
  if (i === 2) return <CandyHD w={600} melt={Math.min(1, Math.max(0, (f % 90) / 60))} />;
  if (i === 3) return <div style={{transform: 'scale(1.6) rotate(-4deg)'}}><BubbleWrap cols={7} rows={4} r={18} popped={(k) => (k * 7 + Math.floor(f / 4)) % 23 === 0 ? 1 : 0} /></div>;
  if (i === 4) return <MouseHD w={500} />;
  return <GlueTube w={600} label="GLUE" drip={(f % 40) / 40} />;
};

/** 2 · Six stories: one big illustrated card at a time, then the whole spread. */
export const H2i: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cues = TEASE.map((c, i) => useCue(c.cue, 0.1 + i * 0.13)); // eslint-disable-line react-hooks/rules-of-hooks
  const dig = useCue('lets dig in', 0.92);
  const active = cues.reduce((acc, c, i) => (f >= c - 4 ? i : acc), -1);
  const grid = prog(f, dig - 6, 16, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Desk />
      {TEASE.map((c, i) => {
        if (f < cues[i] - 4) return null;
        const small = {x: 360 + (i % 3) * 600, y: 300 + Math.floor(i / 3) * 470};
        const isTop = i === active;
        const x = isTop ? lerp(960, small.x, grid) : small.x;
        const y = isTop ? lerp(560, small.y, grid) : small.y;
        const s = isTop ? lerp(1, 0.62, grid) : 0.62;
        const enter = prog(f, cues[i] - 4, 12, out);
        const vis = grid > 0 || isTop ? 1 : 0;
        const local = Math.max(0, f - cues[i]);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s * lerp(1.2, 1, enter)}) rotate(${(random(`tt${i}`) - 0.5) * 6}deg)`, opacity: vis * enter, zIndex: isTop ? 5 : 1}}>
            <div style={{position: 'relative', width: 860, height: 680, background: C.paper, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', padding: '26px 34px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.12em', borderBottom: `2px solid ${C.ink}`, paddingBottom: 6}}>STORY No. {i + 1}</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, lineHeight: 1.05, margin: '10px 0 14px'}}>{c.t}</div>
              <div style={{height: 440, position: 'relative', background: 'radial-gradient(ellipse at 50% 45%, #EFE3C4, #CDB98E)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: 'inset 0 0 40px rgba(60,40,20,0.35)'}}>
                <div style={{transform: `scale(${1 + Math.min(local, 120) * 0.0012}) translateY(${Math.sin(f / 12) * 6}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%'}}>
                  <TeaseHD i={i} f={f} />
                </div>
              </div>
            </div>
            <Sfx at={cues[i]} file="paper" volume={0.35} />
          </div>
        );
      })}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', zIndex: 9}}>
        <Stamp text="Let's dig in" at={dig} size={110} r={-6} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Paper tag with a short label (used to name things in a picture). */
const Tag: React.FC<{text: string; at: number; f: number; x: number; y: number; r?: number; size?: number; dark?: boolean}> = ({text, at, f, x, y, r = -2, size = 34, dark}) => {
  const t = prog(f, at, 10, out);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${lerp(0.6, 1, t)})`, opacity: t, background: dark ? C.ink : C.paper, color: dark ? C.paper : C.ink, fontFamily: TYPE, fontSize: size, padding: '6px 18px', boxShadow: '0 8px 20px rgba(0,0,0,0.45)', whiteSpace: 'nowrap', zIndex: 4}}>
      {text}
    </div>
  );
};

/** Slow, gentle push on the whole frame (keeps everything inside the picture). */
const usePush = (d: number, from = 1, to = 1.04) => {
  const f = useCurrentFrame();
  return `scale(${interpolate(f, [0, d], [from, to])})`;
};

/** 3 · The 1970s: a radio telescope listens; a tiny dot in the sky is shown zoomed in, then a faint blip travels to the dish. */
export const W1i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tiny = useCue('tiny black holes', 0.45);
  const blip = useCue('faint radio blip', 0.8);
  const zoomIn = prog(f, tiny + 4, 18, out);
  const dot = {x: 1150, y: 230};
  const lens = {x: 1520, y: 520, r: 230};
  const travel = prog(f, blip + 6, 40);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: usePush(d, 1, 1.05), transformOrigin: '35% 70%'}}>
        <TelescopeScene w={1920} h={1080} tilt={interpolate(f, [0, d], [-22, -16])} />
      </AbsoluteFill>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <circle cx={dot.x} cy={dot.y} r={6 + 3 * Math.sin(f / 4)} fill="#FFE6B0" opacity={prog(f, tiny - 6, 8)} />
        <circle cx={dot.x} cy={dot.y} r={22} fill="none" stroke="#FFE6B0" strokeWidth="3" opacity={prog(f, tiny - 6, 8) * 0.7} />
        <path d={`M ${dot.x + 16} ${dot.y + 16} L ${lens.x - lens.r * 0.75} ${lens.y - lens.r * 0.65} M ${dot.x + 20} ${dot.y} L ${lens.x + lens.r * 0.2} ${lens.y - lens.r}`} stroke="#F4D9A0" strokeWidth="3" strokeDasharray="10 8" opacity={zoomIn * 0.8} />
        {/* the faint blip: a wavy line travelling from the dot to the dish */}
        <path d={`M ${dot.x} ${dot.y} Q 900 260 700 470`} pathLength={1} strokeDasharray={`${travel} 1`} stroke="#9CFFB8" strokeWidth="6" fill="none" opacity={0.6 + 0.4 * Math.sin(f / 2)} />
      </svg>
      <div style={{position: 'absolute', left: lens.x - lens.r, top: lens.y - lens.r, width: lens.r * 2, height: lens.r * 2, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 10px #F4EEDF, 0 30px 70px rgba(0,0,0,0.7)', opacity: zoomIn, transform: `scale(${lerp(0.3, 1, zoomIn)})`}}>
        <SpaceHD />
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <BlackHoleHD size={360} spin={f * 2} burst={f > blip ? prog(f, blip, 26) : 0} />
        </AbsoluteFill>
      </div>
      <Tag text="ZOOMED IN: SMALLER THAN AN ATOM" at={tiny + 14} f={f} x={lens.x - 40} y={lens.y + lens.r + 50} size={30} />
      <Tag text="RADIO TELESCOPE" at={10} f={f} x={420} y={760} size={32} r={2} />
      <Tag text="FAINT RADIO BLIP" at={blip + 10} f={f} x={880} y={300} size={30} r={-4} dark />
      <div style={{position: 'absolute', left: 90, top: 70, background: C.paper, padding: '10px 26px', fontFamily: TYPE, fontSize: 44, color: C.ink, transform: 'rotate(-2deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
        <Typed text="THE NETHERLANDS · 1970s" from={4} cps={1.2} />
      </div>
      <Sfx at={blip} file="tick" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 4 · The blip arrives smeared; fast Fourier transforms clean it up (shown on an old oscilloscope). */
export const W2i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const math = useCue('heavy math', 0.4);
  const un = useCue('a way to unscramble', 0.75);
  const clean = prog(f, un, 30, Easing.inOut(Easing.cubic));
  const done = clean > 0.9;
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{transform: usePush(d, 1, 1.03)}}>
        <div style={{position: 'absolute', left: 150, top: 250}}>
          <Scope w={1020} label={done ? 'CLEAN' : 'SMEARED'}>
            <Wave w={660} h={280} mess={1 - clean} seed={`sc${Math.floor(f / 3)}`} freq={6} sw={7} color="#9CFFB8" phase={f / 4} />
            <div style={{position: 'absolute', left: 24, top: 18, fontFamily: TYPE, fontSize: 30, color: '#9CFFB8'}}>{done ? 'AFTER THE MATH: CLEAN' : 'SIGNAL: SMEARED, SCRAMBLED'}</div>
          </Scope>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 50, display: 'flex', justifyContent: 'center', opacity: prog(f, math - 4, 10)}}>
          <div style={{background: C.paper, padding: '10px 36px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)', transform: 'rotate(-1.2deg)', textAlign: 'center'}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, lineHeight: 1.1}}>
              <Typed text="FAST FOURIER TRANSFORM" from={math} cps={1.4} />
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 36, color: C.faded}}>X(k) = Σ x(n) · e<sup>−2πi·kn/N</sup></div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 1250, top: 430, width: 560, opacity: prog(f, un - 2, 10)}}>
          <svg width="160" height="80" style={{position: 'absolute', left: -150, top: 80}}>
            <path d="M150 40 L20 40 M50 12 L20 40 L50 68" stroke="#F2E8D2" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Note text="the un-scrambler" at={un} size={74} r={-3} color="#F2E8D2" />
          <div style={{fontFamily: OLD_I, fontSize: 38, color: '#E9DDBF', marginTop: 20}}>turns messy waves back into a clean one</div>
        </div>
      </AbsoluteFill>
      <Sfx at={un + 10} file="whoosh" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 5 · Result: zero exploding black holes. */
export const W3i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bust = useCue('total bust', 0.45);
  const rough = useCue('science can be', 0.75);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{transform: usePush(d, 1, 1.04)}}>
        <div style={{position: 'absolute', left: 170, top: 170, width: 640, height: 640, transform: 'rotate(-3deg)'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', boxShadow: '0 0 0 14px #F4EEDF, 0 40px 80px rgba(0,0,0,0.6)'}}>
            <SpaceHD />
            <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
              <BlackHoleHD size={460} spin={f} />
            </AbsoluteFill>
          </div>
          <svg width="640" height="640" style={{position: 'absolute', inset: 0}}>
            <path d="M90 90 L550 550 M550 90 L90 550" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - prog(f, bust - 4, 12)} stroke={C.red} strokeWidth="36" strokeLinecap="round" />
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 676, textAlign: 'center', fontFamily: TYPE, fontSize: 32, color: '#E9DDBF'}}>WHAT THEY WERE LOOKING FOR</div>
        </div>
        <div style={{position: 'absolute', left: 990, top: 150, width: 760, background: C.paper, padding: '28px 40px 20px', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', textAlign: 'center', transform: 'rotate(1.5deg)', boxSizing: 'border-box'}}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.1em', borderBottom: `2px solid ${C.ink}`, paddingBottom: 8}}>FINAL RESULT OF THE SEARCH</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 58, color: C.ink, lineHeight: 1.05, marginTop: 12}}>Exploding black holes found:</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 300, color: C.red, lineHeight: 1, transform: `scale(${lerp(1.5, 1, prog(f, 6, 12, out))})`, opacity: prog(f, 6, 8)}}>0</div>
        </div>
        <div style={{position: 'absolute', left: 860, top: 800}}>
          <Stamp text="Total bust" at={bust} size={100} r={-10} />
        </div>
        <div style={{position: 'absolute', left: 230, top: 930}}>
          <Note text="science can be rough" at={rough} size={56} r={2} color="#F2E8D2" />
        </div>
      </AbsoluteFill>
      <Sfx at={bust} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

/* Room for W4 (side view). The router sends one signal; copies bounce off the wall, the fridge and the desk and reach the laptop at different times. */
const ROUTER = [300, 545];
const LAPTOP = [1080, 590];
const ECHOES = [
  {via: null as number[] | null, color: '#1C1814', label: ''},
  {via: [1560, 260], color: C.red, label: 'WALL'},
  {via: [1290, 430], color: '#2E4A7A', label: 'FRIDGE'},
  {via: [690, 588], color: '#2E6B3A', label: 'DESK'},
];

const RoomHD: React.FC<{f: number; start: number}> = ({f, start}) => (
  <svg width="1640" height="800" viewBox="0 0 1640 800">
    <defs>
      <linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#EFE4C8" />
        <stop offset="1" stopColor="#D6C49C" />
      </linearGradient>
      <linearGradient id="rfloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8E6A44" />
        <stop offset="1" stopColor="#5A3E24" />
      </linearGradient>
      <linearGradient id="rfr" x1="0" x2="1">
        <stop offset="0" stopColor="#F7F2E4" />
        <stop offset="1" stopColor="#BFB6A0" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="1640" height="680" fill="url(#rwall)" />
    <rect x="0" y="680" width="1640" height="120" fill="url(#rfloor)" />
    {/* right wall drawn as a thick dark edge */}
    <rect x="1580" y="0" width="60" height="680" fill="#B9A57C" />
    <rect x="1580" y="0" width="8" height="680" fill="#8E7A54" />
    {/* fridge */}
    <rect x="1300" y="260" width="220" height="420" rx="14" fill="url(#rfr)" stroke="#3A3229" strokeWidth="6" />
    <line x1="1300" y1="400" x2="1520" y2="400" stroke="#3A3229" strokeWidth="5" />
    <rect x="1316" y="300" width="10" height="70" rx="5" fill="#6E6656" />
    <rect x="1316" y="430" width="10" height="110" rx="5" fill="#6E6656" />
    {/* small desk on the left (bounce) */}
    <rect x="560" y="700" width="0" height="0" />
    <rect x="560" y="590" width="260" height="20" fill="#6E4A2A" stroke="#3A3229" strokeWidth="4" />
    <rect x="575" y="610" width="16" height="70" fill="#5A3E24" />
    <rect x="790" y="610" width="16" height="70" fill="#5A3E24" />
    {/* laptop desk */}
    <rect x="940" y="620" width="300" height="20" fill="#6E4A2A" stroke="#3A3229" strokeWidth="4" />
    <rect x="955" y="640" width="16" height="40" fill="#5A3E24" />
    <rect x="1210" y="640" width="16" height="40" fill="#5A3E24" />
    <path d="M1030 620 L1130 620 L1150 540 L1050 540 Z" fill="#2A231C" />
    <rect x="1010" y="614" width="150" height="8" fill="#14100C" />
    {/* router on a shelf */}
    <rect x="180" y="575" width="250" height="16" fill="#6E4A2A" />
    <rect x="220" y="525" width="170" height="50" rx="10" fill="#2A231C" />
    <line x1="245" y1="525" x2="230" y2="460" stroke="#2A231C" strokeWidth="8" strokeLinecap="round" />
    <line x1="365" y1="525" x2="380" y2="460" stroke="#2A231C" strokeWidth="8" strokeLinecap="round" />
    {[0, 1, 2].map((k) => <circle key={k} cx={265 + k * 40} cy="550" r="6" fill={(Math.floor(f / 6) + k) % 3 ? '#7CFF9A' : '#2E5A36'} />)}
    {/* the copies of the signal */}
    {ECHOES.map((e, k) => {
      const p = prog(f, start + k * 12, 34);
      const d = e.via ? `M ${ROUTER[0]} ${ROUTER[1]} L ${e.via[0]} ${e.via[1]} L ${LAPTOP[0]} ${LAPTOP[1]}` : `M ${ROUTER[0]} ${ROUTER[1]} L ${LAPTOP[0]} ${LAPTOP[1]}`;
      return (
        <g key={k}>
          <path d={d} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} stroke={e.color} strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {e.via && p > 0.5 ? <circle cx={e.via[0]} cy={e.via[1]} r={14 + Math.min(1, (p - 0.5) * 4) * 40} fill="none" stroke={e.color} strokeWidth="5" opacity={1 - Math.min(1, (p - 0.5) * 2)} /> : null}
        </g>
      );
    })}
  </svg>
);

/** 6 · The 1990s, CSIRO: indoors the signal bounces off walls, desks and the fridge, and arrives jumbled. */
export const W4i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const csiro = useCue('csiro australias', 0.2);
  const bounce = useCue('indoors radio', 0.45);
  const jumb = useCue('all jumbled', 0.62);
  const fam = useCue('sound familiar', 0.75);
  const RX = 140;
  const RY = 230;
  const tagPos = [null, [1490, 210], [1230, 360], [690, 650]] as const;
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{transform: usePush(d, 1, 1.03)}}>
        <AbsoluteFill style={{transform: 'scale(0.88)', transformOrigin: '50% 22%'}}>
        <div style={{position: 'absolute', left: RX, top: RY, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', border: '12px solid #F4EEDF', lineHeight: 0}}>
          <RoomHD f={f} start={bounce} />
        </div>
        {/* labels for the things in the room */}
        <Tag text="ROUTER" at={bounce - 10} f={f} x={RX + 300} y={RY + 420} size={28} />
        <Tag text="LAPTOP" at={bounce - 4} f={f} x={RX + 1090} y={RY + 500} size={28} />
        {ECHOES.map((e, k) => {
          const pos = tagPos[k];
          return pos ? <Tag key={k} text={`bounce: ${e.label}`} at={bounce + k * 12 + 18} f={f} x={RX + pos[0]} y={RY + pos[1]} size={26} dark /> : null;
        })}
        {/* what arrives at the laptop: 4 copies, slightly late, add up to a mess */}
        <div style={{position: 'absolute', left: RX + 40, top: RY + 30, width: 560, background: C.paper, padding: '14px 20px', boxShadow: '0 14px 30px rgba(0,0,0,0.4)', opacity: prog(f, jumb - 6, 10), transform: `rotate(-1deg) scale(${lerp(0.8, 1, prog(f, jumb - 6, 14, out))})`}}>
          <div style={{fontFamily: TYPE, fontSize: 26, color: C.red}}>WHAT THE LAPTOP GETS:</div>
          <div style={{position: 'relative', height: 150}}>
            {ECHOES.map((e, k) => (
              <div key={k} style={{position: 'absolute', left: k * 14, top: 20 + k * 4, opacity: 0.85}}>
                <Wave w={480} h={90} mess={0} freq={4} phase={f / 6 + k * 1.3} color={e.color} sw={4} />
              </div>
            ))}
          </div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 40, color: C.ink}}>4 late copies = <span style={{color: C.red}}>JUMBLED</span></div>
        </div>
        <div style={{position: 'absolute', left: RX + 680, top: RY + 40, opacity: prog(f, fam, 8)}}>
          <Note text="sound familiar?" at={fam} size={64} r={-3} />
          <div style={{fontFamily: OLD_I, fontSize: 34, color: C.ink, marginTop: 6}}>smeared, just like the black hole blip</div>
        </div>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: 0, right: 0, top: 40, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: C.paper, padding: '10px 34px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)', transform: 'rotate(-1deg)', textAlign: 'center'}}>
            <div style={{fontFamily: TYPE, fontSize: 28, color: C.red}}>THE 1990s</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 54, color: C.ink, lineHeight: 1.1}}>
              <Typed text="CSIRO · Australia's national science agency" from={csiro} cps={1.8} caret={false} />
            </div>
          </div>
        </div>
      </AbsoluteFill>
      {ECHOES.map((_, k) => (
        <Sfx key={k} at={bounce + k * 12 + 30} file="tick" volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};
