"""Mouth-openness track (0..1 at 30fps) from a voice wav -> JS file defining window.MOUTH.
Usage: lipsync.py voice.wav OUT.js"""
import sys, wave
import numpy as np
with wave.open(sys.argv[1]) as w:
    sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32767
hop = sr // 30
rms = np.array([np.sqrt(np.mean(a[i:i+hop]**2)) for i in range(0, len(a), hop)])
m = np.clip((20*np.log10(rms+1e-6) + 42) / 24, 0, 1)        # -42dB closed .. -18dB fully open
m = np.convolve(m, [.25, .5, .25], "same")
open(sys.argv[2], "w").write("window.MOUTH=" + "[" + ",".join(f"{x:.2f}" for x in m) + "];")
