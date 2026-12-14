/**
 * Week 2 (science) re-cut, v2: stronger hook, ~30 s.
 * Same voiceovers, trimmed with scripts/cut-voice.mjs (ranges in cuts-v2.json).
 * Beat 0 of each Short is new: full headline readable on frame 0, motion from frame 1.
 */
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {C, DISPLAY, TYPE, cl, out} from '../money/archive/kit';
import {Balance, Banana, Geiger, Mountain, SugarCube, Trefoil, Venus} from './art-science';
import {Center, SP, ShortDef, VDesk} from './engine';
import {Burst, HookHeadline, HookZoom, cutCaptions} from './hook';
import cuts from './cuts-v2.json';
import venusCaps from './captions/venus.json';
import neutronCaps from './captions/neutron.json';
import bananaCaps from './captions/banana.json';
import * as V from './s4-venus';
import * as N from './s5-neutron';
import * as B from './s6-banana';

const Tag: React.FC<{big: string; small: string; color: string; size: number}> = ({big, small, color, size}) => (
  <div style={{background: C.paper, border: `5px solid ${C.ink}`, padding: '10px 26px 14px', textAlign: 'center', boxShadow: '0 14px 30px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: size, color, lineHeight: 1}}>{big}</div>
    <div style={{fontFamily: TYPE, fontSize: 26, color: C.faded, letterSpacing: '0.1em'}}>{small}</div>
  </div>
);


/** Desk calendar stuck on MONDAY, pages tearing off fast (everyday anchor for Venus). */
const DeskCal: React.FC<{s?: number}> = ({s = 1}) => {
  const f = useCurrentFrame();
  const k = (f % 8) / 8;
  const page = (n: number, extra: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', inset: 0, background: C.paper, border: `5px solid ${C.ink}`, display: 'flex', flexDirection: 'column', alignItems: 'center', ...extra}}>
      <div style={{width: '100%', background: C.red, color: C.paper, fontFamily: TYPE, fontSize: 34, textAlign: 'center', padding: '6px 0', letterSpacing: '0.12em'}}>MONDAY</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1.1}}>{n}</div>
    </div>
  );
  const n = 1 + Math.floor(f / 8);
  return (
    <div style={{position: 'relative', width: 230 * s, height: 220 * s, transform: `scale(${s}) rotate(8deg)`, transformOrigin: 'top left', filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.6))'}}>
      {page(n + 1)}
      {page(n, {transformOrigin: 'top center', transform: `translateY(${-k * 260}px) rotate(${k * -14}deg)`, opacity: k > 0.8 ? (1 - k) * 5 : 1})}
    </div>
  );
};

/* Venus hook · "On Venus, a day is longer than a year." */
const VenusHook: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const gt = interpolate(f, [0, 8], [1.5, 1], {...cl, easing: out});
  return (
    <HookZoom headline={<HookHeadline kicker="NOT A TYPO" text="A *DAY* ON VENUS IS LONGER THAN A *YEAR*" size={118} />}>
      <VDesk tone="#2A170C" />
      <Burst color="rgba(255,170,90,0.16)" />
      <Center y={120}>
        <div style={{transform: `rotate(${-f * 0.4}deg)`}}>
          <Venus s={2} spin={-f * 1.2} face="hot" />
        </div>
      </Center>

      <Center y={560}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <DeskCal s={1.1} />
          <div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.paper, transform: `scale(${gt})`, textShadow: '0 8px 24px rgba(0,0,0,0.7)'}}>=</div>
          <Tag big="4 MONTHS" small="ONE MONDAY ON VENUS" color={C.red} size={84} />
        </div>
      </Center>
    </HookZoom>
  );
};

/* Neutron hook · "This sugar cube weighs as much as a mountain." */
const NeutronHook: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 5) * 9 * Math.exp(-f / 40);
  return (
    <HookZoom headline={<HookHeadline kicker="1 SUGAR CUBE = 1 MOUNTAIN?" text="THIS SUGAR CUBE WEIGHS AS MUCH AS A *MOUNTAIN*" size={108} />}>
      <VDesk tone="#120E14" />
      <Burst color="rgba(140,200,255,0.12)" />
      <Center y={300} s={0.95}>
        <Balance w={1000} tilt={tilt} left={<SugarCube s={0.85} glow={0.6 + Math.sin(f / 4) * 0.2} />} right={<Mountain w={330} />} />
      </Center>
    </HookZoom>
  );
};

/* Banana hook · "Your banana is radioactive." */
const BananaHook: React.FC<SP> = () => {
  const f = useCurrentFrame();
  const v = 0.55 + Math.abs(Math.sin(f / 2.3)) * 0.3 + random(`bh${f}`) * 0.12;
  const pulse = 1 + Math.abs(Math.sin(f / 4)) * 0.08;
  return (
    <HookZoom headline={<HookHeadline kicker="YES, THE ONE IN YOUR KITCHEN" text="YOUR BANANA IS *RADIOACTIVE*" size={128} />}>
      <VDesk tone="#1E1A0A" />
      <Burst color="rgba(242,207,74,0.16)" />
      <Center y={220}>
        <div style={{position: 'relative', transform: `rotate(${Math.sin(f / 6) * 6}deg)`}}>
          <Banana s={2.1} />
          <div style={{position: 'absolute', right: -60, top: -60, transform: `scale(${pulse}) rotate(${f * 2}deg)`}}>
            <Trefoil s={0.85} />
          </div>
        </div>
      </Center>
      <Center y={700}>
        <Geiger v={v} s={0.75} />
      </Center>
    </HookZoom>
  );
};

const ticks = (n: number, every: number, file = 'tick', volume = 0.45) => new Array(n).fill(0).map((_, i) => ({at: i * every + Math.round(random(`t${i}`) * 3), file, volume}));

export const SHORT_VENUS_V2: ShortDef = {
  ...V.SHORT_VENUS,
  id: 'venus-v2',
  voice: 'shorts/venus-v2-voice.mp3',
  captions: cutCaptions(venusCaps, cuts.venus as [number, number][]),
  hookOwnsText: true,
  beats: [
    {anchor: 'on venus a day', C: VenusHook, sfx: [{at: 0, file: 'press', volume: 0.5}, {at: 3, file: 'stamp', volume: 0.35}]},
    {anchor: 'venus takes 225', C: V.B1, trans: 'ink'},
    {anchor: 'but it spins', C: V.B2, trans: 'zoom'},
    {anchor: 'venus spins backwards', C: V.B4, trans: 'whip'},
    {anchor: 'thanks to that', C: V.B5, trans: 'flip'},
    {anchor: 'so a single monday', C: V.B6, trans: 'slide'},
    {anchor: 'follow for more', C: V.B9, trans: 'rise'},
  ],
};

export const SHORT_NEUTRON_V2: ShortDef = {
  ...N.SHORT_NEUTRON,
  id: 'neutron-v2',
  voice: 'shorts/neutron-v2-voice.mp3',
  captions: cutCaptions(neutronCaps, cuts.neutron as [number, number][]),
  hookOwnsText: true,
  beats: [
    {anchor: 'this sugar cube', C: NeutronHook, sfx: [{at: 0, file: 'thud', volume: 0.5}, {at: 2, file: 'ding', volume: 0.3}]},
    {anchor: 'well it would', C: N.B1, trans: 'zoom', sfx: [{at: 4, file: 'flash', volume: 0.3}]},
    {anchor: 'when a giant star', C: N.B2, trans: 'ink'},
    {anchor: 'up to two times', C: N.B3, trans: 'flip'},
    {anchor: 'its so dense', C: N.B4, trans: 'drop', sfx: [{at: 4, file: 'press', volume: 0.4}]},
    {anchor: 'so one lump', C: N.B6, trans: 'slide'},
    {anchor: 'your spoon', C: N.B7, trans: 'zoom', sfx: [{at: 26, file: 'thud', volume: 0.45}]},
    {anchor: 'follow for more', C: N.B8, trans: 'rise'},
  ],
};

export const SHORT_BANANA_V2: ShortDef = {
  ...B.SHORT_BANANA,
  id: 'banana-v2',
  voice: 'shorts/banana-v2-voice.mp3',
  captions: cutCaptions(bananaCaps, cuts.banana as [number, number][]),
  hookOwnsText: true,
  beats: [
    {anchor: 'your banana is', C: BananaHook, sfx: [{at: 0, file: 'press', volume: 0.45}, ...ticks(10, 7)]},
    {anchor: 'bananas are packed', C: B.B2, trans: 'ink'},
    {anchor: 'so every banana', C: B.B3, trans: 'slide'},
    {anchor: 'is that a lot', C: B.B4, trans: 'whip'},
    {anchor: 'according to the epa', C: B.B5, trans: 'flip'},
    {anchor: 'so keep eating', C: B.B7, trans: 'slide', sfx: [{at: 40, file: 'thud', volume: 0.45}]},
    {anchor: 'follow for more', C: B.B8, trans: 'rise'},
  ],
};

/* ---------- Facebook covers: text kept in the centre so 4:5 / 1:1 crops still show it ---------- */
const COVERS = {
  venus: {tone: '#2A170C', burst: 'rgba(255,170,90,0.16)', kicker: 'ONE MONDAY ≈ 4 MONTHS', text: 'A *DAY* ON VENUS IS LONGER THAN A *YEAR*', size: 112, art: <Venus s={2} face="hot" />},
  neutron: {tone: '#120E14', burst: 'rgba(140,200,255,0.12)', kicker: 'ONE SUGAR CUBE...', text: 'WEIGHS AS MUCH AS A *MOUNTAIN*', size: 120, art: <div style={{display: 'flex', alignItems: 'flex-end', gap: 40}}><SugarCube s={1.5} glow={0.7} /><div style={{fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, color: C.paper}}>=</div><Mountain w={460} /></div>},
  banana: {tone: '#1E1A0A', burst: 'rgba(242,207,74,0.16)', kicker: 'YES, THE ONE IN YOUR KITCHEN', text: 'YOUR BANANA IS *RADIOACTIVE*', size: 128, art: <div style={{position: 'relative'}}><Banana s={2.1} /><div style={{position: 'absolute', right: -70, top: -50}}><Trefoil s={0.7} /></div></div>},
};

export const CoverV2: React.FC<{id: keyof typeof COVERS}> = ({id}) => {
  const c = COVERS[id];
  return (
    <AbsoluteFill>
      <VDesk tone={c.tone} />
      <Burst color={c.burst} />
      <div style={{position: 'absolute', top: 1180, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{c.art}</div>
      <HookHeadline kicker={c.kicker} text={c.text} size={c.size} y={470} />
    </AbsoluteFill>
  );
};

/* ---------- v4: seamless loops (no "follow" outro, last line flows into the hook) ---------- */
const loopOf = (def: ShortDef, key: string, caps: typeof venusCaps): ShortDef => ({
  ...def,
  id: key,
  voice: `shorts/${key}-voice.mp3`,
  captions: cutCaptions(caps, (cuts as unknown as Record<string, [number, number][]>)[key]),
  loop: true,
  beats: def.beats.filter((b) => b.anchor !== 'follow for more'),
});
export const SHORT_VENUS_LOOP = loopOf(SHORT_VENUS_V2, 'venus-loop', venusCaps);
export const SHORT_NEUTRON_LOOP = loopOf(SHORT_NEUTRON_V2, 'neutron-loop', neutronCaps);
export const SHORT_BANANA_LOOP = loopOf(SHORT_BANANA_V2, 'banana-loop', bananaCaps);
