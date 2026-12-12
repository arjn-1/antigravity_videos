import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Touch } from "./scenes/S1Touch";
import { S2Discover } from "./scenes/S2Discover";
import { S3Weave } from "./scenes/S3Weave";
import { S4Park } from "./scenes/S4Park";
import { S5Price } from "./scenes/S5Price";
import { S6Limits } from "./scenes/S6Limits";
import { S7Sunset } from "./scenes/S7Sunset";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Touch, S2: S2Discover, S3: S3Weave, S4: S4Park, S5: S5Price, S6: S6Limits, S7: S7Sunset,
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
