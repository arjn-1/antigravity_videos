import T from "./narration_timing.json";

export const FPS = 30;
export const timing = T as {
  total: number; frames: number;
  scenes: Record<string, { start: number; end: number }>;
  lines: { scene: string; text: string; start: number; end: number; words: { w: string; s: number; e: number }[]; chunks: { text: string; s: number; e: number }[] }[];
};
export const fr = (s: number) => Math.round(s * FPS);

// Scene windows in frames. Scene 1 starts at 0 (the narration has a short lead-in).
const ids = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10"];
export const SCENES = ids.map((id, i) => {
  const from = i === 0 ? 0 : fr(timing.scenes[id].start);
  const to = i === ids.length - 1 ? timing.frames : fr(timing.scenes[ids[i + 1]].start);
  return { id, from, dur: to - from };
});
export const sceneFrom = (id: string) => SCENES.find((s) => s.id === id)!.from;

// Local frame (inside a scene) at which subtitle chunk `c` of narration line `l` starts.
export const cue = (l: number, c: number, scene: string) => fr(timing.lines[l].chunks[c].s) - sceneFrom(scene);
// Local frame of word `w` of line `l`.
export const wcue = (l: number, w: number, scene: string) => fr(timing.lines[l].words[w].s) - sceneFrom(scene);
