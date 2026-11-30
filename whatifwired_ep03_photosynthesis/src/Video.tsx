import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Grain } from "./components/Grain";
import { Subtitles } from "./components/Subtitles";
import { S1Hook } from "./scenes/S1Hook";
import { S2Sunlight } from "./scenes/S2Sunlight";
import { S3City } from "./scenes/S3City";
import { S4Science } from "./scenes/S4Science";
import { S5Reality } from "./scenes/S5Reality";
import { S6Ending } from "./scenes/S6Ending";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Hook, S2: S2Sunlight, S3: S3City, S4: S4Science, S5: S5Reality, S6: S6Ending,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#070d1a" }}>
    {SCENES.map((s) => {
      const C = COMPONENTS[s.id];
      return (
        <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
          <C dur={s.dur} />
        </Sequence>
      );
    })}
    <Grain />
    <Subtitles />
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>
);
