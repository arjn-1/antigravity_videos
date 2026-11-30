import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Grain } from "./components/Grain";
import { Subtitles } from "./components/Subtitles";
import { S1Hook } from "./scenes/S1Hook";
import { S2Pollinators } from "./scenes/S2Pollinators";
import { S3FoodChain } from "./scenes/S3FoodChain";
import { S4Forest } from "./scenes/S4Forest";
import { S5Table } from "./scenes/S5Table";
import { S6Ending } from "./scenes/S6Ending";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Hook, S2: S2Pollinators, S3: S3FoodChain, S4: S4Forest, S5: S5Table, S6: S6Ending,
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
