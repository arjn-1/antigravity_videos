import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { FPS, timing } from "./timing";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="HumansPhotosynthesize"
    component={Video}
    durationInFrames={timing.frames}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
