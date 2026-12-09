import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Stop } from "./scenes/S1Stop";
import { S2Private } from "./scenes/S2Private";
import { S3Advantage } from "./scenes/S3Advantage";
import { S4Science } from "./scenes/S4Science";
import { S5Catch } from "./scenes/S5Catch";
import { S6Restart } from "./scenes/S6Restart";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Stop, S2: S2Private, S3: S3Advantage, S4: S4Science, S5: S5Catch, S6: S6Restart,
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
