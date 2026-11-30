#!/usr/bin/env python3
"""
WhatIfWired Ep.01 — "What If All the Oceans Suddenly Disappeared?"
Kokoro TTS (kokoro-v1.0.onnx, voice am_michael) narration.

Phonemes come from the misaki US dictionaries (the G2P Kokoro v1.0 was trained on),
so no espeak install is needed. Writes:
  public/voiceover.wav        24 kHz mono narration
  src/narration_timing.json   scene bounds + per-line + per-word timings
  subtitles.srt               English subtitles (short chunks)
Usage: python3 generate_narration.py <models_dir> <misaki_data_dir> <project_dir>
"""
import json, os, re, sys
import numpy as np
import onnxruntime as ort
from scipy.io import wavfile

MODELS, MISAKI, PROJECT = sys.argv[1], sys.argv[2], sys.argv[3]
VOICE = "am_michael"
SR = 24000

# (scene, spoken text, subtitle chunks, speed, pause after line in s)
# Subtitle chunk words in CAPS-marked with * are highlighted.
LINES = [
    ("S1", "What if... all the oceans suddenly disappeared from Earth?", 1.02, 0.25,
     "What if...|{ALL THE OCEANS}|suddenly disappeared|from Earth?"),
    ("S1", "Not tomorrow. Not gradually.", 1.06, 0.12, "Not tomorrow.|Not gradually."),
    ("S1", "But right now!", 1.0, 0.75, "But {RIGHT NOW!}"),
    ("S2", "In seconds, billions of marine creatures would be stranded.", 1.08, 0.2,
     "In seconds,|{BILLIONS OF MARINE CREATURES}|would be stranded."),
    ("S2", "Whales, sharks, fish, and coral reefs...", 1.04, 0.1, "Whales, sharks,|fish, and coral reefs..."),
    ("S2", "an entire underwater world would collapse.", 1.04, 0.7, "an entire underwater world|would {COLLAPSE.}"),
    ("S3", "But here's where things get even scarier...", 0.98, 0.85, "But here's where|things get {EVEN SCARIER...}"),
    ("S4", "Without oceans, Earth's water cycle would be devastated.", 1.08, 0.2,
     "Without oceans,|Earth's {WATER CYCLE}|would be devastated."),
    ("S4", "Far less water would evaporate into the atmosphere.", 1.1, 0.18,
     "Far less water|would evaporate|into the atmosphere."),
    ("S4", "Rainfall would collapse in many regions, ecosystems would dry up,", 1.1, 0.1,
     "{RAINFALL WOULD COLLAPSE}|in many regions,|ecosystems would dry up,"),
    ("S4", "and extreme temperatures would threaten life across the planet.", 1.1, 0.7,
     "and {EXTREME TEMPERATURES}|would threaten life|across the planet."),
    ("S5", "And oxygen? Don't worry, we wouldn't suddenly run out.", 1.08, 0.2,
     "And {OXYGEN?}|Don't worry,|we wouldn't suddenly run out."),
    ("S5", "But ocean ecosystems, which produce a huge share of Earth's oxygen, would be devastated.", 1.1, 0.15,
     "But ocean ecosystems,|which produce|a {HUGE SHARE}|of Earth's oxygen,|would be devastated."),
    ("S5", "The long-term consequences would be enormous.", 1.06, 0.7,
     "The long-term consequences|would be {ENORMOUS.}"),
    ("S6", "Could humanity survive a world without oceans?", 1.02, 0.3,
     "Could humanity survive|{A WORLD WITHOUT OCEANS?}"),
    ("S6", "What do you think?", 0.98, 0.0, "What do {YOU} think?"),
]

gold = json.load(open(os.path.join(MISAKI, "us_gold.json")))
silver = json.load(open(os.path.join(MISAKI, "us_silver.json")))
MANUAL = {
    "the": "ðə", "a": "ɐ", "an": "ən", "and": "ænd", "of": "ʌv", "to": "tə",
    "oceans": "ˈOʃənz", "disappeared": "dˌɪsəpˈɪɹd", "reefs": "ɹˈifs",
    "here's": "hˈɪɹz", "ecosystems": "ˈikOsˌɪstəmz", "consequences": "kˈɑnsəkwˌɛnsᵻz",
    "devastated": "dˈɛvəstˌAɾᵻd", "earth's": "ˈɜɹθs", "billions": "bˈɪljənz",
    "creatures": "kɹˈiʧəɹz", "stranded": "stɹˈændᵻd", "sharks": "ʃˈɑɹks",
    "whales": "wˈAlz", "seconds": "sˈɛkəndz", "regions": "ɹˈiʤənz",
    "temperatures": "tˈɛmpəɹəʧəɹz", "things": "θˈɪŋz", "you": "jˈu",
}


def lookup(w):
    lw = w.lower()
    if lw in MANUAL:
        return MANUAL[lw]
    for d in (gold, silver):
        v = d.get(lw) or d.get(w)
        if v is not None:
            return v["DEFAULT"] if isinstance(v, dict) else v
    raise KeyError(f"no phonemes for {w!r}")


VOWELS = "AIOWYaeiouæɑɒɔəɛɜɪʊʌᵊ"


def phonemize(text):
    toks = re.findall(r"[A-Za-z][A-Za-z'\-]*|\.\.\.|[.,!?;:]", text)
    out, words = [], []
    for i, t in enumerate(toks):
        if re.match(r"[A-Za-z]", t):
            ph = lookup(t)
            if t.lower() == "the":
                nxt = next((x for x in toks[i + 1:] if re.match(r"[A-Za-z]", x)), "")
                if nxt and lookup(nxt).lstrip("ˈˌ")[:1] in VOWELS:
                    ph = "ði"
            out.append((" " if out else "") + ph)
            words.append((t, len(ph)))
        else:
            out.append("…" if t == "..." else t)
    return "".join(out), words


def word_times(audio, text, words, t0):
    """Split the line at its audible pauses (matched to punctuation), then share each
    stretch between its words by phoneme length."""
    dur = len(audio) / SR
    # punctuation-group sizes: number of words before each internal pause
    groups, n = [], 0
    for tok in re.findall(r"[A-Za-z][A-Za-z'\-]*|\.\.\.|[.,!?;:]", text):
        if re.match(r"[A-Za-z]", tok):
            n += 1
        elif n:
            groups.append(n); n = 0
    if n:
        groups.append(n)
    # find silent gaps (>=90 ms) in the voiced span
    hop = int(0.01 * SR)
    env = np.array([np.abs(audio[i:i + hop]).max() for i in range(0, len(audio) - hop, hop)])
    quiet = env < 0.02
    gaps, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if j - i >= 9 and i > 5 and j < len(quiet) - 5:
                gaps.append((i * 0.01, j * 0.01))
            i = j
        else:
            i += 1
    k = len(groups) - 1
    if k > 0 and len(gaps) >= k:
        best = sorted(sorted(gaps, key=lambda g: g[0] - g[1])[:k])
    else:
        best = []
    segs, s0 = [], 0.0
    for g in best:
        segs.append((s0, g[0])); s0 = g[1]
    segs.append((s0, dur))
    if len(segs) != len(groups):
        segs, groups = [(0.0, dur)], [len(words)]
    out, wi = [], 0
    for (a, b), cnt in zip(segs, groups):
        ws = words[wi:wi + cnt]
        wts = np.array([n + 1.5 for _, n in ws], float)
        e = a + np.concatenate([[0], np.cumsum(wts)]) / wts.sum() * (b - a)
        for j, (w, _) in enumerate(ws):
            out.append({"w": w, "s": round(t0 + e[j], 3), "e": round(t0 + e[j + 1], 3)})
        wi += cnt
    return out


def chunk_times(subs, wt):
    out, wi = [], 0
    for part in subs.split("|"):
        n = len(re.findall(r"[A-Za-z][A-Za-z'\-]*", part))
        ws = wt[wi:wi + n]
        assert len(ws) == n, (subs, part)
        out.append({"text": part, "s": ws[0]["s"], "e": ws[-1]["e"]})
        wi += n
    assert wi == len(wt), subs
    return out


def fmt(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main():
    cfg = json.load(open(os.path.join(MODELS, "config.json")))
    vocab = cfg["vocab"]
    sess = ort.InferenceSession(os.path.join(MODELS, "kokoro-v1.0.onnx"), providers=["CPUExecutionProvider"])
    voice = np.load(os.path.join(MODELS, "voices-v1.0.bin"))[VOICE]

    lead = 0.35
    chunks = [np.zeros(int(lead * SR), np.float32)]
    cur = lead
    lines_out, scenes = [], {}
    for scene, text, speed, pause, subs in LINES:
        ph, words = phonemize(text)
        toks = [vocab[c] for c in ph if c in vocab]
        style = voice[len(toks)]  # style row by token count
        audio = sess.run(None, {
            "tokens": np.array([[0, *toks, 0]], np.int64),
            "style": np.asarray(style, np.float32).reshape(1, 256),
            "speed": np.array([speed], np.float32),
        })[0].astype(np.float32)
        idx = np.where(np.abs(audio) > 0.01)[0]
        audio = audio[max(0, idx[0] - 600): min(len(audio), idx[-1] + 1200)]
        dur = len(audio) / SR
        wt = word_times(audio, text, words, cur)
        chunks_t = chunk_times(subs, wt)
        lines_out.append({"scene": scene, "text": text, "start": round(cur, 3), "end": round(cur + dur, 3), "words": wt, "chunks": chunks_t})
        scenes.setdefault(scene, {"start": round(cur, 3)})
        chunks.append(audio)
        cur += dur
        chunks.append(np.zeros(int(pause * SR), np.float32))
        cur += pause
        scenes[scene]["end"] = round(cur, 3)
        print(f"{scene} {cur:6.2f}s  {text}\n      {ph}")

    tail = 2.2
    chunks.append(np.zeros(int(tail * SR), np.float32))
    cur += tail
    scenes["S6"]["end"] = round(cur, 3)
    full = np.concatenate(chunks)
    full *= 0.891 / max(1e-6, np.abs(full).max())
    os.makedirs(os.path.join(PROJECT, "public"), exist_ok=True)
    wavfile.write(os.path.join(PROJECT, "public", "voiceover.wav"), SR, (full * 32767).astype(np.int16))
    json.dump({"voice": VOICE, "fps": 30, "total": round(cur, 3), "frames": int(np.ceil(cur * 30)),
               "scenes": scenes, "lines": lines_out},
              open(os.path.join(PROJECT, "src", "narration_timing.json"), "w"), indent=1)
    with open(os.path.join(PROJECT, "subtitles.srt"), "w") as f:
        k = 1
        for ln in lines_out:
            for c in ln["chunks"]:
                f.write(f"{k}\n{fmt(c['s'])} --> {fmt(c['e'] + 0.12)}\n{c['text'].replace('{','').replace('}','')}\n\n"); k += 1
    print("TOTAL", round(cur, 2))


if __name__ == "__main__":
    main()
