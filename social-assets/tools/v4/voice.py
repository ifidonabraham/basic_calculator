"""v4 narration: Supertonic 3 (runs locally, 44.1 kHz), several takes per line, exact word times, broadcast-style mastering.
Usage: voice.py script.json OUT.wav OUT.js [sid=7] [speed=1.0] [takes=5]
script: [{"say":"caption words", "show"?, "tts"? (text spoken, if spelled differently), "align"? (words as spoken), "gap"?, "speed"?}]"""
import base64, json, os, re, subprocess, sys, tempfile
import numpy as np
D = os.path.expanduser("~/supertonic/"); SR = 44100


def setup():
    try: import sherpa_onnx, pocketsphinx, librosa, soundfile  # noqa
    except ImportError: subprocess.check_call([sys.executable, "-m", "pip", "install", "--break-system-packages", "-q", "sherpa-onnx", "pocketsphinx", "librosa", "soundfile"])
    if os.path.exists(D + "voice.bin"): return
    os.makedirs(D, exist_ok=True); t = tempfile.mkdtemp()          # MIT code / open weights, shipped in three npm packages
    for p in ("", "-2", "-3"):
        n = "donki-lle-voice-multi" + p; os.makedirs(f"{t}/{n}"); f = subprocess.check_output(["npm", "pack", f"@3sln/{n}@0.1.1", "--silent"], cwd=t, text=True).strip().splitlines()[-1]
        subprocess.check_call(["tar", "xzf", f, "-C", n], cwd=t)
    man = json.loads(re.search(r"export default (\{.*\});", open(f"{t}/donki-lle-voice-multi/package/voice.js").read(), re.S)[1])
    for name, f in man["files"].items():
        b = b"".join(base64.b64decode(re.search(r'"(.*)"', open(f"{t}/{m[1]}/package/{m[2]}").read(), re.S)[1]) for m in (re.match(r"@3sln/([\w-]+)@[\d.]+/(.*)", p) for p in f["parts"]))
        assert len(b) == f["size"], name; open(D + name, "wb").write(b)


def engine():
    import sherpa_onnx as so
    m = so.OfflineTtsSupertonicModelConfig(D + "duration_predictor.onnx", D + "text_encoder.onnx", D + "vector_estimator.onnx", D + "vocoder.onnx", D + "tts.json", D + "unicode_indexer.bin", D + "voice.bin")
    e = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=2)))
    def say(text, sid, speed, steps=20):
        g = so.GenerationConfig(); g.sid = sid; g.speed = speed; g.num_steps = steps; g.extra = {"lang": "en"}; a = e.generate(text, g); return np.array(a.samples, np.float32)
    return say


EXTRA = {"vizio": "V IH Z IY OW", "iphone": "AY F OW N", "iphones": "AY F OW N Z", "reddit": "R EH D IH T", "lg": "EH L JH IY", "adverts": "AE D V ER T S", "norad": "N AO R AE D"}      # names the dictionary lacks: add more here (ARPAbet)


def align(x, words):
    """word start/end in seconds, and how well the audio matches the words (higher = clearer)"""
    import librosa; from pocketsphinx import Decoder
    y = (np.clip(librosa.resample(x, orig_sr=SR, target_sr=16000), -1, 1) * 32000).astype("<i2").tobytes()
    d = Decoder(samprate=16000, loglevel="FATAL"); miss = []
    for w, ph in EXTRA.items():
        if d.lookup_word(w) is None: d.add_word(w, ph, True)
    for w in words:
        if d.lookup_word(w) is None:                               # compound such as "passcode": join two known halves
            h = [(w[:i], w[i:]) for i in range(3, len(w) - 2) if d.lookup_word(w[:i]) and d.lookup_word(w[i:])]
            if h: d.add_word(w, " ".join(d.lookup_word(q) for q in h[0]), True)
            else: miss.append(w)
    assert not miss, f"not in the dictionary, spell differently in 'align': {miss}"
    d.set_align_text(" ".join(words)); d.start_utt(); d.process_raw(y, full_utt=True); d.end_utt()
    s = [q for q in d.seg() if not q.word.startswith("<") and not q.word.startswith("[")]
    if len(s) != len(words): return None, 0
    return [(q.start_frame / 100, (q.end_frame + 1) / 100) for q in s], heard(y, words)


def heard(y, words):
    """share of the words a plain speech recogniser hears without help (0-1)"""
    import difflib; from pocketsphinx import Decoder
    d = Decoder(samprate=16000, loglevel="FATAL"); d.start_utt(); d.process_raw(y, full_utt=True); d.end_utt(); h = d.hyp()
    return difflib.SequenceMatcher(None, words, re.sub(r"\(\d\)", "", h.hypstr).split() if h else []).ratio()


def lively(x):
    import librosa
    f, _, _ = librosa.pyin(librosa.resample(x, orig_sr=SR, target_sr=16000), fmin=60, fmax=350, sr=16000); f = f[~np.isnan(f)]
    return 12 * np.log2(np.percentile(f, 95) / np.percentile(f, 5)) if len(f) > 9 else 0


def main():
    setup(); import soundfile as sf
    script = json.load(open(sys.argv[1])); out, js = sys.argv[2:4]; a = sys.argv[4:]; sid = int(a[0]) if a else 7; speed = float(a[1]) if len(a) > 1 else 1.0; takes = int(a[2]) if len(a) > 2 else 5
    say = engine(); pieces, lines, words, t = [np.zeros(int(.05 * SR), np.float32)], [], [], .05
    for li, l in enumerate(script):
        show = l.get("show", l["say"]).split(); aw = l.get("align", re.sub(r"[^\w' ]", " ", l["say"])).lower().split(); assert len(aw) == len(show), (show, aw); best = None
        for k in range(takes):
            x = say(l.get("tts", l["say"]), l.get("sid", sid), l.get("speed", speed) * (1 + .012 * (k - takes // 2))); w, clear = align(x, aw)
            if w is None: continue
            score = clear * 6 + min(lively(x), 14) * .35                   # clear first, then expressive
            if best is None or score > best[0]: best = (score, x, w, clear, lively(x))
        assert best, "no usable take: " + l["say"]
        _, x, w, clear, lv = best; en = np.convolve(np.abs(x), np.ones(441) / 441, "same"); on = np.where(en > .012)[0]; lo = max(0, on[0] / SR - .03); hi = min(len(x) / SR, on[-1] / SR + .09)
        # shorten pauses inside the line that run longer than .32 s
        cut = []; q = None
        for i in range(int(lo * 100), int(hi * 100)):
            s = en[i * 441] < .008
            if s and q is None: q = i
            if not s and q is not None:
                if i - q > 32: cut.append((q / 100 + .14, i / 100 - .14))
                q = None
        def tm(z): return z - sum(max(0, min(z, b) - a_) for a_, b in cut)
        seg = np.concatenate([x[int(p * SR):int(r * SR)] for p, r in zip([lo] + [b for _, b in cut], [a_ for a_, _ in cut] + [hi])]); f = int(.008 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        seg *= .12 / np.sqrt(np.mean(seg[np.abs(seg) > .01] ** 2))
        for s, (b, e) in zip(show, w): words.append([s, round(t + max(0, tm(b) - lo), 3), round(t + max(0, tm(e) - lo), 3), li])
        n = len(seg) / SR; lines.append([round(t, 3), round(t + n, 3), " ".join(show)]); gap = l.get("gap", .2); pieces += [seg, np.zeros(int(gap * SR), np.float32)]; t += n + int(gap * SR) / SR
        print(lines[-1], "clarity", round(clear, 2), "pitch range", round(lv, 1), "st")
    raw = tempfile.mktemp(".wav"); sf.write(raw, np.concatenate(pieces), SR)
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-filter_complex",   # warmth, presence, de-ess, two gentle compressors, a hint of room
        "[0]highpass=f=65,equalizer=f=130:t=q:w=.9:g=2.5,equalizer=f=380:t=q:w=1.1:g=-2.5,equalizer=f=3400:t=q:w=1:g=2,treble=f=10000:g=2,deesser=i=.35,acompressor=threshold=-22dB:ratio=3:attack=6:release=90:makeup=2,acompressor=threshold=-12dB:ratio=4:attack=1:release=50,asplit[a][b];"
        "[b]highpass=f=300,lowpass=f=5000,aecho=.7:.5:17|29|41:.22|.15|.09,volume=.10[r];[a][r]amix=2:normalize=0:duration=first,alimiter=limit=.93", "-ar", str(SR), "-ac", "1", out])
    open(js, "w").write(f"window.LINES={json.dumps(lines)};window.WORDS={json.dumps(words)};window.TOTAL={t:.3f};"); print("total", round(t, 2), "s,", len([w for w in words if w[0] != "_"]), "words")


if __name__ == "__main__": main()
