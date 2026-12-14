import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Card, Icon, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** Dollars flying out of the U.S. to the rest of the world. */
export const C2a: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const bar = useProgress(Math.round(d * 0.45), Math.round(d * 0.8));
  return (
    <Stage gap={40}>
      <div style={{position: 'relative', width: 1400, height: 440}}>
        <div style={{position: 'absolute', left: 560, top: 30}}>
          <Icon name="globe" size={380} color={C.blue} />
        </div>
        {new Array(18).fill(0).map((_, i) => {
          const t = ((frame + i * 13) % 80) / 80;
          const ang = random(`a${i}`) * Math.PI * 2;
          const r = 120 + t * 520;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 750 + Math.cos(ang) * r - 30,
                top: 220 + Math.sin(ang) * r * 0.5 - 30,
                fontFamily: 'Anton',
                fontSize: 60,
                color: C.cash,
                opacity: (1 - t) * Math.min(1, frame / 20),
              }}
            >
              $
            </div>
          );
        })}
      </div>
      <div style={{width: 1300}}>
        <Kicker style={{marginBottom: 16}}>Share of U.S. cash value held outside the U.S. (estimate)</Kicker>
        <div style={{position: 'relative', height: 70, borderRadius: 70, background: '#ffffff12', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 * bar}%`, background: C.cash}} />
          <div style={{position: 'absolute', left: `${50 * bar}%`, top: 0, bottom: 0, width: `${16.7 * bar}%`, background: `repeating-linear-gradient(45deg, ${C.cash}99 0 14px, ${C.cash}44 14px 28px)`}} />
        </div>
        <Row gap={0} style={{justifyContent: 'space-between', marginTop: 14, opacity: bar}}>
          <Big size={56} color={C.cash}>
            1/2 to 2/3
          </Big>
          <Kicker>source: uscurrency.gov</Kicker>
        </Row>
      </div>
    </Stage>
  );
};

/** At least half isn't even in America. */
export const C2b: React.FC<BeatProps> = ({d}) => {
  const p = useProgress(6, Math.round(d * 0.5));
  const R = 190;
  const circ = 2 * Math.PI * R;
  return (
    <Stage>
      <Row gap={120}>
        <svg width={460} height={460} viewBox="0 0 460 460">
          <circle cx={230} cy={230} r={R} stroke="#ffffff18" strokeWidth={70} fill="none" />
          <circle
            cx={230}
            cy={230}
            r={R}
            stroke={C.cash}
            strokeWidth={70}
            fill="none"
            strokeDasharray={`${circ * 0.5 * p} ${circ}`}
            transform="rotate(-90 230 230)"
            style={{filter: `drop-shadow(0 0 20px ${C.cash})`}}
          />
          <text x={230} y={250} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={C.white}>
            {Math.round(50 * p)}%+
          </text>
        </svg>
        <div style={{width: 760}}>
          <Big size={130}>
            At least <span style={{color: C.cash}}>half</span>
          </Big>
          <Big size={70} color={C.muted} style={{marginTop: 20}}>
            of America's cash (by value) is outside America
          </Big>
        </div>
      </Row>
    </Stage>
  );
};

/** Same stack size, very different value. */
export const C2c: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const grow = useProgress(10, Math.round(d * 0.5));
  const stack = (v: string, total: string, color: string, delay: number, tone: 'cash' | 'gold') => (
    <Slide delay={delay} dy={80}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
        <div style={{position: 'relative', width: 420, height: 330}}>
          {new Array(12).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 0, bottom: i * 16 * grow}}>
              <Bill value={v} width={420} id={`st${v}${i}`} tone={tone === 'gold' ? 'cash' : 'cash'} />
            </div>
          ))}
        </div>
        <Kicker>1,000 bills of ${v}</Kicker>
        <Big size={100} color={color}>
          {total}
        </Big>
      </div>
    </Slide>
  );
  return (
    <Stage gap={30}>
      <Row gap={200}>
        {stack('1', '$1,000', C.muted, 4, 'cash')}
        {stack('100', '$100,000', C.gold, 16, 'gold')}
      </Row>
      <Kicker color={C.copperLight} style={{opacity: interpolate(frame, [d * 0.55, d * 0.62], [0, 1], clamp)}}>
        same space · 100× the value
      </Kicker>
    </Stage>
  );
};

/** Shopping bill vs storage bill. */
export const C2d: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const second = Math.round(d * 0.4);
  return (
    <Stage>
      <Row gap={90}>
        <Slide dx={-200} dy={0} delay={2}>
          <Card color={C.muted} style={{width: 700, height: 560}}>
            <Kicker>the $1 bill</Kicker>
            <div style={{height: 300, position: 'relative'}}>
              <div style={{position: 'absolute', top: 70, left: 120 + Math.sin(frame / 8) * 120}}>
                <Bill value="1" width={340} id="shop1" rotate={Math.sin(frame / 8) * 12} />
              </div>
            </div>
            <Big size={80}>Works 9 to 5</Big>
            <Kicker size={26}>hand to hand, all day</Kicker>
          </Card>
        </Slide>
        <Slide dx={200} dy={0} delay={second}>
          <Card color={C.gold} style={{width: 700, height: 560}}>
            <Kicker>the $100 bill</Kicker>
            <div style={{height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              <Icon name="safe" size={250} color={C.gold} />
              <svg width="120" height="40" viewBox="0 0 120 40" style={{position: 'absolute', top: 92}}>
                <rect x="5" y="5" width="45" height="25" rx="10" fill="#000" stroke={C.white} strokeWidth="3" />
                <rect x="70" y="5" width="45" height="25" rx="10" fill="#000" stroke={C.white} strokeWidth="3" />
                <line x1="50" y1="14" x2="70" y2="14" stroke={C.white} strokeWidth="4" />
              </svg>
            </div>
            <Big size={80} color={C.gold}>
              The retired uncle
            </Big>
            <Kicker size={26}>lives in a safe</Kicker>
          </Card>
        </Slide>
      </Row>
    </Stage>
  );
};

/** What is a bill made of? */
export const C2e: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const mag = interpolate(frame, [d * 0.35, d * 0.8], [0, 1], clamp);
  return (
    <Stage gap={40}>
      <div style={{position: 'relative'}}>
        <Bill value="100" width={760} id="mag" />
        <div
          style={{
            position: 'absolute',
            left: 100 + mag * 380,
            top: 40 + Math.sin(mag * 6) * 30,
            width: 260,
            height: 260,
            borderRadius: 260,
            border: `14px solid ${C.white}`,
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(0px)',
            opacity: mag > 0 ? 1 : 0,
          }}
        />
      </div>
      <Pop delay={Math.round(d * 0.4)}>
        <Big size={110}>
          What is it <span style={{color: C.copper}}>made of?</span>
        </Big>
      </Pop>
      <div style={{position: 'absolute', top: 60, right: 80}}>
        <Stamp text="Remember this" delay={6} color={C.gold} size={50} rotate={6} />
      </div>
    </Stage>
  );
};

