import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Vanish } from "./scenes/S1Vanish";
import { S2Stops } from "./scenes/S2Stops";
import { S3Food } from "./scenes/S3Food";
import { S4Hospital } from "./scenes/S4Hospital";
import { S5Upside } from "./scenes/S5Upside";
import { S6Adapt } from "./scenes/S6Adapt";
import { S7Question } from "./scenes/S7Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Vanish, S2: S2Stops, S3: S3Food, S4: S4Hospital, S5: S5Upside, S6: S6Adapt, S7: S7Question,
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
