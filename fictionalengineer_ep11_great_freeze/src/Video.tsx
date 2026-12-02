import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Freeze } from "./scenes/S1Freeze";
import { S2City } from "./scenes/S2City";
import { S3Nature } from "./scenes/S3Nature";
import { S4Food } from "./scenes/S4Food";
import { S5Survive } from "./scenes/S5Survive";
import { S6Question } from "./scenes/S6Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Freeze, S2: S2City, S3: S3Nature, S4: S4Food, S5: S5Survive, S6: S6Question,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b1426" }}>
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
