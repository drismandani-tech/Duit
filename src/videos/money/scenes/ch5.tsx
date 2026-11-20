import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Big, Bill, C, Card, Icon, Kicker, Pop, Row, Slide, Stage, Stamp, clamp, useIn, useProgress} from '../kit';
import type {BeatProps} from './hook';

/** The $100 on the podium... with bigger shadows behind it. */
export const C5a: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const shadows = interpolate(frame, [d * 0.45, d * 0.75], [0, 1], clamp);
  return (
    <Stage gap={0}>
      <div style={{position: 'relative', width: 1200, height: 560}}>
        {[0, 1, 2].map((k) => (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 600 - (560 + k * 140) / 2,
              top: 40 - k * 50,
              width: 560 + k * 140,
              height: 240 + k * 60,
              borderRadius: 20,
              background: '#ffffff',
              opacity: shadows * (0.08 - k * 0.02),
              filter: 'blur(4px)',
            }}
          />
        ))}
        <div style={{position: 'absolute', left: 320, top: 60}}>
          <Pop delay={4}>
            <Bill value="100" width={560} id="pod" shine={(frame % 90) / 60} />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 400, top: 340, width: 400, height: 200, background: C.bgSoft, border: `5px solid ${C.gold}`, borderRadius: '20px 20px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Big size={130} color={C.gold}>
            #1
          </Big>
        </div>
      </div>
      <Big size={80} color={C.muted} style={{opacity: shadows}}>
        ...but it wasn't always the top
      </Big>
    </Stage>
  );
};

/** $500 - $10,000 bills, discontinued 1969. */
export const C5b: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const bills = ['500', '1,000', '5,000', '10,000'];
  const step = (d * 0.3) / 4;
  return (
    <Stage gap={40}>
      <div style={{position: 'relative', width: 1500, height: 420}}>
        {bills.map((b, i) => (
          <div key={b} style={{position: 'absolute', left: i * 300, top: 60 + (i % 2) * 70}}>
            <Pop delay={Math.round(4 + i * step)}>
              <Bill value={b} width={440} id={`big${i}`} rotate={(i - 1.5) * 4} />
            </Pop>
          </div>
        ))}
        <div style={{position: 'absolute', left: 340, top: 140}}>
          <Stamp text="Discontinued 1969" delay={Math.round(d * 0.42)} size={100} />
        </div>
      </div>
      <Row gap={60} style={{opacity: interpolate(frame, [d * 0.3, d * 0.36], [0, 1], clamp)}}>
        <Card color={C.muted} style={{padding: '18px 34px'}}>
          <Kicker>last printed</Kicker>
          <Big size={70}>1945</Big>
        </Card>
        <Card color={C.red} style={{padding: '18px 34px', opacity: interpolate(frame, [d * 0.5, d * 0.56], [0, 1], clamp)}}>
          <Kicker>official reason</Kicker>
          <Big size={70} color={C.red}>
            "Lack of use"
          </Big>
        </Card>
      </Row>
    </Stage>
  );
};

/** Still legal tender, mostly with collectors. */
export const C5c: React.FC<BeatProps> = ({d}) => (
  <Stage gap={40}>
    <Row gap={60}>
      <Pop delay={4}>
        <Icon name="check" size={220} color={C.green} />
      </Pop>
      <Pop delay={10}>
        <Big size={130} color={C.green}>
          Still legal tender
        </Big>
      </Pop>
    </Row>
    <Slide delay={Math.round(d * 0.4)}>
      <div style={{position: 'relative', padding: 40, border: `6px solid ${C.gold}`, borderRadius: 20, background: 'linear-gradient(180deg,#ffffff10,#ffffff04)'}}>
        <Row gap={30}>
          <Bill value="500" width={300} id="col1" />
          <Bill value="1,000" width={300} id="col2" />
        </Row>

      </div>
      <Kicker style={{textAlign: 'center', marginTop: 24}}>mostly with collectors &amp; dealers</Kicker>
    </Slide>
  </Stage>
);

/** Final boss: the $100,000 Gold Certificate. */
export const C5d: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const shake = frame < 30 ? Math.sin(frame * 2.3) * (30 - frame) * 0.6 : 0;
  const hp = useProgress(6, 40);
  const tl = useProgress(Math.round(d * 0.55), Math.round(d * 0.85));
  return (
    <Stage gap={30}>
      <div style={{transform: `translateX(${shake}px)`}}>
        <Kicker color={C.red} size={40} style={{textAlign: 'center'}}>
          Final boss
        </Kicker>
        <div style={{width: 900, height: 26, borderRadius: 26, background: '#ffffff15', margin: '14px auto 30px', overflow: 'hidden'}}>
          <div style={{width: `${hp * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.red}, ${C.gold})`}} />
        </div>
        <Pop delay={2} from={2.2}>
          <Bill value="100,000" width={900} tone="gold" id="boss" shine={(frame % 100) / 70} />
        </Pop>
      </div>
      <Row gap={40} style={{opacity: interpolate(frame, [d * 0.25, d * 0.3], [0, 1], clamp)}}>
        <Kicker color={C.gold}>Gold Certificate · Series 1934</Kicker>
        <Kicker color={C.white}>largest note the BEP ever printed</Kicker>
      </Row>
      <div style={{width: 1000, opacity: tl > 0 ? 1 : 0}}>
        <div style={{position: 'relative', height: 70}}>
          <div style={{position: 'absolute', left: 0, top: 30, height: 10, width: `${tl * 100}%`, background: C.gold, borderRadius: 10}} />
          <div style={{position: 'absolute', left: -10, top: 20, width: 30, height: 30, borderRadius: 30, background: C.gold}} />
          <div style={{position: 'absolute', right: -10, top: 20, width: 30, height: 30, borderRadius: 30, background: tl >= 1 ? C.gold : '#ffffff30'}} />
        </div>
        <Row gap={0} style={{justifyContent: 'space-between'}}>
          <Kicker size={26}>Dec 18, 1934</Kicker>
          <Big size={50} color={C.gold}>
            ~3 weeks
          </Big>
          <Kicker size={26}>Jan 9, 1935</Kicker>
        </Row>
      </div>
    </Stage>
  );
};

/** Only between Federal Reserve Banks; illegal for collectors. */
export const C5e: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const t = (frame % 60) / 60;
  const lock = useIn(Math.round(d * 0.55), 9, 220);
  const bank = (label: string) => (
    <Card color={C.blue} style={{width: 360, padding: '26px 20px'}}>
      <svg width="140" height="120" viewBox="0 0 140 120">
        <path d="M10 40 L70 8 L130 40 Z" fill={C.blue} />
        {[25, 55, 85, 115].map((x) => (
          <rect key={x} x={x - 7} y={48} width={14} height={50} fill={C.blue} />
        ))}
        <rect x={5} y={100} width={130} height={12} fill={C.blue} />
      </svg>
      <Kicker size={26} color={C.white}>
        {label}
      </Kicker>
    </Card>
  );
  return (
    <Stage gap={40}>
      <Row gap={0}>
        {bank('Federal Reserve Bank')}
        <div style={{position: 'relative', width: 560, height: 200}}>
          <div style={{position: 'absolute', left: 20, right: 20, top: 98, borderTop: `5px dashed ${C.gold}88`}} />
          <div style={{position: 'absolute', left: 20 + Math.sin(t * Math.PI) * 330, top: 60}}>
            <Bill value="100,000" width={180} tone="gold" id="shuttle" />
          </div>
        </div>
        {bank('Federal Reserve Bank')}
      </Row>
      <Kicker style={{opacity: interpolate(frame, [d * 0.2, d * 0.28], [0, 1], clamp)}}>
        official transactions only · backed by gold held by the Treasury
      </Kicker>
      <Row gap={40} style={{transform: `scale(${lock})`, opacity: lock}}>
        <Icon name="lock" size={150} color={C.red} />
        <Big size={100} color={C.red}>
          Illegal for collectors
        </Big>
      </Row>
    </Stage>
  );
};

/** Wilson signed the Federal Reserve Act in 1913. Look, don't touch. */
export const C5f: React.FC<BeatProps> = ({d}) => {
  const frame = useCurrentFrame();
  const sign = useProgress(Math.round(d * 0.12), Math.round(d * 0.35));
  const museum = interpolate(frame, [d * 0.6, d * 0.68], [0, 1], clamp);
  return (
    <Stage gap={40}>
      <Row gap={100}>
        <Slide delay={2} dx={-120} dy={0}>
          <div style={{width: 520, height: 600, background: '#EFE6CF', borderRadius: 10, padding: 40, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', color: '#3B2F1C'}}>
            <div style={{fontFamily: 'Anton', fontSize: 50, textAlign: 'center'}}>FEDERAL RESERVE ACT</div>
            <div style={{fontFamily: 'Inter', fontSize: 30, textAlign: 'center', marginBottom: 30}}>December 23, 1913</div>
            {new Array(8).fill(0).map((_, i) => (
              <div key={i} style={{height: 12, background: '#3B2F1C22', borderRadius: 6, margin: '18px 0', width: `${90 - (i % 3) * 12}%`}} />
            ))}
            <svg width="440" height="90" viewBox="0 0 440 90">
              <path
                d="M20 60 C 60 10, 80 80, 120 40 S 180 20, 200 55 S 260 70, 290 30 S 360 50, 420 40"
                stroke="#1D2A6B"
                strokeWidth="5"
                fill="none"
                strokeDasharray="700"
                strokeDashoffset={700 * (1 - sign)}
                strokeLinecap="round"
              />
            </svg>
            <div style={{fontFamily: 'Inter', fontSize: 24, textAlign: 'right'}}>signed: President Wilson</div>
          </div>
        </Slide>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
          <Pop delay={Math.round(d * 0.35)}>
            <Bill value="100,000" width={560} tone="gold" id="wil" />
          </Pop>
          <div style={{opacity: museum, position: 'relative', width: 600, height: 120}}>
            <svg width="600" height="120" viewBox="0 0 600 120">
              <rect x="20" y="20" width="16" height="100" fill={C.gold} />
              <rect x="564" y="20" width="16" height="100" fill={C.gold} />
              <path d="M36 35 Q300 110 564 35" stroke="#B3122E" strokeWidth="14" fill="none" />
            </svg>
          </div>
          <Big size={80} style={{opacity: museum}}>
            Look, <span style={{color: C.red}}>don't touch</span>
          </Big>
        </div>
      </Row>
    </Stage>
  );
};
