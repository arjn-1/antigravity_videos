import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Dive } from "./scenes/S1Dive";
import { S2Reef } from "./scenes/S2Reef";
import { S3City } from "./scenes/S3City";
import { S4Deep } from "./scenes/S4Deep";
import { S5Biology } from "./scenes/S5Biology";
import { S6TwoWorlds } from "./scenes/S6TwoWorlds";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Dive, S2: S2Reef, S3: S3City, S4: S4Deep, S5: S5Biology, S6: S6TwoWorlds,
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
