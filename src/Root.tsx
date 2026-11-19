import {Composition} from 'remotion';
import {PennyVideo, PENNY_DURATION} from './videos/penny/PennyVideo';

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
    </>
  );
};
