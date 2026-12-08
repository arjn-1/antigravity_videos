import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Unhurt } from "./scenes/S1Unhurt";
import { S2Survivor } from "./scenes/S2Survivor";
import { S3Explore } from "./scenes/S3Explore";
import { S4Body } from "./scenes/S4Body";
import { S5Catch } from "./scenes/S5Catch";
import { S6Choose } from "./scenes/S6Choose";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Unhurt, S2: S2Survivor, S3: S3Explore, S4: S4Body, S5: S5Catch, S6: S6Choose,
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
