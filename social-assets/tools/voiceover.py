"""Expressive character voiceover using the system Flite library directly (ctypes), so we
can control speaking rate and intonation (pitch mean / pitch range) - far less monotone
than the ffmpeg flite filter.
Usage: voiceover.py lines.json OUT.wav total_seconds [voice]
lines.json: [[start, end, "text"], ...]. Prints the spoken length of each line."""
import ctypes, json, os, subprocess, sys, tempfile, wave
import numpy as np

SR = 44100
LIB = "/usr/lib/x86_64-linux-gnu/"
VOICE = {  # name: (pitch mean Hz, pitch range Hz, duration stretch)
    "slt": (205, 62, 0.92),   # bright, lively host
    "rms": (112, 30, 0.92),
}
CHAIN = ("aresample=44100,highpass=f=90,lowpass=f=7800,"
         "equalizer=f=220:t=q:w=1:g=2,equalizer=f=500:t=q:w=1.2:g=-2.5,"
         "equalizer=f=3200:t=q:w=1:g=3,"
         "aecho=0.9:0.35:16|27:0.07|0.04,"
         "acompressor=threshold=-21dB:ratio=3:attack=4:release=90:makeup=2")


def _load():
    for n in ("libflite.so.1", "libflite_usenglish.so.1", "libflite_cmulex.so.1"):
        ctypes.CDLL(LIB + n, mode=ctypes.RTLD_GLOBAL)
    fl = ctypes.CDLL(LIB + "libflite.so.1"); fl.flite_init()
    fl.flite_feat_set_float.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_float]
    fl.flite_text_to_speech.argtypes = [ctypes.c_char_p, ctypes.c_void_p, ctypes.c_char_p]
    fl.flite_text_to_speech.restype = ctypes.c_float
    return fl


def synth(fl, name, text, out, mean, std, stretch):
    lib = ctypes.CDLL(LIB + f"libflite_cmu_us_{name}.so.1", mode=ctypes.RTLD_GLOBAL)
    reg = getattr(lib, f"register_cmu_us_{name}"); reg.restype = ctypes.c_void_p
    v = reg(None); feats = ctypes.c_void_p.from_address(v + 8).value   # cst_voice->features
    fl.flite_feat_set_float(feats, b"duration_stretch", stretch)
    fl.flite_feat_set_float(feats, b"int_f0_target_mean", mean)
    fl.flite_feat_set_float(feats, b"int_f0_target_stddev", std)
    fl.flite_text_to_speech(text.encode(), v, out.encode())


def main():
    lines = json.load(open(sys.argv[1])); out = sys.argv[2]; total = float(sys.argv[3])
    name = sys.argv[4] if len(sys.argv) > 4 else "slt"
    mean0, std0, st0 = VOICE[name]
    fl = _load(); w = tempfile.mkdtemp(); mix = np.zeros(int(total * SR))
    for i, (a, b, text) in enumerate(lines):
        q = text.strip().endswith("?"); ex = text.strip().endswith("!")
        mean = mean0 * (1.06 if q else 1.03 if ex else (1.0, 0.97, 1.02, 0.99)[i % 4])
        std = std0 * (1.25 if (q or ex) else 1.0)
        raw = f"{w}/r{i}.wav"; synth(fl, name, text, raw, mean, std, st0)
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw]))
        win = max(.4, b - a - .05); tempo = min(1.4, max(1.0, d / win))
        fx = f"{w}/f{i}.wav"
        subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
            "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
            + (f"atempo={tempo:.3f}," if tempo > 1.001 else "") + CHAIN, "-ac", "1", fx])
        with wave.open(fx) as f:
            s = np.frombuffer(f.readframes(f.getnframes()), "<i2").astype(float) / 32767
        st = int(a * SR); s = s[:len(mix) - st]; mix[st:st+len(s)] += s
        print(f"{a:5.1f}-{b:5.1f} raw {d:.2f}s -> {len(s)/SR:.2f}s  {text}")
    mix = mix / max(1e-6, np.abs(mix).max()) * .9
    with wave.open(out, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    main()
