/** Facebook Reel covers for week 5: big text in the middle (safe from 4:5 / 1:1 crops). */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Burst, HookHeadline} from './hook';
import {TexBG} from './week5-kit';
import {GoldCert} from './w5-bill';
import {XTree} from './w5-tree';
import {Trefoil} from './art-science';

const COVERS5 = {
  bill: {tex: 'brown_leather', kicker: 'SERIES OF 1934', text: 'THIS *$100,000* BILL IS REAL', size: 118, art: <GoldCert w={860} />},
  tree: {tex: 'dark_wooden_planks', kicker: '1 GALLON = 3.8 LITERS', text: 'YOUR TREE DRINKS A *GALLON* A DAY', size: 112, art: <XTree s={1.0} />},
  smoke: {tex: 'white_plaster_rough_01', kicker: 'ON PURPOSE', text: 'YOUR SMOKE DETECTOR IS *RADIOACTIVE*', size: 104, art: <Trefoil s={2.2} />},
};

export const CoverWeek5: React.FC<{id: keyof typeof COVERS5}> = ({id}) => {
  const c = COVERS5[id];
  return (
    <AbsoluteFill>
      <TexBG src={c.tex} size={1000} />
      <Burst color="rgba(255,214,150,0.14)" />
      <div style={{position: 'absolute', top: 1080, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{c.art}</div>
      <HookHeadline kicker={c.kicker} text={c.text} size={c.size} y={470} />
    </AbsoluteFill>
  );
};
