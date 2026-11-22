import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Desk} from './frame';
import {C, DISPLAY, Grain, Halftone, Note$, OLD, Stamp} from './kit';

/** YouTube thumbnail (render a still at frame 20, scale 2/3 = 1280x720). */
export const MoneyThumb: React.FC = () => (
  <AbsoluteFill>
    <Desk />
    {/* newspaper sheet */}
    <div style={{position: 'absolute', left: -40, top: 40, width: 1180, height: 1000, background: C.paper, transform: 'rotate(-3deg)', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', padding: '40px 70px', boxSizing: 'border-box', overflow: 'hidden'}}>
      <Grain id="thg" opacity={0.35} />
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 64, color: C.ink, textAlign: 'center', borderBottom: `6px double ${C.ink}`, paddingBottom: 10}}>The Wallet Gazette</div>
      <div style={{fontFamily: OLD, fontSize: 24, color: C.ink, opacity: 0.7, textAlign: 'center', marginTop: 8, letterSpacing: '0.2em'}}>★ EXTRA ★ EXTRA ★</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 196, lineHeight: 0.92, color: C.ink, marginTop: 40, letterSpacing: '-0.02em'}}>
        MORE
        <br />
        <span style={{color: C.red}}>$100s</span>
        <br />
        THAN $1s?
      </div>
    </div>
    {/* bills */}
    <div style={{position: 'absolute', left: 1050, top: 210, transform: 'rotate(10deg)', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.55))'}}>
      <Note$ value="100" w={820} id="th1" />
    </div>
    <div style={{position: 'absolute', left: 1240, top: 650, transform: 'rotate(-14deg)', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5)) grayscale(0.4) brightness(0.9)'}}>
      <Note$ value="1" w={480} id="th2" tone="worn" />
    </div>
    <div style={{position: 'absolute', left: 1300, top: 90}}>
      <Stamp text="True story" at={0} size={78} r={-8} />
    </div>
    <Halftone o={0.08} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 60%, rgba(0,0,0,0.45))'}} />
  </AbsoluteFill>
);
