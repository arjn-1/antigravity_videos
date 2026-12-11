import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Hand } from "./scenes/S1Hand";
import { S2Gate } from "./scenes/S2Gate";
import { S3Playground } from "./scenes/S3Playground";
import { S4Cafe } from "./scenes/S4Cafe";
import { S5Weakness } from "./scenes/S5Weakness";
import { S6Door } from "./scenes/S6Door";
import { S7Lake } from "./scenes/S7Lake";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Hand, S2: S2Gate, S3: S3Playground, S4: S4Cafe, S5: S5Weakness, S6: S6Door, S7: S7Lake,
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
