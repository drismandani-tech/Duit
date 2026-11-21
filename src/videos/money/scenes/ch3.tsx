import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Card, Counter, Icon, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useIn, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** "PAPER" crossed out. */
export const C3a: React.FC<BeatProps> = () => {
  const cross = useProgress(4, 14);
  return (
    <Stage gap={60}>
      <div style={{position: 'relative'}}>
        <Big size={260} color={C.muted}>
          Paper money
        </Big>
        <div style={{position: 'absolute', left: -20, top: '48%', height: 22, width: `${cross * 106}%`, background: C.red, borderRadius: 20, transform: 'rotate(-4deg)'}} />
      </div>
      <Stamp text="It's not paper" delay={16} size={110} />
    </Stage>
  );
};

/** 75% cotton, 25% linen, red and blue fibers. */
export const C3b: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const un = useProgress(6, Math.round(d * 0.35));
  const R = 160;
  const circ = 2 * Math.PI * R;
  const pie = useProgress(Math.round(d * 0.2), Math.round(d * 0.55));
  return (
    <Stage>
      <Row gap={100}>
        <div style={{position: 'relative', width: 620, height: 520}}>
          <div style={{position: 'absolute', top: 160, opacity: 1 - un}}>
            <Bill value="20" width={620} id="unr" />
          </div>
          <svg width={620} height={520} viewBox="0 0 620 520" style={{position: 'absolute', inset: 0, opacity: un}}>
            {new Array(26).fill(0).map((_, i) => {
              const y0 = 160 + (i / 26) * 270;
              const wave = Math.sin(frame / 14 + i) * 30 * un;
              const col = i === 5 || i === 17 ? C.red : i === 11 || i === 22 ? C.blue : i % 4 === 0 ? '#D8D2BF' : '#F2EEE3';
              return (
                <path
                  key={i}
                  d={`M0 ${y0} C 200 ${y0 - 90 * un + wave}, 420 ${y0 + 90 * un - wave}, 620 ${y0}`}
                  stroke={col}
                  strokeWidth={col === C.red || col === C.blue ? 5 : 7}
                  fill="none"
                  opacity={0.9}
                />
              );
            })}
          </svg>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
          <svg width={400} height={400} viewBox="0 0 400 400">
            <circle cx={200} cy={200} r={R} stroke="#C7B98F" strokeWidth={70} fill="none" strokeDasharray={`${circ * pie} ${circ}`} transform="rotate(-90 200 200)" />
            <circle cx={200} cy={200} r={R} stroke="#F2EEE3" strokeWidth={70} fill="none" strokeDasharray={`${circ * 0.75 * pie} ${circ}`} transform="rotate(-90 200 200)" />
            <text x={200} y={225} textAnchor="middle" fontFamily="Anton" fontSize={80} fill={C.white}>
              75/25
            </text>
          </svg>
          <Row gap={40}>
            <Big size={60} color="#F2EEE3">
              75% cotton
            </Big>
            <Big size={60} color="#C7B98F">
              25% linen
            </Big>
          </Row>
          <Kicker size={26} style={{opacity: interpolate(frame, [d * 0.6, d * 0.68], [0, 1], clamp)}}>
            + tiny <span style={{color: C.red}}>red</span> &amp; <span style={{color: C.blue}}>blue</span> fibers
          </Kicker>
        </div>
      </Row>
    </Stage>
  );
};

/** 4,000 double folds. */
export const C3c: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const end = Math.round(d * 0.6);
  const fold = Math.abs(Math.sin(frame / 4));
  return (
    <Stage gap={40}>
      <div style={{perspective: 1200, height: 300, display: 'flex', alignItems: 'center'}}>
        <div style={{display: 'flex'}}>
          <div style={{width: 300, overflow: 'hidden', transformOrigin: 'right', transform: `rotateY(${frame < end ? fold * 150 : 0}deg)`}}>
            <Bill value="1" width={600} id="fl" />
          </div>
          <div style={{width: 300, overflow: 'hidden'}}>
            <div style={{marginLeft: -300}}>
              <Bill value="1" width={600} id="fr" />
            </div>
          </div>
        </div>
      </div>
      <Counter to={4000} start={6} end={end} size={200} color={C.copperLight} />
      <Kicker>double folds to tear a bill</Kicker>
      <div style={{position: 'absolute', right: 120, top: 120}}>
        <Stamp text="Don't try this with a $100" delay={Math.round(d * 0.7)} size={44} color={C.red} rotate={8} />
      </div>
    </Stage>
  );
};

/** 1 gram each, 454 per pound. */
export const C3d: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const phase2 = Math.round(d * 0.42);
  const showPhase2 = frame >= phase2;
  const tilt = Math.sin(frame / 18) * 2;
  return (
    <Stage>
      {!showPhase2 ? (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
          <div style={{position: 'relative', width: 1200, height: 420}}>
            <div style={{position: 'absolute', left: 500, top: 0}}>
              <Icon name="scale" size={200} color={C.muted} />
            </div>
            <div style={{position: 'absolute', left: 0, top: 120, transform: `rotate(${tilt}deg)`, width: 1200, display: 'flex', justifyContent: 'space-between'}}>
              <Pop delay={6}>
                <Bill value="1" width={400} id="w1" />
              </Pop>
              <Pop delay={14}>
                <Bill value="100" width={400} id="w100" />
              </Pop>
            </div>
            <Row gap={560} style={{position: 'absolute', top: 330, left: 0, width: 1200}}>
              <Big size={80}>1 g</Big>
              <Big size={80}>1 g</Big>
            </Row>
          </div>
          <Kicker color={C.white}>same weight, any bill</Kicker>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
          <Pop delay={phase2}>
            <Big size={110}>
              454 bills = <span style={{color: C.copper}}>1 pound</span>
            </Big>
          </Pop>
          <Row gap={80}>
            <Slide delay={phase2 + 20} dx={-150} dy={0}>
              <Card color={C.muted} style={{width: 600}}>
                <Kicker>a pound of $1s</Kicker>
                <Counter to={454} prefix="$" start={phase2 + 24} end={phase2 + 60} size={120} />
              </Card>
            </Slide>
            <Slide delay={phase2 + 45} dx={150} dy={0}>
              <Card color={C.gold} style={{width: 600}}>
                <Kicker>a pound of $100s</Kicker>
                <Counter to={45400} prefix="$" start={phase2 + 50} end={phase2 + 95} size={120} color={C.gold} />
              </Card>
            </Slide>
          </Row>
        </div>
      )}
    </Stage>
  );
};

/** Stack of every $100 vs the ISS. */
export const C3e: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const rise = useProgress(Math.round(d * 0.3), Math.round(d * 0.85), (t) => t * t);
  const miles = 1000 * rise; // shown as "1,000+"
  // camera: 0..1000 miles mapped to screen, ISS at 250
  const H = 640;
  const scale = H / 1050;
  const issY = H - 250 * scale;
  return (
    <Stage gap={10}>
      <Row gap={100} style={{alignItems: 'flex-end'}}>
        <div style={{position: 'relative', width: 800, height: H}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: issY, borderTop: `4px dashed ${C.blue}`}} />
          <div style={{position: 'absolute', left: 20, top: issY - 140, display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon name="station" size={120} color={C.blue} />
            <Kicker color={C.blue} size={28}>Space station ~250 mi</Kicker>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 660,
              bottom: 0,
              width: 120,
              height: miles * scale,
              background: `repeating-linear-gradient(0deg, ${C.cash} 0 6px, ${C.cashDark} 6px 9px)`,
              borderRadius: '8px 8px 0 0',
              boxShadow: `0 0 30px ${C.cash}88`,
            }}
          />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: -4, height: 8, background: C.muted}} />
        </div>
        <div style={{width: 640, display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40}}>
          <Pop delay={4}>
            <Card color={C.muted} style={{textAlign: 'left'}}>
              <Kicker>1 mile of bills</Kicker>
              <Big size={80}>14.5 million+</Big>
            </Card>
          </Pop>
          <div style={{opacity: interpolate(frame, [d * 0.3, d * 0.36], [0, 1], clamp)}}>
            <Kicker>every $100 in circulation, stacked</Kicker>
            <Big size={120} color={C.cash}>
              {rise >= 1 ? '1,000+ mi' : `${Math.round(miles).toLocaleString('en-US')} mi`}
            </Big>
          </div>
        </div>
      </Row>
    </Stage>
  );
};

/** ~22,000 tons, a cargo ship. */
export const C3f: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 10) * 8;
  const s = useIn(Math.round(d * 0.45));
  return (
    <Stage gap={30}>
      <Kicker>all $100 bills together weigh</Kicker>
      <Counter to={22000} start={4} end={Math.round(d * 0.4)} prefix="~" suffix=" tons" size={170} color={C.gold} />
      <div style={{transform: `translateY(${bob}px) scale(${s})`, opacity: s}}>
        <Icon name="ship" size={300} color={C.blue} />
      </div>
      <Big size={60} color={C.muted} style={{opacity: s}}>
        Not a wallet. A cargo ship.
      </Big>
    </Stage>
  );
};
