import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Create } from "./scenes/S1Create";
import { S2Imagine } from "./scenes/S2Imagine";
import { S3Rebuild } from "./scenes/S3Rebuild";
import { S4Secret } from "./scenes/S4Secret";
import { S5Cost } from "./scenes/S5Cost";
import { S6First } from "./scenes/S6First";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Create, S2: S2Imagine, S3: S3Rebuild, S4: S4Secret, S5: S5Cost, S6: S6First,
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
