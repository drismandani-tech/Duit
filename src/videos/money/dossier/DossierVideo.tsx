/**
 * The full money video in the "Halftone Dossier" (case file) style.
 * Same narration, music, chapters and timing as the archive (newspaper) version; only the visuals differ.
 */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BEATS, HAS_VOICE, MONEY_DURATION, STARTS, VOICE_FILE, beatLength} from '../MoneyVideo';
import {ArchiveMusic} from '../archive/ArchiveVideo';
import {BeatCtx} from '../archive/kit';
import {useCaptionPage} from '../styles/common';
import {BLACK, C, Filters, Ground, MONO, PaperOverlay, SLAB, Sfx, Stamp, back, cl, lerp, out, pin} from './kit';
import {C1a, C1b, C1c, C1d, C1e, C2a, C2b, C2c, C2d, C2e, H0, H1, H2, SP} from './scenes1';
import {C3a, C3b, C3c, C3d, C3e, C3f, C4a, C4b, C4c, C4d, C4e} from './scenes2';
import {C5a, C5b, C5c, C5d, C5e, C5f, C6a, C6b, C6c, C6d, R1, R2, R3, R4} from './scenes3';

type Trans = 'dots' | 'slide' | 'drop' | 'flip' | 'whip' | 'zoom' | 'ink' | 'none';
const OVERLAP = 16;
const CHAPTER_LEN = 84;

const SCENES: {C: React.FC<SP>; trans: Trans}[] = [
  {C: H0, trans: 'none'},
  {C: H1, trans: 'dots'},
  {C: H2, trans: 'drop'},
  {C: C1a, trans: 'none'},
  {C: C1b, trans: 'slide'},
  {C: C1c, trans: 'flip'},
  {C: C1d, trans: 'dots'},
  {C: C1e, trans: 'whip'},
  {C: C2a, trans: 'none'},
  {C: C2b, trans: 'zoom'},
  {C: C2c, trans: 'slide'},
  {C: C2d, trans: 'flip'},
  {C: C2e, trans: 'ink'},
  {C: C3a, trans: 'none'},
  {C: C3b, trans: 'dots'},
  {C: C3c, trans: 'whip'},
  {C: C3d, trans: 'flip'},
  {C: C3e, trans: 'slide'},
  {C: C3f, trans: 'zoom'},
  {C: C4a, trans: 'none'},
  {C: C4b, trans: 'slide'},
  {C: C4c, trans: 'dots'},
  {C: C4d, trans: 'flip'},
  {C: C4e, trans: 'whip'},
  {C: C5a, trans: 'none'},
  {C: C5b, trans: 'dots'},
  {C: C5c, trans: 'slide'},
  {C: C5d, trans: 'zoom'},
  {C: C5e, trans: 'flip'},
  {C: C5f, trans: 'whip'},
  {C: C6a, trans: 'none'},
  {C: C6b, trans: 'slide'},
  {C: C6c, trans: 'dots'},
  {C: C6d, trans: 'flip'},
  {C: R1, trans: 'none'},
  {C: R2, trans: 'zoom'},
  {C: R3, trans: 'slide'},
  {C: R4, trans: 'drop'},
];

const TRANS_SFX: Record<Trans, {file: string; volume: number} | null> = {
  dots: {file: 'whoosh', volume: 0.3},
  slide: {file: 'paper', volume: 0.4},
  drop: {file: 'thud', volume: 0.4},
  flip: {file: 'paper', volume: 0.45},
  whip: {file: 'whoosh', volume: 0.35},
  zoom: {file: 'whoosh', volume: 0.25},
  ink: {file: 'whoosh', volume: 0.3},
  none: null,
};

/**
 * Entry motion of a scene over the one before it (the archive version's transitions, recoloured for the dossier),
 * a quiet exit (the outgoing page sinks back and dims), and a slow camera push-in while the scene plays.
 */
const Enter: React.FC<{trans: Trans; d: number; seed: number; children: React.ReactNode}> = ({trans, d, seed, children}) => {
  const f = useCurrentFrame();
  const t = trans === 'none' || trans === 'dots' ? 1 : interpolate(f, [0, OVERLAP], [0, 1], {...cl, easing: out});
  const exit = interpolate(f, [d, d + OVERLAP], [0, 1], cl);
  let style: React.CSSProperties = {};
  let over: React.ReactNode = null;
  if (trans === 'slide') style = {transform: `translateX(${(1 - t) * 1990}px) rotate(${(1 - t) * 3}deg)`, boxShadow: '-26px 0 0 rgba(29,39,71,0.85), -60px 0 90px rgba(29,39,71,0.4)'};
  if (trans === 'drop') {
    const b = pin(f, 0, 18, back);
    style = {transform: `translateY(${(1 - b) * -1150}px) rotate(${(1 - b) * -5}deg)`, boxShadow: '0 26px 0 rgba(29,39,71,0.85)'};
  }
  if (trans === 'flip') style = {transformOrigin: 'left center', transform: `perspective(2400px) rotateY(${(1 - t) * -95}deg)`, filter: t < 1 ? `brightness(${lerp(0.55, 1, t)})` : undefined};
  if (trans === 'whip') {
    const bl = Math.sin(t * Math.PI) * 28;
    style = {transform: `translateX(${(1 - t) * 1920}px)`, filter: bl > 0.5 ? `blur(${bl}px)` : undefined};
  }
  if (trans === 'zoom') style = {transform: `scale(${lerp(0.35, 1, t)}) rotate(${(1 - t) * -8}deg)`, opacity: Math.min(1, t * 1.8), filter: t < 1 ? `blur(${(1 - t) * 12}px)` : undefined};
  if (trans === 'ink') {
    style = {opacity: f < OVERLAP / 2 ? 0 : 1};
    over = <InkSplash t={interpolate(f, [0, OVERLAP], [0, 1], cl)} seed={seed} />;
  }
  // slow push-in and drift: the page is never fully still
  const cam = interpolate(f, [0, Math.max(1, d)], [0, 1], cl);
  const camStyle: React.CSSProperties = {transform: `scale(${lerp(1, 1.035, cam)}) translate(${Math.sin(f / 80 + seed) * 6}px, ${Math.cos(f / 95 + seed) * 4}px)`};
  const exitStyle: React.CSSProperties = exit > 0 ? {transform: `scale(${lerp(1, 0.93, exit)})`, filter: `brightness(${lerp(1, 0.6, exit)})`} : {};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>
        <AbsoluteFill style={exitStyle}>
          <AbsoluteFill style={camStyle}>{children}</AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
      {over}
    </AbsoluteFill>
  );
};

/** Ink-blot flood in the dossier navy (used by the ink transition). */
const InkSplash: React.FC<{t: number; seed: number}> = ({t, seed}) => {
  const cover = t < 0.5 ? t * 2 : (1 - t) * 2;
  if (cover <= 0.01) return null;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <filter id={`dink${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale="140" />
      </filter>
      <g filter={`url(#dink${seed})`}>
        {new Array(7).fill(0).map((_, i) => (
          <circle key={i} cx={((i * 613 + seed * 97) % 1920)} cy={((i * 389 + seed * 211) % 1080)} r={cover * (700 + ((i * 131) % 500))} fill={i % 3 === 0 ? C.over : C.ink} />
        ))}
      </g>
    </svg>
  );
};

/** Dot-wipe: a coarse grid of circles grows to full cover around a cut, then shrinks (diagonal delay). */
const DotWipe: React.FC<{color: string}> = ({color}) => {
  const f = useCurrentFrame();
  const t = f;
  if (t < 0 || t > 18) return null;
  const step = 120;
  const cells: React.ReactNode[] = [];
  for (let gx = 0; gx <= 16; gx++) {
    for (let gy = 0; gy <= 9; gy++) {
      const delay = (gx + gy) * 0.2;
      const k = t - delay;
      const p = k < 7 ? interpolate(k, [0, 7], [0, 1], cl) : interpolate(k, [7, 12], [1, 0], cl);
      if (p <= 0) continue;
      cells.push(<circle key={`${gx}-${gy}`} cx={gx * step} cy={gy * step} r={p * step * 0.75} fill={color} />);
    }
  }
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      {cells}
    </svg>
  );
};

/** Chapter card: a manila case folder slams down with the chapter title, then lifts away. */
const CaseFolder: React.FC<{num: number; title: string}> = ({num, title}) => {
  const f = useCurrentFrame();
  const inT = pin(f, 0, 16, back);
  const leave = interpolate(f, [CHAPTER_LEN - 16, CHAPTER_LEN], [0, 1], {...cl, easing: (x) => x * x});
  const recap = title === 'Recap';
  return (
    <AbsoluteFill style={{transform: `translateY(${(1 - inT) * 1100 - leave * 1200}px) rotate(${(1 - inT) * 4 - leave * 3}deg)`}}>
      <Ground glow={C.hi} cx={960} cy={560} r={900} tone={C.manila} />
      <div style={{position: 'absolute', left: 120, top: 70, width: 420, height: 90, background: C.manila, border: `8px solid ${C.ink}`, borderBottom: 'none', borderRadius: '22px 22px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink}}>
        {recap ? 'FINAL REPORT' : `FILE 0${num}`}
      </div>
      <div style={{position: 'absolute', left: 80, top: 160, right: 80, bottom: 80, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: `16px 16px 0 ${C.over}`}} />
      <div style={{position: 'absolute', left: 160, right: 160, top: 360, fontFamily: SLAB, fontSize: title.length > 24 ? 92 : 128, lineHeight: 1.02, color: C.ink, textTransform: 'uppercase'}}>
        <span style={{position: 'absolute', left: 8, top: 8, color: C.over, mixBlendMode: 'multiply'}}>{title}</span>
        <span style={{position: 'relative'}}>{title}</span>
      </div>
      <div style={{position: 'absolute', left: 160, top: 760, width: lerp(0, 900, pin(f, 14, 20, out)), height: 12, background: C.ink}} />
      <Stamp text={recap ? 'CLOSING' : 'OPENED'} at={24} x={1500} y={800} rot={-8} size={76} />
      <Sfx at={0} file="whoosh" volume={0.35} />
    </AbsoluteFill>
  );
};

const CHAPTERS = BEATS.map((b, i) => ({b, i})).filter((x) => x.b.chapter);

const Hud: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', right: 70, top: 38, display: 'flex', gap: 10, alignItems: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>
        <div style={{width: 16, height: 16, borderRadius: 8, background: f % 30 < 18 ? C.red : 'transparent', border: `3px solid ${C.red}`}} />
        REC
      </div>
    </>
  );
};

const CaptionBar: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const age = ms - page.startMs;
  const t = interpolate(age, [0, 220], [0, 1], {...cl, easing: back});
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', transform: `translateY(${(1 - t) * 60}px) scale(${lerp(0.7, 1, t)})`}}>
        <div style={{position: 'absolute', inset: 0, transform: 'translate(9px, 9px)', background: C.over, borderRadius: 999, mixBlendMode: 'multiply'}} />
        <div style={{position: 'relative', background: C.ink, borderRadius: 999, padding: '10px 38px', fontFamily: BLACK, fontSize: 40, color: C.paper, whiteSpace: 'pre'}}>
          {page.tokens.map((tk, i) => (
            <span key={i} style={{color: ms >= tk.fromMs && ms < tk.toMs ? C.hi : C.paper}}>
              {tk.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DossierVideo: React.FC = () => {
  let chapterNum = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
      <Filters />
      {BEATS.map((b, i) => {
        const d = beatLength(i);
        const hasCard = Boolean(b.chapter);
        if (hasCard) chapterNum++;
        const offset = hasCard ? Math.min(CHAPTER_LEN - 18, Math.max(0, d - 8)) : 0;
        const sc = SCENES[i];
        const sd = d - offset;
        const tsfx = TRANS_SFX[sc.trans];
        return (
          <Sequence key={i} from={STARTS[i]} durationInFrames={d + OVERLAP} name={`${i}. ${b.anchor}`}>
            <Sequence from={offset} durationInFrames={sd + OVERLAP} layout="none">
              <BeatCtx.Provider value={{start: STARTS[i] + offset, d: sd}}>
                <Enter trans={sc.trans} d={sd} seed={i + 3}>
                  <sc.C d={sd} />
                </Enter>
              </BeatCtx.Provider>
              {tsfx ? <Sfx at={0} file={tsfx.file} volume={tsfx.volume} /> : null}
            </Sequence>
            {hasCard ? (
              <Sequence durationInFrames={CHAPTER_LEN}>
                <CaseFolder num={chapterNum} title={b.chapter!} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
      {SCENES.map((sc, i) =>
        sc.trans === 'dots' ? (
          <Sequence key={`w${i}`} from={STARTS[i] - 8} durationInFrames={20} layout="none">
            <DotWipe color={[C.pink, C.over, C.hi][i % 3]} />
          </Sequence>
        ) : null,
      )}
      <Hud />
      <PaperOverlay />
      {HAS_VOICE ? (
        <>
          <CaptionBar />
          <Audio src={staticFile(VOICE_FILE)} />
        </>
      ) : null}
      <ArchiveMusic />
    </AbsoluteFill>
  );
};
