"""v5 film maker (since 2027-01-01): real filmed clips + photoreal AI stills/clips + graphics drawn over them. No drawn or 3D characters.
A film is one python file (see vizio.py): SHOTS = [(start, fn), ...], fn(f, t, d) -> RGB float frame 0-1 (f = film helper, t = seconds into the shot, d = its length).
  python3 tools/v5/SLUG.py stills 0,1.2,3 out.png      look before you render
  python3 tools/v5/SLUG.py render voice.wav out.mp4     about 25 min for 2 minutes of film: run it in the background"""
import functools, json, math, os, re, subprocess, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H, FPS, SR = 1080, 1920, 30, 44100
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); sys.path.insert(0, HERE + "/../v4")
CLIPS = os.path.expanduser("~/v5/clips"); AMBER, CYAN, RED, WHITE, INK = (255, 200, 87), (92, 225, 255), (255, 74, 92), (255, 255, 255), (8, 12, 18)
cl = lambda x, a=0., b=1.: max(a, min(b, x)); pr = lambda t, a, b: cl((t - a) / (b - a)); eo = lambda k: 1 - (1 - cl(k)) ** 3; io = lambda k: (lambda k: k * k * (3 - 2 * k))(cl(k)); back = lambda k: (lambda k: 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2)(cl(k))


def fetch(i, res=(2160, 1080, 720)):
    """a Mixkit clip by its number (free licence, no credit needed; check the clip's page says 'videoFree'). Few requests, slowly: the site blocks bursts."""
    p = f"{CLIPS}/{i}.mp4"; os.makedirs(CLIPS, exist_ok=True)
    for r in res:
        if os.path.exists(p): break
        subprocess.run(["curl", "-sfL", "-m", "180", "-o", p + ".part", f"https://assets.mixkit.co/videos/{i}/{i}-{r}.mp4"]).returncode == 0 and os.rename(p + ".part", p)
    return p



def thumb(i):
    """the small still of a Mixkit clip, for walls of pictures (kept on this machine, not in the repo)"""
    p = f"{CLIPS}/th/{i}.jpg"; os.makedirs(CLIPS + "/th", exist_ok=True)
    if not os.path.exists(p): subprocess.check_call(["curl", "-sf", "-m", "20", "-o", p, f"https://assets.mixkit.co/videos/{i}/{i}-thumb-720-0.jpg"])
    return p


@functools.lru_cache(40)
def font(sz, w=800, fam="Montserrat"):
    path = subprocess.check_output(["fc-match", "-f", "%{file}", fam], text=True); f = ImageFont.truetype(path, int(sz))
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f


class Film:
    def __init__(s, tl, shots, sfx=(), music=.5):
        j = open(f"{ROOT}/tools/v4/{tl}").read(); s.LINES, s.WORDS, s.TOTAL = (json.loads(re.search(rf"window\.{k}=(.*?);(?=window|$)", j)[1]) for k in ("LINES", "WORDS", "TOTAL"))
        s.shots, s.sfx, s.music, s.src, s.pic, s.hush = shots, sfx, music, {}, {}, []      # hush: [(from, to)] where the music drops out, before a big line
        out = []
        for li in range(len(s.LINES)):
            g = []; ws = [w for w in s.WORDS if w[3] == li and w[0] != "_"]
            for i, w in enumerate(ws):
                g.append(w); n = len(" ".join(x[0] for x in g)); nx = ws[i + 1] if i + 1 < len(ws) else None
                if nx is None or w[0][-1] in ".,?:!" or n + len(nx[0]) > 15 or len(g) >= 3: out.append(g); g = []
        s.caps = [(g, g[0][1] - .04, min(out[i + 1][0][1] - .04 if i + 1 < len(out) else 1e9, g[-1][2] + .16)) for i, g in enumerate(out)]
    def wt(s, l, i, e=0): return [w for w in s.WORDS if w[3] == l][i][1 + e]

    # ---- pictures
    def clip(s, key, at, t, cx=.5, z=1., zoom=(1., 1.06), d=4., cy=.5, speed=1., sharp=.7):
        """frame of a clip: `at` = in-point, cx = which part of the wide picture to keep (0 left - 1 right), zoom = slow push over the shot"""
        path = key if str(key).endswith(".mp4") else fetch(key)
        k = (path, at); cap = s.src.get(k)
        if cap is None:
            c = cv2.VideoCapture(path); fps = c.get(5) or 25; nf = int(c.get(7)) - 2; c.set(1, min(nf, int(at * fps))); cap = s.src[k] = [c, fps, min(nf, int(at * fps)) - 1, None, nf]
        want = int((at + t * speed) * cap[1]); nf = cap[4]
        if want > nf: want = abs(nf - (want - nf) % (2 * nf)) if nf > 0 else 0      # past the end: play back and forth instead of failing
        if want < cap[2]: cap[0].set(1, want); cap[2] = want - 1
        while cap[2] < want:
            ok, fr = cap[0].read(); cap[2] += 1
            if not ok: cap[2] = want; break
            cap[3] = fr
        for q in [q for q in s.src if len(s.src) > 3 and q != k]: s.src.pop(q)[0].release()
        if isinstance(cx, tuple): cx = cx[0] + (cx[1] - cx[0]) * io(t / d)      # (from, to) = pan
        return s.fit(cap[3][:, :, ::-1], cx, cy, z * (zoom[0] + (zoom[1] - zoom[0]) * cl(t / d)), sharp)
    def fit(s, im, cx=.5, cy=.5, z=1., sharp=0., rot=0.):
        h, w = im.shape[:2]; k = max(W / w, H / h) * z; x = W / 2 - k * w * cx if k * w > W else (W - k * w) / 2; y = H / 2 - k * h * cy
        x = cl(x, W - k * w, 0); y = cl(y, H - k * h, 0); M = np.float32([[k, 0, x], [0, k, y]])
        if rot: R = np.vstack([cv2.getRotationMatrix2D((W / 2, H / 2), rot, 1.0), [0, 0, 1]]); M = (R @ np.vstack([M, [0, 0, 1]]))[:2].astype(np.float32)
        if k < .6 and not rot: im = cv2.resize(im, None, fx=k * 1.2, fy=k * 1.2, interpolation=cv2.INTER_AREA); M = np.float32([[1 / 1.2, 0, x], [0, 1 / 1.2, y]])   # 4K source: shrink cleanly first
        o = cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_CUBIC if k > 1 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        if sharp: b = cv2.GaussianBlur(o, (0, 0), 2.2); o = cv2.addWeighted(o, 1 + sharp, b, -sharp, 0)
        return o.astype(np.float32) / 255
    def still(s, path, t, d, a=(.5, .5, 1.02), b=(.5, .5, 1.18), ease=True):
        """slow camera move over a picture: a, b = (cx, cy, zoom) at the start and the end"""
        if path not in s.pic: s.pic[path] = np.asarray(Image.open(path).convert("RGB"))
        im = s.pic[path]
        k = io(t / d) * .5 + .5 * cl(t / d) if ease else cl(t / d); v = [p + (q - p) * k for p, q in zip(a, b)]
        return s.fit(im, v[0], v[1], v[2], .25)

    # ---- drawing on top
    def layer(s): s.L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); return ImageDraw.Draw(s.L, "RGBA")
    def over(s, im, glow=0., a=1.):
        L = np.asarray(s.L, np.float32) / 255; A = L[:, :, 3:] * a
        if glow: g = cv2.GaussianBlur(cv2.resize(L[:, :, :3] * A, (W // 4, H // 4)), (0, 0), 9); im = im + cv2.resize(g, (W, H)) * glow
        return im * (1 - A) + L[:, :, :3] * A
    def text(s, str_, x, y, sz, col=WHITE, w=800, al="m", a=1., fam="Montserrat", scale=1., shade=True):
        f = font(max(8, sz * scale), w, fam); d = ImageDraw.Draw(s.L, "RGBA"); al2 = {"m": "mm", "l": "lm", "r": "rm"}[al]
        if shade:
            b = d.textbbox((x, y), str_, font=f, anchor=al2); m = 40; x0, y0 = int(b[0] - m), int(b[1] - m); S = Image.new("L", (max(1, int(b[2] - b[0] + 2 * m)), max(1, int(b[3] - b[1] + 2 * m))), 0)
            ImageDraw.Draw(S).text((x - x0, y - y0 + 5), str_, font=f, fill=int(215 * a), anchor=al2); S = Image.fromarray(cv2.GaussianBlur(np.asarray(S), (0, 0), 12)); bl = Image.new("RGBA", S.size, (0, 0, 0, 255)); bl.putalpha(S); s.L.alpha_composite(bl, (max(0, x0), max(0, y0)), (max(0, -x0), max(0, -y0)))
        t = Image.new("RGBA", s.L.size, (0, 0, 0, 0)) if a < 1 else None; (ImageDraw.Draw(t) if t else d).text((x, y), str_, font=f, fill=tuple(col) + (int(255 * a),), anchor=al2)
        if t: s.L.alpha_composite(t)
    def card(s, x0, y0, x1, y1, a=1., col=INK, r=34, line=None):
        t = Image.new("RGBA", s.L.size, (0, 0, 0, 0)); ImageDraw.Draw(t).rounded_rectangle((x0, y0, x1, y1), r, fill=tuple(col) + (int(232 * a),), outline=(tuple(line) + (int(255 * a),)) if line else (255, 255, 255, int(46 * a)), width=4 if line else 2); s.L.alpha_composite(t)
    def caption(s, t, y=1400):
        k = next((q for q in s.caps if q[1] <= t < q[2]), None)
        if not k: return
        sz = 92; ws = [w[0].strip(".,").upper() for w in k[0]]; f = font(sz, 900); sp = sz * .26; wd = [f.getlength(w) for w in ws]; tot = sum(wd) + sp * (len(ws) - 1); rows = [(0, len(ws))]
        if tot > 940 and len(ws) > 1: m = 1 if len(ws) == 2 else math.ceil(len(ws) / 2); rows = [(0, m), (m, len(ws))]
        mx = max(sum(wd[a:b]) + sp * (b - a - 1) for a, b in rows)
        if mx > 940: r = 940 / mx; sz *= r; sp *= r; wd = [q * r for q in wd]
        for ri, (a, b) in enumerate(rows):
            x = W / 2 - (sum(wd[a:b]) + sp * (b - a - 1)) / 2; yy = y + (ri - (len(rows) - 1) / 2) * sz * 1.08
            for i in range(a, b):
                w = k[0][i]; on = t >= w[1] - .04; now = on and (i == len(ws) - 1 or t < k[0][i + 1][1] - .04)
                s.text(ws[i], x + wd[i] / 2, yy, sz, AMBER if now else WHITE, 900, a=1. if on else .5, scale=(.86 + .14 * back(cl((t - w[1] + .04) / .12))) if on else .97); x += wd[i] + sp

    # ---- finishing
    def grade(s, im, t, grain=.035, vig=.34, cool=.5):
        if not hasattr(s, "vg"): y, x = np.mgrid[0:H, 0:W]; r = np.hypot((x - W / 2) / W * 1.15, (y - H / 2) / H); s.vg = np.clip(1 - np.clip(r - .32, 0, 1) * 1.5, 0, 1)[:, :, None].astype(np.float32); R = np.random.RandomState(3); s.gr = [cv2.resize(R.randn(H // 2 + 8, W // 2 + 8).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)[:, :, None] for _ in range(5)]
        l = im @ np.float32([.3, .59, .11]); l = l[:, :, None]; im = im * 1.06 - .012 + cool * ((1 - l) ** 3 * np.float32([-.012, .006, .03]) + l * l * np.float32([.03, .008, -.03])); im = np.clip(im, 0, 1); im = im * im * (3 - 2 * im) * .35 + im * .65
        im = im * (1 - vig + vig * s.vg); return np.clip(im + s.gr[int(t * 24) % 5] * grain * (.35 + .65 * (1 - np.abs(2 * l - 1))), 0, 1)
    def glitch(s, im, k, seed=0):
        """k 0-1: split colours and torn lines, as if the TV signal broke"""
        if k <= .01: return im
        o = int(26 * k); r = np.roll(im[:, :, 0], o, 1); b = np.roll(im[:, :, 2], -o, 1); im = np.dstack([r, im[:, :, 1], b]); R = np.random.RandomState(seed)
        for _ in range(int(14 * k)): y = R.randint(0, H - 90); h = R.randint(8, 80); im[y:y + h] = np.roll(im[y:y + h], R.randint(-160, 160), 1) * R.uniform(.8, 1.35)
        im[::4] *= 1 - .25 * k; return np.clip(im, 0, 1)
    def frame(s, t):
        i = max(k for k, q in enumerate(s.shots) if q[0] <= t + 1e-6); a = s.shots[i][0]; b = s.shots[i + 1][0] if i + 1 < len(s.shots) else s.TOTAL; s.now = t
        im = s.grade(s.shots[i][1](s, t - a, b - a), t); k = 1 - (t - a) / .1
        if len(s.shots[i]) > 2 and k > 0:                            # how the shot arrives: "glitch", "flash" or "dip"
            im = {"glitch": lambda: s.glitch(im, k, int(t * 90)), "flash": lambda: np.clip(im + .55 * k, 0, 1), "dip": lambda: im * (1 - k)}[s.shots[i][2]]()
        s.layer(); s.caption(t, getattr(s.shots[i][1], 'capy', 1400)); return (np.clip(s.over(im), 0, 1) * 255).astype(np.uint8)
    def mix(s, voice, raw):
        import film as F
        n = int(s.TOTAL * SR); mus = F.score(s.TOTAL, [], None) * s.music; fx = np.zeros((n, 2)); g = np.ones(n)
        for a, b in s.hush: g[int(a * SR):int(b * SR)] = .04
        mus = mus * np.clip(F.lp(g, 6), 0, 1)[:, None]
        for e in s.sfx:
            x = F.flac(e[1]) * e[2]; i = max(0, int(e[0] * SR)); x = x[:max(0, n - i)]; fx[i:i + len(x)] += x
        v = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", voice, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout, "<f4"); v = np.pad(v, (0, max(0, n - len(v))))[:n]; v = v / np.abs(v).max() * .9
        env = np.clip(F.lp(np.abs(v), 4) / .07, 0, 1); x = np.tanh(v[:, None] + mus * (1 - .5 * env)[:, None] * .5 + np.tanh(fx * (1 - .45 * env)[:, None] * .6)) * .95; x.astype("<f4").tofile(raw)
    def main(s):
        cmd = sys.argv[1]
        if cmd == "stills":
            ims = []
            for t in [float(x) for x in sys.argv[2].split(",")]: im = Image.fromarray(s.frame(t)).resize((360, 640), Image.LANCZOS); ImageDraw.Draw(im).text((8, 8), f"{t:.1f}", fill="yellow", font=font(26)); ims.append(im)
            n = min(6, len(ims)); S = Image.new("RGB", (360 * n, 640 * ((len(ims) - 1) // n + 1))); [S.paste(i, (360 * (k % n), 640 * (k // n))) for k, i in enumerate(ims)]; S.save(sys.argv[3]); return
        voice, out = sys.argv[2:4]; raw = out + ".pcm"; s.mix(voice, raw); rate = min(9, 82 * 8 / s.TOTAL - .3)
        p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", raw, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-maxrate", f"{rate:.2f}M", "-bufsize", f"{2 * rate:.2f}M", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
        nf = int(s.TOTAL * FPS)
        for i in range(nf):
            p.stdin.write(s.frame(i / FPS).tobytes())
            if i % 150 == 0: print(f"{i}/{nf}", flush=True)
        p.stdin.close(); assert p.wait() == 0; os.remove(raw); print("ok", out, round(s.TOTAL, 1), "s", round(os.path.getsize(out) / 1e6, 1), "MB")
