import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Grain } from "./components/Grain";
import { Subtitles } from "./components/Subtitles";
import { S1Hook } from "./scenes/S1Hook";
import { S2Seabed } from "./scenes/S2Seabed";
import { S3Worst } from "./scenes/S3Worst";
import { S4Planet } from "./scenes/S4Planet";
import { S5Twist } from "./scenes/S5Twist";
import { S6Ending } from "./scenes/S6Ending";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Hook, S2: S2Seabed, S3: S3Worst, S4: S4Planet, S5: S5Twist, S6: S6Ending,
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
