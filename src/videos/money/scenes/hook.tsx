import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Coin} from '../../../components/Coin';
import {Big, Bill, C, Counter, Kicker, Pop, Row, Stage, clamp, useIn} from '../kit';

export type BeatProps = {d: number};

/** "There are more hundred-dollar bills than one-dollar bills." */
export const H1: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const flip = useIn(Math.round(d * 0.55), 10, 200);
  return (
    <Stage gap={40}>
      <Row gap={120}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
          <Pop delay={4}>
            <Bill value="100" width={520} id="h1a" shine={(frame % 90) / 60} rotate={-4} />
          </Pop>
          <Counter to={19.9} decimals={1} suffix="B" start={10} end={60} size={130} color={C.cash} />
        </div>
        <Big size={200} color={C.copper} style={{transform: `scale(${interpolate(flip, [0, 1], [0.3, 1])})`, opacity: flip}}>
          &gt;
        </Big>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
          <Pop delay={12}>
            <Bill value="1" width={520} id="h1b" rotate={4} />
          </Pop>
          <Counter to={15.2} decimals={1} suffix="B" start={18} end={60} size={130} color={C.muted} />
        </div>
      </Row>
      <Kicker style={{opacity: interpolate(frame, [70, 85], [0, 1], clamp)}}>bills in circulation, end of 2025</Kicker>
    </Stage>
  );
};

const Tile: React.FC<{delay: number; label: string; children: React.ReactNode}> = ({delay, label, children}) => (
  <Pop delay={delay}>
    <div
      style={{
        width: 380,
        height: 380,
        borderRadius: 36,
        background: C.bgSoft,
        border: `4px solid ${C.copper}66`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
      }}
    >
      <div style={{height: 200, display: 'flex', alignItems: 'center'}}>{children}</div>
      <Kicker size={30} color={C.white}>
        {label}
      </Kicker>
    </div>
  </Pop>
);

/** Trailer of what is coming. */
export const H2: React.FC<BeatProps> = ({d}) => {
  const step = d / 5;
  const frame = useCurrentFrame();
  return (
    <Stage>
      <Row gap={36}>
        <Tile delay={Math.round(step * 0.6)} label="Not paper">
          <svg width="200" height="200" viewBox="0 0 200 200">
            {new Array(9).fill(0).map((_, i) => (
              <path
                key={i}
                d={`M10 ${30 + i * 18} C 60 ${10 + i * 18 + Math.sin(frame / 10 + i) * 12}, 140 ${50 + i * 18}, 190 ${30 + i * 18}`}
                stroke={i % 3 === 0 ? C.red : i % 3 === 1 ? C.blue : C.cashLight}
                strokeWidth="5"
                fill="none"
                opacity="0.9"
              />
            ))}
          </svg>
        </Tile>
        <Tile delay={Math.round(step * 1.4)} label="Life expectancy">
          <svg width="160" height="200" viewBox="0 0 160 200">
            <path d="M20 10 H140 M20 190 H140 M30 10 C30 80 130 120 130 190 M130 10 C130 80 30 120 30 190" stroke={C.white} strokeWidth="8" fill="none" />
            <path d="M50 40 H110 L80 95 Z" fill={C.copper} />
            <path d="M80 140 L115 180 H45 Z" fill={C.copper} />
          </svg>
        </Tile>
        <Tile delay={Math.round(step * 2.3)} label="Illegal to own">
          <Bill value="100,000" width={320} tone="gold" id="h2g" />
        </Tile>
        <Tile delay={Math.round(step * 3.3)} label="Too expensive">
          <Coin size={190} id="h2c" />
        </Tile>
      </Row>
    </Stage>
  );
};

/** Title card: open the wallet. */
export const H3: React.FC<BeatProps> = () => {
  const frame = useCurrentFrame();
  const open = useIn(4, 14, 120);
  const billsUp = useIn(14, 12, 120);
  return (
    <Stage gap={20}>
      <div style={{position: 'relative', width: 700, height: 340}}>
        {[-1, 0, 1].map((k) => (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 140 + k * 70,
              top: 120 - billsUp * (150 + Math.abs(k) * -30),
              transform: `rotate(${k * 10 * billsUp}deg)`,
            }}
          >
            <Bill value={k === 0 ? '100' : k < 0 ? '1' : '5'} width={420} id={`h3${k}`} />
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 160,
            width: 540,
            height: 200,
            borderRadius: 30,
            background: 'linear-gradient(180deg,#5A3A22,#2E1C10)',
            border: '5px solid #7A5235',
            transformOrigin: 'bottom',
            transform: `perspective(800px) rotateX(${(1 - open) * 70}deg)`,
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          }}
        />
      </div>
      <Pop delay={24}>
        <Kicker size={36} color={C.copperLight}>
          Weird truths about
        </Kicker>
      </Pop>
      <Pop delay={30}>
        <Big size={130} style={{textAlign: 'center'}}>
          The money in <span style={{color: C.cash}}>your wallet</span>
        </Big>
      </Pop>
    </Stage>
  );
};
