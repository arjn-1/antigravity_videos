import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Glass } from "./scenes/S1Glass";
import { S2Reach } from "./scenes/S2Reach";
import { S3Massive } from "./scenes/S3Massive";
import { S4Science } from "./scenes/S4Science";
import { S5Control } from "./scenes/S5Control";
import { S6Choose } from "./scenes/S6Choose";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Glass, S2: S2Reach, S3: S3Massive, S4: S4Science, S5: S5Control, S6: S6Choose,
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
