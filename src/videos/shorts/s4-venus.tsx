/** Short 4 (week 2, science) · A Day on Venus Is Longer Than a Year */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Lines, Note, OLD, OLD_I, Pencil, Press, Stamp, TYPE, back, cl, lerp, out, prog, roll} from '../money/archive/kit';
import {LeadBar, Sun, Thermo, Venus} from './art-science';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/venus.json';

const SCI = 'The Science Gazette';

/* 0 · "On Venus, a day is longer than a year. And no, that's not a typo." */
export const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const typo = useCue('not a typo', 0.75);
  const s = usePush(d, 1.04, 1.1);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170 + shake(f, 2, 12, 8)} s={s} r={-1.2}>
        <Page w={940} h={1120} id="s4b0" pad="40px 46px">
          <Masthead title={SCI} left="SPACE EDITION" right="PRICE: ONE STARDUST" />
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.red, textAlign: 'center', marginTop: 22, letterSpacing: '0.14em'}}>EXTRA! EXTRA!</div>
          <Press text="ON VENUS, A *DAY* IS LONGER THAN A *YEAR*" from={2} size={92} stagger={2} />
          <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 30}}>
            <div style={{transform: `rotate(${-f * 0.15}deg)`}}>
              <Venus s={1.1} spin={-f * 0.5} />
            </div>
            <Lines n={9} w={420} seed="s4b0" />
          </div>
          <div style={{position: 'absolute', right: 50, bottom: 70}}>
            <Stamp text="NOT A TYPO" at={typo} size={76} r={-9} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "Venus takes 225 Earth days to go around the Sun. That's one Venus year." */
export const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const yearAt = useCue('one venus year', 0.75);
  const lap = prog(f, 4, Math.max(30, yearAt - 4), Easing.inOut(Easing.cubic));
  const a = -Math.PI / 2 + lap * Math.PI * 2;
  const R = 330;
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-620}>
        <Press text="ONE LAP = ONE *YEAR*" from={0} size={96} color={C.paper} />
      </Center>
      <Center y={-120}>
        <div style={{position: 'relative', width: 800, height: 800}}>
          <svg width="800" height="800" style={{position: 'absolute', inset: 0}}>
            <circle cx="400" cy="400" r={R} fill="none" stroke={C.paper} strokeWidth="4" strokeDasharray="10 14" opacity="0.5" />
            <circle cx="400" cy="400" r={R} fill="none" stroke={C.gold} strokeWidth="8" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lap} transform="rotate(-90 400 400)" />
          </svg>
          <div style={{position: 'absolute', left: 400 - 130, top: 400 - 130}}>
            <Sun s={1} spin={f * 0.6} />
          </div>
          <div style={{position: 'absolute', left: 400 + Math.cos(a) * R - 75, top: 400 + Math.sin(a) * R - 75}}>
            <Venus s={0.5} spin={-f * 0.3} />
          </div>
        </div>
      </Center>
      <Center y={330}>
        <div style={{background: C.paper, padding: '16px 40px', boxShadow: '0 16px 40px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)', textAlign: 'center'}}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1}}>{roll(f, 4, Math.max(30, yearAt - 4), 225, 0)}</div>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.faded, letterSpacing: '0.1em'}}>EARTH DAYS</div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "But it spins so slowly that one full turn takes 243 Earth days." */
export const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const slow = useCue('so slowly', 0.25);
  const turn = useCue('one full turn', 0.55);
  return (
    <AbsoluteFill>
      <VDesk tone="#1C140D" />
      <Center y={-600}>
        <Press text="ONE SPIN = ONE *DAY*" from={0} size={96} color={C.paper} />
      </Center>
      <Center y={-170}>
        <div style={{position: 'relative'}}>
          <Venus s={2.2} spin={-f * 0.25} face="sleepy" />
          <div style={{position: 'absolute', right: -40, top: -40}}>
            <Note text="z z z" at={slow} size={90} color={C.paper} r={-10} />
          </div>
        </div>
      </Center>
      <Center y={300}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, opacity: f >= turn ? 1 : 0, transform: `scale(${f >= turn ? lerp(1.4, 1, prog(f, turn, 10, out)) : 1})`}}>
          <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 200, color: C.gold, textShadow: '0 6px 20px rgba(0,0,0,0.6)'}}>{roll(f, turn, 30, 243, 0)}</span>
          <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.paper, lineHeight: 1}}>
            EARTH
            <br />
            DAYS
          </span>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 3 · "So one spin takes longer than one whole year." */
export const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const g = prog(f, 4, 26, out);
  const win = Math.min(d - 10, 34);
  const bars = [
    {l: 'ONE DAY', v: 243, c: C.red},
    {l: 'ONE YEAR', v: 225, c: C.faded},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160}>
        <Page w={940} h={1100} id="s4b3" pad="40px 46px">
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em', textAlign: 'center'}}>VENUS · OFFICIAL TIME CHART</div>
          <div style={{borderTop: `4px double ${C.ink}`, margin: '18px 0 30px'}} />
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 90, height: 640}}>
            {bars.map((b, i) => (
              <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 72, color: b.c}}>{Math.round(b.v * g)}</div>
                <div style={{width: 240, height: (b.v / 243) * 520 * g, background: b.c, border: `5px solid ${C.ink}`, boxShadow: 'inset 0 0 0 8px rgba(255,255,255,0.15)'}} />
                <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 48, color: C.ink, marginTop: 12}}>{b.l}</div>
              </div>
            ))}
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, textAlign: 'center', marginTop: 18}}>measured in Earth days</div>
          <div style={{position: 'absolute', left: 90, top: 210}}>
            <Stamp text="DAY WINS" at={win} size={80} r={-12} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 4 · "And it gets weirder. Venus spins backwards, so the Sun rises in the west and sets in the east." */
export const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const back1 = useCue('spins backwards', 0.25);
  const rise = useCue('rises in the west', 0.45);
  const sets = useCue('sets in the east', 0.75);
  const up = prog(f, rise, 26, out);
  const across = prog(f, sets, 30, Easing.inOut(Easing.cubic));
  const sx = lerp(-300, 300, across);
  const sy = lerp(260, -40, up) + across * across * 300 - across * 60;
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-620}>
        <div style={{opacity: f >= back1 ? 1 : 0}}>
          <Press text="IT SPINS *BACKWARDS*" from={back1} size={100} color={C.paper} />
        </div>
      </Center>
      <Center y={-80}>
        <div style={{position: 'relative', width: 940, height: 900, overflow: 'hidden', background: 'linear-gradient(180deg, #E8B868 0%, #D98E46 55%, #9A5426 100%)', border: `6px solid ${C.ink}`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: 470 + sx - 130, top: 380 + sy - 130}}>
            <Sun s={1} spin={f} />
          </div>
          <svg width="940" height="900" style={{position: 'absolute', inset: 0}}>
            <path d="M0 640 L 120 590 L 230 620 L 360 570 L 520 610 L 650 560 L 800 600 L 940 580 L 940 900 L 0 900 Z" fill="#5A3418" stroke={C.ink} strokeWidth="6" />
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: f >= rise ? C.paper : 'rgba(236,226,202,0.35)'}}>← WEST</div>
          <div style={{position: 'absolute', right: 30, bottom: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: f >= sets ? C.paper : 'rgba(236,226,202,0.35)'}}>EAST →</div>
          <div style={{position: 'absolute', left: 60, top: 60}}>
            <Note text="wrong way, buddy!" at={rise + 10} size={64} color={C.ink} />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "Thanks to that backwards spin, sunrise to sunrise takes about 117 Earth days." */
export const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const num = useCue('117', 0.6);
  const flips = Math.floor(interpolate(f, [4, Math.max(10, num)], [0, 12], cl));
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-600}>
        <Press text="SUNRISE TO *SUNRISE*" from={0} size={96} color={C.paper} />
      </Center>
      <Center y={-120}>
        <div style={{position: 'relative', width: 640, height: 720}}>
          {new Array(4).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: i * 8, top: i * 8, width: 600, height: 680, background: C.paper2, border: `5px solid ${C.ink}`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} />
          ))}
          <div style={{position: 'absolute', left: 32, top: 32, width: 600, height: 680, background: C.paper, border: `5px solid ${C.ink}`, overflow: 'hidden'}}>
            <div style={{background: C.red, color: C.paper, fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, textAlign: 'center', padding: '16px 0', borderBottom: `5px solid ${C.ink}`}}>VENUS CALENDAR</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 300, color: C.ink, textAlign: 'center', lineHeight: 1.3, transform: f < num ? `translateY(${(f % 4) * -6}px)` : undefined}}>{f < num ? flips * 9 + 1 : 117}</div>
            <div style={{fontFamily: TYPE, fontSize: 36, color: C.faded, textAlign: 'center', letterSpacing: '0.1em'}}>EARTH DAYS · ONE SUNRISE</div>
          </div>
          <div style={{position: 'absolute', right: -60, top: -50}}>
            <Sun s={0.75} spin={f * 0.5} />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "So a single Monday would last almost four months." */
export const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const four = useCue('four months', 0.6);
  const months = ['JAN', 'FEB', 'MAR', 'APR'];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160 + shake(f, four + 4, 10, 8)}>
        <Page w={940} h={1100} id="s4b6" pad="40px 46px" tone={C.paper}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em', textAlign: 'center'}}>YOUR VENUS WORK WEEK</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 190, color: C.red, textAlign: 'center', lineHeight: 1.05, marginTop: 10}}>MONDAY</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 30}}>
            {months.map((m, i) => {
              const at = 8 + i * Math.max(4, (four - 8) / 4);
              const t = prog(f, at, 8, back);
              return (
                <div key={m} style={{position: 'relative', height: 200, border: `5px solid ${C.ink}`, background: C.paper2, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: f >= at ? 1 : 0.15, transform: `scale(${f >= at ? lerp(1.3, 1, t) : 1})`}}>
                  <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 90, color: C.ink}}>{m}</span>
                  <Pencil w={360} h={180} t={prog(f, at + 4, 8)} style={{left: 20, top: 10}} d="M20 20 L 340 160 M 340 20 L 20 160" />
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 40}}>
            <Note text="still Monday. send coffee." at={four + 8} size={64} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · "Oh, and it's the hottest planet in the solar system. Hot enough to melt lead." */
export const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const melt = useCue('melt lead', 0.7);
  const heat = prog(f, 0, Math.max(20, melt - 4), Easing.out(Easing.cubic));
  const wob = Math.sin(f / 3) * heat * 4;
  return (
    <AbsoluteFill>
      <VDesk tone="#2A140A" />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255,110,30,${0.35 * heat}), transparent 70%)`}} />
      <Center y={-620}>
        <Press text="HOTTEST *PLANET* IN THE SOLAR SYSTEM" from={0} size={84} color={C.paper} stagger={2} />
      </Center>
      <Center y={-140}>
        <div style={{display: 'flex', alignItems: 'center', gap: 60, transform: `translateX(${wob}px)`}}>
          <Venus s={1.5} spin={-f * 0.4} face="hot" />
          <Thermo t={heat} s={0.95} />
        </div>
      </Center>
      <Center y={360}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <LeadBar m={prog(f, melt, 30)} s={1.1} />
          <div style={{opacity: f >= melt ? 1 : 0}}>
            <Note text="lead: melted" at={melt + 6} size={70} color="#FFB199" />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 8 · "Long Mondays, and no air conditioning. Hard pass." */
export const B8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const pass = useCue('hard pass', 0.75);
  const ac = useCue('no air conditioning', 0.4);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160} s={s} r={1.5}>
        <Page w={900} h={1120} id="s4b8" pad="40px 46px" tone="#E9D2A8" fold={false}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.16em', textAlign: 'center'}}>INTERPLANETARY TRAVEL CO.</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.red, textAlign: 'center', lineHeight: 1, marginTop: 16}}>VISIT VENUS!</div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
            <Venus s={1.3} spin={-f * 0.3} />
          </div>
          <div style={{fontFamily: OLD, fontSize: 40, color: C.ink, marginTop: 26, lineHeight: 1.5, paddingLeft: 30}}>
            <div>✓ Lovely sunsets (in the east)</div>
            <div>✓ Mondays last 4 months</div>
            <div style={{opacity: f >= ac ? 1 : 0.2}}>✗ Air conditioning</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="HARD PASS" at={pass} size={130} r={-12} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 9 · "Follow for more weird science." */
export const B9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160} s={s} r={-1}>
        <Page w={940} h={1000} id="s4b9" pad="40px 46px">
          <Masthead title={SCI} left="NEXT EDITION" right="WEDNESDAY" />
          <div style={{marginTop: 50}}>
            <Press text="FOLLOW FOR MORE *WEIRD* SCIENCE" from={0} size={110} stagger={2} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 40, transform: `rotate(${Math.sin(f / 15) * 6}deg)`}}>
            <Venus s={0.9} spin={-f * 0.5} />
          </div>
          <div style={{fontFamily: HAND, fontSize: 48, color: C.red, textAlign: 'center', marginTop: 20}}>it's been one Venus day since you started watching*</div>
          <div style={{fontFamily: OLD_I, fontSize: 24, color: C.faded, textAlign: 'center', marginTop: 6}}>*not really</div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_VENUS: ShortDef = {
  id: 'venus',
  voice: 'shorts/venus-voice.mp3',
  captions,
  music: {file: 'temple-of-air', gain: 1.1},
  script: `On Venus, a day is longer than a year. And no, that's not a typo. Venus takes 225 Earth days to go around the Sun. That's one Venus year. But it spins so slowly that one full turn takes 243 Earth days. So one spin takes longer than one whole year. And it gets weirder. Venus spins backwards, so the Sun rises in the west and sets in the east. Thanks to that backwards spin, sunrise to sunrise takes about 117 Earth days. So a single Monday would last almost four months. Oh, and it's the hottest planet in the solar system. Hot enough to melt lead. Long Mondays, and no air conditioning. Hard pass. Follow for more weird science.`,
  beats: [
    {anchor: 'on venus a day', C: B0, sfx: [{at: 2, file: 'press', volume: 0.4}]},
    {anchor: 'venus takes 225', C: B1, trans: 'ink'},
    {anchor: 'but it spins', C: B2, trans: 'zoom'},
    {anchor: 'so one spin', C: B3, trans: 'drop'},
    {anchor: 'and it gets weirder', C: B4, trans: 'whip'},
    {anchor: 'thanks to that', C: B5, trans: 'flip'},
    {anchor: 'so a single monday', C: B6, trans: 'slide'},
    {anchor: 'oh and its', C: B7, trans: 'burn'},
    {anchor: 'long mondays', C: B8, trans: 'drop'},
    {anchor: 'follow for more', C: B9, trans: 'rise'},
  ],
};
