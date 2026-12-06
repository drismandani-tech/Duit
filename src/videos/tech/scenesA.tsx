import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, HAND, Halftone, Lines, Note, OLD, OLD_I, Pencil, Press, Sheet, Sfx, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, useCam, useCue, useDrop} from './kit';
import {BlackHole, Candy, Dish, Gavel, GlueTube, Phone, SpaceBG, Viking, Wave, WifiIcon, WoodMouse, BubbleWrap, Person} from './art';

export type SP = {d: number};

/** A newspaper clipping with a kicker, headline and optional art. */
export const Clipping: React.FC<{w: number; h: number; id: string; kicker?: string; title: string; from?: number; size?: number; children?: React.ReactNode; tone?: string; foot?: string}> = ({w, h, id, kicker, title, from = 0, size = 64, children, tone, foot}) => (
  <div style={{position: 'relative', width: w, height: h}}>
    <Sheet w={w} h={h} id={id} fold={false} tone={tone} pad="34px 44px">
      {kicker ? <div style={{fontFamily: TYPE, fontSize: 26, color: C.red, letterSpacing: '0.12em', borderBottom: `2px solid ${C.ink}`, paddingBottom: 8, marginBottom: 14}}>{kicker}</div> : null}
      <Press text={title} from={from} size={size} stagger={2} lh={1.02} />
      {children}
      {foot ? <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, fontFamily: OLD_I, fontSize: 22, color: C.faded, textAlign: 'center'}}>{foot}</div> : null}
    </Sheet>
  </div>
);

/* ===================== HOOK ===================== */

/** 0 · The Wi-Fi icon on your phone came from a black hole hunt. */
export const H0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bh = useCue('exploding black holes', 0.45);
  const fast = useCue('makes it fast', 0.3);
  const arcs = Math.min(3, Math.floor(f / 6));
  const boom = prog(f, bh + 8, 26, Easing.out(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 0, y: 120, s: 1.0},
    {f: fast, x: 0, y: 100, s: 0.92},
    {f: bh, x: -300, y: 110, s: 0.8},
    {f: d, x: -330, y: 120, s: 0.86},
  ]);
  const space = prog(f, bh - 10, 16);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{opacity: space}}>
        <SpaceBG />
      </AbsoluteFill>
      <Stage cam={cam}>
        <At x={0} y={0} r={-4}>
          <div style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.6))', transform: `scale(${1 + Math.sin(f / 9) * 0.01})`}}>
            <Phone w={380} bars={arcs} />
          </div>
        </At>
        <At x={780} y={40}>
          <div style={{opacity: space}}>
            <BlackHole size={420} spin={f * 1.5} burst={boom} />
          </div>
        </At>
        {/* dotted path from the black hole to the phone */}
        <svg width="900" height="200" style={{position: 'absolute', left: 120, top: -60, overflow: 'visible'}}>
          <path d="M560 100 C 400 0, 200 200, 40 80" pathLength={1} strokeDasharray="0.02 0.02" strokeDashoffset={-f * 0.01} stroke="#F4D9A0" strokeWidth="6" fill="none" opacity={space * prog(f, bh + 10, 20)} />
        </svg>
      </Stage>
      {/* headline, readable from frame 0, inside the safe area */}
      <div style={{position: 'absolute', top: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.paper, padding: '12px 44px 16px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', transform: `rotate(-1.2deg) scale(${lerp(1.06, 1, prog(f, 0, 12))})`, textAlign: 'center'}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.ink, lineHeight: 1.02}}>
            YOUR WI-FI CAME FROM A<br />
            <span style={{color: C.red}}>BLACK HOLE</span> HUNT
          </div>
        </div>
      </div>
      <Sfx at={bh + 8} file="flash" volume={0.45} />
    </AbsoluteFill>
  );
};

/** 1 · Zero black holes found, but your buffering got better. */
export const H1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const buf = useCue('fix your buffering', 0.55);
  const kind = useCue('kind of', 0.85);
  const cam = useCam([
    {f: 0, x: 200, y: 0, s: 0.95},
    {f: buf - 4, x: 160, y: 0, s: 1.0},
    {f: buf + 20, x: -300, y: 0, s: 1.05},
    {f: d, x: -320, y: 10, s: 1.1},
  ]);
  const spin = f * 9;
  const loaded = prog(f, buf + 20, 14);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={0} r={-3}>
          <Clipping w={760} h={560} id="h1a" kicker="OBSERVATORY REPORT" title="Black holes found:" size={70}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 260, color: C.red, textAlign: 'center', lineHeight: 1, marginTop: 10}}>0</div>
          </Clipping>
        </At>
        <At x={480} y={20} r={2}>
          <div style={{position: 'relative', width: 760, height: 520, background: '#2B241C', borderRadius: 20, padding: 24, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
            <div style={{width: '100%', height: '100%', background: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              {loaded < 1 ? (
                <svg width="200" height="200" viewBox="-50 -50 100 100" style={{opacity: 1 - loaded}}>
                  {new Array(8).fill(0).map((_, i) => (
                    <circle key={i} cx={Math.cos(((i * 45 + spin) * Math.PI) / 180) * 30} cy={Math.sin(((i * 45 + spin) * Math.PI) / 180) * 30} r={4 + i * 0.6} fill={C.ink} opacity={0.2 + i * 0.1} />
                  ))}
                </svg>
              ) : null}
              <div style={{position: 'absolute', fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.green, opacity: loaded, transform: `scale(${lerp(1.4, 1, loaded)})`}}>▶ PLAYING</div>
            </div>
          </div>
        </At>
        <At x={480} y={330}>
          <Note text="...kind of." at={kind} size={70} r={-4} />
        </At>
      </Stage>
      <Sfx at={buf + 20} file="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

const TEASE = [
  {t: 'Wi-Fi from a space hunt', cue: 'the wifi that', x: -600, y: -270},
  {t: 'A Viking in your earbuds', cue: 'the viking king', x: 0, y: -290},
  {t: 'A snack that melted', cue: 'the snack that', x: 600, y: -270},
  {t: 'Wallpaper nobody wanted', cue: 'the wallpaper nobody', x: -600, y: 230},
  {t: 'A wooden box with a tail', cue: 'the wooden box', x: 0, y: 250},
  {t: 'Too sticky to use', cue: 'and the glue', x: 600, y: 230},
];

const TeaseArt: React.FC<{i: number; f: number}> = ({i, f}) => {
  if (i === 0) return <WifiIcon size={170} on={1 + (Math.floor(f / 8) % 3)} />;
  if (i === 1) return <Viking w={150} blue={1} />;
  if (i === 2) return <Candy w={230} melt={Math.min(1, Math.max(0, (f % 90) / 60))} />;
  if (i === 3) return <BubbleWrap cols={6} rows={3} r={16} />;
  if (i === 4) return <WoodMouse w={200} />;
  return <GlueTube w={250} label="GLUE" drip={(f % 40) / 40} />;
};

/** 2 · "In the next few minutes..." — six clippings land on the desk. */
export const H2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = TEASE.map((c, i) => useCue(c.cue, 0.1 + i * 0.13)); // eslint-disable-line react-hooks/rules-of-hooks
  const dig = useCue('lets dig in', 0.92);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.64},
    {f: d, x: 0, y: 0, s: 0.72},
  ]);
  const active = cues.reduce((acc, c, i) => (f >= c - 4 ? i : acc), -1);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {TEASE.map((c, i) => {
          const drop = useDrop(cues[i] - 4, {y: -700, r: i % 2 ? 8 : -8}); // eslint-disable-line react-hooks/rules-of-hooks
          return (
            <At key={i} x={c.x} y={c.y} r={(random(`tr${i}`) - 0.5) * 6}>
              <div style={{...drop.style, scale: active === i && f < dig ? '1.1' : '1', transition: 'none', zIndex: active === i ? 5 : 1}}>
                <Clipping w={540} h={430} id={`tz${i}`} kicker={`STORY No. ${i + 1}`} title={c.t} from={cues[i]} size={44}>
                  <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: 220, marginTop: 6, transform: 'scale(1.35)'}}>
                    <TeaseArt i={i} f={f} />
                  </div>
                </Clipping>
              </div>
              <Sfx at={cues[i] + 4} file="paper" volume={0.35} />
            </At>
          );
        })}
        <At x={0} y={-10}>
          <div style={{opacity: prog(f, dig, 10)}}>
            <Stamp text="Let's dig in" at={dig} size={90} r={-6} />
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 1: WI-FI ===================== */

/** 3 · Australia, 1970s: listening to the sky for tiny exploding black holes. */
export const W1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tiny = useCue('tiny black holes', 0.4);
  const blip = useCue('faint radio blip', 0.8);
  const cam = useCam([
    {f: 0, x: 0, y: 80, s: 0.9},
    {f: tiny, x: -260, y: 160, s: 1.0},
    {f: blip, x: -120, y: 60, s: 1.12},
    {f: d, x: -100, y: 40, s: 1.16},
  ]);
  const flash = prog(f, blip, 10);
  return (
    <AbsoluteFill>
      <SpaceBG />
      <Stage cam={cam}>
        <At x={-520} y={150}>
          <Dish w={470} tilt={-24} />
        </At>
        <At x={-560} y={560}>
          <div style={{width: 1400, height: 140, background: '#0A0F1C', borderTop: '4px solid #2B3A58'}} />
        </At>
        <At x={-560} y={-260}>
          <div style={{background: C.paper, padding: '10px 26px', fontFamily: TYPE, fontSize: 40, color: C.ink, transform: 'rotate(-2deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
            <Typed text="THE NETHERLANDS · 1970s" from={4} cps={1.2} />
          </div>
        </At>
        <At x={420} y={-180}>
          <div style={{opacity: prog(f, tiny - 4, 12), transform: `scale(${lerp(0.3, 1, prog(f, tiny - 4, 18, out))})`}}>
            <BlackHole size={240} spin={f * 2} burst={flash > 0 ? prog(f, blip, 24) : 0} />
          </div>
          <Note text="smaller than an atom!" at={tiny + 24} size={50} r={-6} color="#F4D9A0" style={{position: 'absolute', left: -40, top: 250}} />
        </At>
        {/* the faint signal travelling to the dish */}
        <At x={-80} y={-30} r={22}>
          <div style={{opacity: prog(f, blip, 8) * (0.6 + 0.4 * Math.sin(f / 3))}}>
            <Wave w={520} h={70} mess={0.15} color="#F4D9A0" seed="bl" sw={5} phase={f / 3} />
          </div>
        </At>
      </Stage>
      <Sfx at={blip} file="tick" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 4 · Smeared signals, unscrambled with fast Fourier transforms. */
export const W2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const math = useCue('heavy math', 0.4);
  const un = useCue('a way to unscramble', 0.75);
  const clean = prog(f, un, 30, Easing.inOut(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 0, y: -160, s: 1.05},
    {f: math, x: 0, y: 40, s: 0.95},
    {f: un, x: 0, y: -120, s: 1.0},
    {f: d, x: 0, y: -140, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-1}>
          <div style={{position: 'relative', width: 1500, height: 920}}>
            <Sheet w={1500} h={920} id="w2" tone="#E9E3CF" fold={false} pad="40px 60px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(90,130,170,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(90,130,170,0.16) 2px, transparent 2px)', backgroundSize: '60px 60px'}} />
              <div style={{fontFamily: TYPE, fontSize: 40, color: C.red}}>SIGNAL RECEIVED:</div>
              <div style={{marginTop: 20, height: 200}}>
                <Wave w={1380} h={200} mess={1 - clean} seed={`sc${Math.floor(f / 4)}`} freq={9} sw={6} />
              </div>
              <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 30, opacity: prog(f, math, 10)}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink}}>
                  <Typed text="FAST FOURIER TRANSFORM" from={math} cps={1.4} />
                </div>
              </div>
              <div style={{fontFamily: OLD_I, fontSize: 64, color: C.ink, marginTop: 30, opacity: prog(f, math + 20, 14)}}>
                X(k) = Σ x(n) · e<sup>−2πi·kn/N</sup>
              </div>
              <Note text="= the un-scrambler" at={un} size={64} r={-3} style={{position: 'absolute', right: 40, bottom: 40}} />
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={un + 10} file="whoosh" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 5 · Result: zero. Total bust. */
export const W3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bust = useCue('total bust', 0.45);
  const rough = useCue('science can be', 0.75);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: bust, x: 0, y: -40, s: 1.05},
    {f: d, x: 60, y: 60, s: 1.15},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={1.5}>
          <Clipping w={1300} h={760} id="w3" kicker="FINAL RESULT OF THE SEARCH" title="Exploding black holes detected:" size={78}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, marginTop: 20}}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 300, color: C.ink, lineHeight: 1}}>{Math.max(0, 9 - Math.floor(f / 3))}</div>
            </div>
          </Clipping>
        </At>
        <At x={300} y={210}>
          <Stamp text="Total bust" at={bust} size={110} r={-12} />
        </At>
        <At x={-380} y={300}>
          <Note text="science can be rough" at={rough} size={60} r={3} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 6 · The 1990s: indoor radio bounces off walls, desks, the fridge. */
export const W4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const csiro = useCue('csiro australias', 0.2);
  const bounce = useCue('indoors radio', 0.45);
  const fam = useCue('sound familiar', 0.75);
  const cam = useCam([
    {f: 0, x: 0, y: -260, s: 1.1},
    {f: csiro + 30, x: 0, y: -200, s: 1.0},
    {f: bounce + 10, x: 0, y: 60, s: 0.82},
    {f: fam, x: 260, y: 60, s: 1.0},
    {f: d, x: 280, y: 60, s: 1.05},
  ]);
  const t = Math.max(0, f - bounce);
  // signal path bouncing in the room
  const path = 'M -560 120 L -200 -220 L 140 200 L 420 -180 L 560 160 L 260 300';
  const p = Math.min(1, t / 60);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-420}>
          <div style={{background: C.paper, padding: '12px 34px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)', transform: 'rotate(-1deg)'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.red}}>THE 1990s</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink}}>
              <Typed text="CSIRO · Australia's national science agency" from={csiro} cps={1.8} caret={false} />
            </div>
          </div>
        </At>
        {/* the room, drawn like a floor plan */}
        <At x={0} y={60}>
          <div style={{position: 'relative', width: 1400, height: 720}}>
            <Sheet w={1400} h={720} id="room" tone="#E6EBEF" fold={false} pad="0">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(46,74,122,0.18) 2px, transparent 2px), linear-gradient(90deg, rgba(46,74,122,0.18) 2px, transparent 2px)', backgroundSize: '50px 50px'}} />
              <div style={{position: 'absolute', inset: 30, border: `10px solid #2E4A7A`}} />
              {[
                {l: 'FRIDGE', x: 1110, y: 60, w: 200, h: 260},
                {l: 'DESK', x: 520, y: 480, w: 360, h: 150},
                {l: 'WALL', x: 400, y: 60, w: 40, h: 300},
              ].map((b) => (
                <div key={b.l} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, border: `5px solid #2E4A7A`, background: 'rgba(46,74,122,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: TYPE, fontSize: 30, color: '#2E4A7A', writingMode: b.w < 60 ? 'vertical-rl' : undefined}}>
                  {b.l}
                </div>
              ))}
              <svg width="1400" height="720" style={{position: 'absolute', inset: 0}}>
                <g transform="translate(700 360)">
                  <path d={path} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} stroke={C.red} strokeWidth="9" fill="none" strokeLinejoin="round" />
                  {[0.2, 0.4, 0.6, 0.8].map((k) =>
                    p > k ? <circle key={k} cx={[-200, 140, 420, 560][Math.round(k * 5) - 1]} cy={[-220, 200, -180, 160][Math.round(k * 5) - 1]} r={18 + (1 - Math.min(1, (p - k) * 6)) * 30} fill="none" stroke={C.red} strokeWidth="4" opacity={1 - Math.min(1, (p - k) * 3)} /> : null,
                  )}
                </g>
              </svg>
              <div style={{position: 'absolute', left: 60, top: 400}}>
                <WifiIcon size={120} color="#2E4A7A" />
              </div>
              <div style={{position: 'absolute', left: 900, top: 560, transform: 'rotate(-8deg)'}}>
                <Phone w={70} bars={1 + (Math.floor(f / 10) % 2)} />
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={330}>
          <Note text="sound familiar?" at={fam} size={64} r={-5} />
        </At>
      </Stage>
      {[0.2, 0.4, 0.6, 0.8].map((k) => (
        <Sfx key={k} at={bounce + k * 60} file="tick" volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};

/** 7 · Split one big signal into many small ones, side by side, then stitch them back. */
export const W5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const split = useCue('split one big', 0.3);
  const side = useCue('side by side', 0.6);
  const stitch = useCue('stitch them back', 0.85);
  const sp = prog(f, split, 24, out);
  const join = prog(f, stitch, 24, Easing.inOut(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: split + 10, x: 0, y: 0, s: 0.88},
    {f: side + 10, x: -100, y: 0, s: 1.0},
    {f: stitch + 10, x: 280, y: 0, s: 1.02},
    {f: d, x: 300, y: 0, s: 1.08},
  ]);
  const N = 8;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={{position: 'relative', width: 1700, height: 900}}>
            <Sheet w={1700} h={900} id="w5" fold={false} pad="40px 50px">
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: TYPE, fontSize: 32, color: C.red}}>
                <span>1. ONE BIG SIGNAL</span>
                <span style={{opacity: prog(f, side, 10)}}>2. MANY SMALL ONES, SIDE BY SIDE</span>
                <span style={{opacity: prog(f, stitch, 10)}}>3. STITCHED BACK</span>
              </div>
              <div style={{position: 'absolute', left: 50, top: 120, width: 1600, height: 700}}>
                {new Array(N).fill(0).map((_, i) => {
                  const y = lerp(320, 40 + i * 85, sp) * (1 - join) + 320 * join;
                  const x = lerp(0, 430, sp) * (1 - join) + 1060 * join;
                  return (
                    <div key={i} style={{position: 'absolute', left: x, top: y, opacity: i === 0 || sp > 0.05 ? 1 : 0}}>
                      <Wave w={lerp(520, 640, sp * (1 - join))} h={lerp(120, 60, sp * (1 - join))} mess={0} freq={lerp(4, 2, sp * (1 - join))} phase={f / 6 + i} color={i % 2 ? C.ink : C.red} sw={lerp(7, 4, sp * (1 - join))} />
                    </div>
                  );
                })}
              </div>
              <div style={{position: 'absolute', right: 50, bottom: 40, opacity: join}}>
                <Stamp text="Signal clear" at={stitch + 26} size={60} r={-6} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={split} file="whoosh" volume={0.3} />
      <Sfx at={stitch} file="whoosh" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 8 · 1996 US patent, the court fight, $450 million. */
export const W6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const court = useCue('went to court', 0.35);
  const by = useCue('by 2015', 0.55);
  const notbad = useCue('not bad for', 0.85);
  const drop = useDrop(4, {y: -900, r: -6});
  const cam = useCam([
    {f: 0, x: 300, y: 0, s: 0.95},
    {f: court, x: 0, y: 0, s: 0.9},
    {f: by + 6, x: -320, y: 0, s: 1.05},
    {f: d, x: -340, y: 30, s: 1.1},
  ]);
  const swing = court > 0 ? Math.max(0, Math.sin(Math.min(Math.PI, (f - court) / 4))) * -40 : 0;
  const money = interpolate(f, [by + 6, by + 46], [0, 450], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-480} y={0} r={-3}>
          <div style={drop.style}>
            <Clipping w={700} h={860} id="pat" kicker="UNITED STATES PATENT · 1996" title="Wireless LAN" size={74} tone="#EFE8D4" foot="Granted to CSIRO, Australia">
              <Lines n={14} w={600} seed="pt" />
              <div style={{position: 'absolute', right: 0, top: 220}}>
                <Stamp text="Granted" at={18} size={56} r={-10} />
              </div>
            </Clipping>
          </div>
        </At>
        <At x={180} y={260}>
          <div style={{opacity: prog(f, court - 6, 8)}}>
            <Gavel w={300} a={swing} />
          </div>
        </At>
        <At x={560} y={-60}>
          <div style={{opacity: prog(f, by, 10), background: C.paper, padding: '30px 50px', boxShadow: '0 20px 60px rgba(0,0,0,0.55)', transform: 'rotate(2deg)', textAlign: 'center'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>SETTLEMENTS BY 2015</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.green, lineHeight: 1}}>${Math.round(money)}M+</div>
          </div>
        </At>
        <At x={560} y={210}>
          <Note text="from a search that found nothing" at={notbad} size={48} r={-3} />
        </At>
      </Stage>
      <Sfx at={court + 2} file="thud" volume={0.55} />
      <Sfx at={by + 46} file="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

/** 9 · "Wi-Fi" stands for nothing; the real name was IEEE 802.11b Direct Sequence. */
export const W7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const not = useCue('does not stand', 0.2);
  const anyth = useCue('stand for anything', 0.45);
  const real = useCue('the real technical', 0.65);
  const good = useCue('good call marketing', 0.9);
  const strike = prog(f, not + 12, 14);
  const cam = useCam([
    {f: 0, x: 0, y: 200, s: 1.0},
    {f: anyth, x: 0, y: 160, s: 0.95},
    {f: real + 10, x: 0, y: -160, s: 1.0},
    {f: good, x: 0, y: -40, s: 0.85},
    {f: d, x: 0, y: -40, s: 0.9},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-180}>
          <div style={{position: 'relative'}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 116, color: '#F2E8D2', whiteSpace: 'nowrap', textShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>
              Wi-Fi = <span style={{fontStyle: 'italic'}}>Wireless Fidelity</span>
            </div>
            <Pencil w={1100} h={60} t={strike} sw={14} style={{left: 0, top: 54}} d="M10 30 C 400 10, 1000 50, 1390 20" />
          </div>
        </At>
        <At x={-40} y={20}>
          <Stamp text="Myth" at={not + 18} size={80} r={-8} />
          <Note text={'"It doesn\'t stand for anything."'} at={anyth} size={64} r={-2} color="#F2E8D2" style={{marginTop: 30}} />
        </At>
        <At x={0} y={330}>
          <div style={{opacity: prog(f, real - 4, 10), background: C.paper, padding: '20px 40px', boxShadow: '0 20px 50px rgba(0,0,0,0.55)', transform: 'rotate(-1deg)'}}>
            <div style={{fontFamily: TYPE, fontSize: 28, color: C.red}}>THE ACTUAL TECHNICAL NAME:</div>
            <div style={{fontFamily: TYPE, fontSize: 70, color: C.ink, whiteSpace: 'nowrap'}}>
              <Typed text="IEEE 802.11b Direct Sequence" from={real + 6} cps={1.1} />
            </div>
          </div>
        </At>
        <At x={560} y={480}>
          <Note text="good call, marketing." at={good} size={56} r={-6} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

export const _unused = {HAND, Halftone, OLD, Person, Lines};
