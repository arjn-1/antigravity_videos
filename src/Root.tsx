import React from 'react';
import { Composition, Still } from 'remotion';
import timing from './narration_timing.json';
import { ExplainerVideo } from './Video';
import { Thumbnail } from './components/Thumbnail';

export const RemotionRoot: React.FC = () => {
  const fps = timing.fps || 30;
  const durationInFrames = timing.total_frames || Math.ceil(timing.total_duration * fps);

  return (
    <>
      <Composition
        id="ExplainerVideo"
        component={ExplainerVideo}
        durationInFrames={durationInFrames}
        fps={fps}
        width={1080}
        height={1920}
        defaultProps={{ showSubtitles: false }}
      />
      <Composition
        id="ExplainerVideoSubtitled"
        component={ExplainerVideo}
        durationInFrames={durationInFrames}
        fps={fps}
        width={1080}
        height={1920}
        defaultProps={{ showSubtitles: true }}
      />
      <Still
        id="VideoThumbnail"
        component={Thumbnail}
        width={1080}
        height={1920}
      />
    </>
  );
};
