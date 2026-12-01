# FictionalEngineer — Ep. 08: What If Everyone Lost Their Money… Except You?

A 2-minute (121.2 s) vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS). Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The story is a fictional thought experiment, not a prediction. It shows its consequences as *possible* cascading effects and never presents invented statistics as fact. The hero's balance ($48,750.00), the bank screens, the banknotes and the headlines are all fictional.

The emotional arc: **shock → excitement → wealth → confusion → panic → responsibility → final twist → the question.**

## Four styles, one film
The film blends four styles from `deenukhan/animation-styles`. Each is re-implemented from its reference code in `src/film/`.

| Style | Used for | Technique (from the reference) |
|---|---|---|
| **71 Newsreel** (dominant): `film/news.tsx` | the world: crowds, streets, shops, factories, headlines, the rooftop ending | sepia palette; a handheld punch-in camera on twos; flicker, vignette, grain, scratches and flecks; slanted headline banners that slam in; spinning newspapers; cream diagonal wipes |
| **84 Hologram HUD**: `film/hud.tsx` | your bank balance and every digital money screen | cyan glow (blur-merge), dot grid, scanlines, corner brackets and a tick strip; mono readouts, panels, gauges, graphs; jitter, flicker and glitch slices; orange/red alarm states |
| **51 Sticker Explainer**: `film/sticker.tsx` | the fun explanations: wealth fantasies, supply chains, rebuilding | die-cut stickers with a thick white border (a morphology-dilate filter) and shadows; slap-in overshoot animation on twos; word stickers and burst badges |
| **29 Engraving**: `film/engrave.tsx` | money close-ups | gold-on-black line engraving; tone carried by line weight; rope borders and guilloche rosettes; a fictional "Fictional Reserve Note" and coins |

**The hero (`film/hero.tsx`)** is a young adult in an orange hoodie with spiky dark hair. He is the same design in every scene, with ten expressions from sleepy and ecstatic to worried, shocked and determined. He is the only thing in full colour inside the sepia newsreel world: everyone else lost their money, and only YOU stand out.

## Files
| File | What |
|---|---|
| `whatifwired_ep08_only_rich.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | Thumbnail frame |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Morning … S8Question`, `film/` (the four style kits and the hero), `components/Subtitles.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`, natural speed, pauses before the twists) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The shocking morning | 0:00–0:15 | Earth at night under a hologram countdown → bank accounts worldwide collapse → a sepia crowd stares at their phones: "EVERYONE LOST THEIR MONEY." → you wake to an alarm, in colour: "EXCEPT YOU." → your balance, "✓ UNTOUCHED" → you top the richest-people list → "AMAZING… RIGHT?!" |
| 2 You become a millionaire | 0:15–0:31 | Engraved notes and coins → your glowing balance, "STILL THERE" → split screen: yours untouched, everyone else's draining to cents → you check again… and again → "IT'S REAL!" → car, house, watch and island stickers → "YOU'RE RICH!" |
| 3 But something is wrong | 0:31–0:45 | You step outside → the showroom shutter slams, CLOSED → a struggling restaurant → empty supermarket shelves → "WHY?" → a make → transport → sell chain where everyone's wallet is empty |
| 4 The biggest twist | 0:45–1:03 | The factory goes quiet, a truck stalls at a fuel pump, workers face rent, a farmer has no buyers → "NO WORKERS. NO PRODUCTION. NO SUPPLY." → the chain snaps → your cash can't buy from empty shelves → "SUPPLY CHAINS STALL" → **hook:** your shocked face, "EVEN WORSE…" |
| 5 Can you buy the world? | 1:03–1:19 | The mansion and a hologram: "MORE THAN ENTIRE COMPANIES" → dream buys (a company, a stadium, an island): "RICH ON PAPER." → money needs trust, businesses and goods → "MARKETS: FROZEN", "TRANSACTION DECLINED" → "BUT CAN YOU ACTUALLY BUY ANYTHING?" |
| 6 The world needs you | 1:19–1:34 | A crowd asks for help → your money pays workers, restarts factories, delivers food and rebuilds businesses → "YOUR MONEY COULD REBUILD EVERYTHING." → you on the front page |
| 7 The final twist | 1:34–1:49 | The world recovers → special bulletin: "GLOBAL CURRENCY SYSTEM UNDER REVIEW" → experts debate a *possible* reset → the engraved note is redesigned → your number stays the same while "WHAT IT CAN BUY" flickers to "?" → "WHAT IF MONEY ITSELF CHANGED?" |
| 8 The final question | 1:49–2:01 | On a rooftop over the recovering city, with your balance hologram, the camera pulls back → freeze-frame: "WOULD YOU WANT TO BE THE ONLY RICH PERSON ON EARTH?" → "WHAT WOULD YOU DO?" → a newsreel title card: FictionalEngineer, "Question reality. Explore possibilities." |

## Economic accuracy notes
- The scenario is a fictional worldwide collapse in other people's balances. The film doesn't call it deflation or inflation.
- It shows *why* money alone may not buy much: goods, workers, businesses and trust are what give money its purchasing power.
- Shutdowns are shown as possible cascading consequences ("could", "might"). A currency redesign is labelled "under review" and "possible", never certain.
- No real banks, brands or currencies appear, and there are no invented statistics.

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 12 dB above each of the other layers.
- **Voice:** Kokoro TTS at natural speed.
- **Music:** mysterious → energetic → dark → tense, building into the hook → futuristic suspense with a drop on "freezes" → hopeful → mysterious → an uplifting climax and a branded sting.
- **Sound effects:** an old projector under the newsreel shots, rumble, countdown beeps, an alarm, notifications, deep impacts, cash registers, coin drops, crowds, whooshes, a door and shutter, wind, register errors, a factory power-down, a truck engine stalling and starting, interface beeps and glitches, a transaction decline, a news sting, and the rooftop wind.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep08_only_rich.mp4
```
