import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Fingertip } from "./scenes/S1Fingertip";
import { S2Testing } from "./scenes/S2Testing";
import { S3Blueprint } from "./scenes/S3Blueprint";
import { S4Limb } from "./scenes/S4Limb";
import { S5Price } from "./scenes/S5Price";
import { S6Unstoppable } from "./scenes/S6Unstoppable";
import { S7Memory } from "./scenes/S7Memory";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Fingertip, S2: S2Testing, S3: S3Blueprint, S4: S4Limb, S5: S5Price, S6: S6Unstoppable, S7: S7Memory,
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
