/**
 * Week 4 (money) Shorts: Secret Service, Yap stone money, 1933 Double Eagle.
 * v5 visual standard + week-4 rules (wallet in the first line, own math, one opinion line,
 * source on screen, pick-a-side question in the last 2 s) + CLAUDE.md Shorts safe zone:
 * text inside x 8%-82% (86..886 px) and y <= 76% (1459 px); main object above 65% (1248 px).
 * Before the voiceover exists, timing is estimated from the script.
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, HAND, Note$, Note, Sfx, Stamp, TYPE, back, cl, lerp, out, prog, roll} from '../money/archive/kit';
import {Coin, Magnifier, Shady} from './art';
import {Gavel, Logbook, MuseumCase, Phone, PriceTag} from './art-tech';
import {BankScreen, Badge, Canoe, Crown, Crucible, GoldCoin, PayCard, Person, RaiStone, SeaMap, TapIcon, Wallet, Wanted, Waves} from './art-money';
import {SP, ShortDef, VDesk, shake, useCue} from './engine';
import {Cam, Card, pop} from './s4-venus-v5';
import {HookArt} from './s5-neutron-v5';
import {Burst, HookHeadline} from './hook';

/* ---------------- safe zone (CLAUDE.md) ---------------- */
export const SL = 86; // 8 % of 1080
export const SR = 194; // 1080 - 82 %
export const CAP_TOP = 1290;
export const BOX = {left: SL, right: SR};

export const R = ({children}: {children: React.ReactNode}) => <span style={{color: C.red}}>{children}</span>;

/** Title inside the Shorts safe zone. `*word*` = red on a cream chip. */
export const STitle: React.FC<{text: string; size: number; top?: number; delay?: number}> = ({text, size, top = 150, delay = 0}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top, left: SL, right: SR, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.24em', rowGap: '0.08em', fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1.04, color: C.paper, textAlign: 'center', textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>
      {text.split(' ').map((w, i) => {
        const t = prog(f, delay + i * 2, 8, back);
        const acc = w.startsWith('*') && w.endsWith('*');
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `scale(${lerp(1.5, 1, t)})`,
              opacity: Math.min(1, t * 2),
              ...(acc ? {color: C.red, background: C.paper, padding: '0 0.14em', border: `4px solid ${C.ink}`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', textShadow: 'none', transform: `scale(${lerp(1.5, 1, t)}) rotate(-2deg)`} : {}),
            }}
          >
            {acc ? w.slice(1, -1) : w}
          </span>
        );
      })}
    </div>
  );
};

/** Hook headline card on frame 0, inside the safe zone. */
export const SHook: React.FC<{kicker: string; size: number; children: React.ReactNode}> = ({kicker, size, children}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 120, left: SL, right: SR, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${interpolate(f, [0, 8], [1.04, 1], cl)}) rotate(-1.2deg)`}}>
      <div style={{background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 32, letterSpacing: '0.12em', padding: '8px 20px', marginBottom: 12, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>{kicker}</div>
      <div style={{width: '100%', boxSizing: 'border-box', background: C.paper, border: `6px solid ${C.ink}`, padding: '14px 18px 20px', boxShadow: '0 24px 50px rgba(0,0,0,0.65)', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 0.98, color: C.ink}}>{children}</div>
    </div>
  );
};

/** Centered row inside the safe zone at a given y. */
export const Row: React.FC<{y: number; children: React.ReactNode}> = ({y, children}) => <div style={{position: 'absolute', left: SL, right: SR, top: y, display: 'flex', justifyContent: 'center'}}>{children}</div>;

/** Rubber stamp on a cream chip. */
export const PStamp: React.FC<{text: string; at: number; size?: number; r?: number}> = ({text, at, size = 80, r = -5}) => {
  const f = useCurrentFrame();
  return (
    <div style={{transform: `rotate(${r / 2}deg) scale(${f >= at ? pop(f, at) : 0})`, background: C.paper, border: `5px solid ${C.ink}`, padding: '10px 26px', boxShadow: '0 16px 34px rgba(0,0,0,0.6)'}}>
      <Stamp text={text} at={at} size={size} r={r / 2} />
    </div>
  );
};

/** Small source line, readable on pause. */
export const Src: React.FC<{text: string; y?: number; at?: number}> = ({text, y = 1215, at = 6}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: SL, top: y, opacity: interpolate(f, [at, at + 8], [0, 0.92], cl), background: 'rgba(14,10,6,0.72)', color: C.paper, fontFamily: TYPE, fontSize: 26, padding: '6px 14px', letterSpacing: '0.04em'}}>SOURCE: {text}</div>
  );
};

/** Pick-a-side question, big, for the last ~2 s (comment bait without rewards). */
export const QCard: React.FC<{q: string; a: string; b: string; at: number}> = ({q, a, b, at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = prog(f, at, 10, back);
  const chip = (txt: string, k: number, col: string) => (
    <div style={{transform: `scale(${pop(f, at + 6 + k * 4)}) rotate(${k ? 3 : -3}deg)`, background: col, color: C.paper, border: `6px solid ${C.ink}`, padding: '6px 26px', fontFamily: DISPLAY, fontWeight: 900, fontSize: 72, boxShadow: '0 14px 30px rgba(0,0,0,0.6)'}}>{txt}</div>
  );
  return (
    <div style={{position: 'absolute', left: SL, right: SR, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, transform: `scale(${lerp(1.3, 1, t)})`, opacity: Math.min(1, t * 2)}}>
      <div style={{background: C.paper, border: `6px solid ${C.ink}`, padding: '14px 22px 18px', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, lineHeight: 1, color: C.ink, boxShadow: '0 24px 50px rgba(0,0,0,0.65)'}}>{q}</div>
      <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
        {chip(a, 0, C.green)}
        <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.paper, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>or</div>
        {chip(b, 1, C.red)}
      </div>
    </div>
  );
};

/** Last beat helper: shows the title until the question takes over in the final ~2 s. */
export const useQuestionAt = (d: number) => Math.max(10, d - 62);

/* ---------------- captions (filled in once the voiceover is transcribed) ---------------- */
import secretCaps from './captions/secret.json';
import yapCaps from './captions/yap.json';
import eagleCaps from './captions/eagle.json';
const CAPS: Record<string, Caption[]> = {secret: secretCaps as Caption[], yap: yapCaps as Caption[], eagle: eagleCaps as Caption[]};
const capsOf = (id: string): Caption[] => CAPS[id] ?? [];

/* ======================= SHORT 10 · THE SECRET SERVICE WAS MADE FOR YOUR CASH ======================= */

/** A twenty in the wallet. */
const Twenty: React.FC<{w?: number; id: string; tone?: 'green' | 'gold' | 'worn'; r?: number}> = ({w = 460, id, tone = 'green', r = 0}) => (
  <div style={{transform: `rotate(${r}deg)`}}>
    <Note$ value="$20" w={w} id={id} tone={tone} />
  </div>
);

/* 0 · HOOK "Your wallet is actually the reason the Secret Service exists. Not the president. Your cash." */
const SS0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 40], [60, 0], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk tone="#21170F" />
        <Burst color="rgba(255,214,150,0.12)" />
        <div style={{position: 'absolute', left: 150, top: 640}}>
          <Wallet s={1.25}>
            <div style={{position: 'absolute', left: 10, top: -90 + rise}}>
              <Twenty id="ss0a" w={520} r={-8} />
            </div>
            <div style={{position: 'absolute', left: 70, top: -30 + rise * 1.4}}>
              <Twenty id="ss0b" w={520} r={5} />
            </div>
          </Wallet>
        </div>
        <div style={{position: 'absolute', left: 30, top: 900, transform: `rotate(${-14 + Math.sin(f / 9) * 3}deg)`}}>
          <Badge s={1.05} shine={((f % 60) / 60)} />
        </div>
      </HookArt>
      <SHook kicker="NOT TO GUARD THE PRESIDENT" size={84}>
        THE SECRET SERVICE WAS MADE TO PROTECT YOUR <R>CASH</R>
      </SHook>
    </AbsoluteFill>
  );
};

/* 1 · "1865. The Civil War just ended... and up to half the money in America was fake." (2nd hook) */
const SS1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fake = useCue('was fake', 0.85);
  const half = useCue('up to half', 0.6);
  const isFake = f >= half - 4;
  return (
    <AbsoluteFill>
      <VDesk tone="#241A10" />
      <Cam d={d} from={1} to={1.07}>
        {new Array(6).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 150 + (i % 2) * 120, top: 560 + i * 96, transform: `rotate(${(i % 3) * 4 - 4}deg)`}}>
            <Note$ value="$5" w={560} id={`ss1${i}`} tone={i % 2 ? 'worn' : 'green'} />
            {isFake && i % 2 === 0 ? (
              <div style={{position: 'absolute', left: 170, top: 20}}>
                <Stamp text="FAKE" at={half - 4 + i * 3} size={92} r={-12} />
              </div>
            ) : null}
          </div>
        ))}
      </Cam>
      {!isFake ? <STitle text="*1865:* CIVIL WAR ENDS" size={104} /> : <STitle text="UP TO *HALF* WAS FAKE" size={100} delay={half - 4} />}
      <Row y={1170}>{f >= fake - 6 ? <Card big="1 IN 2 BILLS" small="COULD BE COUNTERFEIT" size={92} /> : null}</Row>
      {new Array(3).fill(0).map((_, i) => (
        <Sfx key={i} at={half - 2 + i * 6} file="stamp" volume={0.45} />
      ))}
      <Src text="U.S. SECRET SERVICE" y={1080} at={half} />
    </AbsoluteFill>
  );
};

/* 2 · "That's up to five fake bills in a wallet of ten." (own math) */
const SS2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const five = useCue('five fake', 0.3);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.04} to={1}>
        <div style={{position: 'absolute', left: 140, top: 500, display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: '14px 40px'}}>
          {new Array(10).fill(0).map((_, i) => (
            <div key={i} style={{position: 'relative', transform: `scale(${pop(f, i * 2)}) rotate(${(i % 3) - 1}deg)`}}>
              <Note$ value="$20" w={360} id={`ss2${i}`} tone="green" />
              {i % 2 === 1 && f >= five + (i >> 1) * 4 ? (
                <div style={{position: 'absolute', left: 90, top: 22}}>
                  <Stamp text="FAKE" at={five + (i >> 1) * 4} size={70} r={-10} />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Cam>
      <STitle text="*5* FAKES IN A WALLET OF *10*" size={108} />
      {new Array(5).fill(0).map((_, i) => (
        <Sfx key={i} at={five + i * 4} file="stamp" volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};

/* 3 · "So the Treasury built a new agency just to hunt counterfeiters." */
const SS3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const hunt = useCue('hunt counterfeiters', 0.6);
  const mx = interpolate(f, [hunt - 10, hunt + 20], [-200, 60], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <VDesk tone="#22180F" />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 170, top: 450, transform: `rotate(${-3 + Math.sin(f / 14)}deg)`}}>
          <Wanted w={580}>
            <div style={{transform: 'translateY(30px)'}}>
              <Shady s={1.05} />
            </div>
          </Wanted>
        </div>
        <div style={{position: 'absolute', left: 420 + mx, top: 640 + Math.sin(f / 7) * 30, transform: `scale(${pop(f, hunt - 10)}) rotate(-20deg)`}}>
          <Magnifier s={1.4} />
        </div>
      </Cam>
      <STitle text="A NEW AGENCY TO HUNT *COUNTERFEITERS*" size={92} />
      <Row y={1170}>
        <PStamp text="EST. 1865" at={hunt + 8} size={80} />
      </Row>
    </AbsoluteFill>
  );
};

/* 4 · "Guarding presidents? That came 36 years later, in 1901." (own math 1865 -> 1901) */
const SS4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const later = useCue('years later', 0.45);
  const t = prog(f, later - 14, 24);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A16" />
      <Cam d={d} from={1} to={1.06}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <line x1="140" y1="860" x2={140 + 640 * t} y2="860" stroke={C.paper} strokeWidth="14" strokeLinecap="round" />
          <circle cx="140" cy="860" r="26" fill={C.red} stroke={C.ink} strokeWidth="6" />
          <circle cx={140 + 640 * t} cy="860" r="26" fill={t >= 1 ? C.gold : C.paper} stroke={C.ink} strokeWidth="6" />
        </svg>
        <div style={{position: 'absolute', left: 70, top: 920, fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: C.paper}}>1865</div>
        <div style={{position: 'absolute', left: 660, top: 920, fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: C.paper, opacity: t}}>1901</div>
        <div style={{position: 'absolute', left: 70, top: 500, transform: `scale(${pop(f, 0)}) rotate(-6deg)`}}>
          <Note$ value="$" w={420} id="ss4" tone="worn" />
        </div>
        <div style={{position: 'absolute', left: 560, top: 460, transform: `scale(${t >= 1 ? pop(f, later + 10) : 0}) rotate(8deg)`}}>
          <Badge s={1.1} />
        </div>
      </Cam>
      <STitle text={f < later - 14 ? 'GUARDING *PRESIDENTS?*' : `${roll(f, later - 14, 24, 36, 0)} YEARS *LATER*`} size={116} delay={f < later - 14 ? 0 : later - 14} />
      <Row y={1120}>
        <Card big="MONEY FIRST" small="PRESIDENTS CAME SECOND" size={90} />
      </Row>
      <Sfx at={later + 10} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 5 · "Today your twenty fights back. Hold it to the light: a hidden Jackson appears. Tilt it: the 20 turns copper to green." */
const SS5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const light = useCue('hold it to the light', 0.3);
  const tilt = useCue('tilt it', 0.65);
  const lit = prog(f, light, 16);
  const tilted = f >= tilt - 4;
  const k = prog(f, tilt, 20);
  const col = `rgb(${Math.round(lerp(184, 62, k))}, ${Math.round(lerp(115, 120, k))}, ${Math.round(lerp(51, 70, k))})`;
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1810" />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 45% 30% at 50% 45%, rgba(255,240,200,${0.55 * lit}), transparent 70%)`}} />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 120, top: 620, transform: `perspective(1200px) rotateY(${tilted ? Math.sin(k * Math.PI) * 28 : 0}deg) rotate(-3deg)`}}>
          <div style={{position: 'relative'}}>
            <Note$ value="$20" w={760} id="ss5" tone="green" />
            {/* watermark: generic oval portrait silhouette (not a real likeness) */}
            <svg width={760} height={322} style={{position: 'absolute', inset: 0, opacity: 0.6 * lit, mixBlendMode: 'multiply'}}>
              <ellipse cx="600" cy="160" rx="70" ry="92" fill="rgba(60,80,60,0.35)" />
              <circle cx="600" cy="130" r="32" fill="rgba(40,60,40,0.4)" />
              <path d="M548 230 C 560 180, 640 180, 652 230 Z" fill="rgba(40,60,40,0.4)" />
              <line x1="230" y1="0" x2="230" y2="322" stroke="rgba(30,60,40,0.55)" strokeWidth="8" strokeDasharray="10 6" />
            </svg>
            <div style={{position: 'absolute', right: 40, bottom: 18, fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: col, textShadow: tilted ? `0 0 ${20 * k}px rgba(120,220,140,0.6)` : undefined, opacity: tilted ? 1 : 0}}>20</div>
          </div>
        </div>
        {!tilted && f >= light ? (
          <div style={{position: 'absolute', left: 560, top: 520, transform: `scale(${pop(f, light + 8)}) rotate(6deg)`}}>
            <Note text="hidden face!" at={light + 8} size={58} color="#FFD9A0" />
          </div>
        ) : null}
      </Cam>
      <STitle text={f < light - 4 ? 'YOUR *TWENTY* FIGHTS BACK' : !tilted ? 'HOLD IT TO THE *LIGHT*' : 'TILT IT: *COPPER* TO *GREEN*'} size={104} delay={f < light - 4 ? 0 : !tilted ? light - 4 : tilt - 4} />
      <Src text="USCURRENCY.GOV" y={1080} at={light} />
      <Sfx at={light} file="flash" volume={0.3} />
      <Sfx at={tilt} file="whoosh" volume={0.35} />
    </AbsoluteFill>
  );
};

/* 6 · "Honestly? Chasing fake cash was the cooler job." (channel opinion) */
const SS6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cool = useCue('cooler job', 0.6);
  return (
    <AbsoluteFill>
      <VDesk tone="#241A10" />
      <Burst color="rgba(255,214,150,0.1)" />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 120, top: 520, transform: `rotate(${-6 + Math.sin(f / 6) * 2}deg)`}}>
          <Wanted w={420} foot="CAUGHT">
            <div style={{transform: 'translateY(20px)'}}>
              <Shady s={0.75} />
            </div>
          </Wanted>
        </div>
        <div style={{position: 'absolute', left: 560, top: 640, transform: `rotate(${12 + Math.sin(f / 8) * 4}deg) scale(${pop(f, 4)})`}}>
          <Badge s={1.2} shine={prog(f, cool, 20)} />
        </div>
      </Cam>
      <STitle text="HONESTLY? THE *COOLER* JOB" size={116} />
      <Row y={1150}>
        <PStamp text="OUR TAKE" at={cool - 4} size={84} />
      </Row>
      <Sfx at={cool} file="press" volume={0.4} />
    </AbsoluteFill>
  );
};

/* 7 · "So next time you get change, take a look. Because..." + question, loops to the hook */
const SS7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const q = useQuestionAt(d);
  const mx = Math.sin(f / 10) * 160;
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 140, top: 640}}>
          <Wallet s={1.1}>
            <div style={{position: 'absolute', left: 50, top: 40}}>
              <Twenty id="ss7" r={-4} />
            </div>
          </Wallet>
        </div>
        <div style={{position: 'absolute', left: 340 + mx, top: 600, transform: 'rotate(-20deg)'}}>
          <Magnifier s={1.3} />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{position: 'absolute', left: 140 + i * 250, top: 1100 + (i % 2) * 30, transform: `scale(${pop(f, 4 + i * 4)})`}}>
            <Coin s={0.55} label={['25¢', '10¢', '5¢'][i]} />
          </div>
        ))}
      </Cam>
      {f < q ? <STitle text="NEXT TIME YOU GET *CHANGE*" size={112} /> : null}
      <QCard q="DO YOU CHECK YOUR CHANGE?" a="YES" b="NO" at={q} />
      <Sfx at={q} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

export const SHORT_SECRET: ShortDef = {
  id: 'secret',
  voice: 'shorts/secret-voice.mp3',
  captions: capsOf('secret'),
  music: {file: 'gta-type-beat', gain: 1.15},
  script:
    "Your wallet is actually the reason the Secret Service exists. Not the president. Your cash. 1865. The Civil War just ended... and up to half the money in America was fake. That's up to five fake bills in a wallet of ten. So the Treasury built a new agency just to hunt counterfeiters. Guarding presidents? That came 36 years later, in 1901. Today your twenty fights back. Hold it to the light: a hidden Jackson appears. Tilt it: the 20 turns copper to green. Honestly? Chasing fake cash was the cooler job. So next time you get change, take a look. Because...",
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'your wallet is actually', C: SS0, sfx: [{at: 0, file: 'press', volume: 0.45}]},
    {anchor: '1865', C: SS1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: "that's up to five", C: SS2, trans: 'drop'},
    {anchor: 'so the treasury', C: SS3, trans: 'slide'},
    {anchor: 'guarding presidents', C: SS4, trans: 'whip'},
    {anchor: 'today your 20', C: SS5, trans: 'flip'},
    {anchor: 'honestly chasing', C: SS6, trans: 'zoom'},
    {anchor: 'so next time', C: SS7, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ======================= SHORT 11 · YAP STONE MONEY ======================= */

const SeaBG: React.FC<{deep?: boolean}> = ({deep}) => (
  <AbsoluteFill style={{background: deep ? 'linear-gradient(180deg, #1E3A50 0%, #0E1E2C 100%)' : 'linear-gradient(180deg, #2C5470 0%, #16304A 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(255,240,200,0.18), transparent 60%)'}} />
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px)'}} />
  </AbsoluteFill>
);

const Bubbles: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const t = ((f + i * 13) % 65) / 65;
        return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 6 + i) * 20 + i * 14, top: y - t * 420, width: 18 + i * 4, height: 18 + i * 4, borderRadius: '50%', border: '4px solid rgba(236,226,202,0.6)', opacity: 1 - t}} />;
      })}
    </>
  );
};

/* 0 · HOOK "Your bank balance actually works like a giant stone at the bottom of the sea." */
const Y0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <SeaBG deep />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1120, height: 800, background: '#5A4A34', borderTop: `8px solid ${C.ink}`}} />
        <div style={{position: 'absolute', left: 380, top: 690, transform: `rotate(${Math.sin(f / 20) * 2}deg)`}}>
          <RaiStone s={1.05} />
        </div>
        <Bubbles x={620} y={760} />
        <div style={{position: 'absolute', left: 70, top: 600, transform: `rotate(${-8 + Math.sin(f / 7) * 2}deg) scale(0.8)`, transformOrigin: 'top left'}}>
          <Phone s={1}>
            <BankScreen balance="$1,240.00" />
          </Phone>
        </div>
      </HookArt>
      <SHook kicker="YOUR MONEY, BUT HEAVY" size={80}>
        YOUR BANK BALANCE = A STONE AT THE BOTTOM OF THE <R>SEA</R>
      </SHook>
    </AbsoluteFill>
  );
};

/* 1 · "On the island of Yap, in the Pacific, the big money is carved stone. It's called rai." */
const Y1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const stone = useCue('carved stone', 0.55);
  const rai = useCue('called rai', 0.85);
  const isStone = f >= stone - 6;
  return (
    <AbsoluteFill>
      <VDesk tone="#1E2228" />
      <Cam d={d} from={1} to={1.06}>
        {!isStone ? (
          <div style={{position: 'absolute', left: 90, top: 460, transform: 'rotate(-2deg)'}}>
            <SeaMap w={820} t={0} from="" to="YAP" />
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.3, 1, prog(f, stone - 6, 10, back))})`}}>
            <RaiStone s={1.3} />
          </div>
        )}
      </Cam>
      {!isStone ? <STitle text="YAP, IN THE *PACIFIC*" size={120} /> : <STitle text="THE MONEY IS *STONE*" size={124} delay={stone - 6} />}
      <Row y={1160}>{f >= rai - 4 ? <Card big="“RAI”" small="STONE MONEY OF YAP" size={96} /> : null}</Row>
      <Sfx at={stone - 4} file="thud" volume={0.55} />
    </AbsoluteFill>
  );
};

/* 2 · "The biggest one is 12 feet wide and about 8,800 pounds." (2nd hook) */
const Y2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const lb = 10;
  const land = prog(f, lb - 8, 9, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <VDesk tone="#22180F" />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 150, top: lerp(380, 520, land) + shake(f, lb + 1, 22, 12)}}>
          <RaiStone s={1.35} />
        </div>
        <div style={{position: 'absolute', left: 860, top: 890}}>
          <Person h={350} />
        </div>
        <div style={{position: 'absolute', left: 760, top: 1000, fontFamily: TYPE, fontSize: 28, color: C.paper}}>6 FT</div>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <line x1="150" y1="1240" x2="852" y2="1240" stroke={C.red} strokeWidth="6" />
          <path d="M150 1222 L150 1258 M852 1222 L852 1258" stroke={C.red} strokeWidth="6" />
        </svg>
      </Cam>
      <STitle text="*12* *FT* WIDE (3.6 M)" size={120} />
      <Sfx at={lb + 1} file="thud" volume={0.6} />
      <Src text="WIKIPEDIA “RAI STONES” (GILLILLAND 1975)" y={420} at={4} />
    </AbsoluteFill>
  );
};

/* 3 · "That's as heavy as about 700,000 quarters." (own math: 4,000 kg / 5.67 g) */
const Y3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const q = useCue('700,000', 0.55);
  const n = Math.min(60, Math.floor(Math.max(0, f - 4) / 1.2));
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 80, top: 560}}>
          <RaiStone s={0.8} />
        </div>
        {new Array(n).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 560 + (i % 6) * 60 - Math.floor(i / 6) * 4, top: 1040 - Math.floor(i / 6) * 48, transform: `rotate(${(i * 37) % 20 - 10}deg)`}}>
            <Coin s={0.3} />
          </div>
        ))}
        <div style={{position: 'absolute', left: 470, top: 720, fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.paper, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>=</div>
      </Cam>
      {f < q - 10 ? <STitle text="*8,800* *LB* (4,000 KG)" size={116} /> : <STitle text={`= ${Number(roll(f, q - 10, 18, 700000, 0)).toLocaleString('en-US')} *QUARTERS*`} size={108} delay={-1} />}
      <Sfx at={2} file="thud" volume={0.55} />
      <Row y={1150}>
        <Note text="our math: 4,000 kg ÷ 5.67 g per quarter" at={q + 4} size={42} color="#FFD9A0" />
      </Row>
      {new Array(10).fill(0).map((_, i) => (
        <Sfx key={i} at={4 + i * 5} file="tick" volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};

/* 4 · "Here's the weird part: nobody moves them. When a stone gets a new owner, everyone just... remembers." */
const Y4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const owner = useCue('new owner', 0.5);
  const rem = useCue('remembers', 0.85);
  const cross = prog(f, owner, 10);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A14" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 60, top: 580, transform: 'rotate(-2deg) scale(0.78)', transformOrigin: 'top left'}}>
          <Logbook w={720} h={820}>
            <div style={{position: 'absolute', left: 120, top: 90, right: 40, fontFamily: HAND, fontSize: 60, color: '#2A3E6A', lineHeight: '84px'}}>
              <div>Big stone, east path</div>
              <div style={{position: 'relative'}}>
                Owner: family A
                <div style={{position: 'absolute', left: 0, top: 40, height: 7, width: `${cross * 100}%`, background: C.red}} />
              </div>
              <div style={{opacity: prog(f, owner + 8, 8), color: C.red}}>Owner: family B</div>
            </div>
          </Logbook>
        </div>
        <div style={{position: 'absolute', left: 600, top: 760}}>
          <RaiStone s={0.75} />
        </div>
        <div style={{position: 'absolute', left: 640, top: 690, transform: `scale(${pop(f, 6)})`}}>
          <Note text="(stays put)" at={6} size={50} color="#FFD9A0" />
        </div>
      </Cam>
      <STitle text={f < rem - 6 ? 'NOBODY *MOVES* THEM' : 'EVERYONE JUST *REMEMBERS*'} size={100} delay={f < rem - 6 ? 0 : rem - 6} />
      <Sfx at={owner} file="paper" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 5 · "One stone sank on the trip from Palau, about 250 miles away. Its owners stayed rich anyway." */
const Y5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sank = useCue('sank', 0.15);
  const rich = useCue('stayed rich', 0.8);
  const sink = prog(f, sank + 4, 30, Easing.in(Easing.quad));
  const late = f >= rich - 6;
  return (
    <AbsoluteFill>
      <SeaBG />
      <Cam d={d} from={1} to={1.05}>
        {!late ? (
          <>
            <div style={{position: 'absolute', left: 60, top: 560 + Math.sin(f / 8) * 8, transform: `rotate(${Math.sin(f / 10) * 3 + sink * 10}deg)`}}>
              <Canoe w={900}>
                <div style={{display: 'flex', justifyContent: 'center', transform: `translateY(${sink * 640}px) rotate(${sink * 40}deg)`}}>
                  <RaiStone s={0.85} />
                </div>
              </Canoe>
            </div>
            <Waves y={900} />
          </>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
            <div style={{transform: `scale(${lerp(1.3, 1, prog(f, rich - 6, 10, back))})`}}>
              <Logbook w={600} h={520}>
                <div style={{position: 'absolute', left: 90, top: 60, right: 30, fontFamily: HAND, fontSize: 54, color: '#2A3E6A', lineHeight: '74px'}}>
                  <div>Stone at the bottom of the sea</div>
                  <div style={{color: C.red}}>Still counts. ✓</div>
                </div>
              </Logbook>
            </div>
          </div>
        )}
      </Cam>
      {!late ? <STitle text="IT *SANK* ON THE WAY" size={120} /> : <STitle text="OWNERS STAYED *RICH*" size={120} delay={rich - 6} />}
      {!late ? (
        <Row y={1150}>
          <Card big="~250 MI (400 KM)" small="FROM PALAU" size={70} />
        </Row>
      ) : null}
      <Sfx at={sank + 6} file="whoosh" volume={0.4} />
      <Src text="NPR PLANET MONEY / W. H. FURNESS (1910)" y={1080} at={4} />
    </AbsoluteFill>
  );
};

/* 6 · "Wait, what? That's your bank account. Money is a number everybody agrees on." */
const Y6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bank = useCue('your bank account', 0.35);
  const agree = useCue('agrees on', 0.85);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A16" />
      <Cam d={d} from={1.04} to={1}>
        <div style={{position: 'absolute', left: 90, top: 640, transform: `scale(${pop(f, bank - 4)})`}}>
          <RaiStone s={0.7} />
        </div>
        <div style={{position: 'absolute', left: 470, top: 790, fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.paper, opacity: prog(f, bank, 8)}}>=</div>
        <div style={{position: 'absolute', left: 600, top: 560, transform: `scale(${pop(f, bank + 4)}) rotate(5deg)`}}>
          <div style={{transform: 'scale(0.75)', transformOrigin: 'top left'}}>
            <Phone s={1}>
              <BankScreen balance="$1,240.00" />
            </Phone>
          </div>
        </div>
      </Cam>
      <STitle text={f < bank - 4 ? 'WAIT, *WHAT?*' : f < agree - 6 ? "THAT'S YOUR *BANK* *ACCOUNT*" : 'MONEY = A NUMBER WE *AGREE* ON'} size={f < bank - 4 ? 150 : 100} delay={f < bank - 4 ? 0 : f < agree - 6 ? bank - 4 : agree - 6} />
      <Sfx at={2} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 7 · "Honestly? Yap invented online banking. With rocks." (channel opinion) */
const Y7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const rocks = useCue('with rocks', 0.6);
  const q = Math.max(rocks + 14, d - 56);
  return (
    <AbsoluteFill>
      <VDesk tone="#22180F" />
      <Burst color="rgba(255,214,150,0.1)" />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative'}}>
            <RaiStone s={1.2} />
            <div style={{position: 'absolute', left: 430, top: 40, transform: `scale(${pop(f, 8)})`}}>
              <TapIcon s={1.2} color={C.paper} t={(f % 30) / 30} />
            </div>
          </div>
        </div>
      </Cam>
      {f < q ? (
        <>
          <STitle text="YAP INVENTED *ONLINE* *BANKING*" size={104} />
          <Row y={1160}>
            <PStamp text="WITH ROCKS" at={rocks - 4} size={90} />
          </Row>
          <Row y={1080}>
            <div style={{opacity: interpolate(f, [4, 12], [0, 1], cl), fontFamily: TYPE, fontSize: 30, color: '#FFD9A0'}}>OUR TAKE</div>
          </Row>
        </>
      ) : null}
      <QCard q="WHICH WOULD YOU CARRY?" a="STONE" b="CARD" at={q} />
      <Sfx at={q} file="ding" volume={0.45} />
      <Sfx at={rocks - 2} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

export const SHORT_YAP: ShortDef = {
  id: 'yap',
  voice: 'shorts/yap-voice.mp3',
  captions: capsOf('yap'),
  music: {file: 'rabbit-hole', gain: 0.89},
  script:
    "Your bank balance actually works like a giant stone at the bottom of the sea. On the island of Yap, in the Pacific, the big money is carved stone. It's called rai. The biggest one is 12 feet wide and about 8,800 pounds. That's as heavy as about 700,000 quarters. Here's the weird part: nobody moves them. When a stone gets a new owner, everyone just... remembers. One stone sank on the trip from Palau, about 250 miles away. Its owners stayed rich anyway. Wait, what? That's your bank account. Money is a number everybody agrees on. Honestly? Yap invented online banking. With rocks. So next time you tap your card, think about it. Because...",
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'your bank balance', C: Y0, sfx: [{at: 0, file: 'press', volume: 0.45}]},
    {anchor: 'on the island', C: Y1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: "the biggest one", C: Y2, trans: "drop"},
    {anchor: 'and about', C: Y3, trans: 'slide'},
    {anchor: "here's the weird part", C: Y4, trans: 'whip'},
    {anchor: 'one stone sank', C: Y5, trans: 'flip'},
    {anchor: 'wait what', C: Y6, trans: 'zoom'},
    {anchor: 'honestly yap', C: Y7, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ======================= SHORT 12 · THE 1933 DOUBLE EAGLE ======================= */

/* 0 · HOOK "Your twenty-dollar bill used to be a gold coin. One sold for 18.9 million dollars." */
const D0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const m = prog(f, 10, 16, out);
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk tone="#20170C" />
        <Burst color="rgba(255,210,120,0.14)" />
        <div style={{position: 'absolute', left: 40, top: 640, transform: `rotate(${-10 + m * 6}deg) scale(${lerp(1, 0.8, m)})`, opacity: lerp(1, 0.55, m)}}>
          <Note$ value="$20" w={500} id="d0" tone="green" />
        </div>
        <div style={{position: 'absolute', left: 380, top: 600, transform: `scale(${lerp(0.7, 1, m)})`}}>
          <GoldCoin s={2.1} shine={((f % 50) / 50)} />
        </div>
        <div style={{position: 'absolute', left: 60, top: 1050, transform: `scale(${pop(f, 14)})`}}>
          <PriceTag text="$18.9M" s={0.8} r={-6} />
        </div>
      </HookArt>
      <SHook kicker="THE 1933 DOUBLE EAGLE" size={88}>
        THIS <R>$20</R> COIN SOLD FOR <R>$18.9 MILLION</R>
      </SHook>
    </AbsoluteFill>
  );
};

/* 1 · "But almost nobody is allowed to own one." (2nd hook) */
const D1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const own = useCue('own one', 0.7);
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1610" />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `rotate(${shake(f, own, 8, 10)}deg)`}}>
          <GoldCoin s={2} spin={Math.sin(f / 12) * 0.4} />
        </div>
      </Cam>
      <STitle text="ALMOST NOBODY CAN *OWN* ONE" size={116} />
      <Row y={1150}>
        <PStamp text="ILLEGAL TO OWN" at={own - 4} size={90} r={-7} />
      </Row>
    </AbsoluteFill>
  );
};

/* 2 · "1933. The Mint struck 445,500 Double Eagles. Then Roosevelt pulled gold coins out of circulation." */
const D2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const struck = Math.min(useCue('445,500', 0.3), 8);
  const pulled = useCue('pulled gold', 0.65);
  const late = f >= pulled - 6;
  const n = Math.min(40, Math.floor(Math.max(0, f - struck + 4) / 1.5));
  return (
    <AbsoluteFill>
      <VDesk tone="#221A10" />
      <Cam d={d} from={1} to={1.06}>
        {!late ? (
          new Array(n).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 130 + (i % 8) * 90 + (Math.floor(i / 8) % 2) * 40, top: 1020 - Math.floor(i / 8) * 100, transform: `rotate(${(i * 29) % 30 - 15}deg)`}}>
              <GoldCoin s={0.45} />
            </div>
          ))
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.3, 1, prog(f, pulled - 6, 10, back))}) rotate(-2deg)`}}>
            <div style={{width: 660, background: C.paper, border: `8px solid ${C.ink}`, padding: '30px 40px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', fontFamily: DISPLAY, color: C.ink}}>
              <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded}}>EXECUTIVE ORDER · APRIL 1933</div>
              <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1, marginTop: 14}}>GOLD COINS: <R>TURN THEM IN</R></div>
              <div style={{marginTop: 20, display: 'flex', gap: 14}}>
                {[0, 1, 2].map((i) => (
                  <GoldCoin key={i} s={0.4} />
                ))}
              </div>
            </div>
          </div>
        )}
      </Cam>
      {!late ? <STitle text={`1933: *${Number(roll(f, struck - 4, 20, 445500, 0)).toLocaleString('en-US')}* STRUCK`} size={110} delay={-1} /> : <STitle text="THEN GOLD GOT *PULLED*" size={116} delay={pulled - 6} />}
      {new Array(8).fill(0).map((_, i) => (
        <Sfx key={i} at={struck - 4 + i * 4} file="tick" volume={0.25} />
      ))}
      <Sfx at={pulled - 4} file="press" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 3 · "Almost all got melted. Two went to the Smithsonian. A few... walked out the door." */
const D3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const two = useCue('two went', 0.4);
  const walked = useCue('walked out', 0.8);
  const stage = f < two - 4 ? 0 : f < walked - 6 ? 1 : 2;
  return (
    <AbsoluteFill>
      <VDesk tone={stage === 0 ? '#2A160A' : '#1E1A16'} />
      <Cam d={d} from={1} to={1.06}>
        {stage === 0 ? (
          <>
            <div style={{position: 'absolute', left: 280, top: 760}}>
              <Crucible s={1} />
            </div>
            {[0, 1, 2, 3].map((i) => {
              const t = ((f + i * 7) % 28) / 28;
              return (
                <div key={i} style={{position: 'absolute', left: 380 + i * 70, top: 440 + t * 380, opacity: 1 - t * 0.6, transform: `rotate(${t * 180}deg)`}}>
                  <GoldCoin s={0.4} />
                </div>
              );
            })}
          </>
        ) : stage === 1 ? (
          <div style={{position: 'absolute', left: 160, top: 450, transform: `scale(${lerp(1.2, 1, prog(f, two - 4, 10, back))}) scale(0.72)`, transformOrigin: 'top center'}}>
            <MuseumCase label="SMITHSONIAN">
              <div style={{display: 'flex', gap: 40}}>
                <GoldCoin s={0.8} shine={(f % 40) / 40} />
                <GoldCoin s={0.8} />
              </div>
            </MuseumCase>
          </div>
        ) : (
          <>
            <div style={{position: 'absolute', left: 560, top: 470, width: 340, height: 700, background: '#5A4128', border: `10px solid ${C.ink}`}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 680, background: '#7A5A3A', border: `6px solid ${C.ink}`, transformOrigin: 'left center', transform: 'perspective(800px) rotateY(-35deg)'}} />
            </div>
            <div style={{position: 'absolute', left: interpolate(f, [walked - 6, walked + 30], [180, 640], cl), top: 860 + Math.abs(Math.sin(f / 3)) * -24}}>
              <GoldCoin s={0.6} spin={f / 4} />
            </div>
          </>
        )}
      </Cam>
      <STitle text={stage === 0 ? 'ALMOST ALL: *MELTED*' : stage === 1 ? 'TWO: THE *SMITHSONIAN*' : 'A FEW... *WALKED* OUT'} size={112} delay={stage === 0 ? 0 : stage === 1 ? two - 4 : walked - 6} />
      <Sfx at={two - 4} file="ding" volume={0.4} />
      <Sfx at={walked - 4} file="whoosh" volume={0.4} />
    </AbsoluteFill>
  );
};

/* 4 · "One landed with the King of Egypt. In 1996, the Secret Service grabbed it in a sting in New York." */
const D4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sting = useCue('in 1996', 0.5);
  const late = f >= sting - 4;
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1610" />
      <Cam d={d} from={1} to={1.06}>
        {!late ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 480, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{transform: `translateY(${lerp(-200, 0, prog(f, 4, 12, back))}px) rotate(${Math.sin(f / 9) * 4}deg)`}}>
              <Crown s={1.1} />
            </div>
            <GoldCoin s={1.4} />
          </div>
        ) : (
          <>
            <div style={{position: 'absolute', left: 270, top: 520, transform: `scale(${lerp(1.3, 1, prog(f, sting - 4, 10, back))})`}}>
              <GoldCoin s={1.2} />
            </div>
            <div style={{position: 'absolute', left: 90, top: 450, transform: `scale(${pop(f, sting + 2)}) rotate(-14deg)`}}>
              <Badge s={0.9} />
            </div>
            <div style={{position: 'absolute', left: 300, top: 960}}>
              <PStamp text="SEIZED" at={sting + 12} size={96} r={-8} />
            </div>
          </>
        )}
      </Cam>
      {!late ? <STitle text="THE *KING* OF EGYPT" size={124} /> : <STitle text="1996: SECRET SERVICE *STING*" size={104} delay={sting - 4} />}
      {late ? (
        <Row y={1180}>
          <Note text="(yes, them again)" at={sting + 22} size={52} color="#FFD9A0" />
        </Row>
      ) : null}
      <Sfx at={sting + 14} file="thud" volume={0.5} />
    </AbsoluteFill>
  );
};

/* 5 · "2002: sold for 7.59 million. Plus twenty bucks to the government, to make it legal money." */
const D5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const plus = useCue('plus 20', 0.5);
  return (
    <AbsoluteFill>
      <VDesk tone="#20170C" />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 760, background: '#1A221C', border: `10px solid ${C.ink}`, padding: '30px 40px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', fontFamily: TYPE, color: '#F2D58A'}}>
            <div style={{fontSize: 34, opacity: 0.8}}>AUCTION · NEW YORK · 2002</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 118, lineHeight: 1.1}}>${Number(roll(f, 2, 18, 7590000, 0)).toLocaleString('en-US')}</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 92, color: '#9BE05A', opacity: prog(f, plus - 2, 8)}}>+ $20</div>
            <div style={{fontSize: 30, opacity: prog(f, plus + 6, 8)}}>“MONETIZATION” FEE, PAID TO THE U.S.</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 620, top: 920, transform: `scale(${pop(f, plus)})`}}>
          <Note$ value="$20" w={260} id="d5" tone="green" />
        </div>
      </Cam>
      <STitle text={f < plus - 4 ? '2002: *$7.59* *MILLION*' : 'PLUS *$20* = LEGAL'} size={108} delay={f < plus - 4 ? 0 : plus - 4} />
      <Src text="U.S. MINT PRESS RELEASE, AUG 2002" y={1150} at={plus} />
      <Sfx at={plus} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 6 · "2021: 18.9 million. That's about 944,000 times face value." (own math: $18,872,250 / $20) */
const D6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const times = useCue("that's about", 0.5);
  const hit = prog(f, 14, 5, Easing.in(Easing.quad));
  const late = f >= times - 4;
  return (
    <AbsoluteFill>
      <VDesk tone="#22180A" />
      <Burst color="rgba(255,210,120,0.12)" />
      <Cam d={d} from={1.04} to={1}>
        <div style={{position: 'absolute', left: 110, top: 520 + shake(f, 19, 14, 10)}}>
          <GoldCoin s={1.2} />
        </div>
        <div style={{position: 'absolute', left: 560, top: 640}}>
          <Gavel s={1.2} hit={hit} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, 6)})`}}>
          <Card big={late ? '≈ 944,000 ×' : `$${Number(roll(f, 4, 16, 18872250, 0)).toLocaleString('en-US')}`} small={late ? 'ITS FACE VALUE (OUR MATH)' : 'SOTHEBY’S · JUNE 2021'} size={late ? 120 : 96} />
        </div>
      </Cam>
      <STitle text={late ? '944,000× *FACE* *VALUE*' : '2021: *$18.9* *MILLION*'} size={108} delay={late ? times - 4 : 0} />
      <Sfx at={19} file="thud" volume={0.55} />
      <Sfx at={times} file="ding" volume={0.45} />
      <Src text="COIN WORLD / SOTHEBY’S, JUNE 8 2021" y={1150} at={20} />
    </AbsoluteFill>
  );
};

/* 7 · "Honestly? Best twenty bucks anyone ever spent." (channel opinion) */
const D7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const best = useCue('best 20', 0.4);
  const q = Math.max(best + 20, d - 56);
  return (
    <AbsoluteFill>
      <VDesk tone="#20170C" />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', transform: `rotate(${Math.sin(f / 8) * 3}deg)`}}>
          <Note$ value="$20" w={700} id="d7" tone="gold" />
        </div>
      </Cam>
      {f < q ? (
        <>
          <STitle text="BEST *$20* EVER SPENT" size={124} />
          <Row y={1100}>
            <PStamp text="OUR TAKE" at={best + 4} size={84} />
          </Row>
        </>
      ) : null}
      <QCard q="KEEP IT OR SELL IT?" a="KEEP" b="SELL" at={q} />
      <Sfx at={q} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

export const SHORT_EAGLE: ShortDef = {
  id: 'eagle',
  voice: 'shorts/eagle-voice.mp3',
  captions: capsOf('eagle'),
  music: {file: 'first-rodeo', gain: 0.87},
  script:
    "Your twenty-dollar bill used to be a gold coin. One sold for 18.9 million dollars. But almost nobody is allowed to own one. 1933. The Mint struck 445,500 Double Eagles. Then Roosevelt pulled gold coins out of circulation. Almost all got melted. Two went to the Smithsonian. A few... walked out the door. One landed with the King of Egypt. In 1996, the Secret Service grabbed it in a sting in New York. 2002: sold for 7.59 million. Plus twenty bucks to the government, to make it legal money. 2021: 18.9 million. That's about 944,000 times face value. Honestly? Best twenty bucks anyone ever spent. And it all started because...",
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'your 20 bill', C: D0, sfx: [{at: 0, file: 'press', volume: 0.45}]},
    {anchor: 'but almost nobody', C: D1, trans: 'drop'},
    {anchor: '1933', C: D2, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'almost all got melted', C: D3, trans: 'burn'},
    {anchor: 'one landed with', C: D4, trans: 'whip'},
    {anchor: '2002', C: D5, trans: 'flip'},
    {anchor: '2021', C: D6, trans: 'slide'},
    {anchor: 'honestly best', C: D7, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};

/* ---------- Facebook covers (text in the middle, safe from 4:5 / 1:1 crops) ---------- */
const COVERS4 = {
  secret: {tone: '#21170F', kicker: 'NOT TO GUARD THE PRESIDENT', text: 'THE SECRET SERVICE WAS MADE TO PROTECT YOUR *CASH*', size: 104, art: <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Badge s={0.9} /><Note$ value="$20" w={520} id="cv1" /></div>},
  yap: {tone: '#1E2A34', kicker: 'STONE MONEY OF YAP', text: 'THIS MONEY WEIGHS *8,800* *LB*', size: 120, art: <RaiStone s={1.1} />},
  eagle: {tone: '#20170C', kicker: 'THE 1933 DOUBLE EAGLE', text: 'THIS *$20* COIN SOLD FOR *$18.9M*', size: 120, art: <GoldCoin s={1.7} />},
};

export const CoverWeek4: React.FC<{id: keyof typeof COVERS4}> = ({id}) => {
  const c = COVERS4[id];
  return (
    <AbsoluteFill>
      <VDesk tone={c.tone} />
      <Burst color="rgba(255,214,150,0.14)" />
      <div style={{position: 'absolute', top: 1120, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{c.art}</div>
      <HookHeadline kicker={c.kicker} text={c.text} size={c.size} y={470} />
    </AbsoluteFill>
  );
};
