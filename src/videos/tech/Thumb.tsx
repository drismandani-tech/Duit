import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Desk} from './frame';
import {C, DISPLAY, Grain, Halftone, OLD, Stamp} from './kit';
import {BlackHoleHD, PhoneHD} from './artHD';
import {SpaceHD} from './scenesI';

/** YouTube thumbnail for the tech long video (render a still at frame 20). */
export const TechThumb: React.FC = () => (
  <AbsoluteFill>
    <Desk />
    {/* space window with the black hole */}
    <div style={{position: 'absolute', right: -60, top: 60, width: 1000, height: 1000, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 18px #F4EEDF, 0 50px 120px rgba(0,0,0,0.7)'}}>
      <SpaceHD />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <BlackHoleHD size={820} spin={40} />
      </AbsoluteFill>
    </div>
    {/* newspaper with the claim */}
    <div style={{position: 'absolute', left: -30, top: 70, width: 1040, height: 940, background: C.paper, transform: 'rotate(-3deg)', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', padding: '36px 64px', boxSizing: 'border-box', overflow: 'hidden'}}>
      <Grain id="tth" opacity={0.35} />
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: C.ink, textAlign: 'center', borderBottom: `6px double ${C.ink}`, paddingBottom: 10}}>The Hidden Mechanics Gazette</div>
      <div style={{fontFamily: OLD, fontSize: 24, color: C.ink, opacity: 0.7, textAlign: 'center', marginTop: 8, letterSpacing: '0.2em'}}>★ EXTRA ★ EXTRA ★</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 210, lineHeight: 0.9, color: C.ink, marginTop: 50, letterSpacing: '-0.02em'}}>
        <span style={{color: C.red}}>BLACK</span>
        <br />
        <span style={{color: C.red}}>HOLE</span>
        <br />
        WI-FI?
      </div>
    </div>
    {/* phone with Wi-Fi in front */}
    <div style={{position: 'absolute', left: 1020, top: 330, transform: 'rotate(8deg)', filter: 'drop-shadow(0 40px 50px rgba(0,0,0,0.65))'}}>
      <PhoneHD h={700} bars={3} glow={1} />
    </div>
    <div style={{position: 'absolute', left: 1380, top: 860}}>
      <Stamp text="True story" at={0} size={76} r={-8} />
    </div>
    <Halftone o={0.07} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 60%, rgba(0,0,0,0.45))'}} />
  </AbsoluteFill>
);
