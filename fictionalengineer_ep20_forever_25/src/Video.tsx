import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Forever } from "./scenes/S1Forever";
import { S2Celebrate } from "./scenes/S2Celebrate";
import { S3Population } from "./scenes/S3Population";
import { S4Century } from "./scenes/S4Century";
import { S5Cost } from "./scenes/S5Cost";
import { S6Question } from "./scenes/S6Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Forever, S2: S2Celebrate, S3: S3Population, S4: S4Century, S5: S5Cost, S6: S6Question,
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
