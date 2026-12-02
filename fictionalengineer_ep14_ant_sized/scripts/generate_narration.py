#!/usr/bin/env python3
"""
WhatIfWired Ep.14 — "What If You Shrank to the Size of an Ant… but Kept Your Human Strength?"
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
VOICE = "af_bella"  # narrator: energetic young male storyteller; dialogue lines name their own voice
SR = 24000

# (scene, spoken text, subtitle chunks, speed, pause after line in s)
# Subtitle chunk words in CAPS-marked with * are highlighted.
LINES = [
    ('S1', 'What if you suddenly became the size of an ant...', 0.95, 0.3,
     'What if you suddenly|became the size|of an {ANT...}', 'af_bella'),
    ('S1', 'but kept all your human strength?', 0.95, 0.35,
     'but kept {ALL}|your human {STRENGTH?}', 'af_bella'),
    ('S1', 'Wait! Why is my bed a mountain?', 1.0, 0.3,
     '{WAIT!}|Why is my bed|a {MOUNTAIN?}', 'am_eric'),
    ('S1', "Congratulations! You're tiny... but still incredibly powerful!", 1.0, 0.6,
     "{CONGRATULATIONS!}|You're {TINY...}|but still|incredibly {POWERFUL!}", 'af_bella'),
    ('S2', "Here's the crazy part. In this thought experiment, your body is tiny, but your muscles still produce normal human force.", 1.0, 0.3,
     "Here's the|{CRAZY PART.}|In this|thought experiment,|your body is tiny,|but your muscles still|produce {NORMAL HUMAN FORCE.}", 'af_bella'),
    ('S2', 'A tiny person with the strength to move objects many times their own size!', 1.0, 0.3,
     'A tiny person|with the {STRENGTH}|to move objects|{MANY TIMES}|their own size!', 'af_bella'),
    ('S2', 'Finally! I can lift something bigger than me!', 1.0, 0.6,
     '{FINALLY!}|I can lift something|{BIGGER THAN ME!}', 'am_eric'),
    ('S3', 'Your house becomes a gigantic wilderness.', 1.0, 0.25,
     'Your house becomes a|{GIGANTIC WILDERNESS.}', 'af_bella'),
    ('S3', 'Carpet fibres look like trees, biscuits become mountains... and your pet cat?', 1.0, 0.7,
     'Carpet fibres|look like {TREES,}|biscuits become|{MOUNTAINS...}|and your pet {CAT?}', 'af_bella'),
    ('S3', "That's no longer a pet. That's a monster!", 0.95, 0.3,
     "That's no longer a pet.|That's a {MONSTER!}", 'af_bella'),
    ('S3', 'Who let the tiger in?!', 1.0, 0.6,
     'Who let the|{TIGER IN?!}', 'am_eric'),
    ('S4', 'And then you meet ants!', 1.0, 0.25,
     'And then|you meet {ANTS!}', 'af_bella'),
    ('S4', "They're already incredibly strong for their size. You might be powerful, but suddenly you're living in their world.", 1.0, 0.3,
     "They're already|incredibly {STRONG}|for their size.|You might be powerful,|but suddenly you're living|in {THEIR WORLD.}", 'af_bella'),
    ('S4', "Okay... I think I'm in the wrong neighbourhood.", 0.95, 0.6,
     "Okay...|I think I'm in the|{WRONG NEIGHBOURHOOD.}", 'am_eric'),
    ('S5', 'But your biggest enemy might not be strength.', 0.95, 0.3,
     'But your biggest enemy|might not be {STRENGTH.}', 'af_bella'),
    ('S5', 'Water droplets can trap you, surface tension becomes important, and even a small raindrop could become a serious danger.', 1.0, 0.3,
     'Water droplets|can {TRAP YOU,}|{SURFACE TENSION}|becomes important,|and even a small raindrop|could become a|{SERIOUS DANGER.}', 'af_bella'),
    ('S5', "It's just a drop of water! Why is it so huge?!", 1.0, 0.6,
     "It's just a|{DROP OF WATER!}|Why is it|{SO HUGE?!}", 'am_eric'),
    ('S6', 'At this size, physics changes everything.', 0.95, 0.25,
     'At this size,|{PHYSICS}|changes everything.', 'af_bella'),
    ('S6', "You'd weigh far less, and falling might be less dangerous. But you'd also lose heat faster, and face challenges your normal body was never designed for.", 1.0, 2.0,
     "You'd weigh|{FAR LESS,}|and falling might be|{LESS DANGEROUS.}|But you'd also|lose {HEAT FASTER,}|and face challenges|your normal body|was never designed for.", 'af_bella'),
    ('S7', 'Nope! I\'m out!', 1.0, 0.4,
     '{NOPE!}|{I\'M OUT!}', 'am_eric'),
    ('S7', 'So... would you enjoy being ant-sized with human strength, or would you run back to normal size? Tell us!', 0.97, 0.0,
     'So...|would you enjoy being|{ANT-SIZED}|with human strength,|or would you run back|to {NORMAL SIZE?}|{TELL US!}', 'af_bella'),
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
    "civilisation": "sˌɪvələzˈAʃən", "remained": "ɹəmˈAnd", "ant-sized": "ˈænt sˌIzd", "droplets": "dɹˈɑpləts", "mountains": "mˈWntᵊnz", "challenges": "ʧˈælənʤᵻz", "biscuits": "bˈɪskɪts", "congratulations": "kəŋɡɹˌæʧəlˈAʃᵊnz", "destroyed": "dəstɹˈYd", "possibilities": "pˌɑsəbˈɪlᵻɾiz", "satellites": "sˈæɾəlˌIts", "communities": "kəmjˈunəɾiz",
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
    scenes["S7"]["end"] = round(cur, 3)
    full = np.concatenate(chunks)
    full *= 0.891 / max(1e-6, np.abs(full).max())
    os.makedirs(os.path.join(PROJECT, "public"), exist_ok=True)
    wavfile.write(os.path.join(PROJECT, "public", "voiceover.wav"), SR, (full * 32767).astype(np.int16))
    # S7 opens on the spider reveal *before* the hero's "Nope!" line
    scenes["S7"]["start"] = round(scenes["S7"]["start"] - 1.6, 3)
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
