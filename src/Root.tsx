import {Composition} from 'remotion';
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
import {MoneyThumb} from './videos/money/archive/Thumb';
import {StyleVolMix, StyleVolPaper, StyleVolPuffy, StyleVolSoft} from './videos/money/volume/Volume';
import {DossierVideo} from './videos/money/dossier/DossierVideo';
import {StyleGlassCgi} from './videos/money/styles/GlassCgi';
import {TechIllus, TechVideo} from './videos/tech/TechVideo';
import {TechThumb} from './videos/tech/Thumb';
import {TECH_DURATION} from './videos/tech/timing';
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
      <Composition id="MoneyThumb" component={MoneyThumb} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="TechArchive" component={TechVideo} durationInFrames={TECH_DURATION} fps={30} width={1920} height={1080} />
      <Composition id="TechThumb" component={TechThumb} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="TechIllus" component={TechIllus} durationInFrames={TECH_DURATION} fps={30} width={1920} height={1080} />
      <Composition id="MoneyArchive" component={ArchiveVideo} durationInFrames={MONEY_DURATION} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolSoft" component={StyleVolSoft} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolPaper" component={StyleVolPaper} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolPuffy" component={StyleVolPuffy} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="StyleVolMix" component={StyleVolMix} durationInFrames={SAMPLE_LEN} fps={30} width={1920} height={1080} />
      <Composition id="MoneyDossier" component={DossierVideo} durationInFrames={MONEY_DURATION} fps={30} width={1920} height={1080} />
    </>
  );
};
