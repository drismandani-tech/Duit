/** Short 5 · Neutron star, v5 visual standard (see s4-venus-v5.tsx). */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Note, OLD_I, Sfx, Stamp, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Balance, GiantStar, Mountain, Pulsar, Skyline, Spoon, SugarCube, Sun, Teacup} from './art-science';
import {Center, Page, SP, ShortDef, VDesk, shake, useCue} from './engine';
import {cutCaptions} from './hook';
import {Cam, Card, SAFE, SpaceBG, Title, pop} from './s4-venus-v5';
import cuts from './cuts-v2.json';
import caps from './captions/neutron.json';

const W = 1080;

/** Safe-area hook headline on a cream card (visible on frame 0). */
export const HookCard: React.FC<{kicker: string; children: React.ReactNode; size: number}> = ({kicker, children, size}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 110, left: SAFE, right: SAFE, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${interpolate(f, [0, 8], [1.04, 1], cl)}) rotate(-1.2deg)`}}>
      <div style={{background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 34, letterSpacing: '0.14em', padding: '8px 22px', marginBottom: 12, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>{kicker}</div>
      <div style={{width: '100%', boxSizing: 'border-box', background: C.paper, border: `6px solid ${C.ink}`, padding: '16px 22px 22px', boxShadow: '0 24px 50px rgba(0,0,0,0.65)', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 0.98, color: C.ink}}>{children}</div>
    </div>
  );
};

/** Opening zoom on the art layer only. */
export const HookArt: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 14], [1.12, 1], {...cl, easing: out}) * interpolate(f, [14, d + 12], [1, 1.04], cl);
  return <AbsoluteFill style={{transform: `scale(${z})`}}>{children}</AbsoluteFill>;
};

const R = ({children}: {children: React.ReactNode}) => <span style={{color: C.red}}>{children}</span>;

/* 0 · HOOK "This sugar cube weighs as much as a mountain." */
const N0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 5) * 8 * Math.exp(-f / 45);
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <SpaceBG />
        <div style={{position: 'absolute', left: 40, top: 600, width: 1000, transform: 'scale(0.88)', transformOrigin: 'top center'}}>
          <Balance w={1000} tilt={tilt} left={<SugarCube s={1} glow={0.6 + Math.sin(f / 4) * 0.2} />} right={<Mountain w={360} />} />
        </div>
      </HookArt>
      <HookCard kicker="ONE SUGAR CUBE = ONE MOUNTAIN?" size={96}>
        THIS SUGAR CUBE WEIGHS AS MUCH AS A <R>MOUNTAIN</R>
      </HookCard>
    </AbsoluteFill>
  );
};

/* 1 · "Well, it would, if it were made of neutron star." */
const N1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ns = useCue('neutron star', 0.6);
  const g = prog(f, ns - 6, 18);
  return (
    <AbsoluteFill>
      <Cam d={d} from={1} to={1.08}>
        <SpaceBG />
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, rgba(120,190,255,${0.45 * g}), transparent 50%)`}} />
        <div style={{position: 'absolute', left: 540 - 330, top: 640 + shake(f, ns, 18, 14), transform: `rotate(${Math.sin(f / 14) * 5}deg)`}}>
          <SugarCube s={3.3} glow={g} />
        </div>
      </Cam>
      <Title text="IF IT WERE MADE OF *NEUTRON* STAR" size={92} top={130} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1420, display: 'flex', justifyContent: 'center'}}>
        <Note text="*terms and conditions apply" at={4} size={58} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

/* 2 · "When a giant star runs out of fuel, its core can collapse into a neutron star." */
const N2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fuel = useCue('out of fuel', 0.3);
  const col = useCue('collapse', 0.6);
  const t = prog(f, col, 14, Easing.in(Easing.cubic));
  const flash = interpolate(f, [col + 12, col + 16, col + 30], [0, 1, 0], cl);
  const gauge = 1 - prog(f, 0, Math.max(10, fuel + 10));
  return (
    <AbsoluteFill>
      <Cam d={d} from={1.06} to={1} drift={10}>
        <SpaceBG />
        <div style={{position: 'absolute', left: 0, right: 0, top: 520, height: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {t < 1 ? (
            <div style={{transform: `scale(${lerp(1, 0.05, t)}) rotate(${f * 0.4}deg)`}}>
              <GiantStar s={1.75} />
            </div>
          ) : (
            <div style={{transform: `scale(${lerp(0.6, 1.25, prog(f, col + 14, 20, out))})`}}>
              <Pulsar s={1} angle={f * 6} beams={prog(f, col + 18, 10)} />
            </div>
          )}
        </div>
      </Cam>
      {f < col + 14 ? (
        <>
          <Title text="A GIANT STAR RUNS OUT OF *FUEL*" size={88} top={130} />
          <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1440, display: 'flex', justifyContent: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, background: C.paper, padding: '10px 24px', border: `5px solid ${C.ink}`, transform: 'rotate(-2deg)', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
              <span style={{fontFamily: TYPE, fontSize: 34, color: C.ink}}>FUEL</span>
              <div style={{width: 380, height: 36, border: `4px solid ${C.ink}`, background: C.paper2}}>
                <div style={{width: `${gauge * 100}%`, height: '100%', background: gauge < 0.25 ? C.red : C.green}} />
              </div>
              <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 40, color: C.red, width: 150}}>{gauge < 0.05 ? 'EMPTY' : ''}</span>
            </div>
          </div>
        </>
      ) : (
        <Title text="...AND BECOMES A *NEUTRON* STAR" size={88} top={130} delay={col + 14} />
      )}
      <Sfx at={col + 12} file="flash" volume={0.45} />
      <AbsoluteFill style={{background: `rgba(235,245,255,${flash})`}} />
    </AbsoluteFill>
  );
};

/* 3 · "Up to two times the mass of our Sun, squeezed into a ball about 12 miles wide. That's the size of a city!" */
const N3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sq = useCue('squeezed', 0.35);
  const miles = useCue('12 miles', 0.55);
  const city = useCue('size of a city', 0.8);
  const squeeze = prog(f, sq, 16, Easing.in(Easing.cubic));
  const cityT = prog(f, city - 4, 16, back);
  return (
    <AbsoluteFill>
      <Cam d={d} from={1} to={1.06} drift={10}>
        <SpaceBG />
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 520, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
          {[0, 1].map((i) => (
            <div key={i} style={{transform: `translateX(${(i ? -1 : 1) * squeeze * 230}px) scale(${lerp(1, 0.2, squeeze)})`, opacity: squeeze >= 1 ? 0 : 1}}>
              <Sun s={1.55} face={false} spin={f} />
            </div>
          ))}
          {squeeze >= 1 ? (
            <div style={{position: 'absolute', transform: `scale(${lerp(0.25, 0.75, prog(f, sq + 16, 10, back))})`}}>
              <Pulsar s={1} angle={f * 6} beams={0.6} />
            </div>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: f >= miles - 4 ? 1 : 0}}>
          <div style={{display: 'flex', alignItems: 'center', width: 760}}>
            <div style={{borderLeft: `7px solid #FFD9A0`, height: 44}} />
            <div style={{flex: 1, borderTop: `7px solid #FFD9A0`, transform: `scaleX(${prog(f, miles, 14)})`}} />
            <div style={{borderLeft: `7px solid #FFD9A0`, height: 44}} />
          </div>
          <div style={{transform: `translateY(${(1 - cityT) * 120}px)`, opacity: f >= city - 4 ? 1 : 0, marginTop: 14}}>
            <Skyline w={760} />
          </div>
        </div>
      </Cam>
      <Sfx at={miles} file="ding" volume={0.4} />
      <Title text={f < miles ? '2 SUNS SQUEEZED INTO...' : 'A BALL *12* *MILES* WIDE'} size={90} top={130} delay={f < miles ? 0 : miles} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1420, display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, city)})`}}>
        <Card big="THE SIZE OF A CITY" small="ABOUT 12 MILES ACROSS" size={64} />
      </div>
    </AbsoluteFill>
  );
};

/* 4 · "It's so dense that one sugar cube of it would weigh about a billion tons on Earth!" */
const N4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bil = useCue('billion tons', 0.7);
  const n = Math.round(interpolate(f, [4, Math.max(10, bil)], [0, 9], {...cl, easing: Easing.in(Easing.quad)}));
  const fmt = ('1' + '0'.repeat(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const crack = prog(f, bil + 2, 10);
  return (
    <AbsoluteFill>
      <VDesk />
      <Cam d={d} from={1.02} to={1.08} drift={8}>
        <Center y={-30 + shake(f, bil + 2, 26, 12)} r={-1}>
          <Page w={908} h={1300} id="s5v5b4" pad="40px 40px">
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em', textAlign: 'center'}}>THE SCIENCE GAZETTE · HEAVY NEWS</div>
            <div style={{borderTop: `4px double ${C.ink}`, margin: '14px 0 18px'}} />
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.ink, textAlign: 'center', lineHeight: 1.02}}>ONE SUGAR CUBE OF IT WEIGHS</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 104, color: C.red, textAlign: 'center', marginTop: 16, fontVariantNumeric: 'tabular-nums', transform: `scale(${f >= bil ? lerp(1.25, 1, prog(f, bil, 10, back)) : 1})`}}>{fmt}</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.ink, textAlign: 'center'}}>TONS</div>
            <div style={{position: 'relative', display: 'flex', justifyContent: 'center', marginTop: 30}}>
              <div style={{transform: `translateY(${crack * 40}px) rotate(${Math.sin(f / 10) * 3}deg)`}}>
                <SugarCube s={2} glow={1} />
              </div>
              <svg width="700" height="140" style={{position: 'absolute', top: 400, opacity: crack}}>
                <path d="M350 10 L 300 60 L 330 80 L 220 130 M350 10 L 410 70 L 380 90 L 500 135 M 350 10 L 350 130" stroke={C.ink} strokeWidth="7" fill="none" />
              </svg>
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, textAlign: 'center', position: 'absolute', left: 0, right: 0, bottom: 40}}>(on Earth, according to NASA)</div>
          </Page>
        </Center>
      </Cam>
      <Sfx at={bil} file="ding" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 5 · "So, one lump, or two? Actually, skip it." */
const N5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const two = useCue('or two', 0.3);
  const skip = useCue('skip it', 0.7);
  return (
    <AbsoluteFill>
      <VDesk tone="#2A1A10" />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 620, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 30}}>
          <Teacup s={2.1} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40}}>
            <div style={{transform: `scale(${pop(f, 2)}) translateY(${Math.sin(f / 8) * 8}px)`}}>
              <SugarCube s={0.85} glow={1} />
            </div>
            <div style={{transform: `scale(${pop(f, two)}) translateY(${Math.cos(f / 8) * 8}px)`}}>
              <SugarCube s={0.85} glow={1} />
            </div>
          </div>
        </div>
      </Cam>
      <Title text="ONE LUMP OR *TWO?*" size={110} top={150} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <Stamp text="ACTUALLY, SKIP IT" at={skip} size={90} r={-8} />
      </div>
    </AbsoluteFill>
  );
};

/* 6 · "Your spoon would never be seen again." */
const N6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const drop = prog(f, 6, 24, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <VDesk tone="#1A110A" />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center'}}>
          <svg width="800" height="200" viewBox="0 0 800 200">
            <ellipse cx="400" cy="100" rx={110 + drop * 250} ry={30 + drop * 55} fill="#060403" stroke="#9FD3FF" strokeWidth="6" />
          </svg>
        </div>
        <div style={{position: 'absolute', left: 540 - 100, top: lerp(420, 1250, drop), transform: `rotate(${drop * 35}deg) scale(${lerp(1, 0.6, drop)})`, opacity: drop >= 1 ? 0 : 1}}>
          <Spoon s={1.7} />
        </div>
        {new Array(12).fill(0).map((_, i) => {
          const t = prog(f, 28 + i, 20);
          return t > 0 && t < 1 ? <div key={i} style={{position: 'absolute', left: 540 + (random(`spx${i}`) - 0.5) * 520 * t, top: 1270 - Math.sin(t * Math.PI) * 200, width: 16, height: 16, background: '#9FD3FF', transform: `rotate(${i * 40}deg)`}} /> : null;
        })}
      </Cam>
      <Sfx at={30} file="thud" volume={0.45} />
      <Title text="YOUR SPOON IS *GONE*" size={104} top={150} delay={4} />
      <div style={{position: 'absolute', left: SAFE, right: SAFE, top: 1430, display: 'flex', justifyContent: 'center'}}>
        <Note text="rest in peace, spoon" at={30} size={72} color="#FFD9A0" />
      </div>
    </AbsoluteFill>
  );
};

export const SHORT_NEUTRON_V5: ShortDef = {
  id: 'neutron-v5',
  voice: 'shorts/neutron-loop-voice.mp3',
  captions: cutCaptions(caps, (cuts as unknown as Record<string, [number, number][]>)['neutron-loop']),
  music: {file: 'sanctus', gain: 1.1},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: 1580,
  beats: [
    {anchor: 'this sugar cube', C: N0, sfx: [{at: 0, file: 'thud', volume: 0.5}, {at: 2, file: 'ding', volume: 0.3}]},
    {anchor: 'well it would', C: N1, trans: 'zoom'},
    {anchor: 'when a giant star', C: N2, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'up to two times', C: N3, trans: 'flip'},
    {anchor: 'its so dense', C: N4, trans: 'drop', sfx: [{at: 4, file: 'press', volume: 0.4}]},
    {anchor: 'so one lump', C: N5, trans: 'ink', sfx: [{at: 0, file: 'whoosh', volume: 0.5}]},
    {anchor: 'your spoon', C: N6, trans: 'zoom'},
  ],
};
