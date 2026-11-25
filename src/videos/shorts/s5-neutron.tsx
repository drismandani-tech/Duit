/** Short 5 (week 2, science) · This Sugar Cube Weighs as Much as a Mountain */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Lines, Note, OLD_I, Press, Stamp, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Balance, GiantStar, Mountain, Pulsar, Skyline, Spoon, SugarCube, Sun, Teacup} from './art-science';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/neutron.json';

const SCI = 'The Science Gazette';

/* 0 · "This sugar cube weighs as much as a mountain." */
export const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const mtn = useCue('a mountain', 0.6);
  const m = prog(f, mtn, 14, back);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-620}>
        <Press text="SUGAR CUBE *VS.* MOUNTAIN" from={0} size={96} color={C.paper} />
      </Center>
      <Center y={0}>
        <Balance
          w={1000}
          tilt={interpolate(f, [0, mtn, mtn + 16], [-8, -8, 0], {...cl, easing: Easing.out(Easing.back(3))})}
          left={<SugarCube s={0.8} />}
          right={<div style={{transform: `scale(${m})`, transformOrigin: 'bottom center', opacity: f >= mtn ? 1 : 0}}><Mountain w={330} /></div>}
        />
      </Center>
      <Center y={330}>
        <Note text="perfectly balanced?!" at={mtn + 14} size={70} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "Well, it would, if it were made of neutron star." */
export const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ns = useCue('neutron star', 0.6);
  const g = prog(f, ns, 18);
  return (
    <AbsoluteFill>
      <VDesk tone="#140F0B" />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, rgba(120,190,255,${0.35 * g}), transparent 55%)`}} />
      <Center y={-200} s={lerp(1, 1.15, g)}>
        <div style={{transform: `translate(${shake(f, ns, 18, 14)}px, 0)`}}>
          <SugarCube s={2.2} glow={g} />
        </div>
      </Center>
      <Center y={330}>
        <div style={{opacity: f >= ns - 2 ? 1 : 0}}>
          <Press text="MADE OF *NEUTRON STAR*" from={ns} size={96} color={C.paper} />
        </div>
      </Center>
      <Center y={-700} r={-4}>
        <Note text="*terms and conditions apply" at={6} size={56} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "When a giant star runs out of fuel, its core can collapse into a neutron star." */
export const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fuel = useCue('out of fuel', 0.3);
  const col = useCue('collapse', 0.6);
  const t = prog(f, col, 14, Easing.in(Easing.cubic));
  const flash = interpolate(f, [col + 12, col + 16, col + 30], [0, 1, 0], cl);
  const gauge = 1 - prog(f, 0, Math.max(10, fuel + 10));
  return (
    <AbsoluteFill>
      <VDesk tone="#120D09" />
      <Center y={-180}>
        <div style={{position: 'relative', width: 700, height: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {t < 1 ? (
            <div style={{transform: `scale(${lerp(1.2, 0.05, t)})`}}>
              <GiantStar s={1.2} />
            </div>
          ) : (
            <div style={{transform: `scale(${lerp(0.4, 0.75, prog(f, col + 14, 20, out))})`}}>
              <Pulsar s={1} angle={f * 6} beams={prog(f, col + 18, 10)} />
            </div>
          )}
        </div>
      </Center>
      <Center y={-700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, background: C.paper, padding: '10px 28px', border: `4px solid ${C.ink}`, transform: 'rotate(-2deg)'}}>
          <span style={{fontFamily: TYPE, fontSize: 34, color: C.ink}}>FUEL</span>
          <div style={{width: 360, height: 34, border: `4px solid ${C.ink}`, background: C.paper2}}>
            <div style={{width: `${gauge * 100}%`, height: '100%', background: gauge < 0.25 ? C.red : C.green}} />
          </div>
          <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 40, color: C.red}}>{gauge < 0.05 ? 'EMPTY' : ''}</span>
        </div>
      </Center>
      <Center y={380}>
        <div style={{opacity: f >= col + 16 ? 1 : 0}}>
          <Press text="*NEUTRON* STAR" from={col + 16} size={120} color={C.paper} />
        </div>
      </Center>
      <AbsoluteFill style={{background: `rgba(235,245,255,${flash})`}} />
    </AbsoluteFill>
  );
};

/* 3 · "Up to two times the mass of our Sun, squeezed into a ball about 12 miles wide. That's the size of a city." */
export const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sq = useCue('squeezed', 0.35);
  const miles = useCue('12 miles', 0.55);
  const city = useCue('size of a city', 0.8);
  const squeeze = prog(f, sq, 16, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170}>
        <Page w={960} h={1140} id="s5b3" pad="40px 40px">
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em', textAlign: 'center'}}>FIG. 2 · THE GREAT SQUEEZE</div>
          <div style={{borderTop: `4px double ${C.ink}`, margin: '16px 0 10px'}} />
          <div style={{height: 330, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10}}>
            {[0, 1].map((i) => (
              <div key={i} style={{transform: `translateX(${(i ? -1 : 1) * squeeze * 130}px) scale(${lerp(1, 0.25, squeeze)})`, opacity: squeeze >= 1 ? 0 : 1}}>
                <Sun s={1} face={false} spin={f} />
              </div>
            ))}
            {squeeze >= 1 ? (
              <div style={{position: 'absolute', transform: `scale(${lerp(0.2, 0.42, prog(f, sq + 16, 10, back))})`}}>
                <Pulsar s={1} angle={f * 6} beams={0} />
              </div>
            ) : null}
          </div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 62, color: C.ink, textAlign: 'center'}}>
            2 × <span style={{color: C.red}}>SUN</span> → 1 BALL
          </div>
          <div style={{position: 'relative', marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: f >= miles - 4 ? 1 : 0.15}}>
            <div style={{display: 'flex', alignItems: 'center', width: 720}}>
              <div style={{borderLeft: `6px solid ${C.red}`, height: 40}} />
              <div style={{flex: 1, borderTop: `6px solid ${C.red}`, transform: `scaleX(${prog(f, miles, 14)})`}} />
              <div style={{borderLeft: `6px solid ${C.red}`, height: 40}} />
            </div>
            <div style={{fontFamily: HAND, fontSize: 64, color: C.red, marginTop: -6}}>≈ 12 miles wide</div>
            <div style={{marginTop: 10, transform: `translateY(${(1 - prog(f, city, 14, back)) * 60}px)`, opacity: f >= city ? 1 : 0}}>
              <Skyline w={720} />
            </div>
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 4 · "It's so dense that one sugar cube of it would weigh about a billion tons on Earth." */
export const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bil = useCue('billion tons', 0.7);
  const n = Math.round(interpolate(f, [6, Math.max(12, bil)], [0, 9], {...cl, easing: Easing.in(Easing.quad)}));
  const zeros = '0'.repeat(n);
  const fmt = ('1' + zeros).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const crack = prog(f, bil + 2, 10);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170 + shake(f, bil + 2, 26, 12)}>
        <Page w={960} h={1120} id="s5b4" pad="40px 46px">
          <Masthead title={SCI} left="HEAVY NEWS" right="VERY HEAVY" />
          <Press text="ONE SUGAR CUBE WEIGHS" from={0} size={84} stagger={2} />
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 116, color: C.red, textAlign: 'center', marginTop: 20, fontVariantNumeric: 'tabular-nums'}}>{fmt}</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 80, color: C.ink, textAlign: 'center'}}>TONS</div>
          <div style={{position: 'relative', display: 'flex', justifyContent: 'center', marginTop: 30}}>
            <div style={{transform: `translateY(${crack * 40}px)`}}>
              <SugarCube s={1.1} glow={1} />
            </div>
            <svg width="600" height="120" style={{position: 'absolute', top: 210, opacity: crack}}>
              <path d="M300 10 L 260 50 L 280 70 L 200 110 M300 10 L 350 60 L 330 80 L 420 115 M 300 10 L 300 110" stroke={C.ink} strokeWidth="6" fill="none" />
            </svg>
          </div>
          <div style={{display: 'flex', gap: 30, marginTop: 70}}>
            <Lines n={4} w={420} seed="s5b4a" />
            <Lines n={4} w={420} seed="s5b4b" />
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 28, color: C.faded, textAlign: 'center', marginTop: 10}}>(on Earth, according to NASA)</div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "And some of them spin like crazy. The fastest known one spins 43,000 times every minute." */
export const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fast = useCue('fastest known', 0.45);
  const speed = interpolate(f, [0, fast, fast + 30], [4, 10, 40], cl);
  let ang = 0;
  for (let i = 0; i < f; i++) ang += interpolate(i, [0, fast, fast + 30], [4, 10, 40], cl);
  const num = Math.round(interpolate(f, [fast, fast + 36], [0, 43000], {...cl, easing: Easing.out(Easing.cubic)}));
  return (
    <AbsoluteFill>
      <VDesk tone="#0F0B08" />
      <Center y={-620}>
        <Press text="SPINS LIKE *CRAZY*" from={0} size={110} color={C.paper} />
      </Center>
      <Center y={-170}>
        <div style={{filter: speed > 20 ? `blur(${(speed - 20) / 12}px)` : undefined}}>
          <Pulsar s={1.35} angle={ang} />
        </div>
      </Center>
      <Center y={300}>
        <div style={{background: C.paper, padding: '14px 36px', boxShadow: '0 16px 40px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)', textAlign: 'center', opacity: f >= fast ? 1 : 0}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.red, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{num.toLocaleString('en-US')}</div>
          <div style={{fontFamily: TYPE, fontSize: 32, color: C.ink, letterSpacing: '0.08em'}}>SPINS PER MINUTE</div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "So, one lump or two? Actually, skip it." */
export const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const skip = useCue('skip it', 0.7);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170}>
        <Page w={900} h={1080} id="s5b6" pad="40px 46px" tone="#EDE3CC" fold={false}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.ink, textAlign: 'center', lineHeight: 1.05}}>One lump or two?</div>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 40, marginTop: 60}}>
            <Teacup s={1.25} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, transform: `translateY(${Math.sin(f / 8) * 6}px)`}}>
              <SugarCube s={0.6} glow={1} />
              <SugarCube s={0.6} glow={1} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 140, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="ACTUALLY, SKIP IT" at={skip} size={84} r={-8} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · "Your spoon would never be seen again." */
export const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const drop = prog(f, 8, 22, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-260}>
        <div style={{position: 'relative', width: 600, height: 900, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 240, top: lerp(60, 900, drop), transform: `rotate(${drop * 30}deg)`}}>
            <Spoon s={0.9} />
          </div>
        </div>
      </Center>
      <Center y={120}>
        <svg width="500" height="120" viewBox="0 0 500 120">
          <ellipse cx="250" cy="60" rx={60 + drop * 160} ry={18 + drop * 30} fill="#0A0705" stroke={C.ink} strokeWidth="6" />
        </svg>
      </Center>
      {new Array(10).fill(0).map((_, i) => {
        const t = prog(f, 26 + i, 20);
        return t > 0 && t < 1 ? <div key={i} style={{position: 'absolute', left: 540 + (random(`spx${i}`) - 0.5) * 400 * t, top: 840 - Math.sin(t * Math.PI) * 160, width: 14, height: 14, background: '#7A6A55', transform: `rotate(${i * 40}deg)`}} /> : null;
      })}
      <Center y={300} r={-4}>
        <Note text="rest in peace, spoon" at={30} size={84} color="#FFB199" />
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
        <Page w={940} h={1000} id="s5b8" pad="40px 46px">
          <Masthead title={SCI} left="NEXT EDITION" right="FRIDAY" />
          <div style={{marginTop: 50}}>
            <Press text="FOLLOW FOR MORE *WEIRD* SCIENCE" from={0} size={110} stagger={2} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
            <Pulsar s={0.6} angle={f * 8} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_NEUTRON: ShortDef = {
  id: 'neutron',
  voice: 'shorts/neutron-voice.mp3',
  captions,
  music: {file: 'sanctus', gain: 1.1},
  script: `This sugar cube weighs as much as a mountain. Well, it would, if it were made of neutron star. When a giant star runs out of fuel, its core can collapse into a neutron star. Up to two times the mass of our Sun, squeezed into a ball about 12 miles wide. That's the size of a city. It's so dense that one sugar cube of it would weigh about a billion tons on Earth. And some of them spin like crazy. The fastest known one spins 43,000 times every minute. So, one lump or two? Actually, skip it. Your spoon would never be seen again. Follow for more weird science.`,
  beats: [
    {anchor: 'this sugar cube', C: B0, sfx: [{at: 2, file: 'ding', volume: 0.3}]},
    {anchor: 'well it would', C: B1, trans: 'zoom', sfx: [{at: 4, file: 'flash', volume: 0.3}]},
    {anchor: 'when a giant star', C: B2, trans: 'ink'},
    {anchor: 'up to two times', C: B3, trans: 'flip'},
    {anchor: 'its so dense', C: B4, trans: 'drop', sfx: [{at: 4, file: 'press', volume: 0.4}]},
    {anchor: 'and some of them', C: B5, trans: 'whip'},
    {anchor: 'so one lump', C: B6, trans: 'slide'},
    {anchor: 'your spoon', C: B7, trans: 'zoom', sfx: [{at: 26, file: 'thud', volume: 0.45}]},
    {anchor: 'follow for more', C: B8, trans: 'rise'},
  ],
};
