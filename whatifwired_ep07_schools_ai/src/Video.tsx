import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1End } from "./scenes/S1End";
import { S2Tutor } from "./scenes/S2Tutor";
import { S3Change } from "./scenes/S3Change";
import { S4Lose } from "./scenes/S4Lose";
import { S5Danger } from "./scenes/S5Danger";
import { S6Future } from "./scenes/S6Future";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1End, S2: S2Tutor, S3: S3Change, S4: S4Lose, S5: S5Danger, S6: S6Future,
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
    <Subtitles />
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>
);
