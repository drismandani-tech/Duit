import {Composition} from 'remotion';
import {PennyVideo, PENNY_DURATION} from './videos/penny/PennyVideo';
import {MoneyVideo, MONEY_DURATION} from './videos/money/MoneyVideo';
import {MoneyPro} from './videos/money/MoneyPro';
import {StyleCollage} from './videos/money/styles/Collage';
import {StyleFlat} from './videos/money/styles/Flat';
import {StyleArchive} from './videos/money/styles/Archive';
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
    </>
  );
};
