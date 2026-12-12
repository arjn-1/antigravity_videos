import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Cliff } from "./scenes/S1Cliff";
import { S2Eagle } from "./scenes/S2Eagle";
import { S3Cheetah } from "./scenes/S3Cheetah";
import { S4Dolphin } from "./scenes/S4Dolphin";
import { S5Octopus } from "./scenes/S5Octopus";
import { S6Limits } from "./scenes/S6Limits";
import { S7Sunset } from "./scenes/S7Sunset";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Cliff, S2: S2Eagle, S3: S3Cheetah, S4: S4Dolphin, S5: S5Octopus, S6: S6Limits, S7: S7Sunset,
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
