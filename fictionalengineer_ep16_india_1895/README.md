# FictionalEngineer — Ep. 16: What If Britain Gave India Self-Rule in 1895?

A 6-minute alternate-history documentary (1920 × 1080, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code; there is no stock footage, archival imagery or image/video AI. The production brief is in `BRIEF.md`.

**Real vs fictional.** A corner badge marks every segment as **REAL HISTORY** (gold) or **ALTERNATE HISTORY · FICTIONAL** (cyan). Newspapers carry a "HISTORICAL CONTEXT" or "ALTERNATE HISTORY · FICTIONAL" stamp, and scenes are labelled as illustrated reconstructions. The Premier, cabinet, debates and mastheads are fictional; no real leaders are depicted or quoted.

**Real baseline used:** Indian National Congress 1885 · Indian Councils Act 1892 · famines of the late 1890s (drought again c.1899) · Partition of Bengal 1905 · Morley–Minto reforms and separate electorates 1909 · First World War 1914 (Britain controlled India's war policy; over a million Indians served overseas) · Government of India Act 1919 (dyarchy) · Government of India Act 1935 · independence and Partition 1947.

## Visual approach
A painterly 2.5D documentary look: layered parallax environments, period lighting, depth haze, light shafts, film grain and vignette. It also uses animated vintage maps (British India c.1895, provinces, princely states, 1890s railways), newspaper and typewriter transitions, and realistically proportioned human figures in period dress. True photorealistic 3D is not possible in this code-drawn pipeline.

| Kit | What |
|---|---|
| `src/doc/kit.tsx` | film look, letterbox, light shafts, dust, chapter cards, REAL/ALT badges, year stamps, typewriter text, newspaper, lower thirds |
| `src/doc/people.tsx` | human figures (kurta, achkan, dhoti, sari, frock coat, WWI Indian Army uniform, modern) and the recurring fictional `CAST` |
| `src/doc/arch.tsx` | skies, Indo-Saracenic buildings, a Westminster-like parliament, assembly hall, bazaar, village, steam train and station, mills, port, drought and relief props, WWI props, modern city |
| `src/doc/map.tsx` | India c.1895 (stylised, approximate), provinces, railways, world map with 1914 fronts and theatres |

## Voices (Kokoro TTS, English)
- **Narrator:** `bm_george`, a new mature, deep British documentary voice (Ep. 12 `am_fenrir`, Ep. 13 `am_liam`, Ep. 14 `af_bella`, Ep. 15 `am_onyx`).
- **Fictional Premier (dramatisation):** `bm_fable`.

Subtitles contain only spoken words, in white with a dark outline; the Premier's line is in italics.

## Audio
- **Music:** original orchestral synthesis, following the brief's progression: mysterious → period → hopeful strings → uplifting → restrained → tense → percussion and strings → expansive → reflective.
- **Sound effects:** steam train, bazaar and assembly crowds, printing press, typewriter, paper, gavel, applause, mill machinery and hammers, wind, insects, rain, a ticking clock, telegraph, marching, distant guns, ship horn, modern traffic.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep16_india_1895.mp4` | The finished video, subtitles burnt in |
| `thumbnail.png`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt` | Thumbnail, subtitles, script with speakers, YouTube title and description |
| `src/`, `scripts/`, `render/` | Remotion source, narration and audio generators, frame renderer |
