"""v4.2 narration: Chatterbox (Resemble AI, MIT), run locally. Clearer, livelier and cleaner than voice2. Same script format and output as voice2.py.
Usage: python3 voice3.py script.json OUT.wav OUT.js [ref=fenrir] [takes=4] [tempo=1.0]      (about 6 s of work per second of speech per take: run in the background)
First run installs a venv in ~/cbx and 3.2 GB of weights in ~/chatterbox (needs huggingface.co allowed in the network settings). Fallback: voice2.py.
Needs about 5.5 GB of memory: run nothing else heavy beside it. Once you know the best take of a passage, put "take": number on its first line to skip the others.
The reference voices in voice_ref/ are synthetic. Never use a real person's recording."""
import os, subprocess, sys, pathlib
H = os.path.dirname(os.path.abspath(__file__)); VENV = os.path.expanduser("~/cbx"); W = os.path.expanduser("~/chatterbox"); PY = VENV + "/bin/python"
if os.path.realpath(sys.prefix) != os.path.realpath(VENV):
    if subprocess.call([PY, "-c", "import chatterbox,pocketsphinx,soundfile"], stderr=subprocess.DEVNULL) if os.path.exists(PY) else 1:
        subprocess.check_call([sys.executable, "-m", "venv", VENV]); subprocess.check_call([VENV + "/bin/pip", "install", "-q", "chatterbox-tts", "setuptools<81", "pocketsphinx"])
    os.makedirs(W, exist_ok=True)
    for f in ("ve.safetensors", "t3_cfg.safetensors", "s3gen.safetensors", "tokenizer.json"):
        if not os.path.exists(f"{W}/{f}"): subprocess.check_call(["curl", "-sfL", "--retry", "3", "-o", f"{W}/{f}.part", f"https://huggingface.co/ResembleAI/chatterbox/resolve/main/{f}"]); os.rename(f"{W}/{f}.part", f"{W}/{f}")
    os.execv(PY, [PY, os.path.abspath(__file__)] + sys.argv[1:])
import warnings; warnings.filterwarnings("ignore")
import logging; logging.disable(logging.WARNING)
os.environ['TQDM_DISABLE'] = '1'
import gc, hashlib, librosa, numpy as np, torch; sys.path.insert(0, H)
import voice as V, voice2 as V2


def engine(ref):
    from chatterbox.tts import ChatterboxTTS
    torch.set_num_threads(os.cpu_count()); m = ChatterboxTTS.from_local(pathlib.Path(W), "cpu")
    os.makedirs("/tmp/voice3", exist_ok=True)
    def say(text, seed, temp):
        c = "/tmp/voice3/" + hashlib.md5(f"{ref}|{seed}|{text}".encode()).hexdigest() + ".npy"      # finished takes are kept: if the run is killed (memory), the same command resumes
        if os.path.exists(c): return np.load(c)
        k = (seed - 11) // 7 % 4; torch.manual_seed(seed)            # four moods: calm, normal, lively, tense
        w = m.generate(text, audio_prompt_path=f"{H}/voice_ref/{ref}.wav", exaggeration=[.6, .5, .7, .6][k], cfg_weight=[.4, .5, .4, .3][k], temperature=[.7, .7, .75, .8][k])
        x = librosa.resample(w[0].numpy(), orig_sr=m.sr, target_sr=V2.SR); np.save(c, x); del w; gc.collect(); return x
    return say


V2.engine = engine; V.setup = lambda: None
if __name__ == "__main__":
    a = sys.argv[1:] + ["fenrir", "4", "1.0"][len(sys.argv) - 4:]; sys.argv = [sys.argv[0]] + a; V2.main()
