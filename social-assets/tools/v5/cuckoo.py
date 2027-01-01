"""The 75-cent error that caught a KGB hacker (Cliff Stoll, Berkeley 1986-1990). Facts: FACTS.md. Real clips: Mixkit free licence.
Maps, screens, counters and cards are drawn graphics, not screenshots or documents. No stock person is shown while a real person is named."""
import math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reel import *
F = Film("tl_cuckoo.js", []); wt = F.wt
GREEN, GREY, PAPER = (110, 255, 140), (150, 160, 176), (236, 232, 214)
PHOS = (120, 255, 150)


def ix(l, s, n=0):
    """index of the n-th word in line l that starts with s"""
    ws = [w[0] for w in F.WORDS if w[3] == l]; hits = [i for i, w in enumerate(ws) if w.lower().strip(".,?!'\"").startswith(s.lower())]
    return hits[n]
def ex(l, s):
    ws = [w[0].strip(".,?!") for w in F.WORDS if w[3] == l]; return ws.index(s)
def w(l, s, n=0): return wt(l, ix(l, s, n))
def T(l, s=None, n=0): return (w(l, s, n) if s else wt(l, 0)) - .06
def at(f, l, s, n=0): return f.now - w(l, s, n)
def D(f): return ImageDraw.Draw(f.L, "RGBA")
def tag(f, s, x, y, k, col=WHITE, sz=46, line=None):
    if k <= 0: return
    wd = font(sz, 800).getlength(s) / 2 + 34; h = sz * .95; q = .7 + .3 * back(cl(k / .22)); f.card(x - wd * q, y - h * q, x + wd * q, y + h * q, cl(k / .1), line=line or col); f.text(s, x, y, sz * q, col, a=cl(k / .1), shade=False)
def big(f, s, x, y, sz, k, col=WHITE, wgt=900):
    if k > -.02: f.text(s, x, y, sz, col, wgt, scale=.75 + .25 * back((k + .02) / .22), a=cl((k + .02) / .1))
def quote(f, lines, who, y=330, a=1., sz=62):
    n = len(lines); h = n * sz * 1.22 + 150; f.card(80, y, 1000, y + h, a, line=AMBER); D(f).rectangle((80, y, 92, y + h), fill=AMBER + (int(255 * a),))
    for i, s in enumerate(lines): f.text(s, 140, y + 70 + i * sz * 1.22, sz, WHITE, 700, "l", a=a, shade=False)
    f.text(who, 140, y + h - 55, 36, GREY, 700, "l", a=a, shade=False)
def blur(im, r=10, v=.45): return cv2.GaussianBlur(im, (0, 0), r) * v


def crt(f, lines, x0=110, y0=300, x1=970, y1=900, a=1., cursor=True, sz=46, title=None):
    """a green terminal screen drawn as a graphic, lines = [(text, fraction shown 0-1, colour)]"""
    if a <= 0: return
    t = Image.new("RGBA", f.L.size, (0, 0, 0, 0)); d = ImageDraw.Draw(t); d.rounded_rectangle((x0, y0, x1, y1), 40, fill=(4, 16, 8, int(238 * a)), outline=(60, 120, 70, int(255 * a)), width=5)
    for yy in range(y0 + 8, y1 - 8, 6): d.line((x0 + 20, yy, x1 - 20, yy), fill=(0, 0, 0, int(60 * a)))
    f.L.alpha_composite(t)
    yy = y0 + 60
    if title: f.text(title, (x0 + x1) / 2, yy, 34, (70, 160, 90), 700, a=a, shade=False, fam="DejaVu Sans Mono"); yy += 70
    last = None
    for s, k, col in lines:
        n = int(len(s) * cl(k));
        if k <= 0: break
        f.text(s[:n], x0 + 50, yy, sz, col or PHOS, 700, "l", a=a, shade=False, fam="DejaVu Sans Mono"); last = (s[:n], yy); yy += sz * 1.35
    if cursor and last and int(f.now * 3) % 2: f.text("█", x0 + 50 + font(sz, 700, "DejaVu Sans Mono").getlength(last[0]) + 6, last[1], sz, PHOS, 700, "l", a=a, shade=False, fam="DejaVu Sans Mono")


def counter(f, v, x, y, sz, col=WHITE, pre="", post=""): f.text(f"{pre}{v}{post}", x, y, sz, col, 900)


# ---- maps: Natural Earth 1:110m country outlines (public domain), today's borders, so no country is named from its shape
import json as _json
NE = _json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "ne_countries.json")))
class Map:
    def __init__(m, lon0, lon1, lat0, lat1, x0, y0, x1):
        m.lon0, m.lat1, m.x0, m.y0 = lon0, lat1, x0, y0; m.k = (x1 - x0) / (lon1 - lon0); m.lon1, m.lat0 = lon1, lat0
    def p(m, lon, lat): return (m.x0 + (lon - m.lon0) * m.k, m.y0 + (m.lat1 - lat) * m.k * 1.25)
    def draw(m, f, a=1., hi=(), col=(34, 52, 68), hicol=(44, 86, 110)):
        d = D(f)
        for name, polys in NE.items():
            for ring in polys:
                if not any(m.lon0 - 20 < x < m.lon1 + 20 and m.lat0 - 15 < y < m.lat1 + 15 for x, y in ring): continue
                P = [m.p(x, y) for x, y in ring]; c = hicol if name in hi else col
                d.polygon(P, fill=c + (int(235 * a),)); d.line(P + [P[0]], fill=(120, 190, 220, int(120 * a)), width=2)
BERKELEY, PENTAGON, MCLEAN, BREMEN, HANOVER = (-122.27, 37.87), (-77.06, 38.87), (-77.18, 38.93), (8.8, 53.08), (9.73, 52.37)
# ---- old simplified outlines (kept for reference, unused)
US = [(0.02, .32), (.06, .2), (.12, .12), (.3, .1), (.5, .14), (.62, .12), (.72, .16), (.86, .08), (.98, .14), (.92, .3), (.88, .44), (.8, .56), (.86, .72), (.8, .8), (.72, .64), (.56, .74), (.44, .84), (.36, .7), (.22, .68), (.1, .58), (.04, .46)]
EU = [(.1, .6), (.18, .4), (.3, .34), (.34, .18), (.46, .1), (.6, .14), (.58, .3), (.72, .28), (.9, .36), (.86, .6), (.7, .7), (.56, .9), (.44, .76), (.3, .84), (.2, .74)]
def shape(f, pts, x0, y0, wd, ht, a=1., col=(40, 70, 90), line=CYAN):
    P = [(x0 + u * wd, y0 + v * ht) for u, v in pts]; D(f).polygon(P, fill=col + (int(200 * a),)); D(f).line(P + [P[0]], fill=line + (int(150 * a),), width=4)
def dot(f, x, y, r, col, a=1.): D(f).ellipse((x - r, y - r, x + r, y + r), fill=tuple(col) + (int(255 * a),))
def ring(f, x, y, r, col, a=1., wd=5): D(f).ellipse((x - r, y - r, x + r, y + r), outline=tuple(col) + (int(255 * a),), width=wd)
def arc(f, p, q, k, col=AMBER, lift=.35, wd=9):
    if k <= 0: return
    n = 60; pts = []
    for i in range(int(n * cl(k)) + 1):
        u = i / n; x = p[0] + (q[0] - p[0]) * u; y = p[1] + (q[1] - p[1]) * u - math.sin(u * math.pi) * lift * abs(q[0] - p[0]); pts.append((x, y))
    if len(pts) > 1: D(f).line(pts, fill=tuple(col) + (255,), width=wd)
    dot(f, pts[-1][0], pts[-1][1], wd * 1.3, col)


# ================= shots
def hook(f, t, d):
    im = f.clip(47017, 2.2, t, cx=.5, zoom=(1.3, 1.45), d=d, speed=.8) * .92; f.layer(); k = at(f, 0, "75")
    if k > -.05:
        sh = 14 * math.exp(-max(0, k) * 8) * math.sin(k * 60); im = np.roll(im, int(sh), 0)
        big(f, "$0.75", 540, 520, 250, k, RED)
    if k < 0: tag(f, "A COMPUTER BILL", 540, 330, f.now + .3, WHITE, 60)
    return f.over(im, .5)
def kgb(f, t, d):
    im = f.clip(100869, 1.5, t, cx=.5, zoom=(1.15, 1.3), d=d) * 1.05; f.layer(); k = at(f, 0, "KGB")
    if at(f, 0, "spy") > 0: tag(f, "A SPY", 540, 300, at(f, 0, "spy"), WHITE, 64)
    if k > -.02: big(f, "KGB", 540, 520, 240, k, RED); im = im * (1 - .25 * math.exp(-max(0, k) * 5))
    return f.over(im, .6)
def year(f, t, d):
    im = f.clip(100871, .4, t, cx=.5, zoom=(1.1, 1.22), d=d) * 1.0; f.layer(); k = at(f, 1, "Aug")
    big(f, "AUGUST 1986", 540, 300, 110, k + .1)
    if at(f, 1, "Berk") > 0: tag(f, "BERKELEY, CALIFORNIA", 540, 450, at(f, 1, "Berk"), AMBER, 52)
    return f.over(im, .4)
def stoll(f, t, d):
    im = f.clip(2649, 2, t, cx=.55, zoom=(1.05, 1.2), d=d) * 1.0; f.layer(); k = at(f, 1, "Cliff")
    if k > -.05: tag(f, "CLIFF STOLL", 540, 300, k + .05, AMBER, 76); f.text("astronomer", 540, 420, 56, WHITE, 800, a=cl(at(f, 1, "astro") / .12))
    return f.over(im, .3)
def tapes(f, t, d):
    im = f.clip(47234, 1, t, cx=.5, zoom=(1.15, 1.3), d=d) * .95; f.layer(); k = at(f, 1, "comput")
    if k > -.1: tag(f, "THE LAB'S COMPUTERS", 540, 300, k + .1, CYAN, 58)
    return f.over(im, .4)
def bill(f, t, d):
    im = blur(f.clip(47234, 3, t, cx=.5, zoom=(1.3, 1.4), d=d), 12, .4); f.layer(); k = at(f, 2, "cost")
    a = cl((at(f, 2, "Back") + .1) / .15); f.card(130, 280, 950, 1000, a, line=CYAN)
    f.text("COMPUTER TIME", 540, 350, 52, CYAN, 900, a=a, shade=False)
    rows = [("user 01", "$41.20"), ("user 02", "$7.55"), ("user 03", "$112.90"), ("user 04", "$3.10"), ("user 05", "$26.00")]
    for i, (u, p) in enumerate(rows):
        q = cl((at(f, 2, "using") - i * .45) / .2)
        f.text(u, 190, 470 + i * 100, 50, WHITE, 700, "l", a=q, shade=False, fam="DejaVu Sans Mono"); f.text(p, 890, 470 + i * 100, 50, AMBER, 800, "r", a=q, shade=False, fam="DejaVu Sans Mono")
    return f.over(im, .3)
def match(f, t, d):
    im = blur(f.clip(48532, 1, t, cx=.5, zoom=(1.2, 1.3), d=d), 10, .45); f.layer()
    for i, (x, lab, v) in enumerate(((300, "PROGRAM A", "$2,387.40"), (780, "PROGRAM B", "$2,386.65"))):
        q = at(f, 3, "Two") - i * .25
        if q > -.05: a = cl((q + .05) / .12); f.card(x - 215, 330, x + 215, 640, a, line=CYAN); f.text(lab, x, 400, 44, CYAN, 900, a=a, shade=False); f.text(v, x, 540, 62, WHITE, 800, a=a, shade=False, fam="DejaVu Sans Mono")
    k = at(f, 3, "match")
    if k > 0: big(f, "≠", 540, 485, 150, k, RED)
    j = at(f, 3, "75")
    if j > -.05: big(f, "−$0.75", 540, 820, 170, j, RED)
    return f.over(im, .4)
def quote1000(f, t, d):
    im = f.clip(31100, 1, t, cx=.5, zoom=(1.1, 1.25), d=d) * .55; f.layer(); k = at(f, 4, "If") + .1
    quote(f, ["“If it had been", "$1,000 off, I wouldn't", "have thought anything", "of it.”"], "Cliff Stoll, to the AP, 1989", 300, cl(k / .12), 64)
    return f.over(im, .3)
def nine(f, t, d):
    im = f.clip(28900, 2, t, cx=.55, zoom=(1.2, 1.35), d=d) * .5; f.layer(); k = at(f, 5, "nine")
    cx, cy, r = 540, 560, 230; D(f).ellipse((cx - r, cy - r, cx + r, cy + r), fill=(8, 12, 18, 220), outline=(255, 255, 255, 90), width=6)
    m0 = at(f, 5, "missing"); s = cl(m0 / (w(5, "nine") - w(5, "missing") + .5)) * 9 if m0 > 0 else 0
    if s > 0: D(f).arc((cx - r, cy - r, cx + r, cy + r), -90, -90 + 360 * s / 9, fill=AMBER + (255,), width=22)
    f.text(f"{int(s)} s", cx, cy, 160, WHITE, 900, shade=False)
    if at(f, 5, "some") > 0: tag(f, "UNKNOWN USER", 540, 940, at(f, 5, "some"), RED, 58)
    if at(f, 5, "dug") > -.1: f.text("HE DUG IN", 540, 250, 64, WHITE, 900, a=cl((at(f, 5, "dug") + .1) / .12))
    return f.over(im, .3)
def someone(f, t, d):
    im = f.clip(41266, 12, t, cx=.5, zoom=(1.1, 1.25), d=d) * .85; f.layer(); k = at(f, 5, "some")
    if k > -.05: tag(f, "UNKNOWN USER", 540, 300, k + .05, RED, 66)
    if at(f, 5, "right") > 0: f.text("no right to be there", 540, 440, 52, WHITE, 800, a=cl(at(f, 5, "right") / .12))
    return f.over(im, .4)
def prank(f, t, d):
    im = f.clip(100871, 3.2, t, cx=.5, zoom=(1.15, 1.3), d=d); f.layer(); k = at(f, 6, "kid")
    if k > 0: tag(f, "JUST A KID?", 540, 310, k, WHITE, 70)
    if at(f, 6, "prank") > 0: f.text("a prank", 540, 450, 56, AMBER, 800, a=cl(at(f, 6, "prank") / .12))
    return f.over(im, .4)
def typed(f, t, d):
    im = blur(f.clip(41268, 2, t, cx=.5, zoom=(1.1, 1.2), d=d), 6, .5); f.layer(); k = at(f, 7, "see")
    crt(f, [("login: ", cl((k + .3) / .3), None), ("password: ******", cl((k - .2) / .5), None), ("> ls", cl((k - .7) / .2), None)], a=cl((k + .3) / .12), title="WHAT DID THEY TYPE?")
    return f.over(im, .5)
def printers(f, t, d):
    im = f.clip(25260, 1, t, cx=.5, zoom=(1.15, 1.35), d=d) * .9; f.layer(); k = at(f, 7, "50")
    if at(f, 7, "Friday") > -.1: tag(f, "ONE FRIDAY NIGHT", 540, 290, at(f, 7, "Friday") + .1, AMBER, 56)
    if k > -.05: f.text(f"{int(50 * eo((k + .05) / .9))}", 540, 520, 230, WHITE, 900); f.text("BORROWED PRINTERS", 540, 700, 62, WHITE, 900, a=cl(k / .2))
    return f.over(im, .4)
def lines_in(f, t, d):
    im = blur(f.clip(25260, 4, t, cx=.5, zoom=(1.3, 1.4), d=d), 12, .35); f.layer(); k = at(f, 7, "hook")
    # incoming phone lines on the left, one printer box each on the right
    for i in range(10):
        y = 330 + i * 80; q = cl((k - i * .06) / .25) if k > 0 else 0
        D(f).line((110, y, 110 + 520 * eo(q), y), fill=CYAN + (int(220 * cl(q / .1)),), width=6)
        if q > .95: D(f).rounded_rectangle((650, y - 28, 900, y + 28), 10, fill=(236, 232, 214, 240)); f.text("PRINTER", 775, y, 30, INK, 900, shade=False)
    f.text("EVERY LINE COMING IN", 540, 250, 60, WHITE, 900, a=cl((at(f, 7, "every") + .1) / .12))
    return f.over(im, .4)
def floor(f, t, d):
    im = f.clip(28900, 6, t, cx=.5, zoom=(1.1, 1.25), d=d) * .9; f.layer(); k = at(f, 8, "slept")
    if k > -.05: tag(f, "HE SLEPT AT THE LAB", 540, 300, k + .05, WHITE, 60)
    return f.over(im, .5)
def caught(f, t, d):
    im = f.clip(10396, 2, t, cx=.5, zoom=(1.1, 1.25), d=d, speed=1.2) * 1.0; f.layer(); k = at(f, 9, "caught")
    if k > -.05: tag(f, "EVERY KEY, ON PAPER", 540, 300, k + .05, AMBER, 60)
    return f.over(im, .3)
def root(f, t, d):
    im = blur(f.clip(41266, 3, t, cx=.5, zoom=(1.15, 1.3), d=d), 5, .55); f.layer(); k = at(f, 9, "hole"); j = at(f, 9, "boss")
    crt(f, [("$ mail bug", cl((k + .1) / .4), RED), ("$ become superuser", cl((j + .5) / .5), None), ("# access: ALL", cl((j - .1) / .3), AMBER)], a=cl((at(f, 9, "intruder") + .1) / .12), title="THE INTRUDER")
    if j > .2: tag(f, "BOSS OF THE COMPUTER", 540, 1020, j - .2, AMBER, 56)
    return f.over(im, .5)
def usmap(f, t, d):
    im = blur(f.clip(2453, 3, t, cx=.5, zoom=(1.2, 1.3), d=d), 14, .3); f.layer(); a = cl((at(f, 10, "From") + .1) / .15)
    M = Map(-126, -65, 23, 50, 70, 420, 1010); M.draw(f, a, ("United States of America",))
    lab = M.p(*BERKELEY); dot(f, *lab, 16, AMBER, a); f.text("THE LAB", lab[0] + 20, lab[1] + 60, 34, AMBER, 800, "l", a=a)
    q = at(f, 10, "Pent"); pg = M.p(*PENTAGON)
    if q > 0: arc(f, lab, pg, q / .45, RED, .25, 7); tag(f, "PENTAGON", pg[0] - 90, pg[1] - 80, q - .35, WHITE, 38)
    for i, (s_, key) in enumerate((("MILITARY BASES", "bases"), ("DEFENCE FIRMS", "firms"))):
        q = at(f, 10, key)
        if q > 0: tag(f, s_, 540, 900 + i * 110, q, RED if i == 0 else AMBER, 50)
    f.text("FROM THE LAB, HE WENT AFTER", 540, 300, 52, WHITE, 900, a=a)
    return f.over(im, .4)
def tally(f, t, d):
    im = blur(f.clip(2453, 6, t, cx=.5, zoom=(1.3, 1.4), d=d), 14, .28); f.layer(); k = at(f, 10, "450"); j = at(f, 10, "40")
    R = np.random.RandomState(4); n = int(450 * eo((k + .05) / 1.)) if k > -.05 else 0; inn = R.choice(450, 40, replace=False)
    for i in range(n):
        x = 110 + (i % 25) * 35.5; y = 480 + (i // 25) * 35.5; red = j > 0 and i in inn and cl((j - (list(inn).index(i)) * .015) / .1) > .5
        D(f).rounded_rectangle((x, y, x + 26, y + 26), 5, fill=(RED + (255,)) if red else (200, 210, 225, 170))
    if k > -.05: f.text(f"{n}", 540, 340, 150, WHITE, 900); f.text("COMPUTERS TRIED", 540, 445, 44, GREY, 800, shade=False)
    if j > 0: tag(f, "MORE THAN 40 BROKEN INTO", 540, 1180, j, RED, 50)
    return f.over(im, .3)
def words(f, t, d):
    im = blur(f.clip(41266, 8, t, cx=.5, zoom=(1.2, 1.3), d=d), 5, .5); f.layer(); k = at(f, 10, "search")
    crt(f, [("search: ", cl((k + .1) / .2), None)], a=1., y0=260, y1=520, title="THE INTRUDER SEARCHED FOR")
    if k < 0: tag(f, "MORE THAN 40 BROKEN INTO", 540, 700, 1., RED, 50)
    for i, (s, key, c) in enumerate((("NUCLEAR", "Nuclear", RED), ("SDI", "S", AMBER), ("NORAD", "NORAD", WHITE))):
        q = f.now - wt(10, ex(10, key))
        if q > -.02: big(f, s, 540, 680 + i * 190, 150, q, c)
    return f.over(im, .5)
def nokid(f, t, d):
    im = f.clip(100869, 6, t, cx=.55, zoom=(1.3, 1.45), d=d) * .9; f.layer(); k = at(f, 11, "kid")
    if k > -.05: big(f, "NO KID.", 540, 420, 180, k + .05, WHITE)
    return f.over(im, .5)
def fbi(f, t, d):
    im = f.clip(100893, 2, t, cx=.5, zoom=(1.05, 1.2), d=d, cy=.5) * 1.0; f.layer(); k = at(f, 12, "FBI"); j = at(f, 12, "interest")
    if k > -.05: tag(f, "CALLING THE FBI", 540, 300, k + .05, WHITE, 60)
    if j > 0: big(f, "NOT INTERESTED", 540, 470, 96, j, RED)
    return f.over(im, .4)
def nomoney(f, t, d):
    im = f.clip(100880, 3, t, cx=.5, zoom=(1.15, 1.3), d=d) * .9; f.layer()
    for i, (s, key) in enumerate((("NO BIG MONEY LOST", "money"), ("NO SECRETS TAKEN", "secret"))):
        q = at(f, 12, key)
        if q > 0: tag(f, s, 540, 300 + i * 150, q, AMBER if i else WHITE, 58)
    return f.over(im, .4)
def months(f, t, d):
    im = f.clip(48532, 2, t, cx=.5, zoom=(1.15, 1.35), d=d) * .9; f.layer(); k = at(f, 13, "months")
    if at(f, 13, "watch") > -.1: tag(f, "HE KEPT WATCHING", 540, 300, at(f, 13, "watch") + .1, WHITE, 60)
    if k > 0:
        m = ["SEP", "OCT", "NOV", "DEC", "JAN"]; i = min(4, int(k / .25)); big(f, m[i], 540, 520, 200, (k - i * .25), AMBER)
    return f.over(im, .4)
def beeper(f, t, d):
    im = f.clip(28900, 10, t, cx=.5, zoom=(1.2, 1.3), d=d) * .85; f.layer(); k = at(f, 13, "beep")
    if k > -.05:
        a = cl((k + .05) / .1); f.card(300, 330, 780, 560, a, col=(30, 34, 40), line=GREY); D(f).rounded_rectangle((350, 380, 730, 470), 10, fill=(70, 110, 70, int(255 * a)))
        on = int(t * 5) % 2 and at(f, 13, "logged") > -.6; f.text("BEEP BEEP" if on else "", 540, 425, 56, INK, 900, a=a, shade=False); f.text("pager", 540, 520, 34, GREY, 700, a=a, shade=False)
    if at(f, 13, "logged") > 0: tag(f, "THE HACKER IS ON", 540, 700, at(f, 13, "logged"), RED, 56)
    return f.over(im, .4)
def trail(f, t, d):
    im = blur(f.clip(2648, 3, t, cx=.55, zoom=(1.1, 1.2), d=d), 12, .35); f.layer(); k = at(f, 14, "trail")
    M = Map(-128, 22, 22, 64, 40, 470, 1040); M.draw(f, 1.)
    us, dc, ger = M.p(*BERKELEY), M.p(*MCLEAN), M.p(*BREMEN)
    dot(f, *us, 14, AMBER); f.text("BERKELEY", us[0] - 10, us[1] + 50, 32, AMBER, 800, "l")
    arc(f, us, dc, (at(f, 14, "phone") + .2) / .5, AMBER, .12, 8)
    if at(f, 14, "phone") > 0: tag(f, "PHONE NETWORK", 330, 880, at(f, 14, "phone"), WHITE, 36)
    arc(f, dc, ger, (at(f, 14, "ocean") + .1) / .6, AMBER, .35, 8)
    if at(f, 14, "ocean") > .2: tag(f, "ACROSS THE OCEAN", 640, 400, at(f, 14, "ocean") - .2, WHITE, 40)
    if at(f, 14, "Germ") > 0: ring(f, *ger, 30 + 60 * (1 - eo(at(f, 14, "Germ") / .4)), RED, 1., 6); tag(f, "WEST GERMANY", 820, 800, at(f, 14, "Germ"), RED, 42)
    f.text("HE FOLLOWED THE TRAIL", 540, 280, 56, WHITE, 900, a=cl((k + .1) / .12))
    return f.over(im, .4)
def lost(f, t, d):
    im = blur(f.clip(2648, 7, t, cx=.5, zoom=(1.2, 1.3), d=d), 6, .45); f.layer(); k = at(f, 14, "never")
    f.card(150, 420, 930, 520, 1.); q = cl(1 - (k + .2) / 1.2) if k > -.2 else 1; D(f).rounded_rectangle((170, 440, 170 + 740 * q, 500), 14, fill=(AMBER if q > .3 else RED) + (255,))
    f.text("TIME TO TRACE", 540, 360, 50, WHITE, 900)
    if at(f, 14, "found") > 0: big(f, "GONE", 540, 700, 180, at(f, 14, "found"), RED)
    return f.over(im, .4)
def bait(f, t, d):
    im = f.clip(100886, 2, t, cx=.5, zoom=(1.1, 1.25), d=d) * 1.0; f.layer(); k = at(f, 15, "bait")
    if k > -.05: big(f, "BAIT", 540, 330, 190, k + .05, AMBER)
    if at(f, 15, "Fake") > 0: tag(f, "FAKE FILES", 540, 520, at(f, 15, "Fake"), WHITE, 60)
    return f.over(im, .4)
def sdinet(f, t, d):
    im = blur(f.clip(100886, 6, t, cx=.5, zoom=(1.3, 1.4), d=d), 8, .4); f.layer(); k = at(f, 15, "Star")
    a = cl((k + .1) / .12); f.card(110, 300, 970, 980, a, line=AMBER)
    f.text("SDInet", 540, 390, 96, AMBER, 900, a=a, shade=False); f.text("a made-up Star Wars defence project", 540, 480, 38, GREY, 700, a=a, shade=False)
    for i, s in enumerate(("file 001 · contracts", "file 002 · staff lists", "file 003 · budgets", "file 004 · ...")):
        q = cl((f.now - wt(15, ex(15, "S")) - .2 - i * .25) / .15); f.text(s, 180, 590 + i * 70, 44, WHITE, 700, "l", a=q * a, shade=False, fam="DejaVu Sans Mono")
    j = at(f, 15, "secret")
    if j > 0: f.card(160, 860, 920, 950, cl(j / .1), line=RED); f.text("secretary: does not exist", 540, 905, 42, RED, 800, a=cl(j / .1), shade=False)
    return f.over(im, .3)
def hours(f, t, d):
    im = blur(f.clip(41268, 6, t, cx=.5, zoom=(1.15, 1.3), d=d), 5, .5); f.layer(); k = at(f, 16, "bit")
    if k > -.05: tag(f, "THE HACKER BIT", 540, 280, k + .05, RED, 60)
    j = at(f, 16, "two"); s = int(7200 * eo(j / 2.4)) if j > 0 else 0
    crt(f, [(f"file 00{i + 1} ... reading", cl((k - .3 - i * .5) / .3), None) for i in range(4)], y0=380, y1=820, a=cl(k / .12), cursor=True)
    if j > 0: f.text(f"{s // 3600}:{s // 60 % 60:02d}:{s % 60:02d}", 540, 960, 150, AMBER, 900)
    return f.over(im, .5)
def hanover(f, t, d):
    im = f.clip(6754, 2, t, cx=.5, zoom=(1.1, 1.25), d=d) * .8; f.layer(); k = at(f, 16, "Germ")
    j = at(f, 16, "Han"); c = at(f, 16, "trace")
    if c > -.1:
        M = Map(-2, 20, 44, 58, 90, 380, 990); M.draw(f, cl((c + .1) / .15) * .92); p = M.p(*HANOVER)
        if j > -.05: ring(f, *p, 30 + 110 * (1 - eo((j + .05) / .4)), RED, cl((j + .05) / .1), 8); dot(f, *p, 20, RED); big(f, "HANOVER", 540, 1060, 110, j + .05, WHITE)
        if at(f, 16, "home") > 0: tag(f, "A HOME", p[0], p[1] - 90, at(f, 16, "home"), AMBER, 48)
    if k > -.05: tag(f, "WEST GERMAN PHONE COMPANY", 540, 290, k + .05, WHITE, 46)
    return f.over(im, .5)
def letter(f, t, d):
    im = f.clip(31137, 3, t, cx=.35, zoom=(1.05, 1.2), d=d) * 1.0; f.layer(); k = at(f, 17, "letter")
    if at(f, 17, "strange") > -.1: f.text("THEN THE STRANGEST PART", 540, 280, 60, WHITE, 900, a=cl((at(f, 17, "strange") + .1) / .12))
    if k > 0: tag(f, "A LETTER", 540, 420, k, AMBER, 66)
    if at(f, 17, "asking") > 0: tag(f, "asking for more SDInet files", 540, 560, at(f, 17, "asking"), WHITE, 44)
    return f.over(im, .4)
def asking(f, t, d):
    im = f.clip(13779, .3, t, cx=.5, zoom=(1.05, 1.15), d=d, speed=.7) * .7; f.layer(); k = at(f, 17, "asking")
    if k > -.05: tag(f, "asking for more", 540, 300, k + .05, WHITE, 52); big(f, "SDInet FILES", 540, 440, 110, k - .3, AMBER)
    return f.over(im, .3)
def sentence(f, t, d):
    im = f.clip(47234, 9, t, cx=.5, zoom=(1.25, 1.4), d=d) * .45; f.layer(); j = at(f, 19, "20")
    big(f, "20 MONTHS", 540, 330, 130, j + .05, WHITE); f.text("suspended", 540, 450, 64, AMBER, 800, a=cl(at(f, 19, "susp") / .12))
    if at(f, 19, "prison") > 0: big(f, "NO PRISON", 540, 640, 120, at(f, 19, "prison"), RED)
    return f.over(im, .4)
def others(f, t, d):
    im = f.clip(100869, 4, t, cx=.5, zoom=(1.35, 1.2), d=d) * .9; f.layer(); k = at(f, 17, "only")
    if k > -.1: big(f, "NOT THE ONLY", 540, 360, 110, k + .1, WHITE); big(f, "ONE READING", 540, 490, 110, k - .1, RED)
    return f.over(im, .5)
def arrest(f, t, d):
    im = f.clip(6754, 7, t, cx=.6, zoom=(1.2, 1.35), d=d) * .7; f.layer(); k = at(f, 18, "March")
    big(f, "MARCH 1989", 540, 290, 110, k + .1)
    if at(f, 18, "arrest") > 0: tag(f, "ARRESTED", 540, 440, at(f, 18, "arrest"), RED, 70)
    j = at(f, 18, "Markus")
    if j > -.05: big(f, "MARKUS HESS", 540, 620, 110, j + .05, AMBER); f.text("and two others", 540, 730, 50, WHITE, 800, a=cl(at(f, 18, "two") / .12))
    return f.over(im, .4)
def paid(f, t, d):
    im = f.clip(46980, 1, t, cx=.5, zoom=(1.05, 1.2), d=d) * .75; f.layer(); k = at(f, 18, "KGB"); j = at(f, 18, "$54")
    if k > -.05: tag(f, "SOLD TO THE KGB", 540, 300, k + .05, RED, 64)
    if j > -.05: f.text(f"${int(54000 * eo((j + .05) / .7)):,}", 540, 520, 180, WHITE, 900); f.text("about", 540, 390, 44, GREY, 800, a=cl(j / .1))
    return f.over(im, .4)
def guilty(f, t, d):
    im = f.clip(48532, 6, t, cx=.5, zoom=(1.3, 1.45), d=d) * .5; f.layer()
    big(f, "1990", 540, 280, 120, at(f, 18 + 1, "1990") + .1)
    if at(f, 19, "guilty") > 0: tag(f, "GUILTY OF SPYING", 540, 440, at(f, 19, "guilty"), RED, 66)
    j = at(f, 19, "20")
    if j > -.05: big(f, "20 MONTHS", 540, 620, 130, j + .05, WHITE); f.text("suspended", 540, 740, 60, AMBER, 800, a=cl(at(f, 19, "susp") / .12))
    if at(f, 19, "prison") > 0: tag(f, "NO PRISON", 540, 890, at(f, 19, "prison"), WHITE, 60)
    return f.over(im, .4)
def book(f, t, d):
    im = f.clip(10396, 6, t, cx=.5, zoom=(1.15, 1.3), d=d) * .8; f.layer(); k = at(f, 20, "book")
    if k > -.05: big(f, "THE CUCKOO'S EGG", 540, 320, 92, k + .05, WHITE); f.text("Cliff Stoll's book, 1989", 540, 430, 48, AMBER, 800, a=cl(k / .2))
    return f.over(im, .3)
def first(f, t, d):
    im = f.clip(2649, 8, t, cx=.5, zoom=(1.2, 1.35), d=d) * .85; f.layer(); k = at(f, 20, "first")
    if k > -.05: tag(f, "ONE OF THE FIRST", 540, 300, k + .05, AMBER, 66); f.text("known hacks for a foreign spy agency", 540, 430, 44, WHITE, 800, a=cl(at(f, 20, "hack") / .12))
    return f.over(im, .3)
def ending(f, t, d):
    im = f.clip(18263, 2, t, cx=.5, zoom=(1.1, 1.25), d=d) * 1.0; f.layer(); k = at(f, 21, "75")
    if k > -.05: big(f, "$0.75", 540, 420, 220, k + .05, AMBER)
    if at(f, 21, "nobody") > 0: f.text("that nobody else would chase", 540, 580, 50, WHITE, 800, a=cl(at(f, 21, "nobody") / .12))
    return f.over(im, .4)
def would(f, t, d):
    im = f.clip(47017, 2.2, t, cx=.5, zoom=(1.2, 1.3), d=d, speed=.8) * .45; f.layer(); k = at(f, 22, "Would")
    if k > -.05: big(f, "WOULD YOU HAVE?", 540, 480, 84, k + .05, WHITE)
    return f.over(im, .4)


F.shots = [(0, hook), (T(0, "It"), kgb, "glitch"), (T(1), year, "dip"), (T(1, "Cliff"), stoll, "flash"), (T(1, "now"), tapes, "flash"),
    (T(2), bill, "glitch"), (T(3), match, "flash"), (T(4), quote1000, "dip"), (T(5), nine, "glitch"), (T(5, "used"), someone, "flash"), (T(6), prank, "flash"),
    (T(7), typed, "glitch"), (T(7, "So"), printers, "flash"), (T(7, "hook") - .3, lines_in, "flash"), (T(8), floor, "dip"),
    (T(9), caught, "glitch"), (T(9, "The", 1), root, "flash"), (T(10), usmap, "glitch"), (T(10, "About"), tally, "flash"), (T(10, "He", 1), words, "glitch"),
    (T(11), nokid, "dip"), (T(12), fbi, "glitch"), (T(12, "No"), nomoney, "flash"), (T(13), months, "dip"), (T(13, "A"), beeper, "flash"),
    (T(14), trail, "glitch"), (T(14, "But"), lost, "flash"), (T(15), bait, "glitch"), (T(15, "Fake") + .9, sdinet, "flash"),
    (T(16), hours, "glitch"), (T(16, "Long"), hanover, "flash"), (T(17), letter, "dip"), (T(17, "asking"), asking, "flash"), (T(17, "The", 0) if False else T(17, "hacker"), others, "glitch"),
    (T(18), arrest, "glitch"), (T(18, "They"), paid, "flash"), (T(19), guilty, "dip"), (wt(19, ex(19, "He")) - .06, sentence, "flash"), (T(20), book, "flash"), (T(20, "It's"), first, "flash"),
    (T(21), ending, "dip"), (T(22), would, "flash")]
S = lambda l, s, n, v=.6, dt=0., k=0: (max(0, w(l, s, k) + dt), n, v)
CUT = {"glitch": ("digital/digital-glitch-clear", .5), "flash": ("whooshes/whoosh-fast-medium", .5), "dip": ("whooshes/whoosh-slow-soft", .45)}
F.sfx = [(max(0, q[0] - .04),) + CUT[q[2]] for q in F.shots[1:]] + [
    (0, "money/money-coins-pour", .8), S(0, "75", "impacts/impact-deep-hard", .8), S(0, "KGB", "cinematic-hits/cinematic-slam-big", .6), S(1, "Aug", "impacts/impact-medium-firm", .5), S(1, "Cliff", "pops/pop-medium-in", .5),
    S(2, "bill", "writing-and-drawing/writing-pen-write", .4), S(3, "match", "notifications/notification-error-soft", .5), S(3, "75", "impacts/impact-heavy-firm", .6), S(4, "If", "everyday-props/props-page-turn", .4),
    S(5, "nine", "time/time-stopwatch", .5), S(5, "some", "notifications/notification-error-soft", .4), S(6, "kid", "pops/pop-medium-in", .5),
    S(7, "see", "keyboard/keyboard-typing-quick-medium", .5), S(7, "50", "data/data-countup-short", .5), S(7, "hook", "mechanical/mechanical-switch-light", .4), S(8, "slept", "time/time-clock", .4),
    S(9, "caught", "keyboard/keyboard-typing-steady-short", .5), S(9, "hole", "keyboard/keyboard-return-firm", .5), S(9, "boss", "cinematic-hits/cinematic-drum-big", .5),
    S(10, "Pent", "impacts/impact-medium-firm", .4), S(10, "450", "data/data-countup-short", .5), S(10, "40", "impacts/impact-deep-hard", .5),
    S(10, "Nuclear", "impacts/impact-heavy-firm", .6), S(10, "NORAD", "impacts/impact-heavy-firm", .6), S(11, "kid", "booms-and-bass/boom-hit-soft", .6),
    S(12, "FBI", "phone/phone-ring-classic", .35), S(12, "interest", "impacts/impact-medium-firm", .5), S(13, "beep", "notifications/notification-error-soft", .5), S(13, "logged", "phone/phone-vibrate-table", .4),
    S(14, "Germ", "impacts/impact-medium-firm", .5), S(14, "found", "booms-and-bass/bass-sub-drop-short", .6), S(15, "bait", "cinematic-hits/cinematic-slam-big", .5), S(15, "Fake", "keyboard/keyboard-typing-quick-short", .4),
    S(16, "bit", "impacts/impact-deep-hard", .6), S(16, "two", "time/time-clock-fast", .4), S(16, "Han", "cinematic-hits/cinematic-drum-big", .6),
    S(17, "letter", "everyday-props/props-page-turn", .5), S(17, "only", "booms-and-bass/bass-sub-drop-medium", .6), S(18, "arrest", "cinematic-hits/cinematic-slam-big", .6), S(18, "$54", "money/money-register", .6),
    S(19, "guilty", "impacts/impact-heavy-firm", .6), S(19, "prison", "impacts/impact-medium-firm", .4), S(20, "book", "everyday-props/props-book-close", .5),
    S(21, "75", "money/money-coin-drop", .7), S(22, "Would", "risers-and-fallers/riser-2s-soft", .4), (F.TOTAL - 1.2, "money/money-coin-spin", .6)]
F.hush = [(w(11, "This") - .3, w(11, "kid") + .5), (w(17, "only") - 1.4, w(17, "only") + .4), (w(22, "Would") - .3, F.TOTAL)]
if __name__ == "__main__": F.main()
