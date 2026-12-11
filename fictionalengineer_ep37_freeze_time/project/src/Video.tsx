import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Stop } from "./scenes/S1Stop";
import { S2Walk } from "./scenes/S2Walk";
import { S3Freedom } from "./scenes/S3Freedom";
import { S4Unreachable } from "./scenes/S4Unreachable";
import { S5Silent } from "./scenes/S5Silent";
import { S6Restart } from "./scenes/S6Restart";
import { S7Forever } from "./scenes/S7Forever";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Stop, S2: S2Walk, S3: S3Freedom, S4: S4Unreachable, S5: S5Silent, S6: S6Restart, S7: S7Forever,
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
