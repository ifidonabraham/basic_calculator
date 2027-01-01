"""How strong is the opening? Usage: python3 tools/v3/opening.py page.html|video.mp4 [more]
Run it on the .html BEFORE the 10 minute render. Needs the bundle built (build.sh).
Reads the picture area above the captions for the first 2.5 s and prints:
  move  = average change between frames 0.2 s apart (0-100), first 1.5 s
  peak  = biggest single 0.2 s change in that time
  empty = share of the picture that is smooth background with no detail, at 0.4 s
Limits come from only 8 posts (2026-12-29): the two weakest hooks (QR 4.4, GPS 5.0) had the lowest move; the other six had 7.2-11.5.
2027-01-01: not a pass mark. v4-mood-test scored 4.5 (a face that changes) and had the lowest skip rate of 20 posts."""
import io,os,subprocess,sys
import numpy as np
W,H=180,320
def grab_page(f):
    from playwright.sync_api import sync_playwright
    from PIL import Image
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
        g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath(f));g.wait_for_timeout(400);o=[]
        for i in range(9):
            g.evaluate(f'render({i*.2})');o.append(np.asarray(Image.open(io.BytesIO(g.screenshot())).convert('L').resize((W,H))))
        b.close()
    return np.stack(o).astype(float)[:,32:215]
def grab(f):
    if f.endswith('.html'):return grab_page(f)
    raw=subprocess.run(['ffmpeg','-v','error','-t','2.5','-i',f,'-vf',f'fps=5,scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(float)[:,32:215]
def score(f):
    a=grab(f);d=np.abs(np.diff(a,axis=0)).mean((1,2))/2.55
    g=a[2];gy,gx=np.gradient(g);e=np.hypot(gx,gy)>4
    h,w=(e.shape[0]//10)*10,(e.shape[1]//10)*10
    b=e[:h,:w].reshape(h//10,10,w//10,10).any((1,3))
    return d[:7].mean(),d[:7].max(),100*(~b).mean()
if __name__=='__main__':
    for f in sys.argv[1:]:
        m,p,v=score(f);print(f'{f.split("/")[-1]:28} move {m:5.1f}  peak {p:5.1f}  empty {v:3.0f}%'+('   LOW: fine if a big face visibly changes; otherwise check that something happens by 1 s' if m<7 else ''))
