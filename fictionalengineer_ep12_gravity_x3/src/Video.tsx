import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Wake } from "./scenes/S1Wake";
import { S2Body } from "./scenes/S2Body";
import { S3Chaos } from "./scenes/S3Chaos";
import { S4Structures } from "./scenes/S4Structures";
import { S5Adapt } from "./scenes/S5Adapt";
import { S6Question } from "./scenes/S6Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Wake, S2: S2Body, S3: S3Chaos, S4: S4Structures, S5: S5Adapt, S6: S6Question,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#04151f" }}>
    {SCENES.map((s) => {
      const C = COMPONENTS[s.id];
      return (
        <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
          <C dur={s.dur} />
        </Sequence>
      );
    })}
    <Subtitles />
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>
);
