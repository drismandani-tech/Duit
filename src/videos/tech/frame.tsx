import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './timing';
import {C, DISPLAY, Grain, Lines, OLD, OLD_I, Sheet, TYPE, cl, ease, lerp, out, prog} from './kit';

export const OVERLAP = 16;
export type Trans = 'slide' | 'flip' | 'drop' | 'ink' | 'burn' | 'whip' | 'zoom' | 'none';

/** Wooden desk under a warm lamp: the world every sheet lands on. */
export const Desk: React.FC<{light?: number}> = ({light = 0}) => {
  const f = useCurrentFrame();
  const lx = 50 + Math.sin(f / 140) * 6 + light;
  return (
    <AbsoluteFill style={{background: '#21170F'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <filter id="wood">
          <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.06" numOctaves="3" seed="3" />
          <feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.24  0 0 0 0 0.14  0 0 0 0.9 0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#wood)" />
        {new Array(5).fill(0).map((_, i) => (
          <line key={i} x1="0" x2="1920" y1={i * 230 + 90} y2={i * 230 + 96} stroke="#120C07" strokeOpacity="0.5" strokeWidth="3" />
        ))}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 70% at ${lx}% 38%, rgba(255,196,120,0.30), transparent 70%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(5,3,1,0.75) 100%)'}} />
      {/* dust floating in the lamp light */}
      {new Array(18).fill(0).map((_, i) => {
        const x = (random(`dx${i}`) * 1920 + f * (0.2 + random(`dv${i}`) * 0.5)) % 1920;
        const y = (random(`dy${i}`) * 1080 - f * (0.15 + random(`du${i}`) * 0.3) + 2000) % 1080;
        const s = 2 + random(`ds${i}`) * 4;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: 'rgba(255,225,170,0.35)', filter: 'blur(1px)'}} />;
      })}
    </AbsoluteFill>
  );
};

/** Ink blots that flood the frame (used by the ink transition). */
const InkFlood: React.FC<{t: number; seed: number}> = ({t, seed}) => {
  const cover = t < 0.5 ? t * 2 : (1 - t) * 2;
  if (cover <= 0.01) return null;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <filter id={`inkf${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale="140" />
      </filter>
      <g filter={`url(#inkf${seed})`}>
        {new Array(7).fill(0).map((_, i) => (
          <circle key={i} cx={random(`ix${seed}${i}`) * 1920} cy={random(`iy${seed}${i}`) * 1080} r={cover * (700 + random(`ir${seed}${i}`) * 500)} fill="#0E0A06" />
        ))}
      </g>
    </svg>
  );
};

/** Film burn: hot orange-white flare across a cut. */
const Burn: React.FC<{t: number}> = ({t}) => {
  const a = Math.sin(Math.min(1, t) * Math.PI);
  if (a <= 0.01) return null;
  return (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 90% at ${lerp(10, 90, t)}% 50%, rgba(255,245,220,${a}), rgba(255,140,40,${a * 0.8}) 35%, rgba(160,40,10,${a * 0.5}) 60%, transparent 80%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: `rgba(255,230,190,${a * 0.35})`}} />
    </>
  );
};

/**
 * Wraps every beat. The incoming scene arrives with its transition;
 * the scene underneath keeps playing for OVERLAP frames.
 */
export const BeatWrap: React.FC<{d: number; trans: Trans; seed: number; children: React.ReactNode}> = ({d, trans, seed, children}) => {
  const f = useCurrentFrame();
  const t = trans === 'none' ? 1 : prog(f, 0, OVERLAP, ease);
  const exit = prog(f, d, OVERLAP, ease);
  let style: React.CSSProperties = {};
  let over: React.ReactNode = null;
  switch (trans) {
    case 'slide':
      style = {transform: `translateX(${(1 - t) * 1980}px) rotate(${(1 - t) * 4}deg)`, boxShadow: '-40px 0 80px rgba(0,0,0,0.6)'};
      break;
    case 'flip':
      style = {transformOrigin: 'left center', transform: `perspective(2400px) rotateY(${(1 - t) * -95}deg)`, filter: `brightness(${lerp(0.5, 1, t)})`};
      break;
    case 'drop': {
      const sp = spring({frame: f, fps: 30, config: {damping: 12, stiffness: 140}});
      const sq = Math.max(0, sp - 1);
      style = {transform: `translateY(${(1 - sp) * -1150}px) rotate(${(1 - Math.min(1, sp)) * -6}deg) scale(${1 + sq * 0.25}, ${1 - sq * 0.35})`, transformOrigin: 'center bottom', boxShadow: '0 -30px 90px rgba(0,0,0,0.55)'};
      break;
    }
      break;
    case 'whip': {
      const b = Math.sin(t * Math.PI) * 30;
      style = {transform: `translateX(${(1 - t) * 1920}px)`, filter: b > 0.5 ? `blur(${b}px)` : undefined};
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
  // a quiet exit: the outgoing sheet sinks back a little and dims under the next one
  const exitStyle: React.CSSProperties = exit > 0 ? {transform: `scale(${lerp(1, 0.94, exit)})`, filter: `brightness(${lerp(1, 0.55, exit)})`} : {};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>
        <AbsoluteFill style={exitStyle}>
          <AbsoluteFill style={{transform: `translate(${Math.sin(f / 80 + seed) * 7}px, ${Math.cos(f / 95 + seed * 1.7) * 5}px) scale(${lerp(1, 1.04, Math.min(1, f / Math.max(1, d)))}) rotate(${Math.sin(f / 120 + seed) * 0.25}deg)`}}>{children}</AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
      {over}
    </AbsoluteFill>
  );
};

/* ---------------- chapter opener: "EXTRA!" special edition ---------------- */
export const CHAPTER_LEN = 84;

export const ChapterPaper: React.FC<{num: number; title: string; kicker?: string}> = ({num, title, kicker}) => {
  const f = useCurrentFrame();
  const spin = prog(f, 0, 22, Easing.out(Easing.cubic));
  const leave = prog(f, CHAPTER_LEN - 16, 16, Easing.in(Easing.cubic));
  const push = interpolate(f, [22, CHAPTER_LEN - 16], [0, 1], cl);
  const shake = f > 20 && f < 26 ? (random(`sh${f}`) - 0.5) * 10 : 0;
  return (
    <AbsoluteFill style={{background: `rgba(10,6,3,${0.75 * (1 - leave)})`}}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `translate(${shake}px, ${leave * -1300}px) scale(${lerp(0.05, 0.92, spin) * lerp(1, 1.05, push)}) rotate(${lerp(-900, -2, spin) + leave * -10}deg)`}}>
          <div style={{position: 'relative', width: 1500, height: 960}}>
            <Sheet w={1500} h={960} id={`chap${num}`}>
              <div style={{textAlign: 'center', borderBottom: `5px double ${C.ink}`, paddingBottom: 12}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: C.ink, lineHeight: 1}}>The Hidden Mechanics Gazette</div>
                <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: OLD, fontSize: 24, color: C.faded, marginTop: 10, borderTop: `2px solid ${C.ink}`, paddingTop: 8}}>
                  <span>{kicker ?? `SPECIAL EDITION · CHAPTER ${num}`}</span>
                  <span>★ EXTRA! EXTRA! ★</span>
                  <span>WI-FI NOT INCLUDED</span>
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 50, marginTop: 50}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 330, lineHeight: 0.8, color: C.red, width: 360, textAlign: 'center'}}>{num}</div>
                <div style={{flex: 1, fontFamily: DISPLAY, fontWeight: 900, fontSize: title.length > 24 ? 104 : 124, lineHeight: 0.98, color: C.ink, textTransform: 'uppercase'}}>{title}</div>
              </div>
              <div style={{display: 'flex', gap: 40, marginTop: 50, borderTop: `2px solid ${C.ink}`, paddingTop: 30}}>
                {[0, 1, 2].map((k) => (
                  <Lines key={k} n={9} w={430} seed={`cp${num}${k}`} />
                ))}
              </div>
            </Sheet>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Small manila tab top-left showing the current chapter. */
export const ChapterTab: React.FC<{chapters: {start: number; title: string}[]; end: number}> = ({chapters, end}) => {
  const f = useCurrentFrame();
  const k = chapters.findIndex((c, i) => f >= c.start && f < (chapters[i + 1]?.start ?? end));
  if (k < 0) return null;
  const t = prog(f, chapters[k].start + CHAPTER_LEN - 10, 14, out);
  return (
    <div style={{position: 'absolute', top: 30, left: 40, display: 'flex', alignItems: 'center', gap: 16, transform: `translateY(${(1 - t) * -90}px)`}}>
      <div style={{background: C.manila, padding: '8px 20px', fontFamily: TYPE, fontSize: 22, color: C.ink, boxShadow: '0 6px 16px rgba(0,0,0,0.5)', borderRadius: '6px 6px 0 0'}}>
        CH. {k + 1} — {chapters[k].title.toUpperCase()}
      </div>
      <div style={{display: 'flex', gap: 8}}>
        {chapters.map((_, i) => (
          <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: i <= k ? C.manila : 'rgba(217,183,122,0.25)'}} />
        ))}
      </div>
    </div>
  );
};

/** Old projector finish: flicker, weave, dust, scratches, light leaks, vignette. */
export const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.03 + random(`fl${f}`) * 0.04;
  const leak = Math.max(0, Math.sin(f / 97) * Math.sin(f / 41)) * 0.18;
  return (
    <>
      <AbsoluteFill style={{background: `rgba(30,18,6,${flick})`, pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 80% at 100% 20%, rgba(255,140,50,${leak}), transparent 70%)`, mixBlendMode: 'screen', pointerEvents: 'none'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 240px rgba(0,0,0,0.8)', pointerEvents: 'none'}} />
      {random(`sc${Math.floor(f / 3)}`) > 0.55 ? <div style={{position: 'absolute', left: random(`sx${Math.floor(f / 3)}`) * 1920, top: 0, bottom: 0, width: 2, background: 'rgba(240,230,210,0.18)'}} /> : null}
      {new Array(5).fill(0).map((_, i) =>
        random(`d${i}${Math.floor(f / 2)}`) > 0.65 ? (
          <div key={i} style={{position: 'absolute', left: random(`ddx${i}${f}`) * 1920, top: random(`ddy${i}${f}`) * 1080, width: 3, height: 3 + random(`ddh${i}${f}`) * 36, background: 'rgba(240,230,210,0.3)', borderRadius: 2}} />
        ) : null,
      )}
      <Grain id="filmgrain" opacity={0.22} />
    </>
  );
};

export const ArchiveCaptions: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 1300}), []);
  const ms = (f / fps) * 1000;
  const page = pages.find((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs));
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 50, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(20,16,12,0.86)', padding: '10px 32px', fontFamily: OLD, fontWeight: 700, fontSize: 42, color: '#F2E8D2', whiteSpace: 'pre', borderTop: `2px solid ${C.red}`}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? '#FFB199' : ms >= t.fromMs ? '#F2E8D2' : 'rgba(242,232,210,0.5)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const _fontsUsed = OLD_I;
