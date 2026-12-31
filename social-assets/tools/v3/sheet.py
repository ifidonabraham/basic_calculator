"""Contact sheet of stills. Usage: python3 tools/v3/sheet.py page.html 0,1.5,3 out.png   (5 per row, 10-15 times per sheet)
Prints DARK for near-black stills, and CUT OFF / BEHIND CAPTIONS for label() words nobody can read at that moment."""
import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
page,ts,out=sys.argv[1],[float(x) for x in sys.argv[2].split(',')],sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:'GPU stall' in m.text or print(m.text[:300]));g.goto('file://'+os.path.abspath(page));g.wait_for_timeout(400)
    ims=[]
    for t in ts:
        g.evaluate(f'render({t})');[print(f'{t}s {m}') for m in g.evaluate('window.labelCheck?labelCheck():[]')];g.screenshot(path='/tmp/_s.png');ims.append(Image.open('/tmp/_s.png').convert('RGB').resize((432,768)))
import numpy as np
for t,i in zip(ts,ims):                       # black-void check on the picture area above the captions
    d=100*(np.asarray(i.convert('L'))[80:520]<28).mean()
    if d>45:print(f'DARK {t}s: {d:.0f}% of the picture is near-black'+(' <- opening, fix this' if t<3 else ''))
n=5;W=Image.new('RGB',(432*n,768*((len(ims)+n-1)//n)))
for i,m in enumerate(ims):W.paste(m,(432*(i%n),768*(i//n)))
W.save(out)
