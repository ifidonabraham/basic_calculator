"""Sequential narration: speak lines back to back (natural pacing), return the timeline.
Usage: vo_seq.py script.json OUT.wav OUT_timeline.js [voice]
script.json: [{"say": "...", "cap": "OPTIONAL CAPTION TEXT", "gap": 0.25}, ...]
Writes window.LINES=[[start,end,captionText,spokenEnd],...] and window.TOTAL to the .js file."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voiceover import _load, synth, CHAIN, VOICE

SR = 44100
VOICE.setdefault("awb", (122, 42, 0.95))


def main():
    script = json.load(open(sys.argv[1])); out, tl = sys.argv[2], sys.argv[3]
    name = sys.argv[4] if len(sys.argv) > 4 else "awb"
    mean0, std0, st0 = VOICE[name]
    fl = _load(); w = tempfile.mkdtemp(); clips = []
    for i, ln in enumerate(script):
        text = ln["say"]; q = text.strip().endswith("?"); ex = text.strip().endswith("!")
        mean = mean0 * (1.07 if q else 1.04 if ex else (1.0, 0.97, 1.02, 0.99)[i % 4])
        raw = f"{w}/r{i}.wav"; synth(fl, name, text, raw, mean, std0 * (1.3 if q or ex else 1), st0)
        fx = f"{w}/f{i}.wav"
        subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
            "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse," + CHAIN,
            "-ac", "1", fx])
        with wave.open(fx) as f:
            clips.append(np.frombuffer(f.readframes(f.getnframes()), "<i2").astype(float) / 32767)
    t = 0.3; lines = []; pieces = []
    for ln, c in zip(script, clips):
        d = len(c) / SR
        lines.append([round(t, 2), round(t + d + ln.get("gap", .28), 2), ln.get("cap", ln["say"]), round(t + d, 2)])
        pieces.append((t, c)); t += d + ln.get("gap", .28)
    total = t + 3.2   # end card
    mix = np.zeros(int(total * SR))
    for st, c in pieces:
        i = int(st * SR); mix[i:i+len(c)] += c[:len(mix)-i]
    mix = mix / max(1e-6, np.abs(mix).max()) * .9
    with wave.open(out, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype("<i2").tobytes())
    open(tl, "w").write(f"window.LINES={json.dumps(lines)};window.TOTAL={total:.2f};")
    for l in lines: print(l)
    print("total", round(total, 2))


if __name__ == "__main__":
    main()
