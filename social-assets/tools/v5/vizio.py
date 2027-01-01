"""Your TV was watching you (Vizio). Facts: FACTS.md. Real clips: Mixkit free licence. Stills: Z-Image, opening clip: Wan 2.2."""
import glob, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reel import *
A = HERE + "/assets/vizio/"; FAM = A + "family30.mp4"; R = np.random.RandomState(7)
F = Film("tl_vizio.js", []); wt = F.wt; T = lambda l, i=0: wt(l, i) - .06


def at(f, l, i): return f.now - wt(l, i)                             # seconds since a word was said
def dots(f, im, t, x0, y0, x1, y1, n=46, fly=1., seed=1, tx=None, ty=None):
    """little squares of the picture lift off and leave"""
    r = np.random.RandomState(seed); d = ImageDraw.Draw(f.L, "RGBA")
    for i in range(n):
        u = (t * r.uniform(.45, .8) + r.rand()) % 1; sx, sy = r.uniform(x0, x1), r.uniform(y0, y1); c = im[int(cl(sy, 0, H - 1)), int(cl(sx, 0, W - 1))]; c = np.clip(c * 1.5 + np.float32([.06, .2, .26]), 0, 1); ex, ey = (sx + r.uniform(-260, 260), sy - 900) if tx is None else (tx + r.uniform(-60, 60), ty)
        k = io(cl((u - .22) / .78)) * fly; x, y = sx + (ex - sx) * k, sy + (ey - sy) * k - 60 * math.sin(k * math.pi); s = 15 * (1 + .5 * k); al = int(255 * min(1, u / .1) * (1 - max(0, k - .75) * 4))
        d.rectangle((x - s, y - s, x + s, y + s), fill=tuple(int(q * 255) for q in c) + (al,), outline=CYAN + (al,), width=3)
def tag(f, s, x, y, k, col=WHITE, sz=46, line=None):
    if k <= 0: return
    w = font(sz, 800).getlength(s) / 2 + 34; h = sz * .95; q = .7 + .3 * back(cl(k / .22)); f.card(x - w * q, y - h * q, x + w * q, y + h * q, cl(k / .1), line=line or col); f.text(s, x, y, sz * q, col, a=cl(k / .1), shade=False)
def cross(f, s, x, y, k, sz=86):
    w = font(sz, 900).getlength(s) / 2 + 20; f.card(x - w - 24, y - sz * .78, x + w + 24, y + sz * .78); f.text(s, x, y, sz, WHITE, 900, shade=False); ImageDraw.Draw(f.L, "RGBA").line((x - w, y + 6, x - w + 2 * w * eo(k / .18), y - 6), fill=RED + (255,), width=16)
def toggle(f, x, y, k, s=1.):
    d = ImageDraw.Draw(f.L, "RGBA"); w, h = 92 * s, 50 * s; c = tuple(int(a + (b - a) * k) for a, b in zip((86, 94, 108), (52, 211, 153))); d.rounded_rectangle((x - w, y - h, x + w, y + h), h, fill=c + (255,)); q = x - w + h + (2 * w - 2 * h) * k; d.ellipse((q - h * .8, y - h * .8, q + h * .8, y + h * .8), fill=(255, 255, 255, 255))


# ---- shots
def hook(f, t, d):
    im = f.clip(FAM, 0, t, zoom=(1., 1.13), d=d, cy=.42, speed=min(1., 3.95 / d), sharp=.2); k = at(f, 0, 8)
    f.layer()
    if k > 0: q = 1 + 1.4 * (1 - eo(k / .16)); f.text("SOLD", 540, 330, 190, AMBER, 900, scale=q, a=cl(k / .08)); im = im * (1 - .1 * math.exp(-k * 6))
    return f.over(im, .5)
def newtv(f, t, d):
    im = f.still(A + "newtv.jpg", t, d, (.5, .36, 1.05), (.5, .33, 1.5)); f.layer(); k = at(f, 1, 1)
    if k > 0: f.text("2014", 540, 300, 200, WHITE, 900, scale=.8 + .2 * back(k / .25), a=cl(k / .12))
    return f.over(im)
def plug(f, t, d): return f.clip(5993, 12.5, t, cx=(.36, .62), zoom=(1.02, 1.06), d=d) * 1.25
def copying(f, t, d):
    im = f.clip(5993, 9.2, t, cx=.34, zoom=(1.25, 1.5), d=d, cy=.3); f.layer(); dots(f, im, t, 60, 420, 1010, 980, 54); return f.over(im, .9)
def leaving(f, t, d):
    im = f.clip(23332, 4, t, cx=.62, zoom=(1.04, 1.14), d=d) * 1.15; f.layer(); dots(f, im, t, 240, 900, 820, 1150, 60, seed=5); return f.over(im, 1.)
def nocam(f, t, d): im = f.clip(48922, 2, t, cx=.62, zoom=(1., 1.1), d=d); f.layer(); cross(f, "CAMERA", 540, 330, at(f, 3, 1) - .2); return f.over(im)
def nomic(f, t, d): im = f.clip(42965, 1, t, cx=.52, zoom=(1.05, 1.12), d=d) * 1.5; f.layer(); cross(f, "MICROPHONE", 540, 960, at(f, 3, 3) - .25, 84); return f.over(im)
def eye(f, t, d): return f.clip(47911, 1.5, t, cx=.27, zoom=(1.0, 1.15), d=d) * 1.12
def pixels(f, t, d):
    im = f.clip(3818, 5, t, cx=.62, zoom=(1.0, 1.25), d=d, sharp=0); f.layer(); dr = ImageDraw.Draw(f.L, "RGBA"); r = np.random.RandomState(4)
    for i in range(9):
        k = t - .25 - i * .16
        if k > 0: x, y, s = r.randint(140, 940), r.randint(380, 1180), 46 + 60 * (1 - eo(k / .2)); dr.rectangle((x - s, y - s, x + s, y + s), outline=CYAN + (255,), width=7)
    return f.over(im, 1.)
TILES = [np.asarray(Image.open(thumb(i)).convert("RGB").resize((512, 288), Image.LANCZOS)) for i in [3299, 4655, 6754, 10468, 12830, 20215, 22743, 23106, 23286, 23430, 24038, 27066, 28392, 30400, 31089, 32645, 35205, 41375, 43942, 44298, 44602, 46134, 46888, 47105, 47480, 49141, 49878, 50093]]
R.shuffle(TILES); HIT = 31; WALL = np.zeros((9 * 316 + 28, 8 * 540 + 28, 3), np.uint8) + np.uint8([10, 14, 22])
for i in range(72): y, x = i // 8, i % 8; WALL[28 + y * 316:28 + y * 316 + 288, 28 + x * 540:28 + x * 540 + 512] = TILES[(i * 5 + y) % len(TILES)]
def wall(f, t, d):
    HT = wt(4, 24) - T(4, 12); hx, hy = (HIT % 8 + .5) * 540 / WALL.shape[1], (HIT // 8 + .5) * 316 / WALL.shape[0]; k = io(t / HT); a = (.2 + (hx - .2) * k, .75 + (hy - .75) * k, 1.02 + 1.0 * k)
    z = max(W / WALL.shape[1], H / WALL.shape[0]) * a[2]; im = f.fit(WALL, *a) * (.8 - .42 * io((t - HT) / .4)); f.layer(); dr = ImageDraw.Draw(f.L, "RGBA"); px = lambda cx, cy: (cl(W / 2 - z * WALL.shape[1] * a[0], W - z * WALL.shape[1], 0) + z * cx, cl(H / 2 - z * WALL.shape[0] * a[1], H - z * WALL.shape[0], 0) + z * cy)
    if t < HT:
        j = (HIT + 11 - int(t * 11) * 3) % 72; x, y = px(28 + j % 8 * 540, 28 + j // 8 * 316); dr.rectangle((x, y, x + 512 * z, y + 288 * z), outline=CYAN + (255,), width=6)
    else:
        q = eo((t - HT) / .25); x, y = px(28 + HIT % 8 * 540, 28 + HIT // 8 * 316); til = cv2.resize(WALL[28 + HIT // 8 * 316:28 + HIT // 8 * 316 + 288, 28 + HIT % 8 * 540:28 + HIT % 8 * 540 + 512], (880, 495), interpolation=cv2.INTER_CUBIC); X, Y = 100, 620
        f.L.paste(Image.fromarray(til).convert("RGBA"), (X, Y)); dr.rectangle((X - 6, Y - 6, X + 886, Y + 501), outline=AMBER + (255,), width=10)
        row = til[60::190, 40::80][:2].reshape(-1, 3)
        for lab, yy, kk in (("YOUR SCREEN", 1222, 0), ("LIBRARY", 430, .12)):
            f.text(lab, 100, yy - 62, 38, WHITE, 700, "l"); [dr.rectangle((100 + i * 80, yy - 30, 172 + i * 80, yy + 40), fill=tuple(int(v) for v in row[i]) + (int(255 * cl((t - HT - .05 - kk - i * .03) / .08)),)) for i in range(11)]
        f.text("MATCH", 540, 290, 130, AMBER, 900, scale=.7 + .3 * back((t - HT - .2) / .25), a=cl((t - HT - .2) / .1))
    return f.over(im, .6)
def log(f, t, d):
    im = f.clip(21638, 1.2, t, cx=.45, cy=.5, zoom=(1.02, 1.12), d=d); f.layer()
    for i, (w, a, b) in enumerate(((4, "WHAT", "Comedy show"), (6, "WHEN", "9:14 pm"), (10, "HOW LONG", "47 minutes"))):
        k = at(f, 5, w)
        if k > 0: q = eo(k / .22); x = -40 * (1 - q); y = 960 + i * 128; f.card(90 + x, y - 56, 990 + x, y + 56, q, line=CYAN); f.text(a, 130 + x, y, 38, CYAN, 800, "l", q, shade=False); f.text(b, 950 + x, y, 50, WHITE, 800, "r", q, shade=False)
    return f.over(im)
def sources(f, t, d):
    im = f.clip(44588, 1, t, cx=.5, zoom=(1.0, 1.1), d=d); f.layer(); [tag(f, s, x, y, at(f, 5, w), CYAN, 62) for s, x, y, w in (("CABLE", 300, 280, 11), ("DVD", 790, 300, 12), ("STREAMING BOX", 540, 440, 15))]; return f.over(im)
def older(f, t, d): return f.clip(21518, 2, t, cx=.36, zoom=(1.02, 1.12), d=d) * np.float32([1.05, 1., .92])
def remote_on(f, t, d):
    k = at(f, 6, 13); on = 0 if k < 0 else 1 if k > .5 else (.2, 1, .1, .7, .3, 1)[int(k * 12) % 6]; im = f.still(A + "bedroom.jpg", t, d, (.5, .42, 1.0), (.5, .36, 1.35)); dark = im * .32 * np.float32([.8, .95, 1.2]); z = 1.0
    f.layer(); lum = im @ np.float32([.3, .59, .11]); blue = np.clip((im[:, :, 2] - im[:, :, 0]) * 3, 0, 1)[:, :, None]; off = dark * (1 - blue) + .02 * blue; im = off + (im * 1.35 - off) * on
    if k > .35: q = k - .35; f.card(190, 230, 890, 400, cl(q / .1), line=CYAN); f.text("TRACKING", 250, 315, 56, WHITE, 800, "l", shade=False); toggle(f, 770, 315, io((q - .15) / .25), 1.05)
    return f.over(im, .3)
def papers(f, t, d):
    im = f.clip(23219, 1, t, zoom=(1., 1.15), d=d) * 1.1; f.layer(); k = at(f, 7, 8); f.card(90, 250, 990, 900, .95); f.text("COURT PAPERS, 2017", 540, 330, 44, AMBER, 800, shade=False); f.text("FTC and New Jersey v. Vizio", 540, 400, 42, (190, 205, 220), 600, shade=False)
    if k > 0: f.text(f"{int(10e6 * eo(k / .7)):,}+", 540, 600, 124, WHITE, 900, shade=False); f.text("TVs", 540, 760, 92, CYAN, 900, a=cl((k - .4) / .2), shade=False)
    return f.over(im)
def billion(f, t, d):
    im = f.clip(23215, 1, t, cx=.72, zoom=(1., 1.2), d=d, speed=1.5); f.layer(); k = at(f, 7, 16); n = int(1e11 * eo(k / .9)) if k > 0 else 0; q = cl((k + .1) / .1); f.text("up to", 540, 380, 56, WHITE, 700, a=q); f.text(f"{max(1, n):,}", 540, 520, 104, CYAN, 900, a=q); f.text("pieces of data", 540, 650, 60, WHITE, 700, a=q)
    if at(f, 7, 21) > 0: f.text("EVERY DAY", 540, 830, 130, AMBER, 900, scale=.75 + .25 * back(at(f, 7, 21) / .22))
    return f.over(im, .5)
def money(f, t, d): return f.clip(46980, 3, t, cx=.42, zoom=(1., 1.12), d=d)
def profile(f, t, d):
    im = f.clip(5712, 1, t, cx=(.34, .66), zoom=(1.0, 1.04), d=d); f.layer(); [tag(f, s, x, y, at(f, 8, w), AMBER, 54) for s, x, y, w in (("AGE", 260, 1060, 11), ("INCOME", 700, 1060, 13), ("MARRIED?", 280, 1200, 16), ("OWNS HOME?", 740, 1200, 19))]; return f.over(im)
def follow(f, t, d):
    im = f.clip(32454, 1, t, cx=.5, zoom=(1.0, 1.04), d=d); f.layer(); k = io((at(f, 9, 7) + .1) / .8); x, y = 120 + (600 - 120) * k, 560 + (1330 - 560) * k - 160 * math.sin(k * math.pi); s = 1 - .55 * k; a = cl((at(f, 9, 1) + .1) / .15)
    if a > 0: f.card(x, y, x + 400 * s, y + 250 * s, a, AMBER, 26); f.text("BUY NOW", x + 200 * s, y + 125 * s, 66 * s, INK, 900, a=a, shade=False)
    return f.over(im, .25)
follow.capy = 1690
def warn(f, t, d): return f.clip(42971, 3, t, cx=.66, zoom=(1.0, 1.1), d=d) * 1.5
def menu(f, t, d):
    im = cv2.GaussianBlur(f.clip(5993, 12, t, cx=.34, zoom=(1.6, 1.7), d=d, cy=.3), (0, 0), 14) * .55; f.layer(); z = io(t / d) * 20; f.card(70 - z, 300 - z, 1010 + z, 1130 + z, 1., (20, 26, 36)); f.text("SETTINGS", 130, 380, 44, (150, 165, 185), 700, "l", shade=False)
    f.card(110, 450, 970, 600, 1., (34, 44, 60), 22, CYAN); f.text("Smart Interactivity", 150, 525, 54, WHITE, 800, "l", shade=False); toggle(f, 865, 525, 1, .8); k = at(f, 10, 14)
    for i, s in enumerate(("“Enables program", "offers and", "suggestions.”")): f.text(s, 150, 720 + i * 84, 62, AMBER, 700, "l", a=cl((k - i * .35) / .2), shade=False)
    if at(f, 10, 19) > 0: f.text("Nothing about tracking.", 150, 1040, 50, RED, 800, "l", a=cl(at(f, 10, 19) / .15), shade=False)
    return f.over(im)
def setting(f, t, d): return f.clip(14648, 7, t, cx=.8, zoom=(1.0, 1.08), d=d) * 1.25
def homes(f, t, d): return f.clip(26154, 1, t, cx=.5, zoom=(1.0, 1.1), d=d) * np.float32([.72, .8, .95])
def caught(f, t, d):
    k = at(f, 11, 7); sh = 14 * math.exp(-max(0, k) * 9) * math.sin(k * 60) if k > 0 else 0; im = f.still(A + "files.jpg", t, d, (.5 + sh / 900, .55, 1.25), (.5, .5, 1.05)); f.layer(); f.text("FEBRUARY 2017", 540, 170, 84, WHITE, 900, a=cl((at(f, 11, 2) + .1) / .15)); return f.over(im)
def court(f, t, d):
    im = f.still(A + "files.jpg", t, d, (.5, .12, 1.75), (.5, .1, 2.1)) * .92; f.layer(); tag(f, "US GOVERNMENT (FTC)", 540, 950, at(f, 11, 10), WHITE, 56); tag(f, "+ NEW JERSEY", 540, 1070, at(f, 11, 12), WHITE, 56); tag(f, "vs VIZIO", 540, 1190, at(f, 11, 17), RED, 62); return f.over(im)
def fine(f, t, d):
    im = f.clip(46980, 10, t, cx=.55, zoom=(1.15, 1.25), d=d) * .75; f.layer(); k = at(f, 12, 2); f.text(f"${2.2 * eo(k / .6):.1f} MILLION", 540, 420, 118, AMBER, 900, a=cl(k / .1)); k = at(f, 12, 8); f.text("÷ 11 million TVs", 540, 580, 74, WHITE, 800, a=cl(k / .15)); return f.over(im, .3)
def coins(f, t, d):
    im = f.still(A + "coins.jpg", t, d, (.5, .6, 1.1), (.48, .68, 1.7)); f.layer(); k = at(f, 12, 12); f.text("20 cents", 540, 330, 170, WHITE, 900, scale=.75 + .25 * back(k / .25), a=cl(k / .1)); return f.over(im)
def denies(f, t, d):
    im = f.clip(21573, 1, t, cx=.5, zoom=(1.05, 1.25), d=d) * 1.9; f.layer(); f.text("VIZIO SAID", 540, 300, 54, CYAN, 800); f.text("No wrongdoing.", 540, 410, 96, WHITE, 900, a=cl((at(f, 13, 1) + .05) / .15))
    if at(f, 13, 7) > 0: f.text("Never linked to names.", 540, 540, 70, WHITE, 800, a=cl(at(f, 13, 7) / .15))
    return f.over(im)
def delete(f, t, d):
    k = at(f, 13, 19); im = f.clip(7863, 1, t, cx=.5, zoom=(1.1, 1.25), d=d) * 1.6; f.layer(); f.card(110, 300, 970, 620, 1.); f.text("Deleting old data", 540, 400, 68, WHITE, 800, shade=False); dr = ImageDraw.Draw(f.L, "RGBA"); dr.rounded_rectangle((170, 490, 910, 540), 25, fill=(60, 70, 86, 255)); dr.rounded_rectangle((170, 490, 170 + 50 + 690 * io(cl(t / (d * .9))), 540), 25, fill=RED + (255,)); return f.over(im, .2)
def permission(f, t, d):
    im = cv2.GaussianBlur(f.clip(5993, 13, t, cx=.34, zoom=(1.6, 1.7), d=d, cy=.3), (0, 0), 14) * .6; f.layer(); q = .85 + .15 * back(t / .25); f.card(540 - 440 * q, 640 - 300 * q, 540 + 440 * q, 640 + 300 * q, 1., (24, 32, 44)); f.text("May we collect", 540, 470, 70, WHITE, 800, shade=False); f.text("what you watch?", 540, 560, 70, WHITE, 800, shade=False)
    f.card(160, 700, 520, 840, 1., (52, 62, 80)); f.text("No", 340, 770, 64, WHITE, 800, shade=False); f.card(560, 700, 920, 840, 1., (52, 62, 80)); f.text("Yes", 740, 770, 64, WHITE, 800, shade=False); return f.over(im)
def killed(f, t, d): im = f.clip(47012, 6, t, cx=.5, zoom=(1.05, 1.2), d=d, speed=1.6) * 1.3; return im
def walmart(f, t, d):
    im = f.clip(22938, 22, t, cx=.5, zoom=(1.0, 1.1), d=d) * .8; f.layer(); tag(f, "WALMART", 540, 300, at(f, 14, 11), WHITE, 76); tag(f, "buys VIZIO", 540, 440, at(f, 14, 12), WHITE, 60); k = at(f, 14, 16)
    if k > 0: f.text("$2 BILLION+", 540, 640, 142, AMBER, 900, scale=.7 + .3 * back(k / .25), a=cl(k / .1))
    return f.over(im, .3)
def profit(f, t, d):
    im = cv2.GaussianBlur(f.clip(22938, 30, t, cx=.5, zoom=(1.05, 1.15), d=d), (0, 0), 5) * .55; f.layer(); f.text("GROSS PROFIT, 2024", 540, 290, 58, WHITE, 800); dr = ImageDraw.Draw(f.L, "RGBA"); k = eo((at(f, 15, 14) + .5) / .6); dr.rounded_rectangle((170, 1120 - 640 * k, 490, 1120), 18, fill=AMBER + (255,)); dr.rounded_rectangle((590, 1110, 910, 1120), 5, fill=(150, 160, 176, 255))
    f.text("Mostly adverts", 330, 1180, 44, WHITE, 800); f.text("TVs", 750, 1180, 48, WHITE, 800); f.text("ALL", 330, 1120 - 320 * k, 110, INK, 900, a=cl((k - .4) * 3), shade=False); f.text("0", 750, 1040, 120, RED, 900, a=cl((at(f, 15, 17) + .1) / .15)); return f.over(im, .3)
def snap(f, t, im, every=.62):
    k = (t % every); return np.clip(im + .5 * math.exp(-k * 22), 0, 1)
def brands(f, t, d):
    im = snap(f, t, f.clip(33234, .2, t, cx=.5, zoom=(1.0, 1.25), d=d, cy=.3, speed=.9) * 1.5); f.layer(); tag(f, "SAMSUNG", 300, 1080, at(f, 16, 10), WHITE, 62); tag(f, "LG", 800, 1080, at(f, 16, 12), WHITE, 62); dr = ImageDraw.Draw(f.L, "RGBA"); return f.over(im)
def laptop(f, t, d): im = snap(f, t, f.clip(4858, 2, t, cx=.55, zoom=(1.0, 1.12), d=d)); return im
def off(f, t, d):
    im = f.clip(14648, 2, t, cx=.82, zoom=(1.0, 1.12), d=d) * 1.25; f.layer(); f.card(110, 290, 970, 480, 1.); f.text("Viewing data", 170, 385, 66, WHITE, 800, "l", shade=False); toggle(f, 850, 385, 1 - io((at(f, 17, 4) + .05) / .25), 1.05); return f.over(im, .2)
def play(f, t, d): return f.clip(33234, 1.5, t, cx=.5, zoom=(1.25, 1.05), d=d, cy=.3) * 1.35
def stare(f, t, d): im = f.clip(FAM, 3.1, t, zoom=(1.12, 1.42), d=d, cy=.3, speed=min(1, .85 / d), sharp=.2); return im * (1 - .25 * io((t - d + .5) / .5))


F.shots = [(0, hook), (T(1), newtv, "glitch"), (T(1, 9), plug), (T(2), copying, "glitch"), (T(2, 12), leaving), (T(3), nocam, "flash"), (T(3, 2), nomic), (T(3, 4), eye, "dip"), (T(4), pixels, "glitch"), (T(4, 12), wall), (T(5), log, "flash"), (T(5, 11), sources), (T(6), older), (T(6, 10), remote_on, "dip"),
    (T(7), papers, "glitch"), (T(7, 13), billion), (T(8), money, "flash"), (T(8, 8), profile), (T(9), follow), (T(10), warn, "dip"), (T(10, 4), setting, "flash"), (T(10, 7), menu, "glitch"), (T(11), caught, "flash"), (T(11, 8), court), (T(12), fine, "glitch"), (T(12, 11), coins), (T(13), denies, "dip"), (T(13, 15), delete), (T(13, 22), permission),
    (T(14), killed, "glitch"), (T(14, 7), walmart, "flash"), (T(15), profit), (T(16), homes, "glitch"), (T(16, 8), brands, "flash"), (T(16, 20), laptop), (T(17), off, "flash"), (T(18), play, "dip"), (T(18, 8), stare, "glitch")]
S = lambda l, i, n, v=.6, dt=0.: (max(0, wt(l, i) + dt), n, v)
CUT = {"glitch": ("digital/digital-glitch-clear", .5), "flash": ("whooshes/whoosh-fast-medium", .55), "dip": ("whooshes/whoosh-slow-soft", .5)}
F.sfx = [(max(0, q[0] - .04),) + CUT[q[2]] if len(q) > 2 else (q[0] - .05, "swishes-and-zips/swish-soft", .35) for q in F.shots[1:]] + [
    (0, "booms-and-bass/bass-sub-drop-medium", .7), (.05, "digital/digital-power-up", .3), S(0, 8, "money/money-register", .8), S(0, 8, "impacts/impact-deep-hard", .6), S(1, 1, "impacts/impact-medium-firm", .45), S(1, 11, "digital/digital-power-up", .45), S(2, 5, "digital/digital-process-subtle", .5), S(3, 1, "interface/click-rocker-firm", .7), S(3, 3, "interface/click-rocker-firm", .7), S(3, 4, "booms-and-bass/boom-hit-soft", .6),
    *[(wt(4, 0) + .25 + i * .16, "pops/pop-small-in", .3) for i in range(9)], S(4, 12, "digital/digital-scan-clear", .5), (wt(4, 24), "data/data-number-land", .6), (wt(4, 24) + .2, "notifications/notification-success-clear", .45), S(5, 4, "pops/pop-medium-in", .5), S(5, 6, "pops/pop-medium-in", .5), S(5, 10, "pops/pop-medium-in", .5), *[S(5, w, "pops/pop-small-in", .5) for w in (11, 12, 15)],
    S(6, 13, "digital/digital-interference", .5), S(6, 13, "booms-and-bass/bass-sub-drop-short", .7), S(6, 13, "interface/click-toggle-on-firm", .6, .55), S(7, 8, "data/data-countup-short", .5), S(7, 16, "data/data-countup-medium", .5), S(7, 21, "cinematic-hits/cinematic-slam-big", .6), S(8, 1, "money/money-notes", .8), *[S(8, w, "pops/pop-medium-in", .5) for w in (11, 13, 16, 19)], S(9, 7, "whooshes/whoosh-medium-soft", .6), S(10, 19, "notifications/notification-error-soft", .5),
    S(11, 7, "cinematic-hits/cinematic-slam-massive", .8), S(11, 17, "impacts/impact-heavy-firm", .5), S(12, 2, "money/money-register", .5), S(12, 12, "money/money-coin-drop", .9), S(13, 19, "data/data-progress-short", .5), S(13, 24, "notifications/notification-message-in-soft", .4), S(14, 6, "impacts/impact-deep-hard", .6), S(14, 16, "cinematic-hits/cinematic-drum-big", .6), S(15, 13, "data/data-bar-grow", .5),
    *[(T(16, 8) + i * .62, "mechanical/mechanical-shutter-light", .55) for i in range(int((T(17) - T(16, 8)) / .62))], S(17, 4, "interface/click-toggle-off-firm", .8), S(18, 5, "interface/click-button-firm", .5), S(18, 8, "risers-and-fallers/riser-2s-soft", .4), (F.TOTAL - 1.3, "booms-and-bass/boom-drop-soft", .7)]
F.hush = [(wt(3, 4) - .1, wt(4, 0) - .1), (wt(10, 19) - .1, wt(11, 7)), (wt(12, 11) - .2, wt(13, 0)), (wt(18, 6) - .1, wt(18, 8))]
if __name__ == "__main__": F.main()
