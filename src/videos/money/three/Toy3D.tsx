import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadBaloo} from '@remotion/google-fonts/Baloo2';
import {SampleAudio, T, cl, topicAt, useCaptionPage} from '../styles/common';

const {fontFamily: ROUND} = loadBaloo('normal', {weights: ['600', '800'], subsets: ['latin']});

const C = {
  bg: '#F2D6B3',
  floor: '#EFC89A',
  plinth: '#E2B07A',
  green: '#43B86E',
  greenD: '#2E8F53',
  grey: '#A9B5A3',
  band: '#F7F1E3',
  skin: '#F2C59B',
  shirt: '#E8603C',
  pants: '#3B4A6B',
  hair: '#2B1D16',
  gold: '#F5C542',
  copper: '#D9773D',
  steel: '#9AA6B8',
  dark: '#3A4256',
  red: '#E2464B',
  ink: '#1F2433',
};

/* ---------------- camera path (shared by the 3D view and the 2D labels) ---------------- */
type Shot = {f: number; p: [number, number, number]; t: [number, number, number]};
const TX = [16, 22, 28, 34];
const SHOTS: Shot[] = [
  {f: 0, p: [0, 2.6, 11], t: [0, 1.5, 0]},
  {f: 80, p: [1.2, 3.1, 9.2], t: [0, 1.6, 0]},
  {f: T.again + 4, p: [1.6, 2.6, 8.4], t: [0.5, 1.5, 0]},
  {f: T.never, p: [-1.5, 3.4, 9], t: [0, 1.8, 0]},
  {f: T.weird - 8, p: [0, 4, 10.5], t: [0, 1.6, 0]},
  {f: T.weird + 30, p: [25, 11, 19], t: [25, 0.5, 0]},
  {f: T.paper - 6, p: [24, 10, 18], t: [25, 0.5, 0]},
  ...TX.flatMap((x, i) => {
    const from = [T.paper, T.life, T.gold, T.coin][i];
    return [
      {f: from + 18, p: [x + 2.6, 3.6, 7.4], t: [x, 1.1, 0]} as Shot,
      {f: ([T.life, T.gold, T.coin, T.end][i] ?? T.end) - 6, p: [x + 1.4, 3.3, 6.8], t: [x, 1.1, 0]} as Shot,
    ];
  }),
];
const camAt = (f: number) => {
  const fs = SHOTS.map((s) => s.f);
  const o = {...cl, easing: Easing.inOut(Easing.cubic)};
  const v = (k: 'p' | 't', i: number) => interpolate(f, fs, SHOTS.map((s) => s[k][i]), o);
  return {p: [v('p', 0), v('p', 1), v('p', 2)] as const, t: [v('t', 0), v('t', 1), v('t', 2)] as const};
};
const FOV = 32;

const CameraRig: React.FC = () => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camAt(f);
    camera.position.set(...c.p);
    camera.lookAt(...c.t);
    (camera as THREE.PerspectiveCamera).fov = FOV;
    camera.updateProjectionMatrix();
  }, [f, camera]);
  return null;
};

/** Screen position of a 3D point, for crisp HTML labels that follow the scene. */
const useProject = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return useMemo(() => {
    const cam = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 200);
    const c = camAt(f);
    cam.position.set(...c.p);
    cam.lookAt(...c.t);
    cam.updateMatrixWorld();
    cam.updateProjectionMatrix();
    return (x: number, y: number, z: number) => {
      const v = new THREE.Vector3(x, y, z).project(cam);
      return {x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height};
    };
  }, [f, width, height]);
};

/* ---------------- props ---------------- */
const Mat: React.FC<{c: string; r?: number; m?: number}> = ({c, r = 0.6, m = 0}) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;

const RoundBox: React.FC<{size: [number, number, number]; position?: [number, number, number]; color: string; r?: number}> = ({size, position, color, r = 0.6}) => (
  <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <Mat c={color} r={r} />
  </mesh>
);

const Bundle: React.FC<{y: number; color: string}> = ({y, color}) => (
  <group position={[0, y, 0]}>
    <RoundBox size={[1.5, 0.2, 0.68]} color={color} />
    <RoundBox size={[0.22, 0.205, 0.69]} color={C.band} />
  </group>
);

const Stack: React.FC<{x: number; n: number; color: string}> = ({x, n, color}) => (
  <group position={[x, 0, 0]}>
    {new Array(Math.max(0, Math.floor(n))).fill(0).map((_, i) => (
      <group key={i} rotation={[0, ((i * 37) % 7) * 0.012 - 0.04, 0]}>
        <Bundle y={0.1 + i * 0.205} color={i % 2 ? color : new THREE.Color(color).offsetHSL(0, 0, 0.04).getStyle()} />
      </group>
    ))}
  </group>
);

type Mood = 'smile' | 'shock' | 'worry';

/** Original toy character: round head, big eyes, simple body. */
const Toy: React.FC<{position: [number, number, number]; mood: Mood; rotY?: number; jump?: number; wave?: number}> = ({position, mood, rotY = 0, jump = 0, wave = 0}) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 14) * 0.02;
  const blink = f % 90 < 3 ? 0.1 : 1;
  const eyeS = mood === 'shock' ? 1.35 : 1;
  return (
    <group position={[position[0], position[1] + jump, position[2]]} rotation={[0, rotY, 0]}>
      {/* legs */}
      <mesh position={[-0.17, 0.32, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.38, 6, 12]} />
        <Mat c={C.pants} />
      </mesh>
      <mesh position={[0.17, 0.32, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.38, 6, 12]} />
        <Mat c={C.pants} />
      </mesh>
      {/* body */}
      <mesh position={[0, 0.95 + breathe, 0]} scale={[1, 1 + breathe, 0.85]} castShadow>
        <capsuleGeometry args={[0.36, 0.42, 8, 20]} />
        <Mat c={C.shirt} r={0.5} />
      </mesh>
      {/* arms */}
      <group position={[-0.43, 1.18, 0]} rotation={[0, 0, -0.25 - (mood === 'shock' ? 1.6 : 0)]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.36, 6, 12]} />
          <Mat c={C.shirt} />
        </mesh>
        <mesh position={[0, -0.52, 0]} castShadow>
          <sphereGeometry args={[0.11, 16, 16]} />
          <Mat c={C.skin} />
        </mesh>
      </group>
      <group position={[0.43, 1.18, 0]} rotation={[0, 0, 0.25 + (mood === 'shock' ? 1.6 : wave ? 2.4 + Math.sin(f / 4) * 0.4 : 0)]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.36, 6, 12]} />
          <Mat c={C.shirt} />
        </mesh>
        <mesh position={[0, -0.52, 0]} castShadow>
          <sphereGeometry args={[0.11, 16, 16]} />
          <Mat c={C.skin} />
        </mesh>
      </group>
      {/* head */}
      <group position={[0, 1.95, 0]} rotation={[mood === 'worry' ? 0.12 : -0.05, 0, Math.sin(f / 30) * 0.05]}>
        <mesh castShadow>
          <sphereGeometry args={[0.62, 40, 40]} />
          <Mat c={C.skin} r={0.75} />
        </mesh>
        {/* hair cap */}
        <mesh position={[0, 0.12, -0.04]} rotation={[-0.35, 0, 0]} castShadow>
          <sphereGeometry args={[0.64, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.3]} />
          <Mat c={C.hair} r={0.9} />
        </mesh>
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.61 * s, -0.02, 0]} scale={[0.5, 1, 0.8]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <Mat c={C.skin} />
          </mesh>
        ))}
        {/* eyes */}
        {[-1, 1].map((s) => (
          <group key={s} position={[0.22 * s, 0.02, 0.53]} scale={[eyeS, eyeS * blink, eyeS]}>
            <mesh scale={[1, 1.15, 0.5]}>
              <sphereGeometry args={[0.13, 24, 24]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} />
            </mesh>
            <mesh position={[0, mood === 'worry' ? -0.02 : 0, 0.06]} scale={[1, 1.1, 0.5]}>
              <sphereGeometry args={[mood === 'shock' ? 0.05 : 0.07, 20, 20]} />
              <meshStandardMaterial color="#1A1A22" roughness={0.1} />
            </mesh>
            <mesh position={[0.025, 0.035, 0.1]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
        {/* brows */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.22 * s, mood === 'shock' ? 0.27 : 0.21, 0.56]} rotation={[0, 0, (mood === 'worry' ? -0.35 : 0.1) * s]}>
            <boxGeometry args={[0.16, 0.035, 0.04]} />
            <Mat c={C.hair} />
          </mesh>
        ))}
        {/* nose */}
        <mesh position={[0, -0.1, 0.6]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <Mat c="#E8A983" />
        </mesh>
        {/* mouth */}
        {mood === 'smile' ? (
          <mesh position={[0, -0.25, 0.54]} rotation={[0.2, 0, Math.PI]}>
            <torusGeometry args={[0.13, 0.025, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#5A2320" />
          </mesh>
        ) : mood === 'shock' ? (
          <mesh position={[0, -0.27, 0.55]} scale={[1, 1.3, 0.5]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#5A2320" />
          </mesh>
        ) : (
          <mesh position={[0, -0.27, 0.56]} rotation={[0.2, 0, 0]}>
            <torusGeometry args={[0.1, 0.022, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#5A2320" />
          </mesh>
        )}
        {/* cheeks */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.36 * s, -0.16, 0.46]} scale={[1, 0.7, 0.3]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial color="#F08C7A" transparent opacity={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const Plinth: React.FC<{x: number; w?: number; d?: number; lit?: boolean; s?: number}> = ({x, w = 4.6, d = 4, lit, s = 1}) => (
  <group position={[x, 0, 0]} scale={[s, s, s]}>
    <RoundBox size={[w, 0.4, d]} position={[0, -0.2, 0]} color={lit ? '#F6D9AE' : C.plinth} />
    <RoundBox size={[w + 0.2, 0.08, d + 0.2]} position={[0, -0.44, 0]} color="#C99563" />
  </group>
);

/* ---------------- Scene B dioramas ---------------- */
const Fabric: React.FC = () => {
  const f = useCurrentFrame();
  const geo = useMemo(() => new THREE.PlaneGeometry(2.4, 1.6, 30, 20), []);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const base = useMemo(() => Float32Array.from(pos.array as Float32Array), [pos]);
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3];
    const y = base[i * 3 + 1];
    pos.setZ(i, Math.sin(x * 3 + f / 8) * 0.08 + Math.cos(y * 4 + f / 11) * 0.05);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return (
    <group>
      <mesh position={[-1.25, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 1.8, 24]} />
        <Mat c="#F3ECDC" r={0.9} />
      </mesh>
      <mesh geometry={geo} position={[0.1, 0.55, 0]} rotation={[-1.2, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#EFE7D3" roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
      {/* red and blue security fibers */}
      {[0.2, -0.3].map((z, i) => (
        <mesh key={i} position={[0.1, 0.62 + i * 0.05, z]} rotation={[0, 0, 0.05]}>
          <boxGeometry args={[2.3, 0.02, 0.02]} />
          <meshStandardMaterial color={i ? '#3B6FE0' : C.red} emissive={i ? '#3B6FE0' : C.red} emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
};

const Shredder: React.FC<{local: number}> = ({local}) => {
  const feed = (local % 36) / 36;
  return (
    <group>
      <RoundBox size={[1.6, 1.3, 1.2]} position={[0, 0.65, 0]} color={C.dark} r={0.4} />
      <RoundBox size={[1.2, 0.06, 0.3]} position={[0, 1.31, 0]} color="#111" />
      {/* a worn bill going in */}
      <mesh position={[0, 1.5 - feed * 0.45, -0.1 + feed * 0.1]} rotation={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[1.0, 0.02, 0.45]} />
        <Mat c={C.grey} />
      </mesh>
      {/* strips coming out */}
      {new Array(7).fill(0).map((_, k) => (
        <mesh key={k} position={[-0.45 + k * 0.15, 0.03, 0.75 + ((local + k * 5) % 20) * 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.02, 0.5]} />
          <Mat c={C.grey} />
        </mesh>
      ))}
      <mesh position={[0.55, 1.0, 0.61]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#5BE38A" emissive="#5BE38A" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
};

const Vault: React.FC<{local: number}> = ({local}) => {
  const open = interpolate(local, [10, 40], [0, 1.9], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <group>
      <RoundBox size={[2.4, 2.0, 1.4]} position={[0, 1.0, -0.2]} color={C.steel} r={0.35} />
      <RoundBox size={[1.6, 1.4, 0.2]} position={[0, 1.0, 0.45]} color="#2C3242" />
      <group position={[-0.75, 1.0, 0.58]} rotation={[0, -open, 0]}>
        <mesh position={[0.75, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.68, 0.68, 0.16, 40]} />
          <Mat c="#B8C2D2" r={0.3} m={0.6} />
        </mesh>
        <mesh position={[0.75, 0, 0.12]} rotation={[0, 0, local * 0.05]}>
          <torusGeometry args={[0.26, 0.04, 8, 24]} />
          <Mat c="#555E70" m={0.5} />
        </mesh>
      </group>
      {/* the $100,000 note glowing inside */}
      <mesh position={[0, 1.0 + Math.sin(local / 10) * 0.05, 0.62]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[1.0, 0.44, 0.02]} />
        <meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={0.35} roughness={0.3} />
      </mesh>
    </group>
  );
};

const Press: React.FC<{local: number}> = ({local}) => {
  const hit = Math.abs(Math.sin(local / 7));
  return (
    <group>
      <RoundBox size={[1.6, 0.4, 1.4]} position={[0, 0.2, 0]} color={C.dark} />
      <RoundBox size={[0.3, 2.2, 0.3]} position={[-0.6, 1.3, -0.4]} color={C.dark} />
      <RoundBox size={[1.2, 0.3, 0.3]} position={[0, 2.3, -0.4]} color={C.dark} />
      <RoundBox size={[0.6, 0.35, 0.6]} position={[0, 0.65 + hit * 1.1, 0]} color={C.red} />
      {new Array(5).fill(0).map((_, k) => (
        <mesh key={k} position={[0.9 + (k % 3) * 0.35, 0.05 + Math.floor(k / 3) * 0.07, 0.5 - (k % 2) * 0.4]} rotation={[0, k, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.06, 32]} />
          <Mat c={C.copper} r={0.35} m={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/* ---------------- the 3D world ---------------- */
const World: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const grow = interpolate(f, [10, 70], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const n100 = 19.9 * 0.55 * grow;
  const n1 = 15.2 * 0.55 * grow;
  const jump = f >= T.again && f < T.again + 20 ? Math.sin(((f - T.again) / 20) * Math.PI) * 0.5 : 0;
  const mood: Mood = f >= T.again && f < T.never + 30 ? 'shock' : 'smile';
  const active = topicAt(f);
  return (
    <>
      <color attach="background" args={[C.bg]} />
      <fog attach="fog" args={[C.bg, 22, 55]} />
      <hemisphereLight args={['#FFF3E0', '#C98E5A', 0.9]} />
      <directionalLight
        position={[8, 14, 10]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-40}
        shadow-camera-right={45}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0004}
      />
      <CameraRig />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[15, -0.5, 0]} receiveShadow>
        <planeGeometry args={[120, 60]} />
        <Mat c={C.floor} r={1} />
      </mesh>
      {/* Scene A: the bank floor */}
      <Plinth x={0} w={7.5} d={4.4} />
      <Stack x={-2.3} n={n100} color={C.green} />
      <Stack x={2.3} n={n1} color={C.grey} />
      <Toy position={[0, 0, 0.6]} mood={mood} jump={jump} rotY={f > T.again && f < T.never ? 0.5 : Math.sin(f / 40) * 0.15} />
      {/* Scene B: four little dioramas */}
      {TX.map((x, i) => {
        const from = [T.paper, T.life, T.gold, T.coin][i];
        const s = spring({frame: f - from + 10, fps, config: {damping: 12, stiffness: 120}});
        const ps = spring({frame: f - T.weird - 6 - i * 5, fps, config: {damping: 12, stiffness: 120}});
        if (f < from - 10) return <Plinth key={i} x={x} s={Math.max(0.001, ps)} />;
        const local = f - from;
        return (
          <group key={i}>
            <Plinth x={x} lit={active === i} s={ps} />
            <group position={[x, 0, 0]} scale={[s, s, s]}>
              {i === 0 ? <Fabric /> : null}
              {i === 1 ? <Shredder local={local} /> : null}
              {i === 2 ? <Vault local={local} /> : null}
              {i === 3 ? <Press local={local} /> : null}
            </group>
          </group>
        );
      })}
      {f >= T.coin + 10 ? <Toy position={[TX[3] - 1.5, 0, 0.9]} rotY={0.5} mood="worry" /> : null}
    </>
  );
};

/* ---------------- 2D layer: labels, headline, captions ---------------- */
const Label: React.FC<{x: number; y: number; t: number; children: React.ReactNode; color?: string; size?: number}> = ({x, y, t, children, color = C.ink, size = 46}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${t})`, transformOrigin: 'bottom center', background: '#fff', borderRadius: 20, padding: '6px 24px', fontFamily: ROUND, fontWeight: 800, fontSize: size, color, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(80,40,10,0.25)'}}>
    {children}
  </div>
);

const LABELS = ['Not really paper', 'A life expectancy', 'Illegal to own', 'Cost 4× its value'];
const NOTES = ['75% cotton · 25% linen', 'worn bills get shredded', 'the $100,000 note', '1¢ cost 3.7¢ to make'];

const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const proj = useProject();
  const grow = interpolate(f, [10, 70], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const tag = spring({frame: f - 30, fps, config: {damping: 12}});
  const head = spring({frame: f - T.never, fps, config: {damping: 13}});
  const active = topicAt(f);
  const inA = f < T.weird;
  const a = proj(-2.3, 0.3 + 19.9 * 0.55 * 0.205 * grow + 0.4, 0);
  const b = proj(2.3, 0.3 + 15.2 * 0.55 * 0.205 * grow + 0.4, 0);
  return (
    <>
      {inA ? (
        <>
          <Label x={a.x} y={a.y} t={tag} color={C.greenD} size={52}>
            {(19.9 * grow).toFixed(1)}B × $100
          </Label>
          <Label x={b.x} y={b.y} t={tag} color="#6B7766" size={52}>
            {(15.2 * grow).toFixed(1)}B × $1
          </Label>
          <div style={{position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', transform: `translateY(${(1 - head) * -220}px)`, fontFamily: ROUND, fontWeight: 800, fontSize: 88, color: C.ink, textShadow: '0 6px 0 rgba(255,255,255,0.6)'}}>
            More <span style={{color: C.greenD}}>hundreds</span> than ones
          </div>
          <div style={{position: 'absolute', right: 50, bottom: 140, fontFamily: ROUND, fontWeight: 600, fontSize: 26, color: '#8A6A4A'}}>Source: Federal Reserve, end of 2025</div>
        </>
      ) : (
        <>
          {TX.map((x, i) => {
            const from = [T.paper, T.life, T.gold, T.coin][i];
            if (f < from + 8) return null;
            const p = proj(x, i === 2 ? 2.4 : 2.2, 0);
            const t = spring({frame: f - from - 8, fps, config: {damping: 12}});
            return (
              <Label key={i} x={p.x} y={p.y} t={t * (active === i ? 1 : 0.7)} size={active === i ? 48 : 40}>
                {LABELS[i]}
                {active === i ? <div style={{fontSize: 28, fontWeight: 600, color: '#8A6A4A', marginTop: -4}}>{NOTES[i]}</div> : null}
              </Label>
            );
          })}
          <div style={{position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', fontFamily: ROUND, fontWeight: 800, fontSize: 72, color: C.ink, opacity: interpolate(f, [T.weird + 10, T.weird + 24, T.paper, T.paper + 10], [0, 1, 1, 0], cl)}}>
            The weird stuff in your wallet
          </div>
        </>
      )}
    </>
  );
};

const Captions: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  return (
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(31,36,51,0.9)', borderRadius: 22, padding: '8px 30px', fontFamily: ROUND, fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'pre'}}>
        {page.tokens.map((t, i) => {
          const on = ms >= t.fromMs && ms < t.toMs;
          return (
            <span key={i} style={{color: on ? '#7EF0A6' : ms >= t.fromMs ? '#fff' : 'rgba(255,255,255,0.55)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StyleToy3D: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={width} height={height} shadows camera={{fov: FOV, near: 0.1, far: 200}} gl={{antialias: true}}>
        <World />
      </ThreeCanvas>
      <Overlay />
      <Captions />
      <SampleAudio
        sfx={[
          {at: 10, file: 'whoosh', volume: 0.25},
          {at: 30, file: 'pop', volume: 0.4},
          {at: T.again, file: 'pop', volume: 0.5},
          {at: T.weird, file: 'whoosh', volume: 0.35},
          {at: T.paper - 10, file: 'thud', volume: 0.35},
          {at: T.life - 10, file: 'thud', volume: 0.35},
          {at: T.gold - 10, file: 'thud', volume: 0.35},
          {at: T.coin - 10, file: 'thud', volume: 0.35},
        ]}
      />
    </AbsoluteFill>
  );
};
