import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Icon, Kicker, Pop, Row, Stage, clamp, useIn} from '../kit';
import type {BeatProps} from './hook';

const FACTS = [
  'The $100 outnumbers the $1',
  'Your cash is basically fabric',
  'The $10 dies younger than the $1',
  'A $100,000 bill you can\'t own',
  'The penny: retired, too expensive',
];

/** Recap checklist. */
export const R1: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const step = (d * 0.85) / FACTS.length;
  return (
    <Stage gap={22} style={{alignItems: 'center'}}>
      <Kicker color={C.copperLight}>Recap</Kicker>
      <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
        {FACTS.map((f, i) => {
          const p = interpolate(frame, [i * step + 6, i * step + 18], [0, 1], clamp);
          return (
            <Row key={f} gap={30} style={{justifyContent: 'flex-start', opacity: p, transform: `translateX(${(1 - p) * 80}px)`}}>
              <div style={{width: 80, height: 80, borderRadius: 18, background: C.bgSoft, border: `4px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name="check" size={60} color={C.green} />
              </div>
              <Big size={76}>{f}</Big>
            </Row>
          );
        })}
      </div>
    </Stage>
  );
};

/** You know more about your wallet than almost anyone. */
export const R2: React.FC<BeatProps> = () => {
  const frame = useCurrentFrame();
  const close = useIn(10, 14, 120);
  return (
    <Stage gap={40}>
      <div style={{position: 'relative', width: 560, height: 300}}>
        <div style={{position: 'absolute', left: 70, top: 80 + close * 60}}>
          <Bill value="100" width={420} id="r2" />
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 560, height: 200, borderRadius: 30, background: 'linear-gradient(180deg,#5A3A22,#2E1C10)', border: '5px solid #7A5235', transformOrigin: 'bottom', transform: `perspective(800px) rotateX(${interpolate(close, [0, 1], [70, 0])}deg)`}} />
      </div>
      <Pop delay={20}>
        <Big size={96} style={{textAlign: 'center'}}>
          Now you know <span style={{color: C.copper}}>what's inside</span>
        </Big>
      </Pop>
    </Stage>
  );
};

/** Subscribe. */
export const R3: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const press = interpolate(frame, [d * 0.35, d * 0.4, d * 0.45], [1, 0.9, 1], clamp);
  const done = frame > d * 0.4;
  return (
    <Stage gap={50}>
      <Pop delay={4}>
        <div
          style={{
            transform: `scale(${press})`,
            background: done ? '#333' : C.red,
            color: C.white,
            borderRadius: 30,
            padding: '30px 90px',
            fontFamily: 'Anton',
            fontSize: 110,
            boxShadow: done ? 'none' : `0 0 60px ${C.red}88`,
          }}
        >
          {done ? 'SUBSCRIBED' : 'SUBSCRIBE'}
        </div>
      </Pop>
      <Row gap={50}>
        {['Money', 'Science', 'Tech'].map((t, i) => (
          <Pop key={t} delay={Math.round(d * 0.5 + i * 8)}>
            <Big size={80} color={[C.cash, C.blue, C.copper][i]}>
              {t}
            </Big>
          </Pop>
        ))}
      </Row>
      <Kicker style={{opacity: interpolate(frame, [d * 0.7, d * 0.78], [0, 1], clamp)}}>every source linked in the description</Kicker>
    </Stage>
  );
};

/** Closing question. */
export const R4: React.FC<BeatProps> = () => {
  const frame = useCurrentFrame();
  return (
    <Stage gap={40}>
      <Pop delay={2}>
        <Bill value="20" width={560} tone="worn" id="oldest" rotate={Math.sin(frame / 20) * 3} />
      </Pop>
      <Pop delay={10}>
        <Big size={110} style={{textAlign: 'center'}}>
          How old is your <span style={{color: C.copper}}>oldest bill?</span>
        </Big>
      </Pop>
      <Kicker style={{opacity: interpolate(frame, [30, 40], [0, 1], clamp)}}>tell us in the comments</Kicker>
    </Stage>
  );
};
