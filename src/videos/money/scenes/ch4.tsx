import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Card, Icon, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** A fresh bill turns old and worn. */
export const C4a: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const age = useProgress(10, Math.round(d * 0.7));
  return (
    <Stage gap={40}>
      <div style={{position: 'relative', width: 760, height: 330}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - age}}>
          <Bill value="20" width={760} id="new20" shine={(frame % 80) / 50} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: age, transform: `rotate(${age * -3}deg)`, filter: `sepia(${age * 0.5})`}}>
          <Bill value="20" width={760} tone="worn" id="old20" />
          <svg width="760" height="330" viewBox="0 0 760 330" style={{position: 'absolute', inset: 0}}>
            <path d="M380 0 L370 330 M0 160 L760 175" stroke="#00000055" strokeWidth="4" />
            <path d="M120 40 l40 30 l-20 40" stroke="#00000044" strokeWidth="3" fill="none" />
          </svg>
        </div>
      </div>
      <Big size={110}>
        Bills <span style={{color: C.red}}>wear out</span>
      </Big>
      <Kicker>and the Fed estimates how long each one lasts</Kicker>
    </Stage>
  );
};

const LIFE = [
  ['$1', 7.2],
  ['$5', 5.8],
  ['$10', 5.7],
  ['$20', 11.1],
  ['$50', 14.9],
  ['$100', 24.0],
] as const;

/** Lifespan bars, revealed one by one. */
export const C4b: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const step = (d * 0.85) / LIFE.length;
  return (
    <Stage gap={26}>
      <Kicker>estimated lifespan in years · Federal Reserve, May 2025</Kicker>
      {LIFE.map(([name, yrs], i) => {
        const start = 8 + i * step;
        const p = interpolate(frame, [start, start + 24], [0, 1], {...clamp});
        const color = yrs < 7.2 ? C.red : yrs >= 20 ? C.gold : C.cash;
        return (
          <div key={name} style={{opacity: Math.min(1, p * 3)}}>
            <Row gap={24}>
              <div style={{width: 170, textAlign: 'right'}}>
                <Big size={64}>{name}</Big>
              </div>
              <div style={{width: 1150, height: 60, borderRadius: 14, background: '#ffffff10', overflow: 'hidden', position: 'relative'}}>
                <div style={{width: `${(yrs / 24) * 100 * p}%`, height: '100%', borderRadius: 14, background: color, boxShadow: `0 0 24px ${color}88`}} />
              </div>
              <div style={{width: 220}}>
                <Big size={64} color={color}>
                  {(yrs * p).toFixed(1)} yrs
                </Big>
              </div>
            </Row>
          </div>
        );
      })}
    </Stage>
  );
};

/** The 5 and 10 die younger than the 1. */
export const C4c: React.FC<BeatProps> = ({d}) => (
  <Stage gap={50}>
    <Row gap={60}>
      <Slide delay={4} dy={60}>
        <Card color={C.muted} style={{width: 420}}>
          <Big size={90}>$1</Big>
          <Big size={110} color={C.cash}>
            7.2
          </Big>
          <Kicker>years</Kicker>
        </Card>
      </Slide>
      <Slide delay={14} dy={60}>
        <Card color={C.red} style={{width: 420}}>
          <Big size={90}>$5</Big>
          <Big size={110} color={C.red}>
            5.8
          </Big>
          <Kicker>years</Kicker>
        </Card>
      </Slide>
      <Slide delay={22} dy={60}>
        <Card color={C.red} style={{width: 420}}>
          <Big size={90}>$10</Big>
          <Big size={110} color={C.red}>
            5.7
          </Big>
          <Kicker>years</Kicker>
        </Card>
      </Slide>
    </Row>
    <Stamp text="Lives fast, retires at 5.7" delay={Math.round(d * 0.5)} size={70} color={C.copper} rotate={-4} />
  </Stage>
);

/** 24 vs 7.2: more than 3x. Safe vs pockets. */
export const C4d: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const p = useProgress(6, Math.round(d * 0.35));
  return (
    <Stage gap={40}>
      <Row gap={120} style={{alignItems: 'flex-end'}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
          <div style={{width: 200, height: 520 * (7.2 / 24) * p, background: C.muted, borderRadius: 16}} />
          <Big size={70}>$1 · 7.2</Big>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
          <div style={{width: 200, height: 520 * p, background: C.gold, borderRadius: 16, boxShadow: `0 0 40px ${C.gold}66`}} />
          <Big size={70} color={C.gold}>
            $100 · 24
          </Big>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 30, paddingBottom: 30, opacity: interpolate(frame, [d * 0.35, d * 0.42], [0, 1], clamp)}}>
          <Big size={200} color={C.copperLight}>
            3.3×
          </Big>
          <Kicker color={C.white}>longer life</Kicker>
          <Row gap={30} style={{opacity: interpolate(frame, [d * 0.55, d * 0.62], [0, 1], clamp)}}>
            <Icon name="safe" size={130} color={C.gold} />
            <Kicker size={28}>less handling = less wear</Kicker>
          </Row>
        </div>
      </Row>
    </Stage>
  );
};

/** The $2 bill: lifespan unknown. */
export const C4e: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [d * 0.45, d * 0.95], [-300, 1500], clamp);
  return (
    <Stage gap={40}>
      <Row gap={80}>
        <Pop delay={4}>
          <Bill value="2" width={560} id="two" />
        </Pop>
        <Pop delay={16}>
          <div>
            <Kicker>estimated lifespan</Kicker>
            <Big size={220} color={C.copperLight}>
              ???
            </Big>
          </div>
        </Pop>
      </Row>
      <Stamp text="Not enough data" delay={Math.round(d * 0.25)} size={60} color={C.red} rotate={-3} />
      {/* blurry cryptid silhouette walking across, holding a bill */}
      <svg width="260" height="320" viewBox="0 0 260 320" style={{position: 'absolute', left: walk, bottom: 40, filter: 'blur(3px)', opacity: 0.8, transform: 'scale(0.75)'}}>
        <ellipse cx="130" cy="60" rx="45" ry="50" fill="#3A2B20" />
        <path d="M70 100 Q130 80 190 100 L210 220 Q130 240 50 220 Z" fill="#3A2B20" />
        <path d="M70 110 L20 200 M190 110 L240 180" stroke="#3A2B20" strokeWidth="34" strokeLinecap="round" />
        <path d="M90 220 L80 310 M170 220 L180 310" stroke="#3A2B20" strokeWidth="38" strokeLinecap="round" transform={`rotate(${Math.sin(frame / 5) * 6} 130 220)`} />
        <rect x="225" y="160" width="60" height="28" rx="4" fill={C.cash} transform="rotate(-20 240 175)" />
      </svg>
    </Stage>
  );
};
