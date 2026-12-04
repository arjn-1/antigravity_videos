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
N = "bm_george"
P = "bm_fable"   # the FICTIONAL premier (dramatisation)
NS = 0.97
LINES = [
    ('S1', 'Imagine opening a newspaper in 1895, and seeing a headline that could have changed the entire history of the world.', NS, 0.6, None, N),
    ('S1', 'Britain has just granted India the right to govern itself.', NS, 0.8, None, N),
    ('S1', 'Not in 1947. Not after decades of struggle. But more than fifty years earlier.', NS, 0.8, None, N),
    ('S1', 'What would happen next?', NS, 1.0, None, N),
    ('S2', 'To understand this alternate future, we need to look at the real 1890s.', NS, 0.6, None, N),
    ('S2', 'The Indian National Congress had been founded in 1885. Its early leaders were demanding elected representation, greater political participation, and a stronger Indian voice in government.', NS, 0.6, None, N),
    ('S2', 'The reforms of 1892 offered limited concessions. But real executive power remained in British hands.', NS, 1.1, None, N),
    ('S2', 'Now imagine Britain makes a much bigger decision in 1895. It agrees to an Indian elected government, with control over domestic affairs.', NS, 1.0, None, N),
    ('S3', 'Suddenly, India has something it never had before: a government accountable to Indian representatives.', NS, 0.6, None, N),
    ('S3', 'Indian leaders now have a direct say in taxation, education, infrastructure and domestic policy.', NS, 0.7, None, N),
    ('S3', 'Honourable members, the motion before this House is simple. A school, in every district.', 0.92, 0.8, None, P),
    ('S3', 'For the first time, decisions affecting millions of people are being debated by a government with substantial Indian control.', NS, 0.7, None, N),
    ('S3', 'But this is not complete independence. Britain still controls defence and foreign policy. And the new government faces an enormous challenge: governing a vast, diverse subcontinent.', NS, 1.0, None, N),
    ('S4', 'One of the biggest changes could be economic policy.', NS, 0.5, None, N),
    ('S4', 'An Indian government might prioritise local industries, education, irrigation and infrastructure. More investment could go towards Indian manufacturing and technical training. Cities might develop new industrial centres much earlier.', NS, 0.8, None, N),
    ('S4', 'But faster development is not guaranteed. India would still face limited resources, deep poverty, unequal land ownership, and the enormous cost of building modern industries.', NS, 1.0, None, N),
    ('S5', 'But political autonomy would matter most when ordinary people needed help.', NS, 0.7, None, N),
    ('S5', 'The late nineteenth century saw devastating famines, and severe drought and famine conditions struck again around 1899.', 0.94, 0.8, None, N),
    ('S5', 'An Indian government with control over budgets and relief policy might respond differently, prioritising food distribution, irrigation and rural support.', NS, 1.0, None, N),
    ('S5', 'Yet autonomy would not magically bring rain, erase poverty, or guarantee competent leadership.', 0.94, 0.7, None, N),
    ('S5', 'The real question would be whether the new government could protect the most vulnerable.', 0.94, 1.1, None, N),
    ('S6', 'Now comes a fascinating question. Would the Indian independence movement still happen?', NS, 0.6, None, N),
    ('S6', 'In this timeline, perhaps its character would change completely. Instead of fighting only against colonial rule, political leaders might now fight over how much power India should hold, how quickly Britain should withdraw, and whether the remaining imperial restrictions should end.', NS, 0.6, None, N),
    ('S6', 'Some leaders might accept gradual self-rule. Others could demand full independence, immediately.', NS, 1.0, None, N),
    ('S7', 'Perhaps the biggest unanswered question is Partition.', 0.93, 0.9, None, N),
    ('S7', 'In real history, Bengal was partitioned in 1905, and the reforms of 1909 introduced separate electorates for Muslims.', NS, 0.6, None, N),
    ('S7', 'The 1947 division of British India emerged from a complicated combination of political disagreements, competing nationalisms, colonial policies, and failures of negotiation.', 0.94, 0.9, None, N),
    ('S7', 'In this alternate timeline, earlier self-government might give political leaders more time to negotiate power-sharing, provincial autonomy and minority protections.', NS, 0.8, None, N),
    ('S7', 'Could that prevent Partition? Possibly. But it is far from certain. Religious, regional and political divisions would not simply disappear because India received autonomy earlier.', 0.94, 1.0, None, N),
    ('S8', 'Then history throws another challenge at this young, self-governing India.', NS, 0.6, None, N),
    ('S8', "The First World War begins in 1914. In real history, Britain controlled India's war policy, and more than a million Indians served overseas.", NS, 0.6, None, N),
    ('S8', 'But in our alternate timeline, Indian leaders might have a much stronger voice in deciding whether, and how, the country participates.', NS, 0.7, None, N),
    ('S8', 'And by the time the Second World War arrives, India could be an established self-governing power, negotiating its own role on the world stage.', NS, 1.0, None, N),
    ('S9', 'Fast-forward to today.', NS, 0.7, None, N),
    ('S9', 'In one possible version of this alternate history, India has had more than a century to develop its own political institutions. Its industrial policies, education system and constitutional structure may have evolved differently.', NS, 0.8, None, N),
    ('S9', 'But there is another possibility. Early autonomy could still have produced political instability, economic inequality, and disagreements over power.', NS, 0.7, None, N),
    ('S9', "History doesn't become perfect just because one decision changes.", 0.94, 1.0, None, N),
    ('S10', "One decision in 1895 could have changed India's political journey, its economy, and perhaps even the map of South Asia.", NS, 0.6, None, N),
    ('S10', 'But would earlier autonomy have created a stronger India... or simply a different set of challenges?', 0.94, 1.0, None, N),
    ('S10', 'What do you think? Should Britain have granted India self-rule in 1895?', 0.94, 0.0, None, N),
]

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def two(n):
    if n < 20: return ONES[n]
    return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
def year_words(y):
    hi, lo = divmod(int(y), 100)
    if y.endswith("s"): pass
    return two(hi) + " " + ("hundred" if lo == 0 else ("oh " + ONES[lo] if lo < 10 else two(lo)))

def auto_chunks(text, maxw=8):
    toks = re.findall(r"[^\s]+", text)
    out, cur = [], []
    for t in toks:
        cur.append(t)
        n = len(cur)
        if (re.search(r"[.,!?;:]$|\.\.\.$", t) and n >= 3) or n >= maxw + 2 or (n >= maxw and not any(re.search(r"[.,!?;:]$", x) for x in toks[toks.index(t, 0) + 1: toks.index(t, 0) + 3])):
            out.append(" ".join(cur)); cur = []
    if cur:
        if out and len(cur) <= 2: out[-1] += " " + " ".join(cur)
        else: out.append(" ".join(cur))
    return "|".join(out)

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
    "makes": "mˈAks", "restrictions": "ɹəstɹˈɪkʃᵊnz", "failures": "fˈAljəɹz", "industries": "ˈɪndəstɹiz", "decades": "dˈɛkAdz",
    "reforms": "ɹəfˈɔɹmz", "divisions": "dəvˈɪʒᵊnz", "prioritising": "pɹIˈɔɹətˌIzɪŋ", "nationalisms": "nˈæʃᵊnəlˌɪzᵊmz", "towards": "təwˈɔɹdz",
    "arrives": "əɹˈIvz", "elected": "əlˈɛktəd", "policies": "pˈɑləsiz", "participates": "pɑɹtˈɪsəpˌAts", "fast-forward": "fˌæstfˈɔɹwəɹd",
    "representatives": "ɹˌɛpɹəzˈɛnɾəɾɪvz", "electorates": "əlˈɛktəɹəts", "power-sharing": "pˈWəɹʃˌɛɹɪŋ", "budgets": "bˈʌʤəts",
    "famines": "fˈæmənz", "emerged": "əmˈɜɹʤd", "movements": "mˈuvmənts", "india's": "ˈɪndiəz", "muslims": "mˈʌzləmz", "begins": "bəɡˈɪnz",
    "evolved": "əvˈɑlvd", "created": "kɹiˈAɾəd", "self-rule": "sˌɛlfɹˈul", "self-government": "sˌɛlfɡˈʌvəɹnmənt", "self-governing": "sˌɛlfɡˈʌvəɹnɪŋ",
    "gta": "ʤˌitˌiˈA", "npc": "ˌɛnpˌisˈi", "xp": "ˌɛkspˈi", "rewards": "ɹəwˈɔɹdz", "objectives": "əbʤˈɛktɪvz",
    "citizens": "sˈɪɾəzᵊnz", "that'll": "ðˈæɾᵊl", "behaves": "bəhˈAvz", "injuries": "ˈɪnʤəɹiz", "minimap": "mˈɪnimˌæp",
    "what's": "wˈʌts", "helicopters": "hˈɛləkˌɑptəɹz", "events": "əvˈɛnts", "characters": "kˈɛɹəktəɹz", "comments": "kˈɑmˌɛnts",
}


def lookup(w):
    lw = w.lower()
    m = re.fullmatch(r"(1[89]\d\d)(s?)", lw)
    if m:
        ws = year_words(m.group(1)).split()
        if m.group(2):
            ws[-1] = {"ninety": "nineties", "eighty": "eighties"}.get(ws[-1], ws[-1] + "s")
        return " ".join(lookup(x) for x in ws)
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
    cache = "/tmp/ep16_tts"; os.makedirs(cache, exist_ok=True)
    clips = []
    for item in LINES:
        scene, text, speed, pause, subs = item[:5]
        subs = subs or auto_chunks(text)
        vname = item[5] if len(item) > 5 else VOICE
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
    TARGET = {"S1": 0.0, "S2": 27.0, "S3": 27.0, "S4": 27.0, "S5": 27.0, "S6": 27.0, "S7": 27.0, "S8": 27.0, "S9": 27.0, "S10": 27.0}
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
            p2 = pause * 0.85 + extra * max(pause, 0.2) / wsum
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
