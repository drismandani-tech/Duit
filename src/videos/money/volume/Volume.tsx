/**
 * "Cartoon with volume" samples: the Dossier case-file look, made rounder and deeper,
 * cut together with the archive (newspaper) version's scene transitions.
 * Three readings of "more volume":
 *  - soft:  soft-shaded cartoon (gradients, rim light, soft shadows, squash & stretch)
 *  - paper: layered paper cut-outs in 2.5D (thick edges, cast shadows, tilting camera)
 *  - puffy: inflated toy / 3D-sticker look (glossy, chubby, extruded type)
 * All code original; style grammar inspired by the Lemo-Opuscar library.
 */
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BeatWrap, Trans} from '../archive/frame';
import {SampleAudio, T, cl, lerp, roll, useCaptionPage} from '../styles/common';
import {BLACK, C, FAT, HAND, MONO, SLAB} from '../dossier/kit';

type V = 'soft' | 'paper' | 'puffy';
type VM = V | 'mix';
type Part = 'ground' | 'card' | 'text' | 'bill' | 'num' | 'stamp' | 'icon' | 'mono' | 'wallet' | 'caption';
/** The combined look: paper-cut sets and cards, puffy toy objects and type, soft shading and bounce on top. */
const MIX: Record<Part, V> = {ground: 'paper', card: 'paper', text: 'puffy', bill: 'puffy', num: 'puffy', stamp: 'paper', icon: 'puffy', mono: 'soft', wallet: 'puffy', caption: 'soft'};
const VCtx = createContext<VM>('soft');
const useV = (part: Part): V => {
  const v = useContext(VCtx);
  return v === 'mix' ? MIX[part] : v;
};
const useMix = () => useContext(VCtx) === 'mix';

/* ---------------- motion ---------------- */

/** Spring drop-in with squash on landing and stretch while falling. */
const useBounce = (at: number, height = 500) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return {on: false, y: -height, sx: 1, sy: 1};
  const s = spring({frame: f - at, fps, config: {damping: 8, mass: 0.7, stiffness: 120}});
  const k = Math.max(0, s - 1) * 2.2;
  const stretch = s < 1 ? (1 - s) * 0.25 : 0;
  return {on: true, y: (1 - Math.min(1, s)) * -height, sx: 1 + k - stretch * 0.5, sy: 1 - k + stretch};
};
const Bounce: React.FC<{at: number; x: number; y: number; children: React.ReactNode; h?: number; rot?: number; origin?: string}> = ({at, x, y, children, h = 500, rot = 0, origin = 'bottom center'}) => {
  const b = useBounce(at, h);
  if (!b.on) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateY(${b.y}px) rotate(${rot}deg) scale(${b.sx}, ${b.sy})`, transformOrigin: origin}}>
      {children}
    </div>
  );
};

/** Idle breathing (keeps characters alive). */
const useBreath = (seed = 0) => {
  const f = useCurrentFrame();
  return {s: 1 + Math.sin(f / 13 + seed) * 0.02, r: Math.sin(f / 23 + seed) * 1.2, y: Math.sin(f / 17 + seed) * 6};
};

/** Slow camera drift for parallax. */
const useCam = () => {
  const f = useCurrentFrame();
  return {x: Math.sin(f / 90) * 16, y: Math.cos(f / 110) * 9};
};
const Layer: React.FC<{depth: number; children: React.ReactNode}> = ({depth, children}) => {
  const c = useCam();
  return <AbsoluteFill style={{transform: `translate(${c.x * depth}px, ${c.y * depth}px)`}}>{children}</AbsoluteFill>;
};

/* ---------------- look per variant ---------------- */

const shadow = (v: V, d: number) =>
  v === 'soft' ? `drop-shadow(0 ${d}px ${d * 1.4}px rgba(29,39,71,0.32))` : v === 'paper' ? `drop-shadow(${d * 0.35}px ${d}px ${d * 0.5}px rgba(50,30,10,0.45))` : `drop-shadow(0 ${d * 1.2}px ${d * 1.8}px rgba(90,40,60,0.3))`;

const Ground: React.FC = () => {
  const v = useV('ground');
  const f = useCurrentFrame();
  if (v === 'puffy') {
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 80% at 50% 30%, #FFF3DA 0%, #FBD9B5 55%, #F2B9A0 100%)'}}>
        <Layer depth={0.4}>
          {new Array(9).fill(0).map((_, i) => {
            const x = random(`px${i}`) * 1920;
            const y = random(`py${i}`) * 1080;
            const r = 40 + random(`pr${i}`) * 90;
            return <div key={i} style={{position: 'absolute', left: x, top: y + Math.sin(f / 30 + i) * 12, width: r, height: r, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff, ${[C.hi, C.blush, C.bill][i % 3]} 55%, rgba(0,0,0,0) 72%)`, opacity: 0.45, filter: 'blur(2px)'}} />;
          })}
        </Layer>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 40% at 50% 105%, rgba(200,110,90,0.35), transparent 70%)'}} />
      </AbsoluteFill>
    );
  }
  const mix = useMix();
  if (v === 'paper') {
    return (
      <AbsoluteFill style={{background: mix ? '#F1E2C2' : '#E9D7B2'}}>
        {mix ? (
          <Layer depth={0.2}>
            {[
              {x: 380, y: 760, r: 560, c: 'rgba(255,197,49,0.45)'},
              {x: 1600, y: 250, r: 480, c: 'rgba(242,85,127,0.3)'},
            ].map((b, i) => (
              <div key={i} style={{position: 'absolute', left: b.x - b.r, top: b.y - b.r, width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${b.c}, transparent 70%)`}} />
            ))}
            <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.3}}>
              <defs>
                <pattern id="mdots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
                  <circle cx="11" cy="11" r="3" fill={C.over} />
                </pattern>
              </defs>
              <rect width="1920" height="1080" fill="url(#mdots)" />
            </svg>
          </Layer>
        ) : null}
        <Layer depth={0.3}>
          {[
            {c: '#F1E2C2', d: 'M-50 700 C300 620 600 760 960 690 C1300 620 1600 740 1980 660 V1140 H-50 Z'},
            {c: '#F7B9C9', d: 'M1300 -40 C1500 60 1700 40 1980 120 V-40 Z'},
            {c: '#FFD56A', d: 'M-40 -40 H520 C460 80 300 160 -40 140 Z'},
          ].map((p, i) => (
            <svg key={i} width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 10px rgba(60,40,10,0.35))'}}>
              <path d={p.d} fill={p.c} />
            </svg>
          ))}
        </Layer>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.5}}>
          <filter id="pfib">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="5" />
            <feColorMatrix values="0 0 0 0 0.75  0 0 0 0 0.65  0 0 0 0 0.5  0 0 0 0.35 0" />
          </filter>
          <rect width="1920" height="1080" filter="url(#pfib)" />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Layer depth={0.35}>
        {[
          {x: 380, y: 760, r: 520, c: 'rgba(255,197,49,0.45)'},
          {x: 1600, y: 250, r: 460, c: 'rgba(242,85,127,0.25)'},
          {x: 1200, y: 900, r: 380, c: 'rgba(62,107,214,0.18)'},
        ].map((b, i) => (
          <div key={i} style={{position: 'absolute', left: b.x - b.r, top: b.y - b.r, width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${b.c}, transparent 70%)`}} />
        ))}
      </Layer>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.35}}>
        <defs>
          <pattern id="sdots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
            <circle cx="11" cy="11" r="3" fill={C.over} />
          </pattern>
          <radialGradient id="sfade">
            <stop offset="55%" stopColor="#000" />
            <stop offset="100%" stopColor="#fff" />
          </radialGradient>
          <mask id="smask">
            <rect width="1920" height="1080" fill="url(#sfade)" />
          </mask>
        </defs>
        <rect width="1920" height="1080" fill="url(#sdots)" mask="url(#smask)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Card / exhibit panel. */
const Card: React.FC<{w: number; h?: number; children: React.ReactNode; label?: string; tone?: string}> = ({w, h, children, label, tone}) => {
  const v = useV('card');
  const base: React.CSSProperties = {position: 'relative', width: w, height: h, boxSizing: 'border-box', padding: '20px 26px 24px'};
  const style: React.CSSProperties =
    v === 'soft'
      ? {...base, background: `linear-gradient(180deg, #FFFBEF, ${tone ?? '#F3E3C0'})`, border: `6px solid ${C.ink}`, borderRadius: 28, boxShadow: `inset 0 6px 0 rgba(255,255,255,0.8), inset 0 -10px 0 rgba(29,39,71,0.08), 9px 9px 0 ${C.over}, 0 26px 40px rgba(29,39,71,0.28)`}
      : v === 'paper'
        ? {...base, background: tone ?? C.card, borderRadius: 6, boxShadow: '0 2px 0 #DCCAA3, 0 4px 0 #D0BC93, 0 6px 0 #C5AF86, 0 8px 0 #B9A27A, 0 10px 0 #AD956E, 14px 34px 34px rgba(60,40,10,0.4)'}
        : {...base, background: `radial-gradient(circle at 30% 18%, #FFFFFF, ${tone ?? '#FDEBC8'} 55%, #EDC690)`, borderRadius: 56, boxShadow: 'inset 0 -16px 26px rgba(170,100,40,0.35), inset 0 12px 20px rgba(255,255,255,0.95), 0 30px 46px rgba(110,50,40,0.3)'};
  return (
    <div style={style}>
      {label ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: v === 'puffy' ? '#9A5B3A' : C.ink, marginBottom: 6, letterSpacing: 1}}>{label}</div> : null}
      {children}
    </div>
  );
};

/** Big headline, letter by letter. */
const Headline: React.FC<{text: string; at: number; x: number; y: number; size: number; hi?: string[]; center?: boolean}> = ({text, at, x, y, size, hi = [], center}) => {
  const v = useV('text');
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  let n = 0;
  return (
    <div style={{position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, top: y, textAlign: center ? 'center' : 'left', whiteSpace: 'nowrap', fontFamily: v === 'puffy' ? FAT : SLAB, fontSize: size, lineHeight: 1.05}}>
      {words.map((wd, wi) => (
        <span key={wi} style={{display: 'inline-block', marginRight: wi < words.length - 1 ? size * 0.26 : 0}}>
          {wd.split('').map((ch, ci) => {
            const k = n++;
            const fr = f - at - k * 1.3;
            if (fr < 0) return <span key={ci} style={{opacity: 0}}>{ch}</span>;
            const s = spring({frame: fr, fps, config: {damping: 9, mass: 0.5}});
            const sq = Math.max(0, s - 1) * 2.5;
            const isHi = hi.includes(wd);
            const col = isHi ? C.pink : v === 'puffy' ? '#5B3FD0' : C.ink;
            const dark = isHi ? '#B8325A' : v === 'puffy' ? '#35248A' : '#0E1530';
            let st: React.CSSProperties = {color: col};
            if (v === 'soft') st = {color: col, textShadow: `${size * 0.06}px ${size * 0.06}px 0 ${C.over}, 0 ${size * 0.12}px ${size * 0.16}px rgba(29,39,71,0.3)`};
            if (v === 'paper') st = {color: isHi ? C.pink : C.card, WebkitTextStroke: `${size * 0.025}px ${C.ink}`, textShadow: [1, 2, 3, 4, 5, 6].map((i) => `${i * 0.7}px ${i}px 0 ${i < 6 ? '#B9A27A' : 'rgba(60,40,10,0.4)'}`).join(', ') + `, 8px 16px 14px rgba(60,40,10,0.35)`};
            if (v === 'puffy') st = {backgroundImage: `linear-gradient(180deg, #fff 0%, ${col} 38%, ${col} 70%, ${dark} 100%)`, WebkitBackgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 ${size * 0.05}px 0 ${dark}) drop-shadow(0 ${size * 0.03}px 0 ${dark}) drop-shadow(0 ${size * 0.1}px ${size * 0.1}px rgba(90,40,60,0.35))`};
            return (
              <span key={ci} style={{display: 'inline-block', transform: `translateY(${(1 - Math.min(1, s)) * -80}px) scale(${1 + sq}, ${1 - sq}) rotate(${v === 'paper' ? (random(`r${text}${k}`) - 0.5) * 6 : 0}deg)`, transformOrigin: 'bottom center', ...st}}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

/** Banknote character. */
const Bill: React.FC<{value: string; w: number; mood?: 'smug' | 'meh' | 'shock' | 'sad' | 'happy'; color?: 'green' | 'pale' | 'gold'; seed?: number}> = ({value, w, mood = 'meh', color = 'green', seed = 0}) => {
  const v = useV('bill');
  const f = useCurrentFrame();
  const br = useBreath(seed);
  const h = w * 0.46;
  const id = `b${value.replace(/\W/g, '')}${color}${v}${seed}`;
  const pal = color === 'green' ? ['#C9F0D2', '#8CC9A0', '#4E9A6B'] : color === 'pale' ? ['#E6F1E4', '#BFD3C0', '#8BA68C'] : ['#FFF1B8', '#FFC531', '#C98A1B'];
  const blink = (f + seed * 13) % 80 < 3 ? 0.12 : 1;
  const r = v === 'puffy' ? h * 0.32 : v === 'soft' ? 22 : 8;
  const ex = [w / 2 - h * 0.14, w / 2 + h * 0.14];
  const eyeY = h * 0.45;
  const fs = value.length > 5 ? w * 0.07 : w * 0.09;
  return (
    <svg width={w + 40} height={h + 50} viewBox={`-20 -20 ${w + 40} ${h + 50}`} style={{overflow: 'visible', transform: `translateY(${br.y}px) rotate(${br.r}deg) scale(${br.s})`, filter: shadow(v, 14)}}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pal[0]} />
          <stop offset="0.55" stopColor={pal[1]} />
          <stop offset="1" stopColor={pal[2]} />
        </linearGradient>
        <radialGradient id={`${id}r`} cx="0.35" cy="0.25" r="0.9">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.35" stopColor={pal[0]} />
          <stop offset="0.75" stopColor={pal[1]} />
          <stop offset="1" stopColor={pal[2]} />
        </radialGradient>
        <radialGradient id={`${id}f`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFFDF4" />
          <stop offset="1" stopColor="#E7D6B0" />
        </radialGradient>
      </defs>
      {v === 'paper' ? [7, 6, 5, 4, 3, 2, 1].map((i) => <rect key={i} x={i * 1.4} y={i * 3.2} width={w} height={h} rx={r} fill={i === 7 ? '#5E4A2E' : pal[2]} />) : null}
      <rect x={0} y={0} width={w} height={h} rx={r} fill={v === 'puffy' ? `url(#${id}r)` : v === 'soft' ? `url(#${id}g)` : pal[1]} stroke={v === 'puffy' ? 'none' : C.ink} strokeWidth={v === 'soft' ? 6 : 3} />
      {v === 'soft' ? <path d={`M${r} 8 H${w - r}`} stroke="#fff" strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" /> : null}
      {v === 'puffy' ? <ellipse cx={w * 0.28} cy={h * 0.2} rx={w * 0.16} ry={h * 0.08} fill="#fff" opacity={0.75} /> : null}
      <rect x={18} y={18} width={w - 36} height={h - 36} rx={Math.max(6, r - 14)} fill="none" stroke={pal[2]} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" opacity={0.8} />
      <ellipse cx={w / 2} cy={h / 2} rx={h * 0.37} ry={h * 0.37} fill={`url(#${id}f)`} stroke={v === 'puffy' ? pal[2] : C.ink} strokeWidth={v === 'puffy' ? 4 : 5} />
      <text x={w * 0.07} y={w * 0.13} fontFamily={FAT} fontSize={fs} fill={v === 'puffy' ? pal[2] : C.ink}>{value}</text>
      <text x={w * 0.93} y={h - w * 0.05} textAnchor="end" fontFamily={FAT} fontSize={fs} fill={v === 'puffy' ? pal[2] : C.ink}>{value}</text>
      {/* face */}
      {ex.map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={eyeY} rx={mood === 'shock' ? 15 : 12} ry={(mood === 'shock' ? 20 : mood === 'smug' ? 6 : 15) * blink} fill={C.ink} />
          {mood !== 'smug' && blink > 0.5 ? (
            <>
              <circle cx={x + 4} cy={eyeY - 6} r={5} fill="#fff" />
              <circle cx={x - 4} cy={eyeY + 6} r={2} fill="#fff" />
            </>
          ) : null}
        </g>
      ))}
      <ellipse cx={ex[0] - h * 0.09} cy={h * 0.6} rx={14} ry={8} fill={C.pink} opacity={0.45} />
      <ellipse cx={ex[1] + h * 0.09} cy={h * 0.6} rx={14} ry={8} fill={C.pink} opacity={0.45} />
      {mood === 'shock' ? (
        <ellipse cx={w / 2} cy={h * 0.66} rx={12} ry={16} fill={C.ink} />
      ) : mood === 'sad' ? (
        <path d={`M${w / 2 - 20} ${h * 0.7} Q${w / 2} ${h * 0.6} ${w / 2 + 20} ${h * 0.7}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : mood === 'meh' ? (
        <path d={`M${w / 2 - 18} ${h * 0.66} H${w / 2 + 18}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <path d={`M${w / 2 - 24} ${h * 0.6} Q${w / 2} ${h * 0.75} ${w / 2 + (mood === 'smug' ? 28 : 24)} ${h * (mood === 'smug' ? 0.56 : 0.6)}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

/** Big number. */
const Num: React.FC<{text: string; size: number; color?: string}> = ({text, size, color = C.hi}) => {
  const v = useV('num');
  if (v === 'puffy')
    return <div style={{fontFamily: FAT, fontSize: size, lineHeight: 1, backgroundImage: `linear-gradient(180deg, #fff 0%, ${color} 40%, #E08A1E 100%)`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 6px 0 #B0601A) drop-shadow(0 4px 0 #B0601A) drop-shadow(0 14px 14px rgba(90,40,30,0.35))'}}>{text}</div>;
  if (v === 'paper')
    return <div style={{fontFamily: FAT, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `4px ${C.ink}`, textShadow: [1, 2, 3, 4, 5, 6, 7].map((i) => `${i * 0.7}px ${i}px 0 #B9A27A`).join(', ') + ', 8px 18px 14px rgba(60,40,10,0.35)'}}>{text}</div>;
  return <div style={{fontFamily: FAT, fontSize: size, lineHeight: 1, backgroundImage: `linear-gradient(180deg, #FFF3C4 0%, ${color} 45%, #F0A21C 100%)`, WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: `5px ${C.ink}`, filter: `drop-shadow(8px 8px 0 ${C.over}) drop-shadow(0 16px 16px rgba(29,39,71,0.28))`}}>{text}</div>;
};

/** Stamp / sticker that lands. */
const Stamp: React.FC<{text: string; at: number; x: number; y: number; rot?: number; size?: number}> = ({text, at, x, y, rot = -8, size = 64}) => {
  const v = useV('stamp');
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (v === 'paper') {
    // a rubber stamp tool comes down, presses, lifts away
    const down = interpolate(f, [at - 8, at, at + 6, at + 16], [-420, 0, 0, -520], {...cl, easing: Easing.inOut(Easing.quad)});
    const toolOn = f >= at - 8 && f < at + 16;
    const press = f >= at && f < at + 6 ? 0.94 : 1;
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`}}>
        {f >= at ? (
          <div style={{border: `${size * 0.1}px solid ${C.red}`, borderRadius: 10, padding: `${size * 0.08}px ${size * 0.34}px`, fontFamily: BLACK, fontSize: size, color: C.red, lineHeight: 1, letterSpacing: 3, whiteSpace: 'nowrap', opacity: 0.88, mixBlendMode: 'multiply', filter: 'url(#vrough)'}}>{text}</div>
        ) : (
          <div style={{fontFamily: BLACK, fontSize: size, opacity: 0, whiteSpace: 'nowrap', padding: `${size * 0.08}px ${size * 0.34}px`, border: `${size * 0.1}px solid transparent`}}>{text}</div>
        )}
        {toolOn ? (
          <div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, calc(-100% + 30px)) translateY(${down}px) scaleY(${press})`, transformOrigin: 'bottom center', display: 'flex', flexDirection: 'column', alignItems: 'center', filter: 'drop-shadow(10px 30px 20px rgba(60,40,10,0.45))'}}>
            <div style={{width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #E08A5A, #8A3E1E)'}} />
            <div style={{width: 46, height: 120, background: 'linear-gradient(90deg, #6E3A1E, #B8774A, #6E3A1E)'}} />
            <div style={{width: size * text.length * 0.66, height: 60, background: 'linear-gradient(180deg, #C98A5A, #7A4424)', borderRadius: 8}} />
            <div style={{width: size * text.length * 0.62, height: 18, background: C.red}} />
          </div>
        ) : null}
      </div>
    );
  }
  if (f < at) return null;
  const s = spring({frame: f - at, fps, config: {damping: 7, mass: 0.6}});
  if (v === 'puffy') {
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
        <div style={{background: 'radial-gradient(circle at 30% 20%, #FF9A8A, #E0352B 55%, #A31D16)', borderRadius: 999, padding: `${size * 0.22}px ${size * 0.55}px`, fontFamily: FAT, fontSize: size, color: '#fff', whiteSpace: 'nowrap', boxShadow: 'inset 0 -10px 16px rgba(80,0,0,0.35), inset 0 8px 12px rgba(255,255,255,0.6), 0 0 0 8px #fff, 0 18px 30px rgba(90,20,20,0.35)', textShadow: '0 4px 0 #8A1710'}}>{text}</div>
      </div>
    );
  }
  const sc = f - at < 3 ? lerp(2.4, 1, (f - at) / 3) : 1 + Math.cos((f - at - 3) * 1.3) * Math.exp(-(f - at - 3) * 0.5) * 0.06;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, filter: 'drop-shadow(0 10px 10px rgba(29,39,71,0.25))'}}>
      <div style={{border: `${size * 0.1}px solid ${C.red}`, borderRadius: size * 0.26, padding: size * 0.08, background: 'rgba(255,240,230,0.5)'}}>
        <div style={{border: `${size * 0.05}px solid ${C.red}`, borderRadius: size * 0.16, padding: `${size * 0.06}px ${size * 0.34}px`, fontFamily: BLACK, fontSize: size, letterSpacing: 4, color: C.red, lineHeight: 1, whiteSpace: 'nowrap', filter: 'url(#vrough)'}}>{text}</div>
      </div>
    </div>
  );
};

/** Shaded icons in a 200x200 box. */
const Icon: React.FC<{kind: 'fabric' | 'hourglass' | 'note' | 'penny'}> = ({kind}) => {
  const v = useV('icon');
  const f = useCurrentFrame();
  const o = v === 'puffy' ? 'none' : C.ink;
  const sw = v === 'puffy' ? 0 : v === 'soft' ? 7 : 3;
  const gloss = v !== 'paper' ? <ellipse cx={70} cy={50} rx={30} ry={14} fill="#fff" opacity={0.6} /> : null;
  const defs = (
    <defs>
      <radialGradient id={`ic${kind}${v}`} cx="0.35" cy="0.3" r="0.85">
        <stop offset="0" stopColor="#fff" />
        <stop offset="0.4" stopColor={kind === 'penny' ? '#F0A97A' : kind === 'note' ? '#FFE07A' : kind === 'fabric' ? '#9BB8F0' : '#FFD0DC'} />
        <stop offset="1" stopColor={kind === 'penny' ? '#9A4A1E' : kind === 'note' ? '#C98A1B' : kind === 'fabric' ? '#3E5FB0' : '#C04870'} />
      </radialGradient>
    </defs>
  );
  const flat = kind === 'penny' ? '#D9844E' : kind === 'note' ? '#FFC531' : kind === 'fabric' ? '#6F8FD0' : '#F2557F';
  const fill = v === 'paper' ? flat : `url(#ic${kind}${v})`;
  const thick = (d: string) => (v === 'paper' ? [12, 9, 6, 3].map((i) => <path key={i} d={d} transform={`translate(${i * 0.5} ${i})`} fill={i === 12 ? '#5E4A2E' : '#8E7754'} />) : null);
  if (kind === 'fabric') {
    const d = 'M30 40 Q100 20 170 40 V160 Q100 180 30 160 Z';
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" style={{overflow: 'visible'}}>
        {defs}
        {thick(d)}
        <path d={d} fill={fill} stroke={o} strokeWidth={sw} />
        {new Array(6).fill(0).map((_, i) => (
          <path key={i} d={`M38 ${55 + i * 18} Q100 ${45 + i * 18 + Math.sin(f / 6 + i) * 5} 162 ${55 + i * 18}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={4} fill="none" />
        ))}
        {gloss}
      </svg>
    );
  }
  if (kind === 'hourglass') {
    const sand = (f % 90) / 90;
    const d = 'M60 24 C60 80 100 90 100 100 C100 110 60 120 60 176 H140 C140 120 100 110 100 100 C100 90 140 80 140 24 Z';
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" style={{overflow: 'visible'}}>
        {defs}
        {thick(d)}
        <path d={d} fill="rgba(220,240,250,0.8)" stroke={o} strokeWidth={sw} />
        <path d={`M${70 + sand * 25} ${40 + sand * 50} H${130 - sand * 25} L100 96 Z`} fill={fill} />
        <path d={`M${100 - 36 * sand} 172 H${100 + 36 * sand} L100 ${172 - 40 * sand} Z`} fill={fill} />
        <rect x={44} y={10} width={112} height={18} rx={9} fill="#B8774A" stroke={o} strokeWidth={sw * 0.7} />
        <rect x={44} y={172} width={112} height={18} rx={9} fill="#B8774A" stroke={o} strokeWidth={sw * 0.7} />
        {gloss}
      </svg>
    );
  }
  if (kind === 'note') {
    const d = 'M10 50 H190 V150 H10 Z';
    return (
      <svg width="200" height="200" viewBox="0 0 200 200" style={{overflow: 'visible'}}>
        {defs}
        {thick(d)}
        <rect x={10} y={50} width={180} height={100} rx={v === 'puffy' ? 30 : 12} fill={fill} stroke={o} strokeWidth={sw} />
        <text x={100} y={112} textAnchor="middle" fontFamily={FAT} fontSize={36} fill={C.ink}>100,000</text>
        {gloss}
      </svg>
    );
  }
  const d = 'M100 26 A74 74 0 1 1 99.9 26 Z';
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" style={{overflow: 'visible', transform: `rotate(${Math.sin(f / 10) * 8}deg)`}}>
      {defs}
      {thick(d)}
      <circle cx={100} cy={100} r={74} fill={fill} stroke={o} strokeWidth={sw} />
      <circle cx={100} cy={100} r={56} fill="none" stroke="#7A3A16" strokeWidth={4} strokeDasharray="4 8" />
      <text x={100} y={124} textAnchor="middle" fontFamily={FAT} fontSize={66} fill="#5A2A0E">1¢</text>
      {gloss}
    </svg>
  );
};

/* ---------------- scenes ---------------- */

const Mono: React.FC<{children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({children, size = 26, style}) => {
  const v = useV('mono');
  return <div style={{fontFamily: MONO, fontWeight: 800, fontSize: size, color: v === 'puffy' ? '#9A5B3A' : C.ink, ...style}}>{children}</div>;
};

/** 0 → weird: more hundreds than ones. Local frames = global frames here. */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ground />
      <Layer depth={0.8}>
        <Headline text="MORE HUNDREDS" at={2} x={110} y={110} size={120} hi={['HUNDREDS']} />
        <Headline text="THAN ONES." at={20} x={110} y={240} size={120} />
      </Layer>
      <Layer depth={1.2}>
        <Bounce at={16} x={110} y={430} h={700}>
          <Card w={820} label="EXHIBIT A · $100 BILLS">
            <div style={{display: 'flex', alignItems: 'center', gap: 30, height: 260}}>
              <Bill value="$100" w={330} mood={f > T.again ? 'smug' : 'meh'} seed={1} />
              <div>
                <Num text={roll(f, 26, 80, 19.9)} size={140} />
                <Mono size={32}>BILLION</Mono>
              </div>
            </div>
          </Card>
        </Bounce>
        <Bounce at={34} x={1000} y={430} h={700}>
          <Card w={820} label="EXHIBIT B · $1 BILLS" tone="#E9DDBF">
            <div style={{display: 'flex', alignItems: 'center', gap: 30, height: 260}}>
              <Bill value="$1" w={330} mood={f > T.again ? 'shock' : 'meh'} color="pale" seed={2} />
              <div>
                <Num text={roll(f, 44, 90, 15.2)} size={140} color="#F3E6C4" />
                <Mono size={32}>BILLION</Mono>
              </div>
            </div>
          </Card>
        </Bounce>
      </Layer>
      <Layer depth={1.8}>
        <Stamp text="CONFIRMED" at={T.again} x={560} y={800} rot={-7} size={60} />
        <Bounce at={T.never} x={1390} y={110} h={400} rot={5}>
          <Card w={420} tone="#FFD96A">
            <div style={{fontFamily: SLAB, fontSize: 38, color: C.ink, lineHeight: 1.1}}>Last seen in YOUR wallet:</div>
            <div style={{fontFamily: FAT, fontSize: 70, color: C.red}}>???</div>
          </Card>
        </Bounce>
      </Layer>
    </AbsoluteFill>
  );
};

/** A wallet that opens, the $1 peeks out. */
const S2: React.FC = () => {
  const v = useV('wallet');
  const f = useCurrentFrame();
  const open = interpolate(f, [20, 46], [0, 1], {...cl, easing: Easing.out(Easing.back(1.6))});
  const peek = interpolate(f, [40, 60], [0, 1], {...cl, easing: Easing.out(Easing.back(2))});
  const leather = v === 'puffy' ? 'radial-gradient(circle at 30% 25%, #E9A06A, #A65A2E 60%, #6E3417)' : v === 'paper' ? '#A9663A' : 'linear-gradient(180deg, #C27A48, #8A4A24)';
  const border = v === 'puffy' ? undefined : v === 'soft' ? `7px solid ${C.ink}` : undefined;
  const sh = v === 'paper' ? '0 4px 0 #7A4424, 0 8px 0 #6A3A1E, 0 12px 0 #5A301A, 14px 40px 40px rgba(60,40,10,0.45)' : v === 'puffy' ? 'inset 0 -18px 30px rgba(60,20,0,0.4), inset 0 14px 20px rgba(255,220,180,0.6), 0 30px 50px rgba(90,40,30,0.35)' : `10px 10px 0 ${C.over}, 0 30px 40px rgba(29,39,71,0.3)`;
  return (
    <AbsoluteFill>
      <Ground />
      <Layer depth={0.8}>
        <Headline text="WHAT ELSE IS IN" at={2} x={0} y={90} size={100} center />
        <Headline text="THE WALLET?" at={18} x={0} y={200} size={100} center hi={['WALLET?']} />
      </Layer>
      <Layer depth={1.3}>
        <div style={{position: 'absolute', left: 560, top: 460, width: 800, height: 440, perspective: 1600}}>
          {/* back half */}
          <div style={{position: 'absolute', inset: 0, background: leather, border, borderRadius: 40, boxShadow: sh}} />
          {/* bill peeking out */}
          <div style={{position: 'absolute', left: 210, top: 40 - peek * 150, transform: `rotate(${-6 + peek * 4}deg)`}}>
            <Bill value="$1" w={380} mood={peek > 0.6 ? 'shock' : 'meh'} color="pale" seed={3} />
          </div>
          {/* front flap */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 120, bottom: 0, background: leather, border, borderRadius: 40, transformOrigin: 'bottom center', transform: `rotateX(${open * 58}deg)`, boxShadow: sh}}>
            <div style={{position: 'absolute', left: 40, right: 40, top: 30, height: 0, borderTop: `5px dashed ${v === 'puffy' ? '#FFD0A8' : '#F2C08E'}`}} />
          </div>
        </div>
      </Layer>
    </AbsoluteFill>
  );
};

const TOPIC: {icon: 'fabric' | 'hourglass' | 'note' | 'penny'; title: string; line: string; stamp?: string; n: number}[] = [
  {icon: 'fabric', title: 'NOT PAPER', line: '75% COTTON · 25% LINEN', n: 1},
  {icon: 'hourglass', title: 'IT EXPIRES', line: 'EVERY BILL HAS A LIFESPAN', n: 2},
  {icon: 'note', title: '$100,000 BILL', line: "YOU CAN'T OWN ONE", stamp: 'CLASSIFIED', n: 3},
  {icon: 'penny', title: 'THE PENNY', line: 'COST 3.7¢ TO MAKE 1¢', stamp: 'STOPPED', n: 4},
];

/** One exhibit, full screen. */
const ST: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t = TOPIC[i];
  const big = interpolate(f, [4, 22], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Ground />
      <Layer depth={0.7}>
        <Mono size={30} style={{position: 'absolute', left: 120, top: 90}}>EXHIBIT {t.n} OF 4</Mono>
        <Headline text={t.title} at={6} x={120} y={140} size={130} hi={t.n === 3 ? ['$100,000'] : []} />
        <Mono size={36} style={{position: 'absolute', left: 124, top: 320, opacity: big}}>{t.line}</Mono>
      </Layer>
      <Layer depth={1.6}>
        <Bounce at={8} x={1100} y={330} h={700}>
          <div style={{transform: 'scale(2.6)', transformOrigin: 'top left'}}>
            <Icon kind={t.icon} />
          </div>
        </Bounce>
      </Layer>
      <Layer depth={1.2}>
        <Bounce at={16} x={140} y={480} h={600} rot={-4}>
          <Bill value={i === 2 ? '$100K' : '$1'} w={420} mood={i === 3 ? 'sad' : i === 1 ? 'shock' : i === 2 ? 'smug' : 'happy'} color={i === 2 ? 'gold' : 'pale'} seed={i + 4} />
        </Bounce>
      </Layer>
      {t.stamp ? (
        <Layer depth={2}>
          <Stamp text={t.stamp} at={44} x={1340} y={820} rot={i === 2 ? -10 : 8} size={70} />
        </Layer>
      ) : null}
    </AbsoluteFill>
  );
};

const Caption: React.FC = () => {
  const v = useV('caption');
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const t = interpolate(ms - page.startMs, [0, 220], [0, 1], {...cl, easing: Easing.out(Easing.back(2))});
  const bg = v === 'puffy' ? 'radial-gradient(circle at 30% 20%, #8E7BF0, #5B3FD0 60%, #3A2690)' : v === 'paper' ? C.ink : `linear-gradient(180deg, #2E3B66, ${C.ink})`;
  const sh = v === 'puffy' ? 'inset 0 -8px 14px rgba(0,0,40,0.35), inset 0 6px 10px rgba(255,255,255,0.4), 0 16px 26px rgba(60,20,80,0.35)' : v === 'paper' ? '0 3px 0 #0A1028, 0 6px 0 #070B1C, 8px 18px 18px rgba(60,40,10,0.4)' : `9px 9px 0 ${C.over}, 0 18px 24px rgba(29,39,71,0.3)`;
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `translateY(${(1 - t) * 50}px) scale(${lerp(0.7, 1, t)})`, background: bg, boxShadow: sh, borderRadius: 999, padding: '10px 40px', fontFamily: v === 'puffy' ? FAT : BLACK, fontSize: 40, color: C.paper, whiteSpace: 'pre'}}>
        {page.tokens.map((tk, i) => (
          <span key={i} style={{color: ms >= tk.fromMs && ms < tk.toMs ? C.hi : C.paper}}>
            {tk.text}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Scene list with archive-style transitions. */
const CUTS: {from: number; to: number; trans: Trans; el: React.ReactNode}[] = [
  {from: 0, to: T.weird, trans: 'none', el: <S1 />},
  {from: T.weird, to: T.paper, trans: 'flip', el: <S2 />},
  {from: T.paper, to: T.life, trans: 'slide', el: <ST i={0} />},
  {from: T.life, to: T.gold, trans: 'ink', el: <ST i={1} />},
  {from: T.gold, to: T.coin, trans: 'whip', el: <ST i={2} />},
  {from: T.coin, to: T.end + 3, trans: 'drop', el: <ST i={3} />},
];
const SFX: Record<Trans, string | null> = {flip: 'archive/paper', slide: 'archive/paper', ink: 'archive/whoosh', whip: 'archive/whoosh', drop: 'archive/thud', burn: 'archive/flash', zoom: 'archive/whoosh', none: null};

const VolumeSample: React.FC<{v: VM}> = ({v}) => {
  const f = useCurrentFrame();
  // paper: the whole set tilts a little, like a camera over a diorama
  const tilt = v === 'mix' ? `perspective(2600px) rotateX(${Math.sin(f / 70) * 3 + 5}deg) rotateY(${Math.cos(f / 90) * 4}deg) scale(1.08)` : v === 'paper' ? `perspective(2600px) rotateX(${Math.sin(f / 70) * 4 + 7}deg) rotateY(${Math.cos(f / 90) * 5}deg) scale(1.1)` : undefined;
  const stamps = v === 'paper' || v === 'mix' ? [] : [T.again, T.gold + 44, T.coin + 44];
  return (
    <VCtx.Provider value={v}>
      <AbsoluteFill style={{background: v === 'puffy' ? '#FBD9B5' : v === 'paper' || v === 'mix' ? '#2A211A' : C.paper, overflow: 'hidden'}}>
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <filter id="vrough">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </svg>
        <AbsoluteFill style={{transform: tilt}}>
          {CUTS.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.to - c.from + 16}>
              <BeatWrap d={c.to - c.from} trans={c.trans} seed={i + 3}>
                {c.el}
              </BeatWrap>
            </Sequence>
          ))}
        </AbsoluteFill>
        <Caption />
        <SampleAudio
          sfx={[
            {at: 18, file: 'archive/whoosh', volume: 0.3},
            {at: 36, file: 'archive/whoosh', volume: 0.3},
            ...stamps.map((s) => ({at: s, file: 'archive/stamp', volume: 0.5})),
            ...(v === 'paper' || v === 'mix' ? [T.again, T.gold + 44, T.coin + 44].map((s) => ({at: s, file: 'archive/press', volume: 0.5})) : []),
            ...CUTS.filter((c) => SFX[c.trans]).map((c) => ({at: c.from, file: SFX[c.trans]!, volume: 0.4})),
            {at: T.weird + 40, file: 'pop', volume: 0.4},
          ]}
        />
      </AbsoluteFill>
    </VCtx.Provider>
  );
};

export const StyleVolSoft: React.FC = () => <VolumeSample v="soft" />;
export const StyleVolPaper: React.FC = () => <VolumeSample v="paper" />;
export const StyleVolPuffy: React.FC = () => <VolumeSample v="puffy" />;
export const StyleVolMix: React.FC = () => <VolumeSample v="mix" />;
export {HAND};
