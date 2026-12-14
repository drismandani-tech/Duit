import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, HAND, Lines, Note, Note$, OLD, OLD_I, Pencil, Photo, Press, Sheet, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, roll, useCam, useCue, useDrop} from './kit';
import {Penny} from './scenes1';
import type {SP} from './scenes1';

/* ===================== CHAPTER 4: Every bill has a life expectancy ===================== */

/** 19 · Bills wear out: a patient chart. */
export const C4a: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const wear = useCue('bills wear out', 0.35);
  const fed = useCue('and the federal reserve actually', 0.6);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: d, x: 0, y: 0, s: 1.0},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={0} r={-3}>
          <div style={{position: 'relative', width: 700, height: 880, background: '#6B4E2E', borderRadius: 20, padding: 30, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
            <div style={{position: 'absolute', left: 250, top: -30, width: 200, height: 70, background: '#9A9A9A', borderRadius: 12, border: '4px solid #555'}} />
            <div style={{position: 'relative', width: 640, height: 820}}>
              <Sheet w={640} h={820} id="chart" fold={false} pad="60px 40px">
                <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>PATIENT CHART</div>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, marginTop: 6}}>U.S. Paper Money</div>
                <div style={{fontFamily: TYPE, fontSize: 32, color: C.ink, lineHeight: 1.8, marginTop: 30}}>
                  <div>
                    <Typed text="CONDITION: wearing out" from={wear} cps={1.6} />
                  </div>
                  <div>
                    <Typed text="EXAMINER: Federal Reserve" from={fed} cps={1.6} />
                  </div>
                  <div>
                    <Typed text="QUESTION: how long will it live?" from={fed + 30} cps={1.6} />
                  </div>
                </div>
                <svg width="560" height="160" style={{marginTop: 30}}>
                  <path d={`M0 80 ${new Array(14).fill(0).map((_, i) => `L${i * 40 + 20} ${i % 3 === 1 ? 20 + (i % 2) * 10 : 80} L${i * 40 + 40} 80`).join(' ')}`} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ((f / 40) % 1)} stroke={C.red} strokeWidth="5" fill="none" />
                </svg>
              </Sheet>
            </div>
          </div>
        </At>
        <At x={420} y={-20} r={4}>
          <div style={useDrop(8, {x: 300, y: -900, r: 12}).style}>
            <Photo w={520} h={300} caption="exhibit: a tired one">
              <Note$ value="1" w={460} id="tired" tone="worn" style={{transform: 'rotate(-3deg)', clipPath: 'polygon(0 0, 100% 0, 100% 70%, 94% 76%, 100% 82%, 100% 100%, 0 100%, 0 30%, 5% 24%, 0 18%)'}} />
            </Photo>
          </div>
        </At>
        <At x={420} y={260} r={-8}>
          <Stamp text="Worn out" at={wear + 6} size={60} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

const LIFE = [
  {v: '$1', y: 7.2, cue: 'the one dollar bill lasts'},
  {v: '$5', y: 5.8, cue: 'the five'},
  {v: '$10', y: 5.7, cue: 'the ten just'},
  {v: '$20', y: 11.1, cue: 'the twenty'},
  {v: '$50', y: 14.9, cue: 'the fifty'},
  {v: '$100', y: 24, cue: 'and the hundred'},
];

/** 20 · Life expectancy table, as of May 2025. */
export const C4b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = [useCue(LIFE[0].cue, 0.12), useCue(LIFE[1].cue, 0.3), useCue(LIFE[2].cue, 0.4), useCue(LIFE[3].cue, 0.52), useCue(LIFE[4].cue, 0.64), useCue(LIFE[5].cue, 0.8)];
  const cam = useCam([
    {f: 0, x: 0, y: 90, s: 0.98},
    {f: cues[3], x: 0, y: 40, s: 0.98},
    {f: cues[5], x: -80, y: -120, s: 1.0},
    {f: d, x: -100, y: -140, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-0.6}>
          <div style={{position: 'relative', width: 1560, height: 940}}>
            <Sheet w={1560} h={940} id="life" fold={false} tone="#E9E3CF" pad="40px 60px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink}}>Life Expectancy of U.S. Notes</div>
              <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, marginBottom: 26}}>Federal Reserve estimate · as of May 2025 · years</div>
              {LIFE.map((r, i) => {
                const t = prog(f, cues[i] + 4, 22, out);
                const on = f >= cues[i];
                return (
                  <div key={i} style={{display: 'flex', alignItems: 'center', height: 112, borderTop: `2px solid rgba(28,24,20,0.2)`, opacity: on ? 1 : 0.25}}>
                    <div style={{width: 160, fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: i === 5 ? C.red : C.ink}}>{r.v}</div>
                    <div style={{height: 56, width: (r.y / 24) * 1040 * t, border: `3px solid ${C.ink}`, background: `repeating-linear-gradient(45deg, ${i === 5 ? C.red : C.ink} 0 3px, transparent 3px 10px)`}} />
                    <div style={{marginLeft: 20, fontFamily: TYPE, fontSize: 50, color: i === 5 ? C.red : C.ink, opacity: t}}>{(r.y * t).toFixed(1)}</div>
                  </div>
                );
              })}
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 21 · The five and the ten die younger than the one. */
export const C4c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const five = useCue('the five and the ten', 0.25);
  const kid = useCue('retires before kindergarten', 0.75);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.08},
  ]);
  const rows = LIFE.slice(0, 3);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-20} r={0.8}>
          <div style={{position: 'relative', width: 1400, height: 760}}>
            <Sheet w={1400} h={760} id="young" fold={false} tone="#E9E3CF" pad="40px 60px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink, marginBottom: 30}}>Notice something weird?</div>
              {rows.map((r, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 130, position: 'relative'}}>
                  <div style={{width: 170, fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink}}>{r.v}</div>
                  <div style={{height: 70, width: (r.y / 7.2) * 760, border: `3px solid ${C.ink}`, background: `repeating-linear-gradient(45deg, ${i ? C.red : C.ink} 0 3px, transparent 3px 10px)`}} />
                  <div style={{marginLeft: 20, fontFamily: TYPE, fontSize: 56, color: i ? C.red : C.ink}}>{r.y} yrs</div>
                  {i > 0 ? <Pencil w={300} h={130} t={prog(f, five + 6 + i * 10, 14)} style={{left: -30, top: 0}} d="M40 60 C 30 0, 260 0, 270 60 C 280 120, 50 130, 30 80" /> : null}
                </div>
              ))}
              <div style={{position: 'absolute', right: 60, top: 30}}>
                <Note text="younger than the one!" at={five + 30} size={56} r={-3} />
              </div>
              <div style={{position: 'absolute', right: 60, bottom: 40, display: 'flex', alignItems: 'center', gap: 20, opacity: prog(f, kid, 12)}}>
                <svg width="120" height="90" viewBox="0 0 120 90">
                  <path d="M10 30 L60 8 L110 30 L60 52 Z" fill={C.ink} />
                  <path d="M30 40 L30 66 Q 60 82 90 66 L90 40" fill={C.ink} />
                  <path d="M100 32 L100 66" stroke={C.red} strokeWidth="4" />
                  <circle cx="100" cy="70" r="6" fill={C.red} />
                </svg>
                <div style={{fontFamily: HAND, fontSize: 52, color: C.red}}>the $10 retires before kindergarten graduation</div>
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 22 · The hundred lives 3× longer: the retired uncle. */
export const C4d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const three = useCue('more than three times', 0.12);
  const sits = useCue('a bill that sits', 0.45);
  const uncle = useCue('the retired uncle lives', 0.85);
  const rock = Math.sin(f / 12) * 6;
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: sits, x: 380, y: 0, s: 1.0},
    {f: sits + 26, x: -380, y: 0, s: 1.0},
    {f: uncle, x: -380, y: 0, s: 1.05},
    {f: d, x: 0, y: 0, s: 0.86},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={0} r={-1}>
          <div style={{position: 'relative', width: 760, height: 760}}>
            <Sheet w={760} h={760} id="three" fold={false} pad="50px 60px">
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.faded}}>LIFE EXPECTANCY</div>
              <div style={{display: 'flex', alignItems: 'flex-end', gap: 70, height: 440, marginTop: 30, borderBottom: `4px solid ${C.ink}`, paddingLeft: 60}}>
                {[
                  {v: '$1', y: 7.2},
                  {v: '$100', y: 24},
                ].map((b, i) => (
                  <div key={i} style={{textAlign: 'center'}}>
                    <div style={{fontFamily: TYPE, fontSize: 44, color: i ? C.red : C.ink}}>{b.y} yrs</div>
                    <div style={{width: 200, height: (b.y / 24) * 340 * prog(f, 4 + i * 8, 24, out), border: `3px solid ${C.ink}`, borderBottom: 'none', background: `repeating-linear-gradient(45deg, ${i ? C.red : C.ink} 0 3px, transparent 3px 10px)`}} />
                  </div>
                ))}
              </div>
              <div style={{display: 'flex', gap: 70, paddingLeft: 60, fontFamily: DISPLAY, fontWeight: 900, fontSize: 56}}>
                <div style={{width: 200, textAlign: 'center'}}>$1</div>
                <div style={{width: 200, textAlign: 'center', color: C.red}}>$100</div>
              </div>
              <div style={{position: 'absolute', left: 50, top: 110}}>
                <Stamp text="3× longer" at={three + 10} size={52} r={-10} />
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={20} r={2}>
          <div style={useDrop(sits - 6, {x: 300, y: -900, r: 10}).style}>
            <Photo w={560} h={460} caption="the retired uncle">
              <svg width="560" height="460" viewBox="0 0 560 460">
                {/* safe */}
                <rect x="40" y="110" width="260" height="300" rx="14" fill="#5A5249" stroke={C.ink} strokeWidth="6" />
                <circle cx="170" cy="250" r="64" fill="#7A7065" stroke={C.ink} strokeWidth="6" />
                <circle cx="170" cy="250" r="14" fill={C.ink} />
                {/* rocking chair with a bill */}
                <g transform={`rotate(${rock} 420 400)`}>
                  <path d="M330 410 Q 420 450 520 410" stroke={C.ink} strokeWidth="8" fill="none" />
                  <path d="M360 410 L360 300 M480 410 L480 220" stroke={C.ink} strokeWidth="8" />
                  <path d="M350 330 L490 330" stroke={C.ink} strokeWidth="10" />
                  <rect x="370" y="250" width="100" height="70" rx="6" fill="#C9C0A6" stroke={C.ink} strokeWidth="4" />
                  <text x="420" y="295" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="30" fill={C.ink}>
                    100
                  </text>
                  <path d="M380 270 h12 M448 270 h12" stroke={C.ink} strokeWidth="4" />
                </g>
              </svg>
            </Photo>
          </div>
        </At>
        <At x={420} y={330} r={-4}>
          <Note text="who knew." at={uncle + 26} size={60} color="#F2B8A0" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 23 · The two-dollar bill: a wanted/sighting poster. */
export const C4e: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const doesnt = useCue('the fed doesnt even', 0.2);
  const rare = useCue('its so rare', 0.55);
  const big = useCue('basically its bigfoot', 0.8);
  const drop = useDrop(0, {y: -1200, r: -8});
  const cam = useCam([
    {f: 0, x: 0, y: 30, s: 0.8},
    {f: rare, x: 0, y: 0, s: 0.84},
    {f: big, x: -260, y: -80, s: 1.1},
    {f: d, x: -280, y: -90, s: 1.14},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={1}>
          <div style={{position: 'relative', width: 1000, height: 1100, ...drop.style}}>
            <Sheet w={1000} h={1100} id="wanted" tone="#E8D9B2" fold={false} pad="40px 60px">
              <div style={{border: `6px solid ${C.ink}`, height: '100%', boxSizing: 'border-box', textAlign: 'center', padding: 30}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 92, color: C.ink, lineHeight: 1}}>HAVE YOU SEEN</div>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 92, color: C.red, lineHeight: 1}}>THIS BILL?</div>
                <div style={{margin: '30px auto', width: 640, position: 'relative'}}>
                  <Note$ value="2" w={640} id="two" />
                </div>
                <div style={{fontFamily: TYPE, fontSize: 40, color: C.ink, lineHeight: 1.6}}>
                  <div>
                    <Typed text="LIFESPAN: UNKNOWN" from={doesnt} cps={1.6} />
                  </div>
                  <div style={{fontSize: 30, color: C.faded}}>
                    <Typed text="too rare in circulation to measure" from={doesnt + 26} cps={1.8} caret={false} sound={false} />
                  </div>
                </div>
                <div style={{position: 'absolute', left: 40, bottom: 40}}>
                  <svg width="200" height="240" viewBox="0 0 200 240" style={{opacity: prog(f, big, 10)}}>
                    <path d="M100 20 C 60 20, 50 60, 60 90 C 30 110, 30 170, 50 200 L 70 230 L 90 230 L 95 190 L 110 190 L 115 230 L 135 230 L 150 200 C 170 170, 170 110, 140 90 C 150 60, 140 20, 100 20 Z" fill={C.ink} />
                  </svg>
                </div>
                <div style={{position: 'absolute', left: 230, bottom: 90}}>
                  <Note text="basically Bigfoot (with Jefferson)" at={big + 8} size={50} r={-3} />
                </div>
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={-120} r={12}>
          <Stamp text="Rare" at={rare + 6} size={80} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 5: The bills you'll never spend ===================== */

/** 24 · Today's champion is the $100... but not always. */
export const C5a: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const but = useCue('but it wasnt always', 0.5);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.1},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={40}>
          <div style={{position: 'relative'}}>
            <Note$ value="100" w={900} id="champ" />
            <svg width="260" height="160" viewBox="0 0 260 160" style={{position: 'absolute', left: 320, top: -150}}>
              <path d="M20 140 L30 40 L80 90 L130 20 L180 90 L230 40 L240 140 Z" fill="#C9A24A" stroke={C.ink} strokeWidth="6" />
              <circle cx="130" cy="20" r="10" fill={C.red} />
            </svg>
          </div>
        </At>
        <At x={0} y={-370}>
          <div style={{fontFamily: TYPE, fontSize: 48, color: '#F2E8D2'}}>
            <Typed text="TODAY'S BIGGEST BILL" from={2} cps={2} />
          </div>
        </At>
        <At x={260} y={300} r={-8}>
          <Stamp text="Not always the top" at={but + 4} size={56} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

const BIG = ['500', '1,000', '5,000', '10,000'];

/** 25 · The big bills: last printed 1945, discontinued 1969. */
export const C5b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const once = useCue('the us once had', 0.03);
  const printed = useCue('they were last printed', 0.25);
  const july = useCue('then on july', 0.4);
  const quote = useCue('lack of use', 0.7);
  const gum = useCue('turns out nobody', 0.85);
  const cam = useCam([
    {f: 0, x: 0, y: 200, s: 0.9},
    {f: printed, x: 0, y: 200, s: 0.92},
    {f: july, x: 0, y: -170, s: 0.92},
    {f: quote, x: 0, y: -210, s: 1.0},
    {f: gum, x: 0, y: -160, s: 0.9},
    {f: d, x: 0, y: -160, s: 0.94},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {BIG.map((v, i) => {
          const dr = prog(f, once + 6 + i * 10, 14, out);
          return (
            <At key={v} x={-630 + i * 420} y={-180 + (i % 2) * 40} r={(i - 1.5) * 3}>
              <div style={{opacity: dr > 0 ? 1 : 0, transform: `translateY(${(1 - dr) * -700}px)`}}>
                <Note$ value={v} w={400} id={`big${i}`} tone="gold" />
                <div style={{textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: '#F2D7A0', marginTop: 14}}>${v}</div>
              </div>
            </At>
          );
        })}
        <At x={0} y={-430} r={-4}>
          <Stamp text="Last printed: 1945" at={printed + 6} size={54} />
        </At>
        <At x={0} y={320} r={-1}>
          <div style={{position: 'relative', width: 1300, height: 560, ...useDrop(july - 4, {y: 900, r: 6}).style}}>
            <Sheet w={1300} h={560} id="clip69" pad="36px 50px">
              <div style={{fontFamily: OLD, fontSize: 28, color: C.faded, borderBottom: `2px solid ${C.ink}`, paddingBottom: 6}}>WASHINGTON · JULY 14, 1969</div>
              <div style={{marginTop: 14}}>
                <Press text="Big Bills Discontinued, Effective Immediately" from={july + 6} size={66} align="left" stagger={2} />
              </div>
              <div style={{fontFamily: OLD, fontSize: 40, color: C.ink, marginTop: 24, position: 'relative', display: 'inline-block'}}>
                Treasury and Federal Reserve cite <span style={{fontStyle: 'italic', color: C.red}}>“lack of use.”</span>
                <Pencil w={340} h={30} t={prog(f, quote + 4, 12)} style={{right: -10, bottom: -18}} d="M10 15 C 100 5, 220 25, 330 10" />
              </div>
              <div style={{position: 'absolute', right: 50, bottom: 40}}>
                <Note text="nobody buys gum with $10,000" at={gum + 4} size={48} r={-3} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 26 · Plot twist: still legal tender, mostly with collectors. */
export const C5c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const twist = useCue('plot twist', 0.05);
  const coll = useCue('collectors and dealers', 0.8);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: coll, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.05},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={{position: 'relative', width: 1560, height: 900, background: '#2E2A26', borderRadius: 14, boxShadow: '0 30px 90px rgba(0,0,0,0.7)', padding: 50, boxSizing: 'border-box'}}>
            <div style={{fontFamily: TYPE, fontSize: 34, color: '#D9C9A0'}}>COLLECTOR'S ALBUM · PAGE 7</div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, marginTop: 40}}>
              {BIG.map((v, i) => (
                <div key={v} style={{position: 'relative', justifySelf: 'center'}}>
                  <Note$ value={v} w={560} id={`alb${i}`} tone="gold" />
                  {[
                    {left: -8, top: -8, r: 0},
                    {right: -8, top: -8, r: 90},
                    {right: -8, bottom: -8, r: 180},
                    {left: -8, bottom: -8, r: 270},
                  ].map((p, k) => (
                    <div key={k} style={{position: 'absolute', ...p, width: 40, height: 40, background: 'linear-gradient(135deg, #111 50%, transparent 50%)', transform: `rotate(${p.r}deg)`}} />
                  ))}
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', left: '50%', top: '52%', transform: 'translate(-50%,-50%)'}}>
              <Stamp text="Still legal tender" at={twist + 10} size={90} r={-8} />
            </div>
            <div style={{position: 'absolute', right: 60, bottom: 20, fontFamily: HAND, fontSize: 48, color: '#F2C9A0', opacity: prog(f, coll, 12)}}>most live with collectors & dealers</div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 27 · The final boss: the $100,000 Gold Certificate, Series 1934. */
export const C5d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const boss = useCue('the final boss', 0.05);
  const largest = useCue('its the largest', 0.4);
  const made = useCue('and they made', 0.65);
  const from = useCue('from december', 0.78);
  const spot = prog(f, boss + 4, 20);
  const cal = interpolate(f, [from, from + 70], [0, 22], {...cl, easing: Easing.inOut(Easing.quad)});
  const date = new Date(Date.UTC(1934, 11, 18 + Math.round(cal)));
  const label = date.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.8},
    {f: largest, x: 0, y: 60, s: 1.0},
    {f: made, x: 0, y: 60, s: 1.0},
    {f: made + 24, x: -230, y: -40, s: 0.92},
    {f: d, x: -240, y: -40, s: 0.96},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, transparent ${lerp(0, 420, spot)}px, rgba(5,3,1,${0.8 * spot}) ${lerp(0, 700, spot)}px)`}} />
      <Stage cam={cam}>
        <At x={0} y={-40}>
          <div style={{position: 'relative', transform: `scale(${lerp(0.6, 1, spot)})`, opacity: spot}}>
            <Note$ value="100,000" w={1100} id="boss" tone="gold" style={{filter: 'grayscale(0.3) sepia(0.8) contrast(1.15) brightness(1.05)', boxShadow: '0 0 80px rgba(255,200,90,0.5)'}} />
          </div>
        </At>
        <At x={0} y={-360}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 72, color: '#F2D7A0', opacity: prog(f, boss + 10, 12)}}>$100,000 Gold Certificate · Series 1934</div>
        </At>
        <At x={0} y={330}>
          <div style={{fontFamily: TYPE, fontSize: 40, color: '#F2E8D2'}}>
            <Typed text="Largest note the BEP has ever printed." from={largest + 4} cps={1.6} />
          </div>
        </At>
        <At x={720} y={60} r={4}>
          <div style={{opacity: prog(f, made + 10, 12), background: '#F4EEDF', width: 420, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', textAlign: 'center'}}>
            <div style={{background: C.red, color: '#F4EEDF', fontFamily: OLD, fontWeight: 700, fontSize: 34, padding: 10}}>PRINTING RUN</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 80, color: C.ink, padding: '20px 0 6px'}}>{label.split(',')[0]}</div>
            <div style={{fontFamily: TYPE, fontSize: 40, color: C.faded, paddingBottom: 20}}>{date.getUTCFullYear()}</div>
            <div style={{fontFamily: HAND, fontSize: 40, color: C.red, paddingBottom: 16, opacity: prog(f, from + 74, 10)}}>about 3 weeks!</div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 28 · Only for Federal Reserve Banks, backed by gold; illegal to own. */
export const C5e: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const used = useCue('it was used only', 0.15);
  const backed = useCue('and it was backed', 0.5);
  const today = useCue('even today', 0.8);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: today, x: 0, y: 0, s: 0.95},
    {f: d, x: 0, y: 0, s: 1.05},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={20}>
          <svg width="720" height="620" viewBox="0 0 720 620">
            <rect x="40" y="40" width="640" height="540" rx="24" fill="#4E4740" stroke={C.ink} strokeWidth="8" />
            <rect x="80" y="80" width="560" height="460" rx="14" fill="#2B2622" />
            {/* gold bars stacked */}
            {new Array(3).fill(0).map((_, r) =>
              new Array(4 - r).fill(0).map((__, c) => {
                const t = prog(f, backed + (r * 4 + c) * 3, 10, out);
                return <path key={`${r}${c}`} d={`M${130 + r * 60 + c * 120} ${500 - r * 60} l 20 -50 h 70 l 20 50 z`} fill="#C9A24A" stroke="#6E5418" strokeWidth="4" opacity={t} transform={`translate(0 ${(1 - t) * -80})`} />;
              }),
            )}
            <rect x="170" y="140" width="380" height="160" rx="8" fill="#E8C877" stroke="#6E5418" strokeWidth="4" opacity={prog(f, 4, 10)} />
            <text x="360" y="236" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="56" fill="#6E5418" opacity={prog(f, 4, 10)}>
              100,000
            </text>
          </svg>
        </At>
        <At x={430} y={0} r={1.5}>
          <div style={{position: 'relative', width: 740, height: 700}}>
            <Sheet w={740} h={700} id="official" fold={false} pad="44px 50px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red}}>MEMORANDUM</div>
              <div style={{fontFamily: TYPE, fontSize: 38, color: C.ink, lineHeight: 1.6, marginTop: 20}}>
                <div>
                  <Typed text="USE: official transactions" from={used} cps={1.8} />
                </div>
                <div>
                  <Typed text="BETWEEN: Federal Reserve Banks" from={used + 30} cps={1.8} caret={false} sound={false} />
                </div>
                <div style={{marginTop: 16}}>
                  <Typed text="BACKED BY: equal gold," from={backed} cps={1.8} caret={false} />
                </div>
                <div>
                  <Typed text="held by the Treasury" from={backed + 24} cps={1.8} caret={false} sound={false} />
                </div>
              </div>
              <div style={{position: 'absolute', left: 60, bottom: 60}}>
                <Stamp text="Illegal to own" at={today + 6} size={70} r={-10} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 29 · Wilson signed the Federal Reserve Act; look, but don't touch. */
export const C5f: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const wilson = useCue('wilson is the president', 0.1);
  const so = useCue('so the biggest bill', 0.5);
  const look = useCue('look but dont', 0.78);
  const cam = useCam([
    {f: 0, x: 400, y: 0, s: 1.0},
    {f: so, x: 400, y: 0, s: 1.0},
    {f: so + 26, x: -360, y: 0, s: 1.0},
    {f: d, x: -380, y: 0, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-400} y={0} r={-1.5}>
          <div style={{position: 'relative', width: 760, height: 900}}>
            <Sheet w={760} h={900} id="act" tone="#EFE6CC" fold={false} pad="60px 70px">
              <div style={{textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, lineHeight: 1.05}}>
                The Federal
                <br />
                Reserve Act
              </div>
              <div style={{textAlign: 'center', fontFamily: OLD_I, fontSize: 36, color: C.faded, margin: '14px 0 30px'}}>signed into law · 1913</div>
              <Lines n={16} w={620} seed="act" gap={26} />
              <div style={{position: 'absolute', left: 70, bottom: 80, fontFamily: TYPE, fontSize: 32, color: C.ink}}>
                <Typed text="Signed by President Woodrow Wilson" from={wilson + 6} cps={1.8} />
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={20}>
          {/* museum display case */}
          <div style={{position: 'relative', width: 760, height: 720}}>
            <div style={{position: 'absolute', left: 80, top: 60, width: 600, height: 360, border: '6px solid rgba(220,230,240,0.55)', background: 'rgba(200,220,240,0.12)', boxShadow: 'inset 0 0 60px rgba(255,255,255,0.15)'}}>
              <div style={{position: 'absolute', left: 50, top: 80}}>
                <Note$ value="100,000" w={500} id="museum" tone="gold" />
              </div>
              <div style={{position: 'absolute', left: 20, top: 0, width: 80, height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', transform: 'skewX(-15deg)'}} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 420, width: 520, height: 200, background: '#3A2A1A'}} />
            {/* velvet rope */}
            <svg width="760" height="200" style={{position: 'absolute', left: 0, top: 500}}>
              <rect x="30" y="20" width="16" height="170" fill="#B8862B" />
              <rect x="714" y="20" width="16" height="170" fill="#B8862B" />
              <path d="M46 40 Q 380 140 714 40" stroke={C.red} strokeWidth="18" fill="none" />
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: -50, textAlign: 'center'}}>
              <Note text="look, but don't touch" at={look} size={64} color="#F2B8A0" />
            </div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 6: The coin that cost too much ===================== */

/** 30 · "From the biggest to the smallest." (mostly under the chapter page) */
export const C6a: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const t = prog(f, 0, Math.max(10, d - 4));
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `scale(${lerp(1, 0.2, t)})`, opacity: 1 - t}}>
          <Note$ value="100,000" w={900} id="shrink" tone="gold" />
        </div>
        <div style={{position: 'absolute', opacity: t}}>
          <Penny size={300} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 31 · Front page: the final penny is struck. */
export const C6b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const run = useCue('ending a 232', 0.6);
  const spin = prog(f, 0, 22, Easing.out(Easing.cubic));
  const tl = prog(f, run, 40, out);
  const cam = useCam([
    {f: 22, x: 0, y: 180, s: 0.72},
    {f: run, x: 0, y: 120, s: 0.8},
    {f: run + 30, x: 0, y: -170, s: 0.9},
    {f: d, x: 0, y: -190, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <div style={{position: 'absolute', left: -750, top: -650, transform: `scale(${lerp(0.05, 1, spin)}) rotate(${lerp(-720, 1, spin)}deg)`}}>
          <Sheet w={1500} h={1300} id="penny" pad="44px 64px">
            <div style={{textAlign: 'center', borderBottom: `4px double ${C.ink}`, paddingBottom: 14}}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 104, color: C.ink, lineHeight: 1}}>The Wallet Gazette</div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: OLD, fontSize: 24, color: C.faded, marginTop: 10, borderTop: `2px solid ${C.ink}`, paddingTop: 8}}>
                <span>PHILADELPHIA</span>
                <span>NOVEMBER 12, 2025</span>
                <span>PRICE: ONE PENNY (WHILE THEY LAST)</span>
              </div>
            </div>
            <div style={{display: 'flex', gap: 40, alignItems: 'center', marginTop: 34}}>
              <Penny size={280} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 118, lineHeight: 0.98, color: C.ink, textTransform: 'uppercase'}}>
                Final Penny
                <br />
                Struck
              </div>
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 38, color: C.faded, marginTop: 20}}>The last penny for circulation is struck at the Philadelphia Mint.</div>
            <div style={{marginTop: 60, position: 'relative', height: 160}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 60, height: 6, background: C.ink, transformOrigin: 'left', transform: `scaleX(${tl})`}} />
              <div style={{position: 'absolute', left: 0, top: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink}}>1793</div>
              <div style={{position: 'absolute', right: 0, top: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.red, opacity: tl}}>2025</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: TYPE, fontSize: 44, color: C.red, opacity: prog(f, run + 30, 10)}}>232 YEARS</div>
            </div>
          </Sheet>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};

/** 32 · Cost per penny: 1.42¢ → 3.69¢; a magic trick in reverse. */
export const C6c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const decade = useCue('over the past decade', 0.1);
  const spend = useCue('america was spending', 0.5);
  const magic = useCue('thats a magic trick', 0.85);
  const p = prog(f, decade + 20, 60, Easing.inOut(Easing.quad));
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: spend, x: 380, y: 0, s: 1.0},
    {f: spend + 26, x: -380, y: 0, s: 1.0},
    {f: magic, x: -380, y: 0, s: 1.05},
    {f: d, x: 0, y: 0, s: 0.86},
  ]);
  const W = 640;
  const H = 400;
  const y0 = H - (1.42 / 4) * H;
  const y1 = H - (3.69 / 4) * H;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={0} r={-1}>
          <div style={{position: 'relative', width: 820, height: 760}}>
            <Sheet w={820} h={760} id="cost" tone="#E8E4D2" fold={false} pad="40px 50px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(60,110,90,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(60,110,90,0.2) 1px, transparent 1px)', backgroundSize: '30px 30px'}} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink}}>Cost to make one penny</div>
              <div style={{fontFamily: OLD_I, fontSize: 28, color: C.faded}}>U.S. Mint · a decade apart</div>
              <svg width={W + 60} height={H + 80} style={{position: 'absolute', left: 60, top: 190, overflow: 'visible'}}>
                <line x1="0" y1={H} x2={W} y2={H} stroke={C.ink} strokeWidth="3" />
                <line x1="0" y1={H - H / 4} x2={W} y2={H - H / 4} stroke={C.faded} strokeWidth="3" strokeDasharray="10 8" />
                <text x={W} y={H - H / 4 - 12} textAnchor="end" fontFamily={TYPE} fontSize="26" fill={C.faded}>
                  face value: 1¢
                </text>
                <path d={`M40 ${y0} L ${40 + (W - 100) * p} ${lerp(y0, y1, p)}`} stroke={C.red} strokeWidth="8" fill="none" />
                <circle cx="40" cy={y0} r="12" fill={C.red} />
                <text x="40" y={y0 + 54} textAnchor="middle" fontFamily={TYPE} fontSize="40" fill={C.ink}>
                  1.42¢
                </text>
                <g opacity={p >= 1 ? 1 : 0}>
                  <circle cx={W - 60} cy={y1} r="12" fill={C.red} />
                  <text x={W - 60} y={y1 - 26} textAnchor="middle" fontFamily={TYPE} fontSize="48" fill={C.red}>
                    3.69¢
                  </text>
                </g>
              </svg>
            </Sheet>
          </div>
        </At>
        <At x={420} y={-10}>
          <div style={{opacity: prog(f, spend - 4, 12), textAlign: 'center'}}>
            <svg width="560" height="520" viewBox="0 0 560 520">
              {/* top hat */}
              <ellipse cx="280" cy="420" rx="220" ry="40" fill="#1A1612" />
              <path d="M140 420 L160 180 L400 180 L420 420 Z" fill="#26211C" stroke="#0E0B08" strokeWidth="6" />
              <rect x="150" y="330" width="260" height="40" fill={C.red} />
              {/* four pennies go IN, one comes out */}
              {[0, 1, 2, 3].map((i) => {
                const t = ((f - spend + i * 10) % 40) / 40;
                return (
                  <g key={i} transform={`translate(${200 + i * 40} ${lerp(40, 200, t)}) scale(${1 - t * 0.5})`} opacity={1 - t}>
                    <circle r="30" fill="#B56A35" stroke="#4A2410" strokeWidth="4" />
                    <text y="10" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="26" fill="#4A2410">
                      1¢
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: '#F2E8D2', marginTop: -10}}>~4¢ in → 1¢ out</div>
          </div>
        </At>
        <At x={420} y={-330} r={-6}>
          <Note text="a magic trick in reverse" at={magic} size={58} color="#F2B8A0" />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 33 · Don't panic about your penny jar. */
export const C6d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = [useCue('pennies are still legal', 0.15), useCue('there are an estimated', 0.35), useCue('and stores can still', 0.55), useCue('the mint will even', 0.78)];
  const items = ['Still legal tender', '~300 billion still out there', 'Prices can still end in 1¢', 'Collector pennies continue'];
  const cam = useCam([
    {f: 0, x: 380, y: 0, s: 1.0},
    {f: cues[0] + 10, x: -300, y: 0, s: 1.0},
    {f: d, x: -320, y: -20, s: 1.05},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-420} y={20}>
          <svg width="520" height="660" viewBox="0 0 520 660">
            <rect x="140" y="20" width="240" height="60" rx="10" fill="#8A6A3E" stroke={C.ink} strokeWidth="5" />
            <path d="M120 90 Q 100 120 100 180 L 100 600 Q 100 640 140 640 L 380 640 Q 420 640 420 600 L 420 180 Q 420 120 400 90 Z" fill="rgba(220,235,240,0.25)" stroke="rgba(230,240,245,0.7)" strokeWidth="6" />
            {new Array(46).fill(0).map((_, i) => {
              const col = i % 6;
              const row = Math.floor(i / 6);
              return <ellipse key={i} cx={140 + col * 48 + (row % 2) * 20} cy={610 - row * 34} rx="26" ry="12" fill={i % 3 ? '#B56A35' : '#9A5428'} stroke="#4A2410" strokeWidth="3" />;
            })}
            <text x="260" y="300" textAnchor="middle" fontFamily={HAND} fontSize="44" fill="#F2E8D2">
              penny jar
            </text>
          </svg>
        </At>
        <At x={400} y={0} r={1.5}>
          <div style={{position: 'relative', width: 820, height: 700}}>
            <Sheet w={820} h={700} id="dontpanic" fold={false} pad="44px 54px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 72, color: C.ink}}>Don't panic.</div>
              <div style={{marginTop: 30}}>
                {items.map((t, i) => (
                  <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, height: 110, borderTop: '2px solid rgba(28,24,20,0.2)'}}>
                    <div style={{width: 56, height: 56, border: `4px solid ${C.ink}`, position: 'relative'}}>
                      <Pencil w={70} h={60} t={prog(f, cues[i] + 6, 8)} style={{left: -4, top: -12}} d="M8 32 L 26 50 L 64 6" sw={9} />
                    </div>
                    <div style={{fontFamily: TYPE, fontSize: 42, color: C.ink}}>
                      <Typed text={t} from={cues[i]} cps={1.8} caret={false} />
                    </div>
                  </div>
                ))}
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== RECAP + OUTRO ===================== */

/** 34 · Case closed: the five findings. */
export const R1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = [useCue('the hundred outnumbers', 0.08), useCue('your cash is basically', 0.25), useCue('the ten dies', 0.45), useCue('youre not allowed to own', 0.65), useCue('and the penny got', 0.82)];
  const items = ['The hundred outnumbers the one', 'Your cash is basically fabric', 'The ten dies younger than the one', "There's a $100,000 bill you can't own", 'The penny retired for costing too much'];
  const cam = useCam([
    {f: 0, x: 0, y: 160, s: 1.05},
    {f: cues[2], x: 0, y: 40, s: 1.0},
    {f: cues[4], x: 0, y: -80, s: 1.0},
    {f: d, x: 0, y: 0, s: 0.88},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={{position: 'relative', width: 1500, height: 960, background: C.manila, borderRadius: 16, boxShadow: '0 40px 120px rgba(0,0,0,0.7)', padding: '50px 70px', boxSizing: 'border-box'}}>
            <div style={{fontFamily: TYPE, fontSize: 46, color: C.ink}}>CASE FILE: YOUR WALLET · FINDINGS</div>
            <div style={{marginTop: 30}}>
              {items.map((t, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, height: 128, borderTop: '2px solid rgba(28,24,20,0.3)', opacity: f >= cues[i] - 4 ? 1 : 0.15}}>
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.red, width: 60}}>{i + 1}</div>
                  <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 54, color: C.ink}}>
                    <Typed text={t} from={cues[i]} cps={2} caret={false} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', right: 70, top: 40}}>
              <Stamp text="Case closed" at={cues[4] + 40} size={80} r={-8} />
            </div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 35 · "You'll know more than almost anyone around you." */
export const R2: React.FC<SP> = ({d}) => {
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.1},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-40}>
          <div style={{position: 'relative', width: 1300, height: 600}}>
            <Sheet w={1300} h={600} id="know" fold={false} pad="60px 80px">
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.red}}>NEXT TIME YOU OPEN YOUR WALLET</div>
              <div style={{marginTop: 30}}>
                <Press text="You'll know more about what's inside than *almost* *anyone* around you." from={8} size={84} align="left" stagger={2} lh={1.1} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 36 · Subscribe coupon. */
export const R3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sub = useCue('hit subscribe', 0.12);
  const dig = useCue('we dig up', 0.35);
  const src = useCue('with every source', 0.75);
  const cut = prog(f, sub + 6, 40, Easing.inOut(Easing.quad));
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: d, x: 0, y: 0, s: 1.05},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-20} r={-1}>
          <div style={{position: 'relative', width: 1400, height: 760, background: C.paper, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', padding: 50, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', inset: 20, border: `5px dashed ${C.ink}`}} />
            {/* scissors travel along the dashed line */}
            <svg width="90" height="60" viewBox="0 0 90 60" style={{position: 'absolute', left: lerp(0, 1340, cut), top: -10, opacity: cut > 0 && cut < 1 ? 1 : 0}}>
              <circle cx="15" cy="15" r="12" fill="none" stroke={C.ink} strokeWidth="5" />
              <circle cx="15" cy="45" r="12" fill="none" stroke={C.ink} strokeWidth="5" />
              <path d={`M25 20 L85 ${30 - Math.abs(Math.sin(f / 2)) * 10} M25 40 L85 ${30 + Math.abs(Math.sin(f / 2)) * 10}`} stroke={C.ink} strokeWidth="6" />
            </svg>
            <div style={{position: 'relative', textAlign: 'center', paddingTop: 30}}>
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.red, letterSpacing: '0.2em'}}>FREE SUBSCRIPTION COUPON</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1.05, marginTop: 10}}>Hit Subscribe</div>
              <div style={{fontFamily: OLD, fontSize: 48, color: C.ink, marginTop: 20, opacity: prog(f, dig, 12)}}>Weird truths behind money, science & tech.</div>
              <div style={{fontFamily: TYPE, fontSize: 36, color: C.faded, marginTop: 30, opacity: prog(f, src, 12)}}>✓ every source linked in the description</div>
            </div>
            <div style={{position: 'absolute', right: 60, bottom: 50}}>
              <Stamp text="Free" at={sub + 50} size={80} r={10} />
            </div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 37 · Final question, then THE END. */
export const R4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const q = useCue('how old is your', 0.4);
  const end = Math.max(q + 50, d - 90);
  const iris = interpolate(f, [d - 45, d - 4], [1, 0], {...cl, easing: Easing.in(Easing.cubic)});
  const r = iris * 1300;
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'relative', width: 1300, height: 620, transform: `rotate(-1deg) scale(${interpolate(f, [0, d], [0.95, 1.08], cl)})`}}>
          <Sheet w={1300} h={620} id="final" fold={false} pad="60px 80px">
            <div style={{fontFamily: TYPE, fontSize: 40, color: C.faded}}>
              <Typed text="Now go check your wallet." from={2} cps={1.8} />
            </div>
            <div style={{marginTop: 30}}>
              {f >= q ? <Press text="How old is your *oldest* bill?" from={q} size={104} align="left" stagger={3} /> : null}
            </div>
            <div style={{fontFamily: HAND, fontSize: 54, color: C.red, marginTop: 30, opacity: prog(f, q + 30, 12)}}>tell us in the comments ↓</div>
            <div style={{position: 'absolute', right: 70, bottom: 50}}>
              <Stamp text="The End" at={end} size={70} r={-8} />
            </div>
          </Sheet>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#000', maskImage: `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 2}px)`, WebkitMaskImage: `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 2}px)`}} />
    </AbsoluteFill>
  );
};

export const _u3 = [roll, Lines];
