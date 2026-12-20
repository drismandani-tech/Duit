/**
 * Week 5 · Short 1 (money): "This $100,000 Bill Is Real. You Can't Own It."
 * Visual upgrade: leather/wood photo textures (Poly Haven CC0), 3D card flip, gold dust, odometer numbers,
 * risers + boom drops from the SFX kit. Safe zone: text x 86..886, y <= 1459; main object above 1248.
 */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, DISPLAY, HAND, Note, Note$, Stamp, TYPE, back, cl, lerp, out, prog} from '../money/archive/kit';
import {Wallet} from './art-money';
import {SP, ShortDef, shake, useCue} from './engine';
import {Cam, pop} from './s4-venus-v5';
import {HookArt} from './s5-neutron-v5';
import {Burst} from './hook';
import {BOX, CAP_TOP, QCard, R, Row, SHook, STitle, Src, useQuestionAt} from './week4-money';
import {Dust, Flip3D, Odo, Panel, S5, Shadow, Shine, Small, TexBG} from './week5-kit';
import billCaps from './captions/bill.json';

const GOLD = '#C9892B';
const ORANGE = '#D9772A';

/** Original illustration of the 1934 $100,000 gold certificate (stylized, not a reproduction). */
export const GoldCert: React.FC<{w?: number; side?: 'front' | 'back'}> = ({w = 760, side = 'front'}) => {
  const h = w * 0.425;
  if (side === 'back') {
    return (
      <svg width={w} height={h} viewBox="0 0 520 221" style={{display: 'block', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
        <rect width="520" height="221" fill="#F4E3C0" />
        <rect x="8" y="8" width="504" height="205" fill="none" stroke={ORANGE} strokeWidth="6" />
        {new Array(14).fill(0).map((_, i) => (
          <circle key={i} cx="260" cy="110" r={18 + i * 8} fill="none" stroke={ORANGE} strokeOpacity={0.35} strokeWidth="2" />
        ))}
        <text x="260" y="128" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="56" fill={ORANGE}>100000</text>
        <text x="260" y="196" textAnchor="middle" fontFamily={TYPE} fontSize="14" letterSpacing="3" fill={ORANGE}>FOR TRANSFERS BETWEEN FEDERAL RESERVE BANKS</text>
      </svg>
    );
  }
  return (
    <svg width={w} height={h} viewBox="0 0 520 221" style={{display: 'block', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
      <defs>
        <pattern id="gcGuil" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5 Q2.5 0 5 5 T10 5" fill="none" stroke={GOLD} strokeOpacity="0.45" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="520" height="221" fill="#F6EBD2" />
      <rect x="6" y="6" width="508" height="209" fill="url(#gcGuil)" />
      <rect x="22" y="22" width="476" height="177" fill="#F8EFDB" stroke={GOLD} strokeWidth="3" />
      <text x="260" y="48" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="19" fill={C.ink} letterSpacing="1.5">THE UNITED STATES OF AMERICA</text>
      <text x="260" y="70" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="17" fill={GOLD} letterSpacing="4">GOLD CERTIFICATE</text>
      <ellipse cx="260" cy="130" rx="48" ry="56" fill="#EFE0BF" stroke={C.ink} strokeWidth="2.5" />
      <path d="M260 92 c 17 0 27 14 27 30 c 0 18 -12 30 -27 30 c -15 0 -27 -12 -27 -30 c 0 -16 10 -30 27 -30 Z" fill="#6B5A44" />
      <path d="M214 178 c 10 -22 28 -28 46 -28 c 18 0 36 6 46 28 Z" fill="#4C3F30" />
      <text x="260" y="198" textAnchor="middle" fontFamily={TYPE} fontSize="11" fill={C.ink} letterSpacing="2">WILSON</text>
      <text x="64" y="66" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="26" fill={GOLD}>100000</text>
      <text x="456" y="66" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="26" fill={GOLD}>100000</text>
      <text x="64" y="190" textAnchor="middle" fontFamily={DISPLAY} fontWeight={900} fontSize="26" fill={GOLD}>100000</text>
      <circle cx="420" cy="140" r="30" fill="none" stroke={ORANGE} strokeWidth="4" />
      {new Array(16).fill(0).map((_, i) => (
        <line key={i} x1={420 + Math.cos((i / 16) * Math.PI * 2) * 22} y1={140 + Math.sin((i / 16) * Math.PI * 2) * 22} x2={420 + Math.cos((i / 16) * Math.PI * 2) * 30} y2={140 + Math.sin((i / 16) * Math.PI * 2) * 30} stroke={ORANGE} strokeWidth="2.5" />
      ))}
      <text x="128" y="132" textAnchor="middle" fontFamily={DISPLAY} fontWeight={700} fontSize="13" fill={C.ink}>ONE HUNDRED</text>
      <text x="128" y="150" textAnchor="middle" fontFamily={DISPLAY} fontWeight={700} fontSize="13" fill={C.ink}>THOUSAND DOLLARS</text>
      <text x="128" y="170" textAnchor="middle" fontFamily={TYPE} fontSize="10" fill={C.faded}>SERIES OF 1934</text>
    </svg>
  );
};

/** The certificate floating in 3D: slow turn + full flip, gold shine. */
const FloatingCert: React.FC<{w?: number; flipAt?: number; spin?: number}> = ({w = 820, flipAt = -1, spin = 1}) => {
  const f = useCurrentFrame();
  const flip = flipAt >= 0 ? interpolate(f, [flipAt, flipAt + 24], [0, 360], {...cl, easing: out}) : 0;
  const deg = Math.sin(f / 26) * 14 * spin + flip;
  return (
    <div style={{transform: `translateY(${Math.sin(f / 18) * 10}px) rotate(${Math.sin(f / 40) * 2 - 3}deg)`}}>
      <Flip3D deg={deg} tilt={8} w={w} h={w * 0.425} front={<div style={{position: 'relative'}}><GoldCert w={w} /><Shine every={70} w={w} h={w * 0.425} /></div>} back={<GoldCert w={w} side="back" />} />
    </div>
  );
};

/* 0 · HOOK "This is a $100,000 bill. And it's real." */
const B0: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <HookArt d={d}>
        <TexBG src="brown_leather" tint="rgba(60,30,10,0.45)" size={900} />
        <Burst color="rgba(255,206,120,0.12)" />
        <Dust n={34} seed="b0" />
        <Shadow w={820} y={1150} />
        <div style={{position: 'absolute', left: 90, top: 640}}>
          <FloatingCert w={900} />
        </div>
        <Row y={1080}>
          <Panel r={-2} pad="6px 26px 10px">
            <Odo to={100000} at={0} len={40} prefix="$" size={104} color={C.red} />
          </Panel>
        </Row>
      </HookArt>
      <SHook kicker="SERIES OF 1934" size={96}>
        THIS <R>$100,000</R> BILL IS REAL
      </SHook>
      <S5 at={0} file="riser-1s-soft" volume={0.35} />
      <S5 at={38} file="impact-heavy-hard" volume={0.5} />
      <S5 at={20} file="money-notes" volume={0.35} />
    </AbsoluteFill>
  );
};

/* 1 · "But you're not allowed to own one." (2nd hook: tension) */
const B1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bars = prog(f, 4, 10, back);
  return (
    <AbsoluteFill style={{transform: `translateX(${shake(f, 14, 18)}px)`}}>
      <TexBG src="dark_wooden_planks" tint="rgba(20,14,10,0.55)" />
      <Cam d={d} from={1.06} to={1}>
        <div style={{position: 'absolute', left: 110, top: 600}}>
          <GoldCert w={860} />
        </div>
        {new Array(7).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 120 + i * 140, top: lerp(-900, 440, bars), width: 38, height: 720, background: 'linear-gradient(90deg,#3a3a3a,#bdbdbd 40%,#5a5a5a)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)', borderRadius: 8}} />
        ))}
      </Cam>
      <STitle text="YOU CAN'T *OWN* ONE" size={118} />
      <Row y={990}>
        <div style={{transform: `scale(${pop(f, 14)}) rotate(-8deg)`, background: C.paper, border: `6px solid ${C.ink}`, padding: '8px 30px'}}>
          <Stamp text="ILLEGAL TO OWN" at={14} size={88} r={-4} />
        </div>
      </Row>
      <S5 at={4} file="mechanical-lock-heavy" volume={0.6} />
      <S5 at={14} file="cinematic-slam-big" volume={0.4} />
      <Src text="BUREAU OF ENGRAVING AND PRINTING" y={1225} at={16} />
    </AbsoluteFill>
  );
};

/** Simple columned bank building. */
const Bank: React.FC<{label: string; s?: number}> = ({label, s = 1}) => (
  <svg width={300 * s} height={300 * s} viewBox="0 0 300 300">
    <path d="M20 90 L150 20 L280 90 Z" fill={C.paper} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
    <rect x="30" y="90" width="240" height="22" fill={C.paper2} stroke={C.ink} strokeWidth="6" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={46 + i * 46} y="118" width="24" height="120" fill={C.paper} stroke={C.ink} strokeWidth="5" />
    ))}
    <rect x="20" y="238" width="260" height="28" fill={C.paper2} stroke={C.ink} strokeWidth="6" />
    <text x="150" y="292" textAnchor="middle" fontFamily={TYPE} fontSize="26" fill={C.paper}>{label}</text>
  </svg>
);

const GoldBar: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={120 * s} height={60 * s} viewBox="0 0 120 60">
    <path d="M18 10 H102 L118 52 H2 Z" fill="#E2B13C" stroke="#6B4A10" strokeWidth="5" strokeLinejoin="round" />
    <path d="M24 16 H96" stroke="#FFF1B8" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/* 2 · "It never touched a wallet. It only moved between Federal Reserve banks, to pay for gold." */
const B2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const move = useCue('only moved', 0.4);
  const gold = useCue('pay for gold', 0.8);
  const x = interpolate(f, [move, move + 50], [0, 1], {...cl, easing: out});
  const showBanks = f >= move - 4;
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(50,30,14,0.4)" size={1100} />
      <Cam d={d} from={1} to={1.06}>
        {!showBanks ? (
          <div style={{position: 'absolute', left: 188, top: 650}}>
            <Wallet s={1.1}>
              <div style={{position: 'absolute', left: 120, top: 40, transform: `translateY(${lerp(80, 0, prog(f, 0, 10, out))}px) rotate(-6deg)`}}>
                <GoldCert w={380} />
              </div>
            </Wallet>
            <svg width={760} height={760} viewBox="0 0 760 760" style={{position: 'absolute', left: -28, top: -170, transform: `scale(${f >= 8 ? lerp(1.4, 1, prog(f, 8, 10, back)) : 0})`, transformOrigin: 'center'}}>
              <circle cx="380" cy="380" r="330" fill="none" stroke={C.red} strokeWidth="44" />
              <line x1="147" y1="147" x2="613" y2="613" stroke={C.red} strokeWidth="44" strokeLinecap="round" />
            </svg>
          </div>
        ) : (
          <>
            <div style={{position: 'absolute', left: 30, top: 700, transform: `scale(${pop(f, move - 4)})`}}>
              <Bank label="FED BANK" s={1.35} />
            </div>
            <div style={{position: 'absolute', left: 640, top: 700, transform: `scale(${pop(f, move)})`}}>
              <Bank label="FED BANK" s={1.35} />
            </div>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              <path d="M230 720 Q540 440 850 720" fill="none" stroke={C.paper} strokeWidth="8" strokeDasharray="22 18" strokeDashoffset={-f * 3} />
            </svg>
            <div style={{position: 'absolute', left: lerp(90, 630, x), top: 560 - Math.sin(x * Math.PI) * 170, transform: `rotate(${lerp(-12, 12, x)}deg)`}}>
              <GoldCert w={360} />
            </div>
            {f >= gold - 2
              ? [0, 1, 2].map((i) => (
                  <div key={i} style={{position: 'absolute', left: 640 + i * 90, top: 1110 - i * 10, transform: `scale(${pop(f, gold + i * 4)})`}}>
                    <GoldBar s={1.4} />
                  </div>
                ))
              : null}
          </>
        )}
      </Cam>
      {!showBanks ? <STitle text="NEVER IN A *WALLET*" size={112} /> : <STitle text="BANK TO BANK, FOR *GOLD*" size={104} delay={move - 4} />}
      <S5 at={8} file="cinematic-slam-big" volume={0.35} />
      <S5 at={move} file="whoosh-slow-soft" volume={0.45} />
      {[0, 1, 2].map((i) => (
        <S5 key={i} at={gold + i * 4} file="impact-medium-firm" volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};

/* 3 · "1934. Woodrow Wilson on the front. About 42,000 printed." */
const B3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const wil = useCue('woodrow wilson', 0.35);
  const printed = useCue('about 42000', 0.7);
  const stack = Math.min(14, Math.max(0, Math.floor((f - printed) / 2)));
  return (
    <AbsoluteFill>
      <TexBG src="brown_leather" tint="rgba(50,26,10,0.5)" size={900} />
      <Dust n={20} seed="b3" />
      <Cam d={d} from={1.05} to={1}>
        <div style={{position: 'absolute', left: 100, top: 420, transform: `rotate(-4deg) scale(${pop(f, 0)})`}}>
          <Panel pad="10px 40px 14px">
            <Small>SERIES OF</Small>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 190, color: C.red, lineHeight: 1}}>1934</div>
          </Panel>
        </div>
        {f >= wil - 4 ? (
          <div style={{position: 'absolute', left: 560, top: 380, transform: `rotate(5deg) scale(${pop(f, wil - 4)})`}}>
            <svg width={340} height={420} viewBox="0 0 340 420">
              <rect x="10" y="10" width="320" height="400" fill={C.paper} stroke={C.ink} strokeWidth="8" />
              <ellipse cx="170" cy="190" rx="120" ry="150" fill="#E8D7B2" stroke={GOLD} strokeWidth="8" />
              <path d="M170 90 c 40 0 62 32 62 70 c 0 42 -28 70 -62 70 c -34 0 -62 -28 -62 -70 c 0 -38 22 -70 62 -70 Z" fill="#6B5A44" />
              <path d="M72 330 c 22 -56 62 -72 98 -72 c 36 0 76 16 98 72 Z" fill="#4C3F30" />
              <text x="170" y="390" textAnchor="middle" fontFamily={TYPE} fontSize="30" fill={C.ink}>W. WILSON</text>
            </svg>
          </div>
        ) : null}
        {new Array(stack).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 170 + (i % 2) * 8, top: 900 - i * 12}}>
            <GoldCert w={680} />
          </div>
        ))}
      </Cam>
      <Row y={1160}>
        {f >= printed - 2 ? (
          <Panel r={1.5} pad="6px 26px 10px">
            <Odo to={42000} at={printed} len={26} prefix="~" suffix=" PRINTED" size={74} color={C.red} />
          </Panel>
        ) : null}
      </Row>
      <S5 at={0} file="foley-paper-slide" volume={0.5} />
      <S5 at={wil - 4} file="impact-medium-firm" volume={0.4} />
      {new Array(7).fill(0).map((_, i) => (
        <S5 key={i} at={printed + i * 4} file="money-notes" volume={0.2} trim={8} />
      ))}
    </AbsoluteFill>
  );
};

/* 4 · "42,000 times 100,000? That's 4.2 billion dollars... in paper." (own math) */
const B4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const bil = useCue('thats 42 billion', 0.45);
  const paper = useCue('in paper', 0.8);
  const t = prog(f, 0, 12, back);
  return (
    <AbsoluteFill style={{transform: `translate(${shake(f, bil + 10, 16)}px, ${shake(f + 3, bil + 10, 10)}px)`}}>
      <TexBG src="dark_wooden_planks" tint="rgba(30,18,8,0.5)" />
      <Burst color="rgba(255,206,120,0.10)" />
      <Cam d={d} from={1} to={1.07}>
        <div style={{position: 'absolute', left: 86, right: 194, top: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
          <Panel r={-2} style={{transform: `rotate(-2deg) scale(${lerp(0.6, 1, t)})`}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 128, color: C.ink, lineHeight: 1}}>42,000</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, color: C.faded, lineHeight: 1}}>× $100,000</div>
          </Panel>
          {f >= bil - 4 ? (
            <Panel r={2} bg={C.paper} style={{transform: `rotate(2deg) scale(${pop(f, bil - 4)})`}}>
              <Odo to={4.2} at={bil - 4} len={16} prefix="$" suffix=" BILLION" size={120} color={C.red} dec={1} />
            </Panel>
          ) : null}
        </div>
        {f >= paper - 6
          ? new Array(16).fill(0).map((_, i) => {
              const y = interpolate(f, [paper - 6 + i * 2, paper + 40 + i * 2], [-300, 1500], cl);
              return (
                <div key={i} style={{position: 'absolute', left: 40 + ((i * 137) % 900), top: y, transform: `rotate(${(f + i * 40) * (i % 2 ? 2 : -2)}deg)`}}>
                  <GoldCert w={240} />
                </div>
              );
            })
          : null}
      </Cam>
      <Row y={1180}>
        <Note text="our math: 42,000 × $100,000" at={bil + 8} size={42} color="#FFD9A0" />
      </Row>
      <S5 at={bil - 40} file="riser-1s-strong" volume={0.4} />
      <S5 at={bil - 2} file="boom-drop-medium" volume={0.55} />
      <S5 at={paper - 6} file="money-notes" volume={0.4} />
    </AbsoluteFill>
  );
};

/* 5 · "And one bill from back then is worth over 2 million dollars today." (own math, CPI) */
const B5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const today = useCue('2 million', 0.55);
  const fill = interpolate(f, [8, today], [0.08, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <TexBG src="wood_table_001" tint="rgba(40,24,10,0.45)" size={1100} />
      <Cam d={d} from={1.04} to={1}>
        <div style={{position: 'absolute', left: 150, top: 380, height: 760, display: 'flex', gap: 60, alignItems: 'flex-end'}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 240, height: 640 * 0.05, background: GOLD, border: `6px solid ${C.ink}`}} />
            <Panel pad="6px 14px" r={0}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52}}>1934</div>
              <Small size={26}>$100,000</Small>
            </Panel>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 300, height: 640 * fill, background: `linear-gradient(180deg, #F3C84E, ${GOLD})`, border: `6px solid ${C.ink}`, boxShadow: '0 0 40px rgba(255,200,80,0.5)'}} />
            <Panel pad="6px 14px" r={0}>
              <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: C.red}}>TODAY</div>
              <Small size={26}>OVER $2 MILLION</Small>
            </Panel>
          </div>
        </div>
      </Cam>
      {f < today - 6 ? <STitle text="ONE BILL, *TODAY*:" size={116} /> : <STitle text="OVER *$2* *MILLION*" size={120} delay={today - 6} />}
      <Row y={1200}>
        <Note text="our math: U.S. inflation (CPI) ×24 since 1934" at={today + 6} size={38} color="#FFD9A0" />
      </Row>
      <S5 at={8} file="transform-fill" volume={0.45} />
      <S5 at={today - 4} file="money-register" volume={0.5} />
    </AbsoluteFill>
  );
};

/* 6 · "Honestly? The fanciest receipt ever printed." (channel opinion) */
const B6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const out2 = interpolate(f, [4, 40], [0, 1], {...cl, easing: out});
  return (
    <AbsoluteFill>
      <TexBG src="brown_leather" tint="rgba(40,20,8,0.45)" size={900} />
      <Cam d={d} from={1} to={1.05}>
        <div style={{position: 'absolute', left: 170, top: 470, width: 740, height: 170, background: '#3B3530', border: `6px solid ${C.ink}`, borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: 70, right: 70, top: 108, height: 20, background: '#111', borderRadius: 9}} />
          <div style={{position: 'absolute', right: 30, top: 26, width: 26, height: 26, borderRadius: 13, background: '#5BD16B', boxShadow: '0 0 16px #5BD16B'}} />
        </div>
        <div style={{position: 'absolute', left: 250, top: 580, width: 580, height: 660 * out2, overflow: 'hidden'}}>
          <div style={{position: 'absolute', bottom: 0, left: 0, transformOrigin: 'top left'}}>
            <div style={{width: 580, background: '#FBF6EA', padding: '20px 26px', boxSizing: 'border-box', fontFamily: TYPE, fontSize: 34, color: C.ink, lineHeight: 1.5}}>
              <div style={{textAlign: 'center', fontWeight: 700}}>*** RECEIPT ***</div>
              <div>GOLD .............. $100,000</div>
              <div>FROM: FED BANK</div>
              <div>TO:&nbsp;&nbsp; FED BANK</div>
              <div style={{marginTop: 10}}>
                <GoldCert w={528} />
              </div>
              <div style={{textAlign: 'center', marginTop: 8}}>THANK YOU! 1934</div>
            </div>
          </div>
        </div>
      </Cam>
      <STitle text="THE FANCIEST *RECEIPT*" size={100} />
      <Row y={1300}>
        <Note text="— honestly" at={30} size={46} color="#FFD9A0" />
      </Row>
      <S5 at={4} file="digital-scan-clear" volume={0.35} />
    </AbsoluteFill>
  );
};

/* 7 · "And the kicker: it's still the biggest bill the U.S. has ever made. Because..." -> question, loop */
const B7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const big = useCue('biggest bill', 0.4);
  const q = useQuestionAt(d);
  const vals = ['$1', '$100', '$1,000', '$10,000'];
  return (
    <AbsoluteFill>
      <TexBG src="dark_wooden_planks" tint="rgba(26,16,8,0.5)" />
      <Burst color="rgba(255,206,120,0.12)" />
      <Dust n={30} seed="b7" />
      <Cam d={d} from={1.06} to={1}>
        <div style={{position: 'absolute', left: 70, top: 440, display: 'flex', flexDirection: 'column', gap: 16}}>
          {vals.map((v, i) => (
            <div key={v} style={{transform: `translateX(${lerp(-900, 0, prog(f, i * 3, 10, out))}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
              <Note$ value={v} w={290 + i * 50} id={`b7${i}`} tone="worn" />
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 330, top: 760, transform: `rotate(-6deg) scale(${f >= big - 4 ? lerp(0.3, 1, prog(f, big - 4, 12, back)) : 0})`}}>
          <GoldCert w={700} />
          <Shine every={50} w={700} h={298} />
        </div>
      </Cam>
      {f < q ? (
        f < big - 4 ? <STitle text="AND THE *KICKER*..." size={112} /> : <STitle text="THE *BIGGEST* U.S. BILL EVER" size={104} delay={big - 4} />
      ) : null}
      <QCard q="WHICH ONE?" a="$100K BILL" b="1,000 × $100" at={q} />
      <S5 at={big - 30} file="riser-1s-soft" volume={0.35} />
      <S5 at={big - 4} file="cinematic-drum-big" volume={0.45} />
      <S5 at={q} file="whoosh-medium-medium" volume={0.4} />
    </AbsoluteFill>
  );
};

export const SHORT_BILL: ShortDef = {
  id: 'bill',
  voice: 'shorts/bill-voice.mp3',
  captions: billCaps as Caption[],
  music: {file: 'regulate', gain: 1.16},
  script: '',
  hookOwnsText: true,
  loop: true,
  captionTop: CAP_TOP,
  captionBox: BOX,
  beats: [
    {anchor: 'this is a', C: B0},
    {anchor: 'but youre not allowed', C: B1, trans: 'drop'},
    {anchor: 'it never touched', C: B2, trans: 'whip', sfx: [{at: 0, file: 'w5/whoosh-fast-hard', volume: 0.35}]},
    {anchor: '1934', C: B3, trans: 'ink'},
    {anchor: '42000 times', C: B4, trans: 'zoom'},
    {anchor: 'and one bill', C: B5, trans: 'flip'},
    {anchor: 'honestly the fanciest', C: B6, trans: 'slide'},
    {anchor: 'and the kicker', C: B7, trans: 'ink', sfx: [{at: 0, file: 'w5/whoosh-medium-medium', volume: 0.4}]},
  ],
};

void HAND;
