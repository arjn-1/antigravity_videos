import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Crossing } from "./scenes/S1Crossing";
import { S2Rewind } from "./scenes/S2Rewind";
import { S3Retry } from "./scenes/S3Retry";
import { S4Message } from "./scenes/S4Message";
import { S5NewTimeline } from "./scenes/S5NewTimeline";
import { S6HiddenCost } from "./scenes/S6HiddenCost";
import { S7FinalQuestion } from "./scenes/S7FinalQuestion";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Crossing, S2: S2Rewind, S3: S3Retry, S4: S4Message, S5: S5NewTimeline, S6: S6HiddenCost, S7: S7FinalQuestion,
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
