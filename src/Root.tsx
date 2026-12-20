import {Composition, Still} from 'remotion';
import {CoverV2} from './videos/shorts/week2-v2';
import {CoverWeek3} from './videos/shorts/week3-tech';
import {CoverWeek4} from './videos/shorts/week4-money';
import {CoverWeek5} from './videos/shorts/w5-covers';
import {ShortBill, ShortTree, ShortSmoke, ShortSecret, ShortYap, ShortEagle, ShortBug, ShortCoffee, ShortSms, ShortVenusV5, ShortNeutronV5, ShortBananaV5, ShortBananaLoop, ShortNeutronLoop, ShortVenusLoop, ShortBanana, ShortBananaV2, ShortNeutronV2, ShortVenusV2, ShortMutilated, ShortNeutron, ShortRidges, ShortShred, ShortVenus} from './videos/shorts';
import {PennyVideo, PENNY_DURATION} from './videos/penny/PennyVideo';
import {MoneyVideo, MONEY_DURATION} from './videos/money/MoneyVideo';
import {MoneyPro} from './videos/money/MoneyPro';
import {StyleCollage} from './videos/money/styles/Collage';
import {StyleFlat} from './videos/money/styles/Flat';
import {StyleArchive} from './videos/money/styles/Archive';
import {StyleRetro} from './videos/money/styles/Retro';
import {StyleDoodle} from './videos/money/styles/Doodle';
import {StyleIso} from './videos/money/styles/Iso';
import {StyleToy3D} from './videos/money/three/Toy3D';
import {ArchiveVideo} from './videos/money/archive/ArchiveVideo';
import {StyleDossier} from './videos/money/styles/Dossier';
import {StyleBlueprint} from './videos/money/styles/Blueprint';
import {StyleSwiss} from './videos/money/styles/Swiss';
import {StyleRubberHose} from './videos/money/styles/RubberHose';
import {StyleMidcentury} from './videos/money/styles/Midcentury';
import {StyleCelAnime} from './videos/money/styles/CelAnime';
import {StylePixelRpg} from './videos/money/styles/PixelRpg';
import {StyleGameShow} from './videos/money/styles/GameShow';
import {StyleMicrogame} from './videos/money/styles/Microgame';
import {StyleColoredPencil} from './videos/money/styles/ColoredPencil';
import {StyleSketchnote} from './videos/money/styles/Sketchnote';
import {StyleGilded} from './videos/money/styles/Gilded';
import {StyleEngraving} from './videos/money/styles/Engraving';
import {StyleComicHistory} from './videos/money/styles/ComicHistory';
import {StyleVolMix, StyleVolPaper, StyleVolPuffy, StyleVolSoft} from './videos/money/volume/Volume';
import {DossierVideo} from './videos/money/dossier/DossierVideo';
import {StyleGlassCgi} from './videos/money/styles/GlassCgi';
import {SAMPLE_LEN} from './videos/money/styles/common';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Penny"
        component={PennyVideo}
        durationInFrames={PENNY_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Money"
        component={MoneyVideo}
        durationInFrames={MONEY_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MoneyPro"
        component={MoneyPro}
        durationInFrames={MONEY_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition id="StyleCollage" component={StyleCollage} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleFlat" component={StyleFlat} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleArchive" component={StyleArchive} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleRetro" component={StyleRetro} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleDoodle" component={StyleDoodle} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleIso" component={StyleIso} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleToy3D" component={StyleToy3D} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleDossier" component={StyleDossier} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleBlueprint" component={StyleBlueprint} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleSwiss" component={StyleSwiss} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleRubberHose" component={StyleRubberHose} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleMidcentury" component={StyleMidcentury} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleCelAnime" component={StyleCelAnime} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StylePixelRpg" component={StylePixelRpg} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleGameShow" component={StyleGameShow} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleMicrogame" component={StyleMicrogame} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleColoredPencil" component={StyleColoredPencil} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleSketchnote" component={StyleSketchnote} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleGilded" component={StyleGilded} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleEngraving" component={StyleEngraving} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleComicHistory" component={StyleComicHistory} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleGlassCgi" component={StyleGlassCgi} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="MoneyArchive" component={ArchiveVideo} durationInFrames={MONEY_DURATION} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolSoft" component={StyleVolSoft} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolPaper" component={StyleVolPaper} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolPuffy" component={StyleVolPuffy} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolMix" component={StyleVolMix} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="MoneyDossier" component={DossierVideo} durationInFrames={MONEY_DURATION} fps={30} width={1920} height={1080} />
      <Composition id="ShortShred" component={ShortShred.Comp} durationInFrames={ShortShred.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortMutilated" component={ShortMutilated.Comp} durationInFrames={ShortMutilated.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortRidges" component={ShortRidges.Comp} durationInFrames={ShortRidges.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortVenus" component={ShortVenus.Comp} durationInFrames={ShortVenus.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortNeutron" component={ShortNeutron.Comp} durationInFrames={ShortNeutron.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortBanana" component={ShortBanana.Comp} durationInFrames={ShortBanana.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortVenusV2" component={ShortVenusV2.Comp} durationInFrames={ShortVenusV2.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortNeutronV2" component={ShortNeutronV2.Comp} durationInFrames={ShortNeutronV2.duration} fps={30} width={1080} height={1920} />
      <Still id="CoverBug" component={CoverWeek3} defaultProps={{id: 'bug' as const}} width={1080} height={1920} />
      <Still id="CoverCoffee" component={CoverWeek3} defaultProps={{id: 'coffee' as const}} width={1080} height={1920} />
      <Still id="CoverSms" component={CoverWeek3} defaultProps={{id: 'sms' as const}} width={1080} height={1920} />
      <Still id="CoverVenusV2" component={CoverV2} defaultProps={{id: 'venus' as const}} width={1080} height={1920} />
      <Still id="CoverNeutronV2" component={CoverV2} defaultProps={{id: 'neutron' as const}} width={1080} height={1920} />
      <Still id="CoverBananaV2" component={CoverV2} defaultProps={{id: 'banana' as const}} width={1080} height={1920} />
      <Composition id="ShortNeutronV5" component={ShortNeutronV5.Comp} durationInFrames={ShortNeutronV5.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortBananaV5" component={ShortBananaV5.Comp} durationInFrames={ShortBananaV5.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortSecret" component={ShortSecret.Comp} durationInFrames={ShortSecret.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortYap" component={ShortYap.Comp} durationInFrames={ShortYap.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortEagle" component={ShortEagle.Comp} durationInFrames={ShortEagle.duration} fps={30} width={1080} height={1920} />
      <Still id="CoverSecret" component={CoverWeek4} defaultProps={{id: 'secret' as const}} width={1080} height={1920} />
      <Still id="CoverYap" component={CoverWeek4} defaultProps={{id: 'yap' as const}} width={1080} height={1920} />
      <Still id="CoverEagle" component={CoverWeek4} defaultProps={{id: 'eagle' as const}} width={1080} height={1920} />
      <Composition id="ShortBill" component={ShortBill.Comp} durationInFrames={ShortBill.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortTree" component={ShortTree.Comp} durationInFrames={ShortTree.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortSmoke" component={ShortSmoke.Comp} durationInFrames={ShortSmoke.duration} fps={30} width={1080} height={1920} />
      <Still id="CoverBill" component={CoverWeek5} defaultProps={{id: 'bill' as const}} width={1080} height={1920} />
      <Still id="CoverTree" component={CoverWeek5} defaultProps={{id: 'tree' as const}} width={1080} height={1920} />
      <Still id="CoverSmoke" component={CoverWeek5} defaultProps={{id: 'smoke' as const}} width={1080} height={1920} />
      <Composition id="ShortBug" component={ShortBug.Comp} durationInFrames={ShortBug.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortCoffee" component={ShortCoffee.Comp} durationInFrames={ShortCoffee.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortSms" component={ShortSms.Comp} durationInFrames={ShortSms.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortVenusV5" component={ShortVenusV5.Comp} durationInFrames={ShortVenusV5.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortVenusLoop" component={ShortVenusLoop.Comp} durationInFrames={ShortVenusLoop.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortNeutronLoop" component={ShortNeutronLoop.Comp} durationInFrames={ShortNeutronLoop.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortBananaLoop" component={ShortBananaLoop.Comp} durationInFrames={ShortBananaLoop.duration} fps={30} width={1080} height={1920} />
      <Composition id="ShortBananaV2" component={ShortBananaV2.Comp} durationInFrames={ShortBananaV2.duration} fps={30} width={1080} height={1920} />
      </>
  );
};
