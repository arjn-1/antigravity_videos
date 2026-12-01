# FictionalEngineer — Ep. 05: What If the Entire World Became One Giant Country?

A 54.3-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`). It is built on the same pop-up book engine as Episodes 01–04. Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The story stays hypothetical throughout and takes no political side: it lays out the benefits, the problems and a middle path, then hands the question to the viewer.

## Respectful, fictional design
- **People:** a diverse cast (`CAST` in `src/popup/shapes.tsx`) with varied skin tones, hair and everyday clothes. No costumes or national stereotypes.
- **Flags and buildings:** every flag is a plain colour or an invented emblem; there are no real national flags. The "global flag" is an invented globe-and-ring emblem, and the currency symbol is fictional and labelled hypothetical.
- **Languages:** the assembly's speech bubbles use simple greetings in several languages.

## Files
| File | What |
|---|---|
| `whatifwired_ep05_one_world.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The glowing unified paper globe with the title |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Hook … S6Ending`, `popup/kit.tsx` (book, card and lettering engine), `popup/shapes.tsx` (paper globe with peeling borders, world map with travel routes, train, passport booth, global flag, assembly hall, balance scale, speech bubbles, need icons, the diverse `Person` cast), `components/` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 One world | 0.0–8.0 s | "WHAT IF..." → a paper globe of separate coloured regions with dashed paper borders → "WHAT IF THE ENTIRE WORLD BECAME ONE GIANT COUNTRY?" → the border strips peel off and fly away, the regions merge into one colour and the globe glows |
| 2 No borders | 8.0–16.5 s | An airport whose passport-control booths fold away → "NO MORE INTERNATIONAL BORDERS!" → a train crossing with no checkpoints → people meeting, sharing food, celebrating → a world map lighting up with travel routes |
| 3 The big change | 16.5–25.7 s | Fictional flags fold into one global flag; small government buildings fold away and a global HQ rises → leaders at one table, a hypothetical currency → mid-video hook "BUT WHO WOULD RULE THE WORLD?" |
| 4 The problems | 25.7–37.8 s | A huge assembly, raised hands, speech bubbles in many languages → regions with different needs → a giant paper scale that won't balance → "ONE GOVERNMENT. BILLIONS OF OPINIONS." → one towering government casting a shadow, then accountability |
| 5 The twist | 37.8–47.5 s | The globe splits into autonomous regions linked to a central council → cooperation on climate, science, health and space → "UNITY DOESN'T MEAN UNIFORMITY!" → the globe glows |
| 6 Ending | 47.5–54.3 s | People from every region standing together under the glowing globe → "WOULD ONE WORLD BE BETTER?" → zoom out to the planet in space, the book closes → the FictionalEngineer card and tagline |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 15 dB above each of the other layers.
- **Voice:** Kokoro TTS.
- **Music:** curious music-box opening that lifts as the world unites → bright, upbeat travel groove → a grand chord for the global government, then suspense on the question → a tense minor ostinato for the debate → an inspiring rising arpeggio → a reflective, open ending that fades out.
- **Sound effects:** paper unfolding and folding, the border strips peeling (whoosh), impacts, an airport chime and crowd, a train, a celebrating crowd, route pings, the HQ impact and rumble, a suspense riser, an arguing assembly, bass hits and scale creaks, a dark rumble, magic sparkles, a deep book close and the end-card chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep05_one_world.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py`, run it with the Kokoro model folder and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All animation cues are read from `src/narration_timing.json`.
