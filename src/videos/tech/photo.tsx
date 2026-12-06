import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {C, Grain, HAND, OLD_I, TYPE, cl, lerp} from './kit';

/** Archive colour grade: warm, slightly faded, like an old print. */
export const GRADE = 'sepia(0.35) saturate(0.85) contrast(1.06) brightness(0.97)';
export const GRADE_BW = 'grayscale(1) sepia(0.45) contrast(1.12) brightness(0.98)';

const src = (p: string) => staticFile(`tech-assets/${p}`);

/**
 * A cut-out photo of a real object lying on the desk: soft contact shadow,
 * springs in at `at`, then keeps floating gently.
 */
export const Cut: React.FC<{p: string; w: number; at?: number; r?: number; bw?: boolean; float?: number; style?: React.CSSProperties}> = ({p, w, at = 0, r = 0, bw, float = 1, style}) => {
  const f = useCurrentFrame();
  const sp = f < at ? 0 : spring({frame: f - at, fps: 30, config: {damping: 14, stiffness: 120}});
  const t = Math.min(1, sp);
  const bob = Math.sin((f - at) / 22) * 6 * float;
  const tilt = Math.sin((f - at) / 37) * 1.2 * float;
  return (
    <div style={{width: w, opacity: f < at ? 0 : 1, transform: `translateY(${(1 - sp) * -260 + bob}px) scale(${lerp(1.25, 1, t)}) rotate(${r + tilt + (1 - t) * 8}deg)`, ...style}}>
      <Img src={src(`cut/${p}.png`)} style={{width: '100%', display: 'block', filter: `${bw ? GRADE_BW : GRADE} drop-shadow(0 ${lerp(70, 26, t)}px ${lerp(50, 26, t)}px rgba(0,0,0,0.55)) drop-shadow(0 4px 6px rgba(0,0,0,0.35))`}} />
    </div>
  );
};

/** A printed photograph on newsprint: halftone, grade, border, tape and caption. Slowly zooms inside its frame. */
export const Print: React.FC<{p: string; w: number; h: number; caption?: string; r?: number; bw?: boolean; zoom?: [number, number]; pos?: string; at?: number; dur?: number; tape?: boolean}> = ({p, w, h, caption, r = 0, bw, zoom = [1.05, 1.18], pos = '50% 50%', at = 0, dur = 240, tape = true}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [at, at + dur], zoom, cl);
  const sp = f < at ? 0 : spring({frame: f - at, fps: 30, config: {damping: 15, stiffness: 130}});
  return (
    <div style={{position: 'relative', background: '#F4EEDF', padding: 18, paddingBottom: caption ? 70 : 18, boxShadow: '0 30px 70px rgba(0,0,0,0.55), 0 6px 12px rgba(0,0,0,0.3)', transform: `rotate(${r + (1 - Math.min(1, sp)) * -6}deg) translateY(${(1 - sp) * -200}px) scale(${lerp(1.15, 1, Math.min(1, sp))})`, opacity: f < at ? 0 : 1}}>
      <div style={{width: w, height: h, overflow: 'hidden', position: 'relative', background: '#222'}}>
        <Img src={src(`raw/${p}`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: bw ? GRADE_BW : GRADE}} />
        <AbsoluteFill style={{backgroundImage: `radial-gradient(rgba(28,24,20,0.5) 30%, transparent 32%)`, backgroundSize: '5px 5px', opacity: 0.18, mixBlendMode: 'multiply'}} />
        <AbsoluteFill style={{boxShadow: 'inset 0 0 80px rgba(40,25,10,0.45)'}} />
      </div>
      {caption ? <div style={{position: 'absolute', left: 24, right: 24, bottom: 16, fontFamily: OLD_I, fontSize: 30, color: C.ink, textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{caption}</div> : null}
      {tape ? (
        <>
          <div style={{position: 'absolute', left: -30, top: -14, width: 150, height: 44, background: 'rgba(230,218,180,0.75)', transform: 'rotate(-28deg)', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}} />
          <div style={{position: 'absolute', right: -30, top: -14, width: 150, height: 44, background: 'rgba(230,218,180,0.75)', transform: 'rotate(28deg)', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}} />
        </>
      ) : null}
      <Grain id={`pg${p.replace(/[^a-z0-9]/gi, '')}`} opacity={0.25} />
    </div>
  );
};

/** Full-screen photo with a slow documentary push, inked vignette and grain. */
export const FullPhoto: React.FC<{p: string; from?: [number, number, number]; to?: [number, number, number]; dur: number; bw?: boolean; dim?: number; children?: React.ReactNode}> = ({p, from = [1.08, 0, 0], to = [1.22, 0, 0], dur, bw, dim = 0.15, children}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, Math.max(1, dur)], [0, 1], cl);
  const s = lerp(from[0], to[0], t);
  const x = lerp(from[1], to[1], t);
  const y = lerp(from[2], to[2], t);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#0B0805'}}>
      <Img src={src(`raw/${p}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${x}px, ${y}px) scale(${s})`, filter: bw ? GRADE_BW : GRADE}} />
      <AbsoluteFill style={{background: `rgba(20,12,5,${dim})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(10,6,2,0.75) 100%)'}} />
      <Grain id={`fp${p.replace(/[^a-z0-9]/gi, '')}`} opacity={0.3} />
      {children}
    </AbsoluteFill>
  );
};

/** Typewritten label strip (for photo captions on the desk). */
export const Label: React.FC<{text: string; at?: number; r?: number; size?: number; dark?: boolean}> = ({text, at = 0, r = -2, size = 34, dark}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 8], [0, 1], cl);
  return (
    <div style={{display: 'inline-block', background: dark ? C.ink : C.paper, color: dark ? C.paper : C.ink, fontFamily: TYPE, fontSize: size, padding: '8px 22px', transform: `rotate(${r}deg)`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', clipPath: `inset(0 ${(1 - t) * 100}% 0 0)`, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

/** A light sweep across the frame (for reveals). */
export const Sweep: React.FC<{at: number; len?: number}> = ({at, len = 24}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + len], [-0.3, 1.3], cl);
  if (f < at || f > at + len) return null;
  return <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${t * 100 - 12}%, rgba(255,240,210,0.28) ${t * 100}%, transparent ${t * 100 + 12}%)`, mixBlendMode: 'screen', pointerEvents: 'none'}} />;
};

export const _hand = HAND;
