/**
 * CGI Motion (Glass Product Render) — the money hook as a clean 3D product
 * film: glass objects with glowing cores on a dark studio floor, strip-light
 * reflections, exploded views that snap back together, thin wide-tracked
 * titles and a frosted subtitle bar. One accent colour.
 * Real 3D via @remotion/three. Original code; the visual grammar is inspired
 * by the "Glass Product Render" style of lemo-opuscar (adapted, not copied).
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {SampleAudio, T, cl, lerp, topicAt, useCaptionPage} from './common';

const {fontFamily: SANS} = loadInter('normal', {weights: ['200', '300', '500'], subsets: ['latin']});

const ACCENT = '#3CE0A0';
const FOV = 30;

/* ---------- camera ---------- */
type Shot = {f: number; p: [number, number, number]; t: [number, number, number]};
const SHOTS: Shot[] = [
  {f: 0, p: [-4.5, 2.0, 7.8], t: [0, 0.95, 0]},
  {f: T.again, p: [2.5, 1.8, 7.6], t: [0, 1.0, 0]},
  {f: T.never, p: [3.6, 2.4, 6.6], t: [-0.5, 1.0, 0]},
  {f: T.weird - 10, p: [0, 2.0, 8.2], t: [0, 1.2, 0]},
  {f: T.weird + 24, p: [0, 1.6, 6.2], t: [0, 1.4, 0]},
  {f: T.paper + 10, p: [-3.8, 2.4, 4.8], t: [0, 1.4, 0]},
  {f: T.life - 6, p: [-3.2, 2.1, 5.4], t: [0, 1.4, 0]},
  {f: T.life + 14, p: [2.6, 1.2, 5.6], t: [0, 1.5, 0]},
  {f: T.gold - 6, p: [3.0, 1.6, 5.8], t: [0, 1.5, 0]},
  {f: T.gold + 14, p: [0.6, 2.8, 6.4], t: [0, 1.4, 0]},
  {f: T.coin - 6, p: [-0.4, 2.6, 6.6], t: [0, 1.4, 0]},
  {f: T.coin + 20, p: [0.4, 1.4, 5.6], t: [0.2, 1.1, 0]},
  {f: T.end, p: [-0.8, 1.5, 6.0], t: [0.2, 1.1, 0]},
];
const camAt = (f: number) => {
  const fs = SHOTS.map((s) => s.f);
  const o = {...cl, easing: Easing.inOut(Easing.cubic)};
  const v = (k: 'p' | 't', i: number) => interpolate(f, fs, SHOTS.map((s) => s[k][i]), o);
  return {p: [v('p', 0), v('p', 1), v('p', 2)] as const, t: [v('t', 0), v('t', 1), v('t', 2)] as const};
};

const Rig: React.FC = () => {
  const f = useCurrentFrame();
  const {camera, gl, scene} = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.background = new THREE.Color('#0C0E12');
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
    return () => {
      env.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  useLayoutEffect(() => {
    const c = camAt(f);
    camera.position.set(...c.p);
    camera.lookAt(...c.t);
    camera.updateProjectionMatrix();
  }, [f, camera]);
  return null;
};

const useProject = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return useMemo(() => {
    const cam = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 200);
    const c = camAt(f);
    cam.position.set(...c.p);
    cam.lookAt(...c.t);
    cam.updateMatrixWorld();
    return (x: number, y: number, z: number) => {
      const v = new THREE.Vector3(x, y, z).project(cam);
      return {x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height};
    };
  }, [f, width, height]);
};

/* ---------- materials ---------- */
const Glass: React.FC<{tint?: string; rough?: number}> = ({tint = '#ffffff', rough = 0.04}) => (
  <meshPhysicalMaterial color={tint} transmission={1} thickness={0.6} roughness={rough} ior={1.5} dispersion={3} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.4} />
);
const Core: React.FC<{k: number}> = ({k}) => <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={1.6 * k} toneMapped={false} />;

const rounded = (w: number, h: number, d: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, {depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 10});
  g.translate(0, 0, -d / 2);
  return g;
};

/* ---------- studio ---------- */
const Studio: React.FC = () => (
  <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <circleGeometry args={[30, 64]} />
      <meshStandardMaterial color="#0E1013" roughness={0.22} metalness={0.5} />
    </mesh>
    <ambientLight intensity={0.15} />
    <directionalLight position={[3, 6, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-3, 2, 2]} intensity={6} color={ACCENT} distance={9} />
  </>
);

/* ---------- scene A: two glass bars ---------- */
const BARS = [
  {x: -1.0, v: 19.9, label: '$100 NOTES', delay: 8},
  {x: 1.0, v: 15.2, label: '$1 NOTES', delay: 20},
];
const Bars: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [T.weird - 14, T.weird + 6], [1, 0], {...cl, easing: Easing.in(Easing.cubic)});
  if (out <= 0) return null;
  return (
    <group scale={[1, out, 1]}>
      {BARS.map((b, i) => {
        const grow = interpolate(f, [b.delay, b.delay + 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
        const h = Math.max(0.02, b.v * 0.09 * grow);
        const glow = i === 0 && f > T.again ? 1.4 : 0.9;
        return (
          <group key={i} position={[b.x, 0, 0]}>
            <mesh position={[0, h / 2 + 0.02, 0]} castShadow scale={[1, h, 1]}>
              <boxGeometry args={[0.9, 1, 0.9]} />
              <Glass />
            </mesh>
            <mesh position={[0, h / 2 + 0.02, 0]} scale={[1, Math.max(0.01, h - 0.2), 1]}>
              <boxGeometry args={[0.18, 1, 0.18]} />
              <Core k={glow * grow} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/* ---------- scene B: the glass note ---------- */
const Note: React.FC = () => {
  const f = useCurrentFrame();
  const geo = useMemo(() => rounded(2.4, 1.1, 0.04, 0.12), []);
  const inT = interpolate(f, [T.weird, T.weird + 26], [0, 1], {...cl, easing: Easing.out(Easing.back(1.4))});
  if (inT <= 0) return null;
  const topic = topicAt(f);
  // exploded view while "not paper": four layers spread on z
  const ex = interpolate(f, [T.paper + 4, T.paper + 22, T.life - 10, T.life + 4], [0, 1, 1, 0], {...cl, easing: Easing.inOut(Easing.cubic)});
  // ageing: the core fades while "life expectancy"
  const age = interpolate(f, [T.life + 10, T.gold - 10], [1, 0.15], cl);
  const coreK = topic === 1 ? age : topic >= 2 ? interpolate(f, [T.gold, T.gold + 12], [0.15, 1], cl) : 1;
  const spin = (f - T.weird) * 0.006 + (topic === 2 ? interpolate(f, [T.gold, T.gold + 30], [0, Math.PI * 2], {...cl, easing: Easing.inOut(Easing.cubic)}) : 0);
  const fly = interpolate(f, [T.coin - 4, T.coin + 18], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <group position={[lerp(0, 1.4, fly), 1.4 + lerp(0, 0.4, fly) + Math.sin(f * 0.05) * 0.04, lerp(0, -1.6, fly)]} rotation={[-0.12, spin - 0.3, 0.06]} scale={inT}>
      {[0, 1, 2, 3].map((k) => (
        <mesh key={k} geometry={geo} position={[0, 0, (k - 1.5) * (0.05 + ex * 0.42)]} castShadow>
          {k === 3 ? <Glass tint="#F1E2C4" rough={0.25} /> : <Glass rough={k === 0 ? 0.04 : 0.18} />}
        </mesh>
      ))}
      {/* glowing core: a thin ring and a centre bar */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.32, 0.025, 16, 64]} />
        <Core k={coreK} />
      </mesh>
      <mesh position={[-0.8, 0, 0]}>
        <boxGeometry args={[0.32, 0.05, 0.05]} />
        <Core k={coreK * 0.7} />
      </mesh>
      <mesh position={[0.8, 0, 0]}>
        <boxGeometry args={[0.32, 0.05, 0.05]} />
        <Core k={coreK * 0.7} />
      </mesh>
    </group>
  );
};

/** Frosted vault that closes around the note for the $100,000 bill. */
const Vault: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [T.gold + 6, T.gold + 30, T.coin - 6, T.coin + 6], [0, 1, 1, 0], {...cl, easing: Easing.inOut(Easing.cubic)});
  if (t <= 0) return null;
  return (
    <group position={[0, 1.4, 0]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * lerp(2.6, 0.75, t), 0, 0]}>
          <boxGeometry args={[1.5, 1.7, 1.2]} />
          <meshPhysicalMaterial color="#DDE7F0" transmission={1} thickness={1} roughness={0.3} ior={1.4} envMapIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
};

const Coin: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [T.coin, T.coin + 26], [0, 1], {...cl, easing: Easing.out(Easing.bounce)});
  if (f < T.coin) return null;
  const y = lerp(3.2, 0.78, t);
  return (
    <group position={[-0.3, y, 0.4]} rotation={[Math.PI / 2 - 0.25, 0, (f - T.coin) * 0.05]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.09, 96]} />
        <meshPhysicalMaterial color="#C77A4A" metalness={1} roughness={0.22} clearcoat={0.6} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[0, 0.047, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.015, 12, 96]} />
        <meshStandardMaterial color="#E8A57A" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
};

/* ---------- overlay type ---------- */
const Title: React.FC<{x: number; y: number; at: number; until: number; big: string; small?: string; align?: 'left' | 'center'}> = ({x, y, at, until, big, small, align = 'center'}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 14, until - 8, until], [0, 1, 1, 0], cl);
  if (t <= 0) return null;
  const track = lerp(0.6, 0.32, interpolate(f, [at, at + 40], [0, 1], cl));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : undefined, textAlign: align, opacity: t, color: '#EEF2F6', fontFamily: SANS}}>
      <div style={{fontWeight: 200, fontSize: 64, letterSpacing: `${track}em`, whiteSpace: 'nowrap'}}>{big}</div>
      {small ? <div style={{fontWeight: 500, fontSize: 22, letterSpacing: '0.32em', color: ACCENT, marginTop: 6, whiteSpace: 'nowrap'}}>{small}</div> : null}
    </div>
  );
};

const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const project = useProject();
  const labels = f < T.weird - 10
    ? BARS.map((b) => {
        const grow = interpolate(f, [b.delay, b.delay + 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
        const p = project(b.x, b.v * 0.09 * grow + 0.25, 0);
        const op = interpolate(f, [b.delay + 20, b.delay + 34], [0, 1], cl);
        return {p, op, b, grow};
      })
    : [];
  return (
    <>
      {labels.map(({p, op, b, grow}) => (
        <div key={b.label} style={{position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%, -100%)', opacity: op, textAlign: 'center', fontFamily: SANS, color: '#EEF2F6'}}>
          <div style={{fontWeight: 200, fontSize: 56, letterSpacing: '0.08em'}}>{(b.v * grow).toFixed(1)}B</div>
          <div style={{fontWeight: 500, fontSize: 18, letterSpacing: '0.35em', color: ACCENT}}>{b.label}</div>
        </div>
      ))}
      <Title x={960} y={70} at={6} until={T.again} big="NOTES IN CIRCULATION" small="FEDERAL RESERVE · END OF 2025" />
      <Title x={960} y={70} at={T.again + 2} until={T.weird - 10} big="+4.7 BILLION" small="MORE $100s THAN $1s" />
      <Title x={960} y={80} at={T.weird + 10} until={T.paper} big="MONEY, UP CLOSE" />
      <Title x={120} y={110} at={T.paper + 14} until={T.life} big="NOT PAPER" small="75% COTTON · 25% LINEN" align="left" />
      <Title x={120} y={110} at={T.life + 14} until={T.gold} big="FINITE LIFE" small="EVERY NOTE WEARS OUT" align="left" />
      <Title x={120} y={110} at={T.gold + 14} until={T.coin} big="$100,000" small="NEVER FOR THE PUBLIC" align="left" />
      <Title x={120} y={110} at={T.coin + 20} until={T.end + 20} big="THE PENNY" small="COST 3.7¢ TO MAKE 1¢ · RETIRED" align="left" />
    </>
  );
};

const Frost: React.FC = () => {
  const {page} = useCaptionPage();
  if (!page) return null;
  const text = page.tokens.map((t) => t.text).join('').trim();
  return (
    <div style={{position: 'absolute', bottom: 52, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(230,240,248,0.14)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 18, padding: '12px 34px', fontFamily: SANS, fontWeight: 300, fontSize: 40, letterSpacing: '0.04em', color: '#F4F7FA'}}>{text}</div>
    </div>
  );
};

export const StyleGlassCgi: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#0C0E12'}}>
      <ThreeCanvas width={width} height={height} shadows camera={{fov: FOV, near: 0.1, far: 200}} gl={{antialias: true}}>
        <Rig />
        <Studio />
        <Bars />
        <Note />
        <Vault />
        <Coin />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Overlay />
      <Frost />
      <SampleAudio
        sfx={[
          {at: 8, file: 'pro/riser', volume: 0.25},
          {at: T.again, file: 'pro/shimmer', volume: 0.3},
          {at: T.weird, file: 'pro/whoosh', volume: 0.3},
          {at: T.paper + 4, file: 'pro/whoosh', volume: 0.25},
          {at: T.life + 4, file: 'pro/tick', volume: 0.3},
          {at: T.gold + 8, file: 'pro/impact', volume: 0.3},
          {at: T.coin + 10, file: 'pro/pop', volume: 0.4},
        ]}
      />
    </AbsoluteFill>
  );
};
