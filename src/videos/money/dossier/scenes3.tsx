/* Dossier scenes: chapter 5 (big bills), chapter 6 (the penny) and the recap. */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {useCue} from '../archive/kit';
import {BLACK, Bill, C, Card, Circle, DotNumeral, FAT, Ground, HAND, Headline, MONO, Mono, Pop, RedString, SLAB, Shake, Sfx, Source, Stamp, Sticky, Tick, cl, lerp, out, pin, roll} from './kit';
import {Penny, SP} from './scenes1';

/* ===================== CHAPTER 5 ===================== */

export const C5a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const top = useCue('the biggest bill', 0.1);
  const wasnt = useCue("but it wasn't always", 0.6);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={960} cy={500} r={700} />
      <Headline text="TODAY'S TOP BILL" at={top} x={110} y={100} size={86} />
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <rect x={760} y={640} width={400} height={240} fill={C.hi} stroke={C.ink} strokeWidth={8} />
        <rect x={360} y={740} width={400} height={140} fill={C.card2} stroke={C.ink} strokeWidth={8} />
        <rect x={1160} y={780} width={400} height={100} fill={C.card2} stroke={C.ink} strokeWidth={8} />
        <text x={960} y={800} textAnchor="middle" fontFamily={FAT} fontSize={120} fill={C.ink}>1</text>
      </svg>
      <Bill value="$100" x={790} y={440} w={340} mood="smug" />
      <Bill value="$50" x={430} y={600} w={260} mood="meh" color={C.one} />
      <Bill value="$20" x={1230} y={650} w={260} mood="meh" color={C.one} />
      {f > wasnt ? (
        <div style={{position: 'absolute', left: 560, top: 200, width: 800, height: 300, opacity: pin(f, wasnt, 20) * 0.45}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: i * 130, top: i * 40, width: 520, height: 230, borderRadius: 18, border: `8px dashed ${C.ink}`, background: 'rgba(29,39,71,0.12)'}} />
          ))}
          <div style={{position: 'absolute', left: 300, top: 70, fontFamily: FAT, fontSize: 120, color: C.ink}}>???</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const BIG = [
  {v: '$500', cue: '500'},
  {v: '$1,000', cue: '1,000'},
  {v: '$5,000', cue: '5,000'},
  {v: '$10,000', cue: '10,000 dollar bills'},
];

export const C5b: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cues = BIG.map((b, i) => useCue(b.cue, 0.05 + i * 0.03));
  const y45 = useCue('1945', 0.3);
  const y69 = useCue('july 14', 0.45);
  const lack = useCue('lack of use', 0.7);
  const gum = useCue('buying gum', 0.88);
  const phase2 = f > y45 - 10;
  return (
    <Shake hits={[lack + 4]}>
      <Ground glow={C.blush} cx={960} cy={600} r={900} />
      <Headline text="THE BIG BILLS" at={0} x={110} y={90} size={86} />
      {BIG.map((b, i) => {
        const t = pin(f, cues[i], 14);
        const x = phase2 ? 130 + i * 230 : 140 + i * 430;
        const y = phase2 ? 300 + (i % 2) * 40 : 380;
        const w = phase2 ? 260 : 380;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - t) * -700}px)`, opacity: t > 0 ? 1 : 0}}>
            <Bill value={b.v} x={x} y={y} w={w} mood={f > gum ? 'sad' : 'meh'} color={i % 2 ? C.one : C.bill} rot={(i % 2 ? 3 : -3)} />
          </div>
        );
      })}
      {phase2 ? (
        <>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <path d={`M140 ${660} H${lerp(140, 1780, pin(f, y45, 30, out))}`} stroke={C.ink} strokeWidth={8} />
          </svg>
          <Pop x={360} y={660} at={y45}>
            <div style={{background: C.card, border: `6px solid ${C.ink}`, padding: '8px 22px', textAlign: 'center', boxShadow: `8px 8px 0 ${C.over}`}}>
              <div style={{fontFamily: FAT, fontSize: 60, color: C.ink}}>1945</div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink}}>LAST PRINTED</div>
            </div>
          </Pop>
          <Pop x={1080} y={660} at={y69}>
            <div style={{background: C.card, border: `6px solid ${C.ink}`, padding: '8px 22px', textAlign: 'center', boxShadow: `8px 8px 0 ${C.over}`}}>
              <div style={{fontFamily: FAT, fontSize: 60, color: C.ink}}>JULY 14, 1969</div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.ink}}>DISCONTINUED IMMEDIATELY</div>
            </div>
          </Pop>
          <Card x={1300} y={240} w={500} at={lack - 30} label="OFFICIAL REASON:" rot={3}>
            <Mono text={'"LACK OF USE."'} at={lack - 4} x={0} y={0} size={48} color={C.red} cps={0.8} />
            <div style={{height: 70}} />
          </Card>
          <Stamp text="DISCONTINUED" at={lack + 4} x={1530} y={560} rot={-8} size={50} />
        </>
      ) : null}
      {f > gum ? (
        <Sticky x={1300} y={760} at={gum} w={480} rot={-3}>
          Nobody bought gum with a $10,000 bill.
        </Sticky>
      ) : null}
    </Shake>
  );
};

export const C5c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const legal = useCue('still legal tender', 0.15);
  const coll = useCue('collectors and dealers', 0.75);
  return (
    <Shake hits={[legal + 6]}>
      <Ground glow={C.hi} cx={1300} cy={600} r={700} />
      <Headline text="PLOT TWIST" at={0} x={110} y={100} size={110} hi={['TWIST']} />
      <Stamp text="STILL LEGAL TENDER" at={legal + 6} x={560} y={420} rot={-6} size={62} />
      <Mono text={'SOME MAY STILL BE OUT THERE.\nMOST ARE PROBABLY WITH\nCOLLECTORS AND DEALERS.'} at={legal + 40} x={114} y={560} size={32} />
      <Source text="BUREAU OF ENGRAVING AND PRINTING" x={114} y={790} at={legal + 40} />
      {/* display case */}
      <div style={{position: 'absolute', left: 1120, top: 260, width: 680, height: 560, opacity: pin(f, coll - 30, 14)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 680, height: 460, background: 'rgba(200,225,235,0.35)', border: `8px solid ${C.ink}`, borderRadius: 12, boxShadow: `12px 12px 0 ${C.over}`}} />
        <Bill value="$1,000" x={60} y={60} w={300} mood="smug" />
        <Bill value="$500" x={330} y={220} w={300} mood="happy" color={C.one} />
        <div style={{position: 'absolute', left: 120, top: 470, width: 440, height: 70, background: C.manila, border: `6px solid ${C.ink}`, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PRIVATE COLLECTION</div>
        <svg width="680" height="460" style={{position: 'absolute', inset: 0}}>
          <path d="M40 60 L180 20 M60 140 L260 60" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
        </svg>
      </div>
    </Shake>
  );
};

/** The $100,000 Gold Certificate drawn as a flat original note (no portrait). */
const GoldNote: React.FC<{x: number; y: number; w: number; t: number}> = ({x, y, w, t}) => {
  const h = w * 0.45;
  return (
    <svg width={w + 20} height={h + 20} viewBox={`-10 -10 ${w + 20} ${h + 20}`} style={{position: 'absolute', left: x, top: y, transform: `scale(${t}) rotate(${(1 - t) * -20}deg)`, overflow: 'visible'}}>
      <rect x={12} y={12} width={w} height={h} rx={14} fill={C.over} style={{mixBlendMode: 'multiply'}} />
      <rect x={0} y={0} width={w} height={h} rx={14} fill={C.hi} stroke={C.ink} strokeWidth={8} />
      <rect x={20} y={20} width={w - 40} height={h - 40} rx={8} fill="none" stroke="#C98A1B" strokeWidth={5} strokeDasharray="4 10" />
      <ellipse cx={w * 0.22} cy={h / 2} rx={h * 0.3} ry={h * 0.36} fill={C.card} stroke={C.ink} strokeWidth={6} />
      <text x={w * 0.22} y={h / 2 + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={w * 0.032} fill={C.ink}>W. WILSON</text>
      <text x={w * 0.62} y={h * 0.38} textAnchor="middle" fontFamily={FAT} fontSize={w * 0.11} fill={C.ink}>100,000</text>
      <text x={w * 0.62} y={h * 0.58} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={w * 0.034} fill={C.ink}>GOLD CERTIFICATE</text>
      <text x={w * 0.62} y={h * 0.72} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={w * 0.03} fill={C.ink}>SERIES 1934</text>
    </svg>
  );
};

export const C5d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const boss = useCue('the final boss', 0.08);
  const largest = useCue("it's the largest", 0.4);
  const weeks = useCue('about three weeks', 0.65);
  const dec = useCue('december 18', 0.75);
  return (
    <Shake hits={[boss + 14, largest + 30]}>
      <Ground glow={C.hi} cx={1250} cy={480} r={800} />
      <Headline text="THE FINAL BOSS" at={boss} x={110} y={90} size={100} hi={['BOSS']} />
      <GoldNote x={760} y={210} w={1000} t={pin(f, boss + 6, 18)} />
      <Stamp text="LARGEST NOTE EVER PRINTED" at={largest + 30} x={1260} y={750} rot={-4} size={46} />
      <Mono text={'$100,000 GOLD CERTIFICATE\nSERIES 1934\nPRESIDENT WOODROW WILSON'} at={boss + 30} x={114} y={260} size={28} />
      {/* calendar strip */}
      {f > weeks - 40 ? (
        <div style={{position: 'absolute', left: 110, top: 520, display: 'flex', gap: 14, opacity: pin(f, weeks - 40, 12)}}>
          {['DEC 18', '·', '·', 'JAN 9'].map((d, i) => (
            <div key={i} style={{width: i === 1 || i === 2 ? 40 : 170, height: 150, background: i === 1 || i === 2 ? 'transparent' : C.card, border: i === 1 || i === 2 ? undefined : `6px solid ${C.ink}`, boxShadow: i === 1 || i === 2 ? undefined : `8px 8px 0 ${C.over}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FAT, fontSize: i === 1 || i === 2 ? 60 : 44, color: C.ink}}>
              {d}
              {i === 0 || i === 3 ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20}}>{i === 0 ? '1934' : '1935'}</div> : null}
            </div>
          ))}
        </div>
      ) : null}
      {f > dec ? (
        <Pop x={330} y={740} at={dec + 10} rot={-4}>
          <div style={{fontFamily: HAND, fontSize: 54, color: C.red, whiteSpace: 'nowrap'}}>≈ 3 weeks of printing</div>
        </Pop>
      ) : null}
    </Shake>
  );
};

export const C5e: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const only = useCue('used only for official', 0.15);
  const gold = useCue('backed by an equal', 0.5);
  const illegal = useCue("it's illegal", 0.8);
  const fly = interpolate(f, [only + 20, only + 70], [0, 1], {...cl, easing: out});
  return (
    <Shake hits={[illegal + 6]}>
      <Ground glow={C.blush} cx={960} cy={500} r={800} />
      <Headline text="YOU COULD NEVER SPEND ONE" at={0} x={110} y={90} size={72} />
      {[0, 1].map((i) => (
        <Card key={i} x={i ? 1360 : 110} y={300} w={450} at={only + i * 8} label={`FEDERAL RESERVE BANK ${i ? 'B' : 'A'}`}>
          <svg width="400" height="200" viewBox="0 0 400 200">
            <path d="M40 80 L200 20 L360 80 Z" fill={C.manila} stroke={C.ink} strokeWidth={7} />
            {[0, 1, 2, 3, 4].map((k) => (
              <rect key={k} x={70 + k * 60} y={90} width={26} height={80} fill={C.card} stroke={C.ink} strokeWidth={5} />
            ))}
            <rect x={40} y={170} width={320} height={20} fill={C.ink} />
          </svg>
        </Card>
      ))}
      <div style={{position: 'absolute', left: lerp(560, 980, fly), top: 380 - Math.sin(fly * Math.PI) * 120, transform: 'scale(0.36)', transformOrigin: 'top left'}}>
        <div style={{position: 'relative', width: 1000, height: 460}}>
          <GoldNote x={0} y={0} w={1000} t={1} />
        </div>
      </div>
      <Mono text="OFFICIAL TRANSACTIONS BETWEEN FED BANKS ONLY" at={only + 20} x={0} y={640} w={1920} align="center" size={28} />
      {f > gold ? (
        <div style={{position: 'absolute', left: 760, top: 690, display: 'flex', gap: 10}}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{width: 90, height: 50, background: C.hi, border: `5px solid ${C.ink}`, clipPath: 'polygon(14% 0, 86% 0, 100% 100%, 0 100%)', transform: `translateY(${(1 - pin(f, gold + i * 5, 12)) * -400}px)`}} />
          ))}
          <div style={{alignSelf: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.ink, marginLeft: 16}}>BACKED BY TREASURY GOLD</div>
        </div>
      ) : null}
      <Stamp text="ILLEGAL TO OWN" at={illegal + 6} x={960} y={500} rot={-8} size={76} />
    </Shake>
  );
};

export const C5f: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const act = useCue('signed the federal reserve act', 0.3);
  const made = useCue('so the biggest bill', 0.55);
  const look = useCue("look but don't touch", 0.82);
  return (
    <Shake hits={[look + 4]}>
      <Ground glow={C.hi} cx={960} cy={500} r={900} tone="#EADCBE" />
      <Headline text="CONNECT THE DOTS" at={0} x={110} y={90} size={90} />
      <Card x={140} y={300} w={560} at={act - 10} rot={-3} label="EXHIBIT A · 1913">
        <div style={{fontFamily: SLAB, fontSize: 46, color: C.ink, lineHeight: 1.05}}>Federal Reserve Act</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.over, marginTop: 10}}>SIGNED BY: WOODROW WILSON</div>
      </Card>
      <Card x={1160} y={260} w={620} at={made - 10} rot={3} label="EXHIBIT B · 1934">
        <div style={{position: 'relative', height: 245}}>
          <div style={{transform: 'scale(0.5)', transformOrigin: 'top left'}}>
            <div style={{position: 'relative', width: 1000, height: 460}}>
              <GoldNote x={20} y={0} w={1000} t={1} />
            </div>
          </div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>MADE FOR THE SYSTEM HE SIGNED INTO LAW</div>
      </Card>
      <RedString pts={[[700, 360], [960, 520], [1160, 330]]} at={made} len={22} />
      {f > look - 20 ? (
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: pin(f, look - 20, 12)}}>
          <path d="M420 860 Q960 960 1500 860" stroke={C.red} strokeWidth={22} fill="none" strokeLinecap="round" />
          <rect x={390} y={760} width={40} height={200} fill={C.hi} stroke={C.ink} strokeWidth={6} />
          <rect x={1490} y={760} width={40} height={200} fill={C.hi} stroke={C.ink} strokeWidth={6} />
        </svg>
      ) : null}
      <Stamp text="LOOK, DON'T TOUCH" at={look + 4} x={960} y={720} rot={-4} size={58} />
    </Shake>
  );
};

/* ===================== CHAPTER 6 ===================== */

export const C6a: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 40], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <Ground glow={C.blush} r={700} />
      <Headline text="BIGGEST → SMALLEST" at={0} x={0} y={140} size={96} center />
      <div style={{position: 'absolute', left: 960, top: 600, transform: `translate(-50%,-50%) scale(${lerp(1, 0.1, t)})`, opacity: 1 - t}}>
        <div style={{position: 'relative', width: 1000, height: 460}}>
          <GoldNote x={0} y={0} w={1000} t={1} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 600, transform: `translate(-50%,-50%) scale(${t})`}}>
        <svg width="320" height="320" viewBox="0 0 200 200">
          <Penny f={f} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const C6b: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const date = useCue('november 12', 0.1);
  const mint = useCue('philadelphia mint', 0.3);
  const run = useCue('232 year run', 0.75);
  return (
    <Shake hits={[mint + 30]}>
      <Ground glow={C.hi} cx={1350} cy={560} r={650} />
      <Card x={110} y={130} w={600} at={date} label="DATE OF RECORD">
        <div style={{fontFamily: FAT, fontSize: 96, color: C.ink, lineHeight: 1}}>NOV 12</div>
        <div style={{fontFamily: FAT, fontSize: 96, color: C.red, lineHeight: 1}}>2025</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.ink, marginTop: 10}}>PHILADELPHIA MINT</div>
      </Card>
      <Pop x={1340} y={420} at={mint}>
        <svg width="420" height="420" viewBox="0 0 200 200">
          <Penny f={f} />
        </svg>
      </Pop>
      <Stamp text="FINAL PENNY STRUCK" at={mint + 30} x={1340} y={700} rot={-6} size={56} />
      {f > run - 20 ? (
        <div style={{position: 'absolute', left: 110, top: 620, opacity: pin(f, run - 20, 10)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FAT, fontSize: 64, color: C.ink}}>
            1793
            <div style={{width: lerp(0, 380, pin(f, run - 16, 30, out)), height: 10, background: C.ink}} />
            2025
          </div>
          <div style={{fontFamily: SLAB, fontSize: 56, color: C.red, marginTop: 6}}>232 years. Done.</div>
        </div>
      ) : null}
      <Source text="U.S. MINT" x={114} y={880} at={mint} />
    </Shake>
  );
};

export const C6c: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cost = useCue('the cost of making', 0.2);
  const from = useCue('1.42', 0.35);
  const to = useCue('3.69', 0.5);
  const four = useCue('almost four cents', 0.65);
  const magic = useCue('magic trick', 0.88);
  const base = 820;
  const unit = 120;
  return (
    <Shake hits={[four + 30]}>
      <Ground glow={C.blush} cx={700} cy={600} r={700} />
      <Headline text="WHAT A PENNY COSTS" at={cost - 10} x={110} y={90} size={86} />
      <Mono text="COST TO MAKE ONE 1¢ COIN · U.S. MINT · PAST DECADE" at={cost} x={114} y={200} size={24} />
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <path d={`M150 ${base} H1100`} stroke={C.ink} strokeWidth={7} />
        <path d={`M150 ${base - unit} H1100`} stroke={C.red} strokeWidth={5} strokeDasharray="14 10" />
        <text x={1110} y={base - unit + 10} fontFamily={MONO} fontWeight={800} fontSize={26} fill={C.red}>FACE VALUE: 1¢</text>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0}}>
        {[
          {x: 260, v: 1.42, at: from, label: '10 YEARS AGO'},
          {x: 640, v: 3.69, at: to, label: 'NOW'},
        ].map((b, i) => {
          const t = pin(f, b.at, 20, out);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: b.x, top: base - b.v * unit * t, width: 240, height: b.v * unit * t, background: i ? C.copper : C.card2, border: `7px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.over}`}} />
              <div style={{position: 'absolute', left: b.x - 30, width: 300, textAlign: 'center', top: base - b.v * unit * t - 90, fontFamily: FAT, fontSize: 72, color: C.ink, opacity: t}}>{roll(f, b.at, 20, b.v, 2)}¢</div>
              <div style={{position: 'absolute', left: b.x - 30, width: 300, textAlign: 'center', top: base + 16, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink}}>{b.label}</div>
            </React.Fragment>
          );
        })}
      </div>
      <Card x={1280} y={300} w={520} at={four} label="THE MATH">
        <div style={{fontFamily: SLAB, fontSize: 46, color: C.ink, lineHeight: 1.1}}>Spend ~4¢</div>
        <div style={{fontFamily: SLAB, fontSize: 46, color: C.ink, lineHeight: 1.1}}>to make 1¢.</div>
      </Card>
      <Stamp text="LOSS" at={four + 30} x={1540} y={600} rot={-10} size={90} />
      {f > magic ? (
        <Sticky x={1200} y={760} at={magic} w={600} rot={-3}>
          A magic trick in reverse.
        </Sticky>
      ) : null}
    </Shake>
  );
};

const CALM: {t: string; cue: string}[] = [
  {t: 'Pennies are still legal tender', cue: 'still legal tender'},
  {t: '~300 billion still out there', cue: '300 billion'},
  {t: 'Stores can still price to the cent', cue: 'stores can still'},
  {t: 'Collector pennies: still made in small numbers', cue: 'the mint will even'},
];

export const C6d: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cues = CALM.map((c, i) => useCue(c.cue, 0.15 + i * 0.2));
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1500} cy={500} r={600} />
      <Headline text="DON'T PANIC." at={0} x={110} y={100} size={110} />
      <Card x={110} y={300} w={1200} at={cues[0] - 10} label="STATUS REPORT · YOUR PENNY JAR">
        {CALM.map((c, i) => (
          <div key={i} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 24, height: 104, borderTop: i ? `3px dashed ${C.ink}` : undefined}}>
            <div style={{width: 60, height: 60, border: `6px solid ${C.ink}`, borderRadius: 8, background: C.card, position: 'relative'}}>
              <Tick x={2} y={-14} at={cues[i]} size={64} color={C.billD} />
            </div>
            <div style={{fontFamily: SLAB, fontSize: 44, color: C.ink, opacity: f >= cues[i] - 4 ? 1 : 0.25}}>{c.t}</div>
          </div>
        ))}
      </Card>
      <Pop x={1590} y={560} at={cues[0]}>
        <svg width="380" height="380" viewBox="0 0 200 200">
          <path d="M40 40 H160 L150 190 H50 Z" fill="rgba(200,225,235,0.5)" stroke={C.ink} strokeWidth={7} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={70 + (i % 4) * 22} cy={170 - Math.floor(i / 4) * 22} r={14} fill={C.copper} stroke={C.ink} strokeWidth={4} />
          ))}
        </svg>
      </Pop>
    </AbsoluteFill>
  );
};

/* ===================== RECAP ===================== */

const RECAP: {t: string; cue: string}[] = [
  {t: 'The $100 outnumbers the $1', cue: 'the hundred outnumbers'},
  {t: 'Your cash is basically fabric', cue: 'your cash is basically'},
  {t: 'The $10 dies younger than the $1', cue: 'the ten dies'},
  {t: "A $100,000 bill you can't own", cue: "there's a 100,000"},
  {t: 'The penny: retired for costing too much', cue: 'and the penny got'},
];

export const R1: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const cues = RECAP.map((c, i) => useCue(c.cue, 0.15 + i * 0.17));
  return (
    <AbsoluteFill>
      <Ground glow={C.blush} cx={1500} cy={540} r={700} />
      <Headline text="CASE SUMMARY" at={0} x={110} y={90} size={100} />
      <Card x={110} y={250} w={1300} at={4} label="FINDINGS">
        {RECAP.map((c, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, height: 106, borderTop: i ? `3px dashed ${C.ink}` : undefined}}>
            <div style={{fontFamily: FAT, fontSize: 50, color: C.over, width: 60}}>{i + 1}</div>
            <div style={{fontFamily: SLAB, fontSize: 44, color: C.ink, opacity: f >= cues[i] - 4 ? 1 : 0.2}}>{c.t}</div>
            <div style={{position: 'relative', marginLeft: 'auto', width: 70, height: 70}}>
              <Tick x={0} y={0} at={cues[i]} size={66} />
            </div>
          </div>
        ))}
      </Card>
      {cues.map((c, i) => (
        <Sfx key={i} at={c} file="tick" volume={0.35} />
      ))}
      <Bill value="$1" x={1490} y={300} w={330} mood={f > cues[2] ? 'shock' : 'meh'} color={C.one} rot={6} />
      <Bill value="$100" x={1470} y={560} w={330} mood="smug" rot={-5} />
    </AbsoluteFill>
  );
};

export const R2: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const know = useCue("you'll know more", 0.4);
  return (
    <Shake hits={[know + 20]}>
      <Ground glow={C.hi} r={800} />
      <Headline text="NEXT TIME YOU OPEN" at={0} x={0} y={220} size={92} center />
      <Headline text="YOUR WALLET..." at={14} x={0} y={330} size={92} center hi={['WALLET...']} />
      <Mono text="YOU'LL KNOW MORE THAN ALMOST ANYONE AROUND YOU." at={know} x={0} y={500} w={1920} align="center" size={34} />
      <Stamp text="CASE CLOSED" at={know + 20} x={960} y={740} rot={-6} size={110} />
    </Shake>
  );
};

export const R3: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const sub = useCue('hit subscribe', 0.2);
  const topics = useCue('money science and tech', 0.55);
  const src = useCue('every source linked', 0.85);
  const press = f > sub + 20 && f < sub + 30;
  return (
    <AbsoluteFill>
      <Ground glow={C.blush} cx={960} cy={480} r={800} />
      <Headline text="NEW CASES EVERY WEEK" at={0} x={0} y={120} size={80} center />
      <Pop x={960} y={410} at={sub}>
        <div style={{position: 'relative'}}>
          <div style={{position: 'absolute', inset: 0, transform: 'translate(14px, 14px)', background: C.over, borderRadius: 999}} />
          <div style={{position: 'relative', background: f > sub + 24 ? C.ink : C.red, color: C.paper, fontFamily: BLACK, fontSize: 84, padding: '22px 80px', borderRadius: 999, border: `8px solid ${C.ink}`, transform: press ? 'translate(8px, 8px)' : undefined}}>
            {f > sub + 24 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
          </div>
        </div>
      </Pop>
      <Sfx at={sub + 22} file="tick" volume={0.5} />
      {['MONEY', 'SCIENCE', 'TECH'].map((t, i) => (
        <Pop key={t} x={560 + i * 400} y={640} at={topics + i * 6} rot={(i - 1) * 4}>
          <div style={{background: [C.hi, C.bill, C.blush][i], border: `6px solid ${C.ink}`, padding: '10px 34px', fontFamily: SLAB, fontSize: 52, color: C.ink, boxShadow: `8px 8px 0 ${C.over}`}}>{t}</div>
        </Pop>
      ))}
      <Mono text="EVERY SOURCE LINKED IN THE DESCRIPTION ↓" at={src} x={0} y={800} w={1920} align="center" size={32} />
    </AbsoluteFill>
  );
};

export const R4: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const old = useCue('how old is', 0.4);
  return (
    <AbsoluteFill>
      <Ground glow={C.hi} cx={1300} cy={540} r={700} />
      <Headline text="NOW CHECK YOUR WALLET." at={0} x={110} y={140} size={84} />
      <Headline text="HOW OLD IS YOUR" at={old} x={110} y={330} size={84} />
      <Headline text="OLDEST BILL?" at={old + 14} x={110} y={430} size={110} hi={['BILL?']} />
      <Bill value="$1" x={1180} y={560} w={560} mood="shock" color={C.one} />
      <div style={{position: 'absolute', left: 1220, top: 762, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.ink, background: C.hi, padding: '2px 10px', opacity: pin(f, old + 20, 10)}}>SERIES ????</div>
      <Circle cx={1310} cy={780} rx={130} ry={46} at={old + 30} />
      <Mono text="TELL US IN THE COMMENTS." at={old + 40} x={114} y={640} size={30} />
    </AbsoluteFill>
  );
};

export {Bill, DotNumeral};
