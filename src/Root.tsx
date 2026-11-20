import {Composition} from 'remotion';
import {PennyVideo, PENNY_DURATION} from './videos/penny/PennyVideo';
import {MoneyVideo, MONEY_DURATION} from './videos/money/MoneyVideo';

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
    </>
  );
};
