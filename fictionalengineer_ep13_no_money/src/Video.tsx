import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1NoMoney } from "./scenes/S1NoMoney";
import { S2Barter } from "./scenes/S2Barter";
import { S3BigThings } from "./scenes/S3BigThings";
import { S4Sharing } from "./scenes/S4Sharing";
import { S5DarkSide } from "./scenes/S5DarkSide";
import { S6Technology } from "./scenes/S6Technology";
import { S7Question } from "./scenes/S7Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1NoMoney, S2: S2Barter, S3: S3BigThings, S4: S4Sharing, S5: S5DarkSide, S6: S6Technology, S7: S7Question,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#efe2c5" }}>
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
