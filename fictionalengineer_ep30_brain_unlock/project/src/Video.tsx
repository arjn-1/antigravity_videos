import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Unlock } from "./scenes/S1Unlock";
import { S2Super } from "./scenes/S2Super";
import { S3Memory } from "./scenes/S3Memory";
import { S4Truth } from "./scenes/S4Truth";
import { S5Catch } from "./scenes/S5Catch";
import { S6Final } from "./scenes/S6Final";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Unlock, S2: S2Super, S3: S3Memory, S4: S4Truth, S5: S5Catch, S6: S6Final,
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
