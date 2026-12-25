"""Natural-flow narration: the whole script is synthesized as ONE utterance with Flite (so
intonation flows across sentences instead of resetting every line), then we read the exact
start/end time of every word from Flite's utterance structure, add breathing pauses at
sentence ends, and export:
  - OUT.wav : processed voice (44.1 kHz)
  - OUT.js  : window.LINES=[[start,end,text,spokenEnd],...]; window.WORDS=[[word,start,end,lineIdx],...]; window.TOTAL
Usage: narrate.py script.json OUT.wav OUT.js [voice=slt]
script.json: [{"say": "...", "cue": "..."}, ...]"""
import ctypes, json, os, re, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voiceover import _load, LIB

SR = 44100
P = ctypes.c_void_p
PROSODY = {"slt": (196, 72, 1.0), "awb": (128, 58, 0.98), "rms": (110, 30, 1.0)}
CHAIN = ("highpass=f=80,lowpass=f=7800,"
         "equalizer=f=200:t=q:w=1:g=2,equalizer=f=450:t=q:w=1.4:g=-2,equalizer=f=3000:t=q:w=1:g=2.5,"
         "deesser=i=0.3,"
         "aecho=0.9:0.3:14|23|37:0.06|0.04|0.025,"
         "acompressor=threshold=-22dB:ratio=3:attack=6:release=120:makeup=2")
PAUSE = {".": .30, "?": .38, "!": .30, ":": .16, ",": .06}


def bind(fl):
    for fn, res, args in [("flite_synth_text", P, [ctypes.c_char_p, P]), ("utt_relation", P, [P, ctypes.c_char_p]),
                          ("relation_head", P, [P]), ("item_next", P, [P]),
                          ("item_feat_string", ctypes.c_char_p, [P, ctypes.c_char_p]),
                          ("ffeature_float", ctypes.c_float, [P, ctypes.c_char_p]),
                          ("utt_wave", P, [P]), ("cst_wave_save_riff", ctypes.c_int, [P, ctypes.c_char_p])]:
        f = getattr(fl, fn); f.restype = res; f.argtypes = args


def norm(w):
    return re.sub(r"[^a-z0-9']", "", w.lower())


def main():
    script = json.load(open(sys.argv[1])); out, js = sys.argv[2], sys.argv[3]
    name = sys.argv[4] if len(sys.argv) > 4 else "slt"
    fl = _load(); bind(fl)
    lib = ctypes.CDLL(LIB + f"libflite_cmu_us_{name}.so.1", mode=ctypes.RTLD_GLOBAL)
    reg = getattr(lib, f"register_cmu_us_{name}"); reg.restype = P; v = reg(None)
    feats = P.from_address(v + 8).value
    mean, std, st = PROSODY[name]
    fl.flite_feat_set_float(feats, b"int_f0_target_mean", mean)
    fl.flite_feat_set_float(feats, b"int_f0_target_stddev", std)
    fl.flite_feat_set_float(feats, b"duration_stretch", st)
    SPEAK = {"RPA": "R-P-A", "API": "A-P-I", "DSA": "D-S-A", "jQuery": "jay-query", "JavaScript": "java-script", "DOM": "dom", "Vue": "view", "UI": "you-eye", "CompTIA": "comp-tee-ay", "AWS": "A-W-S", "Log4Shell": "log-for-shell", "PWA": "P-W-A", "HTTPS": "H-T-T-P-S", "IaaS": "eye-ass", "PaaS": "pass", "SaaS": "sass", "GitHub": "git-hub", "README": "read-me", "ETL": "E-T-L", "PHP": "P-H-P", "CMS": "C-M-S", "CSS": "C-S-S", "HTML": "H-T-M-L", "ASP": "A-S-P", "Ajax": "ay-jacks", "Next.js": "next-J-S", "ELT": "E-L-T", "WCAG": "W-C-A-G", "WebP": "web-P", "CDN": "C-D-N", "W3C": "W-three-C", "SQL": "sequel", "OWASP": "oh-wasp", "CICD": "C-I-C-D", "DevOps": "dev-ops", "NGINX": "engine-X", "HAProxy": "H-A-proxy", "TCP": "T-C-P", "HTTP": "H-T-T-P", "DDoS": "dee-doss", "DNS": "D-N-S", "IP": "I-P", "Mirai": "mih-rye", "Dyn": "dine"}
    def spoken(tok):
        core = re.sub(r"^[^\w]+|[^\w']+$", "", tok); return tok.replace(core, SPEAK.get(core, core)) if core else tok
    toks = [x for l in script for x in l["say"].split()]
    text = " ".join(spoken(x) for x in toks)
    utt = fl.flite_synth_text(text.encode(), v)
    w = tempfile.mkdtemp(); raw = f"{w}/raw.wav"; fl.cst_wave_save_riff(fl.utt_wave(utt), raw.encode())
    # one timing per input token (Token relation; a token can expand to several words, e.g. 2006)
    words = []; it = fl.relation_head(fl.utt_relation(utt, b"Token"))
    while it:
        s0 = fl.ffeature_float(it, b"daughter1.R:SylStructure.daughter1.daughter1.R:Segment.p.end")
        e0 = fl.ffeature_float(it, b"daughtern.R:SylStructure.daughtern.daughtern.R:Segment.end")
        words.append([fl.item_feat_string(it, b"name").decode(), s0, e0])
        it = fl.item_next(it)
    line_words = [l["say"].split() for l in script]
    flat = [(li, x) for li, ws in enumerate(line_words) for x in ws]
    if len(words) != len(flat):
        sys.exit(f"token count mismatch: flite {len(words)} vs script {len(flat)}:\n" + " | ".join(w[0] for w in words))
    assign = flat
    # build output: cut raw audio at each line end and insert breathing pauses
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-ar", str(SR), "-ac", "1", f"{w}/r44.wav"])
    with wave.open(f"{w}/r44.wav") as f:
        a = np.frombuffer(f.readframes(f.getnframes()), "<i2").astype(float) / 32767
    lines = []; out_words = []; pieces = []; shift = .25; cursor = 0.0
    for li, l in enumerate(script):
        ws = [(re.sub(r'[,.?!:]', '', x), s, e) for (wd, s, e), (lj, x) in zip(words, assign) if lj == li]
        if not ws: continue
        cut = ws[-1][2] + .04
        nxt = next((s for (wd, s, e), (lj, _) in zip(words, assign) if lj > li), None)
        if nxt is not None: cut = min(cut, nxt)
        pieces.append(a[int(cursor * SR):int(cut * SR)])
        s0 = ws[0][1] + shift - (0 if li else 0)
        for wd, s, e in ws: out_words.append([wd, round(s + shift, 3), round(e + shift, 3), li])
        endp = l["say"].strip()[-1]; pause = PAUSE.get(endp, .05) + l.get("pause", 0)
        lines.append([round(s0, 2), None, l["say"], round(ws[-1][2] + shift, 2)])
        shift += pause; pieces.append(np.zeros(int(pause * SR))); cursor = cut
    pieces.append(a[int(cursor * SR):])
    voice = np.concatenate([np.zeros(int(.25 * SR))] + pieces)
    for i in range(len(lines)): lines[i][1] = lines[i+1][0] if i + 1 < len(lines) else lines[i][3] + .6
    total = lines[-1][3] + 3.6
    tmp = f"{w}/v.wav"
    with wave.open(tmp, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(voice, -1, 1) * 32767).astype("<i2").tobytes())
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", CHAIN, "-ar", str(SR), "-ac", "1", out])
    open(js, "w").write(f"window.LINES={json.dumps(lines)};window.WORDS={json.dumps(out_words)};window.TOTAL={total:.2f};")
    for l in lines: print(l)
    print("words", len(words), "total", round(total, 2))


if __name__ == "__main__":
    main()
