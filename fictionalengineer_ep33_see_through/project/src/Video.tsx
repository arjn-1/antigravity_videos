import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Discover } from "./scenes/S1Discover";
import { S2Secrets } from "./scenes/S2Secrets";
import { S3Body } from "./scenes/S3Body";
import { S4Overload } from "./scenes/S4Overload";
import { S5Privacy } from "./scenes/S5Privacy";
import { S6Beneath } from "./scenes/S6Beneath";
import { RefSheet } from "./scenes/RefSheet";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Discover, S2: S2Secrets, S3: S3Body, S4: S4Overload, S5: S5Privacy, S6: S6Beneath,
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
