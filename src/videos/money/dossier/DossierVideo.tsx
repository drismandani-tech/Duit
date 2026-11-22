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

type Trans = 'dots' | 'push' | 'drop' | 'flip' | 'none';
const OVERLAP = 16;
const CHAPTER_LEN = 84;

const SCENES: {C: React.FC<SP>; trans: Trans}[] = [
  {C: H0, trans: 'none'},
  {C: H1, trans: 'dots'},
  {C: H2, trans: 'drop'},
  {C: C1a, trans: 'none'},
  {C: C1b, trans: 'push'},
  {C: C1c, trans: 'flip'},
  {C: C1d, trans: 'dots'},
  {C: C1e, trans: 'push'},
  {C: C2a, trans: 'none'},
  {C: C2b, trans: 'dots'},
  {C: C2c, trans: 'push'},
  {C: C2d, trans: 'flip'},
  {C: C2e, trans: 'drop'},
  {C: C3a, trans: 'none'},
  {C: C3b, trans: 'dots'},
  {C: C3c, trans: 'push'},
  {C: C3d, trans: 'flip'},
  {C: C3e, trans: 'push'},
  {C: C3f, trans: 'dots'},
  {C: C4a, trans: 'none'},
  {C: C4b, trans: 'push'},
  {C: C4c, trans: 'dots'},
  {C: C4d, trans: 'flip'},
  {C: C4e, trans: 'push'},
  {C: C5a, trans: 'none'},
  {C: C5b, trans: 'dots'},
  {C: C5c, trans: 'push'},
  {C: C5d, trans: 'drop'},
  {C: C5e, trans: 'flip'},
  {C: C5f, trans: 'push'},
  {C: C6a, trans: 'none'},
  {C: C6b, trans: 'push'},
  {C: C6c, trans: 'push'},
  {C: C6d, trans: 'flip'},
  {C: R1, trans: 'none'},
  {C: R2, trans: 'dots'},
  {C: R3, trans: 'push'},
  {C: R4, trans: 'drop'},
];

const TRANS_SFX: Record<Trans, {file: string; volume: number} | null> = {
  dots: {file: 'whoosh', volume: 0.3},
  push: {file: 'paper', volume: 0.4},
  drop: {file: 'thud', volume: 0.4},
  flip: {file: 'paper', volume: 0.45},
  none: null,
};

/** Entry motion of a scene over the one before it. */
const Enter: React.FC<{trans: Trans; children: React.ReactNode}> = ({trans, children}) => {
  const f = useCurrentFrame();
  if (trans === 'none' || trans === 'dots') return <AbsoluteFill>{children}</AbsoluteFill>;
  if (trans === 'push') {
    const t = interpolate(f, [0, 14], [0, 1], {...cl, easing: out});
    return (
      <AbsoluteFill style={{transform: `translateX(${(1 - t) * 1960}px)`, boxShadow: '-30px 0 0 rgba(29,39,71,0.85)'}}>
        {children}
      </AbsoluteFill>
    );
  }
  if (trans === 'drop') {
    const t = pin(f, 0, 16, back);
    return <AbsoluteFill style={{transform: `translateY(${(1 - t) * -1100}px)`, boxShadow: '0 30px 0 rgba(29,39,71,0.85)'}}>{children}</AbsoluteFill>;
  }
  const t = interpolate(f, [0, 16], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill style={{perspective: 2400}}>
      <AbsoluteFill style={{transformOrigin: 'left center', transform: `rotateY(${(1 - t) * 80}deg)`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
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
      <div style={{position: 'absolute', left: 160, top: 250, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink}}>CASE #001 · THE WALLET FILES</div>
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
  const k = CHAPTERS.filter((c) => f >= STARTS[c.i]).length - 1;
  const label = k < 0 ? 'THE WALLET FILES' : CHAPTERS[k].b.chapter === 'Recap' ? 'FINAL REPORT' : `FILE 0${k + 1} · ${CHAPTERS[k].b.chapter!.toUpperCase()}`;
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 34, display: 'flex', gap: 16, alignItems: 'center'}}>
        <div style={{background: C.ink, color: C.paper, fontFamily: MONO, fontWeight: 800, fontSize: 22, padding: '5px 14px', borderRadius: 10}}>CASE #001</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>{label}</div>
      </div>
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
                <Enter trans={sc.trans}>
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
