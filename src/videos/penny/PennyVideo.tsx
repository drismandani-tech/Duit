import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Background} from '../../components/Background';
import {Captions} from '../../components/Captions';
import {SceneWrap} from '../../components/SceneWrap';
import {COLORS} from '../../components/theme';
import {CAPTIONS, FPS, SCENE_STARTS, TOTAL_FRAMES, sceneLength} from './timing';
import {S1Hook} from './S1Hook';
import {S2Cost} from './S2Cost';
import {S3Doubled} from './S3Doubled';
import {S4LastOne} from './S4LastOne';
import {S5Years} from './S5Years';
import {S6StillOut} from './S6StillOut';
import {S7Retired} from './S7Retired';

type Sfx = {at: number; file: string; volume?: number};

// Sound effects, timed in frames from the start of each scene.
const SCENES: {C: React.FC; glow?: string; sfx: Sfx[]}[] = [
  {C: S1Hook, sfx: [{at: 12, file: 'thud'}, {at: 27, file: 'stamp'}, {at: 31, file: 'stamp', volume: 0.3}, {at: 62, file: 'pop'}]},
  {C: S2Cost, glow: COLORS.red, sfx: [{at: 14, file: 'tick', volume: 0.25}, {at: 44, file: 'tick', volume: 0.25}, {at: 62, file: 'ding', volume: 0.3}]},
  {C: S3Doubled, glow: COLORS.red, sfx: [{at: 30, file: 'whoosh', volume: 0.3}, {at: 70, file: 'pop'}]},
  {C: S4LastOne, sfx: [{at: 12, file: 'whoosh', volume: 0.25}, {at: 24, file: 'whoosh', volume: 0.25}, {at: 46, file: 'stamp'}, {at: 92, file: 'ding', volume: 0.3}]},
  {C: S5Years, sfx: [{at: 4, file: 'tick', volume: 0.25}, {at: 34, file: 'tick', volume: 0.25}, {at: 68, file: 'thud'}]},
  {C: S6StillOut, glow: COLORS.green, sfx: [{at: 0, file: 'pop'}, {at: 20, file: 'thud', volume: 0.3}, {at: 45, file: 'thud', volume: 0.3}, {at: 110, file: 'ding', volume: 0.3}]},
  {C: S7Retired, sfx: [{at: 18, file: 'whoosh', volume: 0.3}, {at: 70, file: 'pop'}]},
];

export const PENNY_DURATION = TOTAL_FRAMES;

// Background music: "Patience" by Dyalla (YouTube Audio Library).
const MUSIC_START_SECONDS = 4.5; // skip the quiet intro so the beat hits with the hook
const SPOKEN = CAPTIONS.filter((c) => /[a-z0-9]/i.test(c.text));

// Music gets quieter while the narrator talks (ducking) and fades in/out.
const musicVolume = (f: number) => {
  const ms = (f / FPS) * 1000;
  let dist = Infinity;
  for (const c of SPOKEN) {
    const d = ms < c.startMs ? c.startMs - ms : ms > c.endMs ? ms - c.endMs : 0;
    if (d < dist) dist = d;
  }
  const duck = interpolate(dist, [0, 350], [0.13, 0.28], {extrapolateRight: 'clamp'});
  const fade = interpolate(f, [0, 8, TOTAL_FRAMES - 40, TOTAL_FRAMES - 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return duck * fade;
};

export const PennyVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {SCENES.map(({C, glow, sfx}, i) => {
        const d = sceneLength(i);
        return (
          <Sequence key={i} from={SCENE_STARTS[i]} durationInFrames={d} name={`Scene ${i + 1}`}>
            <Background glow={glow} />
            <SceneWrap durationInFrames={d}>
              <C />
            </SceneWrap>
            {i > 0 ? <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} /> : null}
            {sfx
              .filter((s) => s.at < d)
              .map((s, k) => (
                <Sequence key={k} from={s.at} layout="none">
                  <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume ?? 0.45} />
                </Sequence>
              ))}
          </Sequence>
        );
      })}
      <Captions captions={CAPTIONS} />
      <Audio src={staticFile('penny-voice.mp3')} />
      <Audio src={staticFile('music-patience-dyalla.mp3')} startFrom={Math.round(MUSIC_START_SECONDS * FPS)} volume={musicVolume} />
    </AbsoluteFill>
  );
};
