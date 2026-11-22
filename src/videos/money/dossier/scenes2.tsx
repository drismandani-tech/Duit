/* Dossier scenes: chapter 3 (not paper) and chapter 4 (life expectancy). */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {useCue} from '../archive/kit';
import {Bar, Bill, C, Card, Circle, DotNumeral, FAT, Ground, HAND, Headline, MONO, Mono, Pop, SLAB, Shake, Sfx, Source, Stamp, Sticky, Tick, cl, lerp, out, pin, roll} from './kit';
import {Hourglass, SP} from './scenes1';

/* ===================== CHAPTER 3 ===================== */

export const C3a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const not = useCue("it's not paper", 0.55);
  return (
    <Shake hits={[not]}>
      <Ground glow={C.blush} r={800} />
      <Headline text="PAPER MONEY" at={0} x={0} y={380} size={170} center />
      {f >= not ? (
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <path d="M330 470 L1590 520" stroke={C.red} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pin(f, not, 8, out)} />
        </svg>
      ) : null}
      <Stamp text="NOT PAPER" at={not + 4} x={960} y={720} rot={-6} size={96} />
    </Shake>
  );
};

export const C3b: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const pct = useCue('75 percent cotton', 0.15);
  const jeans = useCue('your dollar has more', 0.45);
  const fibers = useCue('tiny red and blue', 0.8);
  const grow = pin(f, pct + 4, 30, out);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1400} cy={700} r={650} />
      <Headline text="LAB REPORT" at={0} x={110} y={110} size={96} />
      <Mono text="SAMPLE: ONE (1) U.S. BANKNOTE" at={10} x={114} y={225} size={26} />
      {/* composition bar */}
      <div style={{position: 'absolute', left: 110, top: 300, width: 1700, height: 150, display: 'flex', border: `8px solid ${C.ink}`, borderRadius: 16, overflow: 'hidden', boxShadow: `12px 12px 0 ${C.over}`}}>
        <div style={{width: `${75 * grow}%`, background: C.card, display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: FAT, fontSize: 72, color: C.ink, whiteSpace: 'nowrap', borderRight: `8px solid ${C.ink}`}}>{grow > 0.5 ? '75% COTTON' : ''}</div>
        <div style={{width: `${25 * grow}%`, background: C.manila, display: 'flex', alignItems: 'center', paddingLeft: 26, fontFamily: FAT, fontSize: 60, color: C.ink, whiteSpace: 'nowrap'}}>{grow > 0.8 ? '25% LINEN' : ''}</div>
      </div>
      <Card x={110} y={540} w={520} at={jeans} label="CLOSER RELATIVE">
        <svg width="460" height="220" viewBox="0 0 460 220">
          {/* jeans pocket */}
          <path d="M40 20 H220 V140 Q130 210 40 140 Z" fill="#6F8FD0" stroke={C.ink} strokeWidth={7} />
          <path d="M60 40 H200 M60 40 V120" stroke={C.hi} strokeWidth={4} strokeDasharray="10 8" fill="none" />
          <text x={330} y={130} textAnchor="middle" fontFamily={SLAB} fontSize={54} fill={C.ink}>jeans</text>
        </svg>
      </Card>
      <Card x={680} y={560} w={480} at={jeans + 18} on={false} label="NOT RELATED">
        <svg width="420" height="200" viewBox="0 0 420 200">
          <rect x={30} y={20} width={150} height={170} fill={C.paper} stroke={C.ink} strokeWidth={7} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M50 ${60 + i * 26} H160`} stroke={C.over} strokeWidth={3} />
          ))}
          <text x={300} y={120} textAnchor="middle" fontFamily={SLAB} fontSize={46} fill={C.ink}>notebook</text>
        </svg>
      </Card>
      {f > jeans + 30 ? <Tick x={540} y={560} at={jeans + 12} size={70} /> : null}
      {f > jeans + 30 ? (
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <path d="M1060 590 L1130 660 M1130 590 L1060 660" stroke={C.red} strokeWidth={12} strokeLinecap="round" />
        </svg>
      ) : null}
      <Card x={1220} y={530} w={590} at={fibers} label="UNDER THE LOUPE">
        <svg width="540" height="230" viewBox="0 0 540 230">
          <circle cx={270} cy={115} r={105} fill={C.card} stroke={C.ink} strokeWidth={8} />
          {new Array(14).fill(0).map((_, i) => {
            const a = (i * 137) % 360;
            const x = 270 + Math.cos(a) * ((i * 23) % 70);
            const y = 115 + Math.sin(a) * ((i * 31) % 70);
            const t = pin(f, fibers + i * 2, 8, out);
            return <path key={i} d={`M${x - 16} ${y} q8 ${-12} 16 0 t16 0`} stroke={i % 2 ? C.red : C.over} strokeWidth={5} fill="none" strokeLinecap="round" opacity={t} />;
          })}
        </svg>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink, textAlign: 'center'}}>RED + BLUE SECURITY FIBERS</div>
      </Card>
      <Source text="BUREAU OF ENGRAVING AND PRINTING" x={114} y={862} at={30} />
    </AbsoluteFill>
  );
};

export const C3c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const fold = useCue('fold it back and forth', 0.3);
  const four = useCue('four thousand times', 0.45);
  const please = useCue('please do not', 0.75);
  const n = Math.round(interpolate(f, [fold, four + 30], [0, 4000], {...cl, easing: (x) => x * x}));
  const flap = Math.sin(f * 0.9) * (f > fold && f < four + 30 ? 1 : 0);
  return (
    <Shake hits={[please + 6]}>
      <Ground glow={C.hi} cx={600} cy={560} r={650} />
      <Headline text="THE TEAR TEST" at={0} x={110} y={110} size={100} />
      <div style={{position: 'absolute', left: 260, top: 380, width: 600, height: 300, perspective: 1600}}>
        <Bill value="$1" x={0} y={0} w={300} mood={f > four ? 'shock' : 'meh'} color={C.one} style={{clipPath: 'inset(0 0 0 0)'}} />
        <div style={{position: 'absolute', left: 300, top: 0, width: 300, height: 135, transformOrigin: 'left center', transform: `rotateY(${flap * 170}deg)`}}>
          <svg width="300" height="135" viewBox="0 0 300 135">
            <rect x={0} y={0} width={300} height={135} rx={14} fill={C.one} stroke={C.ink} strokeWidth={7} />
            <rect x={14} y={14} width={272} height={107} rx={8} fill="none" stroke={C.billD} strokeWidth={4} strokeDasharray="3 9" />
          </svg>
        </div>
      </div>
      <Card x={1060} y={300} w={720} at={fold - 10} label="FOLDS UNTIL IT TEARS">
        <DotNumeral text={n.toLocaleString('en-US')} x={0} y={0} size={170} id="c3c" />
        <div style={{height: 200}} />
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.ink}}>ABOUT 4,000 TIMES · BACK AND FORTH</div>
      </Card>
      <Stamp text="DO NOT TRY WITH A $100" at={please + 6} x={960} y={820} rot={-4} size={52} />
      <Sfx at={fold} file="paper" volume={0.3} />
    </Shake>
  );
};

/** Balance scale with two pans. tilt: -1..1 */
const Scale: React.FC<{tilt: number; left: React.ReactNode; right: React.ReactNode}> = ({tilt, left, right}) => {
  const a = tilt * 0;
  return (
    <div style={{position: 'absolute', left: 360, top: 330, width: 1200, height: 560}}>
      <svg width="1200" height="560" style={{position: 'absolute', inset: 0}}>
        <path d="M600 80 V500 M480 520 H720" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <g transform={`rotate(${a} 600 90)`}>
          <path d="M140 90 H1060" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
          <path d="M160 90 L80 300 M160 90 L240 300 M1040 90 L960 300 M1040 90 L1120 300" stroke={C.ink} strokeWidth={5} />
          <path d="M50 300 H270 Q160 360 50 300 Z M930 300 H1150 Q1040 360 930 300 Z" fill={C.hi} stroke={C.ink} strokeWidth={8} />
        </g>
        <circle cx={600} cy={90} r={22} fill={C.red} stroke={C.ink} strokeWidth={6} />
      </svg>
      <div style={{position: 'absolute', left: 30, top: 60, width: 260}}>{left}</div>
      <div style={{position: 'absolute', left: 910, top: 60, width: 260}}>{right}</div>
    </div>
  );
};

const Brick: React.FC<{color: string; label: string; at: number}> = ({color, label, at}) => {
  const f = useCurrentFrame();
  const t = pin(f, at, 14);
  return (
    <div style={{transform: `translateY(${(1 - t) * -600}px)`, opacity: t > 0 ? 1 : 0}}>
      <div style={{height: 160, marginTop: 70, whiteSpace: 'nowrap', fontSize: 38, borderRadius: 10, background: color, border: `6px solid ${C.ink}`, boxShadow: `0 -12px 0 ${C.billD}, 0 -24px 0 ${color}, 0 -36px 0 ${C.billD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FAT, color: C.ink}}>{label}</div>
    </div>
  );
};

export const C3d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const gram = useCue('about one gram', 0.12);
  const lb = useCue('454 bills make', 0.35);
  const ones = useCue('a pound of ones', 0.5);
  const hunds = useCue('a pound of hundreds', 0.65);
  const gym = useCue('same workout', 0.85);
  return (
    <Shake hits={[hunds + 20]}>
      <Ground glow={C.blush} cx={960} cy={720} r={900} />
      <Headline text="EVERY BILL ≈ 1 GRAM" at={gram} x={110} y={110} size={86} />
      <Mono text="NO MATTER WHAT NUMBER IS PRINTED ON IT" at={gram + 20} x={114} y={220} size={26} />
      <Pop x={960} y={300} at={lb}>
        <div style={{fontFamily: SLAB, fontSize: 48, color: C.ink, whiteSpace: 'nowrap', background: C.card, border: `6px solid ${C.ink}`, padding: '6px 26px', boxShadow: `8px 8px 0 ${C.over}`}}>454 bills = 1 pound</div>
      </Pop>
      <Scale
        tilt={0}
        left={
          <>
            <Brick color={C.one} label="$1 × 454" at={ones} />
            {f > ones + 10 ? <div style={{fontFamily: FAT, fontSize: 64, color: C.ink, textAlign: 'center', marginTop: 260}}>${roll(f, ones + 10, 30, 454, 0)}</div> : null}
          </>
        }
        right={
          <>
            <Brick color={C.bill} label="$100 × 454" at={hunds} />
            {f > hunds + 10 ? <div style={{fontFamily: FAT, fontSize: 64, color: C.red, textAlign: 'center', marginTop: 260, whiteSpace: 'nowrap', marginLeft: -60, width: 380}}>${roll(f, hunds + 10, 40, 45400, 0)}</div> : null}
          </>
        }
      />
      <Sticky x={1480} y={110} at={gym} w={360} rot={6}>
        Same workout.
        <div style={{color: C.red}}>Very different gym bag.</div>
      </Sticky>
    </Shake>
  );
};

export const C3e: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const mile = useCue('one mile high', 0.15);
  const every = useCue('if you stacked every', 0.4);
  const iss = useCue('international space station', 0.65);
  const past = useCue('blow right past', 0.88);
  // vertical ruler: 0..1,100 miles mapped to 860..170
  const Y = (mi: number) => 860 - (mi / 1100) * 690;
  const towerT = interpolate(f, [every, iss - 10], [0, 1], {...cl, easing: out});
  const towerTop = Y(1000 * towerT + (towerT > 0.98 ? 60 : 0));
  return (
    <Shake hits={[past]}>
      <Ground glow={C.hi} cx={1300} cy={400} r={700} tone="#EFE2C6" />
      <Headline text="STACK THEM UP" at={0} x={110} y={110} size={96} />
      <Card x={110} y={280} w={560} at={mile} label="1 MILE OF BILLS">
        <DotNumeral text="14.5M+" x={0} y={0} size={120} id="c3e" />
        <div style={{height: 136}} />
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>MORE THAN 14.5 MILLION NOTES</div>
      </Card>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <path d={`M1000 ${Y(0)} V${Y(1100)}`} stroke={C.ink} strokeWidth={6} />
        {[0, 250, 500, 750, 1000].map((m) => (
          <g key={m}>
            <path d={`M985 ${Y(m)} H1015`} stroke={C.ink} strokeWidth={5} />
            <text x={970} y={Y(m) + 9} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.ink}>{m} mi</text>
          </g>
        ))}
        {/* tower of hundreds */}
        <rect x={1150} y={towerTop} width={150} height={Y(0) - towerTop} fill={C.bill} stroke={C.ink} strokeWidth={7} />
        {new Array(30).fill(0).map((_, i) => {
          const y = Y(0) - i * 23;
          return y > towerTop ? <path key={i} d={`M1150 ${y} H1300`} stroke={C.billD} strokeWidth={3} /> : null;
        })}
        {/* ISS orbit line */}
        {f > iss ? (
          <g opacity={pin(f, iss, 10)}>
            <path d={`M1040 ${Y(250)} H1820`} stroke={C.over} strokeWidth={5} strokeDasharray="16 12" />
            <rect x={1500} y={Y(250) - 26} width={90} height={52} fill={C.card} stroke={C.ink} strokeWidth={5} />
            <rect x={1440} y={Y(250) - 14} width={60} height={28} fill={C.over} stroke={C.ink} strokeWidth={4} />
            <rect x={1590} y={Y(250) - 14} width={60} height={28} fill={C.over} stroke={C.ink} strokeWidth={4} />
            <text x={1545} y={Y(250) + 66} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.ink}>SPACE STATION · ~250 MI</text>
          </g>
        ) : null}
      </svg>
      {f > every ? (
        <Pop x={1500} y={Y(1000) - 10} at={iss - 20}>
          <div style={{fontFamily: FAT, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', background: C.hi, border: `5px solid ${C.ink}`, padding: '4px 20px'}}>ALL $100s: 1,000+ MILES</div>
        </Pop>
      ) : null}
      <Stamp text="WAY PAST IT" at={past} x={480} y={720} rot={-8} size={60} />
    </Shake>
  );
};

/** Flat cargo-ship silhouette (original drawing). */
const Ship: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const f = useCurrentFrame();
  return (
    <svg width={900 * s} height={360 * s} viewBox="0 0 900 360" style={{position: 'absolute', left: x, top: y + Math.sin(f / 12) * 6, overflow: 'visible'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x={150 + i * 95} y={110} width={88} height={60} fill={[C.bill, C.hi, C.pink, C.over, C.bill, C.hi][i]} stroke={C.ink} strokeWidth={6} />
          <rect x={150 + i * 95} y={50} width={88} height={60} fill={[C.hi, C.bill, C.over, C.pink, C.hi, C.bill][i]} stroke={C.ink} strokeWidth={6} />
        </g>
      ))}
      <rect x={720} y={40} width={80} height={130} fill={C.card} stroke={C.ink} strokeWidth={6} />
      <path d="M40 170 H880 L800 290 H120 Z" fill={C.red} stroke={C.ink} strokeWidth={8} />
      <path d="M0 300 Q60 280 120 300 T240 300 T360 300 T480 300 T600 300 T720 300 T840 300 T960 300" stroke={C.over} strokeWidth={8} fill="none" />
    </svg>
  );
};

export const C3f: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const tons = useCue('nearly 22,000', 0.3);
  const ship = useCue("that's a cargo ship", 0.7);
  return (
    <Shake hits={[ship]}>
      <Ground glow={C.blush} cx={1300} cy={700} r={800} />
      <Headline text="ALL THE $100s WEIGH" at={0} x={110} y={110} size={80} />
      <DotNumeral text={`${roll(f, tons, 40, 22000, 0)}`} x={110} y={230} size={210} id="c3f" />
      <Mono text="TONS (NEARLY)" at={tons + 10} x={120} y={480} size={40} />
      <Stamp text="NOT A WALLET" at={ship - 30} x={420} y={680} rot={-6} size={52} />
      {f > ship - 10 ? <Ship x={lerp(1950, 900, pin(f, ship - 10, 30, out))} y={520} s={1} /> : null}
    </Shake>
  );
};

/* ===================== CHAPTER 4 ===================== */

export const C4a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const wear = useCue('bills wear out', 0.2);
  const est = useCue('actually estimates', 0.6);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1450} cy={540} r={600} />
      <Headline text="BILLS WEAR OUT." at={wear} x={110} y={300} size={120} />
      <Mono text="THE FEDERAL RESERVE ESTIMATES HOW LONG EACH ONE LASTS." at={est} x={114} y={470} size={30} w={1000} />
      <Pop x={1450} y={520} at={wear + 10}>
        <svg width="380" height="380" viewBox="0 0 200 200">
          <Hourglass f={f} />
        </svg>
      </Pop>
      <Stamp text="EXPIRES" at={est + 20} x={1450} y={800} rot={-8} size={60} />
    </AbsoluteFill>
  );
};

export const LIFE: {v: string; yrs: number; cue: string}[] = [
  {v: '$1', yrs: 7.2, cue: 'the one dollar bill lasts'},
  {v: '$5', yrs: 5.8, cue: 'the five'},
  {v: '$10', yrs: 5.7, cue: 'the ten just'},
  {v: '$20', yrs: 11.1, cue: 'the twenty'},
  {v: '$50', yrs: 14.9, cue: 'the fifty'},
  {v: '$100', yrs: 24, cue: 'and the hundred'},
];

/** The lifespan chart (shared by several beats). */
export const LifeChart: React.FC<{cues: number[]; hiIdx?: number[]; dim?: boolean}> = ({cues, hiIdx = [], dim}) => {
  const f = useCurrentFrame();
  const base = 840;
  const unit = 22;
  return (
    <>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <path d={`M150 ${base} H1780`} stroke={C.ink} strokeWidth={7} />
        {[5, 10, 15, 20, 25].map((y) => (
          <g key={y}>
            <path d={`M150 ${base - y * unit} H1780`} stroke={C.ink} strokeWidth={2} strokeDasharray="6 10" opacity={0.35} />
            <text x={140} y={base - y * unit + 8} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={20} fill={C.ink}>{y}y</text>
          </g>
        ))}
      </svg>
      {LIFE.map((l, i) => {
        const t = pin(f, cues[i], 18, out);
        const x = 220 + i * 260;
        const hi = hiIdx.includes(i);
        const color = l.v === '$100' ? C.bill : hi ? C.pink : dim ? '#E0D2B0' : C.one;
        return (
          <React.Fragment key={i}>
            <Bar x={x} base={base} w={170} h={l.yrs * unit} t={t} color={color} id={`lb${i}`} />
            <div style={{position: 'absolute', left: x - 20, width: 210, top: base + 14, textAlign: 'center', fontFamily: FAT, fontSize: 44, color: C.ink}}>{l.v}</div>
            {t > 0.3 ? <div style={{position: 'absolute', left: x - 30, width: 230, top: base - l.yrs * unit * t - 64, textAlign: 'center', fontFamily: FAT, fontSize: 46, color: hi ? C.red : C.ink}}>{l.yrs} yrs</div> : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

export const C4b: React.FC<SP> = () => {
  const cues = LIFE.map((l, i) => useCue(l.cue, 0.15 + i * 0.14));
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1500} cy={300} r={600} />
      <Headline text="LIFE EXPECTANCY" at={0} x={110} y={100} size={80} />
      <Mono text="FEDERAL RESERVE ESTIMATE · AS OF MAY 2025" at={10} x={114} y={196} size={24} />
      <LifeChart cues={cues} />
      <Sfx at={cues[5]} file="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

export const C4c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const notice = useCue('notice something', 0.1);
  const ten = useCue('the ten dollar bill lives', 0.5);
  const kinder = useCue('kindergarten', 0.8);
  return (
    <Shake hits={[kinder]}>
      <Ground glow={C.blush} cx={700} cy={500} r={700} />
      <Headline text="NOTICE SOMETHING?" at={notice} x={110} y={100} size={80} />
      <LifeChart cues={[-40, -40, -40, -40, -40, -40]} hiIdx={[1, 2]} dim />
      <Circle cx={735} cy={720} rx={300} ry={150} at={notice + 20} />
      <Pop x={735} y={560} at={ten}>
        <div style={{fontFamily: HAND, fontSize: 52, color: C.red, whiteSpace: 'nowrap', transform: 'rotate(-3deg)'}}>shorter than the $1!</div>
      </Pop>
      <Stamp text="RETIRED BEFORE KINDERGARTEN GRAD" at={kinder} x={1180} y={460} rot={-5} size={40} />
    </Shake>
  );
};

export const C4d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const three = useCue('three times longer', 0.15);
  const safe = useCue('sits in a safe', 0.55);
  const uncle = useCue('the retired uncle', 0.8);
  const k = pin(f, three, 30, out);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={600} cy={600} r={700} />
      <Headline text="THE HUNDRED OUTLIVES THE ONE" at={0} x={110} y={100} size={68} />
      <Bar x={200} base={840} w={220} h={7.2 * 22} t={k} color={C.one} id="c4d1" />
      <Bar x={520} base={840} w={220} h={24 * 22} t={k} color={C.bill} id="c4d2" />
      <div style={{position: 'absolute', left: 200, width: 220, top: 860, textAlign: 'center', fontFamily: FAT, fontSize: 44, color: C.ink}}>$1</div>
      <div style={{position: 'absolute', left: 520, width: 220, top: 860, textAlign: 'center', fontFamily: FAT, fontSize: 44, color: C.ink}}>$100</div>
      <div style={{position: 'absolute', left: 200, width: 220, top: 840 - 7.2 * 22 * k - 64, textAlign: 'center', fontFamily: FAT, fontSize: 46, color: C.ink}}>7.2 yrs</div>
      <div style={{position: 'absolute', left: 520, width: 220, top: 840 - 24 * 22 * k - 64, textAlign: 'center', fontFamily: FAT, fontSize: 46, color: C.ink}}>24 yrs</div>
      <Pop x={980} y={470} at={three + 20}>
        <DotNumeral text="3×+" x={-190} y={-90} size={160} id="c4d" />
      </Pop>
      <Card x={1250} y={300} w={560} at={safe} label="WHY?">
        <div style={{fontFamily: SLAB, fontSize: 40, color: C.ink, lineHeight: 1.1}}>A bill in a safe doesn't get folded into a hundred pockets a year.</div>
      </Card>
      <Sticky x={1300} y={640} at={uncle} w={460} rot={-4}>
        The retired uncle lives the longest.
      </Sticky>
    </AbsoluteFill>
  );
};

/** Blurry "sighting" photo: a $2 bill disappearing into halftone grass. */
export const C4e: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const two = useCue('the two dollar bill', 0.05);
  const none = useCue("doesn't even publish", 0.3);
  const rare = useCue("it's so rare", 0.6);
  const big = useCue('basically', 0.82);
  return (
    <Shake hits={[big + 20]}>
      <Ground glow={C.blush} cx={1300} cy={500} r={700} />
      <Headline text="AND THE $2 BILL?" at={two} x={110} y={100} size={88} />
      <Card x={110} y={260} w={700} at={none} label="LIFE EXPECTANCY · $2">
        <DotNumeral text="???" x={0} y={0} size={180} fill="#EFE3C6" id="c4e" />
        <div style={{height: 200}} />
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>NO ESTIMATE PUBLISHED · TOO RARE TO MEASURE</div>
      </Card>
      <Card x={960} y={240} w={820} h={600} at={rare} label="EVIDENCE PHOTO #2 · UNCONFIRMED SIGHTING" rot={2}>
        <div style={{position: 'relative', height: 480, background: '#D8CDB0', border: `5px solid ${C.ink}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, filter: 'blur(5px)'}}>
            <Bill value="$2" x={260 + Math.sin(f / 9) * 30} y={140} w={260} mood="none" color={C.one} rot={-12} />
          </div>
          {new Array(24).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: i * 34 - 10, bottom: -10, width: 24, height: 120 + ((i * 37) % 70), background: '#5E7A4E', borderRadius: '50% 50% 0 0', transform: `rotate(${((i * 13) % 20) - 10}deg)`}} />
          ))}
          <div style={{position: 'absolute', right: 20, top: 16, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.red}}>● REC</div>
        </div>
      </Card>
      <Stamp text="LEGEND?" at={big + 20} x={1400} y={560} rot={-10} size={70} />
    </Shake>
  );
};

export {Tick, lerp};
