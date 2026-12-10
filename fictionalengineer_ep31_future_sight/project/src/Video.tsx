import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Glimpse } from "./scenes/S1Glimpse";
import { S2Next } from "./scenes/S2Next";
import { S3Game } from "./scenes/S3Game";
import { S4Branches } from "./scenes/S4Branches";
import { S5Changes } from "./scenes/S5Changes";
import { S6Know } from "./scenes/S6Know";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Glimpse, S2: S2Next, S3: S3Game, S4: S4Branches, S5: S5Changes, S6: S6Know,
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
