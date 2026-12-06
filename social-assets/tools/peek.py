"""Screenshot a motion page at given times. Usage: peek.py page.html 1.5,8,20 /tmp/out_prefix  -> /tmp/out_prefix0.png ..."""
import os, sys
from playwright.sync_api import sync_playwright
page = os.path.abspath(sys.argv[1]); ts = [float(x) for x in sys.argv[2].split(',')]; out = sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920}); pg.goto("file://" + page); pg.wait_for_timeout(400)
    for i, t in enumerate(ts):
        pg.evaluate(f"window.render({t})"); pg.screenshot(path=f"{out}{i}.png")
    b.close()
print("ok", len(ts))
