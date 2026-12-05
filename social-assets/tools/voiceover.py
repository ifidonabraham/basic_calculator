"""Character voiceover with the system Flite engine (via ffmpeg's flite filter).
Usage: voiceover.py lines.json OUT.wav total_seconds [voice]
lines.json: [[start, end, "text"], ...]  Each line is synthesized, sped up if needed to fit
its window, then run through a 'digital host' character chain (pitch, chorus, presence EQ,
compression) and placed at its start time."""
import json, subprocess, sys, tempfile, os, wave
import numpy as np
SR = 44100
CHAR = ("highpass=f=85,lowpass=f=7600,"
        "equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=450:t=q:w=1.2:g=-2,"
        "equalizer=f=2800:t=q:w=1:g=3.5,equalizer=f=6000:t=q:w=1:g=-2,"
        "aecho=0.9:0.4:18|29:0.10|0.06,"
        "acompressor=threshold=-22dB:ratio=3.5:attack=4:release=90:makeup=2,volume=1.8")

def dur(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]))

def main():
    lines = json.load(open(sys.argv[1])); out = sys.argv[2]; total = float(sys.argv[3])
    voice = sys.argv[4] if len(sys.argv) > 4 else "rms"
    w = tempfile.mkdtemp(); mix = np.zeros(int(total * SR))
    for i, (a, b, text) in enumerate(lines):
        raw = f"{w}/r{i}.wav"; txt = text.replace("'", "").replace(":", " ").replace(",", " ,")
        subprocess.check_call(["ffmpeg","-y","-loglevel","error","-f","lavfi","-i",f"flite=text='{txt}':voice={voice}",
                               "-af","silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",raw])
        d = dur(raw); win = max(.4, b - a - .05)
        tempo = min(1.45, max(1.0, d / win)) * 1.05   # a little brisk, like a host
        # friendly host: a touch brighter, with line-to-line melody so it is not monotone
        pitch = 1.03 + (0.03, -0.01, 0.015, -0.02)[i % 4] + (0.05 if text.strip().endswith("?") else 0)
        fx = f"{w}/f{i}.wav"
        subprocess.check_call(["ffmpeg","-y","-loglevel","error","-i",raw,"-af",
            f"aresample={SR},asetrate={SR*pitch},aresample={SR},atempo={tempo/pitch:.3f},{CHAR}","-ac","1","-ar",str(SR),fx])
        with wave.open(fx) as f:
            s = np.frombuffer(f.readframes(f.getnframes()), "<i2").astype(float) / 32767
        st = int(a * SR); s = s[:len(mix) - st]; mix[st:st+len(s)] += s
        print(f"{a:5.1f}-{b:5.1f} raw {d:.2f}s -> {len(s)/SR:.2f}s  {text}")
    mix = np.clip(mix, -1, 1)
    with wave.open(out, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix*32767).astype("<i2").tobytes())

if __name__ == "__main__":
    main()
