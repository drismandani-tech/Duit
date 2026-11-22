/* Dossier scenes: hook, chapter 1 (Franklin vs. Washington), chapter 2 (where are the hundreds). */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {useCue} from '../archive/kit';
import {Bar, Bill, C, Card, Circle, DotNumeral, FAT, Ground, HAND, Headline, MONO, Mono, Pop, RedString, SLAB, Shake, Sfx, Source, Stamp, Sticky, Tick, cl, lerp, out, pin, roll} from './kit';

export type SP = {d: number};

/* ===================== HOOK ===================== */

export const H0: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const again = useCue('read that again', 0.35);
  const never = useCue('the bill you almost', 0.6);
  return (
    <Shake hits={[again]}>
      <Ground glow={C.hi} cx={500} cy={640} r={560} />
      <Headline text="MORE HUNDREDS" at={2} x={110} y={120} size={118} hi={['HUNDREDS']} />
      <Headline text="THAN ONES." at={20} x={110} y={245} size={118} />
      <Card x={110} y={430} w={820} at={16} label="EXHIBIT A · $100 BILLS">
        <div style={{position: 'relative', height: 260}}>
          <Bill value="$100" x={0} y={20} w={330} mood={f > again ? 'smug' : 'meh'} />
          <DotNumeral text={roll(f, 26, 80, 19.9)} x={380} y={-10} size={150} id="h0a" />
          <div style={{position: 'absolute', left: 390, top: 170, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.ink}}>BILLION</div>
        </div>
      </Card>
      <Card x={1000} y={430} w={820} at={34} on={false} label="EXHIBIT B · $1 BILLS">
        <div style={{position: 'relative', height: 260}}>
          <Bill value="$1" x={0} y={20} w={330} mood={f > again ? 'shock' : 'meh'} color={C.one} />
          <DotNumeral text={roll(f, 44, 90, 15.2)} x={380} y={-10} size={150} fill="#EFE3C6" id="h0b" />
          <div style={{position: 'absolute', left: 390, top: 170, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.ink}}>BILLION</div>
        </div>
      </Card>
      <Stamp text="CONFIRMED" at={again} x={560} y={790} rot={-7} size={64} />
      <Sticky x={1380} y={120} at={never} w={420}>
        Last seen in YOUR wallet:
        <div style={{fontFamily: FAT, fontSize: 70, color: C.red}}>???</div>
      </Sticky>
    </Shake>
  );
};

const TEASE: {title: string; line: string; stamp?: string; icon: (f: number) => React.ReactNode; cue: string}[] = [
  {
    title: 'NOT PAPER',
    line: '75% COTTON · 25% LINEN',
    cue: "your cash isn't",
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
    cue: 'every bill has',
    icon: (f) => <Hourglass f={f} />,
  },
  {
    title: '$100,000 BILL',
    line: "YOU CAN'T OWN ONE",
    stamp: 'CLASSIFIED',
    cue: 'there was once',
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
    cue: 'and the us just',
    icon: (f) => <Penny f={f} />,
  },
];

export const Hourglass: React.FC<{f: number}> = ({f}) => {
  const sand = (f % 90) / 90;
  return (
    <g>
      <path d="M50 20 H150 M50 180 H150" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
      <path d="M60 24 C60 80 100 90 100 100 C100 110 60 120 60 176 H140 C140 120 100 110 100 100 C100 90 140 80 140 24 Z" fill={C.paper} stroke={C.ink} strokeWidth="8" />
      <path d={`M${70 + sand * 25} ${40 + sand * 50} H${130 - sand * 25} L100 96 Z`} fill={C.pink} />
      <path d={`M${100 - 36 * sand} 172 H${100 + 36 * sand} L100 ${172 - 40 * sand} Z`} fill={C.pink} />
    </g>
  );
};

export const Penny: React.FC<{f: number; label?: string}> = ({f, label = '1¢'}) => (
  <g transform={`rotate(${Math.sin(f / 10) * 8} 100 100)`}>
    <circle cx="100" cy="100" r="74" fill={C.copper} stroke={C.ink} strokeWidth="8" />
    <circle cx="100" cy="100" r="56" fill="none" stroke={C.ink} strokeWidth="4" strokeDasharray="4 8" />
    <text x="100" y="124" textAnchor="middle" fontFamily={FAT} fontSize="66" fill={C.ink}>{label}</text>
  </g>
);

export const H1: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cues = TEASE.map((t) => useCue(t.cue, 0.2));
  const active = cues.filter((c) => f >= c).length - 1;
  const stamps = TEASE.map((t, i) => (t.stamp ? cues[i] + 40 : -1)).filter((x) => x >= 0);
  return (
    <Shake hits={stamps}>
      <Ground glow={C.blush} cx={960} cy={600} r={900} />
      <Headline text="WHAT ELSE IS" at={4} x={110} y={110} size={104} />
      <Headline text="IN THE WALLET?" at={18} x={110} y={220} size={104} hi={['WALLET?']} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - pin(f, 30, 14)) * -500}px) rotate(-6deg)`, transformOrigin: '1600px 200px'}}>
        <Bill value="$1" x={1420} y={90} w={340} mood={active >= 2 ? 'shock' : 'meh'} color={C.one} />
        <div style={{position: 'absolute', left: 1400, top: 270, width: 380, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>KEY WITNESS: MR. ONE</div>
      </div>
      {TEASE.map((ex, i) => {
        const on = active === i;
        return (
          <React.Fragment key={i}>
            <Card x={110 + i * 435} y={400} w={400} at={cues[i]} rot={i % 2 ? 1.5 : -1.5} on={on} label={`EXHIBIT ${i + 1}`}>
              <svg width="200" height="200" viewBox="0 0 200 200" style={{display: 'block', margin: '4px auto'}}>
                {ex.icon(f)}
              </svg>
              <div style={{fontFamily: SLAB, fontSize: 40, color: C.ink, textAlign: 'center'}}>{ex.title}</div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink, textAlign: 'center', marginTop: 8}}>{ex.line}</div>
            </Card>
            {ex.stamp ? <Stamp text={ex.stamp} at={cues[i] + 40} x={310 + i * 435} y={590} rot={i === 2 ? -10 : 8} size={44} /> : null}
          </React.Fragment>
        );
      })}
    </Shake>
  );
};

/** "So let's open the wallet." The folder flap swings open. */
export const H2: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [4, 30], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} r={700} />
      <div style={{position: 'absolute', left: 360, top: 200, width: 1200, height: 640, background: C.manila, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: `16px 16px 0 ${C.over}`}} />
      <div style={{position: 'absolute', left: 360, top: 200, width: 1200, height: 640, transformOrigin: 'top center', transform: `perspective(1600px) rotateX(${open * 75}deg)`, background: '#EED29A', border: `8px solid ${C.ink}`, borderRadius: 24}}>
        <div style={{position: 'absolute', left: 60, top: 60, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.ink}}>CASE #001 · THE WALLET FILES</div>
      </div>
      <Headline text="OPEN THE WALLET." at={8} x={0} y={470} size={120} center hi={['WALLET.']} />
    </AbsoluteFill>
  );
};

/* ===================== CHAPTER 1 ===================== */

export const C1a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const ones = useCue('15.2 billion', 0.3);
  const solid = useCue('solid number', 0.5);
  const hund = useCue('19.9 billion', 0.75);
  return (
    <Shake hits={[solid]}>
      <Ground glow={C.hi} cx={1400} cy={560} r={700} />
      <Headline text="THE HEADCOUNT" at={0} x={110} y={120} size={96} />
      <Mono text="FEDERAL RESERVE · NOTES IN CIRCULATION · END OF 2025" at={10} x={114} y={240} size={26} />
      <Card x={110} y={330} w={800} at={ones - 10} on={f < hund} label="SUSPECT 1 · THE ONE">
        <div style={{position: 'relative', height: 300}}>
          <Bill value="$1" x={0} y={40} w={320} mood="happy" color={C.one} />
          <DotNumeral text={roll(f, ones, 50, 15.2)} x={360} y={10} size={150} fill="#EFE3C6" id="c1a1" />
          <div style={{position: 'absolute', left: 370, top: 190, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.ink}}>BILLION BILLS</div>
        </div>
      </Card>
      <Stamp text="SOLID." at={solid} x={700} y={720} rot={-6} size={58} />
      <Card x={1010} y={330} w={800} at={hund - 10} on={f >= hund} label="SUSPECT 2 · THE HUNDRED">
        <div style={{position: 'relative', height: 300}}>
          <Bill value="$100" x={0} y={40} w={320} mood={f > hund + 20 ? 'smug' : 'meh'} />
          <DotNumeral text={roll(f, hund, 50, 19.9)} x={360} y={10} size={150} id="c1a2" />
          <div style={{position: 'absolute', left: 370, top: 190, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.ink}}>BILLION BILLS</div>
        </div>
      </Card>
      {f > hund + 40 ? <Circle cx={1600} cy={460} rx={210} ry={110} at={hund + 40} /> : null}
    </Shake>
  );
};

export const C1b: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const beat = useCue('benjamin franklin is beating', 0.2);
  const del = useCue('washington crossed the delaware', 0.55);
  const fin = useCue('franklin crossed the finish', 0.8);
  const gap = pin(f, beat + 10, 30, out);
  return (
    <Shake hits={[2, fin + 6]}>
      <Ground glow={C.blush} cx={960} cy={500} r={800} />
      <Stamp text="NOT A TYPO" at={2} x={1520} y={170} rot={8} size={56} />
      <Headline text="FRANKLIN" at={beat - 4} x={110} y={130} size={100} hi={['FRANKLIN']} />
      <Headline text="vs. WASHINGTON" at={beat + 6} x={110} y={240} size={80} />
      {/* scoreboard */}
      <div style={{position: 'absolute', left: 110, top: 400, width: 1700}}>
        {[
          {n: '$100', v: 19.9, c: C.bill},
          {n: '$1', v: 15.2, c: C.one},
        ].map((r, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 34}}>
            <div style={{width: 160, fontFamily: FAT, fontSize: 64, color: C.ink}}>{r.n}</div>
            <div style={{position: 'relative', height: 96, width: (r.v / 19.9) * 1180 * gap, background: r.c, border: `7px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.over}`, borderRadius: 12}} />
            <div style={{fontFamily: FAT, fontSize: 60, color: C.ink, opacity: gap}}>{r.v.toFixed(1)}B</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 184 + (15.2 / 19.9) * 1180, top: -20, width: (4.7 / 19.9) * 1180, height: 290, border: `6px dashed ${C.red}`, borderRadius: 12, opacity: pin(f, beat + 40, 10)}} />
        <div style={{position: 'absolute', left: 184 + (15.2 / 19.9) * 1180 - 30, top: 290, fontFamily: HAND, fontSize: 50, color: C.red, opacity: pin(f, beat + 46, 10), whiteSpace: 'nowrap'}}>≈ 4.7 billion ahead</div>
      </div>
      {/* finish-line ribbon */}
      {f > del ? (
        <div style={{position: 'absolute', left: 110, top: 800, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.ink}}>
          WASHINGTON: CROSSED THE DELAWARE
          {f > fin ? <span style={{color: C.red}}>{'   ·   '}FRANKLIN: CROSSED THE FINISH LINE</span> : null}
        </div>
      ) : null}
      <Sfx at={beat + 10} file="whoosh" volume={0.3} />
    </Shake>
  );
};

const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const C1c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const y16 = useCue('back in 2016', 0.15);
  const y17 = useCue('then in 2017', 0.4);
  const grew = useCue('from 2016 to 2025', 0.65);
  const ones = useCue('the ones grew', 0.85);
  // chart frame
  const X0 = 240;
  const X1 = 1300;
  const Y = (v: number) => 860 - (v - 10) * 50;
  const xAt = (yr: number) => X0 + ((yr - 2016) / 9) * (X1 - X0);
  const draw = interpolate(f, [y17, grew], [0, 1], cl);
  // only the two published end points and the 2017 crossover are shown; the lines between are drawn straight
  const line = (a: number, b: number) => `M${xAt(2016)} ${Y(a)} L${lerp(xAt(2016), xAt(2025), draw)} ${Y(lerp(a, b, draw))}`;
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1500} cy={400} r={700} />
      <Headline text="IT WASN'T ALWAYS LIKE THIS" at={0} x={110} y={110} size={78} />
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <path d={`M${X0} 240 V${Y(10)} H${X1 + 40}`} stroke={C.ink} strokeWidth={6} fill="none" />
        {YEARS.map((yr) => (
          <text key={yr} x={xAt(yr)} y={Y(10) + 44} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={yr === 2016 || yr === 2017 || yr === 2025 ? 26 : 18} fill={C.ink} opacity={yr === 2016 || yr === 2017 || yr === 2025 ? 1 : 0.4}>
            {yr}
          </text>
        ))}
        <path d={line(11.5, 19.9)} stroke={C.billD} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={line(11.7, 15.2)} stroke={C.over} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="2 22" />
      </svg>
      {/* 2016 dots */}
      <Pop x={xAt(2016)} y={Y(11.7) - 70} at={y16 + 10}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.over, whiteSpace: 'nowrap', background: C.card, border: `4px solid ${C.ink}`, padding: '4px 12px'}}>$1 · 11.7B</div>
      </Pop>
      <Pop x={xAt(2016) + 20} y={Y(11.5) + 60} at={y16 + 30}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.billD, whiteSpace: 'nowrap', background: C.card, border: `4px solid ${C.ink}`, padding: '4px 12px'}}>$100 · 11.5B</div>
      </Pop>
      <Pop x={xAt(2017)} y={340} at={y17 + 10}>
        <div style={{fontFamily: HAND, fontSize: 44, color: C.red, whiteSpace: 'nowrap', transform: 'rotate(-4deg)'}}>2017: the $100 takes the lead</div>
      </Pop>
      {f > y17 + 10 ? <RedString pts={[[xAt(2017), 380], [xAt(2017), Y(11.6) - 20]]} at={y17 + 10} len={10} /> : null}
      <Pop x={xAt(2025) + 120} y={Y(19.9)} at={grew - 20}>
        <div style={{fontFamily: FAT, fontSize: 54, color: C.ink, whiteSpace: 'nowrap'}}>19.9B</div>
      </Pop>
      <Pop x={xAt(2025) + 120} y={Y(15.2)} at={grew - 20}>
        <div style={{fontFamily: FAT, fontSize: 54, color: C.ink, whiteSpace: 'nowrap'}}>15.2B</div>
      </Pop>
      <Card x={1500} y={300} w={330} at={grew} label="2016 → 2025">
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.billD}}>$100 GROWTH</div>
        <div style={{fontFamily: FAT, fontSize: 84, color: C.ink, lineHeight: 1}}>+70%</div>
        {f > ones ? (
          <>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.over, marginTop: 14}}>$1 GROWTH</div>
            <div style={{fontFamily: FAT, fontSize: 64, color: C.ink, lineHeight: 1}}>≈ +30%</div>
          </>
        ) : null}
      </Card>
      <Source text="FEDERAL RESERVE" x={1500} y={700} />
    </AbsoluteFill>
  );
};

export const C1d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const one3 = useCue('roughly one in every', 0.3);
  const math = useCue('do the math', 0.65);
  const cols = 15;
  const rows = 6;
  return (
    <AbsoluteFill>
      <Ground glow={C.blush} cx={500} cy={560} r={700} />
      <Headline text="56.6 BILLION BILLS" at={0} x={110} y={110} size={84} />
      <div style={{position: 'absolute', left: 110, top: 270}}>
        {new Array(rows * cols).fill(0).map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const t = pin(f, 6 + i * 0.4, 10);
          const hund = i % 3 === 0;
          const lit = hund && f > one3;
          return <div key={i} style={{position: 'absolute', left: c * 66, top: r * 92, width: 56, height: 80, borderRadius: 6, border: `4px solid ${C.ink}`, background: lit ? C.bill : C.card2, transform: `scale(${t})`, boxShadow: lit ? `5px 5px 0 ${C.over}` : undefined}} />;
        })}
      </div>
      <Pop x={1520} y={420} at={one3 + 4}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: FAT, fontSize: 180, color: C.ink, lineHeight: 0.9, whiteSpace: 'nowrap'}}>1 in 3</div>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.ink}}>IS A $100 BILL</div>
        </div>
      </Pop>
      {f > math ? (
        <Card x={1180} y={620} w={640} at={math} label="19.9 BILLION × $100 =">
          <DotNumeral text="≈ $2 TRILLION" x={0} y={0} size={62} id="c1d" />
          <div style={{height: 76}} />
        </Card>
      ) : null}
    </AbsoluteFill>
  );
};

export const C1e: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const last = useCue('when was the last', 0.1);
  const rec = useCue('two receipts', 0.4);
  const gym = useCue('a gym card', 0.5);
  const five = useCue('one sad five', 0.6);
  const where = useCue('so where are all', 0.85);
  return (
    <Shake hits={[where + 8]}>
      <Ground glow={C.hi} cx={1300} cy={600} r={700} />
      <Headline text="WHEN DID YOU LAST" at={last} x={110} y={110} size={80} />
      <Headline text="HOLD ONE?" at={last + 16} x={110} y={210} size={80} hi={['ONE?']} />
      <Mono text="INVENTORY · ONE (1) AVERAGE WALLET" at={rec - 20} x={114} y={350} size={26} />
      <Card x={110} y={420} w={420} at={rec} rot={-3} label="ITEM 1–2">
        <div style={{fontFamily: SLAB, fontSize: 44, color: C.ink}}>2 receipts</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink, opacity: 0.7, marginTop: 6}}>FADED · UNREADABLE</div>
      </Card>
      <Card x={570} y={440} w={420} at={gym} rot={2} label="ITEM 3">
        <div style={{fontFamily: SLAB, fontSize: 44, color: C.ink}}>gym card</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink, opacity: 0.7, marginTop: 6}}>LAST USED: NEVER</div>
      </Card>
      <Card x={1030} y={410} w={430} at={five} rot={-2} label="ITEM 4" on>
        <div style={{position: 'relative', height: 150}}>
          <Bill value="$5" x={20} y={4} w={300} mood="sad" color={C.one} />
        </div>
      </Card>
      <Stamp text="NO $100 FOUND" at={where + 8} x={1300} y={760} rot={-8} size={58} />
      <Pop x={560} y={790} at={where}>
        <div style={{fontFamily: SLAB, fontSize: 64, color: C.red, whiteSpace: 'nowrap'}}>So where are they?</div>
      </Pop>
    </Shake>
  );
};

/* ===================== CHAPTER 2 ===================== */

/** Dotted globe (no map, just a sphere of dots) with a share of it lit. */
const Globe: React.FC<{cx: number; cy: number; r: number; lit: number}> = ({cx, cy, r, lit}) => {
  const f = useCurrentFrame();
  const dots: React.ReactNode[] = [];
  const spin = f * 0.01;
  for (let la = -80; la <= 80; la += 10) {
    for (let lo = 0; lo < 360; lo += 10) {
      const a = (lo * Math.PI) / 180 + spin;
      const b = (la * Math.PI) / 180;
      const z = Math.cos(b) * Math.cos(a);
      if (z < 0) continue;
      const x = cx + r * Math.cos(b) * Math.sin(a);
      const y = cy - r * Math.sin(b);
      const k = ((lo + 360) % 360) / 360;
      const on = (x - (cx - r)) / (2 * r) < lit;
      dots.push(<circle key={`${la}-${lo}`} cx={x} cy={y} r={3 + z * 6} fill={on ? C.billD : C.ink} opacity={on ? 0.9 : 0.25} />);
    }
  }
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <circle cx={cx + 14} cy={cy + 14} r={r + 10} fill={C.over} style={{mixBlendMode: 'multiply'}} opacity={0.6} />
      <circle cx={cx} cy={cy} r={r + 10} fill={C.card} stroke={C.ink} strokeWidth={8} />
      {dots}
    </svg>
  );
};

export const C2a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const est = useCue('estimates that between', 0.4);
  const outs = useCue('is outside the united', 0.85);
  const lit = interpolate(f, [est, est + 60], [0, 0.6], cl);
  return (
    <Shake hits={[outs]}>
      <Ground glow={C.hi} cx={1350} cy={560} r={650} />
      <Headline text="THE TWIST" at={0} x={110} y={110} size={110} hi={['TWIST']} />
      <Mono text={'U.S. CASH IN CIRCULATION,\nBY VALUE, HELD ABROAD:'} at={est - 30} x={114} y={300} size={32} />
      <div style={{position: 'absolute', left: 110, top: 420, fontFamily: FAT, fontSize: 200, color: C.ink, lineHeight: 1, opacity: pin(f, est, 10), whiteSpace: 'nowrap'}}>
        ½ <span style={{fontSize: 120}}>to</span> ⅔
      </div>
      <Globe cx={1380} cy={540} r={300} lit={lit} />
      <Stamp text="OUTSIDE THE U.S." at={outs} x={1380} y={890} rot={-6} size={52} />
      <Source text="FEDERAL RESERVE · U.S. CURRENCY EDUCATION PROGRAM" x={114} y={700} at={est} />
    </Shake>
  );
};

export const C2b: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const half = useCue('at least half', 0.3);
  return (
    <Shake hits={[half + 30]}>
      <Ground glow={C.blush} r={800} />
      <Headline text="AT LEAST HALF" at={half} x={0} y={260} size={130} center hi={['HALF']} />
      <Headline text="OF AMERICA'S CASH" at={half + 14} x={0} y={410} size={90} center />
      <Mono text="(BY VALUE)" at={half + 26} x={0} y={540} w={1920} align="center" size={30} />
      <Stamp text="NOT IN AMERICA" at={half + 30} x={960} y={720} rot={-5} size={80} />
      <Pop x={1620} y={300} at={half + 10} rot={12}>
        <svg width="220" height="120" viewBox="0 0 220 120">
          <path d="M10 60 H170 M140 20 L200 60 L140 100" stroke={C.red} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Pop>
      {[0, 1, 2].map((i) => (
        <Bill key={i} value="$100" x={-300 + ((f * 9 + i * 700) % 2600)} y={850 + i * 14} w={150} mood="happy" rot={-6 + i * 5} />
      ))}
    </Shake>
  );
};

export const C2c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const small = useCue('small space', 0.4);
  const today = useCue("today that's the hundred", 0.75);
  const pile = 40;
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={960} cy={600} r={800} />
      <Headline text="SAME $10,000." at={0} x={110} y={110} size={92} />
      <Mono text="HOW MUCH SPACE DOES IT TAKE?" at={14} x={114} y={230} size={28} />
      <Card x={110} y={300} w={820} h={560} at={small - 30} label="IN $1 BILLS · 10,000 NOTES" on={false}>
        <div style={{position: 'relative', height: 440}}>
          {new Array(pile).fill(0).map((_, i) => {
            const t = pin(f, small - 26 + i * 1.2, 10);
            const x = (i * 97) % 520;
            const y = 360 - Math.floor(i / 6) * 50;
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: 230, height: 64, borderRadius: 8, background: C.one, border: `4px solid ${C.ink}`, transform: `translateY(${(1 - t) * -500}px) rotate(${(i % 5) * 4 - 8}deg)`}} />;
          })}
        </div>
      </Card>
      <Card x={990} y={300} w={820} h={560} at={small - 10} label="IN $100 BILLS · 100 NOTES" on>
        <div style={{position: 'relative', height: 440}}>
          <div style={{position: 'absolute', left: 230, top: 260, width: 320, height: 140, borderRadius: 12, background: C.bill, border: `6px solid ${C.ink}`, boxShadow: `0 -10px 0 ${C.billD}, 0 -20px 0 ${C.bill}, 0 -30px 0 ${C.billD}, 10px 10px 0 ${C.over}`, transform: `scale(${pin(f, small, 12)})`}} />
          <div style={{position: 'absolute', left: 340, top: 300, width: 100, height: 60, background: C.paper, border: `4px solid ${C.ink}`, transform: `scale(${pin(f, small + 6, 12)})`}} />
        </div>
      </Card>
      <Stamp text="BIGGEST BILL: $100" at={today} x={1400} y={420} rot={6} size={48} />
    </AbsoluteFill>
  );
};

const Profile: React.FC<{x: number; at: number; value: string; name: string; color: string; lines: [string, string][]; mood: 'happy' | 'smug'}> = ({x, at, value, name, color, lines, mood}) => (
  <Card x={x} y={300} w={820} at={at} label={`SUSPECT PROFILE · ${name}`}>
    <div style={{display: 'flex', gap: 26}}>
      <div style={{position: 'relative', width: 300, height: 300, background: '#E9DDBF', border: `5px solid ${C.ink}`, overflow: 'hidden'}}>
        {new Array(6).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 50, borderTop: `3px solid ${C.ink}`, opacity: 0.35}} />
        ))}
        <Bill value={value} x={18} y={100} w={250} mood={mood} color={color} />
      </div>
      <div style={{flex: 1}}>
        {lines.map(([k, v], i) => (
          <div key={i} style={{marginBottom: 16}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.over}}>{k}</div>
            <div style={{fontFamily: SLAB, fontSize: 34, color: C.ink, lineHeight: 1.1}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

export const C2d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const storage = useCue("it's a storage", 0.2);
  const one = useCue('the one works', 0.4);
  const hund = useCue('the hundred is the retired', 0.7);
  return (
    <AbsoluteFill>
      <Ground glow={C.blush} cx={960} cy={700} r={900} />
      <Headline text="NOT A SHOPPING BILL." at={0} x={110} y={110} size={74} />
      {f > storage ? <Headline text="A STORAGE BILL." at={storage} x={110} y={195} size={74} hi={['STORAGE']} /> : null}
      <Profile x={110} at={one} value="$1" name="THE ONE" color={C.one} mood="happy" lines={[['OCCUPATION', 'Works 9-to-5'], ['WHEREABOUTS', 'Hand to hand, all day'], ['STATUS', 'Exhausted']]} />
      <Profile x={990} at={hund} value="$100" name="THE HUNDRED" color={C.bill} mood="smug" lines={[['OCCUPATION', 'Retired uncle'], ['WHEREABOUTS', 'Lives in a safe'], ['STATUS', 'Never leaves the house']]} />
    </AbsoluteFill>
  );
};

export const C2e: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const matter = useCue("it's about to matter", 0.3);
  const first = useCue('but first what', 0.55);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} r={760} />
      <Sticky x={200} y={190} at={2} w={620} rot={-4}>
        REMEMBER THIS:
        <div style={{fontFamily: HAND, fontSize: 52, color: C.red, marginTop: 10}}>$100 = lives in a safe</div>
      </Sticky>
      <Stamp text="IMPORTANT" at={matter} x={620} y={520} rot={-10} size={54} />
      <RedString pts={[[820, 300], [1180, 560]]} at={matter + 6} len={14} />
      <Card x={1080} y={430} w={720} at={first} label="NEXT QUESTION" on>
        <div style={{fontFamily: SLAB, fontSize: 62, color: C.ink, lineHeight: 1.05}}>What is a bill actually made of?</div>
      </Card>
      <Tick x={-200} y={-200} at={99999} />
    </AbsoluteFill>
  );
};

export {Bar, Circle};
