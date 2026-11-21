import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {Bill3D} from '../Bill3D';
import {Camera, clamp, Headline, Label, Layer, lerp, Num, Source, useSpring, useT} from '../core';
import {Flash} from '../frame';
import {MONO, P, SANS, SERIF} from '../theme';

export type BeatProps = {d: number};

/** "There are more hundred-dollar bills out there than one-dollar bills." */
export const PH1: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const a = useSpring(0, {damping: 16, stiffness: 70});
  const b = useSpring(10, {damping: 16, stiffness: 70});
  const swap = useT(Math.round(d * 0.5), Math.round(d * 0.5) + 24, 'inOut');
  return (
    <>
      <Camera d={d} push={140}>
        <Layer z={-260}>
          <Bill3D value="1" id="ph1a" w={620} x={lerp(900, 330, b)} y={-60} rz={8} ry={-28} tone="green" opacity={lerp(1, 0.55, swap)} />
        </Layer>
        <Layer z={60}>
          <Bill3D value="100" id="ph1b" w={760} x={lerp(-1100, -330, a)} y={-40} rz={-7} ry={24} rx={8} />
        </Layer>
        <Layer z={200} y={215}>
          <div style={{display: 'flex', gap: 260, alignItems: 'flex-end'}}>
            <div style={{textAlign: 'right'}}>
              <Label delay={18} color={P.green}>$100 bills</Label>
              <Num to={19.9} decimals={1} suffix="B" start={18} end={60} size={150} color={P.green} />
            </div>
            <div>
              <Label delay={26}>$1 bills</Label>
              <Num to={15.2} decimals={1} suffix="B" start={26} end={64} size={150} color={P.dim} />
            </div>
          </div>
        </Layer>
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
        <div style={{opacity: interpolate(f, [d * 0.42, d * 0.5], [0, 1], clamp)}}>
          <Headline text="More *hundreds* than ones." delay={Math.round(d * 0.42)} size={84} />
        </div>
      </AbsoluteFill>
      <Source delay={24}>Federal Reserve, end of 2025</Source>
    </>
  );
};

const TRAILER = [
  {n: '01', title: 'Not really paper', key: 'fabric'},
  {n: '02', title: 'A life expectancy', key: 'clock'},
  {n: '03', title: 'Illegal to own', key: 'gold'},
  {n: '04', title: 'Too expensive to make', key: 'coin'},
];

const TrailerArt: React.FC<{k: string}> = ({k}) => {
  const f = useCurrentFrame();
  if (k === 'fabric')
    return (
      <svg width="260" height="170" viewBox="0 0 260 170">
        {new Array(14).fill(0).map((_, i) => (
          <path
            key={i}
            d={`M0 ${15 + i * 11} C 80 ${i * 11 + Math.sin(f / 9 + i) * 14}, 170 ${30 + i * 11}, 260 ${15 + i * 11}`}
            stroke={i === 4 ? P.red : i === 9 ? P.blue : P.paper}
            strokeOpacity={i === 4 || i === 9 ? 1 : 0.55}
            strokeWidth={i === 4 || i === 9 ? 3 : 2}
            fill="none"
          />
        ))}
      </svg>
    );
  if (k === 'clock') {
    const ang = (f * 6) % 360;
    return (
      <svg width="170" height="170" viewBox="0 0 170 170">
        <circle cx="85" cy="85" r="70" fill="none" stroke={P.paper} strokeOpacity="0.5" strokeWidth="3" />
        {new Array(12).fill(0).map((_, i) => (
          <line key={i} x1="85" y1="22" x2="85" y2={i % 3 === 0 ? 36 : 30} stroke={P.paper} strokeWidth="3" transform={`rotate(${i * 30} 85 85)`} />
        ))}
        <line x1="85" y1="85" x2="85" y2="34" stroke={P.copper} strokeWidth="5" strokeLinecap="round" transform={`rotate(${ang} 85 85)`} />
        <circle cx="85" cy="85" r="6" fill={P.copper} />
      </svg>
    );
  }
  if (k === 'gold')
    return (
      <div style={{position: 'relative', width: 280, height: 170, perspective: 800}}>
        <Bill3D value="100,000" id="trg" w={260} tone="gold" shadow={false} rx={10} ry={-14} />
      </div>
    );
  return (
    <svg width="170" height="170" viewBox="0 0 170 170">
      <defs>
        <radialGradient id="tcoin" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFD2A8" />
          <stop offset="0.5" stopColor={P.copper} />
          <stop offset="1" stopColor="#6E3512" />
        </radialGradient>
      </defs>
      <circle cx="85" cy="85" r="72" fill="url(#tcoin)" />
      <circle cx="85" cy="85" r="60" fill="none" stroke="#6E3512" strokeOpacity="0.5" strokeDasharray="2 5" strokeWidth="2" />
      <text x="85" y="104" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="58" fill="#5A2A0C">
        1¢
      </text>
    </svg>
  );
};

/** Teaser of the chapters: cards swing into a 3D arc as each topic is mentioned. */
export const PH2: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const starts = [0.1, 0.3, 0.52, 0.74].map((x) => Math.round(d * x));
  return (
    <Camera d={d} push={120}>
      {TRAILER.map((c, i) => {
        const s = interpolate(f, [starts[i], starts[i] + 22], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 4)});
        const active = f >= starts[i] && (i === 3 || f < starts[i + 1]);
        const angle = (i - 1.5) * 16;
        const x = (i - 1.5) * 430;
        return (
          <Layer key={c.n} z={lerp(-900, active ? 80 : -40, s)} x={x} y={lerp(160, 0, s)}>
            <div
              style={{
                width: 380,
                height: 470,
                borderRadius: 30,
                transform: `rotateY(${-angle * s}deg)`,
                background: 'linear-gradient(165deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))',
                boxShadow: `inset 0 0 0 1.5px ${active ? P.green + 'AA' : 'rgba(255,255,255,0.12)'}, 0 40px 90px rgba(0,0,0,0.6)`,
                opacity: s,
                display: 'flex',
                flexDirection: 'column',
                padding: 34,
                justifyContent: 'space-between',
              }}
            >
              <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: '0.2em', color: active ? P.green : P.faint}}>{c.n}</div>
              <div style={{height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <TrailerArt k={c.key} />
              </div>
              <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 50, lineHeight: 1.05, color: P.paper}}>{c.title}</div>
            </div>
          </Layer>
        );
      })}
    </Camera>
  );
};

/** Title: a burst of bills, then the series title. */
export const PH3: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const burst = useT(0, 30);
  return (
    <>
      <Camera d={d} push={200}>
        {new Array(14).fill(0).map((_, i) => {
          const ang = random(`ang${i}`) * Math.PI * 2;
          const dist = 380 + random(`dist${i}`) * 560;
          const val = ['1', '5', '20', '100'][i % 4];
          return (
            <Layer key={i} z={lerp(-200, -600 + random(`z${i}`) * 700, burst)}>
              <Bill3D
                value={val}
                id={`ph3${i}`}
                w={300}
                x={Math.cos(ang) * dist * burst}
                y={Math.sin(ang) * dist * 0.6 * burst}
                rz={random(`rz${i}`) * 360 * burst}
                rx={random(`rx${i}`) * 60}
                ry={random(`ry${i}`) * 80 + f * 0.6}
                shadow={false}
                opacity={0.85}
              />
            </Layer>
          );
        })}
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24, paddingBottom: 80}}>
        <Label delay={2} color={P.green}>A Duit explainer</Label>
        <Headline text="Weird truths about" delay={2} size={96} stagger={2} />
        <Headline text="the money in your *wallet.*" delay={8} size={130} stagger={2} />
      </AbsoluteFill>
      <Flash at={2} />
    </>
  );
};

export const _unused = SANS;
