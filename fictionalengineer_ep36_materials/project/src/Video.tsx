import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Metal } from "./scenes/S1Metal";
import { S2Steel } from "./scenes/S2Steel";
import { S3Rubber } from "./scenes/S3Rubber";
import { S4Glass } from "./scenes/S4Glass";
import { S5Diamond } from "./scenes/S5Diamond";
import { S6Problem } from "./scenes/S6Problem";
import { S7Choice } from "./scenes/S7Choice";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Metal, S2: S2Steel, S3: S3Rubber, S4: S4Glass, S5: S5Diamond, S6: S6Problem, S7: S7Choice,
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
