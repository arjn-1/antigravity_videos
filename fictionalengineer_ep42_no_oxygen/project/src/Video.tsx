import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Lake } from "./scenes/S1Lake";
import { S2Reef } from "./scenes/S2Reef";
import { S3Mountain } from "./scenes/S3Mountain";
import { S4Chamber } from "./scenes/S4Chamber";
import { S5Lattice } from "./scenes/S5Lattice";
import { S6Dangers } from "./scenes/S6Dangers";
import { S7Surface } from "./scenes/S7Surface";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Lake, S2: S2Reef, S3: S3Mountain, S4: S4Chamber, S5: S5Lattice, S6: S6Dangers, S7: S7Surface,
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
