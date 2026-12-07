import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {BEATS, HAS_VOICE, TECH_DURATION, STARTS, VOICE_FILE, beatLength, musicVolume} from './timing';
import {ArchiveCaptions, BeatWrap, CHAPTER_LEN, ChapterPaper, Desk, FilmLook, OVERLAP, Trans} from './frame';
import {BeatCtx, C, CamSafe, TYPE} from './kit';
import {SCENES, SCENES_ILLUS, SceneDef} from './scenes';


type Sfx = {at: number; file: string; volume?: number};

/** Sound that goes with each transition. */
const TRANS_SFX: Record<Trans, Sfx | null> = {
  slide: {at: 0, file: 'paper', volume: 0.45},
  flip: {at: 0, file: 'paper', volume: 0.5},
  drop: {at: 8, file: 'thud', volume: 0.45},
  ink: {at: 0, file: 'whoosh', volume: 0.3},
  burn: {at: 0, file: 'flash', volume: 0.4},
  whip: {at: 0, file: 'whoosh', volume: 0.35},
  zoom: {at: 0, file: 'whoosh', volume: 0.25},
  none: null,
};

const CHAPTERS = BEATS.map((b, i) => ({b, i})).filter((x) => x.b.chapter);

/**
 * Background music per chapter (YouTube Audio Library tracks Deri picked).
 * Gains level every track to about -11 LUFS before ducking under the voice.
 */
const TRACKS: {file: string; gain: number}[] = [
  {file: 'temple-of-air', gain: 1.17}, // hook: airy, space mystery
  {file: 'twinkle', gain: 0.88}, // ch1: black hole hunt, gentle wonder
  {file: 'sanctus', gain: 0.6}, // ch2: the Viking king (dense choir: kept low under the voice)
  {file: 'funk-it', gain: 0.93}, // ch3: playful kitchen experiments
  {file: 'patience', gain: 1.02}, // ch4: bright, bubble wrap
  {file: 'a-stroll', gain: 0.89}, // ch5: quirky wooden mouse
  {file: 'on-the-flip', gain: 0.9}, // ch6: the sticky twist
  {file: 'maple', gain: 1.24}, // recap: warm ending
];
const XF = 24;

export const TechMusic: React.FC = () => {
  const bounds = [0, ...CHAPTERS.slice(0, TRACKS.length - 1).map((c) => STARTS[c.i]), TECH_DURATION];
  return (
    <>
      {TRACKS.map((t, k) => {
        const s = bounds[k];
        const e = k === TRACKS.length - 1 ? TECH_DURATION : bounds[k + 1];
        const from = Math.max(0, s - XF);
        const to = Math.min(TECH_DURATION, e + XF);
        return (
          <Sequence key={t.file} from={from} durationInFrames={to - from} layout="none">
            <Audio
              src={staticFile(`music/${t.file}.mp3`)}
              loop
              volume={(lf) => {
                const abs = from + lf;
                const fin = k === 0 ? 1 : interpolate(abs, [s - XF, s + XF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                const fout = k === TRACKS.length - 1 ? 1 : interpolate(abs, [e - XF, e + XF], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                return musicVolume(abs) * t.gain * fin * fout;
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

const Missing: React.FC<{name: string}> = ({name}) => (
  <AbsoluteFill>
    <Desk />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: TYPE, fontSize: 40, color: C.paper}}>{name}</AbsoluteFill>
  </AbsoluteFill>
);

export const TechVideo: React.FC<{scenes?: SceneDef[]; safeFrom?: number}> = ({scenes = SCENES, safeFrom = 999}) => {
  let chapterNum = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.desk}}>
      {BEATS.map((b, i) => {
        const d = beatLength(i);
        const hasCard = Boolean(b.chapter);
        if (hasCard) chapterNum++;
        const offset = hasCard ? Math.min(CHAPTER_LEN - 18, Math.max(0, d - 8)) : 0;
        const sc = scenes[i];
        const trans: Trans = i === 0 ? 'none' : hasCard ? 'none' : sc?.trans ?? 'slide';
        const sd = d - offset;
        const Scene = sc?.C;
        const tsfx = TRANS_SFX[trans];
        return (
          <Sequence key={i} from={STARTS[i]} durationInFrames={d + OVERLAP} name={`${i}. ${b.anchor}`}>
            <Sequence from={offset} durationInFrames={sd + OVERLAP} layout="none">
              <BeatCtx.Provider value={{start: STARTS[i] + offset, d: sd}}>
                <CamSafe.Provider value={i >= safeFrom}>
                  <BeatWrap d={sd} trans={trans} seed={i + 3}>
                    {Scene ? <Scene d={sd} /> : <Missing name={b.anchor} />}
                  </BeatWrap>
                </CamSafe.Provider>
              </BeatCtx.Provider>
              {tsfx ? (
                <Sequence from={tsfx.at} layout="none">
                  <Audio src={staticFile(`sfx/archive/${tsfx.file}.wav`)} volume={tsfx.volume} />
                </Sequence>
              ) : null}
            </Sequence>
            {hasCard ? (
              <Sequence durationInFrames={CHAPTER_LEN}>
                <ChapterPaper num={chapterNum} title={b.chapter!} kicker={b.chapter === 'Recap' ? 'FINAL EDITION · THE RECAP' : undefined} />
                <Audio src={staticFile('sfx/archive/press.wav')} volume={0.45} />
                <Sequence from={20} layout="none">
                  <Audio src={staticFile('sfx/archive/thud.wav')} volume={0.5} />
                </Sequence>
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
      <FilmLook />
      {HAS_VOICE ? (
        <>
          <ArchiveCaptions />
          <Audio src={staticFile(VOICE_FILE)} />
        </>
      ) : null}
      <TechMusic />
    </AbsoluteFill>
  );
};

/** Option 3 preview: same video, illustration-only scenes. */
export const TechIllus: React.FC = () => <TechVideo scenes={SCENES_ILLUS} safeFrom={7} />;
