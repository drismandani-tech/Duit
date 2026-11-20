import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Background} from '../../components/Background';
import {Captions} from '../../components/Captions';
import {SceneWrap} from '../../components/SceneWrap';
import {BODY, COLORS, HEADLINE} from '../../components/theme';
import {C, clamp} from './kit';
import captionsJson from './captions.json';
import {NARRATION} from './narration';
import {BeatProps, H1, H2, H3} from './scenes/hook';
import {C1a, C1b, C1c, C1d, C1e} from './scenes/ch1';
import {C2a, C2b, C2c, C2d, C2e} from './scenes/ch2';
import {C3a, C3b, C3c, C3d, C3e, C3f} from './scenes/ch3';
import {C4a, C4b, C4c, C4d, C4e} from './scenes/ch4';
import {C5a, C5b, C5c, C5d, C5e, C5f} from './scenes/ch5';
import {C6a, C6b, C6c, C6d} from './scenes/ch6';
import {R1, R2, R3, R4} from './scenes/outro';

export const FPS = 30;
export const CAPTIONS = captionsJson as Caption[];
/** True once the voiceover and its subtitles are in the repo. */
export const HAS_VOICE = CAPTIONS.length > 0;
export const VOICE_FILE = 'money-voice.mp3';

export type Beat = {anchor: string; C: React.FC<BeatProps>; glow?: string; chapter?: string; sfx?: string};

/**
 * Every scene starts on the first words of a sentence in the narration.
 * The chapter title (if any) shows over the first seconds of that scene.
 */
export const BEATS: Beat[] = [
  {anchor: 'there are more', C: H1, glow: C.cash},
  {anchor: "and that's not even", C: H2},
  {anchor: "so let's open", C: H3},
  {anchor: 'according to the federal', C: C1a, glow: C.cash, chapter: 'Franklin vs. Washington'},
  {anchor: "that's not a typo", C: C1b, glow: C.cash},
  {anchor: "it wasn't always", C: C1c, glow: C.cash},
  {anchor: 'out of 56.6', C: C1d, glow: C.gold},
  {anchor: "so here's an honest", C: C1e},
  {anchor: "here's the twist", C: C2a, glow: C.blue, chapter: 'Where are all the hundreds?'},
  {anchor: 'think about that', C: C2b, glow: C.cash},
  {anchor: 'and it makes sense', C: C2c, glow: C.gold},
  {anchor: "so the hundred isn't", C: C2d},
  {anchor: 'remember that', C: C2e},
  {anchor: 'you call it paper', C: C3a, glow: COLORS.red, chapter: "Your money isn't paper"},
  {anchor: 'us bills are 75', C: C3b},
  {anchor: 'how tough is it', C: C3c},
  {anchor: 'every bill weighs', C: C3d, glow: C.gold},
  {anchor: "now let's stack", C: C3e, glow: C.blue},
  {anchor: 'and all those hundreds', C: C3f, glow: C.gold},
  {anchor: "here's something most", C: C4a, glow: COLORS.red, chapter: 'Every bill has a life expectancy'},
  {anchor: 'as of may 2025', C: C4b},
  {anchor: 'notice something weird', C: C4c, glow: COLORS.red},
  {anchor: 'meanwhile the hundred', C: C4d, glow: C.gold},
  {anchor: 'and the two dollar bill', C: C4e},
  {anchor: 'today the biggest', C: C5a, glow: C.gold, chapter: "The bills you'll never spend"},
  {anchor: 'the us once had', C: C5b, glow: COLORS.red},
  {anchor: 'plot twist those', C: C5c, glow: COLORS.green},
  {anchor: "and then there's the final", C: C5d, glow: C.gold},
  {anchor: 'but you could never', C: C5e, glow: C.blue},
  {anchor: "there's a fun little", C: C5f, glow: C.gold},
  {anchor: 'from the biggest', C: C6a, chapter: 'The coin that cost too much'},
  {anchor: 'on november 12', C: C6b},
  {anchor: 'the reason is simple', C: C6c, glow: COLORS.red},
  {anchor: "but don't panic", C: C6d, glow: COLORS.green},
  {anchor: "so let's recap", C: R1, glow: COLORS.green, chapter: 'Recap'},
  {anchor: 'next time you open', C: R2},
  {anchor: 'if this made you', C: R3, glow: COLORS.red},
  {anchor: 'now go check', C: R4},
];

// ---------- timing ----------
const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const anchorWords = (a: string) => a.split(' ').map(norm).filter(Boolean);

/** Narration words (used for estimates before the voiceover exists). */
const SCRIPT_WORDS = NARRATION.split(/[\s-]+/).map(norm).filter(Boolean);
const WORDS_PER_SECOND = 2.6;

const findSeq = (words: string[], seq: string[], from: number) => {
  for (let i = from; i <= words.length - seq.length; i++) {
    if (seq.every((s, k) => words[i + k] === s)) return i;
  }
  return -1;
};

const computeStarts = () => {
  const starts: number[] = [];
  if (HAS_VOICE) {
    // Whisper splits words into pieces ("that", "'s"); a new word starts with a space.
    const merged: {w: string; i: number}[] = [];
    CAPTIONS.forEach((c, i) => {
      if (merged.length === 0 || /^\s/.test(c.text)) merged.push({w: norm(c.text), i});
      else merged[merged.length - 1].w += norm(c.text);
    });
    const spoken = merged.filter((x) => x.w);
    const words = spoken.map((x) => x.w);
    let from = 0;
    for (const b of BEATS) {
      const idx = findSeq(words, anchorWords(b.anchor), from);
      if (idx === -1) throw new Error(`Could not find "${b.anchor}" in the subtitles`);
      const ms = CAPTIONS[spoken[idx].i].startMs;
      starts.push(starts.length === 0 ? 0 : Math.max(0, Math.round((ms / 1000) * FPS) - 5));
      from = idx + 1;
    }
  } else {
    let from = 0;
    for (const b of BEATS) {
      const idx = findSeq(SCRIPT_WORDS, anchorWords(b.anchor), from);
      if (idx === -1) throw new Error(`Could not find "${b.anchor}" in the narration`);
      starts.push(Math.round((idx / WORDS_PER_SECOND) * FPS));
      from = idx + 1;
    }
  }
  return starts;
};

export const STARTS = computeStarts();
export const MONEY_DURATION = HAS_VOICE
  ? Math.round((Math.max(...CAPTIONS.map((c) => c.endMs)) / 1000) * FPS) + 75
  : Math.round((SCRIPT_WORDS.length / WORDS_PER_SECOND) * FPS) + 75;
export const beatLength = (i: number) => (STARTS[i + 1] ?? MONEY_DURATION) - STARTS[i];

// Chapter list for the progress bar at the top.
const CHAPTERS = BEATS.map((b, i) => ({b, i})).filter((x) => x.b.chapter);

const CHAPTER_CARD = 70; // frames the chapter title is shown on its own

const ChapterCard: React.FC<{num: number; title: string}> = ({num, title}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [0, 10], [0, 1], clamp);
  const outP = interpolate(frame, [CHAPTER_CARD - 12, CHAPTER_CARD], [0, 1], clamp);
  const wipe = interpolate(frame, [4, 22], [0, 1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, opacity: 1 - outP, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20}}>
      <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: COLORS.copper, opacity: inP}}>
        {title === 'Recap' ? 'WRAPPING UP' : `CHAPTER ${num}`}
      </div>
      <div style={{fontFamily: HEADLINE, fontSize: 140, color: COLORS.white, textTransform: 'uppercase', transform: `translateY(${(1 - inP) * 40}px)`, opacity: inP}}>
        {title}
      </div>
      <div style={{height: 10, width: 700 * wipe, background: COLORS.copper, borderRadius: 10}} />
    </AbsoluteFill>
  );
};

/** Thin chapter progress bar along the top edge. */
const ChapterBar: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < STARTS[CHAPTERS[0].i]) return null;
  return (
    <div style={{position: 'absolute', top: 28, left: 60, right: 60, display: 'flex', gap: 10, opacity: 0.85}}>
      {CHAPTERS.map(({b, i}, k) => {
        const s = STARTS[i];
        const e = CHAPTERS[k + 1] ? STARTS[CHAPTERS[k + 1].i] : MONEY_DURATION;
        const p = interpolate(frame, [s, e], [0, 1], clamp);
        const active = p > 0 && p < 1;
        return (
          <div key={i} style={{flex: e - s, display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{height: 8, borderRadius: 8, background: '#ffffff22', overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${p * 100}%`, background: COLORS.copper}} />
            </div>
            <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 22, color: COLORS.white, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textTransform: 'uppercase', letterSpacing: 1}}>
              {active ? b.chapter : ''}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Background music: "Patience" by Dyalla (YouTube Audio Library), looped. Placeholder until Deri picks a track.
export const MUSIC_FILE = 'music-patience-dyalla.mp3';
const SPOKEN = CAPTIONS.filter((c) => /[a-z0-9]/i.test(c.text));
export const musicVolume = (f: number) => {
  let duck = 0.18;
  if (HAS_VOICE) {
    const ms = (f / FPS) * 1000;
    let dist = Infinity;
    for (const c of SPOKEN) {
      const d = ms < c.startMs ? c.startMs - ms : ms > c.endMs ? ms - c.endMs : 0;
      if (d < dist) dist = d;
    }
    duck = interpolate(dist, [0, 350], [0.09, 0.2], clamp);
  }
  const fade = interpolate(f, [0, 15, MONEY_DURATION - 60, MONEY_DURATION - 1], [0, 1, 1, 0], clamp);
  return duck * fade;
};

export const MoneyVideo: React.FC = () => {
  let chapterNum = 0;
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      {BEATS.map((b, i) => {
        const d = beatLength(i);
        const hasCard = Boolean(b.chapter);
        if (hasCard) chapterNum++;
        const offset = hasCard ? CHAPTER_CARD - 14 : 0;
        const Scene = b.C;
        return (
          <Sequence key={i} from={STARTS[i]} durationInFrames={d} name={`${i + 1}. ${b.anchor}`}>
            <Background glow={b.glow} />
            <Sequence from={offset} durationInFrames={d - offset} layout="none">
              <SceneWrap durationInFrames={d - offset}>
                <Scene d={d - offset} />
              </SceneWrap>
            </Sequence>
            {hasCard ? (
              <Sequence durationInFrames={CHAPTER_CARD}>
                <ChapterCard num={chapterNum} title={b.chapter!} />
              </Sequence>
            ) : null}
            {i > 0 ? <Audio src={staticFile(hasCard ? 'sfx/stamp.wav' : 'sfx/whoosh.wav')} volume={hasCard ? 0.3 : 0.25} /> : null}
          </Sequence>
        );
      })}
      <ChapterBar />
      {HAS_VOICE ? (
        <>
          <Captions captions={CAPTIONS} top={925} fontSize={58} side={240} />
          <Audio src={staticFile(VOICE_FILE)} />
        </>
      ) : null}
      <Audio src={staticFile(MUSIC_FILE)} loop volume={musicVolume} />
    </AbsoluteFill>
  );
};
