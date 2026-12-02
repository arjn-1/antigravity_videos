#!/usr/bin/env python3
"""
FictionalEngineer Ep.15 — "What If Your Entire World Turned Into GTA?"
Kokoro TTS (kokoro-v1.0.onnx, narrator am_onyx) narration.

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
VOICE = "am_onyx"  # narrator: deep, charismatic gaming commentator; dialogue lines name their own voice
SR = 24000

# (scene, spoken text, subtitle chunks, speed, pause after line in s)
# Subtitle chunk words in CAPS-marked with * are highlighted.
N, H = "am_onyx", "am_puck"
LINES = [
    ('S1', 'Imagine waking up tomorrow... and discovering your entire world has turned into GTA!', 1.0, 0.35,
     'Imagine waking up|{TOMORROW...}|and discovering|your entire world|has turned into {GTA!}', N),
    ('S1', 'A minimap appears, your health bar is visible, and suddenly... your life has missions!', 1.0, 0.4,
     'A {MINIMAP} appears,|your {HEALTH BAR}|is visible,|and suddenly...|your life has {MISSIONS!}', N),
    ('S1', 'Hold on... am I in a game?!', 1.0, 0.6,
     'Hold on...|am I in a {GAME?!}', H),
    ('S2', 'You step outside, and boom! Missions everywhere.', 1.0, 0.3,
     'You step outside,|and {BOOM!}|Missions {EVERYWHERE.}', N),
    ('S2', 'Get breakfast. Find your keys. Deliver a package. Even buying coffee feels like completing a side quest!', 1.0, 0.35,
     'Get {BREAKFAST.}|Find your {KEYS.}|Deliver a {PACKAGE.}|Even buying coffee|feels like completing|a {SIDE QUEST!}', N),
    ('S2', 'Oh, thank you, dear!', 1.0, 0.3,
     'Oh, thank you,|{DEAR!}', 'bf_alice'),
    ('S2', 'Finally! My life has objectives!', 1.0, 0.6,
     '{FINALLY!}|My life has|{OBJECTIVES!}', H),
    ('S3', 'Then you notice something weird. Everyone behaves like an NPC!', 1.0, 0.35,
     'Then you notice|something {WEIRD.}|Everyone behaves|like an {NPC!}', N),
    ('S3', 'Hey! Are you real?', 1.0, 0.35,
     '{HEY!}|Are you {REAL?}', H),
    ('S3', 'Nice weather today.', 0.95, 0.5,
     'Nice weather {TODAY.}', 'bm_george'),
    ('S3', "Some repeat the same sentence, some walk in circles, and some seem to have absolutely no idea what's happening.", 1.0, 0.35,
     "Some repeat|the {SAME SENTENCE,}|some walk in {CIRCLES,}|and some seem to have|absolutely {NO IDEA}|what's happening.", N),
    ('S3', 'Nice weather today.', 0.95, 0.4,
     'Nice weather {TODAY.}', 'bm_george'),
    ('S3', 'Yeah... you said that.', 1.0, 0.6,
     'Yeah...|you {SAID THAT.}', H),
    ('S4', 'And then... you discover the wanted system.', 0.95, 0.3,
     'And then...|you discover the|{WANTED SYSTEM.}', N),
    ('S4', "One tiny misunderstanding, and suddenly there's a wanted star above your head!", 1.0, 0.3,
     "One tiny|{MISUNDERSTANDING,}|and suddenly there's a|{WANTED STAR}|above your head!", N),
    ('S4', "Wait! I didn't even do anything!", 1.0, 0.35,
     "{WAIT!}|I didn't even|{DO ANYTHING!}", H),
    ('S4', 'Breaking news. Glowing stars are appearing above citizens all across the city.', 1.0, 0.3,
     '{BREAKING NEWS.}|Glowing stars are appearing|above citizens|all across the {CITY.}', 'bf_emma'),
    ('S4', 'Police sirens start, helicopters appear, and your peaceful morning becomes a full-blown action sequence!', 1.0, 0.35,
     'Police {SIRENS} start,|{HELICOPTERS} appear,|and your peaceful morning|becomes a full-blown|{ACTION SEQUENCE!}', N),
    ('S4', "Okay, okay! I'll pay for the apples!", 1.0, 0.6,
     "Okay, okay!|I'll pay for the {APPLES!}", H),
    ('S5', 'Even vehicles have interaction prompts!', 1.0, 0.3,
     'Even {VEHICLES}|have interaction {PROMPTS!}', N),
    ('S5', 'Sure, borrow my car. Just bring it back in one piece!', 1.0, 0.3,
     'Sure, borrow my car.|Just bring it back|in {ONE PIECE!}', 'am_adam'),
    ('S5', 'Okay... now this is interesting!', 1.0, 0.35,
     'Okay...|now this is|{INTERESTING!}', H),
    ('S5', 'Suddenly, your city feels like a giant driving simulator. Every road looks like a mission route, and every destination has a marker.', 1.0, 0.35,
     'Suddenly, your city|feels like a giant|{DRIVING SIMULATOR.}|Every road looks like|a {MISSION ROUTE,}|and every destination|has a {MARKER.}', N),
    ('S5', 'And yes... you still stop at red lights.', 1.0, 0.6,
     'And yes...|you still stop at|{RED LIGHTS.}', N),
    ('S6', 'But the funniest part? Random events!', 1.0, 0.3,
     'But the funniest part?|{RANDOM EVENTS!}', N),
    ('S6', "A dog starts following you, a stranger offers a ridiculous challenge, and suddenly there's a side quest in the middle of the street!", 1.0, 0.3,
     "A {DOG} starts following you,|a stranger offers a|{RIDICULOUS CHALLENGE,}|and suddenly there's a|{SIDE QUEST}|in the middle of the street!", N),
    ('S6', 'Dance off! Right now!', 1.0, 0.3,
     '{DANCE OFF!}|Right {NOW!}', 'am_echo'),
    ('S6', 'Can I please have one normal day?', 1.0, 0.6,
     'Can I {PLEASE}|have one|{NORMAL DAY?}', H),
    ('S7', 'You even get mission rewards, virtual money, and progress levels.', 1.0, 0.35,
     'You even get|{MISSION REWARDS,}|{VIRTUAL MONEY,}|and progress {LEVELS.}', N),
    ('S7', "That'll be four fifty, please.", 1.0, 0.3,
     "That'll be|{FOUR FIFTY,} please.", 'af_sarah'),
    ('S7', 'Sorry. We only take real money.', 1.0, 0.3,
     'Sorry.|We only take|{REAL MONEY.}', 'af_sarah'),
    ('S7', "What do you mean I can't pay with XP?!", 1.0, 0.4,
     "What do you mean|I can't pay with {XP?!}", H),
    ('S7', "Yep. There's a catch... your game money doesn't automatically pay your actual rent!", 1.0, 0.8,
     "Yep.|There's a {CATCH...}|your game money doesn't|automatically pay|your actual {RENT!}", N),
    ('S8', 'Then... reality hits.', 0.9, 0.6,
     'Then...|{REALITY HITS.}', N),
    ('S8', "Someone ignores a real emergency, because they think it's just another game event.", 0.95, 0.5,
     "Someone ignores a|{REAL EMERGENCY,}|because they think it's|just another {GAME EVENT.}", N),
    ('S8', "These aren't just game characters. They're real people.", 0.92, 0.45,
     "These aren't just|game characters.|They're {REAL PEOPLE.}", N),
    ('S8', "Emergencies aren't missions, injuries aren't health bar damage, and your actions still have real consequences.", 0.93, 0.4,
     "Emergencies aren't {MISSIONS,}|injuries aren't|health bar damage,|and your actions still have|{REAL CONSEQUENCES.}", N),
    ('S8', 'Thank you, son.', 0.95, 0.5,
     'Thank you, {SON.}', 'bm_lewis'),
    ('S8', "Okay... maybe this isn't just a game.", 0.95, 0.8,
     "Okay...|maybe this isn't|just a {GAME.}", H),
    ('S9', 'Imagine having an endless open world to explore. Every day brings a new adventure.', 0.97, 0.4,
     'Imagine having an|{ENDLESS OPEN WORLD}|to explore.|Every day brings a|{NEW ADVENTURE.}', N),
    ('S9', 'But would you really want your entire life to work like a video game?', 0.97, 0.5,
     'But would you really want|your entire life|to work like a|{VIDEO GAME?}', N),
    ('S9', 'Having a GTA style world sounds amazing... until you realise you still have to live in it!', 0.97, 0.7,
     'Having a GTA style world|sounds {AMAZING...}|until you realise|you still have to|{LIVE IN IT!}', N),
    ('S10', 'So... would you press start?', 0.95, 0.4,
     'So...|would you press {START?}', N),
    ('S10', 'Tell us in the comments!', 1.0, 0.0,
     'Tell us in the {COMMENTS!}', N),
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
    "gta": "ʤˌitˌiˈA", "npc": "ˌɛnpˌisˈi", "xp": "ˌɛkspˈi", "rewards": "ɹəwˈɔɹdz", "objectives": "əbʤˈɛktɪvz",
    "citizens": "sˈɪɾəzᵊnz", "that'll": "ðˈæɾᵊl", "behaves": "bəhˈAvz", "injuries": "ˈɪnʤəɹiz", "minimap": "mˈɪnimˌæp",
    "what's": "wˈʌts", "helicopters": "hˈɛləkˌɑptəɹz", "events": "əvˈɛnts", "characters": "kˈɛɹəktəɹz", "comments": "kˈɑmˌɛnts",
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

    # 1) synthesize every line once (cached by text/voice/speed so re-layout is instant)
    import hashlib
    cache = "/tmp/ep15_tts"; os.makedirs(cache, exist_ok=True)
    clips = []
    for item in LINES:
        scene, text, speed, pause, subs = item[:5]
        vname = item[5] if len(item) > 5 else VOICE
        if vname == N and speed >= 1.0:
            speed = 0.96
        key = hashlib.md5(f"{text}|{vname}|{speed}".encode()).hexdigest()
        fp = os.path.join(cache, key + ".npy")
        ph, words = phonemize(text)
        if os.path.exists(fp):
            audio = np.load(fp)
        else:
            toks = [vocab[c] for c in ph if c in vocab]
            style = VB[vname][len(toks)]
            audio = sess.run(None, {
                "tokens": np.array([[0, *toks, 0]], np.int64),
                "style": np.asarray(style, np.float32).reshape(1, 256),
                "speed": np.array([speed], np.float32),
            })[0].astype(np.float32)
            idx = np.where(np.abs(audio) > 0.01)[0]
            audio = audio[max(0, idx[0] - 600): min(len(audio), idx[-1] + 1200)]
            np.save(fp, audio)
        clips.append((scene, text, pause, subs, vname, audio, words, ph))
    # 2) lay scenes into the storyboard windows: spare time is shared out between the
    #    scene's pauses (so gags breathe) rather than dumped at the end
    order = []
    for c in clips:
        if c[0] not in order:
            order.append(c[0])
    TARGET = {"S1": 0.0, "S2": 15.0, "S3": 35.0, "S4": 55.0, "S5": 78.0, "S6": 100.0, "S7": 120.0, "S8": 140.0, "S9": 160.5, "S10": 175.0}
    lead = 1.2
    chunks = [np.zeros(int(lead * SR), np.float32)]
    cur = lead
    lines_out, scenes = [], {}
    for si, sc in enumerate(order):
        cl = [c for c in clips if c[0] == sc]
        natural = sum(len(c[5]) / SR + c[2] for c in cl) + (lead if si == 0 else 0.35)
        window = (TARGET[order[si + 1]] - TARGET[sc]) if si + 1 < len(order) else natural
        extra = max(0.0, window - natural)
        wsum = sum(max(c[2], 0.2) for c in cl)
        if si > 0:
            scenes[sc] = {"start": round(cur, 3)}
            chunks.append(np.zeros(int(0.35 * SR), np.float32)); cur += 0.35
        else:
            scenes[sc] = {"start": 0.0}
        for scene, text, pause, subs, vname, audio, words, ph in cl:
            dur = len(audio) / SR
            wt = word_times(audio, text, words, cur)
            chunks_t = chunk_times(subs, wt)
            lines_out.append({"scene": scene, "voice": vname, "text": text, "start": round(cur, 3), "end": round(cur + dur, 3), "words": wt, "chunks": chunks_t})
            chunks.append(audio); cur += dur
            p2 = pause + extra * max(pause, 0.2) / wsum
            chunks.append(np.zeros(int(p2 * SR), np.float32)); cur += p2
            print(f"{scene} {cur:6.2f}s  {text}")
        scenes[sc]["end"] = round(cur, 3)

    tail = 4.2
    chunks.append(np.zeros(int(tail * SR), np.float32))
    cur += tail
    scenes["S10"]["end"] = round(cur, 3)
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
