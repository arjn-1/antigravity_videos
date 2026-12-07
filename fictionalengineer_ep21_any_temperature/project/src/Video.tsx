import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1FireIce } from "./scenes/S1FireIce";
import { S2Survivor } from "./scenes/S2Survivor";
import { S3World } from "./scenes/S3World";
import { S4Biology } from "./scenes/S4Biology";
import { S5Catch } from "./scenes/S5Catch";
import { S6Choice } from "./scenes/S6Choice";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1FireIce, S2: S2Survivor, S3: S3World, S4: S4Biology, S5: S5Catch, S6: S6Choice,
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
