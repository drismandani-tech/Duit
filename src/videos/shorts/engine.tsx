/**
 * Vertical (9:16) newspaper-archive engine for Shorts.
 * Each Short is a script + a list of beats. Beats start on the first words of a phrase in the narration.
 * Before the voiceover exists, timing is estimated from the script (words per second).
 */
import React, {createContext, useContext, useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {BeatCtx, C, DISPLAY, Grain, OLD, Sheet, cl, ease, lerp, prog} from '../money/archive/kit';

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const OVERLAP = 12;
const WPS = 2.75; // narration speed estimate (words per second) before the voiceover exists

export type Trans = 'slide' | 'flip' | 'drop' | 'ink' | 'burn' | 'whip' | 'zoom' | 'rise' | 'none';
export type SP = {d: number};
export type Beat = {anchor: string; C: React.FC<SP>; trans?: Trans; sfx?: {at: number; file: string; volume?: number}[]};
export type ShortDef = {
  id: string;
  script: string;
  voice: string; // file in public/, e.g. shorts/shred-voice.mp3
  captions: Caption[];
  beats: Beat[];
  music: {file: string; gain: number; startSec?: number};
  /** Hide the running subtitles during beat 0 (the hook headline already shows the words). */
  hookOwnsText?: boolean;
  /** Seamless loop: no outro tail, music does not fade out, last frames cut back to beat 0's first frame. */
  loop?: boolean;
  /** Top of the subtitle box in px (default 1330). */
  captionTop?: number;
  /** Left/right margins of the subtitle box in px (default 70/130). CLAUDE.md safe zone: x 8%-82% -> 86/194. */
  captionBox?: {left: number; right: number};
};

export const LOOP_TAIL = 12;

/* ---------------- timing ---------------- */
const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
type Word = {w: string; f: number; ms: number};

const wordsOf = (def: ShortDef): Word[] => {
  if (def.captions.length) {
    const merged: {w: string; ms: number}[] = [];
    def.captions.forEach((c) => {
      if (merged.length === 0 || /^\s/.test(c.text)) merged.push({w: norm(c.text), ms: c.startMs});
      else merged[merged.length - 1].w += norm(c.text);
    });
    return merged.filter((x) => x.w).map((x) => ({w: x.w, ms: x.ms, f: Math.round((x.ms / 1000) * FPS)}));
  }
  return def.script
    .split(/[\s-]+/)
    .map(norm)
    .filter(Boolean)
    .map((w, i) => ({w, ms: (i / WPS) * 1000, f: Math.round((i / WPS) * FPS)}));
};

const findSeq = (words: Word[], seq: string[], from: number) => {
  for (let i = from; i <= words.length - seq.length; i++) if (seq.every((s, k) => words[i + k].w === s)) return i;
  return -1;
};

export const timingOf = (def: ShortDef) => {
  const words = wordsOf(def);
  const starts: number[] = [];
  let from = 0;
  for (const b of def.beats) {
    const seq = b.anchor.split(/[\s-]+/).map(norm).filter(Boolean);
    const idx = findSeq(words, seq, from);
    if (idx === -1) throw new Error(`[${def.id}] Could not find "${b.anchor}"`);
    starts.push(starts.length === 0 ? 0 : Math.max(0, words[idx].f - 4));
    from = idx + 1;
  }
  const endMs = def.captions.length ? Math.max(...def.captions.map((c) => c.endMs)) : words[words.length - 1].ms + 600;
  const duration = Math.round((endMs / 1000) * FPS) + (def.loop ? LOOP_TAIL + 6 : 45);
  return {words, starts, duration, len: (i: number) => (starts[i + 1] ?? duration) - starts[i]};
};

/* ---------------- word cues inside a beat ---------------- */
const WordsCtx = createContext<Word[]>([]);

export const useCue = (phrase: string, fallback = 0.5): number => {
  const {start, d} = useContext(BeatCtx);
  const words = useContext(WordsCtx);
  return useMemo(() => {
    const seq = phrase.split(/[\s-]+/).map(norm).filter(Boolean);
    const i0 = words.findIndex((w) => w.f >= start - 2);
    if (i0 >= 0) {
      for (let i = i0; i < words.length && words[i].f < start + d + 30; i++) {
        if (seq.every((s, k) => words[i + k]?.w === s)) return Math.max(0, words[i].f - start);
      }
    }
    return Math.round(d * fallback);
  }, [phrase, start, d, fallback, words]);
};

/* ---------------- world ---------------- */
/** Wooden desk under a lamp, vertical. */
export const VDesk: React.FC<{tone?: string}> = ({tone = '#21170F'}) => {
  const f = useCurrentFrame();
  const ly = 34 + Math.sin(f / 120) * 4;
  return (
    <AbsoluteFill style={{background: tone}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <filter id="vwood">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.05" numOctaves="3" seed="5" />
          <feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.24  0 0 0 0 0.14  0 0 0 0.9 0" />
        </filter>
        <rect width={W} height={H} filter="url(#vwood)" />
        {new Array(9).fill(0).map((_, i) => (
          <line key={i} x1="0" x2={W} y1={i * 230 + 60} y2={i * 230 + 66} stroke="#120C07" strokeOpacity="0.5" strokeWidth="3" />
        ))}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 45% at 50% ${ly}%, rgba(255,196,120,0.32), transparent 70%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(5,3,1,0.78) 100%)'}} />
      {new Array(16).fill(0).map((_, i) => {
        const x = (random(`vx${i}`) * W + f * (0.2 + random(`vv${i}`) * 0.4)) % W;
        const y = (random(`vy${i}`) * H - f * (0.2 + random(`vu${i}`) * 0.4) + 4000) % H;
        const s = 2 + random(`vs${i}`) * 5;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: 'rgba(255,225,170,0.35)', filter: 'blur(1px)'}} />;
      })}
    </AbsoluteFill>
  );
};

const InkFlood: React.FC<{t: number; seed: number}> = ({t, seed}) => {
  const cover = t < 0.5 ? t * 2 : (1 - t) * 2;
  if (cover <= 0.01) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <filter id={`vink${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale="140" />
      </filter>
      <g filter={`url(#vink${seed})`}>
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={random(`vix${seed}${i}`) * W} cy={random(`viy${seed}${i}`) * H} r={cover * (800 + random(`vir${seed}${i}`) * 500)} fill="#0E0A06" />
        ))}
      </g>
    </svg>
  );
};

const Burn: React.FC<{t: number}> = ({t}) => {
  const a = Math.sin(Math.min(1, t) * Math.PI);
  if (a <= 0.01) return null;
  return (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% ${lerp(90, 10, t)}%, rgba(255,245,220,${a}), rgba(255,140,40,${a * 0.8}) 35%, rgba(160,40,10,${a * 0.5}) 60%, transparent 80%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: `rgba(255,230,190,${a * 0.35})`}} />
    </>
  );
};

/** Transition in, quiet sink-back on exit. */
export const VBeatWrap: React.FC<{d: number; trans: Trans; seed: number; children: React.ReactNode}> = ({d, trans, seed, children}) => {
  const f = useCurrentFrame();
  const t = trans === 'none' ? 1 : prog(f, 0, OVERLAP, ease);
  const exit = prog(f, d, OVERLAP, ease);
  let style: React.CSSProperties = {};
  let over: React.ReactNode = null;
  switch (trans) {
    case 'slide':
      style = {transform: `translateX(${(1 - t) * 1180}px) rotate(${(1 - t) * 5}deg)`, boxShadow: '-40px 0 80px rgba(0,0,0,0.6)'};
      break;
    case 'rise':
      style = {transform: `translateY(${(1 - t) * 2000}px) rotate(${(1 - t) * -4}deg)`, boxShadow: '0 -40px 80px rgba(0,0,0,0.6)'};
      break;
    case 'flip':
      style = {transformOrigin: 'left center', transform: `perspective(2000px) rotateY(${(1 - t) * -95}deg)`, filter: `brightness(${lerp(0.5, 1, t)})`};
      break;
    case 'drop':
      style = {transform: `translateY(${(1 - t) * -2000}px) rotate(${(1 - t) * -7}deg)`};
      break;
    case 'whip': {
      const b = Math.sin(t * Math.PI) * 30;
      style = {transform: `translateX(${(1 - t) * -W}px)`, filter: b > 0.5 ? `blur(${b}px)` : undefined};
      break;
    }
    case 'zoom':
      style = {transform: `scale(${lerp(0.4, 1, t)})`, opacity: Math.min(1, t * 1.6), filter: t < 1 ? `blur(${(1 - t) * 14}px)` : undefined};
      break;
    case 'ink':
      style = {opacity: f < OVERLAP / 2 ? 0 : 1};
      over = <InkFlood t={prog(f, 0, OVERLAP, Easing.linear)} seed={seed} />;
      break;
    case 'burn':
      style = {opacity: f < OVERLAP * 0.45 ? 0 : 1};
      over = <Burn t={prog(f, 0, OVERLAP, Easing.linear)} />;
      break;
    default:
      break;
  }
  const exitStyle: React.CSSProperties = exit > 0 ? {transform: `scale(${lerp(1, 0.93, exit)})`, filter: `brightness(${lerp(1, 0.5, exit)})`} : {};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>
        <AbsoluteFill style={exitStyle}>{children}</AbsoluteFill>
      </AbsoluteFill>
      {over}
    </AbsoluteFill>
  );
};

/** Old-film finish, vertical. */
export const VFilmLook: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.03 + random(`vfl${f}`) * 0.04;
  const leak = Math.max(0, Math.sin(f / 67) * Math.sin(f / 31)) * 0.16;
  return (
    <>
      <AbsoluteFill style={{background: `rgba(30,18,6,${flick})`, pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 40% at 100% 10%, rgba(255,140,50,${leak}), transparent 70%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 200px rgba(0,0,0,0.75)'}} />
      {random(`vsc${Math.floor(f / 3)}`) > 0.6 ? <div style={{position: 'absolute', left: random(`vsx${Math.floor(f / 3)}`) * W, top: 0, bottom: 0, width: 2, background: 'rgba(240,230,210,0.16)'}} /> : null}
      {new Array(4).fill(0).map((_, i) =>
        random(`vd${i}${Math.floor(f / 2)}`) > 0.68 ? (
          <div key={i} style={{position: 'absolute', left: random(`vdx${i}${f}`) * W, top: random(`vdy${i}${f}`) * H, width: 3, height: 3 + random(`vdh${i}${f}`) * 36, background: 'rgba(240,230,210,0.3)', borderRadius: 2}} />
        ) : null,
      )}
      <Grain id="vfilmgrain" opacity={0.2} />
    </>
  );
};

/** Big word-by-word captions in the middle of the safe area (clear of Shorts buttons). */
export const VCaptions: React.FC<{captions: Caption[]; top?: number; left?: number; right?: number}> = ({captions, top = 1330, left = 70, right = 130}) => {
  const f = useCurrentFrame();
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 900}), [captions]);
  const ms = (f / FPS) * 1000;
  const k = pages.findIndex((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs));
  if (k < 0) return null;
  const page = pages[k];
  const pop = interpolate(ms - page.startMs, [0, 120], [0.85, 1], {...cl, easing: Easing.out(Easing.back(2))});
  return (
    <div style={{position: 'absolute', top, left, right, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${pop}) rotate(-1.2deg)`, background: C.paper, padding: '14px 30px 18px', boxShadow: '0 14px 30px rgba(0,0,0,0.55)', border: `3px solid ${C.ink}`, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 66, lineHeight: 1.08, color: C.ink, textTransform: 'uppercase', whiteSpace: 'pre-wrap'}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? C.red : ms >= t.fromMs ? C.ink : 'rgba(28,24,20,0.35)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Preview subtitles from the script (only used before the voiceover exists). */
const fakeCaptions = (words: Word[], script: string): Caption[] => {
  const raw = script.split(/\s+/).filter(Boolean);
  let wi = 0;
  return raw.map((r) => {
    const parts = r.split('-').filter((p) => norm(p));
    const ms = words[Math.min(wi, words.length - 1)].ms;
    wi += Math.max(1, parts.length);
    const end = words[Math.min(wi, words.length - 1)].ms;
    return {text: ` ${r}`, startMs: ms, endMs: Math.max(ms + 200, end), timestampMs: ms, confidence: 1};
  });
};

const TRANS_SFX: Record<Trans, {at: number; file: string; volume: number} | null> = {
  slide: {at: 0, file: 'paper', volume: 0.45},
  rise: {at: 0, file: 'paper', volume: 0.45},
  flip: {at: 0, file: 'paper', volume: 0.5},
  drop: {at: 7, file: 'thud', volume: 0.45},
  ink: {at: 0, file: 'whoosh', volume: 0.3},
  burn: {at: 0, file: 'flash', volume: 0.4},
  whip: {at: 0, file: 'whoosh', volume: 0.35},
  zoom: {at: 0, file: 'whoosh', volume: 0.25},
  none: null,
};

export const makeShort = (def: ShortDef) => {
  const T = timingOf(def);
  const hasVoice = def.captions.length > 0;
  const caps = hasVoice ? def.captions : fakeCaptions(T.words, def.script);
  const spoken = caps.filter((c) => /[a-z0-9]/i.test(c.text));
  const musicVolume = (f: number) => {
    const ms = (f / FPS) * 1000;
    let dist = Infinity;
    for (const c of spoken) {
      const d = ms < c.startMs ? c.startMs - ms : ms > c.endMs ? ms - c.endMs : 0;
      if (d < dist) dist = d;
    }
    const duck = interpolate(dist, [0, 350], [0.11, 0.24], cl);
    const fade = def.loop ? interpolate(f, [0, 3, T.duration - 5, T.duration - 1], [0.4, 1, 1, 0.4], cl) : interpolate(f, [0, 6, T.duration - 40, T.duration - 1], [0, 1, 1, 0], cl);
    return duck * fade * def.music.gain;
  };
  const Comp: React.FC = () => (
    <WordsCtx.Provider value={T.words}>
      <AbsoluteFill style={{backgroundColor: C.desk}}>
        {def.beats.map((b, i) => {
          const d = T.len(i);
          const trans: Trans = i === 0 ? 'none' : b.trans ?? 'slide';
          const ts = TRANS_SFX[trans];
          return (
            <Sequence key={i} from={T.starts[i]} durationInFrames={d + OVERLAP} name={`${i}. ${b.anchor}`}>
              <BeatCtx.Provider value={{start: T.starts[i], d}}>
                <VBeatWrap d={d} trans={trans} seed={i + 5}>
                  <b.C d={d} />
                </VBeatWrap>
              </BeatCtx.Provider>
              {ts ? (
                <Sequence from={ts.at} layout="none">
                  <Audio src={staticFile(`sfx/archive/${ts.file}.wav`)} volume={ts.volume} />
                </Sequence>
              ) : null}
              {(b.sfx ?? []).map((s, k) => (
                <Sequence key={k} from={s.at} layout="none">
                  <Audio src={staticFile(s.file.includes("/") ? `sfx/${s.file}.wav` : `sfx/archive/${s.file}.wav`)} volume={s.volume ?? 0.4} />
                </Sequence>
              ))}
            </Sequence>
          );
        })}
        {def.loop ? (
          <Sequence from={T.duration - LOOP_TAIL} durationInFrames={LOOP_TAIL} name="loop back to hook">
            <BeatCtx.Provider value={{start: 0, d: T.len(0)}}>
              <VBeatWrap d={LOOP_TAIL + 99} trans="zoom" seed={3}>
                <Freeze frame={0}>
                  {React.createElement(def.beats[0].C, {d: T.len(0)})}
                </Freeze>
              </VBeatWrap>
            </BeatCtx.Provider>
          </Sequence>
        ) : null}
        <VFilmLook />
        <Sequence durationInFrames={def.loop ? T.duration - LOOP_TAIL : T.duration} layout="none">
        {def.hookOwnsText ? (
          <Sequence from={T.starts[1]} layout="none">
            <VCaptions top={def.captionTop} left={def.captionBox?.left} right={def.captionBox?.right} captions={caps.map((c) => ({...c, startMs: c.startMs - (T.starts[1] / FPS) * 1000, endMs: c.endMs - (T.starts[1] / FPS) * 1000}))} />
          </Sequence>
        ) : (
          <VCaptions top={def.captionTop} left={def.captionBox?.left} right={def.captionBox?.right} captions={caps} />
        )}
        </Sequence>
        {hasVoice ? <Audio src={staticFile(def.voice)} /> : null}
        <Audio src={staticFile(`music/${def.music.file}.mp3`)} startFrom={Math.round((def.music.startSec ?? 0) * FPS)} loop volume={musicVolume} />
      </AbsoluteFill>
    </WordsCtx.Provider>
  );
  return {Comp, duration: T.duration, starts: T.starts};
};

/* ---------------- small shared bits ---------------- */
/** Newspaper masthead for vertical sheets. */
export const Masthead: React.FC<{left?: string; right?: string; size?: number; title?: string}> = ({left = 'VOL. I', right = 'PRICE: ONE PENNY*', size = 86, title = 'The Wallet Gazette'}) => (
  <div style={{textAlign: 'center', borderBottom: `4px double ${C.ink}`, paddingBottom: 12}}>
    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: size, color: C.ink, lineHeight: 1}}>{title}</div>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: OLD, fontSize: 22, color: C.faded, marginTop: 10, borderTop: `2px solid ${C.ink}`, paddingTop: 8}}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  </div>
);

/** Gentle camera push used by most scenes. */
export const usePush = (d: number, from = 1, to = 1.06) => {
  const f = useCurrentFrame();
  return interpolate(f, [0, d + OVERLAP], [from, to], cl);
};

/** Frame-local shake after an impact. */
export const shake = (f: number, at: number, amt = 12, len = 8) => (f >= at && f < at + len ? (random(`shk${f}`) - 0.5) * amt * (1 - (f - at) / len) : 0);

/** A newspaper sheet that takes up layout space (Sheet itself is absolutely positioned). */
export const Page: React.FC<React.ComponentProps<typeof Sheet>> = (p) => (
  <div style={{position: 'relative', width: p.w, height: p.h}}>
    <Sheet {...p} />
  </div>
);

/** Centers its child in the content zone above the captions. */
export const Center: React.FC<{children: React.ReactNode; y?: number; s?: number; r?: number}> = ({children, y = 0, s = 1, r = 0}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <div style={{transform: `translateY(${y - 110}px) scale(${s}) rotate(${r}deg)`}}>{children}</div>
  </AbsoluteFill>
);
