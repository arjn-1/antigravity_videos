import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Grain } from "./components/Grain";
import { Subtitles } from "./components/Subtitles";
import { S1Question } from "./scenes/S1Question";
import { S2Breakdown } from "./scenes/S2Breakdown";
import { S3Tech } from "./scenes/S3Tech";
import { S4Adapt } from "./scenes/S4Adapt";
import { S5Realisation } from "./scenes/S5Realisation";
import { S6Ending } from "./scenes/S6Ending";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Question, S2: S2Breakdown, S3: S3Tech, S4: S4Adapt, S5: S5Realisation, S6: S6Ending,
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
