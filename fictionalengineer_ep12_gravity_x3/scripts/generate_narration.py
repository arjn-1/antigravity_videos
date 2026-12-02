#!/usr/bin/env python3
"""
WhatIfWired Ep.12 — "What If Earth's Gravity Suddenly Became 3 Times Stronger?"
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
VOICE = "am_fenrir"  # narrator: energetic young male storyteller; dialogue lines name their own voice
SR = 24000

# (scene, spoken text, subtitle chunks, speed, pause after line in s)
# Subtitle chunk words in CAPS-marked with * are highlighted.
LINES = [
    ('S1', 'Imagine waking up tomorrow...', 0.95, 0.25,
     'Imagine waking up|{TOMORROW...}', 'am_fenrir'),
    ('S1', 'and suddenly weighing three times more!', 0.95, 0.35,
     'and suddenly weighing|{THREE TIMES MORE!}', 'am_fenrir'),
    ('S1', 'What?! Why am I so heavy?', 1.0, 0.35,
     '{WHAT?!}|Why am I so {HEAVY?}', 'am_puck'),
    ('S1', "No, you didn't gain weight. Earth's gravity just tripled!", 1.0, 0.6,
     "No, you didn't|gain weight.|Earth's gravity|just {TRIPLED!}", 'am_fenrir'),
    ('S2', 'That seventy kilo person? Same mass... but their weight would feel like two hundred and ten kilos!', 1.0, 0.3,
     'That {SEVENTY KILO}|person?|Same {MASS...}|but their weight|would feel like|{TWO HUNDRED AND TEN KILOS!}', 'am_fenrir'),
    ('S2', 'Walking, running, even standing could become exhausting.', 1.0, 0.3,
     'Walking, running,|even {STANDING}|could become|{EXHAUSTING.}', 'am_fenrir'),
    ('S2', 'Someone... please... help me stand!', 0.95, 0.6,
     'Someone...|please...|{HELP ME STAND!}', 'am_puck'),
    ('S3', "Breaking news! Scientists confirm Earth's gravity has tripled!", 1.0, 0.35,
     "{BREAKING NEWS!}|Scientists confirm|Earth's gravity|has {TRIPLED!}", 'bf_emma'),
    ('S3', 'Cars would struggle.', 1.0, 0.25,
     'Cars would {STRUGGLE.}', 'am_fenrir'),
    ('S3', 'Aircraft could lose the ability to fly safely.', 1.0, 0.25,
     'Aircraft could lose|the ability|to {FLY SAFELY.}', 'am_fenrir'),
    ('S3', 'And birds? Staying in the air would become a serious challenge!', 1.0, 0.6,
     'And {BIRDS?}|Staying in the air|would become a|{SERIOUS CHALLENGE!}', 'am_fenrir'),
    ('S4', 'Buildings and bridges would face enormous extra stress.', 1.0, 0.25,
     'Buildings and bridges|would face|{ENORMOUS}|extra {STRESS.}', 'am_fenrir'),
    ('S4', "Some structures could fail, especially if they weren't designed for these forces.", 1.0, 0.35,
     "Some structures|could {FAIL,}|especially if|they weren't designed|for these {FORCES.}", 'am_fenrir'),
    ('S4', "This isn't just a human problem. Everything has to handle three times the weight!", 0.95, 0.6,
     "This isn't just|a human problem.|Everything has to handle|{THREE TIMES THE WEIGHT!}", 'bm_george'),
    ('S5', 'Survival would depend on strength, technology, food, and specially designed infrastructure.', 1.0, 0.35,
     'Survival would depend on|{STRENGTH,}|{TECHNOLOGY,}|{FOOD,}|and specially designed|{INFRASTRUCTURE.}', 'am_fenrir'),
    ('S5', 'But everyday life would never feel the same.', 0.95, 0.6,
     'But everyday life|would {NEVER}|feel the same.', 'am_fenrir'),
    ('S6', 'One question...', 0.9, 0.3,
     '{ONE QUESTION...}', 'am_fenrir'),
    ('S6', 'could you survive on Earth with three times the gravity?', 0.95, 0.0,
     'could {YOU} survive|on Earth with|{THREE TIMES THE GRAVITY?}', 'am_fenrir'),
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
    "civilisation": "sˌɪvələzˈAʃən", "remained": "ɹəmˈAnd", "destroyed": "dəstɹˈYd", "possibilities": "pˌɑsəbˈɪlᵻɾiz", "satellites": "sˈæɾəlˌIts", "communities": "kəmjˈunəɾiz",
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
    VB = np.load(os.path.join(MODELS, "voices-v1.0.bin"))

    lead = 1.2
    chunks = [np.zeros(int(lead * SR), np.float32)]
    cur = lead
    lines_out, scenes = [], {}
    for item in LINES:
        scene, text, speed, pause, subs = item[:5]
        vname = item[5] if len(item) > 5 else VOICE
        voice = VB[vname]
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
        lines_out.append({"scene": scene, "voice": vname, "text": text, "start": round(cur, 3), "end": round(cur + dur, 3), "words": wt, "chunks": chunks_t})
        scenes.setdefault(scene, {"start": round(cur, 3)})
        chunks.append(audio)
        cur += dur
        chunks.append(np.zeros(int(pause * SR), np.float32))
        cur += pause
        scenes[scene]["end"] = round(cur, 3)
        print(f"{scene} {cur:6.2f}s  {text}\n      {ph}")

    tail = 4.2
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
