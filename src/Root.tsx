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
      <Composition id="MoneyArchive" component={ArchiveVideo} durationInFrames={MONEY_DURATION} fps={30} width={1920} height={1080} />
    </>
  );
};
