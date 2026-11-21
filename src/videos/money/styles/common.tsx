import React, {useMemo} from 'react';
import {Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS, MUSIC_FILE, VOICE_FILE, musicVolume} from '../MoneyVideo';

/** Style samples: the hook of the money video (0:00-0:26), told three different ways. */
export const SAMPLE_LEN = 800;

/** Frames where the narration reaches each idea (from the word timings in captions.json). */
export const T = {
  bills: 0, // "There are more hundred-dollar bills..."
  again: 94, // "Read that again."
  never: 155, // "The bill you almost never touch..."
  weird: 266, // "And that's not even the weirdest thing in your wallet."
  paper: 354, // "Your cash isn't really paper."
  life: 408, // "Every bill has a life expectancy..."
  gold: 523, // "There was once a one-hundred-thousand-dollar bill..."
  coin: 643, // "And the U.S. just stopped making a coin..."
  end: 797,
};

export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0..1 between two frames with an ease. */
export const useP = (from: number, to: number, ease: (x: number) => number = Easing.bezier(0.16, 1, 0.3, 1)) => {
  const f = useCurrentFrame();
  return interpolate(f, [from, to], [0, 1], {...cl, easing: ease});
};

/** Overshoot pop (0 → 1 with a small bounce). */
export const popEase = Easing.bezier(0.34, 1.56, 0.64, 1);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Rolling number. */
export const roll = (f: number, from: number, to: number, value: number, decimals = 1) =>
  (interpolate(f, [from, to], [0, value], {...cl, easing: Easing.out(Easing.cubic)})).toFixed(decimals);

/** Current caption page and time, for each style to draw its own subtitles. */
export const useCaptionPage = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 1200}), []);
  const ms = (f / fps) * 1000;
  const page = pages.find((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs));
  return {page, ms};
};

/** Voice + ducked music + short sound effects. */
export const SampleAudio: React.FC<{sfx: {at: number; file: string; volume?: number}[]}> = ({sfx}) => (
  <>
    <Audio src={staticFile(VOICE_FILE)} />
    <Audio src={staticFile(MUSIC_FILE)} volume={musicVolume} />
    {sfx.map((s, i) => (
      <Sequence key={i} from={s.at} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume ?? 0.4} />
      </Sequence>
    ))}
  </>
);

/** Which of the four teaser topics is on screen. */
export const topicAt = (f: number) => (f >= T.coin ? 3 : f >= T.gold ? 2 : f >= T.life ? 1 : f >= T.paper ? 0 : -1);
