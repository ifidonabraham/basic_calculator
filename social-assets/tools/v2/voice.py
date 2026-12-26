"""Natural narration (Kokoro, runs locally) with exact word timings.
Usage: voice.py script.json OUT.wav OUT.js [voice=am_michael] [speed=1.08]
script.json: [{"say": "...", "show": "optional caption text, same word count", "gap": 0.15}, ...]
OUT.js: window.LINES=[[start,end,text]]; window.WORDS=[[word,start,end,line]]; window.TOTAL
Model files download once from GitHub releases into ~/kokoro."""
import json, os, re, subprocess, sys, tempfile
import numpy as np
D = os.path.expanduser("~/kokoro"); B = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
SR = 24000


def setup():
    try:
        import kokoro_onnx, onnx, soundfile  # noqa
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--break-system-packages", "-q", "kokoro-onnx", "onnx", "soundfile"])
    os.makedirs(D, exist_ok=True)
    for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
        if not os.path.exists(f"{D}/{f}"):
            subprocess.check_call(["curl", "-fsSL", "-m", "900", "-o", f"{D}/{f}.part", B + f]); os.rename(f"{D}/{f}.part", f"{D}/{f}")
    if not os.path.exists(f"{D}/timed.onnx"):          # expose per-phoneme durations
        import onnx
        m = onnx.load(f"{D}/kokoro-v1.0.onnx")
        m.graph.output.append(onnx.helper.make_empty_tensor_value_info("/encoder/Clip_output_0"))
        onnx.save(m, f"{D}/timed.onnx")


def main():
    setup()
    import onnxruntime as ort, soundfile as sf
    from kokoro_onnx.tokenizer import Tokenizer
    script = json.load(open(sys.argv[1])); out, js = sys.argv[2:4]
    voice = sys.argv[4] if len(sys.argv) > 4 else "am_michael"; speed = float(sys.argv[5]) if len(sys.argv) > 5 else 1.08
    tk = Tokenizer(); st = np.load(f"{D}/voices-v1.0.bin")[voice]; s = ort.InferenceSession(f"{D}/timed.onnx")
    pieces, lines, words, t = [np.zeros(int(.06 * SR))], [], [], .06
    for li, l in enumerate(script):
        ph = tk.phonemize(l["say"], "en-us"); ids = tk.tokenize(ph)
        assert len(ids) == len(ph), "phoneme outside vocab: " + ph
        a, dur = s.run(None, {"tokens": np.array([[0, *ids, 0]], np.int64), "style": st[len(ids)].astype(np.float32).reshape(1, 256), "speed": np.array([speed], np.float32)})
        a = a.ravel(); dur = dur.ravel() * 600 / SR; edge = np.concatenate([[0], np.cumsum(dur)]) * (len(a) / SR) / dur.sum()
        groups = [(m.start(), m.end()) for m in re.finditer(r"\S+", ph)]
        show = l.get("show", l["say"]).split(); say = l["say"].split()
        assert len(show) == len(say), "show/say word counts differ: " + l["say"]
        if len(groups) != len(say):                    # espeak merged words ("of the"): split that group by word length
            wl = [len(re.sub(r"\W", "", tk.phonemize(w, "en-us"))) or 1 for w in say]; gl = [e - b for b, e in groups]
            ng, gi = [], 0; wi = 0
            while wi < len(say):
                extra = (len(say) - wi) - (len(groups) - gi)
                b, e = groups[gi]
                if extra > 0 and wi + 1 < len(say) and abs(gl[gi] - wl[wi] - wl[wi + 1]) < abs(gl[gi] - wl[wi]):
                    mid = b + round((e - b) * wl[wi] / (wl[wi] + wl[wi + 1])); ng += [(b, mid), (mid, e)]; wi += 2
                else: ng.append((b, e)); wi += 1
                gi += 1
            groups = ng
        assert len(groups) == len(say), f"word/phoneme mismatch: {l['say']} | {ph}"
        first, last = edge[groups[0][0] + 1], edge[groups[-1][1] + 1]
        lo = max(0, first - .04); hi = min(len(a) / SR, last + .08)
        seg = a[int(lo * SR):int(hi * SR)].copy(); f = int(.012 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        for w, (b, e) in zip(show, groups): words.append([w, round(t + edge[b + 1] - lo, 3), round(t + edge[e + 1] - lo, 3), li])
        gap = l.get("gap", .14); lines.append([round(t, 3), round(t + hi - lo, 3), " ".join(show)])
        pieces += [seg, np.zeros(int(gap * SR))]; t += len(seg) / SR + int(gap * SR) / SR
    a = np.concatenate(pieces); raw = tempfile.mktemp(".wav"); sf.write(raw, a, SR)
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
        "highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=4500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2", "-ar", "44100", "-ac", "1", out])
    open(js, "w").write(f"window.LINES={json.dumps(lines)};window.WORDS={json.dumps(words)};window.TOTAL={t:.3f};")
    for l in lines: print(l)
    print("total", round(t, 2))


main()
