import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Headline } from "./scenes/S1Headline";
import { S2Why } from "./scenes/S2Why";
import { S3Assembly } from "./scenes/S3Assembly";
import { S4Industry } from "./scenes/S4Industry";
import { S5Famine } from "./scenes/S5Famine";
import { S6Movement } from "./scenes/S6Movement";
import { S7Partition } from "./scenes/S7Partition";
import { S8Wars } from "./scenes/S8Wars";
import { S9Today } from "./scenes/S9Today";
import { S10End } from "./scenes/S10End";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Headline, S2: S2Why, S3: S3Assembly, S4: S4Industry, S5: S5Famine, S6: S6Movement, S7: S7Partition, S8: S8Wars, S9: S9Today, S10: S10End,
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
