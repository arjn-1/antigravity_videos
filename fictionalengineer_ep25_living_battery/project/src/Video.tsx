import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Spark } from "./scenes/S1Spark";
import { S2Battery } from "./scenes/S2Battery";
import { S3Uses } from "./scenes/S3Uses";
import { S4Eel } from "./scenes/S4Eel";
import { S5Catch } from "./scenes/S5Catch";
import { S6Choice } from "./scenes/S6Choice";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Spark, S2: S2Battery, S3: S3Uses, S4: S4Eel, S5: S5Catch, S6: S6Choice,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#101018" }}>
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
