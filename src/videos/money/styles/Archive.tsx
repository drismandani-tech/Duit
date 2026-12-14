import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadOld} from '@remotion/google-fonts/OldStandardTT';
import {loadFont as loadType} from '@remotion/google-fonts/SpecialElite';
import {BillFace} from '../pro/Bill3D';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: DISPLAY} = loadPlayfair('normal', {weights: ['700', '900'], subsets: ['latin']});
const {fontFamily: OLD} = loadOld('normal', {weights: ['400', '700'], subsets: ['latin']});
const {fontFamily: TYPE} = loadType('normal', {weights: ['400'], subsets: ['latin']});

const C = {
  desk: '#2A211A',
  paper: '#ECE2CA',
  paper2: '#E2D5B6',
  ink: '#1C1814',
  faded: '#5C5246',
  red: '#A8261C',
  manila: '#D9B77A',
};

const SEPIA = 'grayscale(1) sepia(0.55) contrast(1.15) brightness(0.95)';
const ease = Easing.bezier(0.45, 0, 0.2, 1);

/** Slow documentary camera: eases between framing keyframes. */
const useCam = (keys: {f: number; x: number; y: number; s: number; r?: number}[]) => {
  const f = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const o = {...cl, easing: ease};
  return {
    x: interpolate(f, fs, keys.map((k) => k.x), o),
    y: interpolate(f, fs, keys.map((k) => k.y), o),
    s: interpolate(f, fs, keys.map((k) => k.s), o),
    r: interpolate(f, fs, keys.map((k) => k.r ?? 0), o),
  };
};

const Grain: React.FC<{id: string; opacity?: number}> = ({id, opacity = 0.5}) => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity}}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 6} />
        <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 0.6 0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
};

/** Grey bars standing in for unreadable newspaper text. */
const Lines: React.FC<{n: number; w: number; seed: string; gap?: number}> = ({n, w, seed, gap = 22}) => (
  <div>
    {new Array(n).fill(0).map((_, i) => (
      <div key={i} style={{height: 9, marginBottom: gap - 9, width: i === n - 1 ? w * 0.6 : w * (0.9 + random(`${seed}${i}`) * 0.1), background: C.faded, opacity: 0.32, borderRadius: 2}} />
    ))}
  </div>
);

/** Typewriter reveal. */
const Typed: React.FC<{text: string; from: number; cps?: number; style?: React.CSSProperties}> = ({text, from, cps = 1.2, style}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - from) * cps));
  const caret = f >= from && n < text.length && Math.floor(f / 6) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      <span style={{opacity: caret ? 1 : 0}}>▌</span>
    </span>
  );
};

/** Red pencil underline / circle. */
const Pencil: React.FC<{d: string; t: number; w: number; h: number; style?: React.CSSProperties}> = ({d, t, w, h, style}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', overflow: 'visible', ...style}}>
    <path d={d} pathLength={1} stroke={C.red} strokeWidth="7" fill="none" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - t} opacity="0.85" />
  </svg>
);

/* ---------------- Scene A: the front page ---------------- */
const NEWS_W = 1500;
const NEWS_H = 2000;

const FrontPage: React.FC = () => {
  const f = useCurrentFrame();
  const bars = interpolate(f, [170, 215], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const under = interpolate(f, [T.again + 6, T.again + 26], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const circle = interpolate(f, [222, 246], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  return (
    <div style={{position: 'absolute', width: NEWS_W, height: NEWS_H, background: C.paper, boxShadow: '0 40px 120px rgba(0,0,0,0.6)', padding: '60px 80px', boxSizing: 'border-box', overflow: 'hidden'}}>
      {/* fold crease + age */}
      <div style={{position: 'absolute', left: 0, right: 0, top: NEWS_H / 2 - 2, height: 4, background: 'linear-gradient(rgba(0,0,0,0.12), rgba(255,255,255,0.25))'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, transparent 50%, rgba(120,85,30,0.35) 100%)'}} />
      {/* masthead */}
      <div style={{textAlign: 'center', borderBottom: `4px double ${C.ink}`, paddingBottom: 18}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, letterSpacing: '-0.01em', lineHeight: 1}}>The Wallet Gazette</div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: OLD, fontSize: 26, color: C.faded, marginTop: 14, borderTop: `2px solid ${C.ink}`, paddingTop: 10}}>
          <span>VOL. I · NO. 1</span>
          <span>FEDERAL RESERVE FIGURES, END OF 2025</span>
          <span>PRICE: ONE PENNY*</span>
        </div>
      </div>
      {/* headline */}
      <div style={{position: 'relative', textAlign: 'center', marginTop: 40}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 132, lineHeight: 0.98, color: C.ink, textTransform: 'uppercase'}}>
          Hundreds
          <br />
          Outnumber Ones
        </div>
        <Pencil w={1100} h={40} t={under} style={{left: 140, top: 268}} d="M10 20 C 300 6, 700 34, 1090 14" />
        <div style={{fontFamily: OLD, fontStyle: 'italic', fontSize: 40, color: C.faded, marginTop: 22}}>The bill you almost never touch is the one America has the most of.</div>
      </div>
      {/* columns */}
      <div style={{display: 'flex', gap: 50, marginTop: 50, borderTop: `2px solid ${C.ink}`, paddingTop: 34}}>
        <div style={{width: 380}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 34, color: C.ink, marginBottom: 14}}>Franklin Pulls Ahead</div>
          <Lines n={22} w={380} seed="c1" />
        </div>
        {/* chart */}
        <div style={{flex: 1, border: `2px solid ${C.ink}`, padding: 28, position: 'relative'}}>
          <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 30, color: C.ink, textAlign: 'center', letterSpacing: '0.08em'}}>NOTES IN CIRCULATION</div>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 90, height: 420, marginTop: 20, borderBottom: `3px solid ${C.ink}`}}>
            {[
              {v: 19.9, l: '$100'},
              {v: 15.2, l: '$1'},
            ].map((b, i) => (
              <div key={i} style={{textAlign: 'center', position: 'relative'}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: i === 0 ? C.red : C.ink}}>{(b.v * bars).toFixed(1)}B</div>
                <div
                  style={{
                    width: 170,
                    height: (b.v / 19.9) * 300 * bars,
                    border: `3px solid ${C.ink}`,
                    borderBottom: 'none',
                    background: `repeating-linear-gradient(45deg, ${C.ink} 0 3px, transparent 3px ${i === 0 ? 9 : 14}px)`,
                  }}
                />
                {i === 0 ? <Pencil w={280} h={170} t={circle} style={{left: -55, top: -40}} d="M40 90 C 20 20, 250 0, 260 70 C 270 140, 80 160, 30 110 C 10 80, 60 40, 120 30" /> : null}
              </div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 90, marginTop: 12}}>
            {['$100 NOTES', '$1 NOTES'].map((l) => (
              <div key={l} style={{width: 170, textAlign: 'center', fontFamily: TYPE, fontSize: 24, color: C.ink}}>
                {l}
              </div>
            ))}
          </div>
          <div style={{fontFamily: OLD, fontStyle: 'italic', fontSize: 22, color: C.faded, marginTop: 16, textAlign: 'center'}}>Source: Federal Reserve, end of 2025</div>
        </div>
      </div>
      {/* engraved bill "photograph" */}
      <div style={{display: 'flex', gap: 50, marginTop: 50, alignItems: 'flex-start'}}>
        <div style={{width: 700}}>
          <div style={{width: 700, height: 296, filter: SEPIA, border: `2px solid ${C.ink}`}}>
            <BillFace value="100" id="arch100" />
          </div>
          <div style={{fontFamily: OLD, fontStyle: 'italic', fontSize: 24, color: C.faded, marginTop: 10}}>Illustration. The rarely-seen hundred, in its natural habitat: a safe.</div>
        </div>
        <Lines n={14} w={530} seed="c3" />
      </div>
      <Grain id="newsgrain" opacity={0.55} />
    </div>
  );
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  // classic spinning-newspaper entrance, then a slow documentary pan
  const spin = interpolate(f, [0, 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const cam = useCam([
    {f: 22, x: 0, y: 260, s: 0.8},
    {f: 150, x: 0, y: 240, s: 0.95},
    {f: 175, x: -150, y: -260, s: 0.85},
    {f: 266, x: -170, y: -330, s: 0.95},
  ]);
  const out = interpolate(f, [T.weird - 10, T.weird + 4], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          transform: `translate(${cam.x - out * 300}px, ${cam.y + out * 1600}px) scale(${cam.s * lerp(0.05, 1, spin)}) rotate(${lerp(-720, -1.5, spin) + out * 12}deg)`,
          width: NEWS_W,
          height: NEWS_H,
          position: 'relative',
        }}
      >
        <FrontPage />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene B: the case file ---------------- */
const FILES = [
  {tag: 'EXHIBIT A', title: 'Not really paper.', note: '75% cotton, 25% linen', x: -470, y: -230, r: -2.5, from: T.paper},
  {tag: 'EXHIBIT B', title: 'Has a life expectancy.', note: 'some die younger than others', x: 470, y: -250, r: 2, from: T.life},
  {tag: 'EXHIBIT C', title: 'Illegal to own.', note: 'the $100,000 note', x: -460, y: 290, r: 1.5, from: T.gold},
  {tag: 'EXHIBIT D', title: 'Cost 4x its value.', note: 'retired, 2025', x: 480, y: 270, r: -2, from: T.coin},
];

const Exhibit: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  if (i === 0)
    return (
      <svg width="300" height="200" viewBox="0 0 300 200">
        {new Array(20).fill(0).map((_, k) => (
          <line key={k} x1="0" x2="300" y1={k * 10 + 5} y2={k * 10 + 5} stroke={C.ink} strokeWidth={k % 2 ? 2 : 4} opacity="0.7" />
        ))}
        {new Array(30).fill(0).map((_, k) => (
          <line key={`v${k}`} x1={k * 10 + 5} x2={k * 10 + 5} y1="0" y2="200" stroke={C.paper} strokeWidth="3" strokeDasharray="6 4" opacity="0.8" />
        ))}
        <path d="M0 70 C 100 30, 180 120, 300 60" stroke={C.red} strokeWidth="4" fill="none" />
      </svg>
    );
  if (i === 1) {
    const ang = (f - T.life) * 4;
    return (
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="86" fill={C.paper} stroke={C.ink} strokeWidth="5" />
        {new Array(12).fill(0).map((_, k) => (
          <line key={k} x1="100" y1="22" x2="100" y2="36" stroke={C.ink} strokeWidth="4" transform={`rotate(${k * 30} 100 100)`} />
        ))}
        <line x1="100" y1="100" x2="100" y2="40" stroke={C.ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${ang} 100 100)`} />
        <line x1="100" y1="100" x2="100" y2="60" stroke={C.red} strokeWidth="6" strokeLinecap="round" transform={`rotate(${ang / 12} 100 100)`} />
      </svg>
    );
  }
  if (i === 2)
    return (
      <div style={{width: 330, height: 140, filter: SEPIA}}>
        <BillFace value="100,000" tone="gold" id="archgold" />
      </div>
    );
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" style={{filter: SEPIA}}>
      <circle cx="100" cy="100" r="86" fill="#B56A35" stroke="#4A2410" strokeWidth="5" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="#4A2410" strokeWidth="2" strokeDasharray="3 5" />
      <text x="100" y="124" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="66" fill="#4A2410">
        1¢
      </text>
    </svg>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const active = topicAt(f);
  const enter = interpolate(f, [T.weird - 6, T.weird + 16], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  // camera visits each exhibit as it is mentioned
  const k = (i: number) => FILES[i];
  const cam = useCam([
    {f: T.weird, x: 0, y: 0, s: 0.62},
    {f: T.paper - 6, x: 0, y: 0, s: 0.66},
    {f: T.paper + 14, x: -k(0).x * 0.55, y: -k(0).y * 0.55, s: 0.9},
    {f: T.life - 4, x: -k(0).x * 0.6, y: -k(0).y * 0.6, s: 0.92},
    {f: T.life + 16, x: -k(1).x * 0.55, y: -k(1).y * 0.55, s: 0.9},
    {f: T.gold - 4, x: -k(1).x * 0.6, y: -k(1).y * 0.6, s: 0.92},
    {f: T.gold + 16, x: -k(2).x * 0.55, y: -k(2).y * 0.55, s: 0.9},
    {f: T.coin - 4, x: -k(2).x * 0.6, y: -k(2).y * 0.6, s: 0.92},
    {f: T.coin + 16, x: -k(3).x * 0.55, y: -k(3).y * 0.55, s: 0.9},
    {f: T.end, x: -k(3).x * 0.6, y: -k(3).y * 0.6, s: 0.94},
  ]);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translateY(${lerp(1200, 0, enter)}px)`}}>
      <div style={{transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`, position: 'relative', width: 0, height: 0}}>
        {/* manila folder */}
        <div style={{position: 'absolute', left: -1100, top: -720, width: 2200, height: 1440, background: C.manila, borderRadius: 18, boxShadow: '0 40px 140px rgba(0,0,0,0.7)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 80, top: 50, fontFamily: TYPE, fontSize: 54, color: C.ink, opacity: 0.85}}>CASE FILE: THE CONTENTS OF YOUR WALLET</div>
          <div style={{position: 'absolute', right: 80, top: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.red, border: `6px solid ${C.red}`, padding: '0 22px', transform: 'rotate(4deg)', opacity: 0.8}}>
            CLASSIFIED... ISH
          </div>
          <Grain id="folder" opacity={0.45} />
        </div>
        {FILES.map((c, i) => {
          const t = interpolate(f, [c.from - 6, c.from + 10], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
          const on = active === i;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x,
                top: c.y,
                width: 820,
                height: 470,
                transform: `translate(-50%,-50%) rotate(${c.r}deg) translateY(${lerp(-80, 0, t)}px)`,
                opacity: lerp(0.0, 1, t),
                background: C.paper,
                boxShadow: on ? '0 30px 80px rgba(0,0,0,0.55)' : '0 14px 40px rgba(0,0,0,0.35)',
                padding: '34px 44px',
                boxSizing: 'border-box',
                display: 'flex',
                gap: 34,
                alignItems: 'center',
              }}
            >
              <div style={{position: 'absolute', left: 0, right: 0, top: 92, height: 2, background: C.red, opacity: 0.35}} />
              <div style={{position: 'absolute', top: 30, left: 44, fontFamily: TYPE, fontSize: 32, color: C.red}}>{c.tag}</div>
              <div style={{marginTop: 60, width: 330, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.paper2, border: `2px solid ${C.faded}`}}>
                <Exhibit i={i} />
              </div>
              <div style={{marginTop: 60, flex: 1}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, lineHeight: 1.02, color: C.ink}}>
                  <Typed text={c.title} from={c.from + 4} cps={1.4} />
                </div>
                <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, marginTop: 20}}>
                  <Typed text={c.note} from={c.from + 30} cps={1.6} />
                </div>
              </div>
              <Grain id={`card${i}`} opacity={0.35} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ArchiveCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 54, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(20,16,12,0.82)', padding: '10px 30px', fontFamily: OLD, fontWeight: 700, fontSize: 42, color: '#F2E8D2', whiteSpace: 'pre', borderTop: `2px solid ${C.red}`}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? '#FFB199' : ms >= t.fromMs ? '#F2E8D2' : 'rgba(242,232,210,0.5)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Old projector feel on top of everything: flicker, vignette, dust. */
const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.04 + random(`fl${f}`) * 0.04;
  return (
    <>
      <AbsoluteFill style={{background: `rgba(30,18,6,${flick})`, pointerEvents: 'none'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,0.85)', pointerEvents: 'none'}} />
      {new Array(6).fill(0).map((_, i) => {
        const show = random(`d${i}${Math.floor(f / 3)}`) > 0.6;
        if (!show) return null;
        return <div key={i} style={{position: 'absolute', left: random(`dx${i}${f}`) * 1920, top: random(`dy${i}${f}`) * 1080, width: 3, height: 3 + random(`dh${i}${f}`) * 40, background: 'rgba(240,230,210,0.35)', borderRadius: 2}} />;
      })}
    </>
  );
};

export const StyleArchive: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #3A2E24, ${C.desk} 70%)`, overflow: 'hidden'}}>
      <Grain id="desk" opacity={0.6} />
      {f < T.weird + 6 ? <SceneA /> : null}
      {f >= T.weird - 8 ? <SceneB /> : null}
      <FilmLook />
      <ArchiveCaptions />
      <SampleAudio
        sfx={[
          {at: 0, file: 'whoosh', volume: 0.4},
          {at: 20, file: 'thud', volume: 0.5},
          {at: T.again + 6, file: 'tick', volume: 0.3},
          {at: T.weird, file: 'whoosh', volume: 0.35},
          {at: T.paper, file: 'thud', volume: 0.35},
          {at: T.life, file: 'thud', volume: 0.35},
          {at: T.gold, file: 'thud', volume: 0.35},
          {at: T.coin, file: 'thud', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
