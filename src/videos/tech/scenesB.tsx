import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, HAND, Lines, Note, OLD, OLD_I, Pencil, Press, Sheet, Sfx, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, useCam, useCue, useDrop} from './kit';
import {Candy, Earbud, Kernel, Kettle, Magnetron, Microwave, Person, Radarange, RuneBadge, Runes, Splat, Viking} from './art';
import {Clipping, SP} from './scenesA';

/* ===================== CHAPTER 2: BLUETOOTH ===================== */

/** 10 · The Viking in your pocket. */
export const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 260, y: 40, s: 1.05},
    {f: d * 0.5, x: 0, y: 0, s: 0.92},
    {f: d, x: -60, y: -20, s: 0.98},
  ]);
  const bob = Math.sin(f / 8) * 8;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-260} y={20} r={-2}>
          <Clipping w={680} h={860} id="b1" kicker="WANTED IN EVERY POCKET" title="The Viking" size={86}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 4}}>
              <Viking w={440} blue={0.2} />
            </div>
          </Clipping>
        </At>
        <At x={420} y={-80 + bob} r={-12}>
          <Earbud w={220} />
        </At>
        <At x={580} y={60 - bob} r={14}>
          <Earbud w={220} flip />
        </At>
        <At x={500} y={330}>
          <Note text="who's in your earbuds?" at={10} size={56} r={-4} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 11 · 1996 meeting: Intel, Ericsson, Nokia need a code name. */
export const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const code = useCue('they needed a', 0.45);
  const sug = useCue('suggested bluetooth', 0.8);
  const firms = [
    {n: 'INTEL', x: -560, at: 6},
    {n: 'ERICSSON', x: 0, at: 16},
    {n: 'NOKIA', x: 560, at: 26},
  ];
  const cam = useCam([
    {f: 0, x: 0, y: 220, s: 0.95},
    {f: code, x: 0, y: 160, s: 0.9},
    {f: sug, x: 0, y: -160, s: 1.05},
    {f: d, x: 0, y: -180, s: 1.12},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-330}>
          <div style={{fontFamily: TYPE, fontSize: 44, color: '#F2E8D2', letterSpacing: '0.15em'}}>
            <Typed text="1996 · ONE SHORT-RANGE RADIO STANDARD" from={2} cps={2} />
          </div>
        </At>
        {firms.map((c) => {
          const dr = useDrop(c.at, {y: -700, r: 6}); // eslint-disable-line react-hooks/rules-of-hooks
          return (
            <At key={c.n} x={c.x} y={-130} r={(random(c.n) - 0.5) * 5}>
              <div style={dr.style}>
                <div style={{width: 460, height: 260, background: C.paper, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `3px solid ${C.ink}`, outline: `8px solid ${C.paper}`}}>
                  <div style={{fontFamily: TYPE, fontSize: 24, color: C.faded}}>DELEGATE FROM</div>
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink}}>{c.n}</div>
                </div>
              </div>
              <Sfx at={c.at + 8} file="thud" volume={0.35} />
            </At>
          );
        })}
        <At x={0} y={260}>
          <div style={{opacity: prog(f, code - 4, 10), background: C.manila, padding: '30px 60px', boxShadow: '0 20px 50px rgba(0,0,0,0.55)', transform: 'rotate(-1.5deg)', minWidth: 1000, textAlign: 'center'}}>
            <div style={{fontFamily: TYPE, fontSize: 40, color: C.ink}}>CODE NAME:</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: '#2E4A7A', minHeight: 140}}>
              <Typed text="BLUETOOTH" from={sug} cps={0.6} />
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded}}>suggested by Jim Kardach, Intel</div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 12 · Harald "Bluetooth" Gormsson, his dead blue-gray tooth, uniting Denmark and Norway. */
export const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tooth = useCue('dead tooth', 0.4);
  const idea = useCue('the idea he', 0.7);
  const blue = prog(f, tooth, 20);
  const unite = prog(f, idea + 10, 30, Easing.inOut(Easing.cubic));
  const cam = useCam([
    {f: 0, x: 200, y: 60, s: 0.9},
    {f: tooth - 10, x: 380, y: 20, s: 1.0},
    {f: tooth + 10, x: 420, y: -60, s: 1.7},
    {f: idea, x: 380, y: 0, s: 1.0},
    {f: idea + 30, x: -300, y: 0, s: 0.95},
    {f: d, x: -320, y: 0, s: 1.0},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-400} y={0} r={-2}>
          <div style={{position: 'relative', width: 640, height: 900}}>
            <Sheet w={640} h={900} id="b3" fold={false} pad="30px 40px">
              <div style={{fontFamily: TYPE, fontSize: 24, color: C.red, textAlign: 'center'}}>KING OF DENMARK · 10th CENTURY</div>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Viking w={500} blue={blue} grin={1} />
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink, textAlign: 'center', lineHeight: 1.05}}>
                Harald &ldquo;<span style={{color: '#2E4A7A'}}>Bluetooth</span>&rdquo; Gormsson
              </div>
            </Sheet>
          </div>
          <Pencil w={160} h={120} t={prog(f, tooth + 14, 16)} style={{left: 250, top: 370}} d="M20 60 C 20 10, 140 10, 140 60 C 140 110, 20 110, 20 60" />
          <Note text="dead tooth, blue-gray" at={tooth + 24} size={46} r={-4} style={{position: 'absolute', left: 620, top: 300}} color="#F2E8D2" />
        </At>
        {/* map: two kingdoms pulled together */}
        <At x={420} y={0}>
          <div style={{opacity: prog(f, idea - 6, 12), position: 'relative', width: 760, height: 700}}>
            <Sheet w={760} h={700} id="map" tone="#E7DCC0" fold={false} pad="30px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, textAlign: 'center'}}>HE UNITED KINGDOMS...</div>
              <svg width="700" height="520" viewBox="0 0 700 520" style={{position: 'absolute', left: 30, top: 80}}>
                <g transform={`translate(${lerp(-70, 0, unite)} ${lerp(-40, 0, unite)})`}>
                  <path d="M250 40 C 330 20, 420 60, 380 160 C 350 230, 300 260, 260 230 C 220 180, 210 90, 250 40 Z" fill="#C9B48A" stroke={C.ink} strokeWidth="4" />
                  <text x="300" y="150" textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize="34" fill={C.ink}>NORWAY</text>
                </g>
                <g transform={`translate(${lerp(70, 0, unite)} ${lerp(40, 0, unite)})`}>
                  <path d="M300 300 C 340 280, 400 300, 390 360 C 380 420, 330 450, 300 420 C 270 390, 270 320, 300 300 Z" fill="#B8A06E" stroke={C.ink} strokeWidth="4" />
                  <text x="335" y="370" textAnchor="middle" fontFamily={OLD} fontWeight={700} fontSize="30" fill={C.ink}>DENMARK</text>
                </g>
                <path d="M170 470 C 300 430, 420 470, 560 430" stroke="#2E4A7A" strokeWidth="5" fill="none" opacity={unite} />
                <text x="365" y="500" textAnchor="middle" fontFamily={TYPE} fontSize="26" fill="#2E4A7A" opacity={unite}>...this tech unites phones + computers</text>
              </svg>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={tooth + 14} file="ding" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 13 · Placeholder name: PAN lost, RadioWire ran out of time, Bluetooth by default. */
export const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pan = useCue('the favorite was', 0.3);
  const radio = useCue('a trademark search', 0.55);
  const won = useCue('won by default', 0.85);
  const rows = [
    {n: 'PAN', why: 'tens of thousands of hits online', at: pan},
    {n: 'RadioWire', why: "trademark search couldn't finish in time", at: radio},
  ];
  const cam = useCam([
    {f: 0, x: 0, y: 260, s: 1.05},
    {f: pan + 6, x: 0, y: 120, s: 0.95},
    {f: radio + 6, x: 0, y: -40, s: 0.95},
    {f: won, x: 0, y: -200, s: 1.02},
    {f: d, x: 0, y: -210, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={1}>
          <div style={{position: 'relative', width: 1300, height: 1000}}>
            <Sheet w={1300} h={1000} id="ballot" fold={false} pad="50px 70px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink, textAlign: 'center'}}>Official Name Ballot</div>
              <div style={{fontFamily: OLD_I, fontSize: 32, color: C.faded, textAlign: 'center', marginBottom: 40}}>
                <Typed text={'"Bluetooth" was only a placeholder...'} from={4} cps={1.6} caret={false} />
              </div>
              {rows.map((r, i) => (
                <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 30, height: 190, borderBottom: `2px solid rgba(28,24,20,0.25)`, opacity: prog(f, r.at - 6, 8), position: 'relative'}}>
                  <div style={{width: 60, height: 60, border: `5px solid ${C.ink}`}} />
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.ink, width: 520}}>{r.n}</div>
                  <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded, flex: 1}}>{r.why}</div>
                  <Pencil w={1100} h={60} t={prog(f, r.at + 30, 14)} sw={10} style={{left: 0, top: 70}} d={`M10 ${30 + i * 4} C 300 10, 800 50, 1090 20`} />
                </div>
              ))}
              <div style={{display: 'flex', alignItems: 'center', gap: 30, height: 200, opacity: prog(f, won - 20, 10)}}>
                <div style={{width: 60, height: 60, border: `5px solid ${C.ink}`, fontFamily: DISPLAY, fontSize: 70, lineHeight: '50px', textAlign: 'center', color: C.red}}>{f > won ? '✓' : ''}</div>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 100, color: '#2E4A7A'}}>Bluetooth</div>
              </div>
              <div style={{position: 'absolute', right: 30, bottom: 60}}>
                <Stamp text="Won by default" at={won + 4} size={70} r={-10} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 14 · The logo: runes H and B merged. A thousand-year-old autograph. */
export const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const runes = useCue('two ancient runes', 0.2);
  const mash = useCue('mashed together', 0.45);
  const pair = useCue('every time you', 0.65);
  const merge = prog(f, mash, 24, Easing.inOut(Easing.cubic));
  const badge = prog(f, pair, 18, out);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: mash + 20, x: 0, y: 0, s: 1.1},
    {f: pair + 10, x: -200, y: 0, s: 0.95},
    {f: d, x: -220, y: 0, s: 1.0},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-200} y={0} r={-1}>
          <div style={{position: 'relative', width: 900, height: 860}}>
            <Sheet w={900} h={860} id="rune" tone="#D9CBA8" fold={false} pad="40px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, textAlign: 'center'}}>RUNESTONE RUBBING · YOUNGER FUTHARK</div>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 40, opacity: prog(f, runes - 4, 10)}}>
                <Runes size={460} t={merge} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-around', fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.ink, opacity: 1 - merge}}>
                <span>H</span>
                <span style={{color: C.red}}>B</span>
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink, textAlign: 'center', opacity: merge}}>H + B = ᚼᛒ</div>
            </Sheet>
          </div>
        </At>
        <At x={520} y={-60}>
          <div style={{opacity: badge, transform: `scale(${lerp(0.4, 1, badge)}) rotate(${lerp(-20, 4, badge)}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'}}>
            <RuneBadge size={240} />
          </div>
        </At>
        <At x={520} y={300}>
          <Note text="a 1,000-year-old autograph" at={pair + 30} size={52} r={-4} color="#F2E8D2" />
        </At>
      </Stage>
      <Sfx at={mash + 20} file="stamp" volume={0.45} />
      <Sfx at={pair} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 3: MICROWAVE ===================== */

/** 15 · Next stop: your kitchen. */
export const M1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 0, y: 40, s: 1.2},
    {f: d, x: 0, y: 0, s: 0.95},
  ]);
  const t = Math.max(0, 30 - Math.floor(f / 3));
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={20}>
          <div style={{filter: 'drop-shadow(0 40px 50px rgba(0,0,0,0.6))'}}>
            <Microwave w={1000} glow={0.6 + Math.sin(f / 4) * 0.1} time={`0:${String(t).padStart(2, '0')}`} />
          </div>
        </At>
        <At x={0} y={-400}>
          <Press text="Next stop: your *kitchen*" from={2} size={100} stagger={3} />
        </At>
      </Stage>
      <Sfx at={2} file="tick" volume={0.3} />
    </AbsoluteFill>
  );
};

/** 16 · Percy Spencer, self-taught farm boy from Maine, radar magnetrons at Raytheon. */
export const M2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ray = useCue('top engineer', 0.4);
  const mag = useCue('working on magnetrons', 0.6);
  const cam = useCam([
    {f: 0, x: 280, y: 0, s: 1.0},
    {f: ray, x: 200, y: 0, s: 0.92},
    {f: mag + 10, x: -320, y: 0, s: 1.05},
    {f: d, x: -340, y: 20, s: 1.1},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-300} y={0} r={-2}>
          <Clipping w={760} h={900} id="percy" kicker="MEET THE INVENTOR" title="Percy Spencer" size={84}>
            <div style={{display: 'flex', gap: 30, marginTop: 30, alignItems: 'flex-end'}}>
              <Person h={380} />
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.ink, lineHeight: 1.6}}>
                <div><Typed text="✓ farm boy, Maine" from={10} cps={1.4} caret={false} /></div>
                <div><Typed text="✓ self-taught" from={30} cps={1.4} caret={false} /></div>
                <div style={{color: C.red}}><Typed text="✓ top engineer, Raytheon" from={ray} cps={1.4} caret={false} /></div>
              </div>
            </div>
          </Clipping>
        </At>
        <At x={460} y={-40}>
          <div style={{opacity: prog(f, mag - 4, 10)}}>
            <Magnetron w={420} hum={0.5 + Math.sin(f / 3) * 0.5} />
          </div>
          <div style={{fontFamily: TYPE, fontSize: 40, color: '#F2E8D2', textAlign: 'center', opacity: prog(f, mag + 6, 10)}}>MAGNETRON</div>
          <div style={{fontFamily: OLD_I, fontSize: 30, color: '#E9D9B6', textAlign: 'center', opacity: prog(f, mag + 16, 10)}}>the tube that powered WWII radar</div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 17 · Standing near radar, the candy bar in his pocket melted. */
export const M3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const melt = useCue('had melted', 0.4);
  const sad = useCue('most people would', 0.6);
  const cur = useCue('percy got curious', 0.85);
  const m = prog(f, melt - 10, 40);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: melt, x: 0, y: 40, s: 1.25},
    {f: sad + 10, x: 0, y: 40, s: 1.15},
    {f: cur, x: 0, y: -60, s: 0.95},
    {f: d, x: 0, y: -60, s: 1.0},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {/* coat pocket */}
        <At x={0} y={80}>
          <div style={{position: 'relative', width: 900, height: 560}}>
            <div style={{position: 'absolute', inset: 0, background: '#4A4034', borderRadius: 20, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 3px, transparent 3px 12px)'}} />
            <div style={{position: 'absolute', left: 260, top: 40, transform: `rotate(${-4 + m * 6}deg)`}}>
              <Candy w={420} melt={m} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 660, height: 340, background: '#5A4E40', borderRadius: '10px 10px 30px 30px', borderTop: '8px dashed #2E271F', boxShadow: 'inset 0 20px 30px rgba(0,0,0,0.3)'}} />
          </div>
        </At>
        {/* radar waves from the side */}
        {[0, 1, 2, 3].map((k) => {
          const r = ((f * 6 + k * 120) % 480) + 60;
          return <div key={k} style={{position: 'absolute', left: -1200 - r / 2 + 200, top: 80 - r / 2, width: r, height: r, borderRadius: '50%', border: `6px solid rgba(233,164,106,${1 - r / 540})`}} />;
        })}
        <At x={-620} y={-300}>
          <div style={{fontFamily: TYPE, fontSize: 36, color: '#E9A46A'}}>RADAR SET: ON</div>
        </At>
        <At x={0} y={-330}>
          <Stamp text="Melted!" at={melt + 10} size={90} r={-6} />
        </At>
        <At x={0} y={460}>
          <Note text="Percy got curious." at={cur} size={66} r={-2} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 18 · Popcorn popped; the egg in the kettle exploded on a coworker. */
export const M4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pop = useCue('they popped', 0.25);
  const egg = useCue('then he tried', 0.45);
  const boom = useCue('it exploded', 0.6);
  const sticky = useCue('a sticky believer', 0.9);
  const cam = useCam([
    {f: 0, x: 440, y: 0, s: 1.0},
    {f: pop + 20, x: 400, y: 0, s: 1.05},
    {f: egg, x: -300, y: 0, s: 1.0},
    {f: boom + 4, x: -320, y: -20, s: 1.15},
    {f: sticky, x: -300, y: 0, s: 0.95},
    {f: d, x: -300, y: 0, s: 1.0},
  ]);
  const shake = f > egg + 10 && f < boom ? Math.sin(f * 2.4) * 5 : 0;
  const splat = prog(f, boom, 10, out);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-440} y={0} r={-2}>
          <Clipping w={620} h={720} id="pop" kicker="EXPERIMENT No. 1" title="Popcorn" size={80}>
            <div style={{position: 'relative', height: 420}}>
              {new Array(12).fill(0).map((_, i) => {
                const p = prog(f, pop - 10 + i * 3, 6);
                const jump = p > 0.5 ? Math.sin(Math.min(Math.PI, (f - (pop - 10 + i * 3)) / 5)) * -80 : 0;
                return (
                  <div key={i} style={{position: 'absolute', left: 30 + (i % 6) * 85, top: 240 + Math.floor(i / 6) * 80 + jump}}>
                    <Kernel size={60} pop={p} />
                  </div>
                );
              })}
            </div>
          </Clipping>
        </At>
        <At x={300} y={0} r={1.5}>
          <Clipping w={640} h={720} id="egg" kicker="EXPERIMENT No. 2" title="Egg in a kettle" size={70}>
            <div style={{position: 'relative', height: 420, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
              <Kettle w={330} shake={shake} />
              <div style={{position: 'absolute', left: 180, top: 40}}>
                <Splat size={300} t={splat} />
              </div>
            </div>
          </Clipping>
        </At>
        <At x={300} y={440}>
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

/** 19 · 1945 patent; 1947 Radarange about $5,000; prototype nearly 6 ft, ~750 lb. */
export const M5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const r47 = useCue('by 1947', 0.25);
  const proto = useCue('an early prototype', 0.5);
  const pizza = useCue('not exactly', 0.8);
  const cam = useCam([
    {f: 0, x: 420, y: 0, s: 1.0},
    {f: r47, x: 0, y: 0, s: 0.86},
    {f: proto + 10, x: -240, y: 0, s: 1.0},
    {f: pizza, x: 160, y: 0, s: 0.92},
    {f: d, x: 160, y: 0, s: 0.96},
  ]);
  const price = interpolate(f, [r47 + 10, r47 + 40], [0, 5000], {...cl, easing: Easing.out(Easing.cubic)});
  const grow = prog(f, proto, 26, out);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-480} y={0} r={-2}>
          <div style={{position: 'relative', width: 760, height: 900}}>
            <Sheet w={760} h={900} id="rr" tone="#E9E3CF" fold={false} pad="30px 40px">
              <div style={{fontFamily: TYPE, fontSize: 26, color: C.red}}>PATENT FILED 1945 · ON SALE BY 1947</div>
              <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 50, height: 700, borderBottom: `4px solid ${C.ink}`}}>
                <div style={{transform: `scaleY(${grow})`, transformOrigin: 'bottom'}}>
                  <Radarange h={600} />
                </div>
                <Person h={600} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-around', fontFamily: TYPE, fontSize: 30, color: C.ink, marginTop: 10}}>
                <span>prototype</span>
                <span>6-ft person</span>
              </div>
            </Sheet>
          </div>
          <div style={{position: 'absolute', left: 560, top: 60, opacity: grow}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.red, background: C.paper, padding: '6px 20px', transform: 'rotate(6deg)', boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>~750 lb</div>
          </div>
        </At>
        <At x={340} y={-200} r={4}>
          <div style={{opacity: prog(f, r47, 10), width: 420, padding: '24px 30px', background: C.manila, boxShadow: '0 20px 40px rgba(0,0,0,0.5)', clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)', paddingLeft: 90}}>
            <div style={{fontFamily: TYPE, fontSize: 28, color: C.ink}}>PRICE TAG, 1947</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 100, color: C.ink}}>${Math.round(price).toLocaleString('en-US')}</div>
          </div>
        </At>
        <At x={340} y={200}>
          <div style={{opacity: prog(f, pizza, 10), fontFamily: HAND, fontSize: 56, color: '#F2E8D2', textAlign: 'center', transform: 'rotate(-3deg)'}}>
            2 a.m. pizza?
            <br />
            Not exactly.
          </div>
        </At>
      </Stage>
      <Sfx at={r47 + 40} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 20 · 1967 countertop home microwave, $495. */
export const M6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const thank = useCue('thank a melted', 0.75);
  const drop = useDrop(2, {y: -900, r: 5});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: thank, x: 0, y: 60, s: 1.0},
    {f: d, x: 0, y: 80, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={drop.style}>
            <div style={{position: 'relative', width: 1400, height: 880}}>
              <Sheet w={1400} h={880} id="ad67" tone="#EDE0BE" fold={false} pad="40px 60px">
                <div style={{border: `6px double ${C.ink}`, height: '100%', boxSizing: 'border-box', padding: '30px 50px', display: 'flex', gap: 40, alignItems: 'center'}}>
                  <div style={{flex: 1}}>
                    <div style={{fontFamily: TYPE, fontSize: 32, color: C.red}}>1967 · NOW IN STORES</div>
                    <Press text="A microwave for your countertop!" from={6} size={78} align="left" stagger={2} />
                    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.red, marginTop: 20}}>${Math.round(interpolate(f, [20, 50], [0, 495], {...cl, easing: Easing.out(Easing.cubic)}))}</div>
                  </div>
                  <Microwave w={520} glow={0.5 + Math.sin(f / 5) * 0.15} time="1:00" />
                </div>
              </Sheet>
            </div>
          </div>
        </At>
        <At x={260} y={480}>
          <Note text="thank a melted candy bar" at={thank} size={64} r={-3} color="#F2E8D2" />
        </At>
      </Stage>
      <Sfx at={50} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

export const _unusedB = {Lines, OLD};
