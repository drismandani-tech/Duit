import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadBaloo} from '@remotion/google-fonts/Baloo2';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: ROUND} = loadBaloo('normal', {weights: ['600', '800'], subsets: ['latin']});

const C = {
  sky1: '#CFE3FF',
  sky2: '#F3F7FF',
  ink: '#1E293B',
  tile: '#FFFFFF',
  tileE: '#D5DDEA',
  tileS: '#AEB9CC',
  green: '#4ADE80',
  greenE: '#22A55A',
  greenS: '#15803D',
  grey: '#CBD5E1',
  greyE: '#94A3B8',
  greyS: '#64748B',
  gold: '#FCD34D',
  goldE: '#E0A800',
  goldS: '#B07D00',
  copper: '#F59E6B',
  copperE: '#D9733A',
  copperS: '#A8501F',
  red: '#F43F5E',
  blue: '#60A5FA',
};

type Shade = {top: string; e: string; s: string};
const SH = {
  tile: {top: C.tile, e: C.tileE, s: C.tileS},
  green: {top: C.green, e: C.greenE, s: C.greenS},
  grey: {top: C.grey, e: C.greyE, s: C.greyS},
  gold: {top: C.gold, e: C.goldE, s: C.goldS},
  copper: {top: C.copper, e: C.copperE, s: C.copperS},
  dark: {top: '#475569', e: '#334155', s: '#1E293B'},
  red: {top: '#FB7185', e: C.red, s: '#BE123C'},
  white: {top: '#FFFFFF', e: '#E2E8F0', s: '#CBD5E1'},
};

/**
 * An extruded box in an isometric world. x/y on the floor, z up.
 * Only the three faces the camera can see are drawn.
 */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: Shade; topStyle?: React.CSSProperties; sideStyle?: React.CSSProperties; children?: React.ReactNode; radius?: number}> = ({x, y, z = 0, w, d, h, c, topStyle, sideStyle, children, radius = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: d, transformStyle: 'preserve-3d', transform: `translateZ(${z}px)`}}>
    <div style={{position: 'absolute', inset: 0, background: c.top, transform: `translateZ(${h}px)`, borderRadius: radius, ...topStyle}}>{children}</div>
    {h > 0 ? (
      <>
        <div style={{position: 'absolute', left: 0, top: d, width: w, height: h, background: c.s, transformOrigin: 'top', transform: 'rotateX(90deg)', ...sideStyle}} />
        <div style={{position: 'absolute', left: w, top: 0, width: h, height: d, background: c.e, transformOrigin: 'left', transform: 'rotateY(-90deg)', ...sideStyle}} />
      </>
    ) : null}
  </div>
);

/** Something that always faces the camera (labels, heads, icons). */
const Bill: React.FC<{x: number; y: number; z: number; children: React.ReactNode; s?: number}> = ({x, y, z, children, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translateZ(${z}px) rotateZ(-45deg) rotateX(-60deg) scale(${s})`}}>
    <div style={{position: 'absolute', transform: 'translate(-50%, -100%)'}}>{children}</div>
  </div>
);

/** Tiny worker: a body box and a round head. */
const Person: React.FC<{x: number; y: number; color: string; phase?: number}> = ({x, y, color, phase = 0}) => {
  const f = useCurrentFrame();
  const hop = Math.abs(Math.sin((f + phase) / 6)) * 6;
  return (
    <>
      <Box x={x} y={y} z={hop} w={18} d={18} h={34} c={{top: color, e: color, s: color}} sideStyle={{filter: 'brightness(0.8)'}} />
      <Bill x={x + 9} y={y + 9} z={46 + hop}>
        <div style={{width: 22, height: 22, borderRadius: 11, background: '#FFD7B5', border: `2px solid ${C.ink}`}} />
      </Bill>
    </>
  );
};

const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.ink, size = 40}) => (
  <div style={{background: '#fff', borderRadius: 18, padding: '6px 22px', fontFamily: ROUND, fontWeight: 800, fontSize: size, color, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(30,41,59,0.18)'}}>{children}</div>
);

const bundleSide = (c: string) => ({backgroundImage: `repeating-linear-gradient(0deg, ${c} 0 10px, rgba(255,255,255,0.35) 10px 12px)`});

/* ---------------- Scene A: the bank floor ---------------- */
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const grow = interpolate(f, [14, 70], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const h100 = 19.9 * 22 * grow;
  const h1 = 15.2 * 22 * grow;
  const tag = spring({frame: f - 40, fps, config: {damping: 12}});
  const again = spring({frame: f - T.again, fps, config: {damping: 8, stiffness: 160}});
  const walk = (f % 200) / 200;
  return (
    <>
      <Box x={-520} y={-380} w={1040} h={30} d={760} c={SH.tile} topStyle={{backgroundImage: 'linear-gradient(rgba(148,163,184,0.25) 2px, transparent 2px), linear-gradient(90deg, rgba(148,163,184,0.25) 2px, transparent 2px)', backgroundSize: '80px 80px'}} />
      {/* $100 tower */}
      <Box x={-330} y={-60} z={30} w={220} d={120} h={h100} c={SH.green} sideStyle={bundleSide(C.greenE)} topStyle={{backgroundImage: 'linear-gradient(90deg, transparent 44%, #fff 44%, #fff 56%, transparent 56%)'}} />
      {/* $1 tower */}
      <Box x={120} y={-60} z={30} w={220} d={120} h={h1} c={SH.grey} sideStyle={bundleSide(C.greyE)} topStyle={{backgroundImage: 'linear-gradient(90deg, transparent 44%, #fff 44%, #fff 56%, transparent 56%)'}} />
      <Bill x={-220} y={0} z={30 + h100 + 40}>
        <div style={{transform: `scale(${tag})`, textAlign: 'center'}}>
          <Tag color={C.greenS} size={56}>
            {(19.9 * grow).toFixed(1)}B × $100
          </Tag>
        </div>
      </Bill>
      <Bill x={230} y={0} z={30 + h1 + 40}>
        <div style={{transform: `scale(${tag})`, textAlign: 'center'}}>
          <Tag color={C.greyS} size={56}>
            {(15.2 * grow).toFixed(1)}B × $1
          </Tag>
        </div>
      </Bill>
      {f >= T.again ? (
        <Bill x={330} y={150} z={140}>
          <div style={{transform: `scale(${again}) rotate(8deg)`}}>
            <Tag color={C.red} size={48}>
              wait, what?!
            </Tag>
          </div>
        </Bill>
      ) : null}
      {/* busy little workers */}
      <Person x={lerp(-460, 380, walk)} y={200} color={C.blue} />
      <Person x={-60} y={lerp(-300, 260, (walk + 0.4) % 1)} color={C.red} phase={4} />
      <Person x={260} y={120} color={'#A78BFA'} phase={2} />
      {/* a forklift-ish cart carrying a bundle */}
      <Box x={lerp(400, -420, (walk + 0.6) % 1)} y={250} z={30} w={70} d={50} h={24} c={SH.red} />
      <Box x={lerp(400, -420, (walk + 0.6) % 1) + 6} y={256} z={54} w={58} d={38} h={18} c={SH.green} />
    </>
  );
};

/* ---------------- Scene B: four little dioramas ---------------- */
const TILES = [
  {x: 1800, y: -1300, label: 'Not really paper', from: T.paper},
  {x: 2800, y: -300, label: 'A life expectancy', from: T.life},
  {x: 1800, y: 700, label: 'Illegal to own', from: T.gold},
  {x: 800, y: -300, label: 'Cost 4× its value', from: T.coin},
];

const Diorama: React.FC<{i: number; x: number; y: number}> = ({i, x, y}) => {
  const f = useCurrentFrame();
  const local = f - TILES[i].from;
  if (i === 0)
    return (
      <>
        {/* fabric roll + a sheet of woven fabric */}
        <Box x={x - 200} y={y - 60} z={30} w={60} d={160} h={60} c={SH.white} radius={30} />
        <Box
          x={x - 140}
          y={y - 60}
          z={30}
          w={Math.min(340, 40 + local * 6)}
          d={160}
          h={4}
          c={SH.white}
          topStyle={{backgroundImage: `linear-gradient(transparent 30%, ${C.red} 30%, ${C.red} 33%, transparent 33%, transparent 66%, ${C.blue} 66%, ${C.blue} 69%, transparent 69%), repeating-linear-gradient(90deg, rgba(148,163,184,0.5) 0 3px, transparent 3px 9px), repeating-linear-gradient(0deg, rgba(148,163,184,0.5) 0 3px, transparent 3px 9px)`}}
        />
        <Person x={x + 120} y={y + 120} color={C.blue} />
      </>
    );
  if (i === 1) {
    // a shredder eating worn bills
    const feed = (local % 40) / 40;
    return (
      <>
        <Box x={x - 90} y={y - 70} z={30} w={180} d={140} h={150} c={SH.dark} />
        <Box x={x - 60} y={y - 120 + feed * 60} z={180 - feed * 10} w={120} d={50} h={4} c={SH.grey} />
        {new Array(5).fill(0).map((_, k) => (
          <Box key={k} x={x - 50 + k * 22} y={y + 70} z={30} w={10} d={30 + ((local + k * 7) % 30) * 2} h={3} c={SH.grey} />
        ))}
        <Bill x={x} y={y} z={230}>
          <div style={{fontSize: 46}}>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <path d="M30 54 C 4 36, 2 14, 16 10 C 24 8, 30 16, 30 20 C 30 16, 36 8, 44 10 C 58 14, 56 36, 30 54 Z" fill={C.red} />
            </svg>
          </div>
        </Bill>
      </>
    );
  }
  if (i === 2) {
    const float = Math.sin(local / 10) * 10;
    return (
      <>
        <Box x={x - 140} y={y - 100} z={30} w={280} d={200} h={190} c={SH.grey} />
        <Bill x={x + 30} y={y + 110} z={130}>
          <div style={{width: 130, height: 130, borderRadius: 65, background: '#E2E8F0', border: `10px solid ${C.greyS}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 60, height: 10, background: C.greyS, borderRadius: 5, transform: `rotate(${local * 3}deg)`, boxShadow: `0 0 0 0 ${C.greyS}`}} />
          </div>
        </Bill>
        <Box x={x - 110} y={y - 50} z={260 + float} w={220} d={96} h={6} c={SH.gold} topStyle={{backgroundImage: 'radial-gradient(circle at 50% 50%, #fff7 0 18px, transparent 19px)'}} />
        <Bill x={x} y={y} z={300 + float}>
          <Tag color={C.goldS} size={34}>
            $100,000 · LOCKED
          </Tag>
        </Bill>
      </>
    );
  }
  // a coin press stamping pennies
  const stroke = Math.abs(Math.sin(local / 8));
  return (
    <>
      <Box x={x - 110} y={y - 90} z={30} w={220} d={180} h={40} c={SH.dark} />
      <Box x={x - 110} y={y - 90} z={70} w={40} d={40} h={200} c={SH.dark} />
      <Box x={x - 60} y={y - 50} z={110 + stroke * 120} w={100} d={100} h={40} c={SH.red} />
      {new Array(4).fill(0).map((_, k) => (
        <Box key={k} x={x + 40 + k * 30} y={y + 110 + (k % 2) * 30} z={30} w={46} d={46} h={8} c={SH.copper} radius={23} />
      ))}
      <Bill x={x + 120} y={y + 140} z={110}>
        <Tag color={C.copperS} size={34}>
          1¢ costs 3.7¢
        </Tag>
      </Bill>
    </>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = topicAt(f);
  return (
    <>
      {TILES.map((t, i) => {
        const s = spring({frame: f - t.from + 8, fps, config: {damping: 13, stiffness: 120}});
        if (f < t.from - 8) return null;
        const on = active === i;
        return (
          <React.Fragment key={i}>
            <Box x={t.x - 260} y={t.y - 230} z={lerp(-500, 0, s)} w={520} d={460} h={30} c={on ? {top: '#FFF8E1', e: C.tileE, s: C.tileS} : SH.tile} />
            {s > 0.6 ? <Diorama i={i} x={t.x} y={t.y} /> : null}
            <Bill x={t.x + 150} y={t.y + 260} z={30}>
              <div style={{opacity: s, transform: `scale(${on ? 1.1 : 0.85})`}}>
                <Tag size={44}>{t.label}</Tag>
              </div>
            </Bill>
          </React.Fragment>
        );
      })}
    </>
  );
};

const IsoCaptions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.ink, borderRadius: 22, padding: '8px 30px', fontFamily: ROUND, fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'pre'}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? C.green : ms >= t.fromMs ? '#fff' : 'rgba(255,255,255,0.55)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleIso: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = topicAt(f);
  // camera: world position to look at + zoom, eased between shots
  const shots = [
    {f: 0, x: 0, y: 0, s: 0.62},
    {f: 120, x: 0, y: 0, s: 0.72},
    {f: T.weird - 6, x: 0, y: 0, s: 0.74},
    {f: T.weird + 26, x: 1800, y: -300, s: 0.36},
    {f: T.paper - 4, x: 1800, y: -300, s: 0.38},
  ];
  TILES.forEach((t) => {
    shots.push({f: t.from + 16, x: t.x, y: t.y, s: 1.1});
  });
  shots.push({f: T.end, x: TILES[3].x, y: TILES[3].y, s: 1.16});
  const fs = shots.map((s) => s.f);
  const o = {...cl, easing: Easing.inOut(Easing.cubic)};
  const cx = interpolate(f, fs, shots.map((s) => s.x), o);
  const cy = interpolate(f, fs, shots.map((s) => s.y), o);
  const z = interpolate(f, fs, shots.map((s) => s.s), o);
  const intro = spring({frame: f, fps, config: {damping: 16}});
  const title = spring({frame: f - T.never, fps, config: {damping: 12}});
  const titleB = spring({frame: f - T.weird - 10, fps, config: {damping: 12}});
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.sky1}, ${C.sky2})`, overflow: 'hidden'}}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translateY(60px) scale(${z * lerp(0.6, 1, intro)}) rotateX(60deg) rotateZ(${lerp(20, 45, intro)}deg) translate(${-cx}px, ${-cy}px)`}}>
          {f < T.weird + 30 ? <SceneA /> : null}
          {f >= T.weird - 6 ? <SceneB /> : null}
        </div>
      </AbsoluteFill>
      {/* headlines */}
      {f < T.weird ? (
        <div style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', transform: `translateY(${lerp(-200, 0, title)}px)`, fontFamily: ROUND, fontWeight: 800, fontSize: 84, color: C.ink}}>
          More <span style={{color: C.greenS}}>hundreds</span> than ones
        </div>
      ) : (
        <div style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', transform: `translateY(${lerp(-200, 0, titleB)}px)`, fontFamily: ROUND, fontWeight: 800, fontSize: 72, color: C.ink}}>
          {active >= 0 ? `0${active + 1} · ${TILES[active].label}` : 'Inside your wallet'}
        </div>
      )}
      {f < T.weird ? <div style={{position: 'absolute', right: 50, bottom: 140, fontFamily: ROUND, fontWeight: 600, fontSize: 26, color: C.greyS}}>Source: Federal Reserve, end of 2025</div> : null}
      <IsoCaptions />
      <SampleAudio
        sfx={[
          {at: 14, file: 'whoosh', volume: 0.25},
          {at: 40, file: 'pop', volume: 0.4},
          {at: T.again, file: 'pop', volume: 0.45},
          {at: T.weird, file: 'whoosh', volume: 0.35},
          {at: T.paper - 8, file: 'thud', volume: 0.35},
          {at: T.life - 8, file: 'thud', volume: 0.35},
          {at: T.gold - 8, file: 'thud', volume: 0.35},
          {at: T.coin - 8, file: 'thud', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
