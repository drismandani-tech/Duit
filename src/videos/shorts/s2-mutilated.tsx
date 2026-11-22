/** Short 2 · The Government Will Replace Your Destroyed Cash */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Lines, Note, Note$, OLD, OLD_I, Photo, Press, Stamp, TYPE, Typed, back, cl, lerp, out, prog, roll} from '../money/archive/kit';
import {Dog, Hourglass, Magnifier} from './art';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/mutilated.json';

/** Polygon with bite marks along the right edge. */
const bite = (seed: string, bites = 4) => {
  const pts: string[] = ['0% 0%'];
  for (let i = 0; i <= bites * 6; i++) {
    const y = (i / (bites * 6)) * 100;
    const k = (i % 6) / 6;
    const depth = Math.sin(k * Math.PI) * (10 + random(`${seed}${Math.floor(i / 6)}`) * 8);
    pts.push(`${100 - 6 - depth}% ${y}%`);
  }
  pts.push('0% 100%');
  return `polygon(${pts.join(',')})`;
};

/** Damaged $100 in different ways. */
const Damaged: React.FC<{kind: 'burned' | 'soaked' | 'chewed' | 'buried'; w: number; id: string}> = ({kind, w, id}) => {
  const h = w * (220 / 520);
  const base = <Note$ value="100" w={w} id={id} tone="worn" />;
  if (kind === 'chewed') return <div style={{clipPath: bite(id, 3), width: w, height: h}}>{base}</div>;
  if (kind === 'burned')
    return (
      <div style={{position: 'relative', width: w, height: h, clipPath: 'polygon(0 8%, 20% 0, 55% 6%, 78% 0, 92% 14%, 84% 40%, 96% 62%, 80% 100%, 40% 92%, 12% 100%, 4% 70%, 0 40%)'}}>
        {base}
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 50%, transparent 35%, rgba(60,25,5,0.75) 70%, #120800 92%)'}} />
      </div>
    );
  if (kind === 'soaked')
    return (
      <div style={{position: 'relative', width: w, height: h, transform: 'skewY(-3deg)'}}>
        <div style={{filter: 'hue-rotate(160deg) saturate(0.6) brightness(0.92)'}}>{base}</div>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 60%, rgba(40,80,120,0.35), transparent 60%), radial-gradient(ellipse at 75% 30%, rgba(40,80,120,0.3), transparent 50%)'}} />
      </div>
    );
  return (
    <div style={{position: 'relative', width: w, height: h, clipPath: 'polygon(0 0, 70% 0, 100% 20%, 100% 100%, 30% 100%, 0 80%)'}}>
      <div style={{filter: 'sepia(1) brightness(0.6)'}}>{base}</div>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 30%, rgba(60,40,20,0.8) 8%, transparent 20%), radial-gradient(circle at 70% 70%, rgba(60,40,20,0.8) 10%, transparent 24%), radial-gradient(circle at 85% 25%, rgba(60,40,20,0.6) 6%, transparent 16%)'}} />
    </div>
  );
};

/* 0 · "Your dog ate your hundred-dollar bill?" */
const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.07);
  const land = prog(f, 0, 8, out);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-140} s={s * lerp(1.25, 1, land)} r={1.2}>
        <Page w={940} h={1160} id="s2b0" pad="40px 46px">
          <Masthead left="VOL. I · NO. 3" right="PETS & FINANCE" />
          <div style={{marginTop: 26}}>
            <Press text="DOG EATS $100. OWNER *DEVASTATED.*" from={2} size={96} stagger={2} lh={0.96} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 34}}>
            <div style={{transform: `rotate(${-6 + Math.sin(f / 10) * 2}deg)`}}>
              <Photo w={430} h={300} caption="Exhibit A" r={0}>
                <Damaged kind="chewed" w={400} id="s2b0n" />
              </Photo>
            </div>
            <div style={{transform: `translateY(${Math.sin(f / 6) * 4}px)`}}>
              <Dog s={0.9} guilty={1} />
            </div>
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 28, color: C.faded, textAlign: 'center', marginTop: 20}}>Suspect declined to comment. Suspect is a dog.</div>
          <div style={{display: 'flex', gap: 30, marginTop: 24}}>
            <Lines n={6} w={410} seed="s2b0a" />
            <Lines n={6} w={410} seed="s2b0b" />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "The U.S. government has an office for that. Seriously." */
const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const ser = useCue('seriously', 0.75);
  const s = usePush(d, 1, 1.1);
  return (
    <AbsoluteFill>
      <VDesk tone="#1B140E" />
      <Center y={-120} s={s}>
        <div style={{position: 'relative', width: 760, height: 1180, background: 'linear-gradient(90deg, #4A3322, #5E4330 50%, #4A3322)', border: `10px solid #2B1D12`, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
          {/* frosted glass panel */}
          <div style={{position: 'absolute', left: 70, right: 70, top: 70, height: 560, background: 'linear-gradient(160deg, rgba(235,228,210,0.92), rgba(205,198,180,0.85))', border: '8px solid #2B1D12', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 30, boxSizing: 'border-box'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.12em'}}>U.S. GOVERNMENT</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 70, color: C.ink, textAlign: 'center', lineHeight: 1.02, marginTop: 20}}>
              <Typed text="Department of “My Dog Ate It”" from={4} cps={1.4} />
            </div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, marginTop: 24}}>(not its real name)</div>
          </div>
          <div style={{position: 'absolute', right: 60, top: 700, width: 70, height: 70, borderRadius: 35, background: 'radial-gradient(circle at 35% 35%, #F1D48A, #9A7420)', border: `4px solid ${C.ink}`}} />
          <div style={{position: 'absolute', left: 70, right: 70, top: 830, height: 280, border: '6px solid #2B1D12'}} />
        </div>
      </Center>
      <Center y={430} r={-6}>
        <Note text="seriously." at={ser} size={110} color={C.paper} />
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "It's the Mutilated Currency Division at the Bureau of Engraving and Printing." */
const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bep = useCue('bureau of', 0.5);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-150} s={s} r={-1}>
        <Page w={920} h={1100} id="s2b2" pad="60px 56px" tone="#EFE6D0" fold={false}>
          <div style={{fontFamily: TYPE, fontSize: 28, color: C.faded, letterSpacing: '0.1em', textAlign: 'center'}}>WASHINGTON, D.C.</div>
          <div style={{borderTop: `3px solid ${C.ink}`, borderBottom: `3px solid ${C.ink}`, margin: '24px 0', padding: '30px 0'}}>
            <Press text="THE MUTILATED CURRENCY *DIVISION*" from={0} size={98} stagger={3} />
          </div>
          <div style={{fontFamily: OLD, fontSize: 40, color: C.ink, textAlign: 'center', opacity: prog(f, bep, 10)}}>
            part of the
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, lineHeight: 1.05, marginTop: 10}}>Bureau of Engraving and Printing</div>
            <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, marginTop: 10}}>the folks who print the money</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="REAL OFFICE" at={bep + 16} size={60} r={-8} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 3 · "Burned, soaked, chewed by animals, even rotted from being buried in the backyard." */
const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const soak = useCue('soaked', 0.2);
  const chew = useCue('chewed', 0.4);
  const bur = useCue('even rotted', 0.65);
  const items: {k: 'burned' | 'soaked' | 'chewed' | 'buried'; at: number; x: number; y: number; r: number; cap: string}[] = [
    {k: 'burned', at: 0, x: -200, y: -470, r: -5, cap: 'Burned'},
    {k: 'soaked', at: soak, x: 200, y: -170, r: 4, cap: 'Soaked'},
    {k: 'chewed', at: chew, x: -190, y: 130, r: -3, cap: 'Chewed'},
    {k: 'buried', at: bur, x: 190, y: 430, r: 5, cap: 'Buried'},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      {items.map((it, i) => {
        const t = prog(f, it.at, 10, out);
        if (f < it.at) return null;
        return (
          <Center key={i} y={it.y + (1 - t) * -900} r={it.r * t} s={lerp(1.3, 1, t)}>
            <div style={{transform: `translateX(${it.x}px)`}}>
              <Photo w={520} h={250} caption={it.cap}>
                {it.k === 'burned' ? <div style={{position: 'absolute', inset: 0, background: `rgba(255,120,30,${0.15 + Math.sin(f / 3) * 0.08})`, mixBlendMode: 'screen'}} /> : null}
                <Damaged kind={it.k} w={470} id={`s2b3${i}`} />
              </Photo>
            </div>
          </Center>
        );
      })}
    </AbsoluteFill>
  );
};

/* 4 · "Examiners study what's left, and if clearly more than half of the bill is there..." */
const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const half = useCue('more than half', 0.45);
  const full = useCue('full value', 0.85);
  const fill = interpolate(f, [half - 6, half + 24], [0, 0.62], {...cl, easing: Easing.out(Easing.cubic)});
  const mx = Math.sin(f / 18) * 160;
  const my = Math.cos(f / 23) * 60;
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-150}>
        <Page w={960} h={1120} id="s2b4" pad="36px 44px" tone={C.paper2}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>EXAMINATION REPORT</div>
          <div style={{position: 'relative', height: 420, marginTop: 20, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            {[0, 1, 2, 3, 4].map((k) => {
              const t = prog(f, 4 + k * 4, 30, out);
              const sx = (k - 2) * 150;
              return (
                <div key={k} style={{position: 'absolute', left: 140 + k * 120 + (1 - t) * sx, top: 90 + (1 - t) * (random(`fy${k}`) - 0.5) * 200, width: 120, height: 260, overflow: 'hidden', transform: `rotate(${(1 - t) * (random(`fr${k}`) - 0.5) * 40}deg)`}}>
                  <div style={{marginLeft: -k * 120}}>
                    <div style={{transform: 'rotate(0deg)'}}>
                      <Note$ value="100" w={600} id={`s2b4n${k}`} tone="worn" />
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{position: 'absolute', left: 300 + mx, top: 60 + my}}>
              <Magnifier s={1.1} />
            </div>
          </div>
          <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 40, color: C.ink, marginTop: 16}}>Bill present:</div>
          <div style={{position: 'relative', height: 90, border: `4px solid ${C.ink}`, marginTop: 10, background: C.paper}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: fill > 0.5 ? C.green : C.red}} />
            <div style={{position: 'absolute', left: '50%', top: -20, bottom: -20, width: 6, background: C.ink}} />
            <div style={{position: 'absolute', left: '50%', top: -66, transform: 'translateX(-50%)', fontFamily: TYPE, fontSize: 30, color: C.ink}}>50%</div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 70}}>
            <Stamp text="FULL VALUE" at={full} size={100} color={C.green} r={-7} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "For free." */
const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-240 + shake(f, 6, 18, 10)}>
        <div style={{background: C.paper, padding: '60px 70px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)'}}><Stamp text="FREE" at={0} size={260} r={-10} color={C.green} /></div>
      </Center>
      <Center y={60}>
        <div style={{fontFamily: OLD_I, fontSize: 48, color: C.paper, opacity: prog(f, 10, 10)}}>No fee. It's a free public service.</div>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "They get over 22,000 requests a year, worth more than 35 million dollars." */
const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const worth = useCue('worth more', 0.55);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      {/* envelopes piling up */}
      {new Array(14).fill(0).map((_, i) => {
        const at = i * 3;
        const t = prog(f, at, 10, out);
        return f < at ? null : (
          <div key={i} style={{position: 'absolute', left: 60 + random(`ex${i}`) * 760, top: 1180 + random(`ey${i}`) * 150 - (1 - t) * 1200, width: 260, height: 160, background: C.manila, border: `3px solid ${C.ink}`, transform: `rotate(${(random(`er${i}`) - 0.5) * 40}deg)`, boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 80, background: `linear-gradient(160deg, transparent 49%, ${C.ink} 50%, transparent 52%), linear-gradient(200deg, transparent 49%, ${C.ink} 50%, transparent 52%)`, opacity: 0.6}} />
          </div>
        );
      })}
      <Center y={-260} s={s} r={1}>
        <Page w={900} h={900} id="s2b6" pad="40px 46px">
          <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 40, color: C.ink, textAlign: 'center'}}>EVERY YEAR, ON AVERAGE</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 190, color: C.red, textAlign: 'center', lineHeight: 1.05}}>{Number(roll(f, 0, 30, 22000, 0)).toLocaleString('en-US')}+</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, textAlign: 'center'}}>REQUESTS</div>
          <div style={{borderTop: `3px solid ${C.ink}`, margin: '30px 0'}} />
          <div style={{opacity: f >= worth - 4 ? 1 : 0.15}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.green, textAlign: 'center', lineHeight: 1}}>${Number(roll(f, worth - 4, 26, 35, 0))}M+</div>
            <div style={{fontFamily: OLD_I, fontSize: 34, color: C.faded, textAlign: 'center', marginTop: 10}}>in damaged cash</div>
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · "The catch? It can take six months to three years." */
const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const six = useCue('six months', 0.4);
  const three = useCue('three years', 0.8);
  const sand = interpolate(f, [six, d], [0, 1], cl);
  const page = Math.floor(interpolate(f, [six, d], [0, 30], cl));
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-560}>
        <Press text="THE *CATCH?*" from={0} size={130} color={C.paper} />
      </Center>
      <Center y={-170}>
        <div style={{display: 'flex', alignItems: 'center', gap: 60}}>
          <Hourglass t={sand} s={1.3} />
          <div style={{position: 'relative', width: 380, height: 430}}>
            <div style={{position: 'absolute', inset: 0, background: C.paper, border: `5px solid ${C.ink}`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
              <div style={{background: C.red, height: 90, fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: C.paper, textAlign: 'center', lineHeight: '90px'}}>{months[page % 12]}</div>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 150, color: C.ink, textAlign: 'center', marginTop: 30}}>{2026 + Math.floor(page / 12)}</div>
            </div>
            {/* a page tearing off */}
            <div style={{position: 'absolute', inset: 0, background: C.paper2, border: `5px solid ${C.ink}`, transformOrigin: 'top center', transform: `perspective(800px) rotateX(${((f * 9) % 90)}deg)`, opacity: f > six ? 0.8 : 0}} />
          </div>
        </div>
      </Center>
      <Center y={330}>
        <div style={{display: 'flex', gap: 30, fontFamily: DISPLAY, fontWeight: 900, fontSize: 76, color: C.paper}}>
          <span style={{opacity: f >= six ? 1 : 0}}>6 MONTHS</span>
          <span style={{opacity: f >= three ? 1 : 0, color: '#FFB199'}}>→ 3 YEARS</span>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 8 · "And if you wrecked it on purpose to scam them? They keep it." */
const B8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const keep = useCue('they keep it', 0.75);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170} s={s} r={-1.5}>
        <Page w={900} h={1080} id="s2b8" pad="40px 46px" tone={C.paper2}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>CLAIM REVIEW</div>
          <div style={{fontFamily: OLD, fontSize: 36, color: C.ink, marginTop: 30, lineHeight: 1.5}}>
            <div>Damage: <span style={{fontFamily: HAND, fontSize: 52, color: '#1C3A8A'}}>“totally an accident”</span></div>
            <div>Scissors found: <span style={{fontFamily: HAND, fontSize: 52, color: '#1C3A8A'}}>yes</span></div>
            <div>Bill cut into 300 tiny stars: <span style={{fontFamily: HAND, fontSize: 52, color: '#1C3A8A'}}>yes</span></div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 40, transform: 'rotate(-4deg)'}}>
            <div style={{opacity: 0.8}}>
              <Note$ value="100" w={560} id="s2b8n" tone="worn" />
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="DENIED" at={12} size={130} r={-12} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="KEPT AS EVIDENCE" at={keep} size={60} r={4} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 9 · "So, good boy. Just... stay away from the wallet." */
const B9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const stay = useCue('stay away', 0.6);
  const halo = prog(f, 6, 16, back);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170} s={s}>
        <Page w={920} h={1100} id="s2b9" pad="40px 46px">
          <Masthead left="PETS & FINANCE" right="FINAL EDITION" size={72} />
          <div style={{marginTop: 20}}>
            <Press text="GOOD BOY *CLEARED*" from={0} size={104} />
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
            <Dog s={1.2} halo={halo} />
          </div>
          <div style={{position: 'absolute', right: 60, bottom: 90, transform: 'rotate(8deg)', opacity: f >= stay ? 1 : 0}}>
            <div style={{width: 300, height: 190, background: '#5A3A22', border: `5px solid ${C.ink}`, borderRadius: 18, position: 'relative'}}>
              <div style={{position: 'absolute', left: 20, right: 20, top: 30, height: 10, background: '#3F2716'}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 50, bottom: 70}}>
            <Stamp text="KEEP AWAY" at={stay + 6} size={58} r={-8} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_MUTILATED: ShortDef = {
  id: 'mutilated',
  voice: 'shorts/mutilated-voice.mp3',
  captions,
  music: {file: 'on-the-flip', gain: 0.9},
  script: `Your dog ate your hundred-dollar bill? The U.S. government has an office for that. Seriously. It's the Mutilated Currency Division at the Bureau of Engraving and Printing. Burned, soaked, chewed by animals, even rotted from being buried in the backyard. Examiners study what's left, and if clearly more than half of the bill is there, you can get the full value back. For free. They get over 22,000 requests a year, worth more than 35 million dollars. The catch? It can take six months to three years. And if you wrecked it on purpose to scam them? They keep it. So, good boy. Just... stay away from the wallet.`,
  beats: [
    {anchor: 'your dog ate', C: B0, sfx: [{at: 0, file: 'thud', volume: 0.5}, {at: 4, file: 'press', volume: 0.4}]},
    {anchor: 'the us government', C: B1, trans: 'whip'},
    {anchor: "it's the mutilated", C: B2, trans: 'flip'},
    {anchor: 'burned soaked', C: B3, trans: 'burn', sfx: [{at: 0, file: 'thud', volume: 0.3}]},
    {anchor: 'examiners study', C: B4, trans: 'slide'},
    {anchor: 'for free', C: B5, trans: 'zoom'},
    {anchor: 'they get over', C: B6, trans: 'rise', sfx: [{at: 3, file: 'paper', volume: 0.3}, {at: 15, file: 'paper', volume: 0.3}]},
    {anchor: 'the catch', C: B7, trans: 'ink', sfx: [{at: 20, file: 'tick', volume: 0.3}, {at: 40, file: 'tick', volume: 0.3}, {at: 60, file: 'tick', volume: 0.3}]},
    {anchor: 'and if you wrecked', C: B8, trans: 'slide'},
    {anchor: 'so good boy', C: B9, trans: 'drop', sfx: [{at: 10, file: 'ding', volume: 0.3}]},
  ],
};
