import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Shrink } from "./scenes/S1Shrink";
import { S2Strong } from "./scenes/S2Strong";
import { S3Jungle } from "./scenes/S3Jungle";
import { S4Ants } from "./scenes/S4Ants";
import { S5Water } from "./scenes/S5Water";
import { S6Physics } from "./scenes/S6Physics";
import { S7Spider } from "./scenes/S7Spider";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Shrink, S2: S2Strong, S3: S3Jungle, S4: S4Ants, S5: S5Water, S6: S6Physics, S7: S7Spider,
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
