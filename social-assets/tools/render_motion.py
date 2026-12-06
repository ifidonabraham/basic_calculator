"""Frame-accurate motion-graphics renderer.
Usage: render_motion.py page.html seconds OUT.mp4 [sfx.json] [voice.wav]
The page must define window.render(t). Every frame is rendered at exact time t and
captured, then mixed with an original synthesized music track, optional sound effects
(sfx.json: [[time, "hit"|"pop"|"whoosh"|"ding"], ...]) and an optional voiceover.
Music is side-chained under the voice; the result is loudness-normalised to -14 LUFS."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from music import make_track

FPS = 30
SR = 44100


def sfx(kind):
    n = {"hit": .5, "pop": .15, "whoosh": .45, "ding": .8}[kind]
    t = np.arange(int(n * SR)) / SR
    if kind == "hit":
        return (np.sin(2*np.pi*(45+120*np.exp(-t*25))*t)*np.exp(-t*7) + np.random.randn(len(t))*np.exp(-t*30)*.3) * .8
    if kind == "pop":
        return np.sin(2*np.pi*(900-500*t/n)*t)*np.exp(-t*35)*.45
    if kind == "whoosh":
        x = np.random.randn(len(t)); x = np.convolve(x, np.ones(30)/30, "same")
        return x*np.sin(np.pi*t/n)**2*.9
    return sum(np.sin(2*np.pi*f*t) for f in (880, 1320, 1760))/3*np.exp(-t*5)*.45


def read_wav(p):
    with wave.open(p) as w:
        ch = w.getnchannels(); a = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32767
    return a.reshape(-1, ch) if ch > 1 else np.stack([a, a], 1)


def main():
    page, secs, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    events = json.load(open(sys.argv[4])) if len(sys.argv) > 4 and sys.argv[4] != "-" else []
    voice = sys.argv[5] if len(sys.argv) > 5 else None
    work = tempfile.mkdtemp()
    silent = os.path.join(work, "v.mp4")
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS),
                            "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                            "-pix_fmt", "yuv420p", silent], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto("file://" + os.path.abspath(page))
        pg.wait_for_timeout(400)
        events = events + (pg.evaluate("window.SFX||[]") or [])
        for i in range(int(secs * FPS)):
            pg.evaluate(f"window.render({i/FPS})")
            enc.stdin.write(pg.screenshot(type="jpeg", quality=92))
        b.close()
    enc.stdin.close(); enc.wait()

    mpath = os.path.join(work, "m.wav"); make_track(mpath, secs + .5)
    n = int(secs * SR)
    music = read_wav(mpath)[:n]; music = np.pad(music, ((0, n - len(music)), (0, 0)))
    fx = np.zeros((n, 2))
    for tm, kind in events:
        s = sfx(kind); i = int(tm * SR); s = s[:n - i]; fx[i:i+len(s)] += s[:, None]
    vo = np.zeros((n, 2))
    if voice:
        v = read_wav(voice)[:n]; vo[:len(v)] = v
        # side-chain: music drops to ~30% while the voice speaks, with smooth release
        env = np.abs(vo[:, 0]); hop = SR // 100
        frames = np.array([env[i:i+hop].max() for i in range(0, n, hop)])
        g = np.where(frames > .02, .3, 1.0)
        for i in range(1, len(g)): g[i] = min(g[i], g[i-1] + .02)      # slow release
        gain = np.repeat(g, hop)[:n]
        music *= gain[:, None]; fx *= .55
    mix = music * .75 + fx * .6 + vo * 1.15
    mix = np.tanh(mix * 1.1) * .9
    mp = os.path.join(work, "a.wav")
    with wave.open(mp, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", mp, "-map", "0:v", "-map", "1:a",
                           "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "aac",
                           "-b:a", "192k", "-shortest", "-movflags", "+faststart", out])
    print("ok", out)


if __name__ == "__main__":
    main()
