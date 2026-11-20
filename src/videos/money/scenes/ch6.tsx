import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Coin} from '../../../components/Coin';
import {Big, Bill, C, Card, Counter, Icon, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** From the biggest bill to the smallest coin. */
export const C6a: React.FC<BeatProps> = ({d}) => {
  const p = useProgress(2, Math.min(40, Math.round(d * 0.8)));
  return (
    <Stage>
      <div style={{position: 'relative', width: 1200, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', transform: `scale(${1 - p * 0.95})`, opacity: 1 - p}}>
          <Bill value="100,000" width={900} tone="gold" id="shrink" />
        </div>
        <div style={{position: 'absolute', transform: `scale(${p})`, opacity: p}}>
          <Coin size={360} id="grow" spin={(1 - p) * 360} />
        </div>
      </div>
    </Stage>
  );
};

/** Nov 12, 2025: the final penny, 232 years. */
export const C6b: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  return (
    <Stage gap={30}>
      <Row gap={100}>
        <Pop delay={4}>
          <Coin size={340} id="last" shine={((frame - 20) % 70) / 50} />
        </Pop>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <Kicker>Philadelphia Mint</Kicker>
          <Big size={90}>Nov 12, 2025</Big>
          <Row gap={20} style={{justifyContent: 'flex-start'}}>
            <Counter to={232} start={Math.round(d * 0.3)} end={Math.round(d * 0.7)} size={170} color={C.copper} />
            <Big size={80} color={C.white}>
              years
            </Big>
          </Row>
        </div>
      </Row>
      <Stamp text="Final circulating penny" delay={Math.round(d * 0.72)} size={70} color={C.copper} rotate={-3} />
    </Stage>
  );
};

/** 1.42c to 3.69c. A magic trick in reverse. */
export const C6c: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const cost = interpolate(frame, [d * 0.15, d * 0.45], [1.42, 3.69], clamp);
  const hat = interpolate(frame, [d * 0.68, d * 0.75], [0, 1], clamp);
  return (
    <Stage gap={40}>
      <Kicker>cost to make one penny · U.S. Mint</Kicker>
      <Row gap={80}>
        <Card color={C.copper} style={{width: 420}}>
          <Kicker>value</Kicker>
          <Big size={170} color={C.copper}>
            1¢
          </Big>
        </Card>
        <Big size={120} color={C.muted}>
          vs
        </Big>
        <Card color={cost > 2 ? C.red : C.copper} style={{width: 520}}>
          <Kicker>{cost < 3.69 ? 'cost, a decade ago → now' : 'cost now'}</Kicker>
          <Big size={170} color={cost > 2 ? C.red : C.copper}>
            {cost.toFixed(2)}¢
          </Big>
        </Card>
      </Row>
      <Row gap={30} style={{opacity: hat, transform: `translateY(${(1 - hat) * 40}px)`}}>
        <Icon name="hat" size={150} color={C.white} />
        <Big size={70}>A magic trick in reverse</Big>
      </Row>
    </Stage>
  );
};

/** Don't panic: still legal tender, ~300 billion out there. */
export const C6d: React.FC<BeatProps> = ({d}) => (
  <Stage gap={40}>
    <Row gap={90}>
      <Pop delay={4}>
        <Icon name="jar" size={340} color={C.white} />
      </Pop>
      <div style={{display: 'flex', flexDirection: 'column', gap: 30}}>
        <Slide delay={Math.round(d * 0.15)} dx={100} dy={0}>
          <Row gap={20} style={{justifyContent: 'flex-start'}}>
            <Icon name="check" size={90} color={C.green} />
            <Big size={80} color={C.green}>
              Still legal tender
            </Big>
          </Row>
        </Slide>
        <Slide delay={Math.round(d * 0.3)} dx={100} dy={0}>
          <Row gap={20} style={{justifyContent: 'flex-start'}}>
            <Counter to={300} start={Math.round(d * 0.3)} end={Math.round(d * 0.5)} prefix="~" suffix=" billion" size={80} color={C.copper} />
            <Kicker>pennies still out there</Kicker>
          </Row>
        </Slide>
        <Slide delay={Math.round(d * 0.5)} dx={100} dy={0}>
          <Big size={60} color={C.muted}>
            Prices can still end in 1¢
          </Big>
        </Slide>
        <Slide delay={Math.round(d * 0.7)} dx={100} dy={0}>
          <Big size={60} color={C.muted}>
            + collector pennies, in small numbers
          </Big>
        </Slide>
      </div>
    </Row>
  </Stage>
);
