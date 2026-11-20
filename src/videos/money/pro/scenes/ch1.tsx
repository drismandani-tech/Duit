import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Bill3D} from '../Bill3D';
import {Camera, clamp, Headline, Label, Layer, lerp, Num, Panel, Source, useT} from '../core';
import {Flash} from '../frame';
import {MONO, P, SANS, SERIF} from '../theme';
import type {BeatProps} from './hook';

/** A stack of bills whose height grows (3D). */
const Stack: React.FC<{value: string; count: number; grow: number; id: string; tone?: 'green' | 'gold'}> = ({value, count, grow, id, tone = 'green'}) => (
  <>
    {new Array(count).fill(0).map((_, i) => (
      <Bill3D
        key={i}
        value={value}
        id={`${id}${i}`}
        w={420}
        rx={72}
        rz={-18}
        y={-i * 14 * grow}
        z={0}
        float={false}
        shine={i === count - 1}
        shadow={i === 0}
        tone={tone}
        opacity={i < Math.ceil(count * grow) ? 1 : 0}
      />
    ))}
  </>
);

/** 15.2 billion ones vs 19.9 billion hundreds, as growing stacks. */
export const PC1a: React.FC<BeatProps> = ({d}) => {
  const left = useT(4, Math.round(d * 0.45));
  const right = useT(Math.round(d * 0.45), Math.round(d * 0.85));
  return (
    <>
      <Camera d={d} push={120}>
        <Layer x={-420} y={150}>
          <Stack value="1" count={16} grow={left * (15.2 / 19.9)} id="sl" />
        </Layer>
        <Layer x={420} y={150}>
          <Stack value="100" count={16} grow={right} id="sr" />
        </Layer>
      </Camera>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 170, top: 190}}>
          <Label delay={6}>One-dollar bills</Label>
          <Num to={15.2} decimals={1} suffix=" billion" start={6} end={Math.round(d * 0.45)} size={120} />
        </div>
        <div style={{position: 'absolute', right: 170, top: 190, textAlign: 'right'}}>
          <Label delay={Math.round(d * 0.45)} color={P.green} style={{justifyContent: 'flex-end'}}>
            Hundred-dollar bills
          </Label>
          <Num to={19.9} decimals={1} suffix=" billion" start={Math.round(d * 0.45)} end={Math.round(d * 0.85)} size={120} color={P.green} />
        </div>
      </AbsoluteFill>
      <Source>Federal Reserve · Dec 31, 2025</Source>
    </>
  );
};

/** Franklin vs Washington: a race on two tracks, seen at an angle. */
export const PC1b: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const run = useT(6, Math.round(d * 0.7), 'inOut');
  const startX = 260;
  const finishX = 1560;
  const lane = (val: number, label: string, top: number, color: string, id: string) => {
    const x = startX + (val / 19.9) * (finishX - startX) * run;
    return (
      <>
        <div style={{position: 'absolute', left: startX - 120, top: top + 120, width: finishX - startX + 240, height: 3, background: 'rgba(255,255,255,0.1)'}} />
        <div style={{position: 'absolute', left: startX - 120, top: top + 120, width: x - startX + 120, height: 3, background: color, boxShadow: `0 0 16px ${color}`}} />
        <div style={{position: 'absolute', left: x - 170, top: top - 40, width: 340, height: 150, perspective: 900}}>
          <Bill3D value={label} id={id} w={300} rz={Math.sin(f / 4 + top) * 2} rx={14} ry={-22} />
        </div>
        <div style={{position: 'absolute', left: x + 160, top: top + 10, fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: '-0.04em', color}}>
          {(val * run).toFixed(1)}B
        </div>
      </>
    );
  };
  const gap = useT(Math.round(d * 0.72), Math.round(d * 0.72) + 20);
  return (
    <>
      <Camera d={d} push={90}>
        <AbsoluteFill style={{transform: 'rotateX(16deg) translateY(40px)', transformOrigin: '50% 70%'}}>
          {lane(19.9, '100', 330, P.green, 'r100')}
          {lane(15.2, '1', 580, P.paper, 'r1')}
          <div style={{position: 'absolute', left: finishX + 150, top: 260, width: 10, height: 480, background: 'repeating-linear-gradient(0deg, #fff 0 20px, #111 20px 40px)', opacity: 0.85}} />
          <div style={{position: 'absolute', left: finishX + 110, top: 210, fontFamily: MONO, fontSize: 20, letterSpacing: '0.2em', color: P.dim}}>FINISH</div>
        </AbsoluteFill>
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 100}}>
        <Headline text="Franklin leads by *4.7* *billion* bills." delay={Math.round(d * 0.72)} size={70} accent={P.gold} />
        <div style={{marginTop: 14, opacity: gap}}>
          <Label rule={false}>$100 (Franklin) vs $1 (Washington)</Label>
        </div>
      </AbsoluteFill>
      <Flash at={Math.round(d * 0.7)} color="#CFFFE6" />
    </>
  );
};

const YEARS: [number, number, number][] = [
  [2010, 9.7, 7.0],
  [2011, 10.0, 7.8],
  [2012, 10.3, 8.6],
  [2013, 10.6, 9.2],
  [2014, 11.0, 10.1],
  [2015, 11.4, 10.8],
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

/** Editorial line chart with area fills, live value tags and a crossover callout. */
export const PC1c: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const W = 1240;
  const H = 420;
  const grid = useT(0, 24);
  const p = useT(12, Math.round(d * 0.72), 'inOut');
  const n = YEARS.length - 1;
  const upto = p * n;
  const X = (i: number) => (i / n) * W;
  const Y = (v: number) => H - ((v - 5) / 17) * H;
  const val = (k: 1 | 2, i: number) => {
    const fi = Math.floor(i);
    const t = i - fi;
    const a = YEARS[Math.min(fi, n)][k];
    const b = YEARS[Math.min(fi + 1, n)][k];
    return a + (b - a) * t;
  };
  const path = (k: 1 | 2) => {
    const pts: string[] = [];
    for (let i = 0; i <= Math.floor(upto); i++) pts.push(`${X(i)},${Y(YEARS[i][k])}`);
    pts.push(`${X(upto)},${Y(val(k, upto))}`);
    return pts;
  };
  const p1 = path(1);
  const p2 = path(2);
  const area = (pts: string[]) => `M0,${H} L${pts.join(' L')} L${X(upto)},${H} Z`;
  const crossI = 6.4; // between 2016 and 2017
  const crossed = upto >= crossI;
  const ct = interpolate(upto, [crossI, crossI + 0.8], [0, 1], clamp);
  const year = YEARS[Math.min(n, Math.round(upto))][0];
  const delta = useT(Math.round(d * 0.76), Math.round(d * 0.84));
  const ox = 330;
  const oy = 200;
  return (
    <AbsoluteFill>
      <Camera d={d} push={60} drift={0.6}>
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 120, top: 120}}>
            <Label color={P.green}>Notes in circulation · billions</Label>
          </div>
          <div style={{position: 'absolute', left: 380, top: 170, fontFamily: SANS, fontWeight: 900, fontSize: 120, letterSpacing: '-0.05em', color: 'transparent', WebkitTextStroke: `2px ${P.faint}`}}>{year}</div>
          <svg width={W + 300} height={H + 80} style={{position: 'absolute', left: ox - 60, top: oy}} viewBox={`-60 0 ${W + 300} ${H + 80}`}>
            <defs>
              <linearGradient id="a100" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={P.green} stopOpacity="0.35" />
                <stop offset="1" stopColor={P.green} stopOpacity="0" />
              </linearGradient>
              <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={P.paper} stopOpacity="0.12" />
                <stop offset="1" stopColor={P.paper} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[5, 10, 15, 20].map((v) => (
              <g key={v} opacity={grid}>
                <line x1={0} x2={W * grid} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,0.09)" strokeWidth={1.5} />
                <text x={-18} y={Y(v) + 8} fill={P.faint} fontSize={22} textAnchor="end" fontFamily={MONO}>
                  {v}
                </text>
              </g>
            ))}
            {YEARS.map(([yr], i) =>
              i % 3 === 0 || i === n ? (
                <text key={yr} x={X(i)} y={H + 44} fill={P.faint} fontSize={22} textAnchor="middle" fontFamily={MONO} opacity={grid}>
                  {yr}
                </text>
              ) : null,
            )}
            <path d={area(p1)} fill="url(#a1)" />
            <path d={area(p2)} fill="url(#a100)" />
            <polyline points={p1.join(' ')} fill="none" stroke={P.dim} strokeWidth={5} strokeLinejoin="round" />
            <polyline points={p2.join(' ')} fill="none" stroke={P.green} strokeWidth={7} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 12px ${P.green})`}} />
            {/* live heads */}
            <circle cx={X(upto)} cy={Y(val(2, upto))} r={11} fill={P.green} />
            <circle cx={X(upto)} cy={Y(val(1, upto))} r={9} fill={P.paper} />
            <g transform={`translate(${X(upto) + 22} ${Y(val(2, upto)) - 10})`}>
              <rect x={0} y={-26} width={150} height={44} rx={10} fill={P.green} />
              <text x={14} y={6} fontFamily={MONO} fontWeight={700} fontSize={24} fill={P.ink}>
                $100 {val(2, upto).toFixed(1)}
              </text>
            </g>
            <g transform={`translate(${X(upto) + 22} ${Y(val(1, upto)) + 40})`}>
              <rect x={0} y={-26} width={136} height={44} rx={10} fill="rgba(255,255,255,0.14)" />
              <text x={14} y={6} fontFamily={MONO} fontWeight={700} fontSize={24} fill={P.paper}>
                $1 {val(1, upto).toFixed(1)}
              </text>
            </g>
            {crossed ? (
              <g opacity={ct}>
                <circle cx={X(crossI)} cy={Y(11.6)} r={18 + (1 - ct) * 40} fill="none" stroke={P.gold} strokeWidth={3} />
                <line x1={X(crossI)} y1={Y(11.6) - 20} x2={X(crossI) - 60} y2={Y(11.6) - 150} stroke={P.gold} strokeWidth={2} />
                <text x={X(crossI) - 70} y={Y(11.6) - 185} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={44} fill={P.gold}>
                  2017
                </text>
                <text x={X(crossI) - 70} y={Y(11.6) - 158} textAnchor="middle" fontFamily={MONO} fontSize={18} letterSpacing="3" fill={P.gold}>
                  THE $100 TAKES THE LEAD
                </text>
              </g>
            ) : null}
          </svg>
        </AbsoluteFill>
      </Camera>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 175, display: 'flex', justifyContent: 'center', gap: 70, opacity: delta, transform: `translateY(${(1 - delta) * 30}px)`}}>
        <Panel accent={P.green} style={{padding: '18px 34px'}}>
          <Label rule={false} size={18}>
            $100 · 2016 → 2025
          </Label>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 60, color: P.green, letterSpacing: '-0.04em'}}>+73%</div>
        </Panel>
        <Panel accent={P.paper} style={{padding: '18px 34px'}}>
          <Label rule={false} size={18}>
            $1 · 2016 → 2025
          </Label>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 60, color: P.paper, letterSpacing: '-0.04em'}}>+30%</div>
        </Panel>
      </div>
      <Source>Federal Reserve, 2010–2025</Source>
    </AbsoluteFill>
  );
};

/** One in three bills is a hundred: a tilted 3D grid of 100 mini bills lights up. */
export const PC1d: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const lit = Math.round(useT(10, Math.round(d * 0.45)) * 35);
  const money = useT(Math.round(d * 0.5), Math.round(d * 0.58));
  return (
    <>
      <Camera d={d} push={100}>
        <Layer x={-380} y={20}>
          <div style={{transform: 'rotateX(52deg) rotateZ(-28deg)', transformStyle: 'preserve-3d', display: 'grid', gridTemplateColumns: 'repeat(10, 64px)', gap: 12}}>
            {new Array(100).fill(0).map((_, i) => {
              const on = i < lit;
              const pop = on ? interpolate(f, [10 + (i / 35) * (d * 0.45 - 10), 18 + (i / 35) * (d * 0.45 - 10)], [0, 1], clamp) : 0;
              return (
                <div
                  key={i}
                  style={{
                    width: 64,
                    height: 30,
                    borderRadius: 5,
                    background: on ? `linear-gradient(135deg, #D9F5E4, ${P.green})` : 'rgba(255,255,255,0.07)',
                    boxShadow: on ? `0 0 18px ${P.green}88` : 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                    transform: `translateZ(${pop * 26}px)`,
                  }}
                />
              );
            })}
          </div>
        </Layer>
      </Camera>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 1020, top: 230, width: 800}}>
          <Label delay={4}>Out of 56.6 billion U.S. bills</Label>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 10}}>
            <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 210, color: P.green, lineHeight: 0.9}}>1 in 3</div>
          </div>
          <Headline text="is a hundred." delay={10} size={64} align="left" />
          <div style={{marginTop: 50, opacity: money}}>
            <Label color={P.gold}>19.9 billion × $100</Label>
            <Num to={1.99} decimals={2} prefix="$" suffix=" trillion" start={Math.round(d * 0.52)} end={Math.round(d * 0.78)} size={130} color={P.gold} />
          </div>
        </div>
      </AbsoluteFill>
      <Source>Federal Reserve · our math</Source>
    </>
  );
};

/** The honest wallet: a receipt, a gym card and one sad five, floating in 3D. */
export const PC1e: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const st = (x: number) => Math.round(d * x);
  const item = (k: number, delay: number, children: React.ReactNode) => {
    const t = interpolate(f, [delay, delay + 20], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
    return (
      <Layer z={lerp(-600, [-60, 40, 120][k], t)} x={[-560, 0, 560][k]} y={lerp(200, [-20, 30, -10][k], t) + Math.sin(f / 25 + k) * 12}>
        <div style={{opacity: t, transform: `rotateY(${[18, -6, -18][k] + Math.sin(f / 40 + k) * 5}deg) rotateZ(${[-8, 5, -4][k]}deg)`}}>{children}</div>
      </Layer>
    );
  };
  return (
    <>
      <Camera d={d} push={110}>
        {item(
          0,
          st(0.25),
          <div style={{width: 260, height: 380, background: '#F4F2EA', borderRadius: 6, padding: 26, fontFamily: MONO, fontSize: 20, color: '#555', lineHeight: 1.7, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', clipPath: 'polygon(0 0,100% 0,100% 94%,90% 100%,80% 94%,70% 100%,60% 94%,50% 100%,40% 94%,30% 100%,20% 94%,10% 100%,0 94%)'}}>
            <div style={{fontWeight: 700, fontSize: 24, color: '#222'}}>RECEIPT</div>
            COFFEE ....... 5.75
            <br />
            GUM .......... 1.99
            <br />
            ───────────
            <br />
            TOTAL ........ 7.74
          </div>,
        )}
        {item(
          1,
          st(0.34),
          <div style={{width: 380, height: 240, borderRadius: 22, background: 'linear-gradient(135deg,#3B5BFF,#121A5C)', padding: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', position: 'relative'}}>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 52, color: '#fff', letterSpacing: '-0.03em'}}>IRON GYM</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: '#C9D3FF', marginTop: 8}}>LAST VISIT: ???</div>
            <div style={{position: 'absolute', left: 30, bottom: 28, width: 70, height: 50, borderRadius: 8, background: 'linear-gradient(135deg,#F7D774,#B08A2E)'}} />
          </div>,
        )}
        {item(
          2,
          st(0.42),
          <div style={{position: 'relative', width: 440, height: 190, perspective: 800}}>
            <Bill3D value="5" id="sad5" w={430} tone="worn" shadow={false} />
            <svg width="70" height="40" viewBox="0 0 70 40" style={{position: 'absolute', left: 185, top: 105}}>
              <path d="M8 32 Q35 8 62 32" stroke="#2C3528" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
          </div>,
        )}
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 140}}>
        <Label delay={6}>Meanwhile, in a real wallet</Label>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 220}}>
        <Headline text="So where are all the *hundreds?*" delay={st(0.66)} size={90} accent={P.gold} />
      </AbsoluteFill>
    </>
  );
};
