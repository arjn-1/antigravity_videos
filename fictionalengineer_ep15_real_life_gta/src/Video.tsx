import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Glitch } from "./scenes/S1Glitch";
import { S2Missions } from "./scenes/S2Missions";
import { S3Npc } from "./scenes/S3Npc";
import { S4Wanted } from "./scenes/S4Wanted";
import { S5Drive } from "./scenes/S5Drive";
import { S6Random } from "./scenes/S6Random";
import { S7Economy } from "./scenes/S7Economy";
import { S8Reality } from "./scenes/S8Reality";
import { S9Rooftop } from "./scenes/S9Rooftop";
import { S10End } from "./scenes/S10End";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Glitch, S2: S2Missions, S3: S3Npc, S4: S4Wanted, S5: S5Drive, S6: S6Random, S7: S7Economy, S8: S8Reality, S9: S9Rooftop, S10: S10End,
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
