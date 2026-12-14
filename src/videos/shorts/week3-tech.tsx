/**
 * Week 3 (tech) Shorts, v5 visual standard + week-3 fixes:
 * everyday object on frame 0, second hook at 3-5 s with big text, readable on mute, 25-29 s, seamless loop.
 * Before the voiceover exists, timing is estimated from the script.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, HAND, Note, Sfx, Stamp, TYPE, Typed, back, cl, lerp, out, prog, roll} from '../money/archive/kit';
import {Bulb, Magnifier} from './art';
import {BrickPhone, Bubble, CoffeeMachine, CRT, ErrorScreen, Gavel, Logbook, Moth, Mug, MuseumCase, OldCam, Phone, PixelPot, PriceTag, Relay, RelayCabinet, Scale, Tape, XmasLights} from './art-tech';
import {SP, ShortDef, VDesk, shake, useCue} from './engine';
import {Cam, Card, Earth, SAFE, Title, pop} from './s4-venus-v5';
import {HookArt, HookCard} from './s5-neutron-v5';
import {Burst, HookHeadline} from './hook';

const R = ({children}: {children: React.ReactNode}) => <span style={{color: C.red}}>{children}</span>;
const flap = (f: number, speed = 2.2) => Math.sin(f / speed);

/** Rubber stamp on a cream paper chip (a bare stamp disappears on the dark desk). Sits a bit above the subtitles. */
const PStamp: React.FC<{text: string; at: number; size?: number; r?: number}> = ({text, at, size = 80, r = -5}) => {
  const f = useCurrentFrame();
  return (
    <div style={{transform: `translateY(-100px) rotate(${r / 2}deg) scale(${f >= at ? pop(f, at) : 0})`, background: C.paper, border: `5px solid ${C.ink}`, padding: '10px 26px', boxShadow: '0 16px 34px rgba(0,0,0,0.6)'}}>
      <Stamp text={text} at={at} size={size} r={r / 2} />
    </div>
  );
};

/** Loads captions/<id>.json once the voiceover has been transcribed; empty before that. */
import bugCaps from './captions/bug.json';
import coffeeCaps from './captions/coffee.json';
import smsCaps from './captions/sms.json';
const CAPS: Record<string, Caption[]> = {bug: bugCaps as Caption[], coffee: coffeeCaps as Caption[], sms: smsCaps as Caption[]};
const capsOf = (id: string): Caption[] => CAPS[id] ?? [];

/* ============================ SHORT 7 · THE FIRST COMPUTER BUG ============================ */

const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const mx = 230 + Math.sin(f / 9) * 60;
  const my = 380 + Math.cos(f / 7) * 40 - Math.min(f, 20) * 4;
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk />
        <div style={{position: 'absolute', left: 310, top: 640, transform: `rotate(${-6 + Math.sin(f / 3) * 1.5}deg)`}}>
          <Phone s={1}>
            <ErrorScreen />
          </Phone>
        </div>
        <div style={{position: 'absolute', left: 310 + mx - 150, top: 640 + my - 120, transform: `rotate(${Math.sin(f / 5) * 14}deg)`}}>
          <Moth s={1.25} flap={flap(f)} />
        </div>
      </HookArt>
      <HookCard kicker="NOT A FIGURE OF SPEECH" size={104}>
        THE FIRST COMPUTER BUG WAS A REAL <R>BUG</R>
      </HookCard>
    </AbsoluteFill>
  );
};

/* "In 1947, Harvard engineers found a moth stuck inside their Mark II computer." (2nd hook: A REAL MOTH) */
const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const moth = useCue('a moth', 0.55);
  const close = f >= moth - 6;
  const z = prog(f, moth - 6, 10, out);
  return (
    <AbsoluteFill>
      <VDesk tone="#1C1A14" />
      <Cam d={d} from={1} to={1.06}>
        {!close ? (
          <div style={{position: 'absolute', left: 90, top: 520}}>
            <RelayCabinet w={900} />
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.5, 1, z)})`}}>
            <div style={{position: 'relative'}}>
              <Relay s={1.6} gap={0.15} />
              <div style={{position: 'absolute', left: 470, top: 50 + shake(f, moth, 10, 10), transform: 'rotate(18deg)'}}>
                <Moth s={1.15} flap={0} flat />
              </div>
            </div>
          </div>
        )}
      </Cam>
      {!close ? (
        <>
          <Title text="HARVARD, *1947*" size={120} top={140} />
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1440, display: 'flex', justifyContent: 'center'}}>
            <Card big="MARK II" small="A ROOM-SIZED COMPUTER" size={92} />
          </div>
        </>
      ) : (
        <>
          <Title text="A REAL *MOTH*" size={150} top={140} delay={moth - 6} />
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1430, display: 'flex', justifyContent: 'center'}}>
            <PStamp text="STUCK IN A RELAY" at={moth + 6} size={78} r={-5} />
          </div>
        </>
      )}
      <Sfx at={moth - 4} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* "They taped it into the logbook: 'First actual case of bug being found.'" */
const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tape = useCue('taped it', 0.1);
  const first = useCue('first actual', 0.45);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.04} to={1.1}>
        <div style={{position: 'absolute', left: 160, top: 440, transform: 'rotate(-2deg)'}}>
          <Logbook w={760} h={1000}>
            <div style={{position: 'absolute', left: 130, top: 80, fontFamily: HAND, fontSize: 44, color: '#2A3E6A', lineHeight: '56px'}}>
              <div>9/9</div>
              <svg width={480} height={60}><path d="M0 30 q 20 -20 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" fill="none" stroke="#2A3E6A" strokeWidth="4" opacity="0.6" /></svg>
            </div>
            <div style={{position: 'absolute', left: 230, top: 270, transform: `translateY(${lerp(-500, 0, prog(f, tape, 12, back))}px) rotate(${lerp(-30, 8, prog(f, tape, 12))}deg)`}}>
              <Moth s={0.95} flat />
              <Tape w={240} r={-12} style={{left: -20, top: 60}} />
              <Tape w={240} r={14} style={{left: 60, top: 140}} />
            </div>
            <div style={{position: 'absolute', left: 130, top: 620, right: 30, fontFamily: HAND, fontSize: 50, color: '#2A3E6A', lineHeight: '56px'}}>
              <Typed text={'"First actual case of bug being found."'} from={first} cps={1.6} caret={false} />
            </div>
          </Logbook>
        </div>
      </Cam>
      <Sfx at={tape + 10} file="paper" volume={0.5} />
      <Title text="TAPED INTO THE *LOGBOOK*" size={100} top={130} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1460, display: 'flex', justifyContent: 'center'}}>
        <Note text="evidence secured." at={first + 20} size={64} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* "Plot twist: engineers had called glitches 'bugs' since Edison's day. The moth just made it literal." */
const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const edison = useCue("edison's day", 0.35);
  const lit = useCue('made it literal', 0.75);
  const late = f >= lit - 6;
  return (
    <AbsoluteFill>
      <VDesk tone="#241A10" />
      <Cam d={d} from={1} to={1.07}>
        {!late ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40}}>
            <div style={{transform: `scale(${pop(f, edison - 6)}) rotate(${Math.sin(f / 10) * 4}deg)`}}>
              <Bulb s={1.7} glow={0.6 + Math.sin(f / 4) * 0.4} />
            </div>
            <div style={{background: C.paper, border: `6px solid ${C.ink}`, padding: '22px 26px', transform: 'rotate(4deg)', boxShadow: '0 16px 34px rgba(0,0,0,0.6)', width: 360}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>1870s ENGINEER TALK</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 82, color: C.ink, lineHeight: 1.05, marginTop: 10}}>
                little faults = <R>&ldquo;bugs&rdquo;</R>
              </div>
            </div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.4, 1, prog(f, lit - 6, 10, back))})`}}>
            <Moth s={2.6} flap={flap(f, 3)} />
          </div>
        )}
      </Cam>
      {!late ? <Title text="'BUGS' SINCE *EDISON'S* DAY" size={100} top={130} /> : <Title text="IT JUST MADE IT *LITERAL*" size={104} top={130} delay={lit - 6} />}
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1420, display: 'flex', justifyContent: 'center'}}>
        {!late ? <PStamp text="PLOT TWIST" at={2} size={96} r={-6} /> : <Note text="the word was already taken." at={lit + 4} size={58} color="#FFD9A0" />}
      </div>
    </AbsoluteFill>
  );
};

/* "That page now lives at the Smithsonian. Moth included." */
const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const incl = useCue('moth included', 0.7);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A16" />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 45% at 50% 40%, rgba(255,220,160,${0.18 + Math.sin(f / 12) * 0.04}), transparent 70%)`}} />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 160, top: 470}}>
          <MuseumCase label="SMITHSONIAN">
            <div style={{transform: 'scale(0.55) rotate(-3deg)'}}>
              <Logbook w={760} h={900}>
                <div style={{position: 'absolute', left: 230, top: 200}}>
                  <Moth s={0.95} flat />
                  <Tape w={240} r={-12} style={{left: -20, top: 60}} />
                </div>
                <div style={{position: 'absolute', left: 130, top: 560, right: 30, fontFamily: HAND, fontSize: 50, color: '#2A3E6A', lineHeight: '56px'}}>&quot;First actual case of bug being found.&quot;</div>
              </Logbook>
            </div>
          </MuseumCase>
        </div>
      </Cam>
      <Title text="NOW AT THE *SMITHSONIAN*" size={100} top={130} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1420, display: 'flex', justifyContent: 'center'}}>
        <PStamp text="MOTH INCLUDED ✓" at={incl - 2} size={84} r={-4} />
      </div>
    </AbsoluteFill>
  );
};

/* "So if your phone acts up, check for moths. Because..." -> loops to the hook */
const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const chk = useCue('check for moths', 0.5);
  const mx = interpolate(f, [chk, chk + 30], [-160, 120], cl);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 310, top: 560, transform: `rotate(${4 + shake(f, 4, 6, 20)}deg)`}}>
          <Phone s={1}>
            <ErrorScreen g={0.6} />
          </Phone>
        </div>
        {f >= chk - 4 ? (
          <div style={{position: 'absolute', left: 300 + mx, top: 760 + Math.sin(f / 6) * 50, transform: `scale(${pop(f, chk - 4)}) rotate(-20deg)`}}>
            <Magnifier s={1.6} />
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 700, top: 1200, transform: `rotate(-30deg) scale(${f > chk + 20 ? 1 : 0})`}}>
          <Moth s={0.55} flap={flap(f, 1.6)} />
        </div>
      </Cam>
      <Title text={f < chk - 4 ? 'PHONE ACTING UP?' : 'CHECK FOR *MOTHS*'} size={112} top={130} delay={f < chk - 4 ? 0 : chk - 4} />
    </AbsoluteFill>
  );
};

export const SHORT_BUG: ShortDef = {
  id: 'bug',
  voice: 'shorts/bug-voice.mp3',
  captions: capsOf('bug'),
  music: {file: 'on-the-flip', gain: 0.9},
  script:
    "The first computer bug was an actual bug. In 1947, Harvard engineers found a moth stuck inside their Mark II computer. They taped it into the logbook: First actual case of bug being found. Plot twist: engineers had called glitches bugs since Edison's day. The moth just made it literal. That page now lives at the Smithsonian. Moth included. So if your phone acts up, check for moths. Because...",
  hookOwnsText: true,
  loop: true,
  captionTop: 1580,
  beats: [
    {anchor: 'the first computer bug', C: B0, sfx: [{at: 0, file: 'press', volume: 0.45}]},
    {anchor: 'in 1947', C: B1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'they taped it', C: B2, trans: 'slide'},
    {anchor: 'plot twist', C: B3, trans: 'whip'},
    {anchor: 'that page now', C: B4, trans: 'flip'},
    {anchor: 'so if your phone', C: B5, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ============================ SHORT 8 · THE COFFEE-POT WEBCAM ============================ */

const K0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk tone="#22180F" />
        <div style={{position: 'absolute', left: 60, top: 660}}>
          <OldCam s={1.05} look={Math.sin(f / 14) * 3} />
        </div>
        <div style={{position: 'absolute', left: 500, top: 600}}>
          <CoffeeMachine s={1.15} level={0.6} steam />
        </div>
        <div style={{position: 'absolute', left: 120, top: 1180, transform: `rotate(${Math.sin(f / 10) * 3}deg)`}}>
          <Mug s={1.1} />
        </div>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d="M440 860 L 640 820 L 640 1040 L 440 920 Z" fill={`rgba(255,240,200,${0.12 + Math.sin(f / 5) * 0.05})`} />
        </svg>
      </HookArt>
      <HookCard kicker="THE WORLD'S FIRST WEBCAM" size={110}>
        IT WATCHED A <R>COFFEE POT</R>
      </HookCard>
    </AbsoluteFill>
  );
};

/* "Cambridge, 1991. Computer scientists kept climbing the stairs for coffee... and finding the pot empty." (2nd hook: EMPTY. AGAIN.) */
const K1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const climb = useCue('climbing the stairs', 0.3);
  const empty = useCue('pot empty', 0.75);
  const isEmpty = f >= empty - 6;
  const step = Math.min(5, Math.floor(Math.max(0, f - climb) / 6));
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.07}>
        {!isEmpty ? (
          <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 900}}>
            <svg width={900} height={900} style={{position: 'absolute', inset: 0}}>
              {new Array(6).fill(0).map((_, i) => (
                <rect key={i} x={i * 150} y={760 - i * 130} width={900 - i * 150} height={140} fill={i % 2 ? '#8A6A44' : '#7A5A3A'} stroke={C.ink} strokeWidth="7" />
              ))}
            </svg>
            <div style={{position: 'absolute', left: step * 150 + 20, top: 560 - step * 130 + Math.abs(Math.sin(f / 3)) * -30}}>
              <Mug s={0.9} steam={false} />
            </div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.3, 1, prog(f, empty - 6, 10, back))}) rotate(${shake(f, empty, 6, 10)}deg)`}}>
            <CoffeeMachine s={1.5} level={0} />
          </div>
        )}
      </Cam>
      {!isEmpty ? (
        <>
          <Title text="CAMBRIDGE, *1991*" size={120} top={140} />
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1440, display: 'flex', justifyContent: 'center'}}>
            <Card big={`FLOOR ${Math.min(3, 1 + Math.floor(step / 2))}`} small="ALL THIS... FOR COFFEE" size={84} />
          </div>
        </>
      ) : (
        <>
          <Title text="*EMPTY.* AGAIN." size={150} top={140} delay={empty - 6} />
          <Sfx at={empty - 4} file="thud" volume={0.5} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* "So they aimed a camera at it and put the picture on their screens." */
const K2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const aim = useCue('aimed a camera', 0.2);
  const scr = useCue('on their screens', 0.6);
  const look = interpolate(f, [aim, aim + 14], [-25, 0], {...cl, easing: out});
  const wire = prog(f, scr - 16, 14);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A14" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 40, top: 480}}>
          <OldCam s={0.95} look={look} />
        </div>
        <div style={{position: 'absolute', left: 560, top: 470}}>
          <CoffeeMachine s={0.95} level={0.5} steam />
        </div>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d="M220 940 C 200 1100, 420 1060, 420 1150" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - wire} fill="none" stroke={C.ink} strokeWidth="12" />
        </svg>
        <div style={{position: 'absolute', left: 300, top: 1100, transform: `scale(${pop(f, scr - 4)})`}}>
          <CRT s={0.95}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 384, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{transform: 'scale(0.7)', filter: 'contrast(1.1)'}}>
                <PixelPot level={0.5} />
              </div>
            </div>
          </CRT>
        </div>
      </Cam>
      <Title text="A CAMERA ON THE *COFFEE*" size={104} top={130} />
      <div style={{position: 'absolute', right: SAFE, top: 1180, transform: 'rotate(6deg)'}}>
        <Note text="128 x 128, black & white" at={scr + 6} size={48} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* "In 1993, it went on the web, and the whole world watched... a coffee pot." */
const K3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const world = useCue('whole world', 0.45);
  const pot = useCue('a coffee pot', 0.85);
  const n = Math.round(interpolate(f, [world - 4, pot], [0, 8], cl));
  return (
    <AbsoluteFill>
      <VDesk tone="#1A1A1E" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 540 - 270, top: 760}}>
          <Earth s={1.8} spin={f * 3} />
        </div>
        {new Array(8).fill(0).map((_, i) => {
          const a = (i / 8) * Math.PI * 2 + f / 80;
          const x = 540 + Math.cos(a) * 400 - 90;
          const y = 1030 + Math.sin(a) * 430 - 70;
          return i < n ? (
            <div key={i} style={{position: 'absolute', left: x, top: y, transform: `scale(${pop(f, world - 4 + i * 3)})`}}>
              <CRT s={0.38}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{transform: 'scale(0.7)'}}>
                    <PixelPot level={0.5} />
                  </div>
                </div>
              </CRT>
            </div>
          ) : null;
        })}
      </Cam>
      <Title text={f < pot - 6 ? '1993: ON THE *WEB*' : 'THE WORLD WATCHED... A *POT*'} size={100} top={130} delay={f < pot - 6 ? 0 : pot - 6} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1480, display: 'flex', justifyContent: 'center'}}>
        <Note text="riveting television." at={pot + 6} size={60} color="#FFD9A0" />
      </div>
      {new Array(8).fill(0).map((_, i) => (
        <Sfx key={i} at={world - 4 + i * 3} file="tick" volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};

/* "The machine later sold on eBay for about 4,750 dollars." */
const K4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const price = useCue('4,750', 0.6);
  const hit = prog(f, price + 8, 5, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.04} to={1} drift={10}>
        <div style={{position: 'absolute', left: 120, top: 500 + shake(f, price + 13, 14, 10)}}>
          <CoffeeMachine s={1.2} level={0} />
        </div>
        <div style={{position: 'absolute', left: 600, top: 980}}>
          <Gavel s={1.2} hit={hit} />
        </div>
        <div style={{position: 'absolute', left: 520, top: 640, transform: `scale(${pop(f, price - 6)})`}}>
          <PriceTag text={`$${Number(roll(f, price - 6, 14, 4750, 0)).toLocaleString('en-US')}`} s={0.8} />
        </div>
      </Cam>
      <Title text="SOLD ON *EBAY*" size={120} top={130} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1440, display: 'flex', justifyContent: 'center'}}>
        <PStamp text="SOLD · 2001" at={price + 12} size={90} r={-6} />
      </div>
      <Sfx at={price + 13} file="thud" volume={0.5} />
      <Sfx at={price + 6} file="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

/* "All that tech to dodge an empty pot. Relatable. Never forget..." -> loops to the hook */
const K5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const rel = useCue('relatable', 0.6);
  return (
    <AbsoluteFill>
      <VDesk tone="#22180F" />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 40, top: 560, transform: `scale(${pop(f, 0)}) rotate(-6deg)`}}>
          <CRT s={0.8} keyboard>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{transform: 'scale(0.7)'}}>
                <PixelPot level={0} />
              </div>
            </div>
          </CRT>
        </div>
        <div style={{position: 'absolute', left: 560, top: 520, transform: `scale(${pop(f, 6)}) rotate(4deg)`}}>
          <OldCam s={0.9} />
        </div>
        <div style={{position: 'absolute', left: 380, top: 1030, transform: `scale(${pop(f, 12)}) rotate(${Math.sin(f / 8) * 5}deg)`}}>
          <Mug s={1.3} label="☕" />
        </div>
      </Cam>
      <Title text="ALL THAT TECH... FOR *COFFEE*" size={100} top={130} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1430, display: 'flex', justifyContent: 'center'}}>
        <PStamp text="RELATABLE" at={rel - 4} size={100} r={-5} />
      </div>
    </AbsoluteFill>
  );
};

export const SHORT_COFFEE: ShortDef = {
  id: 'coffee',
  voice: 'shorts/coffee-voice.mp3',
  captions: capsOf('coffee'),
  music: {file: 'a-stroll', gain: 0.89},
  script:
    "The world's first webcam was pointed at a coffee pot. Cambridge, 1991. Computer scientists kept climbing the stairs for coffee... and finding the pot empty. So they aimed a camera at it and put the picture on their screens. In 1993, it went on the web, and the whole world watched... a coffee pot. The machine later sold on eBay for about 4,750 dollars. All that tech to dodge an empty pot. Relatable. Never forget...",
  hookOwnsText: true,
  loop: true,
  captionTop: 1580,
  beats: [
    {anchor: "the world's first webcam", C: K0, sfx: [{at: 0, file: 'press', volume: 0.45}]},
    {anchor: 'cambridge 1991', C: K1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'so they aimed', C: K2, trans: 'slide'},
    {anchor: 'in 1993', C: K3, trans: 'zoom'},
    {anchor: 'the machine later', C: K4, trans: 'flip'},
    {anchor: 'all that tech', C: K5, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ============================ SHORT 9 · THE FIRST TEXT MESSAGE ============================ */

const LockScreen: React.FC<{at?: number; text?: string; from?: string}> = ({at = 0, text = 'Merry Christmas', from = 'New message'}) => {
  const f = useCurrentFrame();
  const t = prog(f, at, 10, back);
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #24364F, #142033)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 30, color: '#C9C2B0'}}>Thursday, December 3</div>
      <div style={{position: 'absolute', left: 20, right: 20, top: 330, background: 'rgba(236,226,202,0.95)', borderRadius: 26, border: `4px solid ${C.ink}`, padding: '16px 20px', transform: `translateY(${lerp(-200, 0, t)}px) scale(${lerp(0.9, 1, t)})`, opacity: Math.min(1, t * 2)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 24, color: C.faded}}>
          <span>💬 MESSAGES</span>
          <span>now</span>
        </div>
        <div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 30, color: C.ink, marginTop: 6}}>{from}</div>
        <div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 40, color: C.ink}}>{text}</div>
      </div>
    </div>
  );
};

const T0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk tone="#1E1610" />
        <XmasLights y={500} />
        <div style={{position: 'absolute', left: 310, top: 700, transform: `rotate(${-4 + Math.sin(f / 4) * (f < 20 ? 2.5 : 0.5)}deg)`}}>
          <Phone s={1}>
            <LockScreen at={-12} />
          </Phone>
        </div>
      </HookArt>
      <HookCard kicker="THE FIRST TEXT EVER SENT" size={108}>
        IT SAID <R>&ldquo;MERRY CHRISTMAS&rdquo;</R>
      </HookCard>
    </AbsoluteFill>
  );
};

/* "December 1992. Engineer Neil Papworth typed it on a computer, not a phone." (2nd hook: TYPED ON A COMPUTER) */
const T1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const typed = useCue('typed it', 0.5);
  const pc = f >= typed - 8;
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.06}>
        {!pc ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `rotate(${Math.sin(f / 9) * 3}deg)`}}>
            <div style={{width: 560, background: C.paper, border: `8px solid ${C.ink}`, boxShadow: '0 20px 40px rgba(0,0,0,0.6)', textAlign: 'center'}}>
              <div style={{background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 60, padding: '12px 0', letterSpacing: '0.12em'}}>DECEMBER</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 240, color: C.ink, lineHeight: 1.05}}>3</div>
              <div style={{fontFamily: TYPE, fontSize: 64, color: C.ink, paddingBottom: 18}}>1992</div>
            </div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.3, 1, prog(f, typed - 8, 10, back))})`}}>
            <CRT s={1.75} keyboard>
              <div style={{position: 'absolute', inset: 0, padding: 26, fontFamily: TYPE, fontSize: 38, color: '#9BE05A', lineHeight: 1.3}}>
                <div style={{opacity: 0.7}}>&gt; SEND TO: MOBILE</div>
                <Typed text="> MERRY CHRISTMAS" from={typed - 2} cps={0.9} />
              </div>
            </CRT>
          </div>
        )}
      </Cam>
      {!pc ? (
        <Title text="DECEMBER *1992*" size={130} top={140} />
      ) : (
        <>
          <Title text="TYPED ON A *COMPUTER*" size={124} top={140} delay={typed - 8} />
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1500, display: 'flex', justifyContent: 'center'}}>
            <PStamp text="NOT A PHONE" at={typed + 10} size={84} r={-5} />
          </div>
        </>
      )}
      <Sfx at={typed - 8} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* "It went to a Vodafone director's phone, a brick weighing four and a half pounds." */
const T2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const brick = useCue('a brick', 0.45);
  const land = prog(f, brick - 2, 10, Easing.in(Easing.quad));
  const lb = roll(f, brick + 8, 14, 4.6, 1);
  return (
    <AbsoluteFill>
      <VDesk tone="#201A14" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 345, top: lerp(330, 400, land) + shake(f, brick + 8, 16, 10)}}>
          <BrickPhone s={1.27} lcd={<span>MERRY<br />CHRISTMAS</span>} />
        </div>
        <div style={{position: 'absolute', left: 280, top: 1330}}>
          <Scale s={1} value={f >= brick + 8 ? `${lb} LB` : '0.0 LB'} />
        </div>
      </Cam>
      <Title text={f < brick - 4 ? 'TO A *VODAFONE* PHONE' : 'A PHONE LIKE A *BRICK*'} size={104} top={130} delay={f < brick - 4 ? 0 : brick - 4} />
      <Sfx at={brick + 8} file="thud" volume={0.55} />
      <div style={{position: 'absolute', right: SAFE, top: 1500, transform: 'rotate(-4deg)'}}>
        <Note text="(2.1 kg)" at={brick + 20} size={52} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* "Could he text back? Nope. Phones couldn't send texts yet. So the first text ever got left on read." */
const T3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const nope = useCue('nope', 0.2);
  const read = useCue('left on read', 0.8);
  const onRead = f >= read - 8;
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.04} to={1} drift={10}>
        {!onRead ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', transform: `rotate(${shake(f, nope, 8, 10)}deg)`}}>
            <BrickPhone s={1.3} lcd={<span>REPLY?<br />NOT AVAILABLE</span>} />
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.3, 1, prog(f, read - 8, 10, back))})`}}>
            <Phone s={0.95} tone="#ECE2CA">
              <div style={{position: 'absolute', left: 20, right: 20, top: 240}}>
                <Bubble text="Merry Christmas" me meta="Read · Dec 3, 1992" />
              </div>
              <div style={{position: 'absolute', left: 26, top: 480, display: 'flex', gap: 10, opacity: 0.35 + 0.3 * Math.sin(f / 3)}}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: C.faded}} />
                ))}
              </div>
            </Phone>
          </div>
        )}
      </Cam>
      {!onRead ? <Title text="COULD HE TEXT *BACK?*" size={112} top={130} /> : <Title text="LEFT ON *READ*" size={140} top={130} delay={read - 8} />}
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1430, display: 'flex', justifyContent: 'center'}}>
        {!onRead ? <PStamp text="NOPE" at={nope - 2} size={150} r={-6} /> : <Note text="since 1992." at={read + 6} size={66} color="#FFD9A0" />}
      </div>
    </AbsoluteFill>
  );
};

/* "In 2021, it sold as an NFT for about 121,000 dollars." */
const T4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const price = useCue('121,000', 0.6);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A10" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: 26, background: 'linear-gradient(135deg, #D9B45A, #8A6420)', border: `8px solid ${C.ink}`, boxShadow: `0 0 ${40 + Math.sin(f / 5) * 20}px rgba(255,210,120,0.5), 0 24px 50px rgba(0,0,0,0.6)`, transform: `rotate(${Math.sin(f / 12) * 2}deg)`}}>
            <div style={{width: 640, height: 520, background: '#1A221C', border: `6px solid ${C.ink}`, padding: 40, boxSizing: 'border-box', fontFamily: TYPE, color: '#9BE05A', fontSize: 70, lineHeight: 1.2}}>
              <div style={{fontSize: 34, opacity: 0.7}}>SMS #1 · 03.12.1992</div>
              <div style={{marginTop: 60}}>MERRY</div>
              <div>CHRISTMAS</div>
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, price - 6)})`}}>
          <Card big={`$${Number(roll(f, price - 6, 16, 121000, 0)).toLocaleString('en-US')}`} small="SOLD AS AN NFT · 2021" size={120} />
        </div>
      </Cam>
      <Title text="SOLD AS AN *NFT*" size={124} top={130} />
      <Sfx at={price + 8} file="ding" volume={0.45} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1480, display: 'flex', justifyContent: 'center'}}>
        <Note text="for two words." at={price + 14} size={62} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* "So text people back. Don't be 1992. Because..." -> loops to the hook */
const T5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const dont = useCue("don't be 1992", 0.5);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1610" />
      <XmasLights y={480} />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 310, top: 640, transform: 'rotate(3deg)'}}>
          <Phone s={1} tone="#ECE2CA">
            <div style={{position: 'absolute', left: 20, right: 20, top: 160}}>
              <Bubble text="Merry Christmas" />
            </div>
            <div style={{position: 'absolute', left: 20, right: 20, top: 330, transform: `scale(${pop(f, 8)})`, transformOrigin: 'right center'}}>
              <Bubble text="Merry Christmas to you too!" me meta="Delivered" />
            </div>
          </Phone>
        </div>
      </Cam>
      <Sfx at={8} file="ding" volume={0.4} />
      <Title text={f < dont - 4 ? 'TEXT PEOPLE *BACK*' : "DON'T BE *1992*"} size={124} top={130} delay={f < dont - 4 ? 0 : dont - 4} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 40, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.ink, color: C.paper, fontFamily: TYPE, fontSize: 36, padding: '10px 22px', letterSpacing: '0.08em', opacity: interpolate(f, [4, 12], [0, 0.9], cl)}}>MORE WEIRD TECH ORIGINS · SATURDAY</div>
      </div>
    </AbsoluteFill>
  );
};

export const SHORT_SMS: ShortDef = {
  id: 'sms',
  voice: 'shorts/sms-voice.mp3',
  captions: capsOf('sms'),
  music: {file: 'funk-it', gain: 0.93},
  script:
    "The first text message ever sent said Merry Christmas. December 1992. Engineer Neil Papworth typed it on a computer, not a phone. It went to a Vodafone director's phone, a brick weighing four and a half pounds. Could he text back? Nope. Phones couldn't send texts yet. So the first text ever got left on read. In 2021, it sold as an NFT for about 121,000 dollars. So text people back. Don't be 1992. Because...",
  hookOwnsText: true,
  loop: true,
  captionTop: 1580,
  beats: [
    {anchor: 'the first text message', C: T0, sfx: [{at: 0, file: 'ding', volume: 0.5}]},
    {anchor: 'december 1992', C: T1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'it went to', C: T2, trans: 'drop'},
    {anchor: 'could he text back', C: T3, trans: 'whip'},
    {anchor: 'in 2021', C: T4, trans: 'flip'},
    {anchor: 'so text people back', C: T5, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ---------- Facebook covers (text in the middle, safe from 4:5 / 1:1 crops) ---------- */
const COVERS3 = {
  bug: {tone: '#21170F', burst: 'rgba(255,214,150,0.16)', kicker: 'HARVARD, 1947', text: 'THE FIRST COMPUTER BUG WAS A REAL *BUG*', size: 112, art: <Moth s={2.2} />},
  coffee: {tone: '#22180F', burst: 'rgba(255,200,140,0.16)', kicker: "THE WORLD'S FIRST WEBCAM", text: 'IT WATCHED A *COFFEE* *POT*', size: 124, art: <div style={{display: 'flex', alignItems: 'flex-end', gap: 30}}><OldCam s={0.9} /><CoffeeMachine s={1} level={0.6} /></div>},
  sms: {tone: '#1E1610', burst: 'rgba(255,214,150,0.14)', kicker: 'THE FIRST TEXT EVER SENT', text: 'IT SAID *"MERRY* *CHRISTMAS"*', size: 120, art: <BrickPhone s={0.95} lcd={<span>MERRY<br />CHRISTMAS</span>} />},
};

export const CoverWeek3: React.FC<{id: keyof typeof COVERS3}> = ({id}) => {
  const c = COVERS3[id];
  return (
    <AbsoluteFill>
      <VDesk tone={c.tone} />
      <Burst color={c.burst} />
      {id === 'sms' ? <XmasLights y={300} /> : null}
      <div style={{position: 'absolute', top: 1120, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{c.art}</div>
      <HookHeadline kicker={c.kicker} text={c.text} size={c.size} y={470} />
    </AbsoluteFill>
  );
};
