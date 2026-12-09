import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Wall } from "./scenes/S1Wall";
import { S2Doors } from "./scenes/S2Doors";
import { S3Open } from "./scenes/S3Open";
import { S4Atoms } from "./scenes/S4Atoms";
import { S5Danger } from "./scenes/S5Danger";
import { S6Ending } from "./scenes/S6Ending";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Wall, S2: S2Doors, S3: S3Open, S4: S4Atoms, S5: S5Danger, S6: S6Ending,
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
