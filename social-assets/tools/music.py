"""Original upbeat lo-fi/electro bed, synthesized from scratch (no samples, no licensing).
make_track(path, secs, bpm=108) -> writes 44.1kHz stereo wav."""
import wave
import numpy as np

SR = 44100
rng = np.random.RandomState(7)


def _env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)


def kick(): n = int(.35 * SR); t = np.arange(n) / SR; return np.sin(2*np.pi*(48*t + 110/18*(1-np.exp(-t*18)))) * _env(n, .002, .18)
def clap():
    n = int(.25 * SR); x = rng.randn(n); x = np.diff(x, prepend=0)
    e = sum(_env(n, .001, .012) * (np.arange(n) >= int(k*SR)) for k in (0, .01, .02)) + _env(n, .001, .09)
    return x * e * .35
def hat(open_=False):
    n = int((.18 if open_ else .05) * SR); x = np.diff(rng.randn(n), prepend=0); x = np.diff(x, prepend=0)
    return x * _env(n, .001, .06 if open_ else .015) * .12
def saw(f, n):
    t = np.arange(n) / SR; out = np.zeros(n)
    for k in range(1, 12): out += np.sin(2*np.pi*f*k*t) / k * (1 if k < 6 else .5)
    return out * .5
def lp(x, a):  # one-pole low-pass
    y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y


def make_track(path, secs, bpm=108):
    n = int(secs * SR) + SR
    L = np.zeros(n); R = np.zeros(n); duck = np.ones(n)
    beat = 60 / bpm; step = beat / 4
    # vi-IV-I-V in C major (Am F C G), one bar each
    chords = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    nb = int(secs / (beat * 4)) + 2
    def add(buf, s, i, g=1.):
        if i >= n: return
        s = s[:n - i]; buf[i:i+len(s)] += s * g
    K, C = kick(), clap()
    for b in range(nb):
        ch = chords[b % 4]; bar0 = b * 4 * beat
        # pad: filtered saws, wide
        pn = int(4 * beat * SR); pad = sum(saw(hz(m), pn) for m in ch) / 3
        pad = lp(pad, .06) * np.minimum(1, np.arange(pn)/(.3*SR)) * np.minimum(1, (pn-np.arange(pn))/(.3*SR))
        add(L, pad, int(bar0*SR), .22); add(R, np.roll(pad, 400), int(bar0*SR), .22)
        for s16 in range(16):
            t0 = bar0 + s16 * step + (step * .12 if s16 % 2 else 0)   # light swing
            i = int(t0 * SR)
            if s16 in (0, 8) or (s16 == 10 and b % 2): add(L, K, i, .9); add(R, K, i, .9); duck[i:i+int(.22*SR)] = np.minimum(duck[i:i+int(.22*SR)], np.linspace(.45, 1, len(duck[i:i+int(.22*SR)])))
            if s16 in (4, 12): add(L, C, i, .8); add(R, C, i, .8)
            if s16 % 2 == 0: h = hat(s16 == 14); add(L, h, i, .9); add(R, h, i + 60, 1.1)
            # bass on 8ths following the root
            if s16 % 2 == 0:
                bn = int(step * 1.8 * SR); f = hz(ch[0] - 12 - (12 if s16 % 4 == 0 else 0) + 12)
                bs = lp(saw(f, bn), .12) * _env(bn, .003, .14) * 1.1
                add(L, bs, i, .5); add(R, bs, i, .5)
            # pluck arpeggio
            if s16 % 2 == 1 or s16 == 0:
                m = ch[(s16 // 2) % 3] + 12; pn2 = int(.3 * SR); tt = np.arange(pn2) / SR
                pl = (np.sin(2*np.pi*hz(m)*tt) + .3*np.sin(4*np.pi*hz(m)*tt)) * _env(pn2, .002, .08)
                add(L, pl, i, .16 if s16 % 4 == 1 else .1); add(R, pl, i + 300, .1 if s16 % 4 == 1 else .16)
    for buf in (L, R): buf *= duck
    for buf in (L, R): buf[:] = np.tanh(buf * .9)
    fade = np.minimum(1, np.arange(n) / (.4*SR)) * np.minimum(1, (secs*SR - np.arange(n)) / (1.2*SR)).clip(0)
    st = np.stack([L * fade, R * fade], 1); st /= max(1e-6, np.abs(st).max()); st *= .8
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype("<i2").tobytes())
