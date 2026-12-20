/**
 * Week 5 toolkit (visual upgrade): real CC0 photo textures (Poly Haven), particles, flames,
 * odometer numbers, a 3D-flipping card, and SFX from audio/sfx-kit + Earshot (public/sfx/w5).
 */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, TYPE, cl, lerp, prog} from '../money/archive/kit';
import {W, H} from './engine';

/** One-shot sound from public/sfx/w5. */
export const S5: React.FC<{at: number; file: string; volume?: number; trim?: number}> = ({at, file, volume = 0.45, trim}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={trim} layout="none">
    <Audio src={staticFile(`sfx/w5/${file}.wav`)} volume={volume} />
  </Sequence>
);

/** Photo texture background (CC0 Poly Haven), slowly drifting, lamp-lit with a vignette. */
export const TexBG: React.FC<{src: string; tint?: string; size?: number; light?: string; dark?: number; y?: number}> = ({src, tint = 'rgba(40,24,10,0.35)', size = 1024, light = 'rgba(255,200,130,0.30)', dark = 0.8, y = 36}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#1a120b'}}>
      {/* Real <Img> tiles (awaited by Remotion), kept small and without CSS filters to avoid compositor glitches. */}
      {[0, 1].map((col) =>
        [0, 1, 2].map((row) => (
          <Img
            key={`${col}-${row}`}
            src={staticFile(`tex/${src}.jpg`)}
            style={{position: 'absolute', width: size + 2, left: col * size - ((f * 0.25) % size) + (col === 0 && (f * 0.25) % size > size - 1080 ? 0 : 0), top: row * size * 0.99 - 40 + Math.sin(f / 90) * 10}}
          />
        )),
      )}
      {[0, 1, 2].map((row) => (
        <Img key={`x${row}`} src={staticFile(`tex/${src}.jpg`)} style={{position: 'absolute', width: size + 2, left: 2 * size - ((f * 0.25) % size), top: row * size * 0.99 - 40 + Math.sin(f / 90) * 10}} />
      ))}
      <AbsoluteFill style={{background: tint, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 45% at 50% ${y + Math.sin(f / 110) * 3}%, ${light}, transparent 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(5,3,1,${dark}) 100%)`}} />
    </AbsoluteFill>
  );
};

/** Floating dust / gold flecks catching the light. */
export const Dust: React.FC<{n?: number; color?: string; seed?: string; up?: number}> = ({n = 26, color = 'rgba(255,220,150,0.55)', seed = 'd', up = 0.5}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(n).fill(0).map((_, i) => {
        const x = (random(`${seed}x${i}`) * W + Math.sin(f / 30 + i) * 20 + 4000) % W;
        const y = (random(`${seed}y${i}`) * H - f * (0.3 + random(`${seed}v${i}`) * up * 2) + 8000) % H;
        const s = 2 + random(`${seed}s${i}`) * 6;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / 9 + i));
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: color, opacity: tw, boxShadow: `0 0 ${s * 2}px ${color}`}} />;
      })}
    </AbsoluteFill>
  );
};

/** Rising embers for fire scenes. */
export const Embers: React.FC<{n?: number; x?: number; w?: number; bottom?: number; power?: number; from?: number}> = ({n = 40, x = 540, w = 600, bottom = 1300, power = 1, from = 0}) => {
  const f = useCurrentFrame() - from;
  if (f < 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(n).fill(0).map((_, i) => {
        const life = 40 + random(`el${i}`) * 50;
        const t = ((f + random(`eo${i}`) * life) % life) / life;
        const px = x + (random(`ex${i}`) - 0.5) * w + Math.sin(t * 6 + i) * 30;
        const py = bottom - t * (700 + random(`eh${i}`) * 600) * power;
        const s = (3 + random(`es${i}`) * 7) * (1 - t * 0.6);
        return <div key={i} style={{position: 'absolute', left: px, top: py, width: s, height: s, borderRadius: '50%', background: t < 0.5 ? '#FFE08A' : '#FF7A2A', opacity: (1 - t) * Math.min(1, power), boxShadow: `0 0 ${s * 3}px #FF8A30`}} />;
      })}
    </AbsoluteFill>
  );
};

/** Flickering flame drawn in SVG: teardrop tongues + rising turbulence (deterministic, frame-driven). Anchored at its base (x, y). */
export const Flame: React.FC<{x: number; y: number; h: number; w?: number; seed?: number}> = ({x, y, h, w, seed = 1}) => {
  const f = useCurrentFrame();
  if (h <= 2) return null;
  const ww = w ?? h * 0.6;
  const id = `flm${seed}`;
  const tongues = [
    {dx: 0, k: 1, c: `url(#${id}g0)`},
    {dx: -0.28, k: 0.72, c: `url(#${id}g0)`},
    {dx: 0.3, k: 0.66, c: `url(#${id}g0)`},
    {dx: -0.12, k: 0.62, c: `url(#${id}g1)`},
    {dx: 0.14, k: 0.55, c: `url(#${id}g1)`},
    {dx: 0, k: 0.36, c: `url(#${id}g2)`},
  ];
  return (
    <svg width={ww * 1.6} height={h * 1.25} viewBox={`${-ww * 0.8} ${-h * 1.2} ${ww * 1.6} ${h * 1.25}`} style={{position: 'absolute', left: x - ww * 0.8, top: y - h * 1.2, overflow: 'visible', mixBlendMode: 'screen', pointerEvents: 'none'}}>
      <defs>
        <linearGradient id={`${id}g0`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFB238" />
          <stop offset="0.45" stopColor="#F2561D" />
          <stop offset="1" stopColor="#9E1B0C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}g1`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFF1A8" />
          <stop offset="0.5" stopColor="#FFB238" />
          <stop offset="1" stopColor="#F2561D" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}g2`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFE38A" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.035" numOctaves="2" seed={seed * 97 + Math.floor(f / 3)} result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale={Math.max(24, ww * 0.22)} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g filter={`url(#${id}f)`}>
        {tongues.map((t, i) => {
          const hh = h * t.k * (1 + Math.sin(f * 0.5 + i * 1.9 + seed) * 0.08);
          const hw = ww * 0.5 * (t.k * 0.9 + 0.1);
          const cx = t.dx * ww + Math.sin(f / 7 + i) * ww * 0.03;
          return <path key={i} d={`M${cx - hw} 0 C${cx - hw} ${-hh * 0.35} ${cx - hw * 0.2} ${-hh * 0.6} ${cx + Math.sin(f / 4 + i) * hw * 0.3} ${-hh} C${cx + hw * 0.2} ${-hh * 0.6} ${cx + hw} ${-hh * 0.35} ${cx + hw} 0 Z`} fill={t.c} />;
        })}
      </g>
      <ellipse cx="0" cy="0" rx={ww * 0.55} ry={ww * 0.12} fill="rgba(255,160,60,0.35)" filter="blur(12px)" />
    </svg>
  );
};

/** Big number that rolls up like an odometer, formatted en-US. */
export const Odo: React.FC<{to: number; at: number; len?: number; prefix?: string; suffix?: string; size?: number; color?: string; dec?: number}> = ({to, at, len = 30, prefix = '', suffix = '', size = 140, color = C.ink, dec = 0}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + len], [0, to], {...cl, easing: Easing.out(Easing.cubic)});
  const done = f >= at + len;
  return (
    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: size, color, lineHeight: 1, fontVariantNumeric: 'tabular-nums', transform: `scale(${done ? 1 + Math.max(0, 0.12 - (f - at - len) * 0.02) : 1})`}}>
      {prefix}
      {v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}
      {suffix}
    </div>
  );
};

/** Paper panel for numbers and labels. */
export const Panel: React.FC<{children: React.ReactNode; r?: number; pad?: string; bg?: string; style?: React.CSSProperties}> = ({children, r = -1.5, pad = '16px 30px 20px', bg = C.paper, style}) => (
  <div style={{background: bg, border: `6px solid ${C.ink}`, padding: pad, boxShadow: '0 24px 50px rgba(0,0,0,0.6)', transform: `rotate(${r}deg)`, textAlign: 'center', ...style}}>{children}</div>
);

export const Small: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.faded, size = 30}) => (
  <div style={{fontFamily: TYPE, fontSize: size, letterSpacing: '0.1em', color}}>{children}</div>
);

/** Light sweep across a surface (gloss / foil shine). */
export const Shine: React.FC<{at?: number; every?: number; w?: number; h?: number}> = ({at = 0, every = 60, w = 900, h = 400}) => {
  const f = useCurrentFrame();
  const t = (((f - at) % every) + every) % every / every;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <div style={{position: 'absolute', top: -h, left: lerp(-w * 0.6, w * 1.2, t), width: w * 0.22, height: h * 3, transform: 'rotate(22deg)', background: 'linear-gradient(90deg, transparent, rgba(255,245,210,0.55), transparent)'}} />
    </div>
  );
};

/** Red alarm flash + screen shake helper value. */
export const flash = (f: number, at: number, len = 10) => (f >= at && f < at + len ? 1 - (f - at) / len : 0);

/** Card flip without preserve-3d / backface-visibility (those glitch in headless capture): one face at a time, squashed by cos(deg). */
export const Flip3D: React.FC<{deg: number; w: number; h: number; front: React.ReactNode; back: React.ReactNode; tilt?: number}> = ({deg, w, h, front, back, tilt = 0}) => {
  const c = Math.cos((deg * Math.PI) / 180);
  const showFront = c >= 0;
  const sx = Math.max(0.02, Math.abs(c));
  const skew = Math.sin((deg * Math.PI) / 180) * 6;
  return (
    <div style={{width: w, height: h, transform: `scaleY(${Math.cos((tilt * Math.PI) / 180)}) scaleX(${sx}) skewY(${skew}deg)`, filter: `brightness(${0.75 + 0.25 * sx})`}}>
      {showFront ? front : back}
    </div>
  );
};

/** Ground shadow under floating objects. */
export const Shadow: React.FC<{w: number; y: number; x?: number; o?: number}> = ({w, y, x = 540, o = 0.5}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: w * 0.12, borderRadius: '50%', background: `rgba(0,0,0,${o})`, filter: 'blur(18px)'}} />
);

export const useT = (at: number, len = 12) => {
  const f = useCurrentFrame();
  return prog(f, at, len);
};

export const PhotoImg: React.FC<{src: string; style?: React.CSSProperties}> = ({src, style}) => <Img src={staticFile(src)} style={style} />;
