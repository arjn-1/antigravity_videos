import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import "./fonts";
import { SCENES } from "./timing";
import { Subtitles } from "./components/Subtitles";
import { S1Choice } from "./scenes/S1Choice";
import { S2Paradise } from "./scenes/S2Paradise";
import { S3NoFear } from "./scenes/S3NoFear";
import { S4Civilisation } from "./scenes/S4Civilisation";
import { S5Forever } from "./scenes/S5Forever";
import { S6Twist } from "./scenes/S6Twist";
import { S7Question } from "./scenes/S7Question";

const COMPONENTS: Record<string, React.FC<{ dur: number }>> = {
  S1: S1Choice, S2: S2Paradise, S3: S3NoFear, S4: S4Civilisation, S5: S5Forever, S6: S6Twist, S7: S7Question,
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0806" }}>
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
