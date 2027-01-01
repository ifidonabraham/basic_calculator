"""v5 narration (since 2027-01-01): Qwen3-TTS 1.7B (Apache-2.0), run locally, speaking in the channel's voice. Same script format and output as voice2/voice3.
Usage: python3 voice4.py script.json OUT.wav OUT.js [ref=story_b] [takes=3, stops early when one is clear] [tempo=1.0]     about 11 s of work per second of speech per take: run in the background, nothing heavy beside it (5 GB).
The reference clip voice_ref/story_b.wav is synthetic (ZONOS3-Small voice design); its exact words are in REFS. Never use a real person's recording.
First run installs ~/tts/q and 4.5 GB of weights in ~/tts/qb with curl (huggingface.co). Finished takes are kept in /tmp/voice4, so a killed run resumes."""
import os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); VENV = os.path.expanduser("~/tts/q"); W = os.path.expanduser("~/tts/qb"); PY = VENV + "/bin/python"
REFS = {"story_b": "In twenty fourteen, millions of televisions started doing something their owners didn't know about. They were watching what you watched. Every second. And sending it home."}
if os.path.realpath(sys.prefix) != os.path.realpath(VENV):
    if not os.path.exists(PY) or subprocess.call([PY, "-c", "import qwen_tts,pocketsphinx,librosa,soundfile"], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL):
        subprocess.check_call([sys.executable, "-m", "venv", VENV]); subprocess.check_call([VENV + "/bin/pip", "install", "-q", "torch==2.9.1", "torchaudio==2.9.1", "--index-url", "https://download.pytorch.org/whl/cpu"]); subprocess.check_call([VENV + "/bin/pip", "install", "-q", "qwen-tts", "pocketsphinx", "librosa", "soundfile"])
    for f in ("config.json", "generation_config.json", "merges.txt", "preprocessor_config.json", "tokenizer_config.json", "vocab.json", "speech_tokenizer/config.json", "speech_tokenizer/configuration.json", "speech_tokenizer/preprocessor_config.json", "speech_tokenizer/model.safetensors", "model.safetensors"):
        if not os.path.exists(f"{W}/{f}"):
            os.makedirs(os.path.dirname(f"{W}/{f}"), exist_ok=True); subprocess.check_call(["curl", "-sfL", "--retry", "5", "-C", "-", "-o", f"{W}/{f}.part", f"https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base/resolve/main/{f}"]); os.rename(f"{W}/{f}.part", f"{W}/{f}")
    os.execv(PY, [PY, os.path.abspath(__file__)] + sys.argv[1:])
import warnings; warnings.filterwarnings("ignore")
import logging; logging.disable(logging.WARNING)
import hashlib, librosa, numpy as np, torch; sys.path.insert(0, H)
import voice as V, voice2 as V2
V2.GOOD = .75; V2.MAXGAP, V2.KEEPGAP = .75, .6                                      # let it breathe: smoother than the old tight cuts
V2.AF = "highpass=f=60,equalizer=f=150:t=q:w=1:g=1.5,equalizer=f=300:t=q:w=1.2:g=-1,treble=f=8000:g=1.5,deesser=i=.3,atempo={k},acompressor=threshold=-19dB:ratio=1.9:attack=20:release=200:makeup=1.5,alimiter=limit=.93"


def engine(ref):
    from qwen_tts import Qwen3TTSModel
    torch.set_num_threads(os.cpu_count()); m = prompt = None; os.makedirs("/tmp/voice4", exist_ok=True)
    def say(text, seed, temp):
        nonlocal m, prompt
        c = "/tmp/voice4/" + hashlib.md5(f"{ref}|{seed}|{text}".encode()).hexdigest() + ".npy"
        if os.path.exists(c): return np.load(c)
        if m is None: m = Qwen3TTSModel.from_pretrained(W, device_map="cpu", dtype=torch.bfloat16); prompt = m.create_voice_clone_prompt(ref_audio=f"{H}/voice_ref/{ref}.wav", ref_text=REFS[ref])
        torch.manual_seed(seed); w, sr = m.generate_voice_clone(text=text, language="English", voice_clone_prompt=prompt)
        x = librosa.resample(np.asarray(w[0], np.float32), orig_sr=sr, target_sr=V2.SR); np.save(c, x); return x
    return say


V2.engine = engine; V.setup = lambda: None
if __name__ == "__main__":
    a = sys.argv[1:] + ["story_b", "3", "1.0"][len(sys.argv) - 4:]; sys.argv = [sys.argv[0]] + a; V2.main()
