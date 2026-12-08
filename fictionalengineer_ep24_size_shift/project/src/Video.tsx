import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Shift } from "./scenes/S1Shift";
import { S2Tiny } from "./scenes/S2Tiny";
import { S3Giant } from "./scenes/S3Giant";
import { S4Uses } from "./scenes/S4Uses";
import { S5Physics } from "./scenes/S5Physics";
import { S6Choose } from "./scenes/S6Choose";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Shift, S2: S2Tiny, S3: S3Giant, S4: S4Uses, S5: S5Physics, S6: S6Choose,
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
