import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

/**
 * "Swiss Motion" sample: International Typographic Style in motion. A 12-column grid, one typeface,
 * black on light grey, and one signal colour (money green) for the protagonist. Snaps, wipes and
 * clip-reveals only: no bounce, no fades, no shadows.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: SANS} = loadArchivo('normal', {weights: ['400', '500', '700', '800', '900'], subsets: ['latin']});

const C = {
  page: '#EAE9E5',
  paper: '#FFFFFF',
  ink: '#111111',
  g1: '#D3D1CB',
  g2: '#A9A69E',
  g3: '#6E6B64',
  signal: '#0A9A4A',
};

/** The only two curves allowed. */
const snap = Easing.bezier(0.7, 0, 0.2, 1);
const BEAT = 15; // 120 bpm at 30 fps

/** 12-column grid: x of column i. */
const COL = (1920 - 96 * 2 - 11 * 24) / 12;
const X = (i: number) => 96 + i * (COL + 24);
const SPAN = (n: number) => n * COL + (n - 1) * 24;

const useSnap = (at: number, len = BEAT) => {
  const f = useCurrentFrame();
  return interpolate(f, [at - len, at], [0, 1], {...cl, easing: snap});
};

/** Text that rises out of a clip rect from below its baseline. */
const Rise: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; len?: number}> = ({at, children, style, len = 10}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + len], [0, 1], {...cl, easing: snap});
  return (
    <div style={{overflow: 'hidden', ...style}}>
      <div style={{transform: `translateY(${(1 - t) * 110}%)`}}>{children}</div>
    </div>
  );
};

/** A rule that grows along its length (linear). */
const Rule: React.FC<{x: number; y: number; w: number; at: number; len?: number; color?: string; h?: number}> = ({x, y, w, at, len = 12, color = C.ink, h = 2}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + len], [0, 1], cl);
  return <div style={{position: 'absolute', left: x, top: y, width: w * t, height: h, background: color}} />;
};

/** Grid lines visible while the layout is building. */
const Grid: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 6, out, out + 10], [0, 1, 1, 0.35], cl);
  return (
    <>
      {new Array(12).fill(0).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: X(i), top: 0, width: COL, height: 1080, background: C.g1, opacity: o * 0.35}} />
      ))}
    </>
  );
};

/** Numeral that climbs to its value in eased steps ("one module at a time"). */
const Climb: React.FC<{value: number; from: number; steps: number; decimals?: number}> = ({value, from, steps, decimals = 1}) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, from + steps * 4], [0, steps], cl));
  const v = (value * k) / steps;
  return <>{v.toFixed(decimals)}</>;
};

/* ---------- Scene A: the spread ---------- */

const MOD = 78;
const GAP = 8;

/** A block of modules, 5 wide by 4 high: one module = one billion notes. */
const Block: React.FC<{x: number; yBase: number; value: number; color: string; at: number}> = ({x, yBase, value, color, at}) => {
  const f = useCurrentFrame();
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const fill = Math.max(0, Math.min(1, value - i));
    // ripple ordered by distance from the bottom-left corner
    const t = interpolate(f, [at + (col + row) * 2, at + (col + row) * 2 + 8], [0, 1], {...cl, easing: snap});
    const cx = x + col * (MOD + GAP);
    const cy = yBase - (row + 1) * MOD - row * GAP;
    cells.push(<div key={`o${i}`} style={{position: 'absolute', left: cx, top: cy, width: MOD, height: MOD, border: `1px solid ${C.g2}`, boxSizing: 'border-box', opacity: t > 0 ? 1 : 0}} />);
    if (fill > 0) {
      const h = MOD * fill * t;
      cells.push(<div key={`f${i}`} style={{position: 'absolute', left: cx - 0.5, top: cy + MOD - h, width: MOD + 1, height: h, background: color}} />);
    }
  }
  return <>{cells}</>;
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const out = useSnap(T.weird, 12);
  const gap = interpolate(f, [T.again, T.again + 10], [0, 1], {...cl, easing: snap});
  const yBase = 760;
  return (
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${out * 100}%)`}}>
      <Grid at={0} out={40} />
      {/* left page: the programme */}
      <Rise at={2} style={{position: 'absolute', left: X(0), top: 96}}>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 22, color: C.g3}}>01 — U.S. paper money in circulation, end of 2025</div>
      </Rise>
      <Rule x={X(0)} y={134} w={SPAN(12)} at={2} len={16} />
      <div style={{position: 'absolute', left: X(0) - 14, top: 150, fontFamily: SANS, fontWeight: 900, fontSize: 300, letterSpacing: '-0.04em', lineHeight: 1, color: C.signal}}>
        <Climb value={19.9} from={8} steps={8} />
      </div>
      <Rise at={30} style={{position: 'absolute', left: X(0), top: 460}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, color: C.ink, letterSpacing: '-0.02em'}}>billion $100 notes</div>
      </Rise>
      <Rule x={X(0)} y={560} w={SPAN(5)} at={40} />
      <div style={{position: 'absolute', left: X(0) - 6, top: 572, fontFamily: SANS, fontWeight: 900, fontSize: 150, letterSpacing: '-0.04em', lineHeight: 1, color: C.ink}}>
        <Climb value={15.2} from={44} steps={8} />
      </div>
      <Rise at={62} style={{position: 'absolute', left: X(0), top: 730}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>billion $1 notes</div>
      </Rise>
      {/* right page: the artifact */}
      <Block x={X(6)} yBase={yBase} value={19.9} color={C.signal} at={14} />
      <Block x={X(9) + 30} yBase={yBase} value={15.2} color={C.ink} at={44} />
      <Rule x={X(6)} y={yBase + 20} w={5 * MOD + 4 * GAP} at={20} len={10} />
      <Rule x={X(9) + 30} y={yBase + 20} w={5 * MOD + 4 * GAP} at={50} len={10} />
      <Rise at={24} style={{position: 'absolute', left: X(6), top: yBase + 30}}>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.ink}}>$100 · one module = 1 billion notes</div>
      </Rise>
      <Rise at={54} style={{position: 'absolute', left: X(9) + 30, top: yBase + 30}}>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.ink}}>$1</div>
      </Rise>
      {/* "read that again": the difference, set as a statement */}
      {f >= T.again ? (
        <div style={{position: 'absolute', left: X(6), top: 160, width: SPAN(6), clipPath: `inset(0 ${(1 - gap) * 100}% 0 0)`}}>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 96, lineHeight: 1, letterSpacing: '-0.03em', color: C.ink}}>
            +4.7 billion
          </div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, color: C.g3, marginTop: 8}}>more hundreds than ones</div>
        </div>
      ) : null}
      {f >= T.never ? (
        <Rise at={T.never + 4} style={{position: 'absolute', left: X(6), top: 300}}>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, color: C.ink, borderTop: `2px solid ${C.ink}`, paddingTop: 8, width: SPAN(4)}}>
            ← the note you almost never touch
          </div>
        </Rise>
      ) : null}
      <div style={{position: 'absolute', right: 96, top: 100, fontFamily: SANS, fontWeight: 500, fontSize: 18, color: C.g3, textAlign: 'right'}}>
        Source: Federal Reserve · grid 12 × {Math.round(COL)} px
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene B: the index ---------- */

const ROW_Y = [250, 420, 590, 760];
const ROW_H = 150;

const Artifact: React.FC<{i: number; at: number}> = ({i, at}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at + 6, at + 18], [0, 1], {...cl, easing: snap});
  const w = SPAN(3);
  if (i === 0) {
    // 75 / 25 split bar
    return (
      <div style={{position: 'relative', width: w, height: ROW_H - 30}}>
        <div style={{position: 'absolute', left: 0, top: 30, width: w * 0.75 * t, height: 56, background: C.ink}} />
        <div style={{position: 'absolute', left: w * 0.75 + 4, top: 30, width: (w * 0.25 - 4) * t, height: 56, background: C.g2}} />
        <div style={{position: 'absolute', left: 0, top: 94, fontFamily: SANS, fontWeight: 500, fontSize: 18}}>cotton 75%</div>
        <div style={{position: 'absolute', left: w * 0.75 + 4, top: 94, fontFamily: SANS, fontWeight: 500, fontSize: 18}}>linen 25%</div>
      </div>
    );
  }
  if (i === 1) {
    // a bar wearing out: the exception, moving linearly
    const life = interpolate(f, [at + 10, T.end], [1, 0.25], cl);
    return (
      <div style={{position: 'relative', width: w, height: ROW_H - 30}}>
        <div style={{position: 'absolute', left: 0, top: 30, width: w * t, height: 56, border: `2px solid ${C.ink}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: 30, width: w * life * t, height: 56, background: C.ink}} />
        <div style={{position: 'absolute', left: 0, top: 94, fontFamily: SANS, fontWeight: 500, fontSize: 18}}>service life remaining</div>
      </div>
    );
  }
  if (i === 2) {
    return (
      <div style={{position: 'relative', width: w, height: ROW_H - 30, clipPath: `inset(0 ${(1 - t) * 100}% 0 0)`}}>
        <div style={{position: 'absolute', left: 0, top: 20, width: w, height: 76, background: C.ink, color: C.paper, fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: '-0.03em', paddingLeft: 16, boxSizing: 'border-box', lineHeight: '76px'}}>
          $100,000
        </div>
        <div style={{position: 'absolute', left: 0, top: 102, fontFamily: SANS, fontWeight: 500, fontSize: 18}}>not for the public</div>
      </div>
    );
  }
  // penny: 1 unit of value vs 3.7 units of cost, then a knife cut
  const unit = w / 3.7;
  const cut = interpolate(f, [T.coin + 40, T.coin + 46], [0, 1], cl);
  const collapse = interpolate(f, [T.coin + 46, T.coin + 56], [0, 1], {...cl, easing: snap});
  return (
    <div style={{position: 'relative', width: w, height: ROW_H - 30}}>
      <div style={{position: 'absolute', left: 0, top: 14, height: 40 * (1 - collapse), width: unit * t, background: C.ink, transform: `translateY(${collapse * 20}px)`}} />
      <div style={{position: 'absolute', left: unit + 8, top: 18, fontFamily: SANS, fontWeight: 700, fontSize: 18, opacity: collapse > 0.5 ? 0 : 1}}>worth 1¢</div>
      <div style={{position: 'absolute', left: 0, top: 62, height: 40 * (1 - collapse), width: w * t, background: C.g2, transform: `translateY(${collapse * 20}px)`}} />
      <div style={{position: 'absolute', left: 8, top: 70, fontFamily: SANS, fontWeight: 700, fontSize: 18, opacity: collapse > 0.5 ? 0 : 1}}>cost 3.7¢</div>
      {cut > 0 && collapse < 1 ? <div style={{position: 'absolute', left: -30, top: 58, width: (w + 60) * cut, height: 2, background: C.ink}} /> : null}
      {collapse >= 1 ? <div style={{position: 'absolute', left: 0, top: 58, fontFamily: SANS, fontWeight: 800, fontSize: 22, color: C.ink}}>production stopped</div> : null}
    </div>
  );
};

const ROWS = [
  {n: '02', title: 'Your cash isn’t paper', note: 'It is a cotton-linen blend'},
  {n: '03', title: 'Every bill expires', note: 'Some wear out faster than others'},
  {n: '04', title: 'The $100,000 bill', note: 'Real. Printed. You can’t own one'},
  {n: '05', title: 'The coin that lost money', note: 'The U.S. stopped making the penny'},
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [T.weird - 2, T.weird + 10], [0, 1], {...cl, easing: snap});
  const active = topicAt(f);
  // the signal square: moves linearly, unsnapped, between rows
  const sy = (() => {
    if (active < 0) return ROW_Y[0];
    const prev = ROW_Y[Math.max(0, active - 1)];
    const t = interpolate(f, [STARTS[active], STARTS[active] + 20], [0, 1], cl);
    return lerp(prev, ROW_Y[active], t);
  })();
  return (
    <AbsoluteFill style={{clipPath: `inset(0 ${(1 - inn) * 100}% 0 0)`, background: C.page}}>
      <Grid at={T.weird} out={T.weird + 40} />
      <Rise at={T.weird + 4} style={{position: 'absolute', left: X(0), top: 96}}>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 22, color: C.g3}}>02–05 — Even weirder things in your wallet</div>
      </Rise>
      <Rule x={X(0)} y={134} w={SPAN(12)} at={T.weird + 4} len={16} />
      <Rise at={T.weird + 10} style={{position: 'absolute', left: X(0), top: 140}}>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 84, letterSpacing: '-0.03em', color: C.ink, lineHeight: 1.05}}>Open the wallet.</div>
      </Rise>
      {ROWS.map((r, i) => {
        const at = STARTS[i];
        if (f < at - 2) return null;
        const y = ROW_Y[i];
        const on = active === i;
        return (
          <React.Fragment key={i}>
            <Rule x={X(0)} y={y} w={SPAN(12)} at={at - 2} len={10} h={on ? 3 : 1} />
            <Rise at={at} style={{position: 'absolute', left: X(0), top: y + 12}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: '-0.03em', color: on ? C.ink : C.g2, lineHeight: 1}}>{r.n}</div>
            </Rise>
            <Rise at={at + 3} style={{position: 'absolute', left: X(1), top: y + 12}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: '-0.03em', color: on ? C.ink : C.g2, lineHeight: 1}}>{r.title}</div>
            </Rise>
            <Rise at={at + 7} style={{position: 'absolute', left: X(1), top: y + 92}}>
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 24, color: on ? C.ink : C.g2}}>{r.note}</div>
            </Rise>
            <div style={{position: 'absolute', left: X(9), top: y + 12, opacity: on || f > T.coin + 60 ? 1 : 0.35}}>
              <Artifact i={i} at={at} />
            </div>
          </React.Fragment>
        );
      })}
      {active >= 0 ? <div style={{position: 'absolute', left: X(0) - 60, top: sy + 18, width: 36, height: 36, background: C.signal}} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- subtitles: part of the layout, words clip-revealed on their timestamps ---------- */

const Subtitle: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const secs = Math.floor(page.startMs / 1000);
  return (
    <div style={{position: 'absolute', left: X(0), top: 948, width: SPAN(12), display: 'flex', alignItems: 'baseline', gap: 24}}>
      <div style={{width: COL, fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.g3, flexShrink: 0}}>00:{String(secs).padStart(2, '0')}</div>
      <div style={{display: 'flex', alignItems: 'flex-start', whiteSpace: 'pre', fontFamily: SANS, fontWeight: 700, fontSize: 44, letterSpacing: '-0.01em', color: C.ink}}>
        {page.tokens.map((tk, i) => {
          const t = interpolate(ms - tk.fromMs, [0, 160], [0, 1], {...cl, easing: snap});
          return (
            <span key={i} style={{display: 'inline-block', overflow: 'hidden', height: 54, lineHeight: '54px'}}>
              <span style={{display: 'inline-block', transform: `translateY(${(1 - t) * 110}%)`}}>{tk.text}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleSwiss: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.page, overflow: 'hidden'}}>
      {f < T.weird + 12 ? <SceneA /> : null}
      {f >= T.weird - 2 ? <SceneB /> : null}
      <div style={{position: 'absolute', left: X(0), top: 930, width: SPAN(12), height: 1, background: C.g2}} />
      <Subtitle />
      <SampleAudio
        sfx={[
          {at: 8, file: 'pro/tick', volume: 0.3},
          {at: 14, file: 'pro/tick', volume: 0.25},
          {at: 44, file: 'pro/tick', volume: 0.25},
          {at: T.again, file: 'pro/whoosh', volume: 0.3},
          {at: T.weird - 4, file: 'pro/whoosh', volume: 0.4},
          {at: T.paper, file: 'pro/tick', volume: 0.3},
          {at: T.life, file: 'pro/tick', volume: 0.3},
          {at: T.gold, file: 'pro/tick', volume: 0.3},
          {at: T.coin, file: 'pro/tick', volume: 0.3},
          {at: T.coin + 40, file: 'pro/impact', volume: 0.45},
        ]}
      />
    </AbsoluteFill>
  );
};
