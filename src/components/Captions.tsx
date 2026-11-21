import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import {COLORS, BODY} from './theme';

/** Word-by-word subtitles; the word being spoken pops and turns copper. */
export const Captions: React.FC<{captions: Caption[]; top?: number; fontSize?: number; side?: number}> = ({
  captions,
  top = 1530,
  fontSize = 74,
  side = 90,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const {pages} = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: captions.filter((c) => !/^\s*\[.*\]\s*$/.test(c.text)),
        combineTokensWithinMilliseconds: 900,
      }),
    [captions],
  );
  const page = pages.find((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs + 400));
  if (!page) return null;
  const pageFrame = ((ms - page.startMs) / 1000) * fps;
  const enter = spring({frame: pageFrame, fps, config: {damping: 14, stiffness: 220}});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top,
          left: side,
          right: side,
          textAlign: 'center',
          fontFamily: BODY,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.15,
          textTransform: 'uppercase',
          transform: `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
        }}
      >
        {page.tokens.map((t, i) => {
          const active = ms >= t.fromMs && ms < t.toMs;
          const newWord = i > 0 && /^\s/.test(t.text);
          return (
            <span
              key={i}
              style={{
                color: active ? COLORS.copperLight : COLORS.white,
                display: 'inline-block',
                marginLeft: newWord ? '0.34em' : 0,
                transform: `scale(${active ? 1.07 : 1})`,
                WebkitTextStroke: `${Math.round(fontSize * 0.135)}px #000`,
                paintOrder: 'stroke fill',
                textShadow: '0 6px 18px rgba(0,0,0,0.7)',
              }}
            >
              {t.text.trim()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
