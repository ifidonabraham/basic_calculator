"""v4 film maker.   film.py build SLUG | stills SLUG t1,t2,... OUT.png | render SLUG voice.wav OUT.mp4 | mix SLUG voice.wav OUT.mp4 (sound only, reuses frames)
Needs tools/v4/SLUG.js, SLUG.html, tl_SLUG.js and scripts/v4-SLUG.cast.json. Everything else installs itself into ~/bu (npm + pip only)."""
import glob, json, os, shutil, subprocess, sys, time
from multiprocessing import Process
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(H)); BU = os.path.expanduser("~/bu"); SR, FPS = 44100, 30
GL = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


def build(slug):
    os.makedirs(BU, exist_ok=True)
    if not os.path.isdir(f"{BU}/node_modules/@fastmotion/sfx"):
        if not os.path.exists(f"{BU}/package.json"): subprocess.check_call("npm init -y >/dev/null", shell=True, cwd=BU)
        subprocess.check_call("npm i three@0.180 esbuild @pmndrs/assets @fastmotion/sfx >/dev/null 2>&1", shell=True, cwd=BU)
    if not all(os.path.isdir(f"{BU}/node_modules/{m}") for m in ("world-atlas", "topojson-client", "us-atlas")): subprocess.check_call("npm i world-atlas topojson-client us-atlas >/dev/null 2>&1", shell=True, cwd=BU)  # globe shots
    cast = f"{ROOT}/scripts/v4-{slug}.cast.json"; pd = f"{BU}/people/{slug}"
    if os.path.exists(cast) and (not os.path.exists(pd + "/.cast") or open(pd + "/.cast").read() != open(cast).read()):
        shutil.rmtree(pd, ignore_errors=True); subprocess.check_call([sys.executable, H + "/people.py", cast, pd]); shutil.copy(cast, pd + "/.cast")
    subprocess.check_call([f"{BU}/node_modules/.bin/esbuild", f"{H}/{slug}.js", "--bundle", "--minify", f"--outfile={H}/{slug}.bundle.js", "--log-level=error"], env={**os.environ, "NODE_PATH": BU + "/node_modules"})
    page = f"{H}/.{slug}.page.html"; tags = "".join(f'<script src="file://{f}"></script>' for f in sorted(glob.glob(pd + "/*.js")))
    open(page, "w").write(open(f"{H}/{slug}.html").read().replace("<!--PEOPLE-->", tags)); return page


def tab(p, page, q):
    g = p.chromium.launch(args=GL).new_page(viewport={"width": 1080, "height": 1920}); g.set_default_timeout(600000)
    g.on("console", lambda m: "Driver" in m.text or print("page:", m.text[:600])); g.on("pageerror", lambda e: print("PAGE ERROR", e)); g.goto(f"file://{page}?{q}"); g.evaluate("window.ready"); return g


def stills(slug, ts, out):
    from playwright.sync_api import sync_playwright; from PIL import Image, ImageDraw
    page = build(slug); ims = []
    with sync_playwright() as p:
        g = tab(p, page, os.environ.get("FILMQ", "n=4&q=.5"))
        for t in ts:
            g.evaluate(f"render({t})"); g.screenshot(path="/tmp/_s.png"); im = Image.open("/tmp/_s.png").convert("RGB").resize((400, 711)); a = np.asarray(im.convert("L")); ImageDraw.Draw(im).text((8, 8), f"{t:.2f}", fill="yellow"); ims.append(im)
            if (a < 16).mean() > .6: print(f"DARK {t}s: {(a < 16).mean():.0%} near-black" + ("  <- opening, fix this" if t < 3 else ""))
    n = min(6, len(ims)); W = Image.new("RGB", (400 * n, 711 * ((len(ims) - 1) // n + 1))); [W.paste(i, (400 * (k % n), 711 * (k // n))) for k, i in enumerate(ims)]; W.save(out)


def shoot(page, frames, d):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        g = tab(p, page, os.environ.get("FILMQ", "n=7&q=.75"))   # long films: FILMQ="n=6&q=.75&a=2&lite=1" is about a third faster
        for i in frames:
            if not os.path.exists(f"{d}/{i:05d}.jpg"): g.evaluate(f"render({i / FPS})"); g.screenshot(path=f"{d}/_{i}.jpg", type="jpeg", quality=95); os.rename(f"{d}/_{i}.jpg", f"{d}/{i:05d}.jpg")


def flac(name, _c={}):
    if name not in _c:
        r = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"{BU}/node_modules/@fastmotion/sfx/sounds/{name}.flac", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(r, "<f4").reshape(-1, 2).copy(); _c[name] = x / (np.abs(x).max() + 1e-9) * .8
    return _c[name]


def lp(x, hz): X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR); g = 1 / np.sqrt(1 + (f / hz) ** 4); return np.fft.irfft(X * (g if x.ndim == 1 else g[:, None]), len(x), axis=0)


def score(total, cuts, mood):
    """modern tech-thriller bed: detuned pad, sub pulse, soft pluck pattern, ticking hats; builds in three steps and thins out before the last line"""
    n = int(total * SR); rng = np.random.RandomState(5); m = np.zeros((n + SR * 3, 2)); hz = lambda k: 440 * 2 ** ((k - 69) / 12); bar = total / max(1, round(total / 2.35)); b = bar / 4; T = lambda d: np.arange(int(d * SR)) / SR
    def add(x, t, v=1, p=0): i = int(t * SR); x = x[:len(m) - i]; m[i:i + len(x), 0] += x * v * (1 - max(0, p)); m[i:i + len(x), 1] += x * v * (1 + min(0, p))
    ch = [(38, 57, 62, 65, 69), (34, 58, 62, 65, 70), (41, 57, 60, 65, 72), (36, 55, 60, 64, 67)]
    for i in range(int(round(total / bar))):
        c = ch[(i // 2) % 4]; t0 = i * bar; k = t0 / total; t = T(bar * 1.35); e = np.minimum(1, t / .5) * np.clip((bar * 1.35 - t) / .6, 0, 1)
        for q, nn in enumerate(c[1:]):
            for dt, p in ((-.06, -.7), (.05, .7)):
                f = hz(nn - 12 + dt); s = sum(np.sin(2 * np.pi * f * h * t + q + h) / h ** 1.5 for h in range(1, 6)); add(s * e, t0, .022, p)
        for q in ((0, 1.5, 2.5, 3.5) if k > .2 else (0, 2)): u = T(.32); add(np.tanh(2.2 * np.sin(2 * np.pi * hz(c[0]) * u)) * np.exp(-u * 7) * np.minimum(1, u / .004), t0 + q * b, .2)
        if k > .08:
            for q in range(8):
                if (q * 5 + i) % 8 in (0, 2, 3, 5, 7): u = T(.4); f = hz(c[1 + (q * 3 + i) % 4] + 12); x = (np.sin(2 * np.pi * f * u) + .4 * np.sin(4 * np.pi * f * u) * np.exp(-u * 18)) * np.exp(-u * 10) * np.minimum(1, u / .003); add(x, t0 + q * b / 2, .05, (-1) ** q * .6); add(x, t0 + q * b / 2 + b * .75, .018, -(-1) ** q * .8)
        if .22 < k < .97:
            for q in range(8): u = T(.05); add(np.diff(rng.randn(len(u)), prepend=0) * np.exp(-u * (110 if q % 2 else 160)), t0 + q * b / 2, .03 if q % 2 else .016, .3)
            for q in (0, 2): u = T(.3); add(np.sin(2 * np.pi * (46 * u + 6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 13), t0 + q * b, .42)
            if k > .4:
                for q in (1, 3): u = T(.16); add(lp(rng.randn(len(u)), 5200) * np.exp(-u * 26), t0 + q * b, .13)
    m[:SR * 3] += m[n:n + SR * 3]; return m[:n]


def mix(slug, voice, frames, out, total, ev, cuts):
    n = int(total * SR); mus = score(total, cuts, None); fx = np.zeros((n, 2))
    for e in ev:
        t, k, v = e[:3]; p = e[3] if len(e) > 3 else 0; s = flac(k) * v; i = max(0, int(t * SR)); s = s[:max(0, n - i)]; fx[i:i + len(s), 0] += s[:, 0] * (1 - max(0, p)); fx[i:i + len(s), 1] += s[:, 1] * (1 + min(0, p))
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", voice, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout; v = np.frombuffer(r, "<f4"); v = np.pad(v, (0, max(0, n - len(v))))[:n]; v = v / np.abs(v).max() * .9
    env = np.clip(lp(np.abs(v), 4) / .07, 0, 1); mus = mus * (1 - .5 * env)[:, None] * .5; fx = np.tanh(fx * (1 - .45 * env)[:, None] * .62); x = np.tanh(v[:, None] * 1.0 + mus + fx) * .95
    rate = min(9, 82 * 8 / total - .3)                              # keeps long films under GitHub's 100 MB a file
    raw = out + ".pcm"; x.astype("<f4").tofile(raw)
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{frames}/%05d.jpg", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", raw, "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", f"{rate:.2f}M", "-bufsize", f"{2 * rate:.2f}M", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "256k", "-t", f"{total:.3f}", "-movflags", "+faststart", out]); os.remove(raw)
    db = lambda a: round(20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9), 1); print("ok", out, round(total, 2), "s | dB voice", db(v), "music", db(mus), "fx", db(fx), "| MB", round(os.path.getsize(out) / 1e6, 1))


def main():
    from playwright.sync_api import sync_playwright
    cmd, slug = sys.argv[1:3]
    if cmd == "build": print(build(slug)); return
    if cmd == "stills": stills(slug, [float(x) for x in sys.argv[3].split(",")], sys.argv[4]); return
    voice, out = sys.argv[3:5]; page = build(slug); d = f"{BU}/frames/{slug}"
    if cmd == "render": shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d, exist_ok=True)
    with sync_playwright() as p: total, ev, cuts = tab(p, page, "n=1&q=.2").evaluate("[TOTAL, SFX, SHOTS]")
    nf = int(total * FPS); total = nf / FPS; t0 = time.time()
    if len(glob.glob(d + "/0*.jpg")) < nf:
        ps = [Process(target=shoot, args=(page, range(k * nf // 2, (k + 1) * nf // 2), d)) for k in range(2)]; [p.start() for p in ps]; [p.join() for p in ps]
    assert len(glob.glob(d + "/0*.jpg")) == nf, "frames missing: run the same command with 'mix' to resume"; print("frames", nf, "in", round((time.time() - t0) / 60, 1), "min"); mix(slug, voice, d, out, total, ev, cuts)


if __name__ == "__main__": main()
