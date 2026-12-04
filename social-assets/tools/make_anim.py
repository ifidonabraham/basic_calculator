"""Render an animated code-typing Reel (1080x1920) with music. Usage: make_anim.py spec.json OUT.mp4
spec={"tag","question","total","steps":[{"cap","code","out":[...],"cps","hold"}]}"""
import json,os,subprocess,sys,tempfile,glob
sys.path.insert(0,os.path.dirname(__file__))
from make_video import make_music
from playwright.sync_api import sync_playwright
spec=json.load(open(sys.argv[1]));out=sys.argv[2]
work=tempfile.mkdtemp();page_path=os.path.join(os.path.dirname(os.path.abspath(__file__)),spec.get("page","anim_page.html"))
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={"width":1080,"height":1920},record_video_dir=work,record_video_size={"width":1080,"height":1920})
    pg=ctx.new_page();pg.add_init_script("window.SPEC="+json.dumps(spec));pg.goto("file://"+page_path)
    pg.wait_for_function("window.DONE===true",timeout=120000);pg.wait_for_timeout(300);ctx.close();b.close()
webm=glob.glob(work+"/*.webm")[0]
dur=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",webm]))
wav=work+"/m.wav";make_music(wav,dur+0.5)
subprocess.check_call(["ffmpeg","-y","-loglevel","error","-i",webm,"-i",wav,"-map","0:v","-map","1:a","-c:v","libx264","-preset","veryfast","-crf","22","-pix_fmt","yuv420p","-r","30","-c:a","aac","-b:a","128k","-shortest","-movflags","+faststart",out])
print("ok",out,round(dur,1),"s")
