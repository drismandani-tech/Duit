import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, HAND, Lines, Note, OLD_I, Pencil, Press, Sheet, Sfx, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, useCam, useCue, useDrop} from './kit';
import {BlackHole, BubbleWrap, Candy, Curtain, GlueTube, Kettle, Kernel, Phone, Splat, Viking, WifiIcon} from './art';
import {Cut, FullPhoto, GRADE, Label, Print, Sweep} from './photo';
import {Clipping, SP} from './scenesA';

/* Photo-led versions of the scenes: big real objects (cut-outs and archive prints). */

/** 0 · Hook: phone Wi-Fi icon, then a real black hole image takes over. */
export const H0p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bh = useCue('exploding black holes', 0.45);
  const never = useCue('they never found', 0.8);
  const arcs = Math.min(3, Math.floor(f / 6));
  const space = prog(f, bh - 8, 14);
  const cam = useCam([
    {f: 0, x: 0, y: 90, s: 1.02},
    {f: bh - 8, x: 0, y: 80, s: 0.94},
    {f: bh + 10, x: -460, y: 90, s: 0.8},
    {f: d, x: -480, y: 100, s: 0.84},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{opacity: space}}>
        <FullPhoto p="blackhole-1.jpg" dur={d} from={[1.3, 0, 0]} to={[1.05, 0, 0]} dim={0.05} />
      </AbsoluteFill>
      <Stage cam={cam}>
        <At x={0} y={0} r={-4}>
          <div style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.6))', transform: `scale(${1 + Math.sin(f / 9) * 0.01})`}}>
            <Phone w={420} bars={arcs} />
          </div>
        </At>
        <At x={920} y={0}>
          <div style={{opacity: space}}>
            <svg width="900" height="200" style={{overflow: 'visible', position: 'absolute', left: -880, top: -100}}>
              <path d="M820 100 C 600 -40, 300 240, 60 100" pathLength={1} strokeDasharray="0.02 0.02" strokeDashoffset={-f * 0.01} stroke="#F4D9A0" strokeWidth="7" fill="none" opacity={prog(f, bh + 10, 20)} />
            </svg>
          </div>
        </At>
      </Stage>
      <div style={{position: 'absolute', top: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.paper, padding: '12px 44px 16px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', transform: `rotate(-1.2deg) scale(${lerp(1.06, 1, prog(f, 0, 12))})`, textAlign: 'center'}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.ink, lineHeight: 1.02}}>
            YOUR WI-FI CAME FROM A<br />
            <span style={{color: C.red}}>BLACK HOLE</span> HUNT
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 120, bottom: 150, opacity: prog(f, never, 8)}}>
        <Label text="BLACK HOLES FOUND: 0" at={never} size={44} dark />
      </div>
      <Sfx at={bh - 6} file="flash" volume={0.45} />
    </AbsoluteFill>
  );
};

const TEASE = [
  {t: 'Wi-Fi from a space hunt', cue: 'the wifi that'},
  {t: 'A Viking in your earbuds', cue: 'the viking king'},
  {t: 'A snack that melted', cue: 'the snack that'},
  {t: 'Wallpaper nobody wanted', cue: 'the wallpaper nobody'},
  {t: 'A wooden box with a tail', cue: 'the wooden box'},
  {t: 'Too sticky to use', cue: 'and the glue'},
];

const TeasePic: React.FC<{i: number; f: number}> = ({i, f}) => {
  if (i === 0) return <Img src={staticFile('tech-assets/raw/westerbork-4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} />;
  if (i === 1) return <Img src={staticFile('tech-assets/cut/vikinghelmet-2.png')} style={{height: '92%', filter: GRADE}} />;
  if (i === 2) return <Candy w={300} melt={Math.min(1, Math.max(0, (f % 90) / 60))} />;
  if (i === 3) return <Img src={staticFile('tech-assets/raw/bubblewrap-2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} />;
  if (i === 4) return <Img src={staticFile('tech-assets/cut/engelbartmouse-1.png')} style={{width: '92%', filter: GRADE}} />;
  return <GlueTube w={560} label="GLUE" drip={(f % 40) / 40} />;
};

/** 2 · Six stories: one big card at a time, then the whole spread. */
export const H2p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = TEASE.map((c, i) => useCue(c.cue, 0.1 + i * 0.13)); // eslint-disable-line react-hooks/rules-of-hooks
  const dig = useCue('lets dig in', 0.92);
  const active = cues.reduce((acc, c, i) => (f >= c - 4 ? i : acc), -1);
  const grid = prog(f, dig - 6, 16, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Desk />
      {TEASE.map((c, i) => {
        if (f < cues[i] - 4) return null;
        const big = {x: 960, y: 560, s: 1};
        const small = {x: 360 + (i % 3) * 600, y: 300 + Math.floor(i / 3) * 470, s: 0.62};
        const isTop = i === active;
        const pos = grid > 0 ? {x: lerp(isTop ? big.x : small.x, small.x, grid), y: lerp(isTop ? big.y : small.y, small.y, grid), s: lerp(isTop ? 1 : 0.62, 0.62, grid)} : isTop ? big : {...small, s: 0.62};
        const enter = prog(f, cues[i] - 4, 12, out);
        const vis = grid > 0 || isTop ? 1 : 0.0;
        return (
          <div key={i} style={{position: 'absolute', left: pos.x, top: pos.y, transform: `translate(-50%,-50%) scale(${pos.s * lerp(1.2, 1, enter)}) rotate(${(random(`tt${i}`) - 0.5) * 6}deg)`, opacity: vis * enter, zIndex: isTop ? 5 : 1}}>
            <div style={{position: 'relative', width: 860, height: 680, background: C.paper, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', padding: '26px 34px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.12em', borderBottom: `2px solid ${C.ink}`, paddingBottom: 6}}>STORY No. {i + 1}</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, lineHeight: 1.05, margin: '10px 0 14px'}}>{c.t}</div>
              <div style={{height: 440, background: '#D8C8A2', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
                <TeasePic i={i} f={f} />
              </div>
            </div>
            <Sfx at={cues[i]} file="paper" volume={0.35} />
          </div>
        );
      })}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', zIndex: 9}}>
        <Stamp text="Let's dig in" at={dig} size={110} r={-6} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 3 · The 1970s: a radio telescope in the Netherlands listens for exploding mini black holes. */
export const W1p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tiny = useCue('tiny black holes', 0.45);
  const blip = useCue('faint radio blip', 0.8);
  return (
    <AbsoluteFill>
      <FullPhoto p="dwingeloo-1.jpg" dur={d} from={[1.05, 0, 40]} to={[1.25, -60, 20]} bw dim={0.1} />
      <div style={{position: 'absolute', left: 90, top: 80}}>
        <Label text="THE NETHERLANDS · 1970s" at={6} size={46} />
      </div>
      <div style={{position: 'absolute', left: 100, bottom: 120}}>
        <div style={{fontFamily: OLD_I, fontSize: 32, color: '#F2E8D2', textShadow: '0 2px 8px #000'}}>A Dutch radio telescope (Dwingeloo)</div>
      </div>
      <div style={{position: 'absolute', right: 110, top: 140, opacity: prog(f, tiny - 6, 12), transform: `scale(${lerp(0.6, 1, prog(f, tiny - 6, 18, out))})`}}>
        <div style={{width: 560, height: 560, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 10px #F4EEDF, 0 30px 70px rgba(0,0,0,0.7)', position: 'relative'}}>
          <Img src={staticFile('tech-assets/raw/blackhole-4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.2 + Math.sin(f / 30) * 0.03})`}} />
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <BlackHole size={200} spin={f * 2} burst={f > blip ? prog(f, blip, 26) : 0} />
          </AbsoluteFill>
        </div>
        <Note text="smaller than an atom!" at={tiny + 20} size={58} r={-6} color="#F4D9A0" style={{position: 'absolute', left: 40, top: 590}} />
      </div>
      <Sweep at={blip} />
      <Sfx at={blip} file="tick" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 8 · CSIRO, the 1996 patent, the court fight, $450 million. */
export const W6p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const court = useCue('went to court', 0.35);
  const by = useCue('by 2015', 0.55);
  const notbad = useCue('not bad for', 0.85);
  const cam = useCam([
    {f: 0, x: 260, y: 0, s: 0.98},
    {f: court, x: 120, y: 0, s: 0.92},
    {f: by + 6, x: -150, y: 0, s: 0.98},
    {f: d, x: -160, y: 20, s: 1.02},
  ]);
  const money = interpolate(f, [by + 6, by + 46], [0, 450], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-430} y={-20} r={-3}>
          <Print p="parkes-1.jpg" w={760} h={620} caption="CSIRO, Australia's national science agency" />
          <div style={{position: 'absolute', right: -40, bottom: 60}}>
            <Stamp text="Patented 1996" at={10} size={60} r={-10} />
          </div>
        </At>
        <At x={480} y={-80} r={2}>
          <div style={{opacity: prog(f, court - 4, 8), background: C.paper, padding: '30px 50px', boxShadow: '0 20px 60px rgba(0,0,0,0.55)', textAlign: 'center', width: 620}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>{f < by ? 'COURT CASE, FROM 2005' : 'SETTLEMENTS BY 2015'}</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 170, color: C.green, lineHeight: 1}}>${Math.round(money)}M+</div>
          </div>
        </At>
        <At x={480} y={250}>
          <Note text="from a search that found nothing" at={notbad} size={52} r={-3} color="#F2E8D2" />
        </At>
      </Stage>
      <Sfx at={court + 2} file="thud" volume={0.55} />
      <Sfx at={by + 46} file="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

/** 10 · The Viking in your pocket: a real Viking helmet and a pair of earbuds. */
export const B1p: React.FC<SP> = ({d}) => {
  const cam = useCam([
    {f: 0, x: 120, y: 30, s: 1.08},
    {f: d, x: -40, y: 0, s: 0.96},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-330} y={30}>
          <Cut p="vikinghelmet-2" w={820} at={0} />
          <div style={{position: 'absolute', left: 120, bottom: -40}}>
            <Label text="A REAL VIKING HELMET · 10th CENTURY" at={14} size={30} />
          </div>
        </At>
        <At x={560} y={40}>
          <Cut p="earbuds-3" w={560} at={8} r={8} />
        </At>
        <At x={560} y={-380}>
          <Note text="what's he doing in here?" at={22} size={60} r={-3} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 12 · Harald Bluetooth: his runestone and the famous tooth. */
export const B3p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tooth = useCue('dead tooth', 0.4);
  const idea = useCue('the idea he', 0.7);
  const blue = prog(f, tooth, 20);
  const cam = useCam([
    {f: 0, x: 380, y: 30, s: 0.95},
    {f: tooth - 10, x: -260, y: 20, s: 1.0},
    {f: tooth + 12, x: -320, y: -40, s: 1.45},
    {f: idea, x: 0, y: 0, s: 0.9},
    {f: d, x: 0, y: 0, s: 0.94},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-420} y={40}>
          <Cut p="jelling-4" w={760} at={0} float={0.3} />
          <div style={{position: 'absolute', left: 140, bottom: -30}}>
            <Label text="RUNESTONE AT JELLING, DENMARK · 10th CENTURY" at={12} size={28} />
          </div>
        </At>
        <At x={360} y={20} r={2}>
          <div style={{position: 'relative', width: 620, height: 860}}>
            <Sheet w={620} h={860} id="b3p" fold={false} pad="26px 34px">
              <div style={{fontFamily: TYPE, fontSize: 24, color: C.red, textAlign: 'center'}}>KING OF DENMARK · 10th CENTURY</div>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Viking w={470} blue={blue} />
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 50, color: C.ink, textAlign: 'center', lineHeight: 1.05}}>
                Harald &ldquo;<span style={{color: '#2E4A7A'}}>Bluetooth</span>&rdquo; Gormsson
              </div>
            </Sheet>
          </div>
          <Pencil w={160} h={120} t={prog(f, tooth + 14, 16)} style={{left: 230, top: 340}} d="M20 60 C 20 10, 140 10, 140 60 C 140 110, 20 110, 20 60" />
          <Note text="dead tooth, blue-gray" at={tooth + 24} size={50} r={-4} style={{position: 'absolute', left: 150, top: -70}} color="#FFB199" />
        </At>
        <At x={0} y={-430}>
          <div style={{opacity: prog(f, idea, 10)}}>
            <Label text="UNITED DENMARK + NORWAY  →  UNITES PHONES + COMPUTERS" at={idea} size={36} dark />
          </div>
        </At>
      </Stage>
      <Sfx at={tooth + 14} file="ding" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 15 · Next stop: your kitchen (a real countertop microwave). */
export const M1p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 0, y: 60, s: 1.15},
    {f: d, x: 0, y: 30, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={80}>
          <Cut p="radarange-1" w={1150} at={0} float={0.4} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 30% 40% at 42% 50%, rgba(255,200,120,${0.25 + Math.sin(f / 5) * 0.1}), transparent 70%)`, mixBlendMode: 'screen'}} />
        </At>
        <At x={0} y={-420}>
          <Press text="Next stop: your *kitchen*" from={2} size={100} stagger={3} />
        </At>
      </Stage>
      <Sfx at={2} file="tick" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 16 · Percy Spencer at Raytheon: the real magnetron and a WWII radar set. */
export const M2p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ray = useCue('top engineer', 0.4);
  const mag = useCue('working on magnetrons', 0.6);
  const radar = useCue('powered radar', 0.8);
  const cam = useCam([
    {f: 0, x: 300, y: 0, s: 1.0},
    {f: mag - 6, x: 260, y: 0, s: 0.95},
    {f: mag + 14, x: -180, y: 0, s: 0.96},
    {f: d, x: -200, y: 10, s: 1.0},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-330} y={0} r={-2}>
          <Clipping w={700} h={820} id="percy2" kicker="MEET THE INVENTOR" title="Percy Spencer" size={86}>
            <div style={{fontFamily: TYPE, fontSize: 40, color: C.ink, lineHeight: 1.9, marginTop: 40}}>
              <div><Typed text="✓ farm boy from Maine" from={10} cps={1.4} caret={false} /></div>
              <div><Typed text="✓ self-taught" from={30} cps={1.4} caret={false} /></div>
              <div style={{color: C.red}}><Typed text="✓ top engineer, Raytheon" from={ray} cps={1.4} caret={false} /></div>
            </div>
          </Clipping>
        </At>
        <At x={420} y={-60}>
          <Cut p="magnetron-4" w={560} at={mag - 4} bw />
          <div style={{position: 'absolute', left: 60, bottom: -60}}>
            <Label text="A MAGNETRON (WWII)" at={mag + 8} size={34} />
          </div>
        </At>
        <At x={760} y={300}>
          <div style={{opacity: prog(f, radar - 4, 10)}}>
            <Print p="radar-1.jpg" w={420} h={300} bw at={radar - 4} caption="WWII radar unit" r={4} />
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 18 · Popcorn popped, then the egg in the kettle exploded. */
export const M4p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pop = useCue('they popped', 0.25);
  const egg = useCue('then he tried', 0.45);
  const boom = useCue('it exploded', 0.6);
  const sticky = useCue('a sticky believer', 0.9);
  const cam = useCam([
    {f: 0, x: 330, y: 0, s: 1.0},
    {f: egg, x: 300, y: 0, s: 1.02},
    {f: egg + 14, x: -320, y: 0, s: 1.0},
    {f: boom + 4, x: -340, y: -20, s: 1.12},
    {f: d, x: -320, y: 0, s: 1.0},
  ]);
  const shake = f > egg + 10 && f < boom ? Math.sin(f * 2.4) * 5 : 0;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-360} y={0} r={-2}>
          <Print p="popcorn-2.jpg" w={760} h={640} caption="Experiment No. 1: popcorn" at={0} />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{position: 'absolute', left: 80 + i * 170, top: 120 + (i % 2) * 220}}>
              <Stamp text="Pop!" at={pop - 6 + i * 4} size={54} r={(i % 2 ? 1 : -1) * 10} />
            </div>
          ))}
        </At>
        <At x={420} y={0} r={1.5}>
          <Clipping w={640} h={720} id="egg2" kicker="EXPERIMENT No. 2" title="Egg in a kettle" size={70}>
            <div style={{position: 'relative', height: 420, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
              <Kettle w={330} shake={shake} />
              <div style={{position: 'absolute', left: 180, top: 40}}>
                <Splat size={320} t={prog(f, boom, 10, out)} />
              </div>
            </div>
          </Clipping>
        </At>
        <At x={420} y={440}>
          <Note text="the coworker: now a sticky believer" at={sticky} size={48} r={-3} color="#F2E8D2" />
        </At>
      </Stage>
      {[0, 3, 6, 9].map((k) => (
        <Sfx key={k} at={pop - 6 + k * 3} file="tick" volume={0.35} />
      ))}
      <Sfx at={boom} file="flash" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 21 · Real bubble wrap filling the screen, bubbles popping. */
export const P1p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const lie = useCue('dont lie', 0.7);
  return (
    <AbsoluteFill>
      <FullPhoto p="bubblewrap-2.jpg" dur={d} from={[1.25, 0, 0]} to={[1.05, 0, 0]} dim={0.1} />
      {new Array(9).fill(0).map((_, k) => {
        const t = prog(f, 8 + k * 7, 8, out);
        if (t <= 0 || t >= 1) return null;
        return <div key={k} style={{position: 'absolute', left: 200 + random(`px${k}`) * 1500, top: 220 + random(`py${k}`) * 650, width: 140, height: 140, marginLeft: -70, marginTop: -70, borderRadius: '50%', border: `6px solid rgba(255,250,235,${1 - t})`, transform: `scale(${lerp(0.3, 1.6, t)})`}} />;
      })}
      <div style={{position: 'absolute', top: 60, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.paper, padding: '10px 40px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
          <Press text="You popped some this week." from={2} size={76} stagger={2} />
        </div>
      </div>
      <div style={{position: 'absolute', right: 200, bottom: 160}}>
        <Note text="don't lie." at={lie} size={90} r={-5} color="#F2E8D2" />
      </div>
      {new Array(8).fill(0).map((_, k) => (
        <Sfx key={k} at={10 + k * 7} file="tick" volume={0.4} />
      ))}
    </AbsoluteFill>
  );
};

/** 22 · 1957: two shower curtains sealed together, aiming for textured wallpaper. */
export const P2p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const seal = useCue('sealed two plastic', 0.4);
  const goal = useCue('the goal', 0.7);
  const s = prog(f, seal, 26, Easing.inOut(Easing.cubic));
  const w = prog(f, goal + 4, 30, out);
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: seal + 26, x: 380, y: 0, s: 1.06},
    {f: goal + 6, x: -320, y: 0, s: 0.95},
    {f: d, x: -340, y: 0, s: 1.02},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={-400}>
          <Label text="1957 · ALFRED FIELDING & MARC CHAVANNES" at={2} size={36} />
        </At>
        <At x={-380} y={60}>
          <div style={{position: 'relative', width: 700, height: 600}}>
            <div style={{position: 'absolute', left: lerp(-160, 60, s), top: 0, opacity: 0.85}}>
              <Curtain w={520} h={560} />
            </div>
            <div style={{position: 'absolute', left: lerp(300, 120, s), top: 20, opacity: 0.85}}>
              <Curtain w={520} h={560} tone="#E4DDCB" />
            </div>
            {s > 0.95 ? (
              <div style={{position: 'absolute', left: 90, top: 80, width: 560, height: 480, overflow: 'hidden', opacity: prog(f, seal + 26, 10), boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
                <Img src={staticFile('tech-assets/raw/bubblewrap-4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} />
              </div>
            ) : null}
            <div style={{position: 'absolute', left: 260, top: 520}}>
              <Stamp text="Heat sealed" at={seal + 20} size={50} r={-8} />
            </div>
          </div>
        </At>
        <At x={520} y={0}>
          <div style={{opacity: prog(f, goal, 10), position: 'relative', width: 860, height: 800}}>
            <Sheet w={860} h={800} id="wallp2" tone="#EFE6D2" fold={false} pad="26px">
              <div style={{fontFamily: TYPE, fontSize: 32, color: C.red, textAlign: 'center'}}>THE PLAN: TRENDY TEXTURED WALLPAPER</div>
              <div style={{position: 'absolute', left: 40, top: 86, width: 780, height: 680, overflow: 'hidden', border: `6px solid ${C.ink}`, background: '#CFC2A6'}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: 780 * w, height: 680, overflow: 'hidden'}}>
                  <Img src={staticFile('tech-assets/raw/bubblewrap-2.jpg')} style={{width: 780, height: 680, objectFit: 'cover', filter: GRADE}} />
                </div>
                <div style={{position: 'absolute', left: 300, bottom: 0, width: 180, height: 300, border: `6px solid ${C.ink}`, background: '#8D6A45'}} />
                <div style={{position: 'absolute', left: 50, top: 90, width: 180, height: 150, border: `6px solid ${C.ink}`, background: '#DCE6EC'}} />
                <div style={{position: 'absolute', left: 560, top: 200, width: 140, height: 180, border: `8px solid #8D6A45`, background: '#B9A88A'}} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={seal + 20} file="flash" volume={0.25} />
    </AbsoluteFill>
  );
};

/** 24 · Greenhouse flop, 400+ ideas, then IBM's new computers (real IBM 1401 photo). */
export const P4p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const flop = useCue('that flopped too', 0.2);
  const four = useCue('more than 400', 0.4);
  const ibm = useCue('the perfect customer', 0.7);
  const cam = useCam([
    {f: 0, x: 500, y: 0, s: 1.0},
    {f: four - 4, x: 480, y: 0, s: 1.04},
    {f: four + 10, x: 60, y: 0, s: 0.95},
    {f: ibm, x: -480, y: 0, s: 1.0},
    {f: d, x: -500, y: 0, s: 1.05},
  ]);
  const ideas = ['packing peanuts?', 'pool cover?', 'insulation?', 'raincoat?', 'tablecloth?', 'pillow?'];
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-520} y={0} r={-2}>
          <Clipping w={640} h={760} id="gh2" kicker="ATTEMPT No. 2" title="Greenhouse insulation" size={62}>
            <div style={{height: 420, marginTop: 10, overflow: 'hidden'}}>
              <Img src={staticFile('tech-assets/raw/bubblewrap-4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} />
            </div>
            <div style={{position: 'absolute', right: 0, bottom: 40}}>
              <Stamp text="Flopped" at={flop + 4} size={80} r={-10} />
            </div>
          </Clipping>
        </At>
        <At x={30} y={0} r={1}>
          <div style={{position: 'relative', width: 520, height: 760}}>
            <Sheet w={520} h={760} id="list2" tone="#EAE6D8" fold={false} pad="40px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(90,130,170,0.2) 2px, transparent 2px)', backgroundSize: '100% 56px', backgroundPosition: '0 30px'}} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: C.red, opacity: prog(f, four - 4, 8)}}>400+</div>
              <div style={{fontFamily: TYPE, fontSize: 32, color: C.ink, marginBottom: 20, opacity: prog(f, four, 8)}}>possible uses</div>
              {ideas.map((t, i) => (
                <div key={t} style={{fontFamily: HAND, fontSize: 48, color: C.ink, opacity: prog(f, four + 6 + i * 5, 6), textDecoration: 'line-through'}}>
                  {t}
                </div>
              ))}
            </Sheet>
          </div>
        </At>
        <At x={600} y={-10} r={2}>
          <div style={{opacity: prog(f, ibm - 10, 10)}}>
            <Print p="ibm1401-1.jpg" w={700} h={520} bw at={ibm - 10} caption="An IBM 1401 computer system" />
          </div>
          <div style={{position: 'absolute', left: 40, top: -70}}>
            <Label text="1960 · SEALED AIR IS FOUNDED" at={ibm - 6} size={30} />
          </div>
          <div style={{position: 'absolute', right: 0, bottom: 30, opacity: prog(f, ibm + 20, 14)}}>
            <BubbleWrap cols={8} rows={3} r={20} />
          </div>
        </At>
      </Stage>
      <Sfx at={ibm + 30} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 27 · Engelbart's idea, Bill English builds it: the real wooden prototype (replica photo). */
export const K2p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const eng = useCue('his engineer', 0.45);
  const wood = useCue('a wooden box', 0.7);
  const wheels = useCue('two metal wheels', 0.8);
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: eng + 10, x: 330, y: 0, s: 0.95},
    {f: wood - 4, x: -200, y: 0, s: 0.95},
    {f: wheels + 6, x: -260, y: 40, s: 1.15},
    {f: d, x: -260, y: 40, s: 1.2},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-400} y={-10} r={2}>
          <Clipping w={640} h={800} id="sri2" kicker="STANFORD RESEARCH INSTITUTE · 1960s" title="A faster way to point at a screen" size={60}>
            <div style={{fontFamily: TYPE, fontSize: 36, color: C.ink, marginTop: 40, lineHeight: 1.8}}>
              <div><Typed text="IDEA: Douglas Engelbart" from={10} cps={1.6} caret={false} /></div>
              <div style={{color: C.red}}><Typed text="BUILT BY: Bill English" from={eng} cps={1.6} caret={false} /></div>
            </div>
          </Clipping>
        </At>
        <At x={470} y={60}>
          <Cut p="engelbartmouse-1" w={960} at={wood - 8} />
          <div style={{position: 'absolute', left: 80, top: -150, fontFamily: HAND, fontSize: 60, color: '#FFB199', opacity: prog(f, wheels + 18, 10)}}>1 button ↓</div>
          <div style={{position: 'absolute', left: 120, bottom: -90, fontFamily: HAND, fontSize: 60, color: '#FFB199', opacity: prog(f, wheels, 10)}}>2 metal wheels underneath (x + y)</div>
          <div style={{position: 'absolute', right: 40, top: -120}}>
            <Label text="REPLICA OF THE FIRST MOUSE" at={wood + 6} size={30} />
          </div>
        </At>
      </Stage>
      <Sfx at={wheels} file="tick" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 28 · Why "mouse"? The cord was its tail. Not in the patent. */
export const K3p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tail = useCue('looked like a mouse', 0.35);
  const twist = useCue('fun twist', 0.55);
  const off = useCue('officially its', 0.75);
  const catchy = useCue('catchy', 0.92);
  const cam = useCam([
    {f: 0, x: 300, y: 0, s: 1.0},
    {f: tail + 24, x: 300, y: 0, s: 1.08},
    {f: twist + 6, x: -200, y: 0, s: 0.95},
    {f: off + 10, x: -230, y: 90, s: 1.06},
    {f: d, x: -230, y: 90, s: 1.1},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={330} y={0}>
          <Cut p="engelbartmouse-1" w={980} at={0} r={-4} />
          <Pencil w={520} h={260} t={prog(f, tail, 20)} style={{left: 520, top: -40}} d="M20 200 C 120 40, 380 20, 500 160" />
          <Note text="the tail!" at={tail + 12} size={64} r={-4} color="#FFB199" style={{position: 'absolute', left: 760, top: -80}} />
          <Note text='"It just looked like a mouse with a tail."' at={tail + 4} size={46} r={-2} color="#F2E8D2" style={{position: 'absolute', left: -40, top: 470}} />
        </At>
        <At x={-400} y={0} r={-1.5}>
          <div style={{opacity: prog(f, twist - 6, 10), position: 'relative', width: 760, height: 900}}>
            <Sheet w={760} h={900} id="pat3" tone="#EFE8D4" fold={false} pad="40px 50px">
              <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, textAlign: 'center'}}>U.S. PATENT 3,541,541</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink, textAlign: 'center', lineHeight: 1.1, marginTop: 20, position: 'relative', minHeight: 190}}>
                <Typed text="X-Y Position Indicator for a Display System" from={off} cps={1.3} />
                <Pencil w={680} h={220} t={prog(f, off + 40, 18)} style={{left: -10, top: -20}} d="M30 100 C 20 20, 660 0, 670 90 C 680 180, 40 190, 20 110" />
              </div>
              <div style={{marginTop: 40}}>
                <Lines n={12} w={660} seed="pt3" />
              </div>
              <div style={{position: 'absolute', left: 20, bottom: 30, fontFamily: TYPE, fontSize: 38, color: C.red, opacity: prog(f, twist + 10, 10)}}>search: &ldquo;mouse&rdquo; → 0 results</div>
            </Sheet>
          </div>
        </At>
        <At x={-200} y={520}>
          <Note text="catchy." at={catchy} size={74} r={-5} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 29 · 1968: Engelbart on stage, "The Mother of All Demos" (real 1968 photo). */
export const K4p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const big = useCue('pretty big title', 0.7);
  const drop = useDrop(2, {y: -900, r: -6});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.92},
    {f: big, x: 0, y: 30, s: 1.0},
    {f: d, x: 0, y: 40, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-10}>
          <div style={drop.style}>
            <div style={{position: 'relative', width: 1560, height: 900}}>
              <Sheet w={1560} h={900} id="demo2" tone="#EADCB8" fold={false} pad="40px 50px">
                <div style={{display: 'flex', gap: 40, height: '100%'}}>
                  <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                    <div style={{fontFamily: TYPE, fontSize: 34, color: C.red}}>SAN FRANCISCO · DECEMBER 1968</div>
                    <Press text="The Mother of All Demos" from={6} size={108} stagger={3} align="left" />
                    <div style={{fontFamily: OLD_I, fontSize: 36, color: C.faded, marginTop: 20}}>starring: one wooden box</div>
                  </div>
                  <div style={{width: 560, display: 'flex', alignItems: 'center'}}>
                    <Print p="engelbart-1.jpg" w={520} h={640} bw caption="Douglas Engelbart, SRI, 1968" r={2} tape={false} at={4} />
                  </div>
                </div>
              </Sheet>
            </div>
          </div>
        </At>
      </Stage>
      <Sfx at={12} file="press" volume={0.4} />
    </AbsoluteFill>
  );
};

/** 32 · 1951, Tennessee Eastman (Kodak) plant; jet canopies; instant bond. */
export const G3p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const shows = useCue('shows up again', 0.45);
  const magic = useCue('he sees the', 0.65);
  const nohp = useCue('no heat and', 0.85);
  const bond = prog(f, magic + 10, 10, Easing.in(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 330, y: 0, s: 0.95},
    {f: shows, x: 330, y: 0, s: 1.0},
    {f: magic, x: -160, y: 0, s: 0.95},
    {f: nohp, x: -200, y: 30, s: 1.04},
    {f: d, x: -200, y: 30, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-400} y={-190} r={-3}>
          <Print p="kodak-3.jpg" w={640} h={400} caption="Tennessee Eastman Company, Kingsport" at={0} />
          <div style={{position: 'absolute', left: 30, top: -70}}>
            <Label text="1951 · A KODAK PLANT IN TENNESSEE" at={6} size={32} />
          </div>
        </At>
        <At x={-420} y={300}>
          <Cut p="sabre-1" w={680} at={18} r={-4} />
          <Note text="...tough stuff for jet canopies" at={30} size={46} r={-3} color="#F2E8D2" style={{position: 'absolute', left: 120, top: -40}} />
        </At>
        <At x={420} y={0} r={1.5}>
          <div style={{opacity: prog(f, magic - 6, 10), position: 'relative', width: 760, height: 800}}>
            <Sheet w={760} h={800} id="bond2" fold={false} pad="40px">
              <div style={{fontFamily: TYPE, fontSize: 32, color: C.red, textAlign: 'center'}}>THE MAGIC</div>
              <div style={{position: 'relative', height: 360}}>
                <div style={{position: 'absolute', left: lerp(40, 170, bond), top: 120, width: 220, height: 150, background: '#B9A88A', border: `5px solid ${C.ink}`}} />
                <div style={{position: 'absolute', left: lerp(460, 390, bond), top: 120, width: 220, height: 150, background: '#CFC2A6', border: `5px solid ${C.ink}`}} />
                {bond >= 1 ? <div style={{position: 'absolute', left: 382, top: 110, width: 16, height: 170, background: 'rgba(250,245,220,0.95)', border: '2px solid #9A8F70'}} /> : null}
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 80, color: C.ink, textAlign: 'center', opacity: prog(f, magic + 24, 10)}}>Bonds instantly</div>
              <div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 30}}>
                <Stamp text="No heat" at={nohp} size={56} r={-6} />
                <Stamp text="No pressure" at={nohp + 14} size={56} r={5} />
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={-480}>
          <div style={{opacity: prog(f, shows, 8)}}>
            <Label text="...AND THE STICKY STUFF SHOWS UP AGAIN" at={shows} size={32} dark />
          </div>
        </At>
      </Stage>
      <Sfx at={magic + 20} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 33 · 1958 Eastman 910 → Super Glue; Vietnam field surgeons (real US Army photo). */
export const G4p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sup = useCue('the world later', 0.35);
  const viet = useCue('and in the vietnam', 0.6);
  const cam = useCam([
    {f: 0, x: 360, y: 0, s: 1.0},
    {f: sup + 6, x: 360, y: 0, s: 1.08},
    {f: viet - 2, x: 300, y: 0, s: 1.0},
    {f: viet + 14, x: -340, y: 0, s: 0.98},
    {f: d, x: -360, y: 20, s: 1.04},
  ]);
  const rename = prog(f, sup, 16);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={0}>
          <div style={{display: 'flex', alignItems: 'center', gap: 60}}>
            <div style={{filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.5))', transform: `rotate(${Math.sin(f / 20) * 3}deg)`}}>
              <svg width="300" height="480" viewBox="0 0 100 160">
                <rect x="38" y="4" width="24" height="26" rx="4" fill="#3A3229" stroke={C.ink} strokeWidth="3" />
                <path d="M30 30 L70 30 L80 50 L80 150 Q80 156 74 156 L26 156 Q20 156 20 150 L20 50 Z" fill="#E9E1CC" stroke={C.ink} strokeWidth="4" />
                <rect x="24" y="70" width="52" height="56" fill={C.paper} stroke={C.ink} strokeWidth="2" />
                <text x="50" y="92" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="11" fill={C.red}>EASTMAN</text>
                <text x="50" y="110" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="16" fill={C.ink}>910</text>
                <text x="50" y="121" textAnchor="middle" fontFamily={TYPE} fontSize="6" fill={C.ink}>ADHESIVE · 1958</text>
              </svg>
            </div>
            <div style={{opacity: rename, transform: `scale(${lerp(1.5, 1, rename)}) rotate(-6deg)`}}>
              <div style={{fontFamily: TYPE, fontSize: 34, color: '#E9D9B6'}}>LATER KNOWN AS</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 140, color: '#F2E8D2', lineHeight: 0.92}}>
                SUPER
                <br />
                <span style={{color: '#FFB199'}}>GLUE</span>
              </div>
            </div>
          </div>
        </At>
        <At x={420} y={0} r={2}>
          <div style={{opacity: prog(f, viet - 4, 8)}}>
            <Print p="vietnammedic-2.jpg" w={760} h={560} caption="U.S. Army medics, Vietnam War" at={viet - 4} />
          </div>
          <div style={{position: 'absolute', left: 40, bottom: -90}}>
            <Label text="FIELD SURGEONS SPRAYED IT ON WOUNDS" at={viet + 20} size={32} dark />
          </div>
        </At>
      </Stage>
      <Sfx at={sup + 6} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

const RECAP = [
  {t: 'Wi-Fi: a failed black hole hunt', cue: 'wifis speed', pic: 'raw/blackhole-4.jpg'},
  {t: 'Bluetooth: a Viking with a bad tooth', cue: 'bluetooth is a', pic: 'cut/jelling-4.png'},
  {t: 'Microwave: a melted candy bar', cue: 'microwaves started', pic: 'raw/magnetron-4.jpg'},
  {t: 'Bubble Wrap: failed wallpaper', cue: 'bubble wrap was', pic: 'raw/bubblewrap-2.jpg'},
  {t: 'Mouse: a wooden box with a tail', cue: 'the mouse was', pic: 'cut/engelbartmouse-1.png'},
  {t: 'Super Glue: too sticky', cue: 'and super glue', pic: ''},
];

/** 35 · Recap: six photo cards, each stamped as it is named. */
export const R1p: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = RECAP.map((r, i) => useCue(r.cue, 0.1 + i * 0.14)); // eslint-disable-line react-hooks/rules-of-hooks
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.98},
    {f: d, x: 0, y: 0, s: 1.04},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {RECAP.map((r, i) => {
          const x = -600 + (i % 3) * 600;
          const y = i < 3 ? -235 : 245;
          const t = prog(f, cues[i] - 4, 12, out);
          const isCut = r.pic.startsWith('cut/');
          return (
            <At key={i} x={x} y={y} r={(random(`rq${i}`) - 0.5) * 5}>
              <div style={{opacity: t, transform: `scale(${lerp(1.4, 1, t)})`, width: 560, height: 440, background: C.paper, boxShadow: '0 24px 50px rgba(0,0,0,0.55)', padding: 18, boxSizing: 'border-box', position: 'relative'}}>
                <div style={{height: 300, background: isCut ? '#D8C8A2' : '#222', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {r.pic ? <Img src={staticFile(`tech-assets/${r.pic}`)} style={isCut ? {maxWidth: '92%', maxHeight: '92%', filter: GRADE} : {width: '100%', height: '100%', objectFit: 'cover', filter: GRADE}} /> : <GlueTube w={420} />}
                </div>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 38, color: C.ink, lineHeight: 1.05, marginTop: 14, textAlign: 'center'}}>{r.t}</div>
                <div style={{position: 'absolute', right: -16, top: -26}}>
                  <Stamp text="Verified" at={cues[i] + 12} size={40} r={8} />
                </div>
              </div>
            </At>
          );
        })}
      </Stage>
    </AbsoluteFill>
  );
};

export const _unusedP = {BlackHole, BubbleWrap, WifiIcon};
