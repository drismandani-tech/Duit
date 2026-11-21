import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadSlab} from '@remotion/google-fonts/AlfaSlabOne';
import {loadFont as loadBagel} from '@remotion/google-fonts/BagelFatOne';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadBlack} from '@remotion/google-fonts/ArchivoBlack';
import {SampleAudio, T, cl, lerp, roll, topicAt, useCaptionPage} from './common';

/**
 * "Halftone Dossier" sample: a retro printed case file. Cream paper, halftone dots in a few flat inks,
 * slab headlines with a misregistered shadow, rubber stamps that slam, exhibits read out one by one.
 * Style grammar inspired by the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar); all code here is original.
 */

const {fontFamily: SLAB} = loadSlab('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: FAT} = loadBagel('normal', {weights: ['400'], subsets: ['latin']});
const {fontFamily: MONO} = loadMono('normal', {weights: ['800'], subsets: ['latin']});
const {fontFamily: BLACK} = loadBlack('normal', {weights: ['400'], subsets: ['latin']});

const C = {
  paper: '#F4E7CB',
  ink: '#1D2747', // navy: outlines, body text, caption bar
  over: '#3E6BD6', // cobalt: misregistration shadows
  hi: '#FFC531', // yellow: keywords and numerals
  pink: '#F2557F',
  red: '#E0352B', // stamps only
  bill: '#8CC9A0', // local colour of the banknotes
  billD: '#3E8A5C',
};

const back = Easing.bezier(0.34, 1.7, 0.64, 1);

/* ---------- print layers ---------- */

/** One halftone screen drawn as a single path. density(x, y) -> 0..1 */
const Dots: React.FC<{w: number; h: number; step: number; angle: number; color: string; density: (x: number, y: number) => number; k?: number; style?: React.CSSProperties}> = ({w, h, step, angle, color, density, k = 0.68, style}) => {
  const d = useMemo(() => {
    const a = (angle * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const R = Math.hypot(w, h);
    let p = '';
    for (let u = -R; u < R; u += step) {
      for (let v = -R; v < R; v += step) {
        const x = w / 2 + u * cos - v * sin;
        const y = h / 2 + u * sin + v * cos;
        if (x < -step || y < -step || x > w + step || y > h + step) continue;
        const r = density(x, y) * step * k;
        if (r < 0.6) continue;
        p += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
      }
    }
    return p;
  }, [w, h, step, angle, density, k]);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'multiply', ...style}}>
      <path d={d} fill={color} />
    </svg>
  );
};

/** Warm paper with mottling, a fold and a vignette, multiplied over everything; plus dust specks every 2 frames. */
const Paper: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2);
  return (
    <>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
        <defs>
          <filter id="mottle">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="3" seed="4" />
            <feColorMatrix values="0 0 0 0 0.93  0 0 0 0 0.86  0 0 0 0 0.72  0 0 0 0.55 0" />
          </filter>
          <filter id="fiber">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="9" />
            <feColorMatrix values="0 0 0 0 0.8  0 0 0 0 0.72  0 0 0 0 0.6  0 0 0 0.22 0" />
          </filter>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%">
            <stop offset="60%" stopColor="#fff" />
            <stop offset="100%" stopColor="#C9B28C" />
          </radialGradient>
          <linearGradient id="fold" x1="0" x2="1">
            <stop offset="0.497" stopColor="#fff" />
            <stop offset="0.5" stopColor="#D9C6A2" />
            <stop offset="0.506" stopColor="#fff" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" filter="url(#mottle)" />
        <rect width="1920" height="1080" filter="url(#fiber)" />
        <rect width="1920" height="1080" fill="url(#vig)" />
        <rect width="1920" height="1080" fill="url(#fold)" />
      </svg>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        {new Array(160).fill(0).map((_, i) => (
          <circle
            key={i}
            cx={random(`x${seed}-${i}`) * 1920}
            cy={random(`y${seed}-${i}`) * 1080}
            r={0.8 + random(`r${seed}-${i}`) * 1.6}
            fill={i % 5 === 0 ? C.ink : C.paper}
            opacity={0.7}
          />
        ))}
      </svg>
    </>
  );
};

/* ---------- type ---------- */

/** Slab headline: each glyph drops in and squashes, with a misregistered cobalt shadow. */
const Headline: React.FC<{text: string; at: number; x: number; y: number; size: number; hiWords?: string[]}> = ({text, at, x, y, size, hiWords = []}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  let n = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: SLAB, fontSize: size, lineHeight: 1.02, whiteSpace: 'nowrap'}}>
      {words.map((w, wi) => (
        <span key={wi} style={{display: 'inline-block', marginRight: size * 0.28}}>
          {w.split('').map((ch, ci) => {
            const t = interpolate(f, [at + n * 1.6, at + n * 1.6 + 10], [0, 1], cl);
            n++;
            const drop = (1 - back(t)) * -70;
            const sq = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.18 : 1;
            const color = hiWords.includes(w) ? C.pink : C.ink;
            return (
              <span key={ci} style={{position: 'relative', display: 'inline-block', opacity: t > 0 ? 1 : 0, transform: `translateY(${drop}px) scale(${1 / sq}, ${sq})`, transformOrigin: 'bottom center'}}>
                <span style={{position: 'absolute', left: 8, top: 8, color: C.over, mixBlendMode: 'multiply'}}>{ch}</span>
                <span style={{position: 'relative', color}}>{ch}</span>
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

/** Big rounded numeral, filled flat and overprinted with a dot screen clipped to the glyph. */
const DotNumeral: React.FC<{text: string; x: number; y: number; size: number; fill: string; id: string}> = ({text, x, y, size, fill, id}) => (
  <svg width={size * text.length * 0.75} height={size * 1.1} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <defs>
      <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="8" cy="8" r="4.2" fill={C.pink} />
      </pattern>
    </defs>
    <text x="10" y={size * 0.9 + 10} fontFamily={FAT} fontSize={size} fill={C.over} style={{mixBlendMode: 'multiply'}}>
      {text}
    </text>
    <text x="0" y={size * 0.9} fontFamily={FAT} fontSize={size} fill={fill} stroke={C.ink} strokeWidth="7" paintOrder="stroke">
      {text}
    </text>
    <text x="0" y={size * 0.9} fontFamily={FAT} fontSize={size} fill={`url(#${id})`} style={{mixBlendMode: 'multiply'}}>
      {text}
    </text>
  </svg>
);

/** Rubber stamp that slams in: ~3 frames from 2.6x to 1x, then a small damped bounce. */
const Stamp: React.FC<{text: string; at: number; x: number; y: number; rot: number; size?: number}> = ({text, at, x, y, rot, size = 84}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  const s = t < 3 ? lerp(2.6, 1, t / 3) : 1 + Math.cos((t - 3) * 1.3) * Math.exp(-(t - 3) * 0.5) * 0.06;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: 0.93, filter: 'url(#rough)'}}>
      <div style={{border: `9px solid ${C.red}`, borderRadius: 22, padding: 8}}>
        <div style={{border: `4px solid ${C.red}`, borderRadius: 14, padding: '6px 30px', fontFamily: BLACK, fontSize: size, letterSpacing: 4, color: C.red, lineHeight: 1}}>{text}</div>
      </div>
    </div>
  );
};

/** Shake + paper flash on every stamp. */
const useShake = (hits: number[]) => {
  const f = useCurrentFrame();
  const hit = hits.find((h) => f >= h && f < h + 9);
  if (hit === undefined) return {x: 0, y: 0, flash: 0};
  const t = f - hit;
  const amp = 14 * Math.exp(-t * 0.45);
  return {x: Math.sin(t * 7.1) * amp, y: Math.cos(t * 5.3) * amp, flash: t < 2 ? 0.55 : 0};
};

/** Flat banknote with a face (original design). */
const Bill: React.FC<{value: string; x: number; y: number; w: number; mood: 'smug' | 'meh' | 'shock'; color?: string}> = ({value, x, y, w, mood, color = C.bill}) => {
  const f = useCurrentFrame();
  const h = w * 0.45;
  const blink = f % 80 < 3 ? 0.12 : 1;
  const breath = 1 + Math.sin(f / 14) * 0.015;
  const boil = Math.floor(f / 3);
  return (
    <svg width={w + 20} height={h + 20} viewBox={`-10 -10 ${w + 20} ${h + 20}`} style={{position: 'absolute', left: x, top: y, transform: `scale(${breath})`, filter: `url(#boil${boil % 3})`, overflow: 'visible'}}>
      <rect x="10" y="10" width={w} height={h} rx="14" fill={C.ink} />
      <rect x="0" y="0" width={w} height={h} rx="14" fill={color} stroke={C.ink} strokeWidth="7" />
      <rect x="18" y="18" width={w - 36} height={h - 36} rx="8" fill="none" stroke={C.billD} strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={w / 2} cy={h / 2} rx={h * 0.36} ry={h * 0.36} fill={C.paper} stroke={C.ink} strokeWidth="6" />
      <text x={w * 0.06} y={w * 0.13} fontFamily={FAT} fontSize={w * 0.085} fill={C.ink}>{value}</text>
      <text x={w * 0.94} y={h - w * 0.05} textAnchor="end" fontFamily={FAT} fontSize={w * 0.085} fill={C.ink}>{value}</text>
      {/* face */}
      {[w / 2 - h * 0.13, w / 2 + h * 0.13].map((ex, i) => (
        <g key={i}>
          <ellipse cx={ex} cy={h * 0.44} rx={mood === 'shock' ? 15 : 12} ry={(mood === 'shock' ? 19 : mood === 'smug' ? 6 : 14) * blink} fill={C.ink} />
          {mood !== 'smug' ? <circle cx={ex + 4} cy={h * 0.44 - 6} r="4" fill="#fff" /> : null}
        </g>
      ))}
      {mood === 'shock' ? (
        <ellipse cx={w / 2} cy={h * 0.64} rx="12" ry="16" fill={C.ink} />
      ) : mood === 'smug' ? (
        <path d={`M${w / 2 - 26} ${h * 0.6} Q${w / 2} ${h * 0.72} ${w / 2 + 30} ${h * 0.56}`} stroke={C.ink} strokeWidth="7" fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M${w / 2 - 22} ${h * 0.64} L${w / 2 + 22} ${h * 0.64}`} stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
      )}
    </svg>
  );
};

/* ---------- HUD and captions ---------- */

const Hud: React.FC<{chapter: string}> = ({chapter}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 46, display: 'flex', gap: 16, alignItems: 'center'}}>
        <div style={{background: C.ink, color: C.paper, fontFamily: MONO, fontWeight: 800, fontSize: 26, padding: '6px 16px', borderRadius: 10}}>CASE #001</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.ink}}>{chapter}</div>
      </div>
      <div style={{position: 'absolute', right: 70, top: 50, display: 'flex', gap: 12, alignItems: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.ink}}>
        <div style={{width: 20, height: 20, borderRadius: 10, background: f % 30 < 18 ? C.red : 'transparent', border: `3px solid ${C.red}`}} />
        REC · DATA: END OF 2025
      </div>
    </>
  );
};

const CaptionBar: React.FC = () => {
  const {page, ms} = useCaptionPage();
  if (!page) return null;
  const age = ms - page.startMs;
  const t = interpolate(age, [0, 220], [0, 1], {...cl, easing: back});
  return (
    <div style={{position: 'absolute', bottom: 46, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', transform: `translateY(${(1 - t) * 60}px) scale(${lerp(0.7, 1, t)})`}}>
        <div style={{position: 'absolute', inset: 0, transform: 'translate(9px, 9px)', background: C.over, borderRadius: 999, mixBlendMode: 'multiply'}} />
        <div style={{position: 'relative', background: C.ink, borderRadius: 999, padding: '12px 40px', fontFamily: BLACK, fontSize: 40, color: C.paper, whiteSpace: 'pre'}}>
          {page.tokens.map((tk, i) => {
            const on = ms >= tk.fromMs && ms < tk.toMs;
            return (
              <span key={i} style={{color: on ? C.hi : C.paper}}>
                {tk.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Dot-wipe transition: a coarse grid of circles grows to full cover, then shrinks (diagonal delay). */
const DotWipe: React.FC<{at: number; color: string}> = ({at, color}) => {
  const f = useCurrentFrame();
  const t = f - (at - 7);
  if (t < 0 || t > 16) return null;
  const step = 120;
  const cells: React.ReactNode[] = [];
  for (let gx = 0; gx <= 16; gx++) {
    for (let gy = 0; gy <= 9; gy++) {
      const delay = (gx + gy) * 0.22;
      const k = t - delay;
      const p = k < 7 ? interpolate(k, [0, 7], [0, 1], cl) : interpolate(k, [7, 13], [1, 0], cl);
      if (p <= 0) continue;
      cells.push(<circle key={`${gx}-${gy}`} cx={gx * step} cy={gy * step} r={p * step * 0.75} fill={color} />);
    }
  }
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      {cells}
    </svg>
  );
};

/* ---------- scenes ---------- */

const radial = (cx: number, cy: number, r: number) => (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - cx, y - cy) / r);

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const inA = interpolate(f, [16, 30], [0, 1], {...cl, easing: back});
  const inB = interpolate(f, [34, 48], [0, 1], {...cl, easing: back});
  const note = interpolate(f, [T.never + 6, T.never + 18], [0, 1], {...cl, easing: back});
  const haloA = useMemo(() => radial(500, 640, 520), []);
  const edge = useMemo(() => (x: number, y: number) => Math.max(0, 1 - Math.min(x, 1920 - x, y, 1080 - y) / 110) * 0.65, []);
  return (
    <AbsoluteFill>
      <Dots w={1920} h={1080} step={24} angle={15} color={C.hi} density={haloA} />
      <Dots w={1920} h={1080} step={22} angle={45} color={C.over} density={edge} k={0.6} />
      <Hud chapter="THE WALLET FILES" />
      <Headline text="MORE HUNDREDS" at={2} x={110} y={120} size={118} hiWords={['HUNDREDS']} />
      <Headline text="THAN ONES." at={20} x={110} y={245} size={118} />
      {/* Exhibit A */}
      <div style={{position: 'absolute', left: 120, top: 430, transform: `translateY(${(1 - inA) * 700}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.ink, marginBottom: 12}}>EXHIBIT A · $100 BILLS</div>
        <div style={{position: 'relative', width: 760, height: 330}}>
          <Bill value="$100" x={0} y={30} w={330} mood={f > T.again ? 'smug' : 'meh'} />
          <DotNumeral text={roll(f, 26, 80, 19.9)} x={370} y={0} size={160} fill={C.hi} id="numA" />
          <div style={{position: 'absolute', left: 380, top: 190, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink}}>BILLION</div>
        </div>
      </div>
      {/* Exhibit B */}
      <div style={{position: 'absolute', left: 1040, top: 430, transform: `translateY(${(1 - inB) * 700}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.ink, marginBottom: 12}}>EXHIBIT B · $1 BILLS</div>
        <div style={{position: 'relative', width: 760, height: 330}}>
          <Bill value="$1" x={0} y={30} w={330} mood={f > T.again ? 'shock' : 'meh'} color="#BFD3C0" />
          <DotNumeral text={roll(f, 44, 90, 15.2)} x={370} y={0} size={160} fill="#EFE3C6" id="numB" />
          <div style={{position: 'absolute', left: 380, top: 190, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink}}>BILLION</div>
        </div>
      </div>
      <Stamp text="CONFIRMED" at={T.again} x={560} y={800} rot={-7} size={70} />
      {/* sticky note */}
      {f >= T.never ? (
        <div style={{position: 'absolute', left: 1400, top: 160, transform: `rotate(5deg) scale(${note})`, width: 400, background: C.hi, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 ${C.over}`, padding: '20px 26px', fontFamily: SLAB, fontSize: 38, color: C.ink, lineHeight: 1.1}}>
          Last seen in YOUR wallet:
          <div style={{fontFamily: FAT, fontSize: 70, color: C.red}}>??? </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 1040, top: 880, fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink}}>SOURCE: FEDERAL RESERVE, NOTES IN CIRCULATION, END OF 2025</div>
    </AbsoluteFill>
  );
};

const EXHIBITS: {title: string; line: string; icon: (f: number) => React.ReactNode; stamp?: string}[] = [
  {
    title: 'NOT PAPER',
    line: '75% COTTON · 25% LINEN',
    icon: (f) => (
      <g>
        {new Array(5).fill(0).map((_, i) => (
          <path key={`h${i}`} d={`M20 ${40 + i * 28} Q100 ${30 + i * 28 + Math.sin(f / 6 + i) * 6} 180 ${40 + i * 28}`} stroke={C.ink} strokeWidth="9" fill="none" strokeLinecap="round" />
        ))}
        {new Array(5).fill(0).map((_, i) => (
          <path key={`v${i}`} d={`M${40 + i * 30} 26 V176`} stroke={C.paper} strokeWidth="6" fill="none" strokeLinecap="round" />
        ))}
      </g>
    ),
  },
  {
    title: 'IT EXPIRES',
    line: 'EVERY BILL HAS A LIFESPAN',
    icon: (f) => {
      const sand = (f % 90) / 90;
      return (
        <g>
          <path d="M50 20 H150 M50 180 H150" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
          <path d="M60 24 C60 80 100 90 100 100 C100 110 60 120 60 176 H140 C140 120 100 110 100 100 C100 90 140 80 140 24 Z" fill={C.paper} stroke={C.ink} strokeWidth="8" />
          <path d={`M${70 + sand * 25} ${40 + sand * 50} H${130 - sand * 25} L100 96 Z`} fill={C.pink} />
          <path d={`M${100 - 36 * sand} 172 H${100 + 36 * sand} L100 ${172 - 40 * sand} Z`} fill={C.pink} />
        </g>
      );
    },
  },
  {
    title: '$100,000 BILL',
    line: "YOU CAN'T OWN ONE",
    stamp: 'CLASSIFIED',
    icon: () => (
      <g>
        <rect x="16" y="50" width="168" height="96" rx="10" fill={C.hi} stroke={C.ink} strokeWidth="7" />
        <text x="100" y="112" textAnchor="middle" fontFamily={FAT} fontSize="34" fill={C.ink}>100,000</text>
      </g>
    ),
  },
  {
    title: 'THE PENNY',
    line: 'COST 3.7¢ TO MAKE 1¢',
    stamp: 'STOPPED',
    icon: (f) => (
      <g transform={`rotate(${Math.sin(f / 10) * 8} 100 100)`}>
        <circle cx="100" cy="100" r="74" fill="#D9844E" stroke={C.ink} strokeWidth="8" />
        <circle cx="100" cy="100" r="56" fill="none" stroke={C.ink} strokeWidth="4" strokeDasharray="4 8" />
        <text x="100" y="124" textAnchor="middle" fontFamily={FAT} fontSize="66" fill={C.ink}>1¢</text>
      </g>
    ),
  },
];
const STARTS = [T.paper, T.life, T.gold, T.coin];

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const active = topicAt(f);
  const rays = useMemo(() => radial(960, 560, 900), []);
  return (
    <AbsoluteFill>
      <Dots w={1920} h={1080} step={26} angle={30} color="#F7B9C9" density={rays} k={0.55} />
      <Hud chapter="EVEN WEIRDER EVIDENCE" />
      <Headline text="WHAT ELSE IS" at={T.weird + 4} x={110} y={110} size={104} />
      <Headline text="IN THE WALLET?" at={T.weird + 18} x={110} y={220} size={104} hiWords={['WALLET?']} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - interpolate(f, [T.weird + 30, T.weird + 44], [0, 1], {...cl, easing: back})) * -500}px) rotate(-6deg)`, transformOrigin: '1600px 200px'}}>
        <Bill value="$1" x={1420} y={90} w={340} mood={f > T.gold ? 'shock' : 'meh'} color="#BFD3C0" />
        <div style={{position: 'absolute', left: 1400, top: 270, width: 380, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>KEY WITNESS: MR. ONE</div>
      </div>
      {EXHIBITS.map((ex, i) => {
        if (f < STARTS[i]) return null;
        const t = interpolate(f, [STARTS[i], STARTS[i] + 13], [0, 1], {...cl, easing: back});
        const on = active === i;
        const x = 110 + i * 435;
        const sc = on ? 1.04 : 0.96;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 400, width: 400, transform: `translateY(${(1 - t) * 800}px) rotate(${(i % 2 ? 1.5 : -1.5)}deg) scale(${sc})`}}>
            <div style={{position: 'absolute', inset: 0, transform: 'translate(12px, 12px)', background: on ? C.over : C.ink, borderRadius: 18, mixBlendMode: 'multiply'}} />
            <div style={{position: 'relative', background: on ? '#FFF6DE' : '#EADBB9', border: `7px solid ${C.ink}`, borderRadius: 18, padding: '18px 22px 24px'}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>EXHIBIT {i + 1}</div>
              <svg width="200" height="200" viewBox="0 0 200 200" style={{display: 'block', margin: '8px auto'}}>
                {ex.icon(f)}
              </svg>
              <div style={{fontFamily: SLAB, fontSize: 40, color: C.ink, textAlign: 'center'}}>{ex.title}</div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink, textAlign: 'center', marginTop: 8}}>{ex.line}</div>
            </div>
            {ex.stamp ? <Stamp text={ex.stamp} at={STARTS[i] + 40} x={200} y={60} rot={i === 2 ? -10 : 8} size={46} /> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const StyleDossier: React.FC = () => {
  const f = useCurrentFrame();
  const hits = [T.again, T.gold + 40, T.coin + 40];
  const sh = useShake(hits);
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        </filter>
        {[0, 1, 2].map((s) => (
          <filter key={s} id={`boil${s}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed={s * 7 + 1} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        ))}
      </svg>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
        {f < T.weird ? <SceneA /> : <SceneB />}
      </AbsoluteFill>
      <CaptionBar />
      <DotWipe at={T.weird} color={C.pink} />
      <Paper />
      <AbsoluteFill style={{background: '#FFF8E8', opacity: sh.flash}} />
      <SampleAudio
        sfx={[
          {at: 4, file: 'archive/typing', volume: 0.25},
          {at: 18, file: 'archive/whoosh', volume: 0.3},
          {at: 36, file: 'archive/whoosh', volume: 0.3},
          {at: T.again, file: 'archive/stamp', volume: 0.6},
          {at: T.never + 6, file: 'archive/paper', volume: 0.4},
          {at: T.weird - 6, file: 'archive/whoosh', volume: 0.4},
          {at: T.paper, file: 'archive/paper', volume: 0.35},
          {at: T.life, file: 'archive/paper', volume: 0.35},
          {at: T.gold, file: 'archive/paper', volume: 0.35},
          {at: T.gold + 40, file: 'archive/stamp', volume: 0.55},
          {at: T.coin, file: 'archive/paper', volume: 0.35},
          {at: T.coin + 40, file: 'archive/stamp', volume: 0.55},
        ]}
      />
    </AbsoluteFill>
  );
};
