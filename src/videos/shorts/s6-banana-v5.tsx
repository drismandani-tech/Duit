/** Short 6 · Radioactive banana, v5 visual standard (see s4-venus-v5.tsx). */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Note, OLD, Sfx, Stamp, TYPE, back, cl, lerp, prog} from '../money/archive/kit';
import {Banana, Geiger, Slipper, Sun, Trefoil} from './art-science';
import {SP, ShortDef, VDesk, shake, useCue} from './engine';
import {cutCaptions} from './hook';
import {Cam, Card, SAFE, Title, pop} from './s4-venus-v5';
import {HookArt, HookCard} from './s5-neutron-v5';
import cuts from './cuts-v2.json';
import caps from './captions/banana.json';

const R = ({children}: {children: React.ReactNode}) => <span style={{color: C.red}}>{children}</span>;
const needle = (f: number, base: number, amp: number) => base + Math.abs(Math.sin(f / 2.3)) * amp + random(`gn${f}`) * amp * 0.4;

/** Yellow-tinted rays used on the banana scenes. */
const Rays: React.FC<{color?: string}> = ({color = 'rgba(242,207,74,0.14)'}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540 1000) rotate(${f * 0.6})`}>
        {new Array(18).fill(0).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const b = a + Math.PI / 30;
          return <path key={i} d={`M0 0 L ${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L ${Math.cos(b) * 1400} ${Math.sin(b) * 1400} Z`} fill={color} />;
        })}
      </g>
    </svg>
  );
};

/* 0 · HOOK "Your banana is radioactive!" */
const K0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <VDesk tone="#1E1A0A" />
        <Rays />
        <div style={{position: 'absolute', left: 50, top: 600, transform: `rotate(${Math.sin(f / 6) * 5}deg)`}}>
          <Banana s={2.35} />
        </div>
        <div style={{position: 'absolute', right: SAFE - 20, top: 560, transform: `scale(${1 + Math.abs(Math.sin(f / 4)) * 0.08}) rotate(${f * 2}deg)`}}>
          <Trefoil s={0.95} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center'}}>
          <Geiger v={needle(f, 0.55, 0.3)} s={0.85} />
        </div>
      </HookArt>
      <HookCard kicker="YES, THE ONE IN YOUR KITCHEN" size={120}>
        YOUR BANANA IS <R>RADIOACTIVE</R>
      </HookCard>
    </AbsoluteFill>
  );
};

/* 1 · "Bananas are packed with potassium, and a tiny fraction of all potassium is naturally radioactive." */
const K1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const frac = useCue('tiny fraction', 0.5);
  const nat = useCue('naturally radioactive', 0.8);
  const N = 60;
  const hot = 37;
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.06}>
        {f < frac - 4 ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
            <div style={{width: 420, height: 480, background: C.paper, border: `8px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', padding: 22, transform: `scale(${lerp(1.4, 1, prog(f, 2, 12, back))}) rotate(-3deg)`}}>
              <div style={{fontFamily: TYPE, fontSize: 44, color: C.ink}}>19</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 250, color: C.ink, textAlign: 'center', lineHeight: 1}}>K</div>
              <div style={{fontFamily: OLD, fontSize: 52, color: C.ink, textAlign: 'center'}}>Potassium</div>
            </div>
            <div style={{transform: `rotate(${-30 + Math.sin(f / 8) * 6}deg) scale(${pop(f, 10)})`}}>
              <Banana s={1.25} />
            </div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 520, background: C.paper, padding: 28, border: `6px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', transform: `scale(${lerp(1.15, 1, prog(f, frac - 4, 10, back))})`}}>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 12}}>
              {new Array(N).fill(0).map((_, i) => {
                const on = f >= nat && i === hot;
                return <div key={i} style={{aspectRatio: '1', borderRadius: '50%', background: on ? C.red : '#B9AF98', border: `5px solid ${C.ink}`, transform: on ? `scale(${1.35 + Math.sin(f / 3) * 0.15})` : `translateY(${Math.sin(f / 6 + i) * 3}px)`, boxShadow: on ? '0 0 30px rgba(255,80,40,0.9)' : undefined}} />;
              })}
            </div>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded, textAlign: 'center', marginTop: 16, letterSpacing: '0.08em'}}>POTASSIUM ATOMS (NOT TO SCALE)</div>
          </div>
        )}
      </Cam>
      <Sfx at={nat} file="ding" volume={0.4} />
      <Title text={f < frac - 4 ? 'PACKED WITH *POTASSIUM*' : 'A TINY BIT IS *RADIOACTIVE*'} size={92} top={140} delay={f < frac - 4 ? 0 : frac - 4} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1420, display: 'flex', justifyContent: 'center'}}>
        <Note text="this one's the troublemaker" at={nat + 6} size={64} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* 2 · "So every banana gives you a little dose of radiation. About 0.1 microsieverts." */
const K2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const micro = useCue('microsieverts', 0.7);
  const at = micro - 8;
  return (
    <AbsoluteFill>
      <VDesk tone="#1E1A0A" />
      <Rays color="rgba(242,207,74,0.1)" />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 60, top: 520, transform: `rotate(${-8 + Math.sin(f / 9) * 4}deg)`}}>
          <Banana s={2.25} face />
        </div>
        {new Array(8).fill(0).map((_, i) => {
          const t = ((f + i * 9) % 50) / 50;
          return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(i) * (150 + t * 360), top: 800 + Math.sin(i * 1.7) * (90 + t * 260), width: 18, height: 18, borderRadius: '50%', background: '#9BE05A', opacity: (1 - t) * 0.8, boxShadow: '0 0 14px rgba(155,224,90,0.9)'}} />;
        })}
      </Cam>
      <Title text="EVERY BANANA = A TINY *DOSE*" size={92} top={140} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1250, display: 'flex', justifyContent: 'center', transform: `scale(${f >= at ? lerp(1.4, 1, prog(f, at, 10, back)) : 0})`}}>
        <Card big="0.1 µSv" small="MICROSIEVERTS PER BANANA" size={130} />
      </div>
      <Sfx at={at} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 3 · "Is that a lot? Nope." */
const K3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const nope = useCue('nope', 0.6);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.04} to={1} drift={8}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
          <Geiger v={f < nope ? needle(f, 0.25, 0.5) : needle(f, 0.02, 0.04)} s={1.85} />
        </div>
      </Cam>
      <Title text="IS THAT A *LOT?*" size={120} top={150} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>
        <Stamp text="NOPE" at={nope - 4} size={190} r={-6} />
      </div>
    </AbsoluteFill>
  );
};

/* 4 · "According to the EPA, you'd have to eat about 100 bananas to match the natural radiation you already get from your surroundings in a single day." */
const K4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const hundred = useCue('100 bananas', 0.3);
  const day = useCue('single day', 0.85);
  const fill = Math.round(interpolate(f, [hundred - 4, Math.max(hundred + 10, day - 10)], [0, 100], cl));
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.05} drift={8}>
        <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 470, background: C.paper, border: `6px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', padding: '20px 18px'}}>
          <div style={{fontFamily: TYPE, fontSize: 28, color: C.ink, letterSpacing: '0.1em', textAlign: 'center', marginBottom: 10}}>SOURCE: U.S. EPA</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 4}}>
            {new Array(100).fill(0).map((_, i) => (
              <div key={i} style={{height: 66, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i < fill ? 1 : 0.12, transform: i < fill && i > fill - 4 ? 'scale(1.25)' : undefined}}>
                <Banana s={0.19} />
              </div>
            ))}
          </div>
        </div>
      </Cam>
      <Title text={`${fill} *BANANAS*`} size={110} top={150} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, transform: `scale(${f >= day ? lerp(1.4, 1, prog(f, day, 10, back)) : 0})`}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: C.paper, textShadow: '0 8px 24px rgba(0,0,0,0.7)'}}>=</div>
        <Sun s={0.7} spin={f} />
        <Card big="1 NORMAL DAY" small="OF NATURAL RADIATION" size={70} />
      </div>
      <Sfx at={day} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 5 · "So keep eating bananas! The only truly dangerous part is the peel on the floor." */
const K5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const peel = useCue('peel on the floor', 0.6);
  const slip = prog(f, peel + 4, 14, Easing.in(Easing.quad));
  const danger = f >= peel - 10;
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1} to={1.06}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 520 + shake(f, peel + 18, 20, 10), display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', width: 908, height: 900}}>
            <div style={{position: 'absolute', left: 230 + slip * 80, top: 30}}>
              <Slipper t={slip} s={1.85} />
            </div>
            <div style={{position: 'absolute', left: 330, top: 700, transform: `scale(${pop(f, 6)})`}}>
              <Banana s={1.3} peel />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 850, borderTop: `9px solid ${C.paper}`, opacity: 0.6}} />
          </div>
        </div>
      </Cam>
      <Sfx at={peel + 18} file="thud" volume={0.5} />
      {danger ? (
        <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 150, display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, peel - 10)}) rotate(-3deg)`}}>
          <div style={{background: '#F2CF4A', border: `8px solid ${C.ink}`, padding: '12px 36px', boxShadow: '0 16px 40px rgba(0,0,0,0.6)', textAlign: 'center'}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.ink, lineHeight: 1}}>⚠ REAL DANGER</div>
            <div style={{fontFamily: TYPE, fontSize: 34, color: C.ink}}>PEEL ON THE FLOOR</div>
          </div>
        </div>
      ) : (
        <Title text="KEEP EATING *BANANAS!*" size={104} top={150} />
      )}
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1440, display: 'flex', justifyContent: 'center'}}>
        <Note text="whoops." at={peel + 20} size={72} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

export const SHORT_BANANA_V5: ShortDef = {
  id: 'banana-v5',
  voice: 'shorts/banana-loop-voice.mp3',
  captions: cutCaptions(caps, (cuts as unknown as Record<string, [number, number][]>)['banana-loop']),
  music: {file: 'patience', gain: 0.98},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: 1580,
  beats: [
    {anchor: 'your banana is', C: K0, sfx: [{at: 0, file: 'press', volume: 0.45}, ...new Array(10).fill(0).map((_, i) => ({at: i * 7, file: 'tick', volume: 0.4}))]},
    {anchor: 'bananas are packed', C: K1, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'so every banana', C: K2, trans: 'slide'},
    {anchor: 'is that a lot', C: K3, trans: 'whip', sfx: new Array(6).fill(0).map((_, i) => ({at: i * 6, file: 'tick', volume: 0.4}))},
    {anchor: 'according to the epa', C: K4, trans: 'flip'},
    {anchor: 'so keep eating', C: K5, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
  ],
};
