/**
 * Week 5 · Short 3 (science, teaser for the long video): "This Smoke Detector Is Radioactive. On Purpose."
 * Visual upgrade: a real 3D smoke detector (Three.js via @remotion/three, frame-driven), plaster-ceiling photo texture
 * (Poly Haven CC0), alpha-particle animation, Geiger clicks + piezo beep (made in code), SFX kit hits.
 */
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, Note, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Banana, Trefoil} from './art-science';
import {SP, ShortDef, shake, useCue} from './engine';
import {Cam, pop} from './s4-venus-v5';
import {HookArt} from './s5-neutron-v5';
import {Burst} from './hook';
import {BOX, CAP_TOP, QCard, R, Row, SHook, STitle, Src, useQuestionAt} from './week4-money';
import {Dust, Odo, Panel, S5, Small, TexBG, flash} from './week5-kit';
import smokeCaps from './captions/smoke.json';

/* ---------------- 3D smoke detector ---------------- */
const Detector: React.FC<{open: number; led: boolean; glow: number}> = ({open, led, glow}) => {
  const slots = 28;
  return (
    <group>
      {/* base plate */}
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[1.75, 1.8, 0.22, 96]} />
        <meshStandardMaterial color="#e9e5dc" roughness={0.55} />
      </mesh>
      {/* inner chamber (revealed when the cover lifts) */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.3, 48]} />
        <meshStandardMaterial color="#8a8f96" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.06, 32]} />
        <meshStandardMaterial color="#ffd36a" emissive="#ffb020" emissiveIntensity={0.4 + glow * 2.5} />
      </mesh>
      <mesh position={[0.95, 0.02, 0.2]}>
        <boxGeometry args={[0.6, 0.12, 0.5]} />
        <meshStandardMaterial color="#2f6a3a" roughness={0.6} />
      </mesh>
      <pointLight position={[0, 0.6, 0]} intensity={glow * 6} distance={4} color="#ffcc55" />
      {/* cover */}
      <group position={[0, open * 1.05, 0]} rotation={[open * 0.3, 0, open * -0.18]}>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[1.62, 1.72, 0.36, 96, 1, true]} />
          <meshStandardMaterial color="#f4f1ea" roughness={0.45} side={2} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[1.62, 1.62, 0.04, 96]} />
          <meshStandardMaterial color="#f7f5f0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.06, 16, 96]} />
          <meshStandardMaterial color="#e6e1d6" roughness={0.5} />
        </mesh>
        {new Array(slots).fill(0).map((_, i) => {
          const a = (i / slots) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.68, 0.12, Math.sin(a) * 1.68]} rotation={[0, -a, 0]}>
              <boxGeometry args={[0.04, 0.22, 0.12]} />
              <meshStandardMaterial color="#9b968c" roughness={0.8} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.08, 48]} />
          <meshStandardMaterial color="#ebe7de" roughness={0.35} />
        </mesh>
        <mesh position={[0.7, 0.36, 0.55]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color={led ? '#ff3b2f' : '#5a1a16'} emissive={led ? '#ff2a1a' : '#000000'} emissiveIntensity={led ? 3 : 0} />
        </mesh>
      </group>
    </group>
  );
};

/** Smoke detector rendered in 3D. rx = tilt toward the camera, spin = turntable angle. */
const Detector3D: React.FC<{w?: number; h?: number; open?: number; rx?: number; spin?: number; glow?: number; scale?: number}> = ({w = 1080, h = 900, open = 0, rx = 0.9, spin, glow = 0, scale = 1}) => {
  const f = useCurrentFrame();
  const ry = spin ?? f * 0.012;
  const led = Math.floor(f / 15) % 4 === 0;
  return (
    <ThreeCanvas width={w} height={h} camera={{position: [0, 0, 6.2], fov: 40}} style={{position: 'absolute', left: 0, top: 0}}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff2dd" />
      <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#bcd2ff" />
      <group rotation={[rx, ry, 0]} scale={scale} position={[0, Math.sin(f / 25) * 0.06, 0]}>
        <Detector open={open} led={led} glow={glow} />
      </group>
    </ThreeCanvas>
  );
};

/** Positioned 3D detector (canvas placed at top/left, sized w×h). */
const Det: React.FC<{top: number; left?: number; w?: number; h?: number; open?: number; rx?: number; spin?: number; glow?: number; scale?: number}> = ({top, left = 0, w = 1080, h = 900, ...p}) => (
  <div style={{position: 'absolute', left, top, width: w, height: h}}>
    <Detector3D w={w} h={h} {...p} />
  </div>
);

const Ceiling: React.FC<{red?: number}> = ({red = 0}) => (
  <TexBG src="white_plaster_rough_01" tint={`rgba(${Math.round(lerp(70, 120, red))},${Math.round(lerp(64, 30, red))},${Math.round(lerp(60, 30, red))},0.5)`} light="rgba(255,236,200,0.35)" size={1000} y={30} />
);

/* 0 · HOOK "This smoke detector is radioactive. On purpose." */
const M0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <Ceiling />
        <Burst color="rgba(255,226,120,0.10)" />
        <Det top={480} h={760} rx={1.05} />
        <div style={{position: 'absolute', left: 760, top: 980, transform: `scale(${0.9 + Math.sin(f / 5) * 0.06}) rotate(${f * 0.6}deg)`}}>
          <Trefoil s={0.7} />
        </div>
      </HookArt>
      <SHook kicker="ON PURPOSE" size={88}>
        THIS SMOKE DETECTOR IS <R>RADIOACTIVE</R>
      </SHook>
      <S5 at={0} file="geiger" volume={0.4} />
      <S5 at={2} file="alarm-single" volume={0.18} />
    </AbsoluteFill>
  );
};

/* 1 · "Inside is a speck of metal made in a nuclear reactor... from plutonium." (2nd hook: tension) */
const M1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const reactor = useCue('nuclear reactor', 0.5);
  const plu = useCue('plutonium', 0.8);
  const open = interpolate(f, [4, 26], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill style={{transform: `translateX(${shake(f, plu, 14)}px)`}}>
      <Ceiling />
      <Dust n={30} color="rgba(255,210,90,0.6)" seed="m1" />
      <Det top={470} h={840} open={open} rx={0.8} glow={prog(f, 10, 20)} />
      <Row y={1000}>
        {f >= reactor - 4 ? (
          <div style={{transform: `scale(${pop(f, reactor - 4)}) rotate(-3deg)`}}>
            <Panel pad="6px 24px 10px">
              <Small size={28}>MADE IN A NUCLEAR REACTOR</Small>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.red, opacity: f >= plu - 2 ? 1 : 0.15}}>FROM PLUTONIUM</div>
            </Panel>
          </div>
        ) : null}
      </Row>
      <STitle text="A *SPECK* INSIDE" size={118} />
      <S5 at={4} file="mechanical-latch-heavy" volume={0.5} />
      <S5 at={plu - 2} file="cinematic-metal-big" volume={0.4} />
      <S5 at={plu} file="geiger" volume={0.4} />
    </AbsoluteFill>
  );
};

/* 2 · "It's called americium-241. Yep, named after the Americas." */
const M2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const named = useCue('named after', 0.55);
  const flipT = prog(f, 2, 14, back);
  return (
    <AbsoluteFill>
      <TexBG src="dark_wooden_planks" tint="rgba(20,24,30,0.5)" light="rgba(200,220,255,0.25)" />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 220, top: 400, perspective: 1600}}>
          <div style={{width: 460, height: 520, background: C.paper, border: `10px solid ${C.ink}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', transform: `rotateY(${lerp(-100, 0, flipT)}deg) rotate(-3deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute', left: 24, top: 14, fontFamily: TYPE, fontSize: 44}}>95</div>
            <div style={{position: 'absolute', right: 24, top: 14, fontFamily: TYPE, fontSize: 34, color: C.faded}}>241</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 250, color: C.red, lineHeight: 1}}>Am</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 58, color: C.ink}}>Americium</div>
          </div>
        </div>
        {f >= named - 4 ? (
          <div style={{position: 'absolute', left: 150, top: 960, transform: `scale(${pop(f, named - 4)}) rotate(2deg)`}}>
            <Panel pad="6px 26px 10px" bg="#F3E6C4">
              <Small size={28}>NAMED AFTER</Small>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: C.ink}}>THE AMERICAS</div>
            </Panel>
          </div>
        ) : null}
      </Cam>
      <STitle text="*AMERICIUM-241*" size={88} />
      <S5 at={2} file="whoosh-fast-hard" volume={0.4} />
      <S5 at={named - 4} file="impact-medium-firm" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 3 · "If your label says 'ionization,' that's this one." */
const M3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ion = useCue('ionization', 0.4);
  const lens = interpolate(f, [ion - 6, ion + 10], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <Ceiling />
      <Cam d={d} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 140, top: 430, width: 620, height: 620, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #FFFFFF, #E9E4D8 60%, #CFC8B8)', border: `8px solid ${C.ink}`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 90, top: 150, width: 440, padding: '18px 20px', background: '#FFFDF6', border: `4px solid ${C.ink}`, fontFamily: TYPE, fontSize: 30, color: C.ink, lineHeight: 1.45}}>
            <div style={{fontWeight: 700, fontSize: 36}}>SMOKE ALARM</div>
            <div style={{background: f >= ion - 4 ? '#FFE27A' : 'transparent', display: 'inline-block', padding: '0 6px'}}>TYPE: IONIZATION</div>
            <div>CONTAINS Am-241</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6}}>
              <Trefoil s={0.22} />
              <span>RADIOACTIVE MATERIAL</span>
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', left: lerp(900, 560, lens), top: lerp(1300, 800, lens), width: 300, height: 300, borderRadius: '50%', border: `16px solid ${C.ink}`, background: 'rgba(255,255,255,0.12)', boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 0 40px rgba(255,255,255,0.4)'}}>
          <div style={{position: 'absolute', left: 230, top: 250, width: 40, height: 180, background: C.ink, transform: 'rotate(-40deg)', borderRadius: 10}} />
        </div>
      </Cam>
      <STitle text="LABEL SAYS *IONIZATION?*" size={98} />
      <S5 at={ion - 6} file="foley-glass-slide" volume={0.4} />
    </AbsoluteFill>
  );
};

/* 4 · "It shoots tiny particles that charge the air. Smoke breaks the current... and BEEP." */
const M4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const smoke = useCue('smoke breaks', 0.55);
  const beep = useCue('beep', 0.85);
  const cur = f < smoke ? 1 : interpolate(f, [smoke, smoke + 14], [1, 0.15], cl);
  const red = f >= beep - 2 ? 0.5 + 0.5 * Math.abs(Math.sin((f - beep) / 4)) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${shake(f, beep - 2, 16, 12)}px, 0)`}}>
      <Ceiling red={red} />
      <Cam d={d} from={1} to={1.05}>
        <div style={{position: 'absolute', left: 120, top: 440, width: 640, height: 640, background: 'rgba(20,24,30,0.78)', border: `8px solid ${C.ink}`, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: 40, top: 40, bottom: 40, width: 40, background: '#C9A25A', border: `5px solid ${C.ink}`}} />
          <div style={{position: 'absolute', right: 40, top: 40, bottom: 40, width: 40, background: '#C9A25A', border: `5px solid ${C.ink}`}} />
          <div style={{position: 'absolute', left: 300, top: 560, width: 40, height: 40, borderRadius: '50%', background: '#FFD36A', boxShadow: '0 0 30px #FFB020'}} />
          {new Array(26).fill(0).map((_, i) => {
            const life = 26 + random(`al${i}`) * 14;
            const t = ((f + random(`ao${i}`) * life) % life) / life;
            const a = -Math.PI / 2 + (random(`aa${i}`) - 0.5) * 2.2;
            const r = t * 520;
            return <div key={i} style={{position: 'absolute', left: 320 + Math.cos(a) * r, top: 580 + Math.sin(a) * r, width: 12, height: 12, borderRadius: '50%', background: '#FFE59A', boxShadow: '0 0 14px #FFD36A', opacity: (1 - t) * (f >= smoke ? 0.5 : 1)}} />;
          })}
          {new Array(18).fill(0).map((_, i) => {
            const t = ((f * 2.4 + random(`io${i}`) * 520) % 520) / 520;
            const plus = i % 2 === 0;
            return <div key={i} style={{position: 'absolute', left: plus ? lerp(320, 90, t) : lerp(320, 510, t), top: 120 + random(`iy${i}`) * 400, fontFamily: DISPLAY, fontWeight: 900, fontSize: 38, color: plus ? '#FF8A7A' : '#8AC6FF', opacity: cur}}>{plus ? '+' : '−'}</div>;
          })}
          {f >= smoke - 4
            ? new Array(14).fill(0).map((_, i) => {
                const g = prog(f, smoke - 4 + i, 20, out);
                return <div key={i} style={{position: 'absolute', left: lerp(-200, 80 + random(`sx${i}`) * 420, g), top: 80 + random(`sy${i}`) * 440, width: 140, height: 120, borderRadius: '50%', background: 'rgba(160,160,160,0.55)', filter: 'blur(18px)'}} />;
              })
            : null}
        </div>
        <div style={{position: 'absolute', left: 120, top: 1100, width: 640, height: 36, background: C.paper, border: `5px solid ${C.ink}`}}>
          <div style={{width: `${cur * 100}%`, height: '100%', background: cur > 0.5 ? '#5BD16B' : C.red}} />
          <div style={{position: 'absolute', right: -170, top: -6, fontFamily: TYPE, fontSize: 30, color: C.paper}}>CURRENT</div>
        </div>
      </Cam>
      <AbsoluteFill style={{background: `rgba(255,40,20,${red * 0.25})`, mixBlendMode: 'screen'}} />
      {f < smoke - 4 ? <STitle text="TINY PARTICLES *CHARGE* THE AIR" size={88} /> : f < beep - 2 ? <STitle text="SMOKE *BREAKS* THE CURRENT" size={92} delay={smoke - 4} /> : <STitle text="*BEEP!*" size={170} delay={beep - 2} />}
      <S5 at={0} file="digital-scan-clear" volume={0.3} />
      <S5 at={smoke - 4} file="whoosh-slow-soft" volume={0.45} />
      <S5 at={beep - 2} file="alarm-beep" volume={0.35} />
    </AbsoluteFill>
  );
};

/* 5 · "Your detector expires in about 10 years. The americium? Half of it will still be there in 432 years." */
const M5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const half = useCue('half of it', 0.45);
  const yrs = useCue('432 years', 0.8);
  const bar = interpolate(f, [half, yrs + 6], [1, 0.5], cl);
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(30,26,20,0.45)" size={1100} />
      <Cam d={d} from={1.04} to={1}>
        <div style={{position: 'absolute', left: 100, top: 560, width: 700}}>
          <Small color={C.paper} size={34}>DETECTOR LIFE</Small>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{height: 60, width: 40, background: '#E9E4D8', border: `5px solid ${C.ink}`, transform: `scaleX(${prog(f, 0, 12)})`, transformOrigin: 'left'}} />
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.paper}}>~10 YEARS</div>
          </div>
          <div style={{height: 40}} />
          <Small color={C.paper} size={34}>AMERICIUM LEFT</Small>
          <div style={{position: 'relative', height: 90, width: 700, background: 'rgba(0,0,0,0.3)', border: `5px solid ${C.ink}`}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${bar * 100}%`, background: 'linear-gradient(90deg,#FFD36A,#F2A93B)', boxShadow: '0 0 30px rgba(255,200,80,0.6)'}} />
            <div style={{position: 'absolute', left: 20, top: 14, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.ink}}>{Math.round(bar * 100)}%</div>
          </div>
        </div>
        {f >= yrs - 4 ? (
          <div style={{position: 'absolute', left: 130, top: 900, transform: `scale(${pop(f, yrs - 4)}) rotate(-2deg)`}}>
            <Panel pad="8px 30px 12px">
              <Odo to={432} at={yrs - 4} len={20} suffix=" YEARS" size={110} color={C.red} />
              <Small size={30}>HALF STILL THERE · YEAR 2458</Small>
            </Panel>
          </div>
        ) : null}
      </Cam>
      <STitle text={f < half - 4 ? 'YOUR DETECTOR: *10* YEARS' : 'THE AMERICIUM: *432* YEARS'} size={96} delay={f < half - 4 ? 0 : half - 4} />
      <Row y={1210}>
        <Note text="our math: 2026 + 432 = 2458" at={yrs + 14} size={40} color="#FFD9A0" />
      </Row>
      <S5 at={0} file="time-clock" volume={0.3} trim={40} />
      <S5 at={yrs - 30} file="riser-1s-soft" volume={0.35} />
      <S5 at={yrs - 4} file="impact-heavy-hard" volume={0.45} />
    </AbsoluteFill>
  );
};

/* 6 · "Totally safe, as long as you never open it." */
const M6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const never = useCue('never open', 0.6);
  return (
    <AbsoluteFill>
      <Ceiling />
      <Det top={420} h={760} rx={1.1} />
      <Row y={980}>
        {f >= never - 4 ? (
          <div style={{transform: `scale(${pop(f, never - 4)}) rotate(-4deg)`, background: '#FFE27A', border: `6px solid ${C.ink}`, padding: '8px 26px', fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink, boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>DO NOT OPEN</div>
        ) : null}
      </Row>
      <STitle text="TOTALLY *SAFE*" size={130} />
      <Src text="U.S. EPA · U.S. NRC" y={1225} at={8} />
      <S5 at={never - 4} file="cinematic-slam-big" volume={0.3} />
    </AbsoluteFill>
  );
};

/* 7 · "Honestly? The most nuclear thing you own is screwed to your ceiling." (channel opinion) */
const M7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ceiling />
      <Det top={460} h={760} rx={1.2} spin={f * 0.05} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + f / 20;
        return (
          <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * 340 - 40, top: 840 + Math.sin(a) * 120 - 40, width: 80, height: 80, transform: `scale(${pop(f, 4 + i * 3)})`}}>
            <svg width={80} height={80} viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="#C9C2B2" stroke={C.ink} strokeWidth="5" />
              <path d="M22 40 H58 M40 22 V58" stroke={C.ink} strokeWidth="6" />
            </svg>
          </div>
        );
      })}
      <STitle text="THE MOST *NUCLEAR* THING YOU OWN" size={88} />
      <Row y={1300}>
        <Note text="— honestly" at={26} size={46} color="#FFD9A0" />
      </Row>
    </AbsoluteFill>
  );
};

/* 8 · "And the wildest part: one banana gives you about five times more radiation than a whole year with two of these. Because..." */
const M8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const five = useCue('five times', 0.55);
  const q = useQuestionAt(d);
  const tilt = f < five ? 0 : interpolate(f, [five, five + 16], [0, -14], {...cl, easing: back});
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(40,30,16,0.45)" size={1100} />
      <Dust n={20} seed="m8" />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', width: 860, height: 640}}>
            <div style={{position: 'absolute', left: 410, top: 120, width: 40, height: 460, background: '#6B5A44', border: `6px solid ${C.ink}`}} />
            <div style={{position: 'absolute', left: 290, top: 570, width: 280, height: 40, background: '#6B5A44', border: `6px solid ${C.ink}`}} />
            <div style={{position: 'absolute', left: 30, top: 100, width: 800, height: 30, background: '#8A7354', border: `6px solid ${C.ink}`, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 50%'}}>
              <div style={{position: 'absolute', left: -40, top: -260, width: 320, display: 'flex', justifyContent: 'center', transform: `rotate(${-tilt}deg)`}}>
                <Banana s={1.15} />
              </div>
              <div style={{position: 'absolute', right: -20, top: -150, display: 'flex', gap: 10, transform: `rotate(${-tilt}deg)`}}>
                {[0, 1].map((i) => (
                  <div key={i} style={{width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #fff, #e3ddd0 70%)', border: `6px solid ${C.ink}`}} />
                ))}
              </div>
            </div>
          </div>
        </div>
        {f >= five - 2 && f < q ? (
          <div style={{position: 'absolute', left: 120, top: 980, transform: `scale(${pop(f, five - 2)}) rotate(-4deg)`}}>
            <Panel pad="4px 24px 8px">
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.red}}>5× MORE</div>
            </Panel>
          </div>
        ) : null}
      </Cam>
      {f < q ? <STitle text={f < five - 2 ? '1 BANANA VS. 2 DETECTORS' : 'THE *BANANA* WINS'} size={96} delay={f < five - 2 ? 0 : five - 2} /> : null}
      <Row y={1150}>{f < q ? <Note text="0.01 mrem vs. under 0.002 mrem a year" at={five + 10} size={38} color="#FFD9A0" /> : null}</Row>
      <QCard q="SCARIER?" a="BANANA" b="DETECTOR" at={q} />
      <S5 at={five} file="cinematic-drum-big" volume={0.45} />
      <S5 at={q} file="whoosh-medium-medium" volume={0.4} />
    </AbsoluteFill>
  );
};

export const SHORT_SMOKE: ShortDef = {
  id: 'smoke',
  voice: 'shorts/smoke-voice.mp3',
  captions: smokeCaps as Caption[],
  music: {file: 'rabbit-hole', gain: 0.89},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'this smoke detector', C: M0},
    {anchor: 'inside is a speck', C: M1, trans: 'zoom'},
    {anchor: 'its called', C: M2, trans: 'flip'},
    {anchor: 'if your label', C: M3, trans: 'slide'},
    {anchor: 'it shoots tiny', C: M4, trans: 'ink'},
    {anchor: 'your detector expires', C: M5, trans: 'whip'},
    {anchor: 'totally safe', C: M6, trans: 'zoom'},
    {anchor: 'honestly the most', C: M7, trans: 'slide'},
    {anchor: 'and the wildest', C: M8, trans: 'ink', sfx: [{at: 0, file: 'w5/whoosh-medium-medium', volume: 0.4}]},
  ],
};


void lerp;
void Odo;
void flash;
