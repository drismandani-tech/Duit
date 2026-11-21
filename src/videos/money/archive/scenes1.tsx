import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Desk} from './frame';
import {At, C, DISPLAY, Halftone, HAND, Lines, Note, Note$, OLD, OLD_I, Pencil, Photo, Press, Sheet, Stage, Stamp, TYPE, Typed, cl, lerp, out, prog, roll, useCam, useCue, useDrop} from './kit';

export type SP = {d: number};

/* ===================== HOOK ===================== */

/** 0 · "There are more hundred-dollar bills out there than one-dollar bills." */
export const A0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const again = useCue('read that again', 0.35);
  const never = useCue('the bill you almost', 0.58);
  const spin = prog(f, 0, 24, Easing.out(Easing.cubic));
  const bars = prog(f, 40, 40, out);
  const under = prog(f, again + 6, 18);
  const circle = prog(f, never + 30, 22);
  const cam = useCam([
    {f: 24, x: 0, y: 330, s: 0.78},
    {f: again, x: 0, y: 300, s: 0.86},
    {f: again + 30, x: 0, y: 360, s: 1.0},
    {f: never + 10, x: -120, y: -230, s: 0.86},
    {f: d, x: -150, y: -300, s: 0.98},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <div style={{position: 'absolute', left: -750, top: -1000, transform: `scale(${lerp(0.05, 1, spin)}) rotate(${lerp(-720, -1.5, spin)}deg)`}}>
          <Sheet w={1500} h={2000} id="front0">
            <div style={{textAlign: 'center', borderBottom: `4px double ${C.ink}`, paddingBottom: 18}}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1}}>The Wallet Gazette</div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: OLD, fontSize: 26, color: C.faded, marginTop: 14, borderTop: `2px solid ${C.ink}`, paddingTop: 10}}>
                <span>VOL. I · NO. 1</span>
                <span>FEDERAL RESERVE FIGURES, END OF 2025</span>
                <span>PRICE: ONE PENNY*</span>
              </div>
            </div>
            <div style={{position: 'relative', textAlign: 'center', marginTop: 40}}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 132, lineHeight: 0.98, color: C.ink, textTransform: 'uppercase'}}>
                Hundreds
                <br />
                Outnumber Ones
              </div>
              <Pencil w={1100} h={40} t={under} style={{left: 140, top: 268}} d="M10 20 C 300 6, 700 34, 1090 14" />
              <div style={{fontFamily: OLD_I, fontSize: 40, color: C.faded, marginTop: 22}}>The bill you almost never touch is the one America has the most of.</div>
            </div>
            <div style={{display: 'flex', gap: 50, marginTop: 50, borderTop: `2px solid ${C.ink}`, paddingTop: 34}}>
              <div style={{width: 380}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 34, color: C.ink, marginBottom: 14}}>Franklin Pulls Ahead</div>
                <Lines n={22} w={380} seed="c1" />
              </div>
              <div style={{flex: 1, border: `2px solid ${C.ink}`, padding: 28, position: 'relative'}}>
                <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 30, color: C.ink, textAlign: 'center', letterSpacing: '0.08em'}}>NOTES IN CIRCULATION</div>
                <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 90, height: 420, marginTop: 20, borderBottom: `3px solid ${C.ink}`}}>
                  {[
                    {v: 19.9, l: '$100'},
                    {v: 15.2, l: '$1'},
                  ].map((b, i) => (
                    <div key={i} style={{textAlign: 'center', position: 'relative'}}>
                      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: i === 0 ? C.red : C.ink}}>{(b.v * bars).toFixed(1)}B</div>
                      <div style={{width: 170, height: (b.v / 19.9) * 300 * bars, border: `3px solid ${C.ink}`, borderBottom: 'none', background: `repeating-linear-gradient(45deg, ${C.ink} 0 3px, transparent 3px ${i === 0 ? 9 : 14}px)`}} />
                      {i === 0 ? <Pencil w={280} h={170} t={circle} style={{left: -55, top: -40}} d="M40 90 C 20 20, 250 0, 260 70 C 270 140, 80 160, 30 110 C 10 80, 60 40, 120 30" /> : null}
                    </div>
                  ))}
                </div>
                <div style={{display: 'flex', justifyContent: 'center', gap: 90, marginTop: 12}}>
                  {['$100 NOTES', '$1 NOTES'].map((l) => (
                    <div key={l} style={{width: 170, textAlign: 'center', fontFamily: TYPE, fontSize: 24, color: C.ink}}>
                      {l}
                    </div>
                  ))}
                </div>
                <div style={{fontFamily: OLD_I, fontSize: 22, color: C.faded, marginTop: 16, textAlign: 'center'}}>Source: Federal Reserve, end of 2025</div>
              </div>
            </div>
            <div style={{display: 'flex', gap: 50, marginTop: 50}}>
              <div style={{width: 700}}>
                <div style={{position: 'relative'}}>
                  <Note$ value="100" w={700} id="a0n" />
                  <Halftone o={0.18} />
                </div>
                <div style={{fontFamily: OLD_I, fontSize: 24, color: C.faded, marginTop: 10}}>Illustration. The rarely-seen hundred, in its natural habitat: a safe.</div>
              </div>
              <Lines n={14} w={530} seed="c3" />
            </div>
          </Sheet>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};

/** 1 · Teaser: the case file with four exhibits. */
const FILES = [
  {tag: 'EXHIBIT A', title: 'Not really paper.', note: '75% cotton, 25% linen', x: -470, y: -230, r: -2.5, cue: 'your cash'},
  {tag: 'EXHIBIT B', title: 'Has a life expectancy.', note: 'some die younger than others', x: 470, y: -250, r: 2, cue: 'every bill has'},
  {tag: 'EXHIBIT C', title: 'Illegal to own.', note: 'the $100,000 note', x: -460, y: 290, r: 1.5, cue: 'there was once'},
  {tag: 'EXHIBIT D', title: 'Cost 4x its value.', note: 'retired, 2025', x: 480, y: 270, r: -2, cue: 'and the us'},
];

const ExhibitArt: React.FC<{i: number; from: number}> = ({i, from}) => {
  const f = useCurrentFrame();
  if (i === 0)
    return (
      <svg width="300" height="200" viewBox="0 0 300 200">
        {new Array(20).fill(0).map((_, k) => (
          <line key={k} x1="0" x2="300" y1={k * 10 + 5} y2={k * 10 + 5} stroke={C.ink} strokeWidth={k % 2 ? 2 : 4} opacity="0.7" />
        ))}
        {new Array(30).fill(0).map((_, k) => (
          <line key={`v${k}`} x1={k * 10 + 5} x2={k * 10 + 5} y1="0" y2="200" stroke={C.paper} strokeWidth="3" strokeDasharray="6 4" opacity="0.8" />
        ))}
        <path d="M0 70 C 100 30, 180 120, 300 60" stroke={C.red} strokeWidth="4" fill="none" />
      </svg>
    );
  if (i === 1) {
    const ang = (f - from) * 4;
    return (
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="86" fill={C.paper} stroke={C.ink} strokeWidth="5" />
        {new Array(12).fill(0).map((_, k) => (
          <line key={k} x1="100" y1="22" x2="100" y2="36" stroke={C.ink} strokeWidth="4" transform={`rotate(${k * 30} 100 100)`} />
        ))}
        <line x1="100" y1="100" x2="100" y2="40" stroke={C.ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${ang} 100 100)`} />
        <line x1="100" y1="100" x2="100" y2="60" stroke={C.red} strokeWidth="6" strokeLinecap="round" transform={`rotate(${ang / 12} 100 100)`} />
      </svg>
    );
  }
  if (i === 2) return <Note$ value="100,000" w={330} id="a1g" tone="gold" />;
  return <Penny size={200} />;
};

export const Penny: React.FC<{size: number; label?: string}> = ({size, label = '1¢'}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{filter: 'grayscale(1) sepia(0.6) contrast(1.1)'}}>
    <circle cx="100" cy="100" r="92" fill="#B56A35" stroke="#4A2410" strokeWidth="5" />
    <circle cx="100" cy="100" r="76" fill="none" stroke="#4A2410" strokeWidth="2" strokeDasharray="3 5" />
    <text x="100" y="124" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="66" fill="#4A2410">
      {label}
    </text>
  </svg>
);

export const A1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cues = [useCue(FILES[0].cue, 0.17), useCue(FILES[1].cue, 0.27), useCue(FILES[2].cue, 0.48), useCue(FILES[3].cue, 0.7)];
  const k = (i: number) => FILES[i];
  const keys = [{f: 0, x: 0, y: 0, s: 0.6}, {f: cues[0] - 6, x: 0, y: 0, s: 0.64}];
  cues.forEach((c, i) => {
    keys.push({f: c + 16, x: -k(i).x * 0.6, y: -k(i).y * 0.6, s: 0.92});
    keys.push({f: (cues[i + 1] ?? d) - 4, x: -k(i).x * 0.62, y: -k(i).y * 0.62, s: 0.95});
  });
  const cam = useCam(keys);
  const active = cues.reduce((a, c, i) => (f >= c - 6 ? i : a), -1);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <div style={{position: 'absolute', left: -1100, top: -720, width: 2200, height: 1440, background: C.manila, borderRadius: 18, boxShadow: '0 40px 140px rgba(0,0,0,0.7)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 80, top: 50, fontFamily: TYPE, fontSize: 54, color: C.ink, opacity: 0.85}}>
            <Typed text="CASE FILE: THE CONTENTS OF YOUR WALLET" from={4} cps={2.2} />
          </div>
          <div style={{position: 'absolute', right: 80, top: 40}}>
            <Stamp text="Classified... ish" at={20} size={58} r={4} />
          </div>
        </div>
        {FILES.map((c, i) => {
          const from = cues[i];
          const t = prog(f, from - 6, 14, out);
          const on = active === i;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x,
                top: c.y,
                width: 820,
                height: 470,
                transform: `translate(-50%,-50%) rotate(${c.r}deg) translateY(${lerp(-90, 0, t)}px) scale(${lerp(1.1, 1, t)})`,
                opacity: t,
                background: C.paper,
                boxShadow: on ? '0 30px 80px rgba(0,0,0,0.55)' : '0 14px 40px rgba(0,0,0,0.35)',
                padding: '34px 44px',
                boxSizing: 'border-box',
                display: 'flex',
                gap: 34,
                alignItems: 'center',
              }}
            >
              <div style={{position: 'absolute', left: 0, right: 0, top: 92, height: 2, background: C.red, opacity: 0.35}} />
              <div style={{position: 'absolute', top: 30, left: 44, fontFamily: TYPE, fontSize: 32, color: C.red}}>{c.tag}</div>
              <div style={{marginTop: 60, width: 330, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.paper2, border: `2px solid ${C.faded}`, overflow: 'hidden'}}>
                <ExhibitArt i={i} from={from} />
              </div>
              <div style={{marginTop: 60, flex: 1}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, lineHeight: 1.02, color: C.ink}}>
                  <Typed text={c.title} from={from + 4} cps={1.4} />
                </div>
                <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, marginTop: 20}}>
                  <Typed text={c.note} from={from + 30} cps={1.6} />
                </div>
              </div>
              {i === 2 ? (
                <div style={{position: 'absolute', right: 30, bottom: 30}}>
                  <Stamp text="Not for you" at={from + 70} size={40} r={-12} />
                </div>
              ) : null}
            </div>
          );
        })}
      </Stage>
    </AbsoluteFill>
  );
};

/** 2 · "So let's open the wallet." — title card. */
export const A2: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 60], [1, 1.12], cl);
  return (
    <AbsoluteFill>
      <Desk />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${z})`}}>
        <div style={{position: 'relative', width: 1500, height: 760}}>
          <Sheet w={1500} h={760} id="title" fold={false}>
            <div style={{border: `6px double ${C.ink}`, height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.2em'}}>THE WALLET GAZETTE PRESENTS</div>
              <Press text="Weird Truths About" from={2} size={110} stagger={2} />
              <Press text="the Money in Your *Wallet*" from={8} size={110} stagger={2} />
            </div>
          </Sheet>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 1 ===================== */

const Row: React.FC<{label: string; value: string; at: number; color?: string; children?: React.ReactNode}> = ({label, value, at, color = C.ink, children}) => {
  const f = useCurrentFrame();
  if (f < at) return <div style={{height: 120}} />;
  return (
    <div style={{display: 'flex', alignItems: 'baseline', gap: 20, height: 120, position: 'relative', borderBottom: `2px solid rgba(28,24,20,0.25)`}}>
      <div style={{fontFamily: TYPE, fontSize: 52, color: C.ink, width: 420}}>
        <Typed text={label} from={at} cps={1.6} />
      </div>
      <div style={{flex: 1, borderBottom: `3px dotted ${C.faded}`, marginBottom: 14, opacity: prog(f, at + 10, 10)}} />
      <div style={{fontFamily: TYPE, fontSize: 64, color}}>
        <Typed text={value} from={at + 14} cps={1.4} caret={false} />
      </div>
      {children}
    </div>
  );
};

/** 3 · The Fed's ledger. */
export const C1a: React.FC<SP> = ({d}) => {
  const solid = useCue('solid number', 0.4);
  const but = useCue('but there were', 0.55);
  const cam = useCam([
    {f: 0, x: 0, y: 40, s: 0.86, r: -1},
    {f: but, x: 0, y: 10, s: 0.92, r: -0.5},
    {f: d, x: 0, y: -60, s: 1.02, r: 0},
  ]);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={-1.5}>
          <div style={{position: 'relative', width: 1500, height: 900}}>
            <Sheet w={1500} h={900} id="ledger" tone="#E9E3CF" fold={false} pad="60px 80px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(90,130,170,0.18) 2px, transparent 2px)', backgroundSize: '100% 60px', backgroundPosition: '0 28px'}} />
              <div style={{position: 'absolute', left: 150, top: 0, bottom: 0, width: 3, background: 'rgba(168,38,28,0.35)'}} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink}}>Currency in Circulation</div>
              <div style={{fontFamily: OLD_I, fontSize: 32, color: C.faded, marginBottom: 40}}>Federal Reserve · number of notes · end of 2025</div>
              <Row label="$1 notes" value="15,200,000,000" at={18} />
              <div style={{height: 60, position: 'relative'}}>
                <Note text="Solid number." at={solid} size={64} r={-3} color={C.faded} style={{position: 'absolute', right: 40, top: -10}} />
              </div>
              <Row label="$100 notes" value="19,900,000,000" at={but} color={C.red}>
                <Pencil w={620} h={150} t={prog(f, but + 40, 20)} style={{right: -50, top: -40}} d="M40 80 C 30 10, 590 0, 600 70 C 610 140, 60 150, 30 90 C 20 60, 80 30, 160 26" />
              </Row>
              <div style={{position: 'absolute', right: 60, bottom: 30}}>
                <Stamp text="More hundreds" at={but + 60} size={60} r={-8} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 4 · "That's not a typo." — a vintage fight poster. */
export const C1b: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const wash = useCue('washington crossed', 0.55);
  const fin = useCue('franklin crossed', 0.78);
  const drop = useDrop(0, {y: -1200, r: 6});
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.82},
    {f: wash, x: -280, y: 120, s: 1.05},
    {f: fin, x: 280, y: 120, s: 1.05},
    {f: d, x: 0, y: 0, s: 0.9},
  ]);
  const margin = prog(f, 30, 40, out);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0}>
          <div style={{position: 'relative', width: 1400, height: 1000, ...drop.style}}>
            <Sheet w={1400} h={1000} id="poster" tone="#EADCB8" fold={false} pad="40px 60px">
              <div style={{border: `8px solid ${C.ink}`, outline: `3px solid ${C.ink}`, outlineOffset: -18, height: '100%', boxSizing: 'border-box', padding: '30px 40px', textAlign: 'center'}}>
                <div style={{fontFamily: TYPE, fontSize: 30, letterSpacing: '0.3em', color: C.red}}>★ THE BOUT OF THE CENTURY ★</div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', marginTop: 24}}>
                  {[
                    {name: 'FRANKLIN', v: '100', n: '19.9 BILLION'},
                    {name: 'WASHINGTON', v: '1', n: '15.2 BILLION'},
                  ].map((p, i) => (
                    <div key={i} style={{width: 500}}>
                      <div style={{width: 300, height: 300, borderRadius: '50%', border: `6px solid ${C.ink}`, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.paper2, overflow: 'hidden'}}>
                        <Note$ value={p.v} w={380} id={`fp${i}`} tone={i ? 'worn' : 'green'} style={{transform: 'rotate(-12deg)'}} />
                      </div>
                      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 78, color: C.ink, marginTop: 16}}>{p.name}</div>
                      <div style={{fontFamily: TYPE, fontSize: 40, color: i ? C.faded : C.red}}>{p.n}</div>
                    </div>
                  ))}
                </div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 260, fontFamily: DISPLAY_IFallback, fontWeight: 900, fontSize: 120, color: C.red}}>vs</div>
                <div style={{marginTop: 30, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink, opacity: margin}}>FRANKLIN LEADS BY ~{roll(f, 30, 40, 4.7)} BILLION BILLS</div>
              </div>
            </Sheet>
            <div style={{position: 'absolute', right: 120, top: 330}}>
              <Note text="crossed the Delaware" at={wash} size={56} r={-6} />
            </div>
            <div style={{position: 'absolute', left: 60, top: 640}}>
              <Stamp text="Crossed the finish line" at={fin + 6} size={50} r={-8} />
            </div>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};
const DISPLAY_IFallback = DISPLAY;

/** 5 · The race since 2016 on graph paper. */
const YEARS: [number, number, number][] = [
  [2016, 11.7, 11.5],
  [2017, 12.1, 12.5],
  [2018, 12.4, 13.4],
  [2019, 12.7, 14.2],
  [2020, 13.1, 16.4],
  [2021, 14.0, 17.7],
  [2022, 14.3, 18.5],
  [2023, 14.5, 18.9],
  [2024, 14.9, 19.2],
  [2025, 15.2, 19.9],
];
export const C1c: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const back = useCue('back in 2016', 0.12);
  const then = useCue('then in 2017', 0.32);
  const from = useCue('from 2016 to 2025', 0.62);
  const ones = useCue('the ones grew', 0.85);
  const W = 1200;
  const H = 520;
  const n = YEARS.length - 1;
  const p = interpolate(f, [then - 10, from - 10], [0.08, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const X = (i: number) => (i / n) * W;
  const Y = (v: number) => H - ((v - 10) / 11) * H;
  const path = (k: 1 | 2) => YEARS.map((y, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(y[k])}`).join(' ');
  const cam = useCam([
    {f: 0, x: 380, y: 60, s: 1.15},
    {f: then, x: 260, y: 80, s: 1.1},
    {f: then + 60, x: 0, y: 0, s: 0.85},
    {f: from, x: 0, y: 0, s: 0.85},
    {f: d, x: -60, y: 40, s: 0.95},
  ]);
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={0} r={0.8}>
          <div style={{position: 'relative', width: 1560, height: 940}}>
            <Sheet w={1560} h={940} id="graph" tone="#E8E4D2" fold={false} pad="40px 60px">
              <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(60,110,90,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(60,110,90,0.22) 1px, transparent 1px)', backgroundSize: '30px 30px'}} />
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 58, color: C.ink}}>The Race, 2016–2025</div>
              <div style={{fontFamily: OLD_I, fontSize: 28, color: C.faded}}>Notes in circulation, billions · Federal Reserve</div>
              <svg width={W + 200} height={H + 120} style={{position: 'absolute', left: 120, top: 190, overflow: 'visible'}}>
                <defs>
                  <clipPath id="reveal">
                    <rect x="-20" y="-60" width={W * p + 40} height={H + 120} />
                  </clipPath>
                </defs>
                <line x1="0" y1={H} x2={W} y2={H} stroke={C.ink} strokeWidth="3" />
                {YEARS.map((y, i) => (
                  <text key={i} x={X(i)} y={H + 40} textAnchor="middle" fontFamily={TYPE} fontSize="24" fill={C.ink}>
                    {y[0]}
                  </text>
                ))}
                <g clipPath="url(#reveal)">
                  <path d={path(1)} stroke={C.faded} strokeWidth="6" fill="none" strokeDasharray="14 8" />
                  <path d={path(2)} stroke={C.red} strokeWidth="7" fill="none" />
                </g>
                {/* 2016 labels */}
                <g opacity={prog(f, back + 10, 12)}>
                  <circle cx={X(0)} cy={Y(11.7)} r="9" fill={C.faded} />
                  <circle cx={X(0)} cy={Y(11.5)} r="9" fill={C.red} />
                  <text x={X(0) + 20} y={Y(11.7) - 18} fontFamily={TYPE} fontSize="34" fill={C.faded}>
                    $1 · 11.7B
                  </text>
                  <text x={X(0) + 20} y={Y(11.5) + 44} fontFamily={TYPE} fontSize="34" fill={C.red}>
                    $100 · 11.5B
                  </text>
                </g>
                <text x={X(n) + 20} y={Y(19.9)} fontFamily={TYPE} fontSize="34" fill={C.red} opacity={prog(f, from - 10, 10)}>
                  19.9B
                </text>
                <text x={X(n) + 20} y={Y(15.2)} fontFamily={TYPE} fontSize="34" fill={C.faded} opacity={prog(f, from - 10, 10)}>
                  15.2B
                </text>
              </svg>
              <Pencil w={200} h={200} t={prog(f, then + 30, 18)} style={{left: 120 + X(1) - 100, top: 190 + Y(12.3) - 100}} d="M100 20 C 170 20, 185 120, 120 170 C 60 200, 10 130, 40 70 C 60 30, 120 20, 150 50" />
              <div style={{position: 'absolute', left: 120 + X(1) + 90, top: 190 + Y(12.3) + 40}}>
                <Note text="2017: the hundred takes the lead" at={then + 40} size={46} r={-3} />
              </div>
              <div style={{position: 'absolute', right: 80, top: 160, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-end'}}>
                <Stamp text="$100: +73%" at={from + 30} size={50} r={-4} />
                <Stamp text="$1: +30%" at={ones + 6} size={44} r={3} color={C.faded} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 6 · One in three is a hundred → almost two trillion dollars. */
export const C1d: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const one = useCue('roughly one in', 0.25);
  const math = useCue('do the math', 0.5);
  const cam = useCam([
    {f: 0, x: 300, y: 0, s: 0.9},
    {f: math, x: 300, y: 0, s: 0.95},
    {f: math + 30, x: -330, y: 0, s: 0.95},
    {f: d, x: -360, y: 0, s: 1.02},
  ]);
  const cols = 12;
  const rows = 8;
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={-330} y={0} r={-1}>
          <div style={{position: 'relative', width: 1000, height: 900}}>
            <Sheet w={1000} h={900} id="grid" fold={false} pad="40px 50px">
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>
                <Typed text="56.6 BILLION U.S. NOTES IN CIRCULATION" from={2} cps={2} />
              </div>
              <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10, marginTop: 30}}>
                {new Array(cols * rows).fill(0).map((_, i) => {
                  const lit = i % 3 === 0;
                  const t = prog(f, 6 + i * 0.6, 8, out);
                  const inked = lit && f >= one + 10 + (i / 3) * 0.6;
                  return <div key={i} style={{height: 64, border: `2px solid ${C.ink}`, background: inked ? C.red : 'transparent', opacity: t, transform: `scale(${lerp(0.4, 1, t)})`, backgroundImage: inked ? undefined : `repeating-linear-gradient(45deg, rgba(28,24,20,0.35) 0 2px, transparent 2px 8px)`}} />;
                })}
              </div>
              <div style={{marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 24}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.red, opacity: prog(f, one + 20, 10)}}>1 in 3</div>
                <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 52, color: C.ink, opacity: prog(f, one + 30, 10)}}>is a hundred.</div>
              </div>
            </Sheet>
          </div>
        </At>
        <At x={420} y={0} r={1.5}>
          <div style={{position: 'relative', width: 640, height: 760}}>
            <Sheet w={640} h={760} id="adding" tone="#F3EEDC" fold={false} pad="40px 50px">
              <div style={{fontFamily: TYPE, fontSize: 34, color: C.faded, borderBottom: `2px dashed ${C.faded}`, paddingBottom: 14}}>ADDING MACHINE TAPE</div>
              <div style={{fontFamily: TYPE, fontSize: 54, color: C.ink, lineHeight: 1.7, marginTop: 30, textAlign: 'right'}}>
                <div>
                  <Typed text="19,900,000,000" from={math} cps={2} caret={false} />
                </div>
                <div>
                  <Typed text="× $100" from={math + 12} cps={1.5} caret={false} />
                </div>
                <div style={{borderTop: `3px solid ${C.ink}`, marginTop: 10, color: C.red, fontSize: 64}}>
                  <Typed text="$1.99 TRILLION" from={math + 30} cps={1.2} />
                </div>
              </div>
              <div style={{position: 'absolute', left: 60, bottom: 60}}>
                <Note text="in hundreds alone!" at={math + 60} size={56} />
              </div>
            </Sheet>
          </div>
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

/** 7 · An honest look at a real wallet: evidence photos. */
export const C1e: React.FC<SP> = ({d}) => {
  const rec = useCue('two receipts', 0.35);
  const gym = useCue('a gym card', 0.45);
  const sad = useCue('one sad', 0.55);
  const where = useCue('so where are all', 0.75);
  const cam = useCam([
    {f: 0, x: 0, y: 0, s: 0.92},
    {f: rec, x: -480, y: -20, s: 1.05},
    {f: gym, x: 0, y: -60, s: 1.05},
    {f: sad, x: 480, y: -30, s: 1.1},
    {f: where, x: 0, y: 0, s: 0.86},
    {f: d, x: 0, y: -20, s: 0.9},
  ]);
  const f = useCurrentFrame();
  const r1 = useDrop(rec - 4, {x: 300, y: -900, r: 14});
  const g = useDrop(gym - 4, {y: -900, r: -10});
  const s = useDrop(sad - 4, {x: -300, y: -900, r: 10});
  return (
    <AbsoluteFill>
      <Desk />
      <Stage cam={cam}>
        <At x={0} y={-330}>
          <div style={{fontFamily: TYPE, fontSize: 44, color: '#F2E8D2', letterSpacing: '0.1em'}}>
            <Typed text="EVIDENCE: ONE ORDINARY WALLET" from={4} cps={2} />
          </div>
        </At>
        <At x={480} y={20} r={4} s={1.3}>
          <div style={r1.style}>
            <Photo w={300} h={380} caption="2 receipts">
              <div style={{display: 'flex', gap: 14}}>
                {[0, 1].map((k) => (
                  <div key={k} style={{width: 120, height: 300, background: '#F7F3EA', padding: 10, boxSizing: 'border-box', transform: `rotate(${k ? 6 : -4}deg)`, clipPath: 'polygon(0 0,100% 0,100% 96%,90% 100%,80% 96%,70% 100%,60% 96%,50% 100%,40% 96%,30% 100%,20% 96%,10% 100%,0 96%)'}}>
                    <Lines n={11} w={100} seed={`rc${k}`} gap={24} o={0.5} />
                  </div>
                ))}
              </div>
            </Photo>
          </div>
        </At>
        <At x={0} y={80} r={-3} s={1.3}>
          <div style={g.style}>
            <Photo w={340} h={260} caption="gym card (unused)">
              <div style={{width: 280, height: 176, borderRadius: 16, background: '#7A7368', color: '#F2E8D2', fontFamily: DISPLAY, fontWeight: 900, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>IRON GYM</div>
            </Photo>
          </div>
        </At>
        <At x={-480} y={30} r={-6} s={1.3}>
          <div style={s.style}>
            <Photo w={380} h={260} caption="one sad $5">
              <Note$ value="5" w={330} id="sad5" tone="worn" style={{transform: 'rotate(-8deg) scaleY(0.94)'}} />
            </Photo>
          </div>
        </At>
        <At x={0} y={360}>
          {f >= where ? (
            <div style={{background: C.paper, padding: '18px 50px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
              <Press text="So where are all the *hundreds?*" from={where} size={72} stagger={3} />
            </div>
          ) : null}
        </At>
        <At x={-150} y={-120} r={-10}>
          <Stamp text="No hundreds found" at={where - 20} size={46} />
        </At>
      </Stage>
    </AbsoluteFill>
  );
};

export const _u = [HAND, Halftone];
