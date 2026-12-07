import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, HAND, Lines, Note, OLD_I, Pencil, Press, Sheet, Sfx, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, useCam, useCue, useDrop} from './kit';
import {BlackHole, Bottle, BubbleWrap, Candy, Computer, Curtain, GlueTube, Greenhouse, Hand, Jet, ModernMouse, MoneyBag, Reticle, Viking, WifiIcon, WoodMouse} from './art';
import {Clipping, SP} from './scenesA';

/* ===================== CHAPTER 4: BUBBLE WRAP ===================== */

/** 21 · Something you definitely popped this week. */
export const P1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const lie = useCue('dont lie', 0.7);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.25},
    {f: d, x: 0, y: 0, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={40} r={-3}>
          <div style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.5))'}}>
            <BubbleWrap cols={12} rows={7} r={42} popped={(i) => prog(f, 6 + ((i * 37) % 84) * 1.2, 3)} />
          </div>
        </At>
        <At x={0} y={-420}>
          <div style={{background: C.paper, padding: '10px 40px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
            <Press text="You popped some this week." from={2} size={76} stagger={2} />
          </div>
        </At>
        <At x={420} y={430}>
          <Note text="don't lie." at={lie} size={70} r={-5} />
        </At>
      </Stage>
      {new Array(8).fill(0).map((_, k) => (
        <Sfx key={k} at={8 + k * 9} file="tick" volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};

/** 22 · 1957: two shower curtains sealed together to make textured wallpaper. */
export const P2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const seal = useCue('sealed two plastic', 0.4);
  const goal = useCue('the goal', 0.7);
  const s = prog(f, seal, 26, Easing.inOut(Easing.cubic));
  const w = prog(f, goal + 6, 30, out);
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: seal + 26, x: 380, y: 0, s: 1.08},
    {f: goal + 6, x: -300, y: 0, s: 0.95},
    {f: d, x: -320, y: 0, s: 1.02},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={-380}>
          <div style={{background: C.paper, padding: '12px 30px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', fontFamily: TYPE, fontSize: 36, color: C.ink}}>
            <Typed text="1957 · Alfred Fielding & Marc Chavannes" from={2} cps={1.8} />
          </div>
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
              <div style={{position: 'absolute', left: 110, top: 120, opacity: prog(f, seal + 26, 10)}}>
                <BubbleWrap cols={9} rows={8} r={24} />
              </div>
            ) : null}
            <div style={{position: 'absolute', left: 260, top: 520}}>
              <Stamp text="Heat sealed" at={seal + 20} size={50} r={-8} />
            </div>
          </div>
        </At>
        {/* the dream: a room with bubble wallpaper */}
        <At x={500} y={0}>
          <div style={{opacity: prog(f, goal, 10), position: 'relative', width: 800, height: 760}}>
            <Sheet w={800} h={760} id="wallp" tone="#EFE6D2" fold={false} pad="30px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, textAlign: 'center'}}>THE PLAN: TRENDY TEXTURED WALLPAPER</div>
              <div style={{position: 'absolute', left: 60, top: 90, width: 680, height: 560, overflow: 'hidden', border: `5px solid ${C.ink}`}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: 680 * w, height: 560, overflow: 'hidden'}}>
                  <BubbleWrap cols={16} rows={12} r={22} />
                </div>
                <div style={{position: 'absolute', left: 260, bottom: 0, width: 160, height: 220, border: `5px solid ${C.ink}`, background: '#B9A88A'}} />
                <div style={{position: 'absolute', left: 40, top: 80, width: 150, height: 120, border: `5px solid ${C.ink}`, background: '#DCE6EC'}} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={seal + 20} file="flash" volume={0.25} />
    </AbsoluteFill>
  );
};

/** 23 · Nobody wanted bubbly walls. */
export const P3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const shock = useCue('shocking i know', 0.6);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: d, x: 40, y: 30, s: 1.12},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-1.5}>
          <Clipping w={1200} h={760} id="nob" kicker="HOME & GARDEN · REVIEWS" title="Bubbly walls? No, thank you." size={84}>
            <div style={{display: 'flex', justifyContent: 'center', gap: 40, marginTop: 20}}>
              {['★☆☆☆☆', '☆☆☆☆☆', '★☆☆☆☆'].map((s, i) => (
                <div key={i} style={{fontFamily: DISPLAY, fontSize: 64, color: C.ink, opacity: prog(f, 10 + i * 6, 6)}}>
                  {s}
                </div>
              ))}
            </div>
            <div style={{marginTop: 30}}>
              <Lines n={6} w={1100} seed="nob" />
            </div>
          </Clipping>
        </At>
        <At x={260} y={260}>
          <Stamp text="Rejected" at={8} size={120} r={-14} />
        </At>
        <At x={-330} y={330}>
          <Note text="shocking, I know." at={shock} size={60} r={3} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 24 · Greenhouse flop, 400+ ideas, Sealed Air 1960, then IBM's new computers. */
export const P4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const flop = useCue('that flopped too', 0.2);
  const four = useCue('more than 400', 0.4);
  const ibm = useCue('the perfect customer', 0.7);
  const cam = useCam([
    {f: 0, x: 520, y: 0, s: 1.0},
    {f: flop + 10, x: 520, y: 0, s: 1.08},
    {f: four, x: 0, y: 0, s: 0.95},
    {f: ibm, x: -520, y: 0, s: 1.0},
    {f: d, x: -540, y: 0, s: 1.06},
  ]);
  const ideas = ['packing peanuts?', 'pool cover?', 'insulation?', 'raincoat?', 'tablecloth?', 'pillow?'];
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-520} y={0} r={-2}>
          <Clipping w={620} h={740} id="gh" kicker="ATTEMPT No. 2" title="Greenhouse insulation" size={60}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
              <Greenhouse w={480} />
            </div>
            <div style={{position: 'absolute', right: 0, bottom: 40}}>
              <Stamp text="Flopped" at={flop + 4} size={70} r={-10} />
            </div>
          </Clipping>
        </At>
        <At x={20} y={0} r={1}>
          <div style={{position: 'relative', width: 500, height: 740}}>
            <Sheet w={500} h={740} id="list" tone="#EAE6D8" fold={false} pad="40px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(90,130,170,0.2) 2px, transparent 2px)', backgroundSize: '100% 56px', backgroundPosition: '0 30px'}} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.red, opacity: prog(f, four - 4, 8)}}>400+</div>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, marginBottom: 20, opacity: prog(f, four, 8)}}>possible uses</div>
              {ideas.map((t, i) => (
                <div key={t} style={{fontFamily: HAND, fontSize: 46, color: C.ink, opacity: prog(f, four + 6 + i * 6, 6), textDecoration: 'line-through'}}>
                  {t}
                </div>
              ))}
            </Sheet>
          </div>
        </At>
        <At x={560} y={0} r={2}>
          <div style={{opacity: prog(f, ibm - 10, 10)}}>
            <Clipping w={640} h={740} id="ibm" kicker="1960 · SEALED AIR IS FOUNDED" title="Perfect customer: IBM" size={60}>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 10}}>
                <Computer w={420} wrap={prog(f, ibm + 20, 24)} />
              </div>
              <div style={{fontFamily: OLD_I, fontSize: 26, color: C.faded, textAlign: 'center'}}>new computers, safe for shipping</div>
            </Clipping>
          </div>
        </At>
      </Stage>
      <Sfx at={ibm + 40} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 25 · Today: billions a year, thanks to wallpaper nobody wanted. */
export const P5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const all = useCue('all thanks to', 0.6);
  const cam = useCam([
    {f: 0, x: 0, y: 60, s: 0.9},
    {f: d, x: 0, y: -20, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {new Array(7).fill(0).map((_, i) => {
          const dr = useDrop(4 + i * 4, {y: -800, r: (i % 2 ? 1 : -1) * 12}); // eslint-disable-line react-hooks/rules-of-hooks
          return (
            <At key={i} x={-540 + i * 180} y={60 + (i % 2) * 40}>
              <div style={dr.style}>
                <MoneyBag w={220} />
              </div>
            </At>
          );
        })}
        <At x={0} y={-340}>
          <div style={{background: C.paper, padding: '14px 40px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
            <Press text="Sealed Air today: *billions* a year" from={6} size={74} stagger={2} />
          </div>
        </At>
        <At x={0} y={360}>
          <Note text="all from wallpaper nobody wanted" at={all} size={60} r={-2} color="#F2E8D2" />
        </At>
      </Stage>
      {[0, 2, 4, 6].map((k) => (
        <Sfx key={k} at={10 + k * 4} file="thud" volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 5: MOUSE ===================== */

/** 26 · Quick detour to your desk. */
export const K1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.25},
    {f: d, x: 0, y: 0, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={Math.sin(f / 10) * 60} y={60 + Math.cos(f / 13) * 30} r={Math.sin(f / 10) * 8}>
          <div style={{filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.55))'}}>
            <ModernMouse w={300} />
          </div>
        </At>
        <At x={0} y={-360}>
          <Press text="Quick detour: your *desk*" from={2} size={96} stagger={3} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 27 · 1960s, Engelbart at SRI; Bill English builds a wooden box with two wheels and one button. */
export const K2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const eng = useCue('his engineer', 0.45);
  const wood = useCue('a wooden box', 0.7);
  const wheels = useCue('two metal wheels', 0.8);
  const cam = useCam([
    {f: 0, x: -400, y: 0, s: 1.0},
    {f: eng, x: -380, y: 0, s: 0.98},
    {f: wood, x: 0, y: 0, s: 0.9},
    {f: wheels + 6, x: 60, y: 20, s: 0.95},
    {f: d, x: 60, y: 20, s: 0.98},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={420} y={0} r={2}>
          <Clipping w={680} h={780} id="sri" kicker="STANFORD RESEARCH INSTITUTE · 1960s" title="A faster way to point at a screen" size={60}>
            <div style={{fontFamily: TYPE, fontSize: 32, color: C.ink, marginTop: 30, lineHeight: 1.7}}>
              <div><Typed text="IDEA: Douglas Engelbart" from={10} cps={1.6} caret={false} /></div>
              <div style={{color: C.red}}><Typed text="BUILT BY: Bill English" from={eng} cps={1.6} caret={false} /></div>
            </div>
          </Clipping>
        </At>
        {/* blueprint of the wooden prototype */}
        <At x={-380} y={0} r={-2}>
          <div style={{opacity: prog(f, wood - 10, 10), position: 'relative', width: 760, height: 780}}>
            <Sheet w={760} h={780} id="bp" tone="#E3E9EE" fold={false} pad="30px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(46,74,122,0.2) 2px, transparent 2px), linear-gradient(90deg, rgba(46,74,122,0.2) 2px, transparent 2px)', backgroundSize: '40px 40px'}} />
              <div style={{fontFamily: TYPE, fontSize: 30, color: '#2E4A7A', textAlign: 'center'}}>PROTOTYPE · CARVED WOOD</div>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 50}}>
                <WoodMouse w={520} tail={prog(f, wood, 30)} xray={prog(f, wheels, 14)} />
              </div>
              <div style={{position: 'absolute', left: 60, bottom: 50, fontFamily: HAND, fontSize: 46, color: C.red, opacity: prog(f, wheels + 10, 10)}}>2 wheels (x + y)</div>
              <div style={{position: 'absolute', right: 70, top: 120, fontFamily: HAND, fontSize: 46, color: C.red, opacity: prog(f, wheels + 24, 10)}}>1 button</div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={wheels} file="tick" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 28 · Why "mouse"? It looked like one with a tail. Not in the patent: "X-Y position indicator". */
export const K3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tail = useCue('looked like a mouse', 0.35);
  const twist = useCue('fun twist', 0.55);
  const off = useCue('officially its', 0.75);
  const catchy = useCue('catchy', 0.92);
  const ears = prog(f, tail, 20);
  const cam = useCam([
    {f: 0, x: -380, y: 0, s: 1.0},
    {f: tail + 20, x: -380, y: 0, s: 1.05},
    {f: twist + 6, x: 0, y: 0, s: 0.9},
    {f: off + 10, x: -60, y: 0, s: 0.93},
    {f: d, x: -60, y: 0, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={380} y={20}>
          <div style={{transform: `rotate(${Math.sin(f / 12) * 4}deg)`, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.5))'}}>
            <WoodMouse w={560} ears={ears} />
          </div>
          <Note text='"It just looked like a mouse with a tail."' at={tail + 10} size={46} r={-3} color="#F2E8D2" style={{position: 'absolute', left: 0, top: 590, width: 560, textAlign: 'center', whiteSpace: 'normal'}} />
        </At>
        <At x={-380} y={0} r={-1.5}>
          <div style={{opacity: prog(f, twist - 6, 10), position: 'relative', width: 760, height: 900}}>
            <Sheet w={760} h={900} id="pat2" tone="#EFE8D4" fold={false} pad="40px 50px">
              <div style={{fontFamily: TYPE, fontSize: 26, color: C.faded, textAlign: 'center'}}>U.S. PATENT 3,541,541</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink, textAlign: 'center', lineHeight: 1.1, marginTop: 20, position: 'relative'}}>
                <Typed text="X-Y Position Indicator for a Display System" from={off} cps={1.3} />
                <Pencil w={680} h={200} t={prog(f, off + 40, 18)} style={{left: -10, top: -20}} d="M30 100 C 20 20, 660 0, 670 90 C 680 180, 40 190, 20 110" />
              </div>
              <div style={{marginTop: 50}}>
                <Lines n={13} w={660} seed="pt2" />
              </div>
              <div style={{position: 'absolute', left: 20, bottom: 30, fontFamily: TYPE, fontSize: 34, color: C.red}}>search: &ldquo;mouse&rdquo; → 0 results</div>
            </Sheet>
          </div>
        </At>
        <At x={380} y={-380}>
          <Note text="catchy." at={catchy} size={70} r={-5} color="#F2E8D2" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 29 · 1968: "The Mother of All Demos". */
export const K4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const big = useCue('pretty big title', 0.7);
  const drop = useDrop(2, {y: -900, r: -6});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: big, x: 0, y: 40, s: 1.0},
    {f: d, x: 0, y: 60, s: 1.08},
  ]);
  const lights = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-20}>
          <div style={drop.style}>
            <div style={{position: 'relative', width: 1200, height: 900}}>
              <Sheet w={1200} h={900} id="demo" tone="#EADCB8" fold={false} pad="40px 50px">
                <div style={{border: `8px solid ${C.ink}`, height: '100%', boxSizing: 'border-box', padding: 30, textAlign: 'center', position: 'relative'}}>
                  {new Array(16).fill(0).map((_, i) => (
                    <div key={i} style={{position: 'absolute', left: i < 8 ? 10 + i * 140 : 10 + (i - 8) * 140, top: i < 8 ? 10 : 780, width: 22, height: 22, borderRadius: 11, background: (i + Math.floor(f / 5)) % 2 ? `rgba(233,164,106,${lights})` : '#7E766B'}} />
                  ))}
                  <div style={{fontFamily: TYPE, fontSize: 36, color: C.red, marginTop: 40}}>SAN FRANCISCO · DECEMBER 1968</div>
                  <Press text="The Mother of All Demos" from={6} size={110} stagger={3} />
                  <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
                    <WoodMouse w={260} />
                  </div>
                  <div style={{fontFamily: OLD_I, fontSize: 34, color: C.faded}}>starring: a wooden box</div>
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

/* ===================== CHAPTER 6: SUPER GLUE ===================== */

/** 30 · A sticky situation. */
export const G1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.2},
    {f: d, x: 0, y: 0, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={60} r={-8}>
          <div style={{filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.5))'}}>
            <GlueTube w={760} label="GLUE" drip={(f % 30) / 30} />
          </div>
        </At>
        <At x={0} y={-340}>
          <Press text="A *sticky* situation" from={2} size={110} stagger={3} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 31 · 1942: Harry Coover wants clear plastic gun sights; cyanoacrylates stick to everything. */
export const G2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const finds = useCue('he finds chemicals', 0.4);
  const stick = useCue('they stick to', 0.6);
  const rej = useCue('rejected too sticky', 0.8);
  const cam = useCam([
    {f: 0, x: -400, y: 0, s: 1.0},
    {f: finds, x: -380, y: 0, s: 0.98},
    {f: stick + 6, x: 0, y: 0, s: 0.92},
    {f: rej, x: -100, y: 60, s: 0.9},
    {f: d, x: -100, y: 60, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={420} y={0} r={1.5}>
          <Clipping w={700} h={860} id="coover" kicker="1942 · WORLD WAR TWO" title="Harry Coover's mission" size={64}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
              <Reticle size={360} smear={prog(f, stick, 20)} />
            </div>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, textAlign: 'center', marginTop: 10}}>goal: crystal-clear plastic gun sights</div>
          </Clipping>
        </At>
        <At x={-380} y={0} r={-2}>
          <div style={{opacity: prog(f, finds - 4, 10), position: 'relative', width: 680, height: 760}}>
            <Sheet w={680} h={760} id="chem" tone="#E9E3CF" fold={false} pad="40px">
              <div style={{fontFamily: TYPE, fontSize: 28, color: C.red}}>LAB NOTEBOOK</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, marginTop: 10}}>
                <Typed text="cyanoacrylates" from={finds + 4} cps={1.2} />
              </div>
              <div style={{position: 'relative', height: 360, marginTop: 30}}>
                {['flask', 'pencil', 'notebook', 'glove'].map((t, i) => {
                  const stuck = prog(f, stick + i * 6, 10, out);
                  return (
                    <div key={t} style={{position: 'absolute', left: lerp(40 + i * 140, 200 + i * 40, stuck), top: lerp(40 + (i % 2) * 140, 120 + i * 20, stuck), transform: `rotate(${lerp((random(t) - 0.5) * 30, (i - 1.5) * 10, stuck)}deg)`, fontFamily: TYPE, fontSize: 34, background: C.paper2, border: `3px solid ${C.ink}`, padding: '10px 18px'}}>
                      {t}
                    </div>
                  );
                })}
              </div>
              <Note text="sticks to EVERYTHING" at={stick + 20} size={50} r={-4} />
            </Sheet>
          </div>
        </At>
        <At x={0} y={400}>
          <Stamp text="Rejected: too sticky" at={rej} size={80} r={-6} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 32 · 1951, Kodak plant in Tennessee, jet canopies; bonds instantly with no heat, no pressure. */
export const G3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const shows = useCue('shows up again', 0.45);
  const magic = useCue('he sees the', 0.65);
  const nohp = useCue('no heat and', 0.85);
  const bond = prog(f, magic + 10, 10, Easing.in(Easing.cubic));
  const cam = useCam([
    {f: 0, x: -380, y: 0, s: 1.0},
    {f: shows, x: -380, y: 0, s: 1.04},
    {f: magic, x: 0, y: 0, s: 0.92},
    {f: nohp, x: 0, y: 20, s: 0.96},
    {f: d, x: 0, y: 20, s: 0.98},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={380} y={0} r={1}>
          <Clipping w={760} h={760} id="jet" kicker="1951 · KODAK PLANT, TENNESSEE" title="Tough stuff for jet canopies" size={60}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 30, transform: `translateX(${Math.sin(f / 20) * 20}px)`}}>
              <Jet w={600} />
            </div>
            <div style={{position: 'absolute', left: 0, bottom: 40}}>
              <Note text="...and the sticky stuff is back" at={shows} size={44} r={-3} />
            </div>
          </Clipping>
        </At>
        <At x={-380} y={0} r={-1.5}>
          <div style={{opacity: prog(f, magic - 6, 10), position: 'relative', width: 700, height: 760}}>
            <Sheet w={700} h={760} id="bond" fold={false} pad="40px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, textAlign: 'center'}}>THE MAGIC</div>
              <div style={{position: 'relative', height: 360}}>
                <div style={{position: 'absolute', left: lerp(40, 160, bond), top: 120, width: 200, height: 140, background: '#B9A88A', border: `5px solid ${C.ink}`}} />
                <div style={{position: 'absolute', left: lerp(420, 360, bond), top: 120, width: 200, height: 140, background: '#CFC2A6', border: `5px solid ${C.ink}`}} />
                {bond >= 1 ? <div style={{position: 'absolute', left: 352, top: 110, width: 16, height: 160, background: 'rgba(250,245,220,0.95)', border: '2px solid #9A8F70'}} /> : null}
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink, textAlign: 'center', opacity: prog(f, magic + 24, 10)}}>Bonds instantly</div>
              <div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 30}}>
                <Stamp text="No heat" at={nohp} size={50} r={-6} />
                <Stamp text="No pressure" at={nohp + 14} size={50} r={5} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={magic + 20} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

/** 33 · 1958 "Eastman 910" → Super Glue; Vietnam field surgeons. */
export const G4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sup = useCue('the world later', 0.35);
  const viet = useCue('and in the vietnam', 0.6);
  const cam = useCam([
    {f: 0, x: -380, y: 0, s: 1.0},
    {f: sup + 6, x: -300, y: 0, s: 1.02},
    {f: viet, x: 0, y: 0, s: 0.92},
    {f: d, x: 0, y: 10, s: 0.96},
  ]);
  const rename = prog(f, sup, 16);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={380} y={-20}>
          <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 60}}>
            <div style={{filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.5))'}}>
              <Bottle w={260} label="EASTMAN 910" sub="ADHESIVE · 1958" />
            </div>
            <div style={{opacity: rename, transform: `scale(${lerp(1.5, 1, rename)}) rotate(-6deg)`}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: '#E9D9B6'}}>A.K.A.</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: '#F2E8D2', lineHeight: 0.95}}>
                SUPER
                <br />
                <span style={{color: '#FFB199'}}>GLUE</span>
              </div>
            </div>
          </div>
        </At>
        <At x={-380} y={0} r={-2}>
          <div style={{opacity: prog(f, viet - 6, 10)}}>
            <Clipping w={720} h={820} id="viet" kicker="THE VIETNAM WAR" title="Field surgeons seal wounds" size={64}>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 40}}>
                <svg width="300" height="300" viewBox="0 0 100 100">
                  <rect x="10" y="30" width="80" height="60" rx="6" fill="#6B6B4A" stroke={C.ink} strokeWidth="3" />
                  <rect x="38" y="16" width="24" height="16" rx="3" fill="none" stroke={C.ink} strokeWidth="3" />
                  <rect x="44" y="44" width="12" height="32" fill={C.paper} />
                  <rect x="34" y="54" width="32" height="12" fill={C.paper} />
                </svg>
              </div>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, textAlign: 'center', marginTop: 20}}>
                <Typed text="stops bleeding until the hospital" from={viet + 20} cps={1.5} caret={false} />
              </div>
            </Clipping>
          </div>
        </At>
      </Stage>
      <Sfx at={sup + 6} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

/** 34 · Failed as a gun sight, saved lives... and glued a lot of fingers. */
export const G5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fing = useCue('and gluing a', 0.7);
  const stuck = prog(f, fing, 14, out);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.92},
    {f: fing, x: 360, y: 40, s: 1.05},
    {f: d, x: 380, y: 60, s: 1.15},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-320} y={0} r={-2}>
          <Clipping w={760} h={700} id="g5" kicker="THE VERDICT" title="Failed gun sight. Saved lives." size={74}>
            <div style={{display: 'flex', justifyContent: 'center', gap: 40, marginTop: 40}}>
              <Reticle size={180} smear={1} />
              <div style={{fontFamily: DISPLAY, fontSize: 140, color: C.red, lineHeight: '180px'}}>→</div>
              <svg width="180" height="180" viewBox="0 0 100 100">
                <path d="M50 88 C 10 60, 4 30, 26 18 C 40 10, 50 24, 50 30 C 50 24, 60 10, 74 18 C 96 30, 90 60, 50 88 Z" fill={C.red} stroke={C.ink} strokeWidth="4" />
              </svg>
            </div>
          </Clipping>
        </At>
        <At x={420} y={20}>
          <div style={{opacity: prog(f, fing - 6, 10), transform: `rotate(${Math.sin(f / 6) * 3 * (1 - stuck) + stuck * Math.sin(f / 2) * 2}deg)`}}>
            <Hand w={340} stuck={stuck} />
          </div>
          <Note text="...and a lot of fingers" at={fing + 10} size={54} r={-4} color="#F2E8D2" style={{position: 'absolute', left: -60, top: 440}} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== RECAP ===================== */

const RECAP = [
  {t: 'Wi-Fi: a failed black hole hunt', cue: 'wifis speed', art: 'bh'},
  {t: 'Bluetooth: a Viking with a bad tooth', cue: 'bluetooth is a', art: 'vk'},
  {t: 'Microwave: a melted candy bar', cue: 'microwaves started', art: 'cb'},
  {t: 'Bubble Wrap: failed wallpaper', cue: 'bubble wrap was', art: 'bw'},
  {t: 'Mouse: a wooden box with a tail', cue: 'the mouse was', art: 'ms'},
  {t: 'Super Glue: too sticky', cue: 'and super glue', art: 'gl'},
];

const RecapArt: React.FC<{a: string; f: number}> = ({a, f}) => {
  if (a === 'bh') return <BlackHole size={170} spin={f * 2} />;
  if (a === 'vk') return <Viking w={130} blue={1} />;
  if (a === 'cb') return <Candy w={200} melt={0.8} />;
  if (a === 'bw') return <BubbleWrap cols={5} rows={3} r={16} />;
  if (a === 'ms') return <WoodMouse w={170} />;
  return <GlueTube w={220} />;
};

/** 35 · Recap: six clippings pinned to the board, each stamped. */
export const R1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = RECAP.map((r, i) => useCue(r.cue, 0.1 + i * 0.14)); // eslint-disable-line react-hooks/rules-of-hooks
  const pos = (i: number) => ({x: -580 + (i % 3) * 580, y: i < 3 ? -250 : 260});
  const keys: {f: number; x: number; y: number; s: number}[] = [{f: 0, x: 0, y: 0, s: 0.6}];
  cues.forEach((c, i) => keys.push({f: c + 6, x: -pos(i).x * 0.4, y: -pos(i).y * 0.4, s: 0.72}));
  keys.push({f: d, x: 0, y: 0, s: 0.64});
  const cam = useCam(keys.sort((a, b) => a.f - b.f).filter((k, i, a) => i === 0 || k.f > a[i - 1].f));
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - prog(f, cues[0] - 6, 10)}}>
        <div style={{background: C.paper, padding: '24px 70px', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', transform: `rotate(-2deg) scale(${lerp(1.15, 1, prog(f, 0, 14, out))})`}}>
          <div style={{fontFamily: TYPE, fontSize: 34, color: C.red, textAlign: 'center', letterSpacing: '0.15em'}}>SIX STORIES, ONE LESSON</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.ink, lineHeight: 1}}>Quick recap</div>
        </div>
      </AbsoluteFill>
      <Stage cam={cam}>
        {RECAP.map((r, i) => {
          const p = pos(i);
          const t = prog(f, cues[i] - 4, 12, out);
          return (
            <At key={i} x={p.x} y={p.y} r={(random(`rc${i}`) - 0.5) * 6}>
              <div style={{opacity: t, transform: `scale(${lerp(1.3, 1, t)})`}}>
                <Clipping w={540} h={440} id={`rc${i}`} title={r.t} from={cues[i]} size={42}>
                  <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: 240}}>
                    <RecapArt a={r.art} f={f} />
                  </div>
                </Clipping>
              </div>
              <div style={{position: 'absolute', right: -10, top: -20}}>
                <Stamp text="Verified" at={cues[i] + 14} size={34} r={8} />
              </div>
            </At>
          );
        })}
      </Stage>
    </AbsoluteFill>
  );
};

/** 36 · The lesson: your biggest flop might be a future invention. */
export const R2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: d, x: 0, y: 0, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-1}>
          <div style={{position: 'relative', width: 1500, height: 760}}>
            <Sheet w={1500} h={760} id="lesson" fold={false}>
              <div style={{border: `6px double ${C.ink}`, height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: 40}}>
                <div style={{fontFamily: TYPE, fontSize: 34, color: C.red, letterSpacing: '0.2em'}}>THE LESSON</div>
                <Press text="Your biggest *flop* might be" from={4} size={100} stagger={2} />
                <Press text="a future invention in disguise." from={16} size={100} stagger={2} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
      <Sfx at={6} file="press" volume={0.4} />
    </AbsoluteFill>
  );
};

/** 37 · Which one surprised you most? (comment prompt + subscribe line) */
export const R3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sub = useCue('subscribe to hidden', 0.6);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: d, x: 0, y: -20, s: 1.04},
  ]);
  const icons = [<WifiIcon key="w" size={120} />, <Viking key="v" w={100} blue={1} />, <Candy key="c" w={150} melt={0.6} />, <BubbleWrap key="b" cols={4} rows={2} r={14} />, <WoodMouse key="m" w={120} />, <GlueTube key="g" w={160} />];
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-300}>
          <div style={{background: C.paper, padding: '20px 50px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', transform: 'rotate(-1deg)'}}>
            <Press text="Which one *surprised* you most?" from={4} size={90} stagger={2} />
          </div>
        </At>
        <At x={0} y={40}>
          <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
            {icons.map((ic, i) => {
              const t = prog(f, 14 + i * 5, 10, out);
              return (
                <div key={i} style={{width: 220, height: 220, background: C.paper2, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${lerp(60, 0, t) + Math.sin(f / 10 + i) * 6}px) rotate(${(i - 2.5) * 2}deg)`, opacity: t, position: 'relative'}}>
                  {ic}
                  <div style={{position: 'absolute', bottom: -12, right: -12, width: 50, height: 50, borderRadius: 25, background: C.red, color: '#fff', fontFamily: DISPLAY, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                </div>
              );
            })}
          </div>
        </At>
        <At x={0} y={330}>
          <Note text="tell me in the comments ↓" at={30} size={64} r={-2} color="#F2E8D2" />
        </At>
        <At x={0} y={450}>
          <div style={{opacity: prog(f, sub, 10), fontFamily: TYPE, fontSize: 40, color: '#E9D9B6'}}>Hidden Mechanics · sources in the description</div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

export const _unusedC = {interpolate, cl};
