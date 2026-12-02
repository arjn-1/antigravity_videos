# FictionalEngineer — Ep. 15: What If Your Entire World Turned Into GTA?

A ~3-minute vertical YouTube video (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code, with no stock footage, no game footage and no image or video AI. The production brief is in `BRIEF.md`.

**Original world, original UI.** The city is the fictional **Vista Bay**, and every interface element (minimap, health/stamina bars, wanted stars, mission cards, interaction prompts, vehicle menu, wallet) is an original design in `src/game/ui.tsx`. No real game maps, logos, characters, UI artwork or music are used; "GTA" appears only as a spoken/written reference to the genre.

## Story (10 scenes)
1. **Reality just glitched** — bedroom, the one-second freeze, HUD boot, OPEN WORLD MODE ACTIVATED.
2. **Your life has missions now** — breakfast, keys, a parcel, helping the neighbour, MISSION COMPLETE.
3. **Everyone looks like an NPC** — lockstep walkers, the wall-bonker, the tree-starer, "Nice weather today." ×2.
4. **The wanted level** — an apple-stand mishap, 1 star, sirens, a helicopter, breaking news; he pays for the apples and the star clears.
5. **Vehicles have game controls** — asks the owner to borrow the car, VEHICLE SELECTED, a lawful drive that stops at a red light.
6. **Random events** — a dog follower, a dance-off, a delivery rush, a street fair.
7. **The game economy** — rewards and level-up, then "We only take real money": VIRTUAL MONEY ≠ REAL MONEY.
8. **The biggest problem** — a real emergency ignored as a "side event"; the hero helps, the UI disappears: REAL WORLD. REAL CONSEQUENCES.
9. **Would you want this world?** — golden-hour rooftop over an ukiyo-e Vista Bay with a holographic map.
10. **Final hook** — PRESS START, freeze, "WOULD YOU PLAY REAL-LIFE GTA?", end card.

## Styles
| Style | Used for |
|---|---|
| **62 Claymation** (`src/kit/clay.tsx`, `src/game/city.tsx`) | the hero, NPCs, bedroom, streets, cars, patrol cars, helicopter, dog |
| **84 Hologram HUD** (`src/game/ui.tsx`, `src/film/hud.tsx`) | minimap, bars, wanted stars, missions, prompts, vehicle menu, wallet, end card |
| **71 Newsreel** (`src/film/news.tsx`) | breaking-news broadcast, city-chaos montage |
| **33 Ukiyo-e** (`src/kit/uki.tsx`, `src/kit/people.tsx`) | the Vista Bay plaza print and RANDOM EVENT stamps, the rooftop panorama |
| **06 Blueprint** (`src/film/blueprint.tsx`) | game money vs real rent diagram |

The hero (orange hoodie, spiky hair, white sneakers) is one rig, `src/film/hero.tsx`; NPCs use the same rig with other outfits (`NPCS` in `src/game/city.tsx`).

## Voices (Kokoro TTS, English only)
- **Narrator:** `am_onyx` — a new deep, charismatic gaming-commentator voice (Ep. 12 `am_fenrir`, Ep. 13 `am_liam`, Ep. 14 `af_bella`).
- **Hero:** `am_puck`. **Neighbour:** `bf_alice`. **"Nice weather today" NPC:** `bm_george`. **News anchor:** `bf_emma`. **Car owner:** `am_adam`. **Dancer:** `am_echo`. **Cashier:** `af_sarah`. **Old man:** `bm_lewis`.

Subtitles contain only spoken words; dialogue highlights are cyan, narration highlights yellow.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep15_real_life_gta.mp4` | The finished video, subtitles burnt in |
| `thumbnail.png`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt` | Thumbnail, subtitles, script with speakers, YouTube title and description |
| `src/` | Remotion source: `scenes/S1Glitch … S10End` plus the kits above |
| `scripts/generate_narration.py`, `scripts/generate_audio_mix.py` | Kokoro narration (laid into the storyboard windows); synthesised music + SFX and the mix |
| `render/` | The headless-Chrome frame renderer used to make this MP4 |

## Audio
**Music (synthesised, original):** mysterious electronic open → upbeat electronic adventure (missions) → playful marimba/pizzicato (NPCs) → fast taiko tension (wanted level) → 128-bpm driving groove → bouncy street-fair groove → light shop funk → quiet serious pads (reality) → hopeful harp and bells (rooftop) → suspense and end sting.

**Sound effects:** glitches, game boot, the freeze tape-stop, UI notifications and mission pings, menu ticks, level-ups, coins and register, declined buzzer, footsteps, city and crowd ambience, apple tumble, sirens, helicopter, engine start/drive/stop, indicator, dog barks, bike bell, cheers, heartbeat, wind, birds.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts
npm run render        # → out/fictionalengineer_ep15_real_life_gta.mp4
```
