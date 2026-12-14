/**
 * "Halftone Dossier" kit for the full money video: a retro printed case file.
 * Cream paper, halftone dots in a few flat inks, slab headlines with a misregistered
 * shadow, rubber stamps that slam, exhibits read out one by one.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadSlab} from '@remotion/google-fonts/AlfaSlabOne';
import {loadFont as loadBagel} from '@remotion/google-fonts/BagelFatOne';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadBlack} from '@remotion/google-fonts/ArchivoBlack';
import {loadFont as loadHand} from '@remotion/google-fonts/PermanentMarker';

export const {fontFamily: SLAB} = loadSlab('normal', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: FAT} = loadBagel('normal', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: MONO} = loadMono('normal', {weights: ['800'], subsets: ['latin']});
export const {fontFamily: BLACK} = loadBlack('normal', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: HAND} = loadHand('normal', {weights: ['400'], subsets: ['latin']});

export const C = {
  paper: '#F4E7CB',
  card: '#FFF6DE',
  card2: '#EADBB9',
  ink: '#1D2747', // navy: outlines, body text, caption bar
  over: '#3E6BD6', // cobalt: misregistration shadows
  hi: '#FFC531', // yellow: keywords and numerals
  pink: '#F2557F',
  red: '#E0352B', // stamps and markers
  bill: '#8CC9A0',
  billD: '#3E8A5C',
  one: '#BFD3C0',
  copper: '#D9844E',
  manila: '#E3C48A',
  blush: '#F7B9C9',
};

export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const back = Easing.bezier(0.34, 1.7, 0.64, 1);
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const pin = (f: number, at: number, len = 13, e: (x: number) => number = back) => interpolate(f, [at, at + len], [0, 1], {...cl, easing: e});
export const roll = (f: number, at: number, len: number, value: number, dec = 1) =>
  interpolate(f, [at, at + len], [0, value], {...cl, easing: Easing.out(Easing.cubic)}).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});

/** A sound effect at a local frame. */
export const Sfx: React.FC<{at: number; file: string; volume?: number}> = ({at, file, volume = 0.4}) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none">
    <Audio src={staticFile(`sfx/archive/${file}.wav`)} volume={volume} />
  </Sequence>
);

/* ---------- print layers ---------- */

/** One halftone screen drawn as a single path. density(x, y) -> 0..1 */
export const Dots: React.FC<{w?: number; h?: number; step: number; angle: number; color: string; density: (x: number, y: number) => number; k?: number; style?: React.CSSProperties}> = ({w = 1920, h = 1080, step, angle, color, density, k = 0.68, style}) => {
  const d = useMemo(() => {
    const a = (angle * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const R = Math.hypot(w, h);
    let p = '';
    for (let u = -R; u < R; u += step) {
      for (let v = -R; v < R; v += step) {
        const x = w / 2 + u * cos - v * sin;
        const y = h / 2 + u * sin + v * cos;
        if (x < -step || y < -step || x > w + step || y > h + step) continue;
        const r = density(x, y) * step * k;
        if (r < 0.6) continue;
        p += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
      }
    }
    return p;
  }, [w, h, step, angle, density, k]);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'multiply', pointerEvents: 'none', ...style}}>
      <path d={d} fill={color} />
    </svg>
  );
};

export const radial = (cx: number, cy: number, r: number) => (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - cx, y - cy) / r);
export const edge = (x: number, y: number) => Math.max(0, 1 - Math.min(x, 1920 - x, y, 1080 - y) / 110) * 0.65;
const corner = (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - 1920, y - 1080) / 900) * 0.8;

/** Opaque paper ground for a scene, with a halftone glow in one ink. */
export const Ground: React.FC<{glow?: string; cx?: number; cy?: number; r?: number; tone?: string; frame?: boolean}> = ({glow = C.hi, cx = 960, cy = 560, r = 760, tone = C.paper, frame = true}) => {
  const g = useMemo(() => radial(cx, cy, r), [cx, cy, r]);
  return (
    <AbsoluteFill style={{background: tone}}>
      <Dots step={24} angle={15} color={glow} density={g} k={0.6} />
      {frame ? <Dots step={22} angle={45} color={C.over} density={edge} k={0.6} /> : null}
      <Dots step={30} angle={70} color={C.blush} density={corner} k={0.5} />
    </AbsoluteFill>
  );
};

/** Warm paper with mottling, a fold and a vignette, multiplied over everything; plus dust specks every 2 frames. */
export const PaperOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2);
  return (
    <>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
        <defs>
          <filter id="mottle">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="3" seed="4" />
            <feColorMatrix values="0 0 0 0 0.93  0 0 0 0 0.86  0 0 0 0 0.72  0 0 0 0.55 0" />
          </filter>
          <filter id="fiber">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="9" />
            <feColorMatrix values="0 0 0 0 0.8  0 0 0 0 0.72  0 0 0 0 0.6  0 0 0 0.22 0" />
          </filter>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%">
            <stop offset="60%" stopColor="#fff" />
            <stop offset="100%" stopColor="#C9B28C" />
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" filter="url(#mottle)" />
        <rect width="1920" height="1080" filter="url(#fiber)" />
        <rect width="1920" height="1080" fill="url(#vig)" />
      </svg>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        {new Array(120).fill(0).map((_, i) => (
          <circle key={i} cx={random(`x${seed}-${i}`) * 1920} cy={random(`y${seed}-${i}`) * 1080} r={0.8 + random(`r${seed}-${i}`) * 1.6} fill={i % 5 === 0 ? C.ink : C.paper} opacity={0.7} />
        ))}
      </svg>
    </>
  );
};

/** SVG filters shared by every scene (rough stamp edge, line boil). */
export const Filters: React.FC = () => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <filter id="rough">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
    </filter>
    {[0, 1, 2].map((s) => (
      <filter key={s} id={`boil${s}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={s * 7 + 1} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
      </filter>
    ))}
  </svg>
);

/* ---------- type ---------- */

/** Slab headline: each glyph drops in and squashes, with a misregistered cobalt shadow. */
export const Headline: React.FC<{text: string; at: number; x: number; y: number; size: number; hi?: string[]; color?: string; center?: boolean; w?: number}> = ({text, at, x, y, size, hi = [], color = C.ink, center, w = 1700}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  let n = 0;
  return (
    <div style={{position: 'absolute', left: center ? 960 - w / 2 : x, top: y, width: center ? w : undefined, textAlign: center ? 'center' : 'left', fontFamily: SLAB, fontSize: size, lineHeight: 1.04, whiteSpace: 'nowrap', filter: `drop-shadow(0 ${size * 0.1}px ${size * 0.12}px rgba(29,39,71,0.25))`}}>
      {words.map((wd, wi) => (
        <span key={wi} style={{display: 'inline-block', marginRight: wi < words.length - 1 ? size * 0.28 : 0}}>
          {wd.split('').map((ch, ci) => {
            const t = interpolate(f, [at + n * 1.3, at + n * 1.3 + 10], [0, 1], cl);
            n++;
            const drop = (1 - back(t)) * -70;
            const sq = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.18 : 1;
            const c = hi.includes(wd) ? C.pink : color;
            return (
              <span key={ci} style={{position: 'relative', display: 'inline-block', opacity: t > 0 ? 1 : 0, transform: `translateY(${drop}px) scale(${1 / sq}, ${sq})`, transformOrigin: 'bottom center'}}>
                <span style={{position: 'absolute', left: size * 0.06, top: size * 0.06, color: C.over, mixBlendMode: 'multiply'}}>{ch}</span>
                <span style={{position: 'relative', color: c}}>{ch}</span>
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

/** Typed mono label. */
export const Mono: React.FC<{text: string; at: number; x: number; y: number; size?: number; color?: string; cps?: number; w?: number; align?: 'left' | 'center' | 'right'}> = ({text, at, x, y, size = 26, color = C.ink, cps = 1.6, w, align = 'left'}) => {
  const f = useCurrentFrame();
  const n = Math.floor(Math.max(0, f - at) * cps);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: MONO, fontWeight: 800, fontSize: size, color, whiteSpace: 'pre-wrap', lineHeight: 1.25}}>
      {text.slice(0, n)}
      <span style={{opacity: 0}}>{text.slice(n)}</span>
    </div>
  );
};

/** Big rounded numeral, filled flat and overprinted with a dot screen. Drawn at (x, y) top-left. */
export const DotNumeral: React.FC<{text: string; x: number; y: number; size: number; fill?: string; id: string; dot?: string; anchor?: 'start' | 'middle' | 'end'}> = ({text, x, y, size, fill = C.hi, id, dot = C.pink, anchor = 'start'}) => {
  const ax = anchor === 'middle' ? 0.5 : anchor === 'end' ? 1 : 0;
  const w = size * Math.max(1, text.length) * 0.72;
  return (
    <svg width={w} height={size * 1.15} style={{position: 'absolute', left: x - w * ax, top: y, overflow: 'visible'}}>
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="8" cy="8" r="4.2" fill={dot} />
        </pattern>
      </defs>
      {[{dx: size * 0.06, f: C.over, s: false, blend: true}, {dx: 0, f: fill, s: true, blend: false}, {dx: 0, f: `url(#${id})`, s: false, blend: true}].map((l, i) => (
        <text key={i} x={w * ax + l.dx} y={size * 0.9 + l.dx} textAnchor={anchor} fontFamily={FAT} fontSize={size} fill={l.f} stroke={l.s ? C.ink : undefined} strokeWidth={l.s ? size * 0.045 : undefined} paintOrder="stroke" style={l.blend ? {mixBlendMode: 'multiply'} : undefined}>
          {text}
        </text>
      ))}
    </svg>
  );
};

/** Rubber stamp that slams in: ~3 frames from 2.6x to 1x, then a small damped bounce. Plays its own thump. */
export const Stamp: React.FC<{text: string; at: number; x: number; y: number; rot?: number; size?: number; color?: string; sound?: boolean}> = ({text, at, x, y, rot = -8, size = 70, color = C.red, sound = true}) => {
  const f = useCurrentFrame();
  return (
    <>
      {sound ? <Sfx at={at} file="stamp" volume={0.5} /> : null}
      {f >= at ? (
        <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${f - at < 3 ? lerp(2.6, 1, (f - at) / 3) : 1 + Math.cos((f - at - 3) * 1.3) * Math.exp(-(f - at - 3) * 0.5) * 0.06})`, opacity: 0.93, filter: f - at < 3 ? 'url(#rough) drop-shadow(0 30px 24px rgba(29,39,71,0.35))' : 'url(#rough)', whiteSpace: 'nowrap'}}>
          {f - at < 14
            ? new Array(10).fill(0).map((_, i) => {
                const a = (i / 10) * Math.PI * 2 + at;
                const r = interpolate(f - at, [0, 6], [40, 120 + (i % 3) * 30], cl);
                return <div key={i} style={{position: 'absolute', left: '50%', top: '50%', width: 10 + (i % 3) * 4, height: 10 + (i % 3) * 4, borderRadius: '50%', background: color, opacity: interpolate(f - at, [0, 14], [0.9, 0], cl), transform: `translate(${Math.cos(a) * r * 2.2}px, ${Math.sin(a) * r}px)`}} />;
              })
            : null}
          <div style={{border: `${size * 0.11}px solid ${color}`, borderRadius: size * 0.26, padding: size * 0.1}}>
            <div style={{border: `${size * 0.05}px solid ${color}`, borderRadius: size * 0.17, padding: `${size * 0.07}px ${size * 0.36}px`, fontFamily: BLACK, fontSize: size, letterSpacing: 4, color, lineHeight: 1}}>{text}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

/** Shake + paper flash on hits (local frames). */
export const useShake = (hits: number[]) => {
  const f = useCurrentFrame();
  const hit = hits.find((h) => f >= h && f < h + 9);
  if (hit === undefined) return {x: 0, y: 0, flash: 0};
  const t = f - hit;
  const amp = 14 * Math.exp(-t * 0.45);
  return {x: Math.sin(t * 7.1) * amp, y: Math.cos(t * 5.3) * amp, flash: t < 2 ? 0.5 : 0};
};
export const Shake: React.FC<{hits: number[]; children: React.ReactNode}> = ({hits, children}) => {
  const s = useShake(hits);
  return (
    <AbsoluteFill style={{transform: `translate(${s.x}px, ${s.y}px)`}}>
      {children}
      <AbsoluteFill style={{background: '#FFF8E8', opacity: s.flash, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

/* ---------- objects ---------- */

/** Flat banknote with a face (original design). */
export const Bill: React.FC<{value: string; x: number; y: number; w: number; mood?: 'smug' | 'meh' | 'shock' | 'sad' | 'happy' | 'none'; color?: string; rot?: number; style?: React.CSSProperties}> = ({value, x, y, w, mood = 'meh', color = C.bill, rot = 0, style}) => {
  const f = useCurrentFrame();
  const h = w * 0.45;
  const blink = f % 80 < 3 ? 0.12 : 1;
  const breath = 1 + Math.sin(f / 14) * 0.015;
  const fs = value.length > 5 ? w * 0.062 : w * 0.085;
  return (
    <svg width={w + 20} height={h + 20} viewBox={`-10 -10 ${w + 20} ${h + 20}`} style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${breath})`, filter: `url(#boil${Math.floor(f / 3) % 3})`, overflow: 'visible', ...style}}>
      <defs>
        <linearGradient id={`bg${value.replace(/\W/g, '')}${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#1D2747" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width={w} height={h} rx="14" fill={C.ink} />
      <rect x="0" y="0" width={w} height={h} rx="14" fill={color} stroke={C.ink} strokeWidth="7" />
      <rect x="0" y="0" width={w} height={h} rx="14" fill={`url(#bg${value.replace(/\W/g, '')}${color.slice(1)})`} />
      <path d={`M18 9 H${w - 18}`} stroke="#fff" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" />
      <rect x="18" y="18" width={w - 36} height={h - 36} rx="8" fill="none" stroke={C.billD} strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={w / 2} cy={h / 2} rx={h * 0.36} ry={h * 0.36} fill={C.paper} stroke={C.ink} strokeWidth="6" />
      <text x={w * 0.06} y={w * 0.13} fontFamily={FAT} fontSize={fs} fill={C.ink}>{value}</text>
      <text x={w * 0.94} y={h - w * 0.05} textAnchor="end" fontFamily={FAT} fontSize={fs} fill={C.ink}>{value}</text>
      {mood === 'none' ? null : (
        <>
          <ellipse cx={w / 2 - h * 0.25} cy={h * 0.6} rx={12} ry={7} fill={C.pink} opacity={0.4} />
          <ellipse cx={w / 2 + h * 0.25} cy={h * 0.6} rx={12} ry={7} fill={C.pink} opacity={0.4} />
          {[w / 2 - h * 0.13, w / 2 + h * 0.13].map((ex, i) => (
            <g key={i}>
              <ellipse cx={ex} cy={h * 0.44} rx={mood === 'shock' ? 15 : 12} ry={(mood === 'shock' ? 19 : mood === 'smug' ? 6 : 14) * blink} fill={C.ink} />
              {mood !== 'smug' ? <circle cx={ex + 4} cy={h * 0.44 - 6} r="4" fill="#fff" /> : null}
            </g>
          ))}
          {mood === 'shock' ? (
            <ellipse cx={w / 2} cy={h * 0.64} rx="12" ry="16" fill={C.ink} />
          ) : mood === 'smug' || mood === 'happy' ? (
            <path d={`M${w / 2 - 26} ${h * 0.6} Q${w / 2} ${h * 0.74} ${w / 2 + (mood === 'smug' ? 30 : 26)} ${h * (mood === 'smug' ? 0.56 : 0.6)}`} stroke={C.ink} strokeWidth="7" fill="none" strokeLinecap="round" />
          ) : mood === 'sad' ? (
            <path d={`M${w / 2 - 22} ${h * 0.68} Q${w / 2} ${h * 0.58} ${w / 2 + 22} ${h * 0.68}`} stroke={C.ink} strokeWidth="7" fill="none" strokeLinecap="round" />
          ) : (
            <path d={`M${w / 2 - 22} ${h * 0.64} L${w / 2 + 22} ${h * 0.64}`} stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
          )}
        </>
      )}
    </svg>
  );
};

/** Exhibit card with an offset ink shadow. Drops in at `at`. */
export const Card: React.FC<{x: number; y: number; w: number; h?: number; at: number; rot?: number; on?: boolean; label?: string; children?: React.ReactNode; tone?: string; from?: 'bottom' | 'top' | 'left' | 'right'}> = ({x, y, w, h, at, rot = 0, on = true, label, children, tone, from = 'bottom'}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = spring({frame: f - at, fps: 30, config: {damping: 9, mass: 0.7, stiffness: 120}});
  const t = Math.min(1, s);
  const k = Math.max(0, s - 1) * 1.6;
  const d = (1 - t) * 900;
  const tr = from === 'bottom' ? `translateY(${d}px)` : from === 'top' ? `translateY(${-d}px)` : from === 'left' ? `translateX(${-d * 1.6}px)` : `translateX(${d * 1.6}px)`;
  const bg = tone ?? (on ? C.card : C.card2);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `${tr} rotate(${rot}deg) scale(${1 + k}, ${1 - k})`, transformOrigin: 'bottom center', filter: 'drop-shadow(0 22px 22px rgba(29,39,71,0.22))'}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translate(12px, 12px)', background: on ? C.over : C.ink, borderRadius: 18, mixBlendMode: 'multiply'}} />
      <div style={{position: 'relative', height: h ? '100%' : undefined, boxSizing: 'border-box', background: `linear-gradient(180deg, #FFFDF5 0%, ${bg} 38%, ${bg} 100%)`, boxShadow: 'inset 0 5px 0 rgba(255,255,255,0.75), inset 0 -8px 0 rgba(29,39,71,0.07)', border: `7px solid ${C.ink}`, borderRadius: 18, padding: '18px 22px 22px'}}>
        {label ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink, marginBottom: 6}}>{label}</div> : null}
        <div style={{position: 'relative'}}>{children}</div>
      </div>
    </div>
  );
};

/** Yellow sticky note. */
export const Sticky: React.FC<{x: number; y: number; at: number; w?: number; rot?: number; children: React.ReactNode; tone?: string}> = ({x, y, at, w = 400, rot = 5, children, tone = C.hi}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = pin(f, at, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${t})`, width: w, background: tone, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 ${C.over}`, padding: '18px 24px', fontFamily: SLAB, fontSize: 38, color: C.ink, lineHeight: 1.1}}>
      {children}
    </div>
  );
};

/** Hand-drawn red marker ellipse that draws itself around something. */
export const Circle: React.FC<{cx: number; cy: number; rx: number; ry: number; at: number; color?: string; sw?: number}> = ({cx, cy, rx, ry, at, color = C.red, sw = 9}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 14], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
  if (t <= 0) return null;
  const d = `M${cx + rx * 0.9} ${cy - ry * 0.5} C${cx + rx * 1.15} ${cy + ry * 0.9} ${cx - rx * 1.1} ${cy + ry * 1.1} ${cx - rx} ${cy} C${cx - rx * 0.95} ${cy - ry * 1.15} ${cx + rx * 0.8} ${cy - ry * 1.2} ${cx + rx * 1.05} ${cy - ry * 0.2}`;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <path d={d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} style={{mixBlendMode: 'multiply'}} />
    </svg>
  );
};

/** Red string between two pins. */
export const RedString: React.FC<{pts: [number, number][]; at: number; len?: number}> = ({pts, at, len = 18}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + len], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  if (t <= 0) return null;
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <path d={d} stroke={C.red} strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} />
      {pts.map((p, i) => (t * (pts.length - 1) >= i - 0.01 ? <circle key={i} cx={p[0]} cy={p[1]} r={11} fill={C.red} stroke={C.ink} strokeWidth={4} /> : null))}
    </svg>
  );
};

/** Check mark that ticks in. */
export const Tick: React.FC<{x: number; y: number; at: number; size?: number; color?: string}> = ({x, y, at, size = 60, color = C.red}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 8], [0, 1], cl);
  if (t <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <path d="M6 32 L24 50 L56 8" stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} />
    </svg>
  );
};

/** Halftone bar (vertical) growing from a baseline. */
export const Bar: React.FC<{x: number; base: number; w: number; h: number; t: number; color: string; id: string}> = ({x, base, w, h, t, color, id}) => {
  const hh = Math.max(0, h * t);
  return (
    <svg width={w + 16} height={h + 16} style={{position: 'absolute', left: x, top: base - h, overflow: 'visible'}}>
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="7" cy="7" r="3.6" fill={C.ink} opacity={0.35} />
        </pattern>
      </defs>
      <rect x={10} y={h - hh + 10} width={w} height={hh} fill={C.over} style={{mixBlendMode: 'multiply'}} />
      <rect x={0} y={h - hh} width={w} height={hh} fill={color} stroke={C.ink} strokeWidth={6} />
      <rect x={0} y={h - hh} width={w} height={hh} fill={`url(#${id})`} />
    </svg>
  );
};

/** Pop-in wrapper at an absolute position (center origin). */
export const Pop: React.FC<{x: number; y: number; at: number; children: React.ReactNode; rot?: number; len?: number}> = ({x, y, at, children, rot = 0, len = 12}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = pin(f, at, len);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${t})`}}>{children}</div>;
};

export const Source: React.FC<{text: string; x?: number; y?: number; at?: number}> = ({text, x = 70, y = 1000, at = 20}) => <Mono text={`SOURCE: ${text}`} at={at} x={x} y={y} size={18} cps={4} />;
