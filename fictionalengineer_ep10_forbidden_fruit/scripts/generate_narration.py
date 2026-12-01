#!/usr/bin/env python3
"""
WhatIfWired Ep.10 — "What If Adam and Eve Never Ate the Forbidden Fruit?"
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
    ('S1', 'One forbidden fruit changed the story of humanity.', 0.817, 0.7,
     'One {FORBIDDEN FRUIT}|changed the story|of {HUMANITY.}'),
    ('S1', 'But what if Adam and Eve had never eaten it?', 0.836, 0.65,
     'But what if|Adam and Eve|had {NEVER EATEN IT?}'),
    ('S1', 'What if they simply walked away?', 0.8, 1.25,
     'What if they simply|{WALKED AWAY?}'),
    ('S2', 'Imagine this.', 0.817, 0.5,
     '{IMAGINE THIS.}'),
    ('S2', 'Adam and Eve remain in Eden.', 0.836, 0.45,
     'Adam and Eve|{REMAIN IN EDEN.}'),
    ('S2', 'No expulsion from paradise.', 0.817, 0.55,
     'No expulsion|from {PARADISE.}'),
    ('S2', 'They continue living in a world filled with beauty, abundance and peace.', 0.855, 1.35,
     'They continue living|in a world filled|with {BEAUTY,}|{ABUNDANCE}|and {PEACE.}'),
    ('S3', 'In the Genesis story, eating the fruit is followed by awareness of their nakedness, fear and hiding.', 0.874, 0.6,
     'In the {GENESIS} story,|eating the fruit|is followed by|awareness of their nakedness,|{FEAR AND HIDING.}'),
    ('S3', 'In this alternate version, that moment never happens.', 0.836, 0.5,
     'In this alternate version,|that moment|{NEVER HAPPENS.}'),
    ('S3', 'Their life in the garden continues, unchanged.', 0.836, 1.35,
     'Their life in the garden|continues,|{UNCHANGED.}'),
    ('S4', "But here's a fascinating question.", 0.817, 0.55,
     "But here's a|{FASCINATING QUESTION.}"),
    ('S4', 'Would humanity ever build cities, invent technology, or explore the world beyond Eden?', 0.874, 0.65,
     'Would humanity ever|{BUILD CITIES,}|{INVENT TECHNOLOGY,}|or explore the world|{BEYOND EDEN?}'),
    ('S4', 'Perhaps life would remain simple.', 0.836, 0.5,
     'Perhaps life would|{REMAIN SIMPLE.}'),
    ('S4', 'Or perhaps humans would still discover and create, just without the same beginning.', 0.874, 1.35,
     'Or perhaps humans|would still {DISCOVER}|and {CREATE,}|just without|the {SAME BEGINNING.}'),
    ('S5', 'And what about suffering and death?', 0.8, 0.7,
     'And what about|{SUFFERING AND DEATH?}'),
    ('S5', 'The story connects the disobedience with hardship, and expulsion from Eden.', 0.855, 0.55,
     'The story connects|the {DISOBEDIENCE}|with {HARDSHIP,}|and expulsion from Eden.'),
    ('S5', 'Without that event, could humans have remained in paradise forever?', 0.836, 0.6,
     'Without that event,|could humans have|remained in paradise|{FOREVER?}'),
    ('S5', 'The story leaves us imagining the possibilities.', 0.836, 1.35,
     'The story leaves us|imagining the|{POSSIBILITIES.}'),
    ('S6', 'But perhaps the biggest twist is this.', 0.8, 0.75,
     'But perhaps the|{BIGGEST TWIST}|is this.'),
    ('S6', "Avoiding the fruit wouldn't necessarily mean humanity would never learn.", 0.855, 0.55,
     'Avoiding the fruit|wouldn\'t necessarily mean|humanity would|{NEVER LEARN.}'),
    ('S6', 'They might still discover, explore and grow.', 0.836, 0.55,
     'They might still|{DISCOVER, EXPLORE}|and {GROW.}'),
    ('S6', 'The difference is that human history could begin without the same act of disobedience.', 0.855, 1.35,
     'The difference is that|{HUMAN HISTORY}|could begin without|the same act|of {DISOBEDIENCE.}'),
    ('S7', 'So, would a world without the forbidden fruit have been perfect paradise...', 0.836, 0.6,
     'So, would a world|without the forbidden fruit|have been|{PERFECT PARADISE...}'),
    ('S7', 'or would humanity have missed the journey that made us who we are?', 0.836, 0.75,
     'or would humanity|have missed {THE JOURNEY}|that made us|{WHO WE ARE?}'),
    ('S7', 'What do you think?', 0.8, 0.0,
     '{WHAT DO YOU THINK?}'),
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
    "ambulances": "ˈæmbjələnsᵻz", "deliveries": "dəlˈɪvəɹiz", "engines": "ˈɛnʤənz", "handcarts": "hˈændkˌɑɹts",
    "hospitals": "hˈɑspˌɪɾᵊlz", "markets": "mˈɑɹkəts", "supermarkets": "sˈupəɹmˌɑɹkəts", "transport-related": "tɹˈænspˌɔɹt ɹəlˈAɾᵻd",
    "60": "sˈɪksti", "iq": "ˌIkjˈu", "humanity's": "hjumˈænəɾiz", "unrecognisable": "ˌʌnɹˌɛkəɡnˈIzəbᵊl",
    "civilisation": "sˌɪvələzˈAʃən", "remained": "ɹəmˈAnd", "possibilities": "pˌɑsəbˈɪlᵻɾiz", "satellites": "sˈæɾəlˌIts", "communities": "kəmjˈunəɾiz",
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

    lead = 1.2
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

    tail = 4.6
    chunks.append(np.zeros(int(tail * SR), np.float32))
    cur += tail
    scenes["S7"]["end"] = round(cur, 3)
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
