/** Short 3 · Why Do Coins Have Ridges? */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, HAND, Lines, Note, Note$, OLD, OLD_I, Pencil, Press, Stamp, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Coin, CoinEdge, FileTool, Shady} from './art';
import {Center, Masthead, Page, SP, ShortDef, VDesk, shake, useCue, usePush} from './engine';
import captions from './captions/ridges.json';

/* 0 · "Those tiny ridges on your quarter?" */
const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, d], [1.25, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-420} s={z}>
        <div style={{transform: `rotate(${Math.sin(f / 20) * 8}deg)`}}>
          <Coin s={1.6} label="25¢" shine={(f % 50) / 50} />
        </div>
      </Center>
      <Center y={70}>
        <div style={{position: 'relative'}}>
          <CoinEdge w={900} shift={f * 0.03} />
          <div style={{position: 'absolute', left: 120, top: -110}}>
            <Note text="these little guys →" at={10} size={64} color={C.paper} />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 1 · "They were built to stop thieves." */
const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const s = usePush(d, 1, 1.07);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-150} s={s} r={-1.5}>
        <Page w={880} h={1120} id="s3b1" pad="46px 50px" tone="#E8D9B4" fold={false}>
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 170, color: C.ink, textAlign: 'center', lineHeight: 0.9, letterSpacing: '0.04em'}}>WANTED</div>
          <div style={{fontFamily: OLD, fontWeight: 700, fontSize: 40, color: C.ink, textAlign: 'center', borderTop: `4px solid ${C.ink}`, borderBottom: `4px solid ${C.ink}`, padding: '8px 0', marginTop: 14}}>FOR CRIMES AGAINST COINS</div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
            <div style={{border: `5px solid ${C.ink}`, background: C.paper3, padding: 10}}>
              <Shady s={1.1} />
            </div>
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 34, color: C.ink, textAlign: 'center', marginTop: 20}}>Known as “The Coin Shaver”</div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, display: 'flex', justifyContent: 'center'}}>
            <Stamp text="STOPPED BY RIDGES" at={14} size={62} r={-8} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 2 · "U.S. dimes, quarters and half dollars used to be made of real silver. Ninety percent silver." */
const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const q = useCue('quarters', 0.15);
  const h = useCue('half dollars', 0.3);
  const ninety = useCue('90', 0.7);
  const coins = [
    {at: 0, label: '10¢', s: 0.75, x: -340},
    {at: q, label: '25¢', s: 0.95, x: -20},
    {at: h, label: '50¢', s: 1.1, x: 320},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-560}>
        <Press text="REAL *SILVER*" from={0} size={130} color={C.paper} />
      </Center>
      {coins.map((c, i) => {
        const t = prog(f, c.at, 12, back);
        return f < c.at ? null : (
          <Center key={i} y={-160 + (1 - t) * 200}>
            <div style={{transform: `translateX(${c.x}px) scale(${t})`, opacity: Math.min(1, t * 2)}}>
              <Coin s={c.s} label={c.label} tone="#D9DDE3" shine={((f + i * 15) % 45) / 45} />
            </div>
          </Center>
        );
      })}
      <Center y={260}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, opacity: f >= ninety ? 1 : 0, transform: `scale(${f >= ninety ? lerp(1.4, 1, prog(f, ninety, 10, out)) : 1})`}}>
          <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 190, color: '#E6E9EE', textShadow: '0 6px 20px rgba(0,0,0,0.6)'}}>90%</span>
          <span style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 80, color: C.paper}}>SILVER</span>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 3 · "So sneaky people would file a little metal off the edge, keep the shavings..." */
const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const fileAt = useCue('file a little', 0.25);
  const keep = useCue('keep the shavings', 0.75);
  const rub = f > fileAt ? Math.sin((f - fileAt) / 2.2) * 60 : 0;
  return (
    <AbsoluteFill>
      <VDesk tone="#1A120C" />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 35% at 50% 38%, rgba(255,220,150,0.25), transparent 70%)'}} />
      <Center y={-430}>
        <div style={{transform: `translateX(${-200 + Math.sin(f / 30) * 10}px) rotate(-4deg)`}}>
          <Shady s={0.85} />
        </div>
      </Center>
      <Center y={-90}>
        <div style={{position: 'relative', width: 700, height: 420}}>
          <div style={{position: 'absolute', left: 200, top: 40}}>
            <Coin s={1.15} label="25¢" tone="#D9DDE3" shaved={prog(f, fileAt, 60) * 0.9} />
          </div>
          <div style={{position: 'absolute', left: 300 + rub, top: 0, transform: 'rotate(-28deg)', opacity: f >= fileAt - 6 ? 1 : 0}}>
            <FileTool s={0.9} />
          </div>
          {/* silver dust */}
          {new Array(26).fill(0).map((_, i) => {
            const st = fileAt + i * 2;
            if (f < st) return null;
            const t = (f - st) / 30;
            return <div key={i} style={{position: 'absolute', left: 520 + random(`dx${i}`) * 80 + t * 40, top: 110 + t * t * 500, width: 7, height: 7, borderRadius: 4, background: '#E4E7EC', opacity: Math.max(0, 1 - t * 0.6), boxShadow: '0 0 6px #fff'}} />;
          })}
        </div>
      </Center>
      <Center y={330}>
        <div style={{position: 'relative', transform: `translateX(220px) scale(${f >= keep ? lerp(1.3, 1, prog(f, keep, 10, back)) : 0.001})`}}>
          <svg width="220" height="220" viewBox="0 0 220 220">
            <path d="M60 70 C 20 120, 20 200, 110 205 C 200 200, 200 120, 160 70 Z" fill="#8A6A44" stroke={C.ink} strokeWidth="6" />
            <path d="M60 70 L160 70 M80 50 L110 70 L140 50" stroke={C.ink} strokeWidth="6" fill="none" />
            <text x="110" y="160" textAnchor="middle" fontFamily="serif" fontWeight="900" fontSize="50" fill={C.paper}>
              Ag
            </text>
          </svg>
          <div style={{position: 'absolute', left: -330, top: 70}}>
            <Note text="the shavings stash" at={keep + 4} size={60} color={C.paper} />
          </div>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* 4 · "and still spend the coin at full value. Free money!" */
const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const free = useCue('free money', 0.7);
  const slide = prog(f, 4, 20, out);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-170}>
        <Page w={940} h={1060} id="s3b4" pad="40px 46px" tone={C.paper}>
          <div style={{fontFamily: TYPE, fontSize: 30, color: C.ink, letterSpacing: '0.1em', textAlign: 'center'}}>GENERAL STORE · RECEIPT</div>
          <div style={{borderTop: `3px dashed ${C.ink}`, margin: '20px 0'}} />
          {[
            ['1 loaf of bread', '25¢'],
            ['Paid with', '1 quarter*'],
          ].map(([a, b], i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: TYPE, fontSize: 40, color: C.ink, marginTop: 14, opacity: prog(f, 4 + i * 8, 8)}}>
              <span>{a}</span>
              <span>{b}</span>
            </div>
          ))}
          <div style={{fontFamily: OLD_I, fontSize: 28, color: C.faded, marginTop: 14}}>*slightly lighter than usual</div>
          <div style={{position: 'relative', height: 380, marginTop: 20}}>
            <div style={{position: 'absolute', left: lerp(-300, 300, slide), top: 30}}>
              <Coin s={1.05} label="25¢" tone="#D9DDE3" shaved={0.8} />
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <Stamp text="PAID IN FULL" at={22} size={70} r={-6} color={C.green} />
          </div>
        </Page>
      </Center>
      <Center y={-760} r={-6}>
        <Note text="free money!" at={free} size={120} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 5 · "That's why coins got ridges. It's called reeding, and if someone shaved the edge, you'd spot it instantly." */
const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const reed = useCue('called reeding', 0.3);
  const shaved = useCue('if someone shaved', 0.6);
  const spot = useCue('spot it', 0.85);
  const gap = prog(f, shaved, 16);
  const circle = prog(f, spot, 18);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-150}>
        <Page w={960} h={1100} id="s3b5" pad="40px 40px" tone="#DCE3E6" fold={false}>
          <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(40,70,110,0.12) 2px, transparent 2px), linear-gradient(90deg, rgba(40,70,110,0.12) 2px, transparent 2px)', backgroundSize: '40px 40px'}} />
          <div style={{position: 'relative'}}>
            <div style={{fontFamily: TYPE, fontSize: 30, color: '#28466E', letterSpacing: '0.1em', textAlign: 'center'}}>FIG. 1 · THE ANTI-SHAVING DEVICE</div>
            <Press text="RIDGES = *ALARM*" from={0} size={104} />
            <div style={{position: 'relative', marginTop: 60, display: 'flex', justifyContent: 'center'}}>
              <CoinEdge w={860} shift={0.4} gap={gap} />
              <Pencil w={340} h={240} t={circle} style={{left: 330, top: -30}} d="M60 120 C 30 40, 300 10, 320 110 C 330 200, 90 230, 50 150 C 35 110, 90 70, 160 60" />
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40, padding: '0 30px'}}>
              <div style={{opacity: f >= reed ? 1 : 0.15}}>
                <div style={{fontFamily: HAND, fontSize: 64, color: '#28466E'}}>“reeding”</div>
                <div style={{fontFamily: OLD_I, fontSize: 30, color: C.ink}}>the ridges’ real name</div>
              </div>
              <div style={{opacity: f >= shaved ? 1 : 0.15, textAlign: 'right'}}>
                <div style={{fontFamily: HAND, fontSize: 64, color: C.red}}>shaved spot</div>
                <div style={{fontFamily: OLD_I, fontSize: 30, color: C.ink}}>no ridges left</div>
              </div>
            </div>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 60}}>
              <Stamp text="CAUGHT!" at={spot + 6} size={120} r={-8} />
            </div>
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 6 · "Then in 1965, America took the silver out of dimes and quarters." */
const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const out1 = useCue('took the silver', 0.5);
  const s = usePush(d, 1, 1.06);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160 + shake(f, 2, 14, 8)} s={s} r={1.2}>
        <Page w={940} h={1100} id="s3b6" pad="40px 46px">
          <Masthead left="JULY 1965" right="WASHINGTON" />
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 260, color: C.red, textAlign: 'center', lineHeight: 1, marginTop: 20}}>1965</div>
          <Press text="SILVER PULLED FROM DIMES AND QUARTERS" from={out1} size={84} stagger={2} />
          <div style={{fontFamily: OLD_I, fontSize: 30, color: C.faded, textAlign: 'center', marginTop: 18, opacity: prog(f, out1 + 20, 10)}}>The Coinage Act of 1965 switches to copper-nickel “sandwich” coins.</div>
          <div style={{display: 'flex', gap: 30, marginTop: 30}}>
            <Lines n={7} w={410} seed="s3b6a" />
            <Lines n={7} w={410} seed="s3b6b" />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

/* 7 · "Today they're copper and nickel, nothing worth stealing." */
const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const nothing = useCue('nothing worth', 0.7);
  const split = prog(f, 6, 22, out);
  const layers = [
    {c: '#C9CCD1', l: 'copper-nickel face'},
    {c: '#B8733E', l: 'pure copper core'},
    {c: '#C9CCD1', l: 'copper-nickel face'},
  ];
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-540}>
        <Press text="THE *SANDWICH* COIN" from={0} size={104} color={C.paper} />
      </Center>
      <Center y={-170}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          {layers.map((L, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, transform: `translateY(${(i - 1) * split * 70}px)`}}>
              <div style={{width: 640, height: i === 1 ? 130 : 60, background: `linear-gradient(180deg, #fff 0%, ${L.c} 35%, #5C5E63 100%)`, border: `5px solid ${C.ink}`, borderRadius: 16}} />
              <div style={{width: 280, fontFamily: HAND, fontSize: 48, color: C.paper, opacity: split}}>{L.l}</div>
            </div>
          ))}
        </div>
      </Center>
      <Center y={250}>
        <div style={{background: C.paper, padding: '40px 50px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)', opacity: f >= nothing ? 1 : 0}}><Stamp text="WORTH STEALING: NOPE" at={nothing} size={64} r={-5} /></div>
      </Center>
    </AbsoluteFill>
  );
};

/* 8 · "But the ridges stayed anyway." */
const B8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-330}>
        <div style={{transform: `rotate(${f * 1.2}deg)`}}>
          <Coin s={1.8} label="25¢" />
        </div>
      </Center>
      <Center y={180}>
        <Press text="THE RIDGES *STAYED.*" from={4} size={110} color={C.paper} />
      </Center>
      <Center y={400} r={-4}>
        <Note text="¯\_(o_o)_/¯" at={16} size={90} color="#FFB199" />
      </Center>
    </AbsoluteFill>
  );
};

/* 9 · "Want more weird money facts? The full video drops tomorrow." */
const B9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tom = useCue('drops tomorrow', 0.6);
  const s = usePush(d, 1, 1.05);
  return (
    <AbsoluteFill>
      <VDesk />
      <Center y={-160} s={s} r={-1}>
        <Page w={940} h={1100} id="s3b9" pad="40px 46px">
          <Masthead left="SATURDAY EDITION" right="FULL VIDEO" />
          <div style={{fontFamily: TYPE, fontSize: 34, color: C.red, textAlign: 'center', marginTop: 26, letterSpacing: '0.12em'}}>COMING TOMORROW</div>
          <div style={{marginTop: 14}}>
            <Press text="THERE ARE MORE *$100* BILLS THAN *$1* BILLS" from={0} size={88} stagger={2} />
          </div>
          <div style={{fontFamily: OLD_I, fontSize: 34, color: C.faded, textAlign: 'center', marginTop: 16}}>…and other weird money facts</div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 20, marginTop: 40}}>
            <div style={{transform: 'rotate(-6deg)'}}>
              <Note$ value="100" w={400} id="s3b9a" />
            </div>
            <div style={{transform: 'rotate(5deg) translateY(30px)'}}>
              <Note$ value="1" w={400} id="s3b9b" tone="worn" />
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 70}}>
            <Stamp text="DON'T MISS IT" at={tom} size={80} r={-6} />
          </div>
        </Page>
      </Center>
    </AbsoluteFill>
  );
};

export const SHORT_RIDGES: ShortDef = {
  id: 'ridges',
  voice: 'shorts/ridges-voice.mp3',
  captions,
  music: {file: 'high-noon', gain: 0.84},
  script: `Those tiny ridges on your quarter? They were built to stop thieves. U.S. dimes, quarters and half dollars used to be made of real silver. Ninety percent silver. So sneaky people would file a little metal off the edge, keep the shavings, and still spend the coin at full value. Free money! That's why coins got ridges. It's called reeding, and if someone shaved the edge, you'd spot it instantly. Then in 1965, America took the silver out of dimes and quarters. Today they're copper and nickel, nothing worth stealing. But the ridges stayed anyway. Want more weird money facts? The full video drops tomorrow.`,
  beats: [
    {anchor: 'those tiny ridges', C: B0, sfx: [{at: 0, file: 'ding', volume: 0.35}]},
    {anchor: 'they were built', C: B1, trans: 'drop'},
    {anchor: 'us dimes', C: B2, trans: 'ink', sfx: [{at: 8, file: 'ding', volume: 0.25}]},
    {anchor: 'so sneaky people', C: B3, trans: 'slide'},
    {anchor: 'and still spend', C: B4, trans: 'whip', sfx: [{at: 4, file: 'whoosh', volume: 0.25}]},
    {anchor: "that's why coins", C: B5, trans: 'flip'},
    {anchor: 'then in 1965', C: B6, trans: 'drop', sfx: [{at: 4, file: 'press', volume: 0.4}]},
    {anchor: "today they're copper", C: B7, trans: 'zoom'},
    {anchor: 'but the ridges stayed', C: B8, trans: 'slide'},
    {anchor: 'want more weird', C: B9, trans: 'rise'},
  ],
};
