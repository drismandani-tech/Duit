import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {Background} from '../../components/Background';
import {SceneWrap} from '../../components/SceneWrap';
import {BEATS, CAPTIONS, HAS_VOICE, MONEY_DURATION, MUSIC_FILE, STARTS, VOICE_FILE, beatLength, musicVolume} from './MoneyVideo';
import {clamp, World} from './pro/core';
import {BeatWrap, CHAPTER_LEN, ChapterOpener, OVERLAP} from './pro/frame';
import {MONO, P, SANS} from './pro/theme';
import {BeatProps, PH1, PH2, PH3} from './pro/scenes/hook';
import {PC1a, PC1b, PC1c, PC1d, PC1e} from './pro/scenes/ch1';
import {PC2a, PC2b, PC2c, PC2d, PC2e} from './pro/scenes/ch2';

type Sfx = {at: number; file: string; volume?: number};

/** Pro scenes by beat index (same order as BEATS). Beats without one fall back to the v1 scene. */
const PRO: Record<number, {C: React.FC<BeatProps>; accent: string; sfx?: Sfx[]}> = {
  0: {C: PH1, accent: P.green, sfx: [{at: 0, file: 'impact', volume: 0.55}, {at: 18, file: 'tick', volume: 0.3}]},
  1: {C: PH2, accent: P.blue},
  2: {C: PH3, accent: P.gold, sfx: [{at: 0, file: 'impact', volume: 0.5}, {at: 4, file: 'shimmer', volume: 0.35}]},
  3: {C: PC1a, accent: P.green},
  4: {C: PC1b, accent: P.green},
  5: {C: PC1c, accent: P.green},
  6: {C: PC1d, accent: P.gold, sfx: [{at: 0.5, file: 'shimmer', volume: 0.25}]},
  7: {C: PC1e, accent: P.copper},
  8: {C: PC2a, accent: P.blue},
  9: {C: PC2b, accent: P.green},
  10: {C: PC2c, accent: P.gold, sfx: [{at: 0.4, file: 'impact', volume: 0.3}]},
  11: {C: PC2d, accent: P.gold},
  12: {C: PC2e, accent: P.copper, sfx: [{at: 0.3, file: 'shimmer', volume: 0.25}]},
};

const CHAPTERS = BEATS.map((b, i) => ({b, i})).filter((x) => x.b.chapter);

const ProCaptions: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (f / fps) * 1000;
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 1400}), []);
  const page = pages.find((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs + 400));
  if (!page) return null;
  const local = ms - page.startMs;
  const inT = interpolate(local, [0, 160], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          padding: '12px 26px',
          borderRadius: 14,
          background: 'rgba(6,7,11,0.62)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 44,
          letterSpacing: '-0.01em',
          color: P.paper,
          opacity: inT,
          transform: `translateY(${(1 - inT) * 10}px)`,
          maxWidth: 1400,
          textAlign: 'center',
        }}
      >
        {page.tokens.map((t, i) => {
          const active = ms >= t.fromMs && ms < t.toMs;
          const spoken = ms >= t.fromMs;
          return (
            <span key={i} style={{whiteSpace: 'pre', color: active ? P.green : spoken ? P.paper : 'rgba(243,239,230,0.55)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const ProChapterBar: React.FC = () => {
  const f = useCurrentFrame();
  if (f < STARTS[CHAPTERS[0].i]) return null;
  return (
    <div style={{position: 'absolute', top: 34, left: 70, right: 70, display: 'flex', gap: 8}}>
      {CHAPTERS.map(({b, i}, k) => {
        const s = STARTS[i];
        const e = CHAPTERS[k + 1] ? STARTS[CHAPTERS[k + 1].i] : MONEY_DURATION;
        const p = interpolate(f, [s, e], [0, 1], clamp);
        const active = p > 0 && p < 1;
        return (
          <div key={i} style={{flex: e - s}}>
            <div style={{height: 3, background: 'rgba(255,255,255,0.12)', borderRadius: 3, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${p * 100}%`, background: P.green}} />
            </div>
            <div style={{marginTop: 10, fontFamily: MONO, fontSize: 16, letterSpacing: '0.14em', textTransform: 'uppercase', color: active ? P.paper : 'transparent', whiteSpace: 'nowrap'}}>
              {String(k + 1).padStart(2, '0')} · {b.chapter}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const MoneyPro: React.FC = () => {
  let chapterNum = 0;
  return (
    <AbsoluteFill style={{backgroundColor: P.ink}}>
      <World accent={P.green} />
      {BEATS.map((b, i) => {
        const d = beatLength(i);
        const hasCard = Boolean(b.chapter);
        if (hasCard) chapterNum++;
        const offset = hasCard ? CHAPTER_LEN - 18 : 0;
        const pro = PRO[i];
        const Scene = pro ? pro.C : b.C;
        const sd = d - offset;
        return (
          <Sequence key={i} from={STARTS[i]} durationInFrames={d + OVERLAP} name={`${i + 1}. ${b.anchor}`}>
            <Sequence from={offset} durationInFrames={sd + OVERLAP} layout="none">
              {pro ? (
                <BeatWrap d={sd} accent={pro.accent} first={i === 0}>
                  <Scene d={sd} />
                </BeatWrap>
              ) : (
                <AbsoluteFill>
                  <Background glow={b.glow} />
                  <SceneWrap durationInFrames={sd}>
                    <Scene d={sd} />
                  </SceneWrap>
                </AbsoluteFill>
              )}
              {(pro?.sfx ?? []).map((s, k) => (
                <Sequence key={k} from={s.at < 1 ? Math.round(s.at * sd) : s.at} layout="none">
                  <Audio src={staticFile(`sfx/pro/${s.file}.wav`)} volume={s.volume ?? 0.4} />
                </Sequence>
              ))}
            </Sequence>
            {hasCard ? (
              <Sequence durationInFrames={CHAPTER_LEN}>
                <ChapterOpener num={chapterNum} total={CHAPTERS.length - 1} title={b.chapter!} kicker={b.chapter === 'Recap' ? 'WRAPPING UP' : undefined} />
                <Audio src={staticFile('sfx/pro/impact.wav')} volume={0.35} />
              </Sequence>
            ) : i > 0 ? (
              <Audio src={staticFile('sfx/pro/whoosh.wav')} volume={0.22} />
            ) : null}
          </Sequence>
        );
      })}
      <ProChapterBar />
      {HAS_VOICE ? (
        <>
          <ProCaptions />
          <Audio src={staticFile(VOICE_FILE)} />
        </>
      ) : null}
      <Audio src={staticFile(MUSIC_FILE)} loop volume={musicVolume} />
    </AbsoluteFill>
  );
};
