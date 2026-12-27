"""Render a v2 page to a finished Reel. Usage: render.py page.html voice.wav OUT.mp4
Page defines window.render(t), TOTAL, and SFX=[[time,kind,arg,pan(-1..1),vol],...]
kinds: pop(arg=step up the scale) tick ding stamp boom slide whoosh riser(arg=seconds)"""
import json, os, subprocess, sys, tempfile, wave
from multiprocessing import Process
import numpy as np
SR, FPS = 44100, 30
GL = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]   # lets three.js pages render without a GPU
rng = np.random.RandomState(3)
T = lambda n: np.arange(int(n * SR)) / SR
SCALE = [0, 2, 4, 7, 9]
note = lambda k, base=60: 440 * 2 ** ((base + 12 * (k // 5) + SCALE[k % 5] - 69) / 12)


def lp(x, hz):
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / hz) ** 4), n)


def mallet(f, d=.3): t = T(d); return (np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4*t)*np.exp(-t*30)) * np.exp(-t*11/d*.6) * np.minimum(1, t/.003)


def sfx(k, a):
    if k == "pop": return mallet(note(int(min(a, 14 + a % 5)), 67), .28) * .34
    if k == "tick": t = T(.05); return np.sin(2*np.pi*(260 + 25*(a % 4))*t) * np.exp(-t*90) * .3
    if k == "ding": return sum(np.pad(mallet(note(int(a) + i * 2, 72), .7), (int(i*.06*SR), int((3-i)*.06*SR))) for i in range(3)) * .3
    if k == "stamp": t = T(.35); return (np.sin(2*np.pi*(60*t + 8*(1-np.exp(-t*30)))) * np.exp(-t*13) + lp(rng.randn(len(t)), 2500) * np.exp(-t*45) * .7) * .75
    if k == "boom": t = T(.9); return (np.sin(2*np.pi*(42*t + 7*(1-np.exp(-t*20)))) * np.exp(-t*5) + lp(rng.randn(len(t)), 1800) * np.exp(-t*18) * .5) * .85
    if k == "slide": t = T(.55); return np.sin(2*np.pi*(520*t - 330*t*t)) * np.exp(-t*3) * np.minimum(1, t/.02) * .28
    if k == "whoosh": t = T(.7); return lp(rng.randn(len(t)), 1400) * np.sin(np.pi*t/.7)**2 * .55
    if k == "riser": t = T(a); return (lp(rng.randn(len(t)), 3000) * .35 + np.sin(2*np.pi*(110*t + 110*t*t/a)) * .18) * (t/a)**2 * .5
    if k == "splash": t = T(1.4); return (lp(rng.randn(len(t)), 900) * np.exp(-t*3.2) * 1.5 + lp(rng.randn(len(t)), 5000) * np.exp(-t*14) * .5) * np.minimum(1, t/.01) * .8
    if k == "rumble": t = T(a); return np.tanh(lp(rng.randn(len(t)), 90) * 9) * np.sin(np.pi * np.minimum(1, t/a))**.7 * .6
    if k == "crack": t = T(.5); return (np.diff(rng.randn(len(t)), prepend=0) * np.exp(-t*40) * .5 + sum(np.sin(2*np.pi*f*t) * np.exp(-t*d) for f, d in ((190, 9), (431, 14), (977, 22))) * .3)
    raise ValueError(k)


def music(n, total):
    """soft, bouncy bed whose bar length divides the video, so it loops seamlessly"""
    bars = max(1, round(total / (60/104*4))); bar = total / bars; b = bar / 4; m = np.zeros(n + SR * 2)
    def add(x, t): i = int(t * SR); m[i:i+len(x)] += x[:len(m)-i]
    ch = [(57, 60, 64, 67), (53, 57, 60, 64), (48, 55, 60, 64), (55, 59, 62, 67)]; hz = lambda k: 440 * 2 ** ((k - 69) / 12)
    for i in range(bars):
        c = ch[i % 4]; t0 = i * bar
        t = T(b * 1.6)
        for q in (0, 1.5, 2.5): add(np.tanh(2*np.sin(2*np.pi*hz(c[0]-12)*t[:int(b*.9*SR)])) * np.exp(-t[:int(b*.9*SR)]*4) * .22, t0 + q*b)
        for q in (.5, 1.5, 2.5, 3.5):
            for k in c[1:]: add(mallet(hz(k + 12), .35) * .07, t0 + q*b)
        for q in (0, 2): tk = T(.25); add(np.sin(2*np.pi*(48*tk + 5*(1-np.exp(-tk*25)))) * np.exp(-tk*16) * .5, t0 + q*b)
        for q in (1, 3): tk = T(.12); add(lp(rng.randn(len(tk)), 6000) * np.exp(-tk*38) * .16, t0 + q*b)
        for q in range(8): tk = T(.03); add(np.diff(rng.randn(len(tk)), prepend=0) * np.exp(-tk*130) * .035, t0 + q*b/2)
    m[:SR*2] += m[n:n+SR*2]; return m[:n]


def music_dark(n, total):
    """deep, tense documentary bed: slow drone, heartbeat pulse, sparse high notes"""
    t = np.arange(n) / SR; m = np.zeros(n); hz = lambda k: 440 * 2 ** ((k - 69) / 12); bar = total / max(1, round(total / 4.8))
    for i, c in enumerate([(33, 45, 52, 60), (29, 41, 48, 57), (31, 43, 50, 59), (28, 40, 47, 56)] * 8):
        a, b = i * bar - .8, (i + 1) * bar + .8
        if a > total: break
        e = np.clip((t - a) / 1.6, 0, 1) * np.clip((b - t) / 1.6, 0, 1)
        for k in c: m += e * (np.sin(2*np.pi*hz(k)*t) + .6*np.sin(2*np.pi*hz(k)*1.004*t) + .3*np.sin(2*np.pi*hz(k)*2*t)) * .055
    def add(x, s):
        i = int(s * SR)
        if i < n: x = x[:n - i]; m[i:i+len(x)] += x
    for i in range(int(total / (bar / 4)) + 1):
        for o, v in ((0, .5), (.22, .3)): q = T(.3); add(np.sin(2*np.pi*(44*q + 3*(1-np.exp(-q*25)))) * np.exp(-q*13) * v, i * bar / 4 + o)
        q = T(.04); add(lp(np.diff(rng.randn(len(q)), prepend=0), 9000) * np.exp(-q*90) * .12, i * bar / 4 + bar / 8)
        if i % 4 == 2: add(np.pad(mallet(hz([76, 72, 74, 71][(i // 4) % 4]), 1.6), (0, 10)) * .14, i * bar / 4)
    return m


def shoot(page, frames, d):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        g = p.chromium.launch(args=GL).new_page(viewport={"width": 1080, "height": 1920}); g.goto("file://" + os.path.abspath(page)); g.wait_for_timeout(500)
        for i in frames: g.evaluate(f"render({i/FPS})"); g.screenshot(path=f"{d}/{i:05d}.jpg", type="jpeg", quality=93)


def main():
    from playwright.sync_api import sync_playwright
    page, voice, out = sys.argv[1:4]
    with sync_playwright() as p:
        g = p.chromium.launch(args=GL).new_page(); g.goto("file://" + os.path.abspath(page)); g.wait_for_timeout(300)
        total, ev, mood = g.evaluate("[TOTAL, window.SFX||[], window.MUSIC||'']")
    nf = int(total * FPS); total = nf / FPS; d = tempfile.mkdtemp(); W = os.cpu_count() or 2
    ps = [Process(target=shoot, args=(page, range(k, nf, W), d)) for k in range(W)]
    [p.start() for p in ps]; [p.join() for p in ps]
    assert len(os.listdir(d)) == nf, "frames missing"
    n = int(total * SR); mus = (music_dark if mood == "dark" else music)(n, total); fx = np.zeros((n, 2))
    for t, k, a, pan, vol in ev:
        s = sfx(k, a) * vol; i = int(t * SR)
        if i >= n: continue
        s = s[:n - i]; fx[i:i+len(s), 0] += s * (1 - max(0, pan)); fx[i:i+len(s), 1] += s * (1 + min(0, pan))
    with wave.open(voice) as w: v = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32767
    v = np.pad(v, (0, max(0, n - len(v))))[:n]; v = v / np.abs(v).max() * .85
    env = lp(np.abs(v), 3); duck = 1 - .55 * np.clip(env / .06, 0, 1)
    fx = np.tanh(fx * .9) * (1 - .35 * np.clip(env / .06, 0, 1))[:, None]
    mix = v[:, None] + mus[:, None] * duck[:, None] * .42 + fx * .8; mix = np.tanh(mix) * .95
    a = d + ".wav"
    with wave.open(a, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{d}/%05d.jpg", "-i", a, "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-maxrate", "7M", "-bufsize", "14M", "-pix_fmt", "yuv420p",
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "-t", f"{total:.3f}", "-movflags", "+faststart", out])
    def rms(x): return round(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9), 1)
    print("ok", out, round(total, 2), "s | rms dB voice", rms(v), "music", rms(mus * duck * .42), "sfx", rms(fx * .8))


if __name__ == "__main__": main()
