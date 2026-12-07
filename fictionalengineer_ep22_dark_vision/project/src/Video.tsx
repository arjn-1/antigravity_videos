import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Blackout } from "./scenes/S1Blackout";
import { S2NewSight } from "./scenes/S2NewSight";
import { S3NightIsYours } from "./scenes/S3NightIsYours";
import { S4InsideEye } from "./scenes/S4InsideEye";
import { S5Catch } from "./scenes/S5Catch";
import { S6NoDarkness } from "./scenes/S6NoDarkness";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Blackout, S2: S2NewSight, S3: S3NightIsYours, S4: S4InsideEye, S5: S5Catch, S6: S6NoDarkness,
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
