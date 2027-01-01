"""Apple slowed old iPhones and did not say so (2016-2020). Facts: FACTS.md. Real clips: Mixkit free licence. All charts and cards are drawn graphics, not screenshots."""
import math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reel import *
F = Film("tl_batterygate.js", []); wt = F.wt; T = lambda l, i=0: wt(l, i) - .06
GREEN, GREY = (74, 222, 128), (150, 160, 176)


def at(f, l, i): return f.now - wt(l, i)
def D(f): return ImageDraw.Draw(f.L, "RGBA")
def tag(f, s, x, y, k, col=WHITE, sz=46, line=None):
    if k <= 0: return
    w = font(sz, 800).getlength(s) / 2 + 34; h = sz * .95; q = .7 + .3 * back(cl(k / .22)); f.card(x - w * q, y - h * q, x + w * q, y + h * q, cl(k / .1), line=line or col); f.text(s, x, y, sz * q, col, a=cl(k / .1), shade=False)
def cross(f, s, x, y, k, sz=86):
    if k < -.3: return
    a = cl((k + .3) / .15); w = font(sz, 900).getlength(s) / 2 + 20; f.card(x - w - 24, y - sz * .78, x + w + 24, y + sz * .78, a); f.text(s, x, y, sz, WHITE, 900, a=a, shade=False)
    if k > 0: D(f).line((x - w, y + 6, x - w + 2 * w * eo(k / .18), y - 6), fill=RED + (255,), width=16)
def spinner(f, x, y, r, t, a=1., col=WHITE):
    d = D(f)
    for i in range(12):
        ang = i / 12 * 2 * math.pi; q = ((i - t * 9) % 12) / 12; al = int(255 * a * (.15 + .85 * q))
        d.line((x + math.cos(ang) * r * .5, y + math.sin(ang) * r * .5, x + math.cos(ang) * r, y + math.sin(ang) * r), fill=tuple(col) + (al,), width=max(3, int(r * .16)))
def battery(f, x, y, w, lvl, a=1., col=None):
    """a battery icon, lvl 0-1"""
    h = w * .46; d = D(f); col = col or (GREEN if lvl > .5 else AMBER if lvl > .2 else RED); lw = max(4, int(w * .05))
    d.rounded_rectangle((x - w / 2, y - h / 2, x + w / 2, y + h / 2), int(h * .22), outline=(255, 255, 255, int(255 * a)), width=lw); d.rounded_rectangle((x + w / 2 + lw, y - h * .18, x + w / 2 + lw * 3, y + h * .18), 4, fill=(255, 255, 255, int(255 * a)))
    if lvl > .01: d.rounded_rectangle((x - w / 2 + lw * 2, y - h / 2 + lw * 2, x - w / 2 + lw * 2 + (w - lw * 4) * lvl, y + h / 2 - lw * 2), int(h * .12), fill=tuple(col) + (int(255 * a),))
def quote(f, lines, who, y=330, a=1., col=WHITE, sz=64):
    n = len(lines); h = n * sz * 1.22 + 150; f.card(80, y, 1000, y + h, a, line=AMBER); dr = D(f); dr.rectangle((80, y, 92, y + h), fill=AMBER + (int(255 * a),))
    for i, s in enumerate(lines): f.text(s, 140, y + 70 + i * sz * 1.22, sz, col, 700, "l", a=a, shade=False)
    f.text(who, 140, y + h - 55, 38, GREY, 700, "l", a=a, shade=False)
def hills(f, x0, y0, x1, y1, split, a=1., k=1.):
    """score chart: one hill (split=0) breaking into a main hill plus smaller, lower ones (split=1). Illustration, drawn from the shape described in the Geekbench post."""
    d = D(f); n = 160; xs = np.linspace(0, 1, n)
    g = lambda m, s: np.exp(-((xs - m) / s) ** 2)
    ys = g(.78, .07) * (1 - .45 * split) + split * (.42 * g(.5, .05) + .3 * g(.3, .05) + .22 * g(.62, .04))
    ys = ys / max(1, ys.max()) * k
    d.line((x0, y1, x1, y1), fill=(255, 255, 255, int(160 * a)), width=4)
    pts = [(x0 + (x1 - x0) * u, y1 - (y1 - y0) * v) for u, v in zip(xs, ys)]
    d.polygon([(x0, y1)] + pts + [(x1, y1)], fill=CYAN + (int(90 * a),)); d.line(pts, fill=CYAN + (int(255 * a),), width=8)
    f.text("slower", x0 + 10, y1 + 50, 38, GREY, 700, "l", a=a, shade=False); f.text("faster", x1 - 10, y1 + 50, 38, GREY, 700, "r", a=a, shade=False)
    f.text("SCORES", (x0 + x1) / 2, y1 + 50, 38, WHITE, 800, a=a, shade=False)
def price(f, s, x, y, sz, k, strike=-1.):
    f.text(s, x, y, sz, WHITE, 900, a=cl(k / .1), scale=.8 + .2 * back(k / .22))
    if strike > 0: w = font(sz, 900).getlength(s) / 2; D(f).line((x - w - 10, y + 8, x - w - 10 + (2 * w + 20) * eo(strike / .2), y - 8), fill=RED + (255,), width=14)
def dim(im, v=.5): return im * v


# ---- shots
def hook(f, t, d):
    im = f.clip(8744, 6.4, t, cx=.36, zoom=(1.0, 1.1), d=d, speed=1.5, cy=.3); f.layer(); k = at(f, 0, 8)
    spinner(f, 540, 1060, 95, t, cl(1 - (k - .1) / .2) if k > 0 else 1.)
    if k > 0: q = 1 + 1.3 * (1 - eo(k / .16)); f.text("SLOWED", 540, 1060, 180, RED, 900, scale=q, a=cl(k / .08)); im = im * (1 - .15 * math.exp(-k * 6))
    k2 = at(f, 0, 11)
    if k2 > 0: f.text("IN SECRET", 540, 1215, 86, WHITE, 900, a=cl(k2 / .12), scale=.8 + .2 * back(k2 / .22))
    return f.over(im, .4)
def year(f, t, d):
    im = f.clip(21840, 3, t, cx=.55, zoom=(1.05, 1.2), d=d); f.layer(); k = at(f, 1, 1)
    if k > -.05: f.text("2017", 540, 330, 220, WHITE, 900, scale=.8 + .2 * back((k + .05) / .25), a=cl((k + .05) / .12))
    if at(f, 1, 4) > 0: tag(f, "iPhone 6s · 2 years old", 540, 520, at(f, 1, 4), CYAN, 52)
    return f.over(im, .4)
def apps(f, t, d):
    im = f.clip(41166, .2, t, cx=.45, zoom=(1.15, 1.3), d=d, cy=.45); f.layer(); k = at(f, 1, 11)
    if k > 0: f.card(300, 250, 780, 470, cl(k / .1)); spinner(f, 540, 360, 70, t, cl(k / .1))
    return f.over(im, .3)
def keys(f, t, d):
    im = f.clip(41166, 3.5, t, cx=.55, zoom=(1.2, 1.35), d=d, cy=.55, speed=.6); f.layer(); k = at(f, 1, 15)
    s = "hey are you"; n = int(cl(k / 1.6) ** 2.2 * len(s)) if k > 0 else 0
    f.card(100, 250, 980, 420, 1.); f.text(s[:n] + ("|" if int(t * 3) % 2 else " "), 150, 335, 72, WHITE, 700, "l", shade=False)
    if k > .2: f.text("LAG", 860, 335, 60, RED, 900, a=cl((k - .2) / .1), shade=False)
    return f.over(im, .2)
def newone(f, t, d):
    im = f.clip(8744, .3, t, cx=.3, zoom=(1.1, 1.2), d=d, cy=.4); f.layer(); k = at(f, 2, 7)
    if k > 0: tag(f, "TIME FOR A NEW ONE?", 540, 320, k, AMBER, 62)
    return f.over(im)
def reddit(f, t, d):
    im = f.clip(4939, 1, t, cx=.5, zoom=(1.0, 1.1), d=d) * .8; f.layer(); k = at(f, 3, 2) + .15
    if k > 0: quote(f, ["iPhone slow?", "Try replacing", "your battery."], "Reddit, r/iphone, 2017", 300, cl(k / .12), WHITE, 76)
    return f.over(im, .2)
def swap(f, t, d):
    im = f.clip(1795, 1, t, cx=.5, zoom=(1.2, 1.35), d=d) * 1.0; f.layer(); k = at(f, 3, 9); j = at(f, 3, 18)
    lvl = .15 if k < .35 else .15 + .85 * eo((k - .35) / .35); col = RED if k < .35 else GREEN
    battery(f, 540, 520, 420, lvl, 1., col)
    if k > 0 and k < .35: f.text("OLD", 540, 760, 70, RED, 900, shade=False)
    if k >= .35: f.text("NEW", 540, 760, 70, GREEN, 900, shade=False)
    if j > 0: f.text("FAST AGAIN", 540, 300, 120, WHITE, 900, scale=.8 + .2 * back(j / .22), a=cl(j / .1))
    else: spinner(f, 540, 300, 60, t, 1.)
    return f.over(im, .5)
def why(f, t, d):
    im = f.clip(4728, 1, t, cx=.5, zoom=(1.05, 1.2), d=d, cy=.35); f.layer(); k = at(f, 4, 0)
    if k > 0: f.text("?", 540, 330, 260, AMBER, 900, scale=.7 + .3 * back(k / .25), a=cl(k / .1))
    return f.over(im)
def poole(f, t, d):
    im = f.clip(42665, 1, t, cx=.45, zoom=(1.05, 1.18), d=d); f.layer(); k = at(f, 5, 1)
    if k > -.1: f.text("DECEMBER 2017", 540, 300, 84, WHITE, 900, a=cl((k + .1) / .12))
    if at(f, 5, 4) > 0: tag(f, "JOHN POOLE", 540, 450, at(f, 5, 4), AMBER, 62)
    return f.over(im, .3)
def scores(f, t, d):
    im = f.clip(21841, 5, t, cx=.6, zoom=(1.05, 1.15), d=d) * .6; f.layer(); r = np.random.RandomState(3); dr = D(f); k = at(f, 5, 17)
    for i in range(40):
        u = k - i * .04
        if u <= 0: continue
        sx, sy = r.uniform(80, 1000), r.uniform(1100, 1500); q = eo(u / .6); x, y = sx + (540 - sx) * q, sy + (420 - sy) * q; al = int(255 * (1 - max(0, q - .85) * 6))
        r.randint(0, 900); dr.rounded_rectangle((x - 46, y - 24, x + 46, y + 24), 10, fill=(20, 26, 36, max(0, al)), outline=CYAN + (max(0, al),), width=3); dr.rounded_rectangle((x - 30, y - 6, x + 30, y + 6), 5, fill=CYAN + (max(0, al),))
    if k > .2: f.card(300, 330, 780, 510, cl((k - .2) / .1), line=CYAN); f.text("SCORES", 540, 420, 64, CYAN, 900, a=cl((k - .2) / .1), shade=False)
    return f.over(im, .6)
def hill1(f, t, d):
    im = cv2.GaussianBlur(f.clip(42665, 4, t, cx=.45, zoom=(1.2, 1.3), d=d), (0, 0), 12) * .35; f.layer(); k = at(f, 6, 9)
    f.text("SAME PHONE, SAME SCORE", 540, 300, 58, WHITE, 900)
    hills(f, 100, 480, 980, 1150, 0, cl((k + .3) / .2), eo((k + .3) / .6) if k > -.3 else 0)
    if at(f, 6, 14) > 0: f.text("ONE BIG HILL", 330, 700, 60, CYAN, 900, a=cl(at(f, 6, 14) / .1))
    return f.over(im, .6)
def hill2(f, t, d):
    im = cv2.GaussianBlur(f.clip(42665, 6, t, cx=.45, zoom=(1.3, 1.4), d=d), (0, 0), 12) * .35; f.layer(); k = at(f, 7, 13); sp = eo(k / .9) if k > 0 else 0
    tag(f, "AFTER iOS 10.2.1", 540, 300, 1., AMBER, 56)
    if k > 0: sh = 10 * math.exp(-k * 7) * math.sin(k * 50); im = np.roll(im, int(sh), 1)
    hills(f, 100, 480, 980, 1150, sp)
    if at(f, 7, 16) > 0: dr = D(f); q = cl(at(f, 7, 16) / .2); dr.rounded_rectangle((150, 800, 700, 1160), 30, outline=RED + (int(255 * q),), width=8); f.text("SLOWER PHONES", 425, 760, 50, RED, 900, a=q)
    return f.over(im, .6)
def tooabrupt(f, t, d):
    im = f.clip(47012, 4, t, cx=.5, zoom=(1.05, 1.15), d=d) * .85; f.layer(); k = at(f, 8, 0) + .1
    quote(f, ["“too abrupt to be", "just a function of", "battery condition”"], "John Poole, Geekbench blog, 18 Dec 2017", 330, cl(k / .12), WHITE, 66)
    return f.over(im, .3)
def admit(f, t, d):
    im = f.clip(42626, 1, t, cx=.5, zoom=(1.1, 1.25), d=d) * .7; f.layer(); k = at(f, 9, 3)
    if k > -.1: f.text("APPLE ADMITTED IT", 540, 320, 92, WHITE, 900, a=cl((k + .1) / .12))
    if at(f, 9, 5) > 0: f.text("YES.", 540, 520, 220, AMBER, 900, scale=.7 + .3 * back(at(f, 9, 5) / .22))
    return f.over(im, .4)
def wear(f, t, d):
    im = cv2.GaussianBlur(f.clip(31405, 5, t, cx=.5, zoom=(1.1, 1.3), d=d), (0, 0), 10) * .55; f.layer(); k = at(f, 10, 4)
    if k > -.2:
        lvl = 1 - .7 * io((k + .2) / 1.6); battery(f, 540, 480, 440, lvl, cl((k + .2) / .15), GREEN if lvl > .6 else AMBER if lvl > .38 else RED)
        f.text("WORN WITH AGE", 540, 730, 64, WHITE, 900, a=cl((at(f, 10, 5)) / .12))
    return f.over(im, .4)
def hard(f, t, d):
    im = f.clip(45735, 1, t, cx=.55, zoom=(1.05, 1.2), d=d); f.layer(); k = at(f, 10, 13)
    if k > 0: tag(f, "WORKS HARD", 540, 330, k, AMBER, 66)
    return f.over(im, .3)
def shutoff(f, t, d):
    im = f.clip(16140, 2, t, cx=.55, zoom=(1.05, 1.15), d=d) * 1.2; k = at(f, 10, 26)
    if k > 0: im = im * (.08 + .92 * math.exp(-k * 14))
    f.layer()
    if k > .15: f.text("OFF.", 540, 360, 200, WHITE, 900, a=cl((k - .15) / .1))
    return f.over(im, .3)
def gears(f, t, d):
    k = at(f, 11, 3); sp = 1. if k < 0 else .3
    im = f.clip(2561, 1, t, cx=.5, zoom=(1.1, 1.3), d=d, speed=sp) * .8; f.layer()
    if at(f, 11, 5) > 0: tag(f, "CHIP HELD BACK", 540, 330, at(f, 11, 5), AMBER, 66)
    if at(f, 11, 11) > 0: tag(f, "to stop the shutdowns", 540, 470, at(f, 11, 11), WHITE, 48)
    return f.over(im, .4)
def eighty(f, t, d):
    im = f.clip(21841, 20, t, cx=.55, zoom=(1.05, 1.15), d=d) * .55; f.layer(); k = at(f, 11, 17)
    f.text("APPLE SAID", 540, 280, 56, CYAN, 800, a=cl((k + .3) / .15))
    if k > 0: f.text(f"-{int(80 * eo(k / .7))}%", 540, 470, 230, WHITE, 900); f.text("surprise shutdowns", 540, 650, 64, WHITE, 800, a=cl(k / .2)); f.text("on iPhone 6s", 540, 740, 54, GREY, 700, a=cl((at(f, 11, 25)) / .15))
    return f.over(im, .4)
def untold(f, t, d):
    im = f.clip(4701, 1.5, t, cx=.55, zoom=(1.05, 1.15), d=d, cy=.35); f.layer()
    if at(f, 12, 1) > 0: f.text("NOBODY WAS TOLD", 540, 280, 86, WHITE, 900, a=cl(at(f, 12, 1) / .12))
    cross(f, "MESSAGE", 540, 460, at(f, 12, 5) - .15, 80); cross(f, "SWITCH", 540, 630, at(f, 12, 7) - .15, 80)
    return f.over(im, .3)
def dying(f, t, d):
    im = f.clip(6490, 2, t, cx=.5, zoom=(1.05, 1.15), d=d) * 1.1; f.layer(); k = at(f, 12, 13)
    if k > 0: tag(f, "DYING?", 540, 330, k, WHITE, 66)
    j = at(f, 12, 17)
    if j > 0: f.card(240, 460, 840, 760, cl(j / .1)); battery(f, 540, 560, 260, eo(j / .4), cl(j / .1), GREEN); f.text("all it needed", 540, 700, 46, WHITE, 800, a=cl(j / .1), shade=False)
    return f.over(im, .4)
def anger(f, t, d):
    im = f.clip(4728, 6, t, cx=.5, zoom=(1.1, 1.25), d=d, cy=.35); f.layer(); k = at(f, 13, 4)
    if k > 0: tag(f, "APPLE SAID SORRY", 540, 300, k, AMBER, 66)
    return f.over(im, .3)
def letter(f, t, d):
    im = f.clip(51124, 1, t, cx=.5, zoom=(1.1, 1.2), d=d) * .5; f.layer(); k = at(f, 13, 7) + .1
    quote(f, ["“We know that some", "of you feel Apple", "has let you down.", "We apologize.”"], "Apple, letter to customers, 28 Dec 2017", 300, cl(k / .12), WHITE, 64)
    return f.over(im, .3)
def prices(f, t, d):
    im = f.clip(46980, 3, t, cx=.42, zoom=(1., 1.12), d=d) * .7; f.layer(); f.text("NEW BATTERY", 540, 280, 64, CYAN, 900)
    price(f, "$79", 540, 470, 200, at(f, 14, 9) + .05, at(f, 14, 12)); k = at(f, 14, 13)
    if k > 0: f.text("$29", 540, 720, 260, GREEN, 900, scale=.7 + .3 * back(k / .22), a=cl(k / .1))
    return f.over(im, .4)
def health(f, t, d):
    im = f.clip(31405, 2, t, cx=.5, zoom=(1.05, 1.15), d=d); f.layer(); k = at(f, 14, 19)
    if k > -.1:
        a = cl((k + .1) / .12); f.card(120, 250, 960, 520, a); f.text("Battery Health", 180, 330, 60, WHITE, 800, "l", a=a, shade=False); battery(f, 700, 440, 200, .8, a, GREEN); f.text("new in 2018", 180, 440, 44, GREY, 700, "l", a=a, shade=False)
    return f.over(im, .3)
def france(f, t, d):
    im = f.clip(4353, 2, t, cx=.6, zoom=(1.1, 1.3), d=d) * 1.2; f.layer(); k = at(f, 15, 2)
    if k > 0: f.text("THEN THE BILLS CAME", 540, 280, 74, WHITE, 900, a=cl(k / .12))
    if at(f, 15, 5) > 0: tag(f, "FRANCE · 2020", 540, 430, at(f, 15, 5), AMBER, 60)
    return f.over(im, .4)
def euros(f, t, d):
    im = f.clip(27045, 1, t, cx=.5, zoom=(1.2, 1.35), d=d) * .5; f.layer(); k = at(f, 15, 10)
    if k > -.1: f.text(f"€{int(25 * eo((k + .1) / .6))} MILLION", 540, 420, 130, AMBER, 900, a=cl((k + .1) / .1))
    if at(f, 15, 14) > 0: tag(f, "for not telling people", 540, 600, at(f, 15, 14), WHITE, 54)
    return f.over(im, .4)
def usa(f, t, d):
    im = f.clip(46821, 1, t, cx=.5, zoom=(1.05, 1.2), d=d) * .8; f.layer(); k = at(f, 16, 8)
    f.text("USA · OWNERS", 540, 280, 60, CYAN, 900, a=cl((at(f, 16, 1) + .1) / .12))
    if k > -.1: f.text(f"UP TO ${int(500 * eo((k + .1) / .6))}M", 540, 440, 120, WHITE, 900, a=cl((k + .1) / .1))
    return f.over(im, .4)
def states(f, t, d):
    im = f.clip(47687, 1, t, cx=.5, zoom=(1.1, 1.25), d=d) * .8; f.layer(); k = at(f, 16, 17)
    f.text("US STATES", 540, 280, 60, CYAN, 900, a=cl((k + .3) / .15))
    if k > -.1: f.text(f"+ ${int(113 * eo((k + .1) / .6))} MILLION", 540, 440, 110, AMBER, 900, a=cl((k + .1) / .1))
    return f.over(im, .4)
def denies(f, t, d):
    im = f.clip(47602, 1, t, cx=.5, zoom=(1.05, 1.2), d=d) * 1.1; f.layer(); k = at(f, 17, 4)
    if k > -.1: f.text("US: no wrongdoing admitted", 540, 280, 58, WHITE, 900, a=cl((k + .1) / .12))
    return f.over(im, .3)
def today(f, t, d):
    im = f.clip(35366, 1, t, cx=.55, zoom=(1.05, 1.2), d=d) if os.path.exists(CLIPS + "/35366.mp4") else f.clip(31405, 8, t, cx=.5, zoom=(1.1, 1.2), d=d); f.layer(); k = at(f, 18, 2)
    if k > -.1:
        a = cl((k + .1) / .12); f.card(100, 260, 980, 470, a); f.text("Settings  ›  Battery  ›", 150, 330, 50, GREY, 700, "l", a=a, shade=False); f.text("Battery Health", 150, 410, 62, WHITE, 800, "l", a=a, shade=False)
    return f.over(im, .3)
def ask(f, t, d):
    im = f.clip(8744, 5.6, t, cx=.36, zoom=(1.12, 1.0), d=d, speed=.45, cy=.3); f.layer()
    if at(f, 19, 8) > 0: spinner(f, 540, 1060, 95, t, cl(at(f, 19, 8) / .2))
    return f.over(im, .3) * (1 - .3 * io((t - d + .6) / .6))

def app(f, t, d):
    im = f.clip(35366, 1, t, cx=.6, zoom=(1.15, 1.3), d=d) * .9; f.layer(); k = at(f, 5, 10)
    if k > -.1: tag(f, "GEEKBENCH", 540, 300, k + .1, AMBER, 70); f.text("a speed test for phones", 540, 430, 50, WHITE, 800, a=cl((k - .1) / .12))
    return f.over(im, .3)
def same(f, t, d):
    im = f.clip(1789, 1, t, cx=.5, zoom=(1.1, 1.25), d=d) * .8; f.layer(); k = at(f, 6, 2)
    for i, x in enumerate((300, 780)):
        q = at(f, 6, 3 + i * 4)
        if q > 0: f.card(x - 190, 420, x + 190, 620, cl(q / .1), line=CYAN); f.text("SCORE", x, 475, 40, GREY, 800, a=cl(q / .1), shade=False); D(f).rounded_rectangle((x - 140, 535, x - 140 + 280 * eo(q / .4), 575), 18, fill=CYAN + (int(255 * cl(q / .1)),))
    f.text("SAME PHONE", 540, 300, 80, WHITE, 900, a=cl((k + .1) / .12))
    return f.over(im, .4)
def update(f, t, d):
    im = f.clip(41166, 8, t, cx=.45, zoom=(1.2, 1.35), d=d) * .7; f.layer(); k = at(f, 7, 3)
    f.card(110, 280, 970, 560, cl((k + .2) / .12)); f.text("Software update", 540, 360, 56, GREY, 700, a=cl((k + .2) / .12), shade=False); f.text("iOS 10.2.1", 540, 450, 96, WHITE, 900, a=cl(at(f, 7, 4) / .12), shade=False)
    return f.over(im, .3)
def slower(f, t, d):
    im = f.clip(21841, 30, t, cx=.55, zoom=(1.1, 1.25), d=d); f.layer(); spinner(f, 540, 330, 90, t, 1.)
    if at(f, 7, 22) > 0: tag(f, "SLOWER", 540, 500, at(f, 7, 22), RED, 70)
    return f.over(im, .3)
def slowing(f, t, d):
    im = f.clip(21840, 20, t, cx=.5, zoom=(1.1, 1.25), d=d); f.layer()
    if at(f, 9, 8) > 0: tag(f, "SLOWING", 540, 320, at(f, 9, 8), RED, 74)
    if at(f, 9, 12) > 0: tag(f, "phones with older batteries", 540, 470, at(f, 9, 12), WHITE, 48)
    return f.over(im, .3)
def never(f, t, d):
    im = f.clip(47687, 4, t, cx=.5, zoom=(1.15, 1.3), d=d) * .7; f.layer()
    quote(f, ["“we have never — and", "would never — do", "anything to intentionally", "shorten the life of", "any Apple product”"], "Apple, 28 Dec 2017", 300, cl((at(f, 17, 6) + .1) / .12), WHITE, 56)
    return f.over(im, .3)
def look(f, t, d):
    im = f.clip(51124, 4, t, cx=.5, zoom=(1.15, 1.3), d=d); f.layer(); tag(f, "GO AND LOOK", 540, 330, at(f, 18, 10) + .05, AMBER, 74); return f.over(im, .3)
def yourself(f, t, d):
    im = f.clip(4701, 9, t, cx=.55, zoom=(1.05, 1.15), d=d, cy=.35); return im


F.shots = [(0, hook), (T(1), year, "glitch"), (T(1, 11), apps), (T(1, 14), keys, "flash"), (T(2), newone, "dip"), (T(3), reddit, "glitch"), (T(3, 7), swap, "flash"), (T(4), why, "dip"),
    (T(5), poole, "glitch"), (T(5, 8), app, "flash"), (T(5, 16), scores), (T(6), same, "dip"), (T(6, 9), hill1, "flash"), (T(7), update, "glitch"), (T(7, 12), hill2, "flash"), (T(7, 21), slower, "glitch"), (T(8), tooabrupt, "flash"), (T(9), admit, "glitch"), (T(9, 6), slowing, "flash"),
    (T(10), wear, "dip"), (T(10, 9), hard, "flash"), (T(10, 21), shutoff), (T(11), gears, "glitch"), (T(11, 14), eighty, "flash"), (T(12), untold, "dip"), (T(12, 8), dying),
    (T(13), anger, "glitch"), (T(13, 7), letter, "flash"), (T(14), prices, "glitch"), (T(14, 15), health, "flash"), (T(15), france, "glitch"), (T(15, 10), euros),
    (T(16), usa, "flash"), (T(16, 16), states, "glitch"), (T(17), denies, "dip"), (T(17, 6), never, "flash"), (T(18), today, "flash"), (T(18, 10), look, "flash"), (T(19), yourself, "dip"), (T(19, 3), ask, "glitch")]
S = lambda l, i, n, v=.6, dt=0.: (max(0, wt(l, i) + dt), n, v)
CUT = {"glitch": ("digital/digital-glitch-clear", .5), "flash": ("whooshes/whoosh-fast-medium", .55), "dip": ("whooshes/whoosh-slow-soft", .5)}
F.sfx = [(max(0, q[0] - .04),) + CUT[q[2]] if len(q) > 2 else (q[0] - .05, "swishes-and-zips/swish-soft", .35) for q in F.shots[1:]] + [
    (0, "booms-and-bass/bass-sub-drop-medium", .7), S(0, 8, "impacts/impact-deep-hard", .8), S(0, 11, "cinematic-hits/cinematic-slam-big", .5), S(1, 1, "impacts/impact-medium-firm", .5), S(1, 4, "pops/pop-medium-in", .5), S(1, 15, "notifications/notification-error-soft", .4, .3),
    S(2, 7, "pops/pop-medium-in", .5), S(3, 2, "interface/click-button-firm", .5), S(3, 10, "interface/click-toggle-on-firm", .6, .35), S(3, 18, "digital/digital-power-up", .5), S(4, 0, "booms-and-bass/boom-hit-soft", .5), S(5, 4, "pops/pop-medium-in", .5), S(5, 10, "pops/pop-medium-in", .5),
    *[(wt(5, 17) + i * .12, "pops/pop-small-in", .25) for i in range(8)], S(6, 9, "data/data-bar-grow", .5), S(7, 4, "pops/pop-medium-in", .5), S(7, 13, "impacts/impact-heavy-firm", .7), S(7, 16, "notifications/notification-error-soft", .5), S(9, 5, "cinematic-hits/cinematic-slam-big", .7),
    S(10, 4, "data/data-progress-short", .4), S(10, 13, "pops/pop-medium-in", .5), S(10, 26, "digital/digital-power-down", .7) if False else S(10, 26, "booms-and-bass/bass-sub-drop-short", .8), S(11, 5, "mechanical/mechanical-shutter-light", .5), S(11, 17, "data/data-countup-short", .5),
    S(12, 5, "interface/click-rocker-firm", .7, .15), S(12, 7, "interface/click-rocker-firm", .7, .15), S(12, 17, "digital/digital-power-up", .4), S(13, 4, "pops/pop-medium-in", .5), S(14, 12, "interface/click-rocker-firm", .5), S(14, 13, "money/money-register", .7), S(14, 19, "notifications/notification-success-clear", .45),
    S(15, 2, "cinematic-hits/cinematic-drum-big", .6), S(15, 10, "money/money-register", .6), S(16, 8, "impacts/impact-deep-hard", .6), S(16, 17, "impacts/impact-deep-hard", .6), S(17, 4, "impacts/impact-medium-firm", .4), S(18, 10, "pops/pop-medium-in", .5),
    S(19, 8, "risers-and-fallers/riser-2s-soft", .4), (F.TOTAL - 1.3, "booms-and-bass/boom-drop-soft", .7)]
F.hush = [(wt(4, 0) - .1, wt(5, 0) - .1), (wt(10, 26) - .1, wt(11, 0)), (wt(12, 0) - .2, wt(12, 8)), (wt(19, 0) - .1, wt(19, 8))]
if __name__ == "__main__": F.main()
