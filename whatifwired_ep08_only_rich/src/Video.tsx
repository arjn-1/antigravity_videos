import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Morning } from "./scenes/S1Morning";
import { S2Rich } from "./scenes/S2Rich";
import { S3Wrong } from "./scenes/S3Wrong";
import { S4Twist } from "./scenes/S4Twist";
import { S5Buy } from "./scenes/S5Buy";
import { S6Needs } from "./scenes/S6Needs";
import { S7Final } from "./scenes/S7Final";
import { S8Question } from "./scenes/S8Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Morning, S2: S2Rich, S3: S3Wrong, S4: S4Twist, S5: S5Buy, S6: S6Needs, S7: S7Final, S8: S8Question,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0806" }}>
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
