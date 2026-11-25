/**
 * Hook v2 tools (week 2 re-cut).
 * Lessons from the first uploads: viewers swipe in the first 1-3 seconds, many watch muted.
 * So: the full headline is readable on frame 0, something moves from frame 1, no intro.
 */
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, TYPE, cl, out} from '../money/archive/kit';

/** Huge headline, fully visible on frame 0. `*word*` = red accent. Punches from 1.12 to 1 over the first frames. */
export const HookHeadline: React.FC<{text: string; kicker?: string; size?: number; y?: number}> = ({text, kicker, size = 124, y = 150}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 8], [1.05, 1], {...cl, easing: out});
  const wob = Math.sin(f / 9) * 0.6;
  return (
    <div style={{position: 'absolute', top: y, left: 40, right: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${s}) rotate(${-1.5 + wob * 0.3}deg)`}}>
      {kicker ? (
        <div style={{background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 40, letterSpacing: '0.16em', padding: '8px 26px', marginBottom: 14, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>{kicker}</div>
      ) : null}
      <div style={{background: C.paper, border: `6px solid ${C.ink}`, padding: '18px 30px 24px', boxShadow: '0 24px 50px rgba(0,0,0,0.65)', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 0.98, color: C.ink, textTransform: 'uppercase'}}>
        {text.split(' ').map((w, i) => {
          const acc = w.startsWith('*') && w.endsWith('*');
          return (
            <span key={i} style={{color: acc ? C.red : undefined}}>
              {acc ? w.slice(1, -1) : w}{' '}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Radiating "shock lines" behind the main object, moving from frame 0. */
export const Burst: React.FC<{color?: string; n?: number; r?: number}> = ({color = 'rgba(255,214,150,0.22)', n = 18, r = 1300}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540 1060) rotate(${f * 0.8})`}>
        {new Array(n).fill(0).map((_, i) => {
          const a = (i / n) * Math.PI * 2;
          const b = a + Math.PI / n / 1.6;
          return <path key={i} d={`M0 0 L ${Math.cos(a) * r} ${Math.sin(a) * r} L ${Math.cos(b) * r} ${Math.sin(b) * r} Z`} fill={color} />;
        })}
      </g>
    </svg>
  );
};

/** Opening zoom: the whole hook frame starts pushed in and settles, so frame 1 already moves. */
export const HookZoom: React.FC<{children: React.ReactNode; headline: React.ReactNode}> = ({children, headline}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 14], [1.18, 1], {...cl, easing: out});
  const jx = f < 10 ? (random(`hz${f}`) - 0.5) * 10 * (1 - f / 10) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${s}) translateX(${jx}px)`}}>{children}</AbsoluteFill>
      {headline}
    </AbsoluteFill>
  );
};

/**
 * Keep only some parts of a voiceover. `keeps` are [startMs, endMs] ranges of the ORIGINAL file,
 * the same ranges scripts/cut-voice.sh uses to cut the MP3. Captions are shifted to the new timeline.
 */
export const cutCaptions = (caps: Caption[], keeps: [number, number][]): Caption[] => {
  const res: Caption[] = [];
  let offset = 0;
  for (const [a, b] of keeps) {
    let first = true;
    for (const c of caps) {
      if (c.startMs >= a && c.startMs < b) {
        if (first && !/[a-z0-9]/i.test(c.text)) continue; // stray punctuation from the cut-away sentence
        first = false;
        const s = c.startMs - a + offset;
        const e = Math.min(c.endMs, b) - a + offset;
        res.push({...c, startMs: s, endMs: Math.max(s + 40, e), timestampMs: c.timestampMs === null ? null : s});
      }
    }
    offset += b - a;
  }
  return res;
};
