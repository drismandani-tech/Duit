import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, Halftone, HAND, Lines, Note, Note$, OLD, OLD_I, Pencil, Photo, Press, Sheet, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, roll, useCam, useCue, useDrop} from './kit';
import type {SP} from './scenes1';

/* ===================== CHAPTER 2: Where are all the hundreds? ===================== */

/** Ink globe with routes leaving America. */
const Globe: React.FC<{size: number; routes: number}> = ({size, routes}) => {
  const f = useCurrentFrame();
  const rot = f * 0.4;
  const R = size / 2 - 10;
  const meridians = new Array(9).fill(0).map((_, i) => ((i * 20 + rot) % 180) - 90);
  const home = {x: -0.42 * R, y: -0.28 * R};
  const dests = [
    {x: 0.35, y: -0.38},
    {x: 0.55, y: -0.05},
    {x: 0.18, y: 0.32},
    {x: 0.62, y: 0.3},
    {x: -0.05, y: 0.55},
    {x: 0.3, y: -0.62},
  ];
  return (
    <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}>
      <circle r={R} fill={C.paper2} stroke={C.ink} strokeWidth="5" />
      {[-60, -30, 0, 30, 60].map((lat) => (
        <ellipse key={lat} cx="0" cy={Math.sin((lat * Math.PI) / 180) * R} rx={Math.cos((lat * Math.PI) / 180) * R} ry={Math.cos((lat * Math.PI) / 180) * R * 0.12} fill="none" stroke={C.ink} strokeOpacity="0.35" strokeWidth="2" />
      ))}
      {meridians.map((m, i) => (
        <ellipse key={i} cx="0" cy="0" rx={Math.abs(Math.sin((m * Math.PI) / 180)) * R} ry={R} fill="none" stroke={C.ink} strokeOpacity="0.3" strokeWidth="2" />
      ))}
      {/* rough continents as hatched blobs */}
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={C.ink} strokeWidth="2.5" />
        </pattern>
      </defs>
      <path d={`M${-0.75 * R} ${-0.45 * R} C ${-0.5 * R} ${-0.7 * R}, ${-0.2 * R} ${-0.5 * R}, ${-0.25 * R} ${-0.2 * R} C ${-0.3 * R} 0, ${-0.45 * R} ${0.05 * R}, ${-0.5 * R} ${0.25 * R} C ${-0.6 * R} ${0.1 * R}, ${-0.8 * R} ${-0.1 * R}, ${-0.75 * R} ${-0.45 * R} Z`} fill="url(#hatch)" stroke={C.ink} strokeWidth="3" />
      <path d={`M${0.05 * R} ${-0.6 * R} C ${0.4 * R} ${-0.75 * R}, ${0.8 * R} ${-0.5 * R}, ${0.75 * R} ${-0.1 * R} C ${0.7 * R} ${0.2 * R}, ${0.4 * R} ${0.15 * R}, ${0.3 * R} ${0.5 * R} C ${0.1 * R} ${0.4 * R}, ${0.15 * R} 0, ${0.05 * R} ${-0.6 * R} Z`} fill="url(#hatch)" stroke={C.ink} strokeWidth="3" opacity="0.8" />
      {dests.slice(0, routes).map((p, i) => {
        const t = Math.min(1, Math.max(0, (f - 20 - i * 12) / 26));
        const x2 = p.x * R;
        const y2 = p.y * R;
        const mx = (home.x + x2) / 2;
        const my = Math.min(home.y, y2) - R * 0.35;
        return (
          <g key={i}>
            <path d={`M${home.x} ${home.y} Q ${mx} ${my} ${x2} ${y2}`} pathLength={1} stroke={C.red} strokeWidth="4" strokeDasharray="0.02 0.015" strokeDashoffset={0} fill="none" opacity={t > 0 ? 1 : 0} style={{clipPath: 'none'}} strokeOpacity={t} />
            <text x={x2} y={y2 + 10} textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="34" fill={C.red} opacity={t >= 1 ? 1 : 0}>
              $
            </text>
          </g>
        );
      })}
      <circle cx={home.x} cy={home.y} r="12" fill={C.red} />
      <circle cx={home.x} cy={home.y} r={18 + (f % 30)} fill="none" stroke={C.red} strokeOpacity={1 - (f % 30) / 30} strokeWidth="3" />
    </svg>
  );
};

/** 8 · Most of it lives abroad. */
export const C2a: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const est = useCue('estimates that between', 0.35);
  const outside = useCue('is outside the united', 0.8);
  const cam = useCam([
    {f: 0, x: 420, y: 0, s: 1.0},
    {f: est, x: 200, y: 0, s: 0.9},
    {f: d, x: 140, y: -20, s: 0.95},
  ]);
  const bar = prog(f, est + 30, 30, out);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-430} y={0}>
          <div style={{position: 'relative'}}>
            <Globe size={760} routes={Math.floor(interpolate(f, [10, outside], [1, 6], cl))} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -60, textAlign: 'center', fontFamily: HAND, fontSize: 44, color: '#F2E8D2'}}>where the hundreds go</div>
          </div>
        </At>
        <At x={420} y={0} r={1.5}>
          <div style={{position: 'relative', width: 760, height: 820}}>
            <Sheet w={760} h={820} id="abroad" pad="44px 54px">
              <div style={{fontFamily: TYPE, fontSize: 26, color: C.red, letterSpacing: '0.15em'}}>FOREIGN AFFAIRS</div>
              <div style={{marginTop: 12}}>
                <Press text="Most U.S. Cash Lives *Abroad*" from={6} size={78} align="left" stagger={3} />
              </div>
              <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, marginTop: 20}}>Share of the value of all U.S. currency held outside the United States (estimate)</div>
              <div style={{position: 'relative', height: 70, marginTop: 40, border: `3px solid ${C.ink}`}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 * bar}%`, background: `repeating-linear-gradient(45deg, ${C.ink} 0 3px, transparent 3px 9px)`}} />
                <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: `${16.7 * bar}%`, background: `repeating-linear-gradient(45deg, ${C.red} 0 3px, transparent 3px 7px)`}} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: TYPE, fontSize: 30, color: C.ink, marginTop: 10, paddingLeft: '44%', paddingRight: '28%'}}>
                <span>½</span>
                <span style={{color: C.red}}>⅔</span>
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.red, marginTop: 30, opacity: prog(f, outside, 10)}}>Between ½ and ⅔</div>
              <div style={{marginTop: 20}}>
                <Lines n={5} w={640} seed="abr" />
              </div>
              <div style={{position: 'absolute', left: 54, bottom: 40, fontFamily: OLD_I, fontSize: 22, color: C.faded}}>Source: uscurrency.gov (Federal Reserve)</div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 9 · "At least half of America's cash isn't even in America." */
export const C2b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const half = useCue('at least half', 0.3);
  const pie = prog(f, half, 24, out);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: d, x: 0, y: 0, s: 1.08},
  ]);
  const a = pie * 0.56 * Math.PI * 2;
  const R = 230;
  const x = Math.sin(a) * R;
  const y = -Math.cos(a) * R;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={{position: 'relative', width: 1400, height: 720}}>
            <Sheet w={1400} h={720} id="half" fold={false} pad="40px 60px">
              <div style={{display: 'flex', alignItems: 'center', gap: 60, height: '100%'}}>
                <svg width="520" height="520" viewBox="-260 -260 520 520">
                  <defs>
                    <pattern id="hh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="9" stroke={C.red} strokeWidth="3.5" />
                    </pattern>
                  </defs>
                  <circle r={R} fill={C.paper2} stroke={C.ink} strokeWidth="6" />
                  {pie > 0 ? <path d={`M0 0 L0 ${-R} A ${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y} Z`} fill="url(#hh)" stroke={C.red} strokeWidth="5" /> : null}
                  <text x="0" y="22" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="96" fill={C.ink}>
                    {Math.round(pie * 50)}%+
                  </text>
                </svg>
                <div>
                  <Press text="At least *half*" from={half} size={110} align="left" stagger={3} />
                  <div style={{fontFamily: OLD, fontSize: 52, color: C.ink, marginTop: 20, opacity: prog(f, half + 20, 12)}}>of America's cash isn't even in America.</div>
                  <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, marginTop: 20, opacity: prog(f, half + 30, 12)}}>BY VALUE · ESTIMATE</div>
                </div>
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** A bundle of notes seen from the side. */
const Bundle: React.FC<{value: string; n: number; w: number; id: string}> = ({value, n, w, id}) => (
  <div style={{position: 'relative', width: w, height: w * 0.42 + n * 7}}>
    {new Array(n).fill(0).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: (i % 2) * 3, top: (n - 1 - i) * 7}}>
        <Note$ value={value} w={w} id={`${id}${i}`} style={{boxShadow: '0 2px 3px rgba(0,0,0,0.35)'}} />
      </div>
    ))}
    <div style={{position: 'absolute', left: w * 0.44, top: 0, bottom: 0, width: w * 0.12, background: '#E9E0CC', boxShadow: '0 0 0 2px rgba(0,0,0,0.25)'}} />
  </div>
);

/** 10 · Same space, a hundred times the value. */
export const C2c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const big = useCue('you grab the biggest', 0.55);
  const today = useCue('today', 0.8);
  const l = useDrop(4, {x: -300, y: -900, r: -8});
  const r = useDrop(14, {x: 300, y: -900, r: 8});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.9},
    {f: big, x: 0, y: 0, s: 0.92},
    {f: today, x: -360, y: 0, s: 1.05},
    {f: d, x: -380, y: 0, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={60}>
          <div style={l.style}>
            <Bundle value="1" n={12} w={520} id="b1" />
            <div style={{fontFamily: TYPE, fontSize: 40, color: '#F2E8D2', textAlign: 'center', marginTop: 20}}>1,000 × $1</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: '#F2E8D2', textAlign: 'center'}}>$1,000</div>
          </div>
        </At>
        <At x={380} y={60}>
          <div style={r.style}>
            <Bundle value="100" n={12} w={520} id="b100" />
            <div style={{fontFamily: TYPE, fontSize: 40, color: '#F2D7A0', textAlign: 'center', marginTop: 20}}>1,000 × $100</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: '#F2C46D', textAlign: 'center'}}>$100,000</div>
          </div>
        </At>
        <At x={0} y={-330}>
          <div style={{background: C.paper, padding: '14px 40px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink, opacity: prog(f, 30, 10)}}>
            Same space. <span style={{color: C.red, fontStyle: 'italic'}}>100×</span> the value.
          </div>
        </At>
        <At x={380} y={-120} r={-10}>
          <Stamp text="Biggest bill: $100" at={today + 4} size={52} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 11 · Classified ads: the one works 9 to 5; the hundred is retired. */
export const C2d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const storage = useCue('its a storage bill', 0.2);
  const one = useCue('the one works', 0.35);
  const hund = useCue('the hundred is the retired', 0.65);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.82},
    {f: one, x: 360, y: 60, s: 1.08},
    {f: hund, x: -360, y: 60, s: 1.08},
    {f: d, x: -360, y: 40, s: 1.12},
  ]);
  const Ad: React.FC<{title: string; lines: string[]; at: number; children?: React.ReactNode}> = ({title, lines, at, children}) => (
    <div style={{border: `3px solid ${C.ink}`, padding: '26px 30px', width: 600, height: 520, boxSizing: 'border-box', position: 'relative', background: 'rgba(255,255,255,0.15)'}}>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 58, color: C.ink, borderBottom: `2px solid ${C.ink}`, paddingBottom: 10}}>{title}</div>
      <div style={{fontFamily: OLD, fontSize: 38, color: C.ink, lineHeight: 1.35, marginTop: 18}}>
        {lines.map((l, i) => (
          <div key={i}>
            <Typed text={l} from={at + i * 22} cps={1.6} caret={false} sound={i === 0} />
          </div>
        ))}
      </div>
      {children}
    </div>
  );
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-0.8}>
          <div style={{position: 'relative', width: 1500, height: 880}}>
            <Sheet w={1500} h={880} id="classifieds" pad="34px 54px">
              <div style={{textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink, borderBottom: `4px double ${C.ink}`, paddingBottom: 6}}>CLASSIFIEDS</div>
              <div style={{display: 'flex', gap: 60, marginTop: 34, justifyContent: 'center'}}>
                <Ad title="THE ONE" lines={['Works 9 to 5.', 'Passes from hand', 'to hand all day.', 'Never sits still.']} at={one}>
                  <div style={{position: 'absolute', right: 20, bottom: 30}}>
                    <Stamp text="Shopping bill" at={one + 50} size={42} r={-8} />
                  </div>
                </Ad>
                <Ad title="THE HUNDRED" lines={['Retired uncle.', 'Lives in a safe.', 'Never leaves', 'the house.']} at={hund}>
                  <div style={{position: 'absolute', right: 20, bottom: 30}}>
                    <Stamp text="Storage bill" at={Math.max(storage, hund + 50)} size={42} r={6} />
                  </div>
                </Ad>
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 12 · "Remember that. It's about to matter." → what is a bill made of? */
export const C2e: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const first = useCue('but first', 0.45);
  const lens = prog(f, first, 30, Easing.inOut(Easing.cubic));
  const lx = lerp(-300, 120, lens);
  const cam = useCam([
    {f: 0, x: 0, y: 40, s: 0.95},
    {f: d, x: -60, y: 20, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-380}>
          <div style={{fontFamily: TYPE, fontSize: 52, color: '#F2E8D2'}}>
            <Typed text="Remember that. It's about to matter." from={2} cps={1.8} />
          </div>
        </At>
        <At x={0} y={-40}>
          <div style={{position: 'relative', width: 1100, height: 465}}>
            <Note$ value="100" w={1100} id="mac" />
            {/* magnifier reveals the fibers */}
            <div style={{position: 'absolute', left: 550 + lx - 170, top: 232 - 170, width: 340, height: 340, borderRadius: '50%', overflow: 'hidden', border: `14px solid #3A2A1A`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', opacity: prog(f, first - 4, 8)}}>
              <svg width="340" height="340" viewBox="0 0 340 340" style={{background: '#E8DFC8'}}>
                {new Array(26).fill(0).map((_, i) => (
                  <path key={i} d={`M-20 ${i * 14} C 80 ${i * 14 - 20 + (i % 3) * 10}, 220 ${i * 14 + 26}, 360 ${i * 14 - 6}`} stroke="#B9AD92" strokeWidth="5" fill="none" />
                ))}
                <path d="M-10 110 C 90 60, 220 170, 350 100" stroke={C.red} strokeWidth="4" fill="none" />
                <path d="M-10 240 C 120 270, 230 190, 350 230" stroke="#3B5BA8" strokeWidth="4" fill="none" />
              </svg>
            </div>
            <div style={{position: 'absolute', left: 550 + lx + 120, top: 232 + 130, width: 40, height: 200, background: '#3A2A1A', transform: 'rotate(-40deg)', transformOrigin: 'top', borderRadius: 10, opacity: prog(f, first - 4, 8)}} />
          </div>
        </At>
        <At x={0} y={290}>
          {f >= first + 6 ? <Press text="What is a bill actually *made* *of?*" from={first + 6} size={64} stagger={2} /> : null}
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 3: Your money isn't paper ===================== */

/** 13 · Dictionary entry, "paper" struck out. */
export const C3a: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const not = useCue('its not paper', 0.4);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.1},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-1}>
          <div style={{position: 'relative', width: 1300, height: 560}}>
            <Sheet w={1300} h={560} id="dict" fold={false} tone="#EFE8D4" pad="50px 70px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.ink, position: 'relative', display: 'inline-block'}}>
                <span style={{position: 'relative'}}>
                  pa·per
                  <Pencil w={360} h={60} t={prog(f, not, 8)} style={{left: -10, top: 30}} d="M10 30 C 120 20, 240 40, 350 24" sw={10} />
                </span>{' '}
                money
              </div>
              <div style={{fontFamily: OLD_I, fontSize: 40, color: C.faded}}>noun</div>
              <div style={{fontFamily: OLD, fontSize: 44, color: C.ink, marginTop: 20, lineHeight: 1.3}}>Banknotes; currency printed on... well, about that.</div>
              <div style={{position: 'absolute', right: 60, bottom: 50}}>
                <Stamp text="Not paper" at={not + 4} size={80} r={-10} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 14 · 75% cotton, 25% linen; more like jeans than a notebook. */
export const C3b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pct = useCue('75 percent', 0.05);
  const jeans = useCue('your dollar has', 0.4);
  const mixed = useCue('mixed in are', 0.72);
  const pie = prog(f, pct + 6, 30, out);
  const cam = useCam([
    {f: 0, x: 420, y: 0, s: 1.0},
    {f: jeans, x: 420, y: 0, s: 1.0},
    {f: jeans + 24, x: -300, y: 0, s: 0.95},
    {f: mixed, x: -300, y: 0, s: 0.95},
    {f: mixed + 24, x: -360, y: 200, s: 1.25},
    {f: d, x: -380, y: 200, s: 1.3},
  ]);
  const a = pie * 0.75 * Math.PI * 2;
  const R = 200;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-420} y={0} r={-1}>
          <div style={{position: 'relative', width: 820, height: 860}}>
            <Sheet w={820} h={860} id="fibre" fold={false} pad="40px 50px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink}}>What a U.S. bill is made of</div>
              <svg width="480" height="480" viewBox="-240 -240 480 480" style={{display: 'block', margin: '30px auto 0'}}>
                <circle r={R} fill="#B9B3A3" stroke={C.ink} strokeWidth="5" />
                {pie > 0 ? <path d={`M0 0 L0 ${-R} A ${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * R} ${-Math.cos(a) * R} Z`} fill={C.paper} stroke={C.ink} strokeWidth="5" /> : null}
                <text x="70" y="40" fontFamily={DISPLAY} fontWeight={900} fontSize="62" fill={C.ink} opacity={pie}>
                  75%
                </text>
                <text x="-150" y="-60" fontFamily={DISPLAY} fontWeight={900} fontSize="48" fill={C.ink} opacity={pie}>
                  25%
                </text>
              </svg>
              <div style={{display: 'flex', justifyContent: 'center', gap: 60, fontFamily: TYPE, fontSize: 36, color: C.ink, opacity: pie}}>
                <span>■ COTTON</span>
                <span style={{color: C.faded}}>■ LINEN</span>
              </div>
              {/* fibers under a lens */}
              <div style={{position: 'absolute', left: 40, bottom: 40, width: 300, height: 140, opacity: prog(f, mixed, 10), border: `3px solid ${C.ink}`, background: '#ECE4CF', overflow: 'hidden'}}>
                <svg width="300" height="140">
                  {new Array(12).fill(0).map((_, i) => (
                    <path key={i} d={`M${-10 + i * 30} 0 C ${30 + i * 25} 50, ${i * 20} 90, ${40 + i * 24} 140`} stroke={i % 2 ? C.red : '#3B5BA8'} strokeWidth="3" fill="none" />
                  ))}
                </svg>
              </div>
              <div style={{position: 'absolute', left: 360, bottom: 70}}>
                <Note text="tiny red & blue fibers" at={mixed + 10} size={48} r={-3} />
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={-180} r={3}>
          <div style={useDrop(jeans, {x: 400, y: -800, r: 10}).style}>
            <Photo w={420} h={260} caption="your jeans">
              <div style={{width: '100%', height: '100%', background: '#4A5B78', backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0 2px, transparent 2px 6px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.2) 0 2px, transparent 2px 7px)'}} />
            </Photo>
          </div>
        </At>
        <At x={420} y={240} r={-3}>
          <div style={useDrop(jeans + 14, {x: 400, y: 900, r: -10}).style}>
            <Photo w={420} h={240} caption="not your notebook">
              <div style={{width: '100%', height: '100%', background: '#F2F0E8', backgroundImage: 'linear-gradient(rgba(70,110,170,0.4) 2px, transparent 2px)', backgroundSize: '100% 28px'}} />
            </Photo>
          </div>
        </At>
        <At x={650} y={20} r={-12}>
          <Stamp text="Closer match" at={jeans + 40} size={40} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 15 · Fold it ~4,000 times to tear it. */
export const C3c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tear = useCue('to tear a bill', 0.15);
  const please = useCue('please do not', 0.7);
  const fold = Math.sin(f / 4);
  const count = Math.round(interpolate(f, [tear + 10, please], [0, 4000], {...cl, easing: Easing.in(Easing.quad)}));
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 1.0},
    {f: d, x: 0, y: 0, s: 1.08},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-380} y={-20} s={1.5}>
          <div style={{perspective: 1400}}>
            <div style={{display: 'flex'}}>
              <div style={{width: 300, height: 300, overflow: 'hidden'}}>
                <Note$ value="1" w={600} id="fold1" style={{boxShadow: 'none', height: 254, marginTop: 23}} />
              </div>
              <div style={{width: 300, height: 300, overflow: 'hidden', transformOrigin: 'left center', transform: `rotateY(${(fold * 0.5 + 0.5) * 170}deg)`, filter: `brightness(${1 - Math.abs(fold) * 0.3})`}}>
                <Note$ value="1" w={600} id="fold2" style={{boxShadow: 'none', height: 254, marginTop: 23, marginLeft: -300}} />
              </div>
            </div>
          </div>
        </At>
        <At x={420} y={-60}>
          <div style={{background: C.paper, padding: '30px 50px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', textAlign: 'center', width: 560}}>
            <div style={{fontFamily: TYPE, fontSize: 32, color: C.faded}}>FOLDS UNTIL IT TEARS</div>
            <div style={{fontFamily: TYPE, fontSize: 150, color: C.red, lineHeight: 1.1}}>{count.toLocaleString('en-US')}</div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded}}>(about 4,000, back and forth)</div>
          </div>
        </At>
        <At x={0} y={330} r={-4}>
          <Stamp text="Please do not test this with a hundred" at={please} size={46} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 16 · One gram each: a pound of ones vs a pound of hundreds. */
export const C3d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const same = useCue('a one and a hundred', 0.2);
  const means = useCue('that means 454', 0.38);
  const ones = useCue('a pound of ones', 0.55);
  const hund = useCue('a pound of hundreds', 0.7);
  const gym = useCue('same workout', 0.85);
  const tilt = interpolate(f, [0, 20, same, same + 20], [0, 8, 8, 0], {...cl, easing: Easing.inOut(Easing.quad)}) + Math.sin(f / 10) * 0.6;
  const cam = useCam([
    {f: 0, x: 360, y: 0, s: 1.0},
    {f: means, x: 360, y: 0, s: 1.0},
    {f: means + 24, x: -360, y: 0, s: 1.0},
    {f: gym, x: -360, y: 0, s: 1.0},
    {f: gym + 20, x: 0, y: 0, s: 0.82},
    {f: d, x: 0, y: 0, s: 0.86},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        {/* balance scale */}
        <At x={-380} y={20}>
          <svg width="760" height="620" viewBox="-380 -300 760 620" style={{overflow: 'visible'}}>
            <path d="M-120 300 L120 300 L40 260 L-40 260 Z" fill="#6B5233" stroke={C.ink} strokeWidth="4" />
            <rect x="-14" y="-200" width="28" height="460" fill="#8A6A3E" stroke={C.ink} strokeWidth="4" />
            <circle cx="0" cy="-210" r="22" fill="#B08A4E" stroke={C.ink} strokeWidth="4" />
            <g transform={`rotate(${tilt} 0 -200)`}>
              <rect x="-320" y="-208" width="640" height="16" rx="8" fill="#B08A4E" stroke={C.ink} strokeWidth="4" />
              {[-1, 1].map((s) => (
                <g key={s} transform={`translate(${300 * s} -200) rotate(${-tilt})`}>
                  <line x1="-90" y1="160" x2="0" y2="0" stroke={C.ink} strokeWidth="3" />
                  <line x1="90" y1="160" x2="0" y2="0" stroke={C.ink} strokeWidth="3" />
                  <path d="M-120 160 Q 0 230 120 160 Z" fill="#B08A4E" stroke={C.ink} strokeWidth="4" />
                </g>
              ))}
            </g>
          </svg>
          {[-1, 1].map((s) => (
            <div key={s} style={{position: 'absolute', left: 380 + 300 * s - 100, top: 300 - 200 + 100 - Math.sin((tilt * Math.PI) / 180) * 300 * s, transform: 'rotate(-4deg)'}}>
              <Note$ value={s < 0 ? '1' : '100'} w={200} id={`sc${s}`} />
              <div style={{textAlign: 'center', fontFamily: TYPE, fontSize: 30, color: '#F2E8D2', marginTop: 6}}>1 gram</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 0, right: 0, top: -40, textAlign: 'center'}}>
            <Note text="exactly the same!" at={same + 10} size={52} color="#F2B8A0" />
          </div>
        </At>
        {/* ledger */}
        <At x={420} y={0} r={1.5}>
          <div style={{position: 'relative', width: 760, height: 780}}>
            <Sheet w={760} h={780} id="pound" tone="#F3EEDC" fold={false} pad="40px 54px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink}}>1 lb of cash</div>
              <div style={{fontFamily: TYPE, fontSize: 46, color: C.ink, marginTop: 20}}>
                <Typed text="454 bills = 1 pound" from={means} cps={1.6} />
              </div>
              <div style={{borderTop: `2px dashed ${C.faded}`, margin: '30px 0'}} />
              <div style={{fontFamily: TYPE, fontSize: 40, color: C.faded}}>
                <Typed text="1 lb of ones" from={ones} cps={1.6} caret={false} />
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.ink, opacity: prog(f, ones + 10, 8)}}>${roll(f, ones + 10, 20, 454, 0)}</div>
              <div style={{fontFamily: TYPE, fontSize: 40, color: C.faded, marginTop: 20}}>
                <Typed text="1 lb of hundreds" from={hund} cps={1.6} caret={false} />
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.red, opacity: prog(f, hund + 10, 8)}}>${Number(roll(f, hund + 10, 30, 45400, 0)).toLocaleString('en-US')}</div>
              <div style={{position: 'absolute', left: 54, bottom: 40}}>
                <Note text="same workout, very different gym bag" at={gym} size={44} r={-2} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 17 · Stack every hundred: past the Space Station. */
export const C3e: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const mile = useCue('a stack of bills one mile', 0.12);
  const stack = useCue('so if you stacked', 0.38);
  const iss = useCue('the international space', 0.62);
  const blow = useCue('your stack of franklins', 0.82);
  // a tall diagram: y = -miles * k (0 at the ground)
  const k = 2.2;
  const tower = interpolate(f, [stack + 10, iss - 10, blow, blow + 40], [0, 600, 600, 1372], {...cl, easing: Easing.inOut(Easing.cubic)});
  const camY = interpolate(f, [0, stack, stack + 40, iss, iss + 30, blow, blow + 50, d], [300, 300, 600, 900, 750, 750, 2500, 2600], {...cl, easing: Easing.inOut(Easing.cubic)});
  const sc = interpolate(f, [0, stack, stack + 40, blow, blow + 50], [1.1, 1.1, 0.75, 0.75, 0.55], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={`scale(${sc}) translate(0px, ${camY - 1200}px)`}>
        <div style={{position: 'absolute', left: -800, top: -2400 + 1200 - 1200, width: 1600, height: 3600}}>
          <Sheet w={1600} h={3600} id="tower" tone="#E6E1CF" fold={false} pad="0">
            <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(60,110,90,0.2) 2px, transparent 2px)', backgroundSize: '100% 110px'}} />
            {/* altitude marks every 250 mi */}
            {[0, 250, 500, 750, 1000, 1250, 1500].map((m) => (
              <div key={m} style={{position: 'absolute', left: 30, top: 3400 - m * k - 20, fontFamily: TYPE, fontSize: 36, color: C.faded}}>
                {m.toLocaleString('en-US')} mi
              </div>
            ))}
            {/* ground */}
            <div style={{position: 'absolute', left: 0, right: 0, top: 3400, height: 200, background: '#9C8A66', borderTop: `5px solid ${C.ink}`}} />
            {/* one-mile stack (tiny) */}
            <div style={{position: 'absolute', left: 300, top: 3400 - 60, width: 70, height: 60, background: `repeating-linear-gradient(0deg, ${C.green} 0 4px, #CFC6A8 4px 6px)`, border: `2px solid ${C.ink}`, opacity: prog(f, mile, 10)}} />
            <div style={{position: 'absolute', left: 390, top: 3400 - 120, opacity: prog(f, mile + 10, 10), fontFamily: HAND, fontSize: 50, color: C.red, whiteSpace: 'nowrap'}}>1 mile = 14.5 million bills</div>
            {/* the tower of hundreds */}
            <div style={{position: 'absolute', left: 700, top: 3400 - tower * k, width: 160, height: tower * k, background: `repeating-linear-gradient(0deg, ${C.green} 0 6px, #CFC6A8 6px 9px)`, border: `3px solid ${C.ink}`, borderBottom: 'none'}} />
            <div style={{position: 'absolute', left: 880, top: 3400 - tower * k - 10, fontFamily: TYPE, fontSize: 44, color: C.red, whiteSpace: 'nowrap', opacity: tower > 20 ? 1 : 0}}>{Math.round(tower).toLocaleString('en-US')} mi of $100 bills</div>
            {/* ISS at 250 miles */}
            <div style={{position: 'absolute', left: 980, top: 3400 - 250 * k - 40, opacity: prog(f, iss, 12)}}>
              <svg width="260" height="90" viewBox="0 0 260 90">
                <rect x="0" y="30" width="90" height="30" fill={C.ink} />
                <rect x="170" y="30" width="90" height="30" fill={C.ink} />
                <rect x="90" y="40" width="80" height="10" fill={C.ink} />
                <rect x="110" y="20" width="40" height="50" rx="8" fill={C.faded} stroke={C.ink} strokeWidth="4" />
                {new Array(6).fill(0).map((_, i) => (
                  <line key={i} x1={i * 15 + 7} y1="30" x2={i * 15 + 7} y2="60" stroke={C.paper} strokeWidth="2" />
                ))}
              </svg>
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.ink, whiteSpace: 'nowrap'}}>Space Station · ~250 mi</div>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 3400 - 250 * k + 30, borderTop: `3px dashed ${C.faded}`, opacity: prog(f, iss, 12)}} />
            <div style={{position: 'absolute', left: 1000, top: 3400 - 1372 * k + 80}}>
              <Stamp text="Right past it" at={blow + 40} size={64} r={-8} />
            </div>
          </Sheet>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};

/** 18 · 22,000 tons: a cargo ship, not a wallet. */
export const C3f: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ship = useCue('thats a cargo ship', 0.7);
  const bob = Math.sin(f / 14) * 6;
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.95},
    {f: d, x: 0, y: 0, s: 1.06},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-0.6}>
          <div style={{position: 'relative', width: 1500, height: 860}}>
            <Sheet w={1500} h={860} id="ship" fold={false} pad="40px 60px">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.red}}>~{Number(roll(f, 6, 40, 22000, 0)).toLocaleString('en-US')} tons</div>
                <div style={{fontFamily: OLD_I, fontSize: 34, color: C.faded}}>every $100 bill in circulation</div>
              </div>
              <svg width="1380" height="560" viewBox="0 0 1380 560" style={{marginTop: 10}}>
                {/* sea */}
                {new Array(6).fill(0).map((_, i) => (
                  <path key={i} d={`M0 ${430 + i * 22} ${new Array(24).fill(0).map((__, k) => `q 30 ${k % 2 ? 10 : -10} 60 0`).join(' ')}`} transform={`translate(${((f * 1.5 + i * 25) % 60) - 60} 0)`} stroke={C.ink} strokeOpacity={0.5 - i * 0.06} strokeWidth="3" fill="none" />
                ))}
                <g transform={`translate(240 ${130 + bob}) rotate(${bob * 0.15} 450 280)`}>
                  {/* containers */}
                  {new Array(4).fill(0).map((_, r) =>
                    new Array(9).fill(0).map((__, c) => {
                      const show = f > 20 + (r * 9 + c) * 1.2;
                      return show ? <rect key={`${r}${c}`} x={140 + c * 70} y={170 - r * 40} width="64" height="36" fill={(r + c) % 3 === 0 ? C.red : (r + c) % 3 === 1 ? '#6B6152' : '#9C8F73'} stroke={C.ink} strokeWidth="3" /> : null;
                    }),
                  )}
                  <path d="M60 210 L900 210 L840 320 L120 320 Z" fill="#3A322A" stroke={C.ink} strokeWidth="5" />
                  <rect x="770" y="110" width="80" height="100" fill="#E2D5B6" stroke={C.ink} strokeWidth="5" />
                  <text x="470" y="282" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="46" fill={C.paper}>
                    S.S. FRANKLIN
                  </text>
                </g>
              </svg>
              <div style={{position: 'absolute', right: 60, top: 170}}>
                <Stamp text="Not a wallet" at={ship - 30} size={56} r={8} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

export const _u2 = [Halftone, Lines, Pencil];
