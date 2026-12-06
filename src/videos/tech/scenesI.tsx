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

/** 3 · The 1970s: a big radio telescope at night listens for exploding mini black holes. */
export const W1i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tiny = useCue('tiny black holes', 0.45);
  const blip = useCue('faint radio blip', 0.8);
  const s = interpolate(f, [0, tiny, d], [1.0, 1.08, 1.16]);
  const tx = interpolate(f, [0, tiny, d], [0, 40, 80]);
  const bhIn = prog(f, tiny - 6, 20, out);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${s}) translateX(${tx}px)`, transformOrigin: '40% 60%'}}>
        <TelescopeScene w={1920} h={1080} tilt={interpolate(f, [0, d], [-24, -16])} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 1220, top: 140, opacity: bhIn, transform: `scale(${lerp(0.3, 1, bhIn)})`}}>
        <BlackHoleHD size={460} spin={f * 2} burst={f > blip ? prog(f, blip, 26) : 0} />
        <Note text="smaller than an atom!" at={tiny + 20} size={58} r={-6} color="#F4D9A0" style={{position: 'absolute', left: 0, top: 440}} />
      </div>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <path d="M1400 360 C 1200 260, 900 300, 720 360" pathLength={1} strokeDasharray="0.03 0.02" strokeDashoffset={-f * 0.012} stroke="#F4D9A0" strokeWidth="7" fill="none" opacity={prog(f, blip, 10) * (0.6 + 0.4 * Math.sin(f / 3))} />
      </svg>
      <div style={{position: 'absolute', left: 90, top: 80, background: C.paper, padding: '10px 26px', fontFamily: TYPE, fontSize: 44, color: C.ink, transform: 'rotate(-2deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
        <Typed text="THE NETHERLANDS · 1970s" from={4} cps={1.2} />
      </div>
      <Sfx at={blip} file="tick" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 4 · The faint signal comes in smeared; fast Fourier transforms clean it up (on an old oscilloscope). */
export const W2i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const math = useCue('heavy math', 0.4);
  const un = useCue('a way to unscramble', 0.75);
  const clean = prog(f, un, 30, Easing.inOut(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 0, y: 20, s: 0.86},
    {f: math, x: 0, y: 20, s: 0.8},
    {f: d, x: 0, y: 20, s: 0.84},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-80} y={40} r={-1}>
          <Scope w={1300} label={clean > 0.5 ? 'CLEAR' : 'NOISY'}>
            <Wave w={860} h={360} mess={1 - clean} seed={`sc${Math.floor(f / 3)}`} freq={7} sw={7} color="#9CFFB8" phase={f / 4} />
          </Scope>
        </At>
        <At x={0} y={-480}>
          <div style={{opacity: prog(f, math, 10), background: C.paper, padding: '12px 36px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)', transform: 'rotate(-1.5deg)', textAlign: 'center'}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink}}>
              <Typed text="FAST FOURIER TRANSFORM" from={math} cps={1.4} />
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 40, color: C.faded}}>X(k) = Σ x(n) · e<sup>−2πi·kn/N</sup></div>
          </div>
        </At>
        <At x={520} y={430}>
          <Note text="= the un-scrambler" at={un} size={70} r={-3} color="#F2E8D2" />
        </At>
      </Stage>
      <Sfx at={un + 10} file="whoosh" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 5 · Result: zero. The black hole gets crossed out. */
export const W3i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bust = useCue('total bust', 0.45);
  const rough = useCue('science can be', 0.75);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: bust, x: 0, y: 0, s: 0.93},
    {f: d, x: 0, y: 0, s: 0.96},
  ]);
  const n = Math.max(0, 9 - Math.floor(f / 3));
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-430} y={20} r={-3}>
          <div style={{position: 'relative', width: 700, height: 700}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', boxShadow: '0 0 0 16px #F4EEDF, 0 40px 80px rgba(0,0,0,0.6)'}}>
              <SpaceHD />
              <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', filter: `grayscale(${prog(f, bust, 12)})`}}>
                <BlackHoleHD size={560} spin={f} />
              </AbsoluteFill>
            </div>
            <svg width="700" height="700" style={{position: 'absolute', inset: 0}}>
              <path d="M90 90 L610 610 M610 90 L90 610" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - prog(f, bust - 4, 12)} stroke={C.red} strokeWidth="40" strokeLinecap="round" />
            </svg>
          </div>
        </At>
        <At x={470} y={-20} r={2}>
          <div style={{position: 'relative', background: C.paper, width: 680, padding: '30px 40px 170px', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', textAlign: 'center'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.1em', borderBottom: `2px solid ${C.ink}`, paddingBottom: 8}}>FINAL RESULT</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink, lineHeight: 1.05, marginTop: 10}}>Exploding black holes detected:</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 260, color: n === 0 ? C.red : C.ink, lineHeight: 1}}>{n}</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center'}}>
              <Stamp text="Total bust" at={bust} size={84} r={-6} />
            </div>
          </div>
        </At>
        <At x={420} y={430}>
          <Note text="science can be rough" at={rough} size={60} r={3} color="#F2E8D2" />
        </At>
      </Stage>
      <Sfx at={bust} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

/** Cut-away room: shaded fridge, desk, wall, router. */
const Room: React.FC<{p: number; f: number}> = ({p, f}) => {
  const pts = [
    [330, 560], // router
    [760, 190], // bounces off the wall
    [1240, 330], // ...off the fridge
    [1200, 640], // ...off the desk
    [1035, 595], // arrives at the laptop
  ];
  const d = 'M' + pts.map((q) => q.join(' ')).join(' L');
  return (
    <svg width="1800" height="960" viewBox="0 0 1800 960">
      <defs>
        <linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9DDBF" />
          <stop offset="1" stopColor="#CDBB92" />
        </linearGradient>
        <linearGradient id="rfloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E6A44" />
          <stop offset="1" stopColor="#5A3E24" />
        </linearGradient>
        <linearGradient id="rfr" x1="0" x2="1">
          <stop offset="0" stopColor="#F7F2E4" />
          <stop offset="1" stopColor="#BFB6A0" />
        </linearGradient>
        <pattern id="rpaper" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M30 0 L30 60" stroke="#B7A57C" strokeWidth="2" opacity="0.5" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1800" height="800" fill="url(#rwall)" />
      <rect x="0" y="0" width="1800" height="800" fill="url(#rpaper)" />
      <rect x="0" y="800" width="1800" height="160" fill="url(#rfloor)" />
      {new Array(9).fill(0).map((_, i) => <line key={i} x1={i * 220} y1="800" x2={i * 220 - 80} y2="960" stroke="#3E2A16" strokeWidth="3" opacity="0.5" />)}
      {/* window */}
      <rect x="120" y="120" width="300" height="240" fill="#7FA3B8" stroke="#3A3229" strokeWidth="12" />
      <line x1="270" y1="120" x2="270" y2="360" stroke="#3A3229" strokeWidth="8" />
      {/* inner wall */}
      <rect x="720" y="160" width="80" height="640" fill="#B9A57C" stroke="#3A3229" strokeWidth="6" />
      {/* fridge */}
      <rect x="1240" y="220" width="260" height="580" rx="16" fill="url(#rfr)" stroke="#3A3229" strokeWidth="7" />
      <line x1="1240" y1="420" x2="1500" y2="420" stroke="#3A3229" strokeWidth="5" />
      <rect x="1460" y="280" width="12" height="100" rx="6" fill="#6E6656" />
      <rect x="1460" y="460" width="12" height="140" rx="6" fill="#6E6656" />
      {/* desk with laptop */}
      <rect x="920" y="640" width="380" height="24" fill="#6E4A2A" stroke="#3A3229" strokeWidth="5" />
      <rect x="940" y="664" width="20" height="136" fill="#5A3E24" />
      <rect x="1260" y="664" width="20" height="136" fill="#5A3E24" />
      <rect x="1060" y="560" width="160" height="80" rx="6" fill="#2A231C" transform="skewX(-10)" />
      {/* router on shelf */}
      <rect x="200" y="600" width="260" height="20" fill="#6E4A2A" />
      <rect x="240" y="550" width="180" height="50" rx="10" fill="#2A231C" stroke="#14100C" strokeWidth="4" />
      <line x1="270" y1="550" x2="250" y2="480" stroke="#2A231C" strokeWidth="8" strokeLinecap="round" />
      <line x1="390" y1="550" x2="410" y2="480" stroke="#2A231C" strokeWidth="8" strokeLinecap="round" />
      {[0, 1, 2].map((k) => <circle key={k} cx={290 + k * 40} cy="575" r="6" fill={(Math.floor(f / 6) + k) % 3 ? '#7CFF9A' : '#2E5A36'} />)}
      {/* bouncing signal */}
      <path d={d} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} stroke={C.red} strokeWidth="12" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {pts.slice(1, 4).map((q, k) => {
        const at = (k + 1) / 4;
        if (p < at) return null;
        const t = Math.min(1, (p - at) * 5);
        return <circle key={k} cx={q[0]} cy={q[1]} r={20 + t * 60} fill="none" stroke={C.red} strokeWidth="6" opacity={1 - t} />;
      })}
      {/* arrival at the laptop: it lands, but jumbled */}
      {p >= 1 ? (
        <g>
          <circle cx="1035" cy="595" r={30 + ((f % 20) / 20) * 50} fill="none" stroke={C.red} strokeWidth="6" opacity={1 - (f % 20) / 20} />
          <g transform="translate(900 440)">
            <rect x="0" y="0" width="270" height="90" rx="10" fill="#F4EEDF" stroke="#3A3229" strokeWidth="4" />
            <path d={new Array(27).fill(0).map((_, i) => `${i ? 'L' : 'M'} ${12 + i * 9.4} ${45 + Math.sin(i * 1.7 + f / 3) * 22 + Math.cos(i * 3.1 + f / 2) * 12}`).join(' ')} fill="none" stroke={C.red} strokeWidth="4" />
          </g>
          <path d="M1035 530 L1035 552" stroke="#3A3229" strokeWidth="4" />
        </g>
      ) : null}
    </svg>
  );
};

/** 6 · The 1990s: CSIRO; indoors, radio bounces off walls, desks, the fridge. */
export const W4i: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const csiro = useCue('csiro australias', 0.2);
  const bounce = useCue('indoors radio', 0.45);
  const fam = useCue('sound familiar', 0.75);
  const p = Math.min(1, Math.max(0, f - bounce) / 60);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.84},
    {f: d, x: 0, y: 0, s: 0.88},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={60}>
          <div style={{boxShadow: '0 40px 90px rgba(0,0,0,0.6)', border: '14px solid #F4EEDF'}}>
            <Room p={p} f={f} />
          </div>
        </At>
        <At x={0} y={-450}>
          <div style={{background: C.paper, padding: '12px 34px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)', transform: 'rotate(-1deg)', textAlign: 'center'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.red}}>THE 1990s</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink}}>
              <Typed text="CSIRO · Australia's national science agency" from={csiro} cps={1.8} caret={false} />
            </div>
          </div>
        </At>
        <At x={-560} y={380}>
          <Note text="sound familiar?" at={fam} size={70} r={-5} />
        </At>
      </Stage>
      {[0.2, 0.4, 0.6, 0.8].map((k) => (
        <Sfx key={k} at={bounce + k * 60} file="tick" volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};
