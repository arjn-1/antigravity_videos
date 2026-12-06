import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Eye } from "./scenes/S1Eye";
import { S2Learn } from "./scenes/S2Learn";
import { S3Advantage } from "./scenes/S3Advantage";
import { S4Dark } from "./scenes/S4Dark";
import { S5Brain } from "./scenes/S5Brain";
import { S6Glass } from "./scenes/S6Glass";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Eye, S2: S2Learn, S3: S3Advantage, S4: S4Dark, S5: S5Brain, S6: S6Glass,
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
