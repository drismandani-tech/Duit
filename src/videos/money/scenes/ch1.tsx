import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Card, Counter, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** 15.2 billion ones... but 19.9 billion hundreds. */
export const C1a: React.FC<BeatProps> = ({d}) => {
  const second = Math.round(d * 0.5);
  return (
    <Stage gap={50}>
      <Kicker>Federal Reserve · end of 2025</Kicker>
      <Row gap={90}>
        <Slide dx={-200} dy={0} delay={2}>
          <Card color={C.muted} style={{width: 640}}>
            <Bill value="1" width={420} id="c1a1" style={{margin: '0 auto 20px'}} />
            <Counter to={15.2} decimals={1} suffix=" billion" start={6} end={50} size={96} color={C.white} />
          </Card>
        </Slide>
        <Slide dx={200} dy={0} delay={second}>
          <Card color={C.cash} style={{width: 640}}>
            <Bill value="100" width={420} id="c1a2" style={{margin: '0 auto 20px'}} />
            <Counter to={19.9} decimals={1} suffix=" billion" start={second + 4} end={second + 50} size={96} color={C.cash} />
          </Card>
        </Slide>
      </Row>
    </Stage>
  );
};

/** Franklin vs Washington race. */
export const C1b: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const p = useProgress(10, Math.round(d * 0.7));
  const lane = (label: string, val: number, color: string, y: number) => (
    <div style={{position: 'relative', width: 1500, height: 160, marginTop: y}}>
      <div style={{position: 'absolute', top: 76, left: 0, right: 0, height: 8, background: '#ffffff15', borderRadius: 8}} />
      <div style={{position: 'absolute', left: (val / 19.9) * 1260 * p, top: 0}}>
        <Bill value={label} width={240} id={`run${label}`} rotate={Math.sin(frame / 3) * 3} />
      </div>
      <div style={{position: 'absolute', right: -170, top: 40, fontFamily: 'inherit'}}>
        <Big size={70} color={color}>
          {(val * p).toFixed(1)}B
        </Big>
      </div>
    </div>
  );
  return (
    <Stage gap={0}>
      <div style={{position: 'relative', marginLeft: -160}}>
        <div style={{position: 'absolute', left: 1500, top: -20, width: 10, height: 380, background: 'repeating-linear-gradient(0deg,#fff 0 20px,#000 20px 40px)'}} />
        {lane('100', 19.9, C.cash, 0)}
        {lane('1', 15.2, C.muted, 40)}
      </div>
      <div style={{marginTop: 50}}>
        <Stamp text="+4.7 billion bills" delay={Math.round(d * 0.72)} color={C.copper} size={80} rotate={-3} />
      </div>
    </Stage>
  );
};

const YEARS = [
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
] as const;

/** Line chart 2010-2025, crossover in 2017 (Federal Reserve data). */
export const C1c: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const W = 1300;
  const H = 520;
  const p = useProgress(8, Math.round(d * 0.75));
  const x = (i: number) => (i / (YEARS.length - 1)) * W;
  const y = (v: number) => H - ((v - 5) / 16) * H;
  const upto = p * (YEARS.length - 1);
  const pts = (k: 1 | 2) => {
    const out: string[] = [];
    for (let i = 0; i <= Math.floor(upto); i++) out.push(`${x(i)},${y(YEARS[i][k])}`);
    const fi = Math.floor(upto);
    if (fi < YEARS.length - 1) {
      const t = upto - fi;
      out.push(`${x(fi + t)},${y(YEARS[fi][k] + (YEARS[fi + 1][k] - YEARS[fi][k]) * t)}`);
    }
    return out.join(' ');
  };
  const cross = 7; // 2017
  const flash = upto >= cross ? interpolate(upto, [cross, cross + 0.6], [1, 0], clamp) : 0;
  const yearNow = YEARS[Math.min(YEARS.length - 1, Math.floor(upto))][0];
  return (
    <Stage gap={20}>
      <Row gap={60}>
        <Kicker color={C.cash}>— $100 bills</Kicker>
        <Kicker color={C.muted}>— $1 bills</Kicker>
        <Kicker>billions of notes · {yearNow}</Kicker>
      </Row>
      <svg width={W + 120} height={H + 70} viewBox={`-60 -10 ${W + 120} ${H + 70}`} style={{overflow: 'visible'}}>
        {[5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={0} x2={W} y1={y(v)} y2={y(v)} stroke="#ffffff15" strokeWidth={2} />
            <text x={-20} y={y(v) + 10} fill={C.muted} fontSize={28} textAnchor="end" fontFamily="Inter">
              {v}
            </text>
          </g>
        ))}
        {YEARS.map(([yr], i) =>
          i % 3 === 0 || i === YEARS.length - 1 ? (
            <text key={yr} x={x(i)} y={H + 45} fill={C.muted} fontSize={28} textAnchor="middle" fontFamily="Inter">
              {yr}
            </text>
          ) : null,
        )}
        <polyline points={pts(1)} fill="none" stroke={C.muted} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={pts(2)} fill="none" stroke={C.cash} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.cash})`}} />
        {upto >= cross ? (
          <g>
            <circle cx={x(cross) - x(1) * 0.55} cy={y(12.3)} r={26 + flash * 40} fill="none" stroke={C.copper} strokeWidth={6} opacity={0.4 + flash * 0.6} />
            <text x={x(cross) - x(1) * 0.55} y={y(12.3) - 50} fill={C.copperLight} fontSize={40} textAnchor="middle" fontFamily="Anton">
              2017: THE $100 TAKES THE LEAD
            </text>
          </g>
        ) : null}
      </svg>
      <div style={{opacity: interpolate(frame, [d * 0.78, d * 0.85], [0, 1], clamp)}}>
        <Row gap={80}>
          <Big size={64} color={C.cash}>
            $100: +73%
          </Big>
          <Big size={64} color={C.muted}>
            $1: +30%
          </Big>
          <Kicker size={26}>2016 → 2025</Kicker>
        </Row>
      </div>
    </Stage>
  );
};

/** Waffle: about 1 in 3 bills is a $100; ~$2 trillion. */
export const C1d: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const fill = useProgress(10, Math.round(d * 0.45));
  const lit = Math.round(fill * 35);
  return (
    <Stage>
      <Row gap={110}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 52px)', gap: 10}}>
          {new Array(100).fill(0).map((_, i) => (
            <div
              key={i}
              style={{
                width: 52,
                height: 52,
                borderRadius: 10,
                background: i < lit ? C.cash : '#ffffff14',
                boxShadow: i < lit ? `0 0 14px ${C.cash}88` : 'none',
              }}
            />
          ))}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, width: 720}}>
          <Kicker>out of 56.6 billion bills</Kicker>
          <Big size={110} color={C.cash}>
            ~1 in 3
          </Big>
          <Kicker color={C.white}>is a hundred</Kicker>
          <div style={{opacity: interpolate(frame, [d * 0.5, d * 0.56], [0, 1], clamp), marginTop: 30}}>
            <Kicker>19.9 billion × $100 =</Kicker>
            <Counter to={1.99} decimals={2} prefix="$" suffix=" trillion" start={Math.round(d * 0.52)} end={Math.round(d * 0.75)} size={110} color={C.gold} />
          </div>
        </div>
      </Row>
    </Stage>
  );
};

/** The sad wallet joke. */
export const C1e: React.FC<BeatProps> = ({d}) => {
  const step = d / 6;
  const item = (delay: number, node: React.ReactNode, rot: number) => (
    <Pop delay={Math.round(delay)}>
      <div style={{transform: `rotate(${rot}deg)`}}>{node}</div>
    </Pop>
  );
  return (
    <Stage gap={50}>
      <Row gap={50}>
        {item(
          step * 1.6,
          <div style={{width: 230, height: 330, background: '#EDEDE6', borderRadius: 8, padding: 20, fontFamily: 'monospace', fontSize: 22, color: '#555', lineHeight: 1.6}}>
            RECEIPT
            <br />
            COFFEE ... 5.75
            <br />
            GUM ...... 1.99
            <br />
            ---------
            <br />
            TOTAL .... 7.74
          </div>,
          -8,
        )}
        {item(
          step * 2.1,
          <div style={{width: 330, height: 210, background: 'linear-gradient(135deg,#3A6BFF,#1B2E7A)', borderRadius: 18, padding: 24}}>
            <Big size={46}>GYM</Big>
            <Kicker size={20} color="#cfe">
              last visit: ???
            </Kicker>
          </div>,
          6,
        )}
        {item(
          step * 2.7,
          <div style={{position: 'relative'}}>
            <Bill value="5" width={420} tone="worn" id="sad5" />
            <svg width="90" height="50" style={{position: 'absolute', left: 165, top: 95}} viewBox="0 0 90 50">
              <path d="M10 40 Q45 5 80 40" stroke="#2F3A2D" strokeWidth="7" fill="none" strokeLinecap="round" />
            </svg>
          </div>,
          -3,
        )}
      </Row>
      <Pop delay={Math.round(step * 4)}>
        <Big size={100} color={C.copperLight}>
          So where are all the hundreds?
        </Big>
      </Pop>
    </Stage>
  );
};
