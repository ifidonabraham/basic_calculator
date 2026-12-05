"""Frame-accurate motion-graphics renderer.
Usage: render_motion.py page.html seconds OUT.mp4 [sfx.json] [voice.wav]
The page must define window.render(t). Every frame is rendered at exact time t and
captured, then encoded with a synthesized music bed plus optional sound effects
(sfx.json: [[time, "hit"|"pop"|"whoosh"|"ding"], ...])."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_video import make_music

FPS = 30
SR = 44100


def sfx(kind):
    n = {"hit": .5, "pop": .15, "whoosh": .45, "ding": .8}[kind]
    t = np.arange(int(n * SR)) / SR
    if kind == "hit":
        return (np.sin(2*np.pi*(45+120*np.exp(-t*25))*t)*np.exp(-t*7) + np.random.randn(len(t))*np.exp(-t*30)*.4) * .9
    if kind == "pop":
        return np.sin(2*np.pi*(900-500*t/n)*t)*np.exp(-t*35)*.5
    if kind == "whoosh":
        x = np.random.randn(len(t)); x = np.convolve(x, np.ones(30)/30, "same")
        return x*np.sin(np.pi*t/n)**2*1.1
    return sum(np.sin(2*np.pi*f*t) for f in (880, 1320, 1760))/3*np.exp(-t*5)*.5


def main():
    page, secs, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    events = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else []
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
        pg.wait_for_timeout(300)
        for i in range(int(secs * FPS)):
            pg.evaluate(f"window.render({i/FPS})")
            enc.stdin.write(pg.screenshot(type="jpeg", quality=92))
        b.close()
    enc.stdin.close(); enc.wait()
    music = os.path.join(work, "m.wav"); make_music(music, secs + .5)
    with wave.open(music) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32767 * .6
    if voice:
        a *= .45  # duck music under the voice
    for tm, kind in events:
        s = sfx(kind); i = int(tm * SR); a[i:i+len(s)] += s[:len(a)-i] * (.4 if voice else .7)
    if voice:
        with wave.open(voice) as w:
            v = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32767
        v = v[:len(a)]; a[:len(v)] += v * 1.1
    a = np.tanh(a) * .9
    mix = os.path.join(work, "a.wav")
    with wave.open(mix, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype("<i2").tobytes())
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", mix, "-map", "0:v", "-map", "1:a",
                           "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out])
    print("ok", out)


if __name__ == "__main__":
    main()
