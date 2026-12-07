import {interpolate} from 'remotion';
import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';
import {NARRATION} from './narration';

export const FPS = 30;
export const CAPTIONS = captionsJson as Caption[];
/** True once the voiceover and its subtitles are in the repo. */
export const HAS_VOICE = CAPTIONS.length > 0;
export const VOICE_FILE = 'tech-voice.mp3';

export type Beat = {anchor: string; chapter?: string};

/**
 * Every scene starts on the first words of a sentence in the narration.
 * Anchors avoid hyphenated words (Wi-Fi), which the subtitles may join or split.
 */
export const BEATS: Beat[] = [
  {anchor: 'see that'},
  {anchor: 'they never found'},
  {anchor: 'in the next few'},
  {anchor: 'the 1970s an', chapter: 'The black hole hunt behind Wi-Fi'},
  {anchor: 'the problem those'},
  {anchor: 'the result zero'},
  {anchor: 'fast forward to'},
  {anchor: 'so they use the same'},
  {anchor: 'in 1996 the'},
  {anchor: 'oh and the name'},
  {anchor: 'speaking of names', chapter: 'The Viking in your earbuds'},
  {anchor: 'in 1996 engineers'},
  {anchor: 'its named after'},
  {anchor: 'it was only supposed'},
  {anchor: 'and that logo'},
  {anchor: 'next stop your kitchen', chapter: 'The melted candy bar'},
  {anchor: 'percy spencer was'},
  {anchor: 'one day standing'},
  {anchor: 'he put popcorn'},
  {anchor: 'raytheon filed'},
  {anchor: 'it wasnt until'},
  {anchor: 'now something you', chapter: 'The wallpaper nobody wanted'},
  {anchor: 'in 1957 two'},
  {anchor: 'nobody wanted bubbly'},
  {anchor: 'so they tried selling'},
  {anchor: 'today sealed air'},
  {anchor: 'quick detour', chapter: 'The wooden box with a tail'},
  {anchor: 'in the 1960s'},
  {anchor: 'why call it'},
  {anchor: 'in 1968'},
  {anchor: 'last one and', chapter: 'Too sticky to use'},
  {anchor: 'its 1942'},
  {anchor: 'nine years later'},
  {anchor: 'in 1958'},
  {anchor: 'so the glue that'},
  {anchor: 'quick recap', chapter: 'Recap'},
  {anchor: 'the lesson'},
  {anchor: 'which one surprised'},
];

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const anchorWords = (a: string) => a.split(' ').map(norm).filter(Boolean);
const SCRIPT_WORDS = NARRATION.split(/\s+/).map(norm).filter(Boolean);
const WORDS_PER_SECOND = 2.55;

const findSeq = (words: string[], seq: string[], from: number) => {
  for (let i = from; i <= words.length - seq.length; i++) {
    if (seq.every((s, k) => words[i + k] === s)) return i;
  }
  return -1;
};

/** Spoken words with their start frame (from the subtitles, or estimated from the script). */
export const WORDS: {w: string; f: number}[] = (() => {
  if (HAS_VOICE) {
    const merged: {w: string; ms: number}[] = [];
    CAPTIONS.forEach((c) => {
      if (merged.length === 0 || /^\s/.test(c.text)) merged.push({w: norm(c.text), ms: c.startMs});
      else merged[merged.length - 1].w += norm(c.text);
    });
    return merged.filter((x) => x.w).map((x) => ({w: x.w, f: Math.round((x.ms / 1000) * FPS)}));
  }
  return SCRIPT_WORDS.map((w, i) => ({w, f: Math.round((i / WORDS_PER_SECOND) * FPS)}));
})();

const computeStarts = () => {
  const starts: number[] = [];
  const words = WORDS.map((x) => x.w);
  let from = 0;
  for (const b of BEATS) {
    const idx = findSeq(words, anchorWords(b.anchor), from);
    if (idx === -1) throw new Error(`Could not find "${b.anchor}" in the ${HAS_VOICE ? 'subtitles' : 'narration'}`);
    starts.push(starts.length === 0 ? 0 : Math.max(0, WORDS[idx].f - (HAS_VOICE ? 5 : 0)));
    from = idx + 1;
  }
  return starts;
};

export const STARTS = computeStarts();
export const TECH_DURATION = HAS_VOICE
  ? Math.round((Math.max(...CAPTIONS.map((c) => c.endMs)) / 1000) * FPS) + 75
  : Math.round((SCRIPT_WORDS.length / WORDS_PER_SECOND) * FPS) + 75;
export const beatLength = (i: number) => (STARTS[i + 1] ?? TECH_DURATION) - STARTS[i];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SPOKEN = CAPTIONS.filter((c) => /[a-z0-9]/i.test(c.text));
/** Music level: ducks under the voice, fades in and out at the ends. */
export const musicVolume = (f: number) => {
  let duck = 0.18;
  if (HAS_VOICE) {
    const ms = (f / FPS) * 1000;
    let dist = Infinity;
    for (const c of SPOKEN) {
      const d = ms < c.startMs ? c.startMs - ms : ms > c.endMs ? ms - c.endMs : 0;
      if (d < dist) dist = d;
    }
    duck = interpolate(dist, [0, 350], [0.075, 0.18], cl);
  }
  const fade = interpolate(f, [0, 15, TECH_DURATION - 60, TECH_DURATION - 1], [0, 1, 1, 0], cl);
  return duck * fade;
};
