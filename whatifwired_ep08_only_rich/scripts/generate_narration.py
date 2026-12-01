#!/usr/bin/env python3
"""
WhatIfWired Ep.08 — "What If Everyone Lost Their Money... Except You?"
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
    ('S1', 'What if you woke up tomorrow and discovered that almost everyone on Earth had lost their money...', 1.0, 0.35,
     'What if you woke up tomorrow|and discovered that|almost everyone on Earth|had {LOST THEIR MONEY...}'),
    ('S1', 'everyone except you?', 0.95, 0.65,
     'everyone {EXCEPT YOU?}'),
    ('S1', 'Your bank balance is untouched.', 1.0, 0.3,
     'Your bank balance|is {UNTOUCHED.}'),
    ('S1', "Suddenly, you're one of the richest people alive.", 1.0, 0.3,
     "Suddenly, you're one|of the {RICHEST PEOPLE} alive."),
    ('S1', 'Sounds amazing, right?', 1.0, 0.6,
     'Sounds {AMAZING,} right?'),
    ('S2', 'Your savings, investments and bank balance are still there.', 1.02, 0.25,
     'Your savings, investments|and bank balance|are {STILL THERE.}'),
    ('S2', "Other people's money has practically disappeared.", 1.0, 0.35,
     "Other people's money|has practically {DISAPPEARED.}"),
    ('S2', 'You look at your account again... and again.', 1.0, 0.3,
     'You look at your account|again... and again.'),
    ('S2', "It's real!", 0.95, 0.35,
     "{IT'S REAL!}"),
    ('S2', "You could buy luxury cars, dream houses and almost anything you've ever wanted.", 1.03, 0.85,
     "You could buy {LUXURY CARS,}|{DREAM HOUSES}|and almost anything|you've ever wanted."),
    ('S3', 'But then you step outside.', 0.95, 0.45,
     'But then|you {STEP OUTSIDE.}'),
    ('S3', 'The car showroom is closed.', 1.0, 0.2,
     'The car showroom|is {CLOSED.}'),
    ('S3', 'Restaurants are struggling.', 1.0, 0.2,
     'Restaurants|are {STRUGGLING.}'),
    ('S3', 'Shops have empty shelves.', 1.0, 0.4,
     'Shops have|{EMPTY SHELVES.}'),
    ('S3', 'Why?', 0.95, 0.4,
     '{WHY?}'),
    ('S3', 'Because the people who make, transport and sell these products have also lost their money.', 1.02, 0.65,
     'Because the people|who make, transport|and sell these products|have {ALSO LOST} their money.'),
    ('S4', 'Factories stop producing.', 1.0, 0.2,
     '{FACTORIES} stop producing.'),
    ('S4', 'Drivers cannot afford fuel.', 1.0, 0.2,
     '{DRIVERS} cannot afford fuel.'),
    ('S4', 'Workers cannot pay rent.', 1.0, 0.2,
     '{WORKERS} cannot pay rent.'),
    ('S4', 'Farmers struggle to buy supplies.', 1.0, 0.45,
     '{FARMERS} struggle|to buy supplies.'),
    ('S4', "And suddenly, your biggest problem isn't how much money you have.", 1.0, 0.25,
     "And suddenly,|your {BIGGEST PROBLEM}|isn't how much|money you have."),
    ('S4', "It's that the economy around you is breaking down.", 1.0, 0.65,
     "It's that the economy|around you|is {BREAKING DOWN.}"),
    ('S4', 'And the next problem is even worse...', 0.92, 0.9,
     'And the next problem|is {EVEN WORSE...}'),
    ('S5', 'You might have more money than entire companies.', 1.0, 0.3,
     'You might have|more money than|{ENTIRE COMPANIES.}'),
    ('S5', 'But money only works when people trust it, businesses operate and goods are available.', 1.02, 0.3,
     'But money only works|when {PEOPLE TRUST IT,}|businesses operate|and goods are available.'),
    ('S5', 'If the financial system freezes, your massive bank balance might not help as much as you imagined.', 1.02, 0.75,
     'If the financial system|{FREEZES,}|your massive bank balance|might not help|as much as you imagined.'),
    ('S6', 'Now imagine something different.', 0.97, 0.35,
     'Now imagine|something {DIFFERENT.}'),
    ('S6', 'Your money could help pay workers, restart factories, deliver food and rebuild businesses.', 1.02, 0.3,
     'Your money could help|{PAY WORKERS,}|{RESTART FACTORIES,}|{DELIVER FOOD}|and {REBUILD BUSINESSES.}'),
    ('S6', "You wouldn't just be the richest person alive.", 1.0, 0.2,
     "You wouldn't just be|the richest person alive."),
    ('S6', 'You could become one of the most important people on the planet.', 1.0, 0.85,
     'You could become one|of the {MOST IMPORTANT PEOPLE}|on the planet.'),
    ('S7', "But there's one final twist.", 0.95, 0.65,
     "But there's one|{FINAL TWIST.}"),
    ('S7', 'Governments and financial institutions might have to redesign the monetary system.', 1.02, 0.3,
     'Governments and|financial institutions|might have to {REDESIGN}|the monetary system.'),
    ('S7', 'Your money could remain untouched as a number...', 1.0, 0.35,
     'Your money could remain|{UNTOUCHED} as a number...'),
    ('S7', 'but what it can actually buy would depend on how the new economy works.', 1.02, 0.75,
     'but what it can|{ACTUALLY BUY}|would depend on how|the new economy works.'),
    ('S8', 'So, would you want to be the only rich person on Earth...', 0.98, 0.3,
     'So, would you want|to be the {ONLY RICH PERSON}|on Earth...'),
    ('S8', 'knowing the entire world depends on the money you still have?', 1.0, 0.55,
     'knowing the entire world|depends on the money|you {STILL HAVE?}'),
    ('S8', 'What would you do?', 0.95, 0.0,
     '{WHAT WOULD YOU DO?}'),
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
    "insects": "ˈɪnsˌɛkts", "insect": "ˈɪnsˌɛkt", "bees": "bˈiz", "butterflies": "bˈʌɾəɹflˌIz",
    "plants": "plˈænts", "apples": "ˈæpəlz", "almonds": "ˈɑməndz", "foods": "fˈudz", "crops": "kɹˈɑps",
    "birds": "bˈɜɹdz", "frogs": "fɹˈɔɡz", "bats": "bˈæts", "animals": "ˈænəməlz",
    "populations": "pˌɑpjəlˈAʃənz", "shortages": "ʃˈɔɹɾᵻʤᵻz", "prices": "pɹˈIsᵻz",
    "damaged": "dˈæmᵻʤd", "systems": "sˈɪstəmz", "damaging": "dˈæmᵻʤɪŋ", "rising": "ɹˈIzɪŋ",
    "sounds": "sˈWndz", "depend": "dᵻpˈɛnd", "that's": "ðˈæts", "becomes": "bəkˈʌmz", "bodies": "bˈɑdiz", "specialised": "spˈɛʃəlˌIzd", "cities": "sˈɪɾiz", "aliens": "ˈAljənz",
    "arrived": "əɹˈIvd", "capabilities": "kˌApəbˈɪlᵻɾiz", "countries": "kˈʌntɹiz", "emergencies": "ɪmˈɜɹʤənsiz",
    "intentions": "ɪntˈɛnʃənz", "decisions": "dᵻsˈɪʒənz", "gets": "ɡˈɛts", "religions": "ɹᵻlˈɪʤənz",
    "resources": "ɹˈisɔɹsᵻz",
    "ai": "ˈAˌI", "everyone's": "ˈɛvɹiwˌʌnz", "personalised": "pˈɜɹsᵊnəlˌIzd", "memorising": "mˈɛməɹˌIzɪŋ",
    "friendships": "fɹˈɛndʃˌɪps", "mistakes": "mɪstˈAks", "devices": "dᵻvˈIsᵻz", "face-to-face": "fˈAs tə fˈAs", "catch": "kˈæʧ",
    "companies": "kˈʌmpᵊniz", "depends": "dəpˈɛndz", "discovered": "dəskˈʌvəɹd", "institutions": "ˌɪnstətˈuʃənz",
    "investments": "ɪnvˈɛstmᵊnts", "people's": "pˈipᵊlz", "products": "pɹˈɑdˌʌkts", "restaurants": "ɹˈɛstəɹənts", "wanted": "wˈɑntᵻd",
    "60": "sˈɪksti", "iq": "ˌIkjˈu", "humanity's": "hjumˈænəɾiz", "unrecognisable": "ˌʌnɹˌɛkəɡnˈIzəbᵊl",
    "civilisation": "sˌɪvələzˈAʃən", "satellites": "sˈæɾəlˌIts", "communities": "kəmjˈunəɾiz",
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
    toks = re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*|\.\.\.|[.,!?;:]", text)
    out, words = [], []
    for i, t in enumerate(toks):
        if re.match(r"[A-Za-z0-9]", t):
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
    for tok in re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*|\.\.\.|[.,!?;:]", text):
        if re.match(r"[A-Za-z0-9]", tok):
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
    # snap each punctuation boundary to the nearest real pause (if one is close to where
    # a phoneme-length estimate puts it); otherwise leave it to the estimate
    gaps = [g for g in gaps if g[1] < dur - 0.25]
    wts_all = np.array([n + 1.5 for _, n in words], float)
    cum = np.concatenate([[0], np.cumsum(wts_all)]) / wts_all.sum() * dur
    idx = np.cumsum(groups)[:-1]
    snaps = {}
    for bi in idx:
        est = cum[bi]
        best = min(gaps, key=lambda g: abs((g[0] + g[1]) / 2 - est), default=None)
        if best is not None and abs((best[0] + best[1]) / 2 - est) < 0.45 and best not in snaps.values():
            snaps[bi] = best
    bounds = [0] + [bi for bi in idx if bi in snaps] + [len(words)]
    segs, groups2, s0 = [], [], 0.0
    for i in range(1, len(bounds)):
        end_t = snaps[bounds[i]][0] if i < len(bounds) - 1 else dur
        segs.append((s0, end_t)); groups2.append(bounds[i] - bounds[i - 1])
        if i < len(bounds) - 1:
            s0 = snaps[bounds[i]][1]
    groups = groups2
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
        n = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*", part))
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

    tail = 3.4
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
        allc = [c for ln in lines_out for c in ln["chunks"]]
        for k, c in enumerate(allc, 1):
            end = c["e"] + 0.12 if k == len(allc) else min(c["e"] + 0.12, allc[k]["s"] - 0.01)
            f.write(f"{k}\n{fmt(c['s'])} --> {fmt(end)}\n{c['text'].replace('{','').replace('}','')}\n\n")
    print("TOTAL", round(cur, 2))


if __name__ == "__main__":
    main()
