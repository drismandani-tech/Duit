import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, Grain} from './core';
import {EASE, MONO, P, SANS, SERIF} from './theme';

const out = Easing.bezier(...EASE.out);
const inOut = Easing.bezier(...EASE.inOut);

export const OVERLAP = 14;

/**
 * Wraps every scene: it flies in from behind the camera (scale + depth blur)
 * and on exit is pushed past the camera while the next scene arrives.
 */
export const BeatWrap: React.FC<{d: number; children: React.ReactNode; accent: string; first?: boolean}> = ({d, children, accent, first}) => {
  const f = useCurrentFrame();
  const inT = first ? 1 : interpolate(f, [0, 16], [0, 1], {...clamp, easing: out});
  const outT = interpolate(f, [d - 2, d + OVERLAP], [0, 1], {...clamp, easing: inOut});
  const scale = lerp(0.88, 1, inT) * lerp(1, 1.18, outT);
  const blur = (1 - inT) * 18 + outT * 22;
  const opacity = Math.min(1, inT * 1.4) * (1 - outT);
  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill style={{background: `radial-gradient(45% 55% at 50% 42%, ${accent}22 0%, transparent 70%)`}} />
      <AbsoluteFill style={{transform: `scale(${scale})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const CHAPTER_LEN = 78;

/** Editorial chapter opener: panels wipe in, outlined numeral, serif title. */
export const ChapterOpener: React.FC<{num: number; total: number; title: string; kicker?: string}> = ({num, total, title, kicker}) => {
  const f = useCurrentFrame();
  const wipeIn = interpolate(f, [0, 14], [0, 1], {...clamp, easing: inOut});
  const wipeOut = interpolate(f, [CHAPTER_LEN - 16, CHAPTER_LEN], [0, 1], {...clamp, easing: inOut});
  const t = interpolate(f, [8, 34], [0, 1], {...clamp, easing: out});
  const rule = interpolate(f, [12, 40], [0, 1], {...clamp, easing: out});
  const numStr = String(num).padStart(2, '0');
  const words = title.split(' ');
  return (
    <AbsoluteFill style={{clipPath: `inset(0 ${wipeOut * 100}% 0 ${(1 - wipeIn) * 100}%)`}}>
      <AbsoluteFill style={{background: P.ink}} />
      <AbsoluteFill style={{background: `radial-gradient(60% 70% at 70% 50%, ${P.green}14, transparent 70%)`}} />
      <div
        style={{
          position: 'absolute',
          right: 90,
          top: 120,
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 620,
          lineHeight: 0.8,
          letterSpacing: '-0.06em',
          color: 'transparent',
          WebkitTextStroke: `2px ${P.faint}`,
          transform: `translateX(${(1 - t) * 120}px)`,
          opacity: t,
        }}
      >
        {numStr}
      </div>
      <div style={{position: 'absolute', left: 140, top: 330, width: 1200}}>
        <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: '0.24em', color: P.green, opacity: t}}>
          {kicker ?? `CHAPTER ${numStr} / ${String(total).padStart(2, '0')}`}
        </div>
        <div style={{height: 2, width: 520 * rule, background: P.green, margin: '26px 0 30px'}} />
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 28px'}}>
          {words.map((w, i) => {
            const wt = interpolate(f, [12 + i * 3, 32 + i * 3], [0, 1], {...clamp, easing: out});
            const serif = i === words.length - 1 && words.length > 1;
            return (
              <span key={i} style={{overflow: 'hidden', display: 'inline-block', paddingBottom: 14}}>
                <span
                  style={{
                    display: 'inline-block',
                    transform: `translateY(${(1 - wt) * 110}%)`,
                    fontFamily: serif ? SERIF : SANS,
                    fontStyle: serif ? 'italic' : 'normal',
                    fontWeight: serif ? 400 : 900,
                    fontSize: serif ? 150 : 130,
                    letterSpacing: serif ? '-0.01em' : '-0.04em',
                    lineHeight: 1,
                    color: serif ? P.green : P.paper,
                  }}
                >
                  {w}
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <Grain opacity={0.12} />
    </AbsoluteFill>
  );
};

/** Light-leak flash used on big moments. */
export const Flash: React.FC<{at: number; color?: string}> = ({at, color = '#FFE7C2'}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 3, at + 22], [0, 0.55, 0], clamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: `radial-gradient(70% 60% at 30% 40%, ${color}, transparent 70%)`, opacity: o, mixBlendMode: 'screen'}} />;
};
