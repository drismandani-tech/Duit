import React, {createContext, useContext, useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadOld} from '@remotion/google-fonts/OldStandardTT';
import {loadFont as loadType} from '@remotion/google-fonts/SpecialElite';
import {loadFont as loadHand} from '@remotion/google-fonts/Caveat';
import {CAPTIONS, FPS} from '../MoneyVideo';
import {BillFace} from '../pro/Bill3D';

export const {fontFamily: DISPLAY} = loadPlayfair('normal', {weights: ['700', '900'], subsets: ['latin']});
export const {fontFamily: DISPLAY_I} = loadPlayfair('italic', {weights: ['700', '900'], subsets: ['latin']});
export const {fontFamily: OLD} = loadOld('normal', {weights: ['400', '700'], subsets: ['latin']});
export const {fontFamily: OLD_I} = loadOld('italic', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: TYPE} = loadType('normal', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: HAND} = loadHand('normal', {weights: ['700'], subsets: ['latin']});

export const C = {
  desk: '#2A211A',
  paper: '#ECE2CA',
  paper2: '#E2D5B6',
  paper3: '#D8C8A2',
  ink: '#1C1814',
  faded: '#5C5246',
  red: '#A8261C',
  manila: '#D9B77A',
  gold: '#B8862B',
  green: '#3E5B3A',
};

export const SEPIA = 'grayscale(1) sepia(0.55) contrast(1.15) brightness(0.95)';
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const back = Easing.bezier(0.34, 1.56, 0.64, 1);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const prog = (f: number, from: number, len: number, e: (x: number) => number = ease) => interpolate(f, [from, from + len], [0, 1], {...cl, easing: e});

/* ---------------- word cues: sync animation to the narration ---------------- */
export type BeatInfo = {start: number; d: number};
export const BeatCtx = createContext<BeatInfo>({start: 0, d: 300});

const normW = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const WORDS = (() => {
  const merged: {w: string; ms: number}[] = [];
  CAPTIONS.forEach((c) => {
    if (merged.length === 0 || /^\s/.test(c.text)) merged.push({w: normW(c.text), ms: c.startMs});
    else merged[merged.length - 1].w += normW(c.text);
  });
  return merged.filter((x) => x.w).map((x) => ({w: x.w, f: Math.round((x.ms / 1000) * FPS)}));
})();

/**
 * Local frame (inside the current beat) where a phrase is spoken.
 * Searches from the beat start; falls back to a fraction of the beat.
 */
export const useCue = (phrase: string, fallback = 0.5): number => {
  const {start, d} = useContext(BeatCtx);
  return useMemo(() => {
    const seq = phrase.split(/[\s-]+/).map(normW).filter(Boolean);
    const i0 = WORDS.findIndex((w) => w.f >= start - 2);
    if (i0 >= 0) {
      for (let i = i0; i < WORDS.length && WORDS[i].f < start + d + 30; i++) {
        if (seq.every((s, k) => WORDS[i + k]?.w === s)) return Math.max(0, WORDS[i].f - start);
      }
    }
    return Math.round(d * fallback);
  }, [phrase, start, d, fallback]);
};

/* ---------------- textures ---------------- */
export const Grain: React.FC<{id: string; opacity?: number; freq?: number}> = ({id, opacity = 0.5, freq = 0.9}) => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity}}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="2" seed={f % 6} />
        <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 0.6 0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
};

/** A sheet of aged newsprint: stains, fold crease, burnt edges, grain. */
export const Sheet: React.FC<{w: number; h: number; id: string; children?: React.ReactNode; tone?: string; fold?: boolean; style?: React.CSSProperties; pad?: string}> = ({w, h, id, children, tone = C.paper, fold = true, style, pad = '50px 64px'}) => (
  <div style={{position: 'absolute', width: w, height: h, background: tone, boxShadow: '0 30px 90px rgba(0,0,0,0.55), 0 6px 14px rgba(0,0,0,0.3)', padding: pad, boxSizing: 'border-box', overflow: 'hidden', ...style}}>
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <filter id={`${id}st`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed={id.length * 7} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.38  0 0 0 0 0.15  0 0 0 0.55 -0.12" />
      </filter>
      <rect width={w} height={h} filter={`url(#${id}st)`} />
    </svg>
    {fold ? <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 2, height: 4, background: 'linear-gradient(rgba(0,0,0,0.12), rgba(255,255,255,0.25))'}} /> : null}
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(120,80,25,0.4) 100%)', pointerEvents: 'none'}} />
    <div style={{position: 'relative', height: '100%'}}>{children}</div>
    <Grain id={`${id}g`} opacity={0.5} />
  </div>
);

/** Grey bars standing in for unreadable small print. */
export const Lines: React.FC<{n: number; w: number; seed: string; gap?: number; o?: number}> = ({n, w, seed, gap = 22, o = 0.3}) => (
  <div>
    {new Array(n).fill(0).map((_, i) => (
      <div key={i} style={{height: 9, marginBottom: gap - 9, width: i === n - 1 ? w * 0.6 : w * (0.88 + random(`${seed}${i}`) * 0.12), background: C.faded, opacity: o, borderRadius: 2}} />
    ))}
  </div>
);

/** A sound effect at a local frame. */
export const Sfx: React.FC<{at: number; file: string; volume?: number}> = ({at, file, volume = 0.4}) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none">
    <Audio src={staticFile(`sfx/archive/${file}.wav`)} volume={volume} />
  </Sequence>
);

/* ---------------- text effects ---------------- */
/** Typewriter reveal with a blinking caret. */
export const Typed: React.FC<{text: string; from: number; cps?: number; style?: React.CSSProperties; caret?: boolean; sound?: boolean}> = ({text, from, cps = 1.3, style, caret = true, sound = true}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - from) * cps));
  const show = caret && f >= from && n < text.length + 8 && Math.floor(f / 6) % 2 === 0;
  const dur = Math.min(48, Math.ceil(text.length / cps));
  return (
    <span style={style}>
      {text.slice(0, n)}
      <span style={{opacity: show ? 1 : 0}}>▌</span>
      {sound ? (
        <Sequence from={Math.max(0, Math.round(from))} durationInFrames={dur} layout="none">
          <Audio src={staticFile('sfx/archive/typing.wav')} volume={0.16} />
        </Sequence>
      ) : null}
    </span>
  );
};

/** Headline that stamps down word by word (letterpress feel). */
export const Press: React.FC<{text: string; from: number; size: number; color?: string; font?: string; gap?: number; stagger?: number; align?: 'center' | 'left'; upper?: boolean; lh?: number}> = ({text, from, size, color = C.ink, font = DISPLAY, gap = 0.25, stagger = 3, align = 'center', upper, lh = 1}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: `${gap}em`, fontFamily: font, fontWeight: 900, fontSize: size, color, lineHeight: lh, textTransform: upper ? 'uppercase' : undefined}}>
      {words.map((w, i) => {
        const t = prog(f, from + i * stagger, 9, back);
        const acc = w.startsWith('*') && w.endsWith('*');
        return (
          <span key={i} style={{display: 'inline-block', transform: `scale(${lerp(1.8, 1, t)})`, opacity: t > 0 ? Math.min(1, t * 2) : 0, filter: t < 1 ? `blur(${(1 - t) * 6}px)` : undefined, color: acc ? C.red : undefined, fontStyle: acc ? 'italic' : undefined}}>
            {acc ? w.slice(1, -1) : w}
          </span>
        );
      })}
    </div>
  );
};

/** Red pencil stroke that draws itself. */
export const Pencil: React.FC<{d: string; t: number; w: number; h: number; style?: React.CSSProperties; color?: string; sw?: number}> = ({d, t, w, h, style, color = C.red, sw = 7}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
    <path d={d} pathLength={1} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - t} opacity="0.88" />
  </svg>
);

/** Rubber stamp that slams in with a little overshoot. */
export const Stamp: React.FC<{text: string; at: number; color?: string; r?: number; size?: number; style?: React.CSSProperties}> = ({text, at, color = C.red, r = -10, size = 56, style}) => {
  const f = useCurrentFrame();
  const t = prog(f, at, 7, Easing.out(Easing.cubic));
  const snd = <Sfx at={at + 4} file="stamp" volume={0.5} />;
  if (f < at) return snd;
  const ink = prog(f, at + 3, 10, Easing.out(Easing.cubic));
  const jolt = f >= at + 5 && f < at + 11 ? Math.sin((f - at - 5) * 2.2) * (1 - (f - at - 5) / 6) * 0.06 : 0;
  return (
    <>
    {snd}
    <div style={{position: 'relative', display: 'inline-block', ...(style && (style.position === 'absolute') ? {position: 'absolute', left: style.left, top: style.top, right: style.right, bottom: style.bottom} : {})}}>
    {f >= at + 3
      ? Array.from({length: 9}).map((_, i) => {
          const a = random(`sa${text}${i}`) * Math.PI * 2;
          const dist = (0.6 + random(`sd${text}${i}`) * 0.5) * size * 2.2 * ink;
          const sz = 4 + random(`sz${text}${i}`) * size * 0.16;
          return <div key={i} style={{position: 'absolute', left: '50%', top: '50%', width: sz, height: sz, borderRadius: '50%', background: color, opacity: 0.75 * (1 - prog(f, at + 40, 30)), transform: `translate(${Math.cos(a) * dist - sz / 2}px, ${Math.sin(a) * dist * 0.6 - sz / 2}px)`, mixBlendMode: 'multiply'}} />;
        })
      : null}
    <div
      style={{
        fontFamily: DISPLAY,
        fontWeight: 900,
        fontSize: size,
        color,
        border: `${Math.max(4, size / 10)}px double ${color}`,
        padding: `${size * 0.08}px ${size * 0.4}px`,
        letterSpacing: '0.06em',
        transform: `rotate(${r}deg) scale(${lerp(2.2, 1, t) + jolt})`,
        filter: `drop-shadow(0 ${lerp(30, 3, t)}px ${lerp(26, 4, t)}px rgba(60,20,10,${lerp(0.1, 0.25, t)}))`,
        opacity: t * 0.88,
        mixBlendMode: 'multiply',
        whiteSpace: 'nowrap',
        textTransform: 'uppercase',
        maskImage: 'radial-gradient(circle at 30% 40%, #000 50%, rgba(0,0,0,0.6) 68%, #000 86%)',
        WebkitMaskImage: 'radial-gradient(circle at 30% 40%, #000 50%, rgba(0,0,0,0.6) 68%, #000 86%)',
        ...style,
      }}
    >
      {text}
    </div>
    </div>
    </>
  );
};

/** Handwritten red note. */
export const Note: React.FC<{text: string; at: number; size?: number; r?: number; color?: string; style?: React.CSSProperties}> = ({text, at, size = 54, r = -4, color = C.red, style}) => {
  const f = useCurrentFrame();
  const t = prog(f, at, 14);
  if (f < at) return null;
  return (
    <div style={{fontFamily: HAND, fontSize: size, color, transform: `rotate(${r}deg)`, clipPath: `inset(-20% ${(1 - t) * 100}% -20% -5%)`, whiteSpace: 'nowrap', ...style}}>
      {text}
    </div>
  );
};

/** Rolling number. */
export const roll = (f: number, from: number, len: number, value: number, dec = 1) => interpolate(f, [from, from + len], [0, value], {...cl, easing: Easing.out(Easing.cubic)}).toFixed(dec);

/* ---------------- images ---------------- */
/** Engraved-look banknote illustration (original design, sepia). */
export const Note$: React.FC<{value: string; w: number; id: string; tone?: 'green' | 'gold' | 'worn'; style?: React.CSSProperties}> = ({value, w, id, tone = 'green', style}) => (
  <div style={{width: w, height: w * (220 / 520), filter: SEPIA, boxShadow: '0 10px 24px rgba(0,0,0,0.35)', ...style}}>
    <BillFace value={value} tone={tone} id={id} />
  </div>
);

/** Photo with white border and corner mounts, like a pasted archive print. */
export const Photo: React.FC<{w: number; h: number; children: React.ReactNode; caption?: string; r?: number; style?: React.CSSProperties}> = ({w, h, children, caption, r = 0, style}) => (
  <div style={{background: '#F4EEDF', padding: 16, paddingBottom: caption ? 56 : 16, boxShadow: '0 14px 34px rgba(0,0,0,0.4)', transform: `rotate(${r}deg)`, position: 'relative', ...style}}>
    <div style={{width: w, height: h, background: C.paper3, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: SEPIA, position: 'relative'}}>{children}</div>
    {caption ? <div style={{position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center', fontFamily: HAND, fontSize: 36, color: C.ink}}>{caption}</div> : null}
    {[
      {left: -6, top: -6, r: 0},
      {right: -6, top: -6, r: 90},
      {right: -6, bottom: -6, r: 180},
      {left: -6, bottom: -6, r: 270},
    ].map((p, i) => (
      <div key={i} style={{position: 'absolute', ...p, width: 34, height: 34, background: 'linear-gradient(135deg, #2B241C 50%, transparent 50%)', transform: `rotate(${p.r}deg)`, opacity: 0.85}} />
    ))}
  </div>
);

/** Halftone dot overlay, like a printed newspaper photo. */
export const Halftone: React.FC<{o?: number; size?: number}> = ({o = 0.22, size = 7}) => (
  <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.ink} 32%, transparent 34%)`, backgroundSize: `${size}px ${size}px`, opacity: o, mixBlendMode: 'multiply', pointerEvents: 'none'}} />
);

/** Documentary camera: eases between framing keyframes (x/y in px, s = scale, r = degrees). */
export const useCam = (keys: {f: number; x?: number; y?: number; s?: number; r?: number}[]) => {
  const f = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const o = {...cl, easing: ease};
  const v = (k: 'x' | 'y' | 's' | 'r', def: number) => (keys.length < 2 ? keys[0]?.[k] ?? def : interpolate(f, fs, keys.map((kk) => kk[k] ?? def), o));
  const x = v('x', 0);
  const y = v('y', 0);
  const s = v('s', 1);
  const r = v('r', 0);
  return `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`;
};

/** Centered stage that holds a "camera" transform. */
export const Stage: React.FC<{cam: string; children: React.ReactNode}> = ({cam, children}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'relative', width: 0, height: 0, transform: cam}}>{children}</div>
  </AbsoluteFill>
);

/** Place a child centered at (x, y) on the stage. */
export const At: React.FC<{x: number; y: number; r?: number; s?: number; children: React.ReactNode; z?: number; style?: React.CSSProperties}> = ({x, y, r = 0, s = 1, children, z, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`, zIndex: z, width: 'max-content', ...style}}>{children}</div>
);

/** Drop-in: paper lands on the desk (falls, rotates, settles). */
export const useDrop = (at: number, from: {x?: number; y?: number; r?: number} = {}) => {
  const f = useCurrentFrame();
  const sp = f < at ? 0 : spring({frame: f - at, fps: FPS, config: {damping: 13, stiffness: 150, mass: 0.9}});
  const t = Math.min(1, sp);
  const sq = Math.max(0, sp - 1); // overshoot = squash on landing
  const lift = 1 - t;
  return {
    t,
    style: {
      opacity: f < at ? 0 : 1,
      transform: `translate(${(from.x ?? 0) * (1 - sp)}px, ${(from.y ?? -900) * (1 - sp)}px) rotate(${(from.r ?? -8) * (1 - sp)}deg) scale(${lerp(1.08, 1, t) * (1 + sq * 0.22)}, ${lerp(1.08, 1, t) * (1 - sq * 0.3)})`,
      filter: lift > 0.02 ? `drop-shadow(${lift * 40}px ${lift * 70 + 10}px ${lift * 40 + 10}px rgba(0,0,0,${0.25 + lift * 0.25}))` : undefined,
    } as React.CSSProperties,
  };
};
