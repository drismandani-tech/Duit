/** Short 6 (week 2, science) · Your Banana Is Radioactive */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Lines, Note, OLD, OLD_I, Press, Stamp, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Banana, Geiger, Slipper, Sun, Trefoil} from './art-science';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/banana.json';

const SCI = 'The Science Gazette';

/* 0 · "Your banana is radioactive." */
export const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const rad = useCue('radioactive', 0.6);
  const s = usePush(d, 1.04, 1.1);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170 + shake(f, rad + 4, 14, 8)} s={s} r={1.2}>
        <Page w={940} h={1120} id="s6b0" pad="40px 46px">
          <Masthead title={SCI} left="FRUIT DESK" right="BREAKING" />
          <div style={{marginTop: 24}}>
            <Press text="YOUR BANANA IS *RADIOACTIVE*" from={2} size={110} stagger={2} />
          </div>
          <div style={{position: 'relative', display: 'flex', justifyContent: 'center', marginTop: 40}}>
            <div style={{transform: `rotate(${Math.sin(f / 12) * 4}deg)`}}>
              <Banana s={1.6} />
            </div>
            <div style={{position: 'absolute', right: 30, top: -30, transform: `scale(${f >= rad ? lerp(1.6, 1, prog(f, rad, 8, back)) : 0}) rotate(${f * 0.6}deg)`}}>
              <Trefoil s={0.8} />
            </div>
          </div>
          <div style={{display: 'flex', gap: 30, marginTop: 40}}>
            <Lines n={5} w={420} seed="s6b0a" />
            <Lines n={5} w={420} seed="s6b0b" />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "Like, actually radioactive." */
export const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const v = 0.35 + Math.abs(Math.sin(f / 2.7)) * 0.3 + random(`gg${f}`) * 0.1;
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-560}>
        <Banana s={1.1} face />
      </Center>
      <Center y={-60}>
        <Geiger v={v} s={1.6} />
      </Center>
      <Center y={320} r={-4}>
        <Note text="click... click... click" at={4} size={78} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "Bananas are packed with potassium, and a tiny fraction of all potassium is naturally radioactive." */
export const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const frac = useCue('tiny fraction', 0.5);
  const nat = useCue('naturally radioactive', 0.8);
  const N = 120;
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-560}>
        <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
          <div style={{width: 300, height: 340, background: C.paper, border: `7px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', padding: 18, position: 'relative', transform: `scale(${lerp(1.4, 1, prog(f, 2, 12, back))})`}}>
            <div style={{fontFamily: TYPE, fontSize: 34, color: C.ink}}>19</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 170, color: C.ink, textAlign: 'center', lineHeight: 1}}>K</div>
            <div style={{fontFamily: OLD, fontSize: 38, color: C.ink, textAlign: 'center'}}>Potassium</div>
          </div>
          <div style={{transform: 'rotate(-20deg)'}}>
            <Banana s={0.8} />
          </div>
        </div>
      </Center>
      <Center y={60}>
        <div style={{background: C.paper, padding: 30, border: `5px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', opacity: f >= frac - 4 ? 1 : 0}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 54px)', gap: 12}}>
            {new Array(N).fill(0).map((_, i) => {
              const hot = i === 77;
              const on = f >= nat && hot;
              return <div key={i} style={{width: 54, height: 54, borderRadius: 27, background: on ? C.red : '#B9AF98', border: `4px solid ${C.ink}`, transform: on ? `scale(${1.3 + Math.sin(f / 3) * 0.15})` : undefined, boxShadow: on ? '0 0 24px rgba(255,80,40,0.9)' : undefined}} />;
            })}
          </div>
        </div>
      </Center>
      <Center y={480} r={-3}>
        <Note text="this one's the troublemaker" at={nat + 6} size={66} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 3 · "So every banana gives you a little dose of radiation. About 0.1 microsieverts." */
export const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const micro = useCue('microsieverts', 0.7);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160}>
        <Page w={920} h={1100} id="s6b3" pad="40px 46px" tone={C.paper}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>LAB REPORT · SPECIMEN: 1 BANANA</div>
          <div style={{borderTop: `3px dashed ${C.ink}`, margin: '20px 0'}} />
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <Banana s={1.3} />
          </div>
          <div style={{fontFamily: OLD, fontSize: 40, color: C.ink, marginTop: 30, textAlign: 'center'}}>Radiation dose per banana:</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 200, color: C.red, textAlign: 'center', lineHeight: 1.1, opacity: f >= micro - 6 ? 1 : 0.1, transform: `scale(${f >= micro - 6 ? lerp(1.4, 1, prog(f, micro - 6, 10, out)) : 1})`}}>0.1 µSv</div>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded, textAlign: 'center'}}>MICROSIEVERTS</div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
            <Note text="(that's teeny tiny)" at={micro + 10} size={56} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 4 · "Is that a lot? Nope." */
export const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const nope = useCue('nope', 0.6);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-300}>
        <Press text="IS THAT A *LOT?*" from={0} size={130} color={C.paper} />
      </Center>
      <Center y={150}>
        <div style={{background: C.paper, padding: '50px 60px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', transform: 'rotate(-3deg)', opacity: f >= nope - 6 ? 1 : 0}}>
          <Stamp text="NOPE" at={nope - 6} size={200} r={-6} />
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "According to the EPA, you'd have to eat about 100 bananas to match the natural radiation
       you already get from your surroundings in a single day." */
export const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const hundred = useCue('100 bananas', 0.3);
  const day = useCue('single day', 0.85);
  const fill = Math.round(interpolate(f, [hundred, Math.max(hundred + 10, day - 6)], [0, 100], cl));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170}>
        <Page w={960} h={1140} id="s6b5" pad="36px 40px">
          <div style={{fontFamily: TYPE, fontSize: 28, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>SOURCE: U.S. EPA</div>
          <Press text="100 BANANAS = *1* *DAY* OF EVERYDAY RADIATION" from={0} size={70} stagger={2} />
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 6, marginTop: 24}}>
            {new Array(100).fill(0).map((_, i) => (
              <div key={i} style={{height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i < fill ? 1 : 0.12, transform: i < fill && i > fill - 4 ? 'scale(1.2)' : undefined}}>
                <Banana s={0.2} />
              </div>
            ))}
          </div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, marginTop: 20}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 110, color: C.red, fontVariantNumeric: 'tabular-nums'}}>{fill}</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 80, color: C.ink}}>=</div>
            <div style={{opacity: f >= day ? 1 : 0.15, transform: `scale(${f >= day ? lerp(1.4, 1, prog(f, day, 10, back)) : 1})`, display: 'flex', alignItems: 'center', gap: 10}}>
              <Sun s={0.55} spin={f} />
              <div style={{fontFamily: HAND, fontSize: 52, color: C.ink, lineHeight: 1}}>
                one normal
                <br />
                day of life
              </div>
            </div>
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "And the EPA says foods like this pose no radiation risk at all." */
export const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const risk = useCue('no radiation risk', 0.6);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160} s={s} r={-1.2}>
        <Page w={920} h={1100} id="s6b6" pad="44px 50px" tone="#E6E0CF" fold={false}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em'}}>OFFICIAL FINDING</div>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, marginTop: 10}}>RE: BANANAS, BRAZIL NUTS &amp; FRIENDS</div>
          <div style={{borderTop: `4px solid ${C.ink}`, margin: '24px 0'}} />
          <div style={{fontFamily: OLD, fontSize: 44, color: C.ink, lineHeight: 1.4}}>
            “Because the amount of radiation is very small, these foods do not pose a radiation risk.”
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, marginTop: 16}}>U.S. Environmental Protection Agency</div>
          <div style={{marginTop: 40}}>
            <Lines n={6} w={820} seed="s6b6" />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="SAFE TO EAT" at={risk} size={84} r={-8} color={C.green} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · "So keep eating bananas. The only truly dangerous part is the peel on the floor." */
export const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const peel = useCue('peel on the floor', 0.6);
  const slip = prog(f, peel + 4, 14, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-560}>
        <div style={{background: '#F2CF4A', border: `8px solid ${C.ink}`, padding: '14px 40px', transform: 'rotate(-3deg)', boxShadow: '0 16px 40px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.ink, textAlign: 'center', lineHeight: 1}}>⚠ CAUTION</div>
          <div style={{fontFamily: TYPE, fontSize: 36, color: C.ink, textAlign: 'center'}}>ACTUAL DANGER AHEAD</div>
        </div>
      </Center>
      <Center y={-60}>
        <div style={{position: 'relative', width: 800, height: 620}}>
          <div style={{position: 'absolute', left: 180 + slip * 60, top: 40}}>
            <Slipper t={slip} s={1.3} />
          </div>
          <div style={{position: 'absolute', left: 300, top: 520}}>
            <Banana s={0.8} peel />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 600, borderTop: `8px solid ${C.paper}`, opacity: 0.6}} />
        </div>
      </Center>
      <Center y={-780} r={-4}>
        <Note text="keep eating bananas!" at={6} size={78} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 8 · "Follow for more weird science." */
export const B8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160} s={s} r={-1}>
        <Page w={940} h={1000} id="s6b8" pad="40px 46px">
          <Masthead title={SCI} left="NEXT WEEK" right="WEIRD TECH" />
          <div style={{marginTop: 50}}>
            <Press text="FOLLOW FOR MORE *WEIRD* SCIENCE" from={0} size={110} stagger={2} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 30, transform: `rotate(${Math.sin(f / 10) * 8}deg)`}}>
            <Banana s={1} face />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_BANANA: ShortDef = {
  id: 'banana',
  voice: 'shorts/banana-voice.mp3',
  captions,
  music: {file: 'patience', gain: 0.98},
  script: `Your banana is radioactive. Like, actually radioactive. Bananas are packed with potassium, and a tiny fraction of all potassium is naturally radioactive. So every banana gives you a little dose of radiation. About 0.1 microsieverts. Is that a lot? Nope. According to the EPA, you'd have to eat about 100 bananas to match the natural radiation you already get from your surroundings in a single day. And the EPA says foods like this pose no radiation risk at all. So keep eating bananas. The only truly dangerous part is the peel on the floor. Follow for more weird science.`,
  beats: [
    {anchor: 'your banana is', C: B0, sfx: [{at: 2, file: 'press', volume: 0.4}]},
    {anchor: 'like actually', C: B1, trans: 'zoom', sfx: [0, 7, 11, 19, 24, 30].map((at) => ({at, file: 'tick', volume: 0.5}))},
    {anchor: 'bananas are packed', C: B2, trans: 'ink'},
    {anchor: 'so every banana', C: B3, trans: 'slide'},
    {anchor: 'is that a lot', C: B4, trans: 'whip'},
    {anchor: 'according to the epa', C: B5, trans: 'flip'},
    {anchor: 'and the epa says', C: B6, trans: 'drop'},
    {anchor: 'so keep eating', C: B7, trans: 'slide', sfx: [{at: 40, file: 'thud', volume: 0.45}]},
    {anchor: 'follow for more', C: B8, trans: 'rise'},
  ],
};
