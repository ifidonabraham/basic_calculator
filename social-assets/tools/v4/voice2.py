"""v4.1 narration: Pocket TTS (Kyutai, CC-BY-4.0, runs locally) speaking whole passages, so the melody carries from line to line.
Usage: voice2.py script.json OUT.wav OUT.js [ref=michael] [takes=10] [tempo=1.0]
script: [{"say", "show"?, "tts"?, "align"?, "gap"? (least silence after the line), "chunk"? (lines with the same number are spoken in one breath)}]
Reference voices live in voice_ref/ and are synthetic: no real person is copied. Every take is printed; the best clear and expressive one wins."""
import json, os, re, subprocess, sys, tempfile
import numpy as np, librosa, soundfile as sf
import voice as V
H = os.path.dirname(os.path.abspath(__file__)); N = "sherpa-onnx-pocket-tts-2026-01-26"; D = os.path.expanduser(f"~/pocket/{N}/"); SR = 44100
GOOD = 9     # voice4 sets this lower: stop trying takes once one is this clear
MAXGAP, KEEPGAP = .4, .34     # a pause longer than MAXGAP becomes KEEPGAP (voice4 lets the voice breathe more)
AF = "afftdn=nr=10:nf=-45,highpass=f=70,equalizer=f=160:t=q:w=1:g=1.5,equalizer=f=320:t=q:w=1.2:g=-1.5,equalizer=f=4200:t=q:w=1:g=2.5,treble=f=9000:g=3,deesser=i=.25,atempo={k},acompressor=threshold=-20dB:ratio=2.2:attack=15:release=160:makeup=1.6,alimiter=limit=.93"


def engine(ref):
    import sherpa_onnx as so
    if not os.path.exists(D + "lm_main.onnx"):
        os.makedirs(os.path.dirname(D[:-1]), exist_ok=True); subprocess.check_call(f"curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{N}.tar.bz2 | tar xj -C {os.path.dirname(D[:-1])}", shell=True)
    f = lambda n: D + n
    t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(pocket=so.OfflineTtsPocketModelConfig(lm_flow=f("lm_flow.onnx"), lm_main=f("lm_main.onnx"), encoder=f("encoder.onnx"), decoder=f("decoder.onnx"), text_conditioner=f("text_conditioner.onnx"), vocab_json=f("vocab.json"), token_scores_json=f("token_scores.json")), num_threads=2)))
    x, _ = librosa.load(f"{H}/voice_ref/{ref}.wav", sr=24000)
    def say(text, seed, temp):
        g = so.GenerationConfig(); g.reference_audio = x.tolist(); g.reference_sample_rate = 24000; g.num_steps = 10; g.extra = {"seed": str(seed), "temperature": str(temp)}
        a = t.generate(text, g); return librosa.resample(np.array(a.samples, np.float32), orig_sr=a.sample_rate, target_sr=SR)
    return say


def main():
    V.setup(); script = json.load(open(sys.argv[1])); out, js = sys.argv[2:4]; a = sys.argv[4:]; ref = a[0] if a else "michael"; takes = int(a[1]) if len(a) > 1 else 10; tempo = float(a[2]) if len(a) > 2 else 1.0
    say = engine(ref); aw = lambda l: l.get("align", re.sub(r"[^\w' ]", " ", l["say"])).lower().split(); pieces, lines, words, t = [np.zeros(int(.05 * SR), np.float32)], [], [], .05
    groups = []; [groups[-1].append((i, l)) if groups and l.get("chunk", i) == groups[-1][0][1].get("chunk", groups[-1][0][0]) else groups.append([(i, l)]) for i, l in enumerate(script)]
    for g in groups:
        W = [w for _, l in g for w in aw(l)]; best = None
        for k in ([g[0][1]["take"]] if "take" in g[0][1] else range(takes)):
            x = say(" ".join(l.get("tts", l["say"]) for _, l in g), 11 + k * 7, [.65, .75, .85][k % 3]); w, cl = V.align(x, W)
            if w is None: print("  take", k, "no alignment"); continue
            r = librosa.feature.rms(y=x, frame_length=1024, hop_length=441)[0]; loud = r > r.max() * .08; gaps = [(0, w[0][0])] + [(p[1], q[0]) for p, q in zip(w, w[1:])] + [(w[-1][1] + .15, len(x) / SR)]
            stray = max((loud[int(p * 100):int(q * 100)].mean() * (q - p) if q - p > .2 else 0) for p, q in gaps)   # speech between the words = the model repeated or added something
            if stray > .18: print(f"  take {k} extra speech {stray:.2f}s, rejected"); continue
            lv = V.lively(x); rate = len(W) / (w[-1][1] - w[0][0]); score = cl * 6 + min(lv, 14) * .35 - abs(rate - 2.9) * 1.2; print(f"  take {k} clarity {cl:.2f} range {lv:.1f} rate {rate:.2f} -> {score:.2f}")
            if best is None or score > best[0]: best = (score, x, w, cl, lv)
            if cl >= GOOD and lv > 9: break
        assert best, "no usable take"
        _, x, w, cl, lv = best
        for i in range(len(w) - 2, -1, -1):                        # a pause longer than .4 s becomes .34 s
            p, q = w[i][1], w[i + 1][0]
            if q - p > MAXGAP: c = q - p - KEEPGAP; u, z = int((p + KEEPGAP / 2) * SR), int((p + KEEPGAP / 2 + c) * SR); fd = int(.01 * SR); x = np.concatenate([x[:u - fd], x[u - fd:u] * np.linspace(1, 0, fd) + x[z - fd:z] * np.linspace(0, 1, fd), x[z:]]); w = w[:i + 1] + [(b - c, e - c) for b, e in w[i + 1:]]
        x = x * .12 / np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)); j = 0      # one level for the passage: loud and soft words stay as spoken
        for n, (li, l) in enumerate(g):
            m = len(aw(l)); show = l.get("show", l["say"]).split(); assert len(show) == m, (show, aw(l)); b = max(0, w[j][0] - .04); nxt = w[j + m][0] - .04 if j + m < len(w) else len(x) / SR; e = min(nxt, w[j + m - 1][1] + .28); seg = x[int(b * SR):int(e * SR)].copy(); f = int(.012 * SR); seg[:f] *= np.linspace(0, 1, f); f = int(.09 * SR); seg[-f:] *= np.linspace(1, 0, f)
            for s, (p, q) in zip(show, w[j:j + m]): words.append([s, round(t + p - b, 3), round(t + q - b, 3), li])
            d = len(seg) / SR; end = t + w[j + m - 1][1] - b + .05; lines.append([round(t, 3), round(end, 3), " ".join(show)]); gap = max(0, l.get("gap", .3) - (d - (end - t))); pieces += [seg, np.zeros(int(gap * SR), np.float32)]; t += d + int(gap * SR) / SR; j += m
        print([s for _, l in g for s in [l["say"]]], "clarity", round(cl, 2), "range", round(lv, 1))
    raw = tempfile.mktemp(".wav"); sf.write(raw, np.concatenate(pieces), SR); k = tempo
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",                    # light touch: clean the floor, a little warmth and air, one slow compressor. No echo, no second squeeze.
        AF.format(k=k), "-ar", str(SR), "-ac", "1", out])
    lines = [[round(b / k, 3), round(e / k, 3), s] for b, e, s in lines]; words = [[s, round(b / k, 3), round(e / k, 3), i] for s, b, e, i in words]; t /= k
    open(js, "w").write(f"window.LINES={json.dumps(lines)};window.WORDS={json.dumps(words)};window.TOTAL={t:.3f};"); print("total", round(t, 2), "s,", len([w for w in words if w[0] != "_"]), "words")


if __name__ == "__main__": main()
