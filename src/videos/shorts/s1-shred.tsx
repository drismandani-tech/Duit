/** Short 1 · Where Does Old Money Go to Die? */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Halftone, Lines, Note, Note$, OLD, OLD_I, Pencil, Press, Stamp, TYPE, Typed, cl, lerp, out, back, prog, roll} from '../money/archive/kit';
import {Bulb, CementBag, Scanner, Shredder, TomatoPlant} from './art';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/shred.json';

/** Bill cut into vertical strips; strips fall when t > 0. */
const StripBill: React.FC<{t: number; w: number; value?: string; id: string}> = ({t, w, value = '1', id}) => {
  const n = 12;
  const h = w * (220 / 520);
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      {new Array(n).fill(0).map((_, i) => {
        const fall = Math.max(0, t - random(`${id}d${i}`) * 0.25) * 1.3;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - ((i + 1) / n) * 100}% 0 ${(i / n) * 100}%)`, transform: `translateY(${fall * (500 + random(`${id}y${i}`) * 400)}px) rotate(${fall * (random(`${id}r${i}`) - 0.5) * 50}deg)`}}>
            <Note$ value={value} w={w} id={`${id}${i}`} tone="worn" />
          </div>
        );
      })}
    </div>
  );
};

/* 0 · "Your dollar bill has a retirement plan." */
const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.08);
  const land = prog(f, 0, 8, out);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-120} s={s * lerp(1.25, 1, land)} r={-1.5}>
        <Page w={940} h={1180} id="s1b0" pad="40px 46px">
          <Masthead left="VOL. I · NO. 2" right="MONEY SECTION" />
          <div style={{marginTop: 30}}>
            <Press text="DOLLAR BILL ANNOUNCES *RETIREMENT*" from={2} size={108} stagger={2} lh={0.95} />
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 34, color: C.faded, textAlign: 'center', marginTop: 18}}>Friends say it was “worn out” and “a little limp.”</div>
          <div style={{display: 'flex', gap: 30, marginTop: 34, alignItems: 'flex-start'}}>
            <div style={{position: 'relative', transform: `rotate(${-3 + Math.sin(f / 12) * 1.5}deg)`}}>
              <Note$ value="1" w={520} id="s1b0n" tone="worn" />
              <Halftone o={0.15} />
              <div style={{fontFamily: OLD_I, fontSize: 22, color: C.faded, marginTop: 8}}>Illustration. The retiree, age unknown.</div>
            </div>
            <Lines n={13} w={290} seed="s1b0l" />
          </div>
          <div style={{display: 'flex', gap: 30, marginTop: 30}}>
            <Lines n={8} w={410} seed="s1b0a" />
            <Lines n={8} w={410} seed="s1b0b" />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "It's a shredder." */
const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const feed = prog(f, 6, 26, Easing.in(Easing.quad));
  const strips = prog(f, 22, 40, Easing.linear);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-140} s={s}>
        <div style={{position: 'relative', width: 700, height: 1100}}>
          {/* the bill goes in from above, clipped at the slot */}
          <div style={{position: 'absolute', left: 90, top: 0, height: 420, width: 520, overflow: 'hidden'}}>
            <div style={{transform: `translateY(${lerp(60, 420, feed)}px) rotate(90deg)`, transformOrigin: '260px 110px', position: 'absolute', top: 0}}>
              <Note$ value="1" w={520} id="s1b1n" tone="worn" />
            </div>
          </div>
          {/* strips raining out below */}
          <div style={{position: 'absolute', left: 120, top: 640, width: 460, height: 460, overflow: 'hidden'}}>
            {new Array(18).fill(0).map((_, i) => {
              const k = Math.max(0, strips - (i % 6) * 0.06);
              return <div key={i} style={{position: 'absolute', left: i * 25 + 4, top: -260 + k * 600 + random(`st${i}`) * 50, width: 16, height: 240, background: i % 2 ? '#B9C2A0' : '#CFD3B5', border: `2px solid ${C.ink}`, transform: `rotate(${(random(`sr${i}`) - 0.5) * 10 * k}deg)`, opacity: k > 0 ? 1 : 0}} />;
            })}
          </div>
          <div style={{position: 'absolute', left: 90, top: 380, transform: `translate(${shake(f, 22, 10, 30)}px, 0)`}}>
            <Shredder w={520} on={f > 20} />
          </div>
          <div style={{position: 'absolute', left: -40, top: 980, transform: 'rotate(-6deg)'}}>
            <Note text="its retirement home" at={30} size={64} />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "Every bill that comes back to the Federal Reserve gets scanned..." */
const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const real = useCue('is it real', 0.55);
  const fit = useCue('still fit', 0.8);
  const run = interpolate(f, [0, d], [0, 1], cl);
  const scan = (f % 40) / 40;
  const s = usePush(d, 1, 1.04);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-150} s={s}>
        <Page w={960} h={1160} id="s1b2" pad="36px 40px" tone={C.paper2}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>FEDERAL RESERVE · CASH OFFICE</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 78, color: C.ink, textAlign: 'center', lineHeight: 1, marginTop: 10}}>The Inspection</div>
          <div style={{position: 'relative', height: 440, marginTop: 20}}>
            <div style={{position: 'absolute', left: 40}}>
              <Scanner t={scan} w={800} />
            </div>
            {[0, 1, 2].map((k) => {
              const x = ((run * 900 + k * 330) % 1000) - 200;
              return (
                <div key={k} style={{position: 'absolute', left: x, top: 228}}>
                  <Note$ value={['1', '20', '5'][k]} w={230} id={`s1b2n${k}`} tone="worn" />
                </div>
              );
            })}
          </div>
          <div style={{border: `3px solid ${C.ink}`, padding: '26px 34px', marginTop: 20}}>
            {[
              {t: 'Is it real?', at: real},
              {t: 'Is it still fit to use?', at: fit},
            ].map((q, i) => {
              const tick = prog(f, q.at + 8, 10, back);
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: i ? 0 : 20, opacity: f >= q.at - 4 ? 1 : 0.25}}>
                  <div style={{width: 70, height: 70, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HAND, fontSize: 80, color: C.red}}>
                    <span style={{transform: `scale(${tick})`}}>✓</span>
                  </div>
                  <Typed text={q.t} from={q.at} cps={1.6} sound={false} style={{fontFamily: OLD, fontWeight: 700, fontSize: 56, color: C.ink}} />
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', gap: 24, marginTop: 34, opacity: prog(f, fit + 20, 12)}}>
            {[
              {k: 'PASS', v: 'back into circulation', c: C.green},
              {k: 'FAIL', v: 'straight to the shredder', c: C.red},
            ].map((x) => (
              <div key={x.k} style={{flex: 1, border: `3px solid ${x.c}`, padding: '18px 20px', textAlign: 'center'}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: x.c, lineHeight: 1}}>{x.k}</div>
                <div style={{fontFamily: OLD_I, fontSize: 32, color: C.ink, marginTop: 8}}>{x.v}</div>
              </div>
            ))}
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 3 · "Torn? Too limp? Covered in somebody's phone number?" */
const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const limp = useCue('too limp', 0.33);
  const phone = useCue('covered in', 0.66);
  const items = [
    {at: 0, label: 'TORN', y: -330, r: -4},
    {at: limp, label: 'LIMP', y: 30, r: 3},
    {at: phone, label: 'VANDALIZED', y: 390, r: -2},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      {items.map((it, i) => {
        const t = prog(f, it.at, 12, out);
        if (f < it.at) return null;
        const droop = i === 1 ? Math.sin(f / 8) * 3 : 0;
        return (
          <Center key={i} y={it.y - 150 + (1 - t) * 900} r={it.r}>
            <div style={{position: 'relative'}}>
              <div style={{clipPath: i === 0 ? 'polygon(0 0, 46% 0, 52% 30%, 44% 55%, 54% 100%, 0 100%)' : undefined, transform: i === 1 ? `perspective(900px) rotateX(${28 + droop}deg) skewY(4deg)` : undefined}}>
                <Note$ value="1" w={640} id={`s1b3n${i}`} tone="worn" />
              </div>
              {i === 0 ? (
                <div style={{position: 'absolute', left: 30, top: 0, clipPath: 'polygon(48% 0, 100% 0, 100% 100%, 56% 100%, 46% 55%, 54% 30%)', transform: 'translate(40px, 16px) rotate(4deg)'}}>
                  <Note$ value="1" w={640} id="s1b3t" tone="worn" />
                </div>
              ) : null}
              {i === 2 ? (
                <div style={{position: 'absolute', left: 150, top: 70, transform: 'rotate(-8deg)'}}>
                  <Note text="call me! 555-0199 ♥" at={phone + 6} size={58} color="#1C3A8A" />
                </div>
              ) : null}
              <div style={{position: 'absolute', right: -20, top: -40}}>
                <Stamp text={it.label} at={it.at + 10} size={52} r={12} />
              </div>
            </div>
          </Center>
        );
      })}
    </AbsoluteFill>
  );
};

/* 4 · "Shredded. On the spot." */
const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const spot = useCue('on the spot', 0.5);
  const t = prog(f, 4, 30, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-260 + shake(f, 4, 16, 10)}>
        <StripBill t={t} w={820} id="s1b4" />
      </Center>
      <Center y={-200}>
        <div style={{background: C.paper, padding: '40px 50px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)', opacity: prog(f, 0, 4)}}><Stamp text="UNFIT" at={2} size={150} r={-12} /></div>
      </Center>
      <Center y={-640}>
        <Press text="ON THE *SPOT.*" from={spot} size={130} color={C.paper} />
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "In one year, Fed cash offices shredded 5,287 tons of money." */
const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const num = useCue('5287', 0.55);
  const pile = prog(f, 0, d, Easing.out(Easing.quad));
  const s = usePush(d, 1, 1.06);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170} s={s}>
        <Page w={960} h={1150} id="s1b5" pad="40px 44px">
          <Masthead left="ANNUAL REPORT" right="BOSTON FED, 2019" size={70} />
          <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 44, color: C.ink, textAlign: 'center', marginTop: 34}}>SHREDDED IN ONE YEAR</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 250, lineHeight: 1, color: C.red, textAlign: 'center', marginTop: 10, transform: `scale(${f >= num ? lerp(1.25, 1, prog(f, num, 10, out)) : 1})`}}>
            {Number(roll(f, Math.max(0, num - 16), 26, 5287, 0)).toLocaleString('en-US')}
          </div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.ink, textAlign: 'center', lineHeight: 1}}>TONS</div>
          <svg width="872" height="330" viewBox="0 0 872 330" style={{marginTop: 30}}>
            <path d={`M20 330 C 220 ${330 - 300 * pile}, 652 ${330 - 300 * pile}, 852 330 Z`} fill="#A9B98F" stroke={C.ink} strokeWidth="5" />
            {new Array(70).fill(0).map((_, i) => {
              const x = 60 + random(`p5x${i}`) * 750;
              const top = 330 - 300 * pile * Math.sin(((x - 20) / 832) * Math.PI) * 0.9;
              const y = top + random(`p5y${i}`) * (330 - top);
              return <rect key={i} x={x} y={y} width="6" height="30" fill={i % 3 ? '#CFD3B5' : C.paper} stroke={C.ink} strokeWidth="1.5" transform={`rotate(${(random(`p5r${i}`) - 0.5) * 140} ${x} ${y})`} />;
            })}
          </svg>
          <div style={{fontFamily: OLD_I, fontSize: 24, color: C.faded, textAlign: 'center', marginTop: 10}}>Federal Reserve cash offices. Source: Federal Reserve Bank of Boston.</div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "But here's the twist: 86 percent of it got recycled." */
const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pct = useCue('86', 0.45);
  const rec = useCue('recycled', 0.8);
  const t = prog(f, pct, 26, out);
  const R = 230;
  const a = t * 0.86 * Math.PI * 2;
  const x = 260 + R * Math.sin(a);
  const y = 260 - R * Math.cos(a);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160}>
        <Page w={940} h={1120} id="s1b6" pad="44px 46px" tone={C.paper}>
          <Press text="HERE'S THE *TWIST*" from={0} size={96} />
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 40, position: 'relative'}}>
            <svg width="520" height="520" viewBox="0 0 520 520">
              <circle cx="260" cy="260" r={R} fill={C.paper2} stroke={C.ink} strokeWidth="6" />
              {t > 0 ? <path d={`M260 260 L260 ${260 - R} A ${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y} Z`} fill={C.green} stroke={C.ink} strokeWidth="6" /> : null}
              <circle cx="260" cy="260" r="110" fill={C.paper} stroke={C.ink} strokeWidth="6" />
              <text x="260" y="292" textAnchor="middle" fontFamily={DISPLAY} fontWeight="900" fontSize="96" fill={C.ink}>
                {Math.round(86 * t)}%
              </text>
            </svg>
          </div>
          <div style={{textAlign: 'center', marginTop: 30, height: 150}}>
            <Stamp text="RECYCLED" at={rec} size={110} color={C.green} r={-6} />
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 26, color: C.faded, textAlign: 'center', marginTop: 10}}>Share of shredded currency recycled, same year.</div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · Boston / Salt Lake City / St. Louis */
const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const slc = useCue('in salt lake', 0.36);
  const stl = useCue('and in st', 0.7);
  const rows = [
    {at: 0, city: 'BOSTON', what: 'burned to make electricity', art: <Bulb s={0.62} glow={prog(f, 14, 10)} />},
    {at: slc, city: 'SALT LAKE CITY', what: 'helps cure cement', art: <CementBag s={0.6} />},
    {at: stl, city: 'ST. LOUIS', what: 'becomes garden compost', art: <TomatoPlant grow={prog(f, stl + 6, 30)} w={180} />},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160}>
        <Page w={960} h={1160} id="s1b7" pad="36px 42px">
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 74, color: C.ink, textAlign: 'center', borderBottom: `4px double ${C.ink}`, paddingBottom: 10}}>Where the Shreds Go</div>
          {rows.map((r, i) => {
            const t = prog(f, r.at, 12, back);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 28, height: 320, borderBottom: i < 2 ? `2px solid ${C.ink}` : undefined, opacity: f >= r.at ? 1 : 0.18}}>
                <div style={{width: 230, display: 'flex', justifyContent: 'center', transform: `scale(${f >= r.at ? t : 1})`}}>{r.art}</div>
                <div>
                  <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, letterSpacing: '0.12em'}}>{r.city}</div>
                  <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.ink, lineHeight: 1.02, maxWidth: 600}}>{r.what}</div>
                </div>
              </div>
            );
          })}
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 8 · "So somewhere out there, a tomato is literally growing on money." */
const B8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tom = useCue('a tomato', 0.3);
  const grow = prog(f, tom - 6, 40, Easing.out(Easing.quad));
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170} s={s}>
        <Page w={940} h={1140} id="s1b8" pad="40px 44px">
          <Masthead left="GARDEN SECTION" right="LATE EDITION" size={70} />
          <div style={{marginTop: 20}}>
            <Press text="LOCAL TOMATO NOW *RICHER* THAN YOU" from={tom + 22} size={76} stagger={2} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 16}}>
            <TomatoPlant grow={grow} w={600} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 9 · "Follow for more weird money facts." */
const B9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-200} s={s} r={1}>
        <Page w={900} h={900} id="s1b9" pad="44px 46px" tone={C.paper}>
          <Masthead left="SUBSCRIPTIONS" right="FREE" size={74} />
          <div style={{marginTop: 50}}>
            <Press text="FOLLOW FOR MORE *WEIRD* MONEY FACTS" from={0} size={98} stagger={2} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 50}}>
            <Stamp text="DELIVERED DAILY*" at={18} size={64} r={-5} />
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 24, color: C.faded, textAlign: 'center', marginTop: 40}}>*Well, three times a week.</div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_SHRED: ShortDef = {
  id: 'shred',
  voice: 'shorts/shred-voice.mp3',
  captions,
  music: {file: 'funk-it', gain: 0.93},
  script: `Your dollar bill has a retirement plan. It's a shredder. Every bill that comes back to the Federal Reserve gets scanned by machines that check two things: is it real, and is it still fit to use? Torn? Too limp? Covered in somebody's phone number? Shredded. On the spot. In one year, Fed cash offices shredded 5,287 tons of money. But here's the twist: 86 percent of it got recycled. In Boston, it's burned to make electricity. In Salt Lake City, it helps cure cement. And in St. Louis, it becomes compost for gardens. So somewhere out there, a tomato is literally growing on money. Follow for more weird money facts.`,
  beats: [
    {anchor: 'your dollar bill has', C: B0, sfx: [{at: 0, file: 'thud', volume: 0.5}, {at: 4, file: 'press', volume: 0.4}]},
    {anchor: "it's a shredder", C: B1, trans: 'drop', sfx: [{at: 20, file: 'typing', volume: 0.35}]},
    {anchor: 'every bill that comes', C: B2, trans: 'whip'},
    {anchor: 'torn too limp', C: B3, trans: 'slide', sfx: [{at: 0, file: 'paper', volume: 0.35}]},
    {anchor: 'shredded on the spot', C: B4, trans: 'ink', sfx: [{at: 6, file: 'typing', volume: 0.45}]},
    {anchor: 'in one year fed', C: B5, trans: 'rise', sfx: [{at: 40, file: 'ding', volume: 0.3}]},
    {anchor: "but here's the twist", C: B6, trans: 'flip'},
    {anchor: 'in boston', C: B7, trans: 'slide'},
    {anchor: 'so somewhere out there', C: B8, trans: 'zoom'},
    {anchor: 'follow for more', C: B9, trans: 'drop'},
  ],
};
