import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Gym } from "./scenes/S1Gym";
import { S2Car } from "./scenes/S2Car";
import { S3Compare } from "./scenes/S3Compare";
import { S4Cafe } from "./scenes/S4Cafe";
import { S5Limits } from "./scenes/S5Limits";
import { S6Rescue } from "./scenes/S6Rescue";
import { S7Control } from "./scenes/S7Control";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Gym, S2: S2Car, S3: S3Compare, S4: S4Cafe, S5: S5Limits, S6: S6Rescue, S7: S7Control,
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
