import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {Bill3D, BillFace} from '../Bill3D';
import {Camera, clamp, Headline, Label, Layer, lerp, Num, Panel, Source, useT} from '../core';
import {Flash} from '../frame';
import {MONO, P, SANS, SERIF} from '../theme';
import type {BeatProps} from './hook';

/** Dot globe: points on a sphere, rotating, with a highlighted "home" region. */
const DotGlobe: React.FC<{r: number; spin: number; homeGlow: number; arcs: number}> = ({r, spin, homeGlow, arcs}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const out: {lat: number; lon: number}[] = [];
    const n = 900;
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const lat = Math.asin(y);
      const lon = (i * Math.PI * (3 - Math.sqrt(5))) % (Math.PI * 2);
      out.push({lat, lon});
    }
    return out;
  }, []);
  // "home" = a patch around lat 38N, lon -98 (roughly the middle of the U.S.)
  const homeLat = (38 * Math.PI) / 180;
  const homeLon = (-98 * Math.PI) / 180;
  const tilt = 0.35;
  const project = (lat: number, lon: number) => {
    const l = lon + spin;
    let x = Math.cos(lat) * Math.sin(l);
    let y = -Math.sin(lat);
    let z = Math.cos(lat) * Math.cos(l);
    const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
    return {x: x * r, y: y2 * r, z: z2};
  };
  const home = project(homeLat, homeLon);
  const targets = [
    [51, 0],
    [48, 2],
    [55, 37],
    [-23, -46],
    [6, 3],
    [25, 55],
    [-34, 18],
    [19, 72],
    [35, 139],
    [-33, 151],
  ];
  return (
    <svg width={r * 2 + 200} height={r * 2 + 200} viewBox={`${-r - 100} ${-r - 100} ${r * 2 + 200} ${r * 2 + 200}`} style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="globeShade" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor={P.blue} stopOpacity="0.18" />
          <stop offset="1" stopColor={P.blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={0} cy={0} r={r} fill="url(#globeShade)" stroke="rgba(255,255,255,0.08)" strokeWidth={1.5} />
      {pts.map((p, i) => {
        const q = project(p.lat, p.lon);
        if (q.z < -0.05) return null;
        const dLat = p.lat - homeLat;
        const dLon = Math.atan2(Math.sin(p.lon - homeLon), Math.cos(p.lon - homeLon));
        const isHome = Math.abs(dLat) < 0.28 && Math.abs(dLon) < 0.5;
        return (
          <circle
            key={i}
            cx={q.x}
            cy={q.y}
            r={lerp(1.2, 3.4, q.z)}
            fill={isHome ? P.green : P.paper}
            opacity={isHome ? lerp(0.3, 1, homeGlow) * lerp(0.4, 1, q.z) : lerp(0.08, 0.5, q.z)}
          />
        );
      })}
      {home.z > 0
        ? targets.slice(0, Math.round(arcs * targets.length)).map(([la, lo], i) => {
            const t = project((la * Math.PI) / 180, (lo * Math.PI) / 180);
            const mx = (home.x + t.x) / 2;
            const my = (home.y + t.y) / 2 - r * 0.45;
            const prog = ((f + i * 9) % 50) / 50;
            const bx = (1 - prog) ** 2 * home.x + 2 * (1 - prog) * prog * mx + prog ** 2 * t.x;
            const by = (1 - prog) ** 2 * home.y + 2 * (1 - prog) * prog * my + prog ** 2 * t.y;
            return (
              <g key={i} opacity={t.z > -0.2 ? 1 : 0.25}>
                <path d={`M${home.x} ${home.y} Q${mx} ${my} ${t.x} ${t.y}`} fill="none" stroke={P.green} strokeWidth={2} strokeOpacity={0.55} />
                <text x={bx} y={by} fontFamily={SERIF} fontStyle="italic" fontSize={30} fill={P.gold} textAnchor="middle" opacity={Math.sin(prog * Math.PI)}>
                  $
                </text>
              </g>
            );
          })
        : null}
      <circle cx={home.x} cy={home.y} r={10 + homeGlow * 8} fill="none" stroke={P.green} strokeWidth={3} opacity={home.z > 0 ? homeGlow : 0} />
    </svg>
  );
};

/** Between half and two thirds of U.S. cash (by value) is held abroad. */
export const PC2a: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const glow = useT(4, 30);
  const arcs = useT(Math.round(d * 0.15), Math.round(d * 0.5));
  const bar = useT(Math.round(d * 0.45), Math.round(d * 0.75));
  const spin = 1.9 - f * 0.004;
  return (
    <>
      <Camera d={d} push={110}>
        <Layer x={-380} y={-20}>
          <DotGlobe r={330} spin={spin} homeGlow={glow} arcs={arcs} />
        </Layer>
      </Camera>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 1000, top: 250, width: 800}}>
          <Label delay={6} color={P.green}>
            The twist
          </Label>
          <Headline text="Most of it *isn't* here." delay={10} size={90} align="left" />
          <div style={{marginTop: 60, opacity: bar}}>
            <Label rule={false} size={20}>
              Share of U.S. cash value held abroad (estimate)
            </Label>
            <div style={{position: 'relative', height: 64, marginTop: 18, borderRadius: 12, background: 'rgba(255,255,255,0.07)', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 * bar}%`, background: `linear-gradient(90deg, ${P.greenDeep}, ${P.green})`}} />
              <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: `${16.7 * bar}%`, background: `repeating-linear-gradient(45deg, ${P.green}88 0 10px, ${P.green}33 10px 20px)`}} />
            </div>
            <div style={{position: 'relative', height: 70}}>
              {[
                ['1/2', 50],
                ['2/3', 66.7],
              ].map(([t, x]) => (
                <div key={t as string} style={{position: 'absolute', left: `${x}%`, top: 10, transform: 'translateX(-50%)', textAlign: 'center'}}>
                  <div style={{width: 2, height: 14, background: P.paper, margin: '0 auto 6px'}} />
                  <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: P.paper}}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <Source>uscurrency.gov (Federal Reserve)</Source>
    </>
  );
};

/** At least half: a tilted 3D gauge. */
export const PC2b: React.FC<BeatProps> = ({d}) => {
  const p = useT(6, Math.round(d * 0.55), 'inOut');
  const R = 230;
  const C = 2 * Math.PI * R;
  return (
    <>
      <Camera d={d} push={100}>
        <Layer x={-430} z={0}>
          <div style={{transform: 'rotateX(28deg) rotateY(18deg)', transformStyle: 'preserve-3d'}}>
            <svg width={560} height={560} viewBox="0 0 560 560">
              <circle cx={280} cy={280} r={R} stroke="rgba(255,255,255,0.08)" strokeWidth={56} fill="none" />
              <circle cx={280} cy={280} r={R} stroke={P.green} strokeWidth={56} fill="none" strokeDasharray={`${C * 0.5 * p} ${C}`} transform="rotate(-90 280 280)" style={{filter: `drop-shadow(0 0 18px ${P.green})`}} />
              <circle cx={280} cy={280} r={R} stroke={P.green} strokeOpacity={0.35} strokeWidth={56} fill="none" strokeDasharray={`0 ${C * 0.5} ${C * 0.167 * p} ${C}`} transform="rotate(-90 280 280)" />
              {new Array(60).fill(0).map((_, i) => (
                <line key={i} x1={280} y1={280 - R - 44} x2={280} y2={280 - R - (i % 5 === 0 ? 60 : 52)} stroke="rgba(255,255,255,0.3)" strokeWidth={2} transform={`rotate(${i * 6} 280 280)`} />
              ))}
            </svg>
          </div>
        </Layer>
        <Layer x={-430} z={80}>
          <Num to={50} start={6} end={Math.round(d * 0.55)} suffix="%+" size={140} color={P.paper} />
        </Layer>
      </Camera>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 980, top: 300, width: 820}}>
          <Headline text="At least *half*" delay={8} size={120} align="left" />
          <Headline text="of America's cash isn't even in America." delay={16} size={60} color={P.dim} align="left" weight={800} />
          <div style={{marginTop: 30}}>
            <Label delay={Math.round(d * 0.5)} size={20}>
              By value · estimate
            </Label>
          </div>
        </div>
      </AbsoluteFill>
    </>
  );
};

/** Same space, 100x the value: two identical stacks of 1,000 bills. */
export const PC2c: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const grow = useT(6, Math.round(d * 0.35));
  const reveal = useT(Math.round(d * 0.4), Math.round(d * 0.55));
  const stack = (value: string, x: number, id: string, tone: 'green' | 'gold') => (
    <Layer x={x} y={120}>
      {new Array(14).fill(0).map((_, i) => (
        <Bill3D key={i} value={value} id={`${id}${i}`} w={400} rx={70} rz={-16} y={-i * 15 * grow} float={false} shine={i === 13} tone={tone} opacity={i < Math.ceil(14 * grow) ? 1 : 0} />
      ))}
    </Layer>
  );
  return (
    <>
      <Camera d={d} push={110}>
        {stack('1', -420, 'c1', 'green')}
        {stack('100', 420, 'c100', 'green')}
        <Layer y={-30} z={60}>
          <div style={{opacity: reveal, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{width: 2, height: 230 * reveal, background: P.faint}} />
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: '0.2em', color: P.dim}}>SAME SIZE</div>
          </div>
        </Layer>
      </Camera>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 230, top: 170}}>
          <Label delay={6}>1,000 × $1</Label>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 110, letterSpacing: '-0.045em', color: P.paper, opacity: reveal}}>$1,000</div>
        </div>
        <div style={{position: 'absolute', right: 230, top: 170, textAlign: 'right'}}>
          <Label delay={10} color={P.gold} style={{justifyContent: 'flex-end'}}>
            1,000 × $100
          </Label>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 110, letterSpacing: '-0.045em', color: P.gold, opacity: reveal}}>$100,000</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 170, display: 'flex', justifyContent: 'center'}}>
          <Headline text="Small space, *100×* the value." delay={Math.round(d * 0.6)} size={70} accent={P.gold} />
        </div>
      </AbsoluteFill>
      <Flash at={Math.round(d * 0.42)} color="#FFE7B0" />
      <div style={{opacity: f < 0 ? 1 : 0}} />
    </>
  );
};

/** The $1 commutes all day; the $100 is the retired uncle in a vault. */
export const PC2d: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const second = Math.round(d * 0.42);
  const t = (f % 90) / 90;
  // the $1 travels along a looping path of "hands"
  const path = (u: number) => ({x: Math.sin(u * Math.PI * 2) * 220, y: Math.sin(u * Math.PI * 4) * 70});
  const pt = path(t);
  const door = useT(second + 6, second + 40, 'inOut');
  return (
    <>
      <Camera d={d} push={80}>
        <Layer x={-460}>
          <Panel accent={P.paper} style={{width: 760, height: 600, padding: 0}} delay={2}>
            <div style={{position: 'absolute', left: 40, top: 34}}>
              <Label rule={false}>The $1 bill</Label>
            </div>
            <svg width={760} height={600} style={{position: 'absolute', inset: 0}}>
              <path
                d={new Array(61)
                  .fill(0)
                  .map((_, i) => {
                    const q = path(i / 60);
                    return `${i === 0 ? 'M' : 'L'}${380 + q.x} ${280 + q.y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth={3}
                strokeDasharray="4 10"
              />
              {[0.1, 0.35, 0.6, 0.85].map((u) => {
                const q = path(u);
                return <circle key={u} cx={380 + q.x} cy={280 + q.y} r={10} fill={P.faint} />;
              })}
            </svg>
            <div style={{position: 'absolute', left: 380 + pt.x - 110, top: 280 + pt.y - 48, width: 220, height: 96, transform: `rotate(${Math.cos(t * Math.PI * 2) * 18}deg)`}}>
              <BillFace value="1" id="commute" />
            </div>
            <div style={{position: 'absolute', left: 40, bottom: 40}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: '-0.04em', color: P.paper}}>Works 9 to 5</div>
              <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 38, color: P.dim}}>hand to hand, all day</div>
            </div>
          </Panel>
        </Layer>
        <Layer x={460}>
          <Panel accent={P.gold} style={{width: 760, height: 600, padding: 0}} delay={second}>
            <div style={{position: 'absolute', left: 40, top: 34}}>
              <Label rule={false} color={P.gold}>
                The $100 bill
              </Label>
            </div>
            {/* vault */}
            <div style={{position: 'absolute', left: 230, top: 90, width: 300, height: 300, perspective: 900}}>
              <div style={{position: 'absolute', inset: 30, borderRadius: 300, background: '#05060A', boxShadow: 'inset 0 0 40px #000'}}>
                <div style={{position: 'absolute', left: 30, top: 95, width: 180, height: 78}}>
                  <BillFace value="100" id="resting" />
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 300,
                  background: `radial-gradient(circle at 40% 35%, #6B6F7A, #2A2D35 70%)`,
                  boxShadow: `inset 0 0 0 10px #1A1C22, inset 0 0 0 14px ${P.gold}55, 0 20px 50px rgba(0,0,0,0.6)`,
                  transformOrigin: 'right center',
                  transform: `rotateY(${-door * 95}deg)`,
                }}
              >
                {new Array(6).fill(0).map((_, i) => (
                  <div key={i} style={{position: 'absolute', left: 145, top: 40, width: 10, height: 110, background: '#8A8F9C', borderRadius: 6, transformOrigin: '5px 110px', transform: `rotate(${i * 60 + f * 0.5}deg)`}} />
                ))}
                <div style={{position: 'absolute', left: 120, top: 120, width: 60, height: 60, borderRadius: 60, background: '#B9BECA'}} />
              </div>
            </div>
            <div style={{position: 'absolute', left: 40, bottom: 40}}>
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: '-0.04em', color: P.gold}}>The retired uncle</div>
              <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 38, color: P.dim}}>lives in a safe, never leaves</div>
            </div>
          </Panel>
        </Layer>
      </Camera>
    </>
  );
};

/** Macro push into a bill: a lens reveals the fibres inside. */
export const PC2e: React.FC<BeatProps> = ({d}) => {
  const f = useCurrentFrame();
  const lens = useT(Math.round(d * 0.3), Math.round(d * 0.6), 'inOut');
  const lx = lerp(-200, 120, lens);
  const ly = lerp(80, -10, lens);
  const fibers = useMemo(() => new Array(40).fill(0).map((_, i) => ({y: random(`fy${i}`) * 300, c: random(`fc${i}`), a: random(`fa${i}`) * 6})), []);
  return (
    <>
      <Camera d={d} push={260}>
        <Layer z={-100}>
          <div style={{position: 'relative', width: 1100, height: 466}}>
            <BillFace value="100" id="macro" />
            <div
              style={{
                position: 'absolute',
                left: 550 + lx - 160,
                top: 233 + ly - 160,
                width: 320,
                height: 320,
                borderRadius: 320,
                overflow: 'hidden',
                opacity: lens,
                boxShadow: `0 0 0 10px ${P.paper}, 0 0 0 12px rgba(0,0,0,0.4), 0 30px 60px rgba(0,0,0,0.6)`,
                background: '#E7E2D2',
              }}
            >
              <svg width={320} height={320} viewBox="0 0 320 320">
                {fibers.map((fb, i) => (
                  <path
                    key={i}
                    d={`M-20 ${fb.y} C 80 ${fb.y - 40 + Math.sin(f / 15 + fb.a) * 20}, 220 ${fb.y + 40}, 340 ${fb.y + Math.cos(fb.a) * 30}`}
                    stroke={fb.c < 0.06 ? P.red : fb.c < 0.12 ? P.blue : fb.c < 0.5 ? '#CFC6AE' : '#F8F4EA'}
                    strokeWidth={fb.c < 0.12 ? 3 : 5}
                    fill="none"
                    opacity={0.9}
                  />
                ))}
              </svg>
            </div>
          </div>
        </Layer>
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 110}}>
        <Label delay={4} color={P.gold}>
          Remember that. It matters.
        </Label>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 190}}>
        <Headline text="What is a bill actually *made of?*" delay={Math.round(d * 0.45)} size={84} accent={P.copper} />
      </AbsoluteFill>
    </>
  );
};
