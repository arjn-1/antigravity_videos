import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Wake } from "./scenes/S1Wake";
import { S2Work } from "./scenes/S2Work";
import { S3City } from "./scenes/S3City";
import { S4Catch } from "./scenes/S4Catch";
import { S5Brain } from "./scenes/S5Brain";
import { S6Rooftop } from "./scenes/S6Rooftop";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Wake, S2: S2Work, S3: S3City, S4: S4Catch, S5: S5Brain, S6: S6Rooftop,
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
