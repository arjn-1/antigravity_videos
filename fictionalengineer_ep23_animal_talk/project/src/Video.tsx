import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1FirstWords } from "./scenes/S1FirstWords";
import { S2Pets } from "./scenes/S2Pets";
import { S3Wild } from "./scenes/S3Wild";
import { S4Ocean } from "./scenes/S4Ocean";
import { S5Truth } from "./scenes/S5Truth";
import { S6NewWorld } from "./scenes/S6NewWorld";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1FirstWords, S2: S2Pets, S3: S3Wild, S4: S4Ocean, S5: S5Truth, S6: S6NewWorld,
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
