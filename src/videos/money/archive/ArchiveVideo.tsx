import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {BEATS, HAS_VOICE, MONEY_DURATION, MUSIC_FILE, STARTS, VOICE_FILE, beatLength, musicVolume} from '../MoneyVideo';
import {ArchiveCaptions, BeatWrap, CHAPTER_LEN, ChapterPaper, ChapterTab, Desk, FilmLook, OVERLAP, Trans} from './frame';
import {BeatCtx, C, TYPE} from './kit';
import {SCENES} from './scenes';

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

const Missing: React.FC<{name: string}> = ({name}) => (
  <AbsoluteFill>
    <Desk />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: TYPE, fontSize: 40, color: C.paper}}>{name}</AbsoluteFill>
  </AbsoluteFill>
);

export const ArchiveVideo: React.FC = () => {
  let chapterNum = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.desk}}>
      {BEATS.map((b, i) => {
        const d = beatLength(i);
        const hasCard = Boolean(b.chapter);
        if (hasCard) chapterNum++;
        const offset = hasCard ? Math.min(CHAPTER_LEN - 18, Math.max(0, d - 8)) : 0;
        const sc = SCENES[i];
        const trans: Trans = i === 0 ? 'none' : hasCard ? 'none' : sc?.trans ?? 'slide';
        const sd = d - offset;
        const Scene = sc?.C;
        const tsfx = TRANS_SFX[trans];
        return (
          <Sequence key={i} from={STARTS[i]} durationInFrames={d + OVERLAP} name={`${i}. ${b.anchor}`}>
            <Sequence from={offset} durationInFrames={sd + OVERLAP} layout="none">
              <BeatCtx.Provider value={{start: STARTS[i] + offset, d: sd}}>
                <BeatWrap d={sd} trans={trans} seed={i + 3}>
                  {Scene ? <Scene d={sd} /> : <Missing name={b.anchor} />}
                </BeatWrap>
              </BeatCtx.Provider>
              {tsfx ? (
                <Sequence from={tsfx.at} layout="none">
                  <Audio src={staticFile(`sfx/archive/${tsfx.file}.wav`)} volume={tsfx.volume} />
                </Sequence>
              ) : null}
              {(sc?.sfx ?? []).map((s, k) => (
                <Sequence key={k} from={s.at} layout="none">
                  <Audio src={staticFile(`sfx/archive/${s.file}.wav`)} volume={s.volume ?? 0.4} />
                </Sequence>
              ))}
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
      <ChapterTab chapters={CHAPTERS.map((c) => ({start: STARTS[c.i], title: c.b.chapter!}))} end={MONEY_DURATION} />
      <FilmLook />
      {HAS_VOICE ? (
        <>
          <ArchiveCaptions />
          <Audio src={staticFile(VOICE_FILE)} />
        </>
      ) : null}
      <Audio src={staticFile(MUSIC_FILE)} loop volume={musicVolume} />
    </AbsoluteFill>
  );
};
