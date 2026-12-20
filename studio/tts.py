"""AI voice lines for Plair videos (Kokoro TTS, open-source, runs locally).
usage: python tts.py out.wav "text" [voice] [speed] [pip]
voices: am_puck (upbeat guy), af_heart (warm woman), am_michael (calm guy), af_bella (bright woman)
NOTE: Pip has NO voice (Pip only talks in text bubbles). Do not use the old "pip" pitch option.
First run downloads the model (~120 MB) from GitHub releases into ~/.cache/kokoro.
Setup: pip install --break-system-packages kokoro-onnx soundfile"""
import sys, os, subprocess, urllib.request
import soundfile as sf
from kokoro_onnx import Kokoro

C = os.path.expanduser("~/.cache/kokoro"); os.makedirs(C, exist_ok=True)
BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
for f, name in [("kokoro.onnx", "kokoro-v1.0.int8.onnx"), ("voices.bin", "voices-v1.0.bin")]:
    if not os.path.exists(f"{C}/{f}"):
        urllib.request.urlretrieve(BASE + name, f"{C}/{f}")

out, text = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else "am_puck"
speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.05
pip = len(sys.argv) > 5 and sys.argv[5] == "pip"
k = Kokoro(f"{C}/kokoro.onnx", f"{C}/voices.bin")
lang = "en-gb" if voice.startswith(("bf_", "bm_")) else "en-us"  # British voices need British pronunciation rules
s, sr = k.create(text, voice=voice, speed=speed, lang=lang)
tmp = out + ".raw.wav"; sf.write(tmp, s, sr)
af = "loudnorm=I=-16:TP=-2"
if pip:  # +3 semitones, same speed
    r = 2 ** (3 / 12); af = f"asetrate={sr}*{r:.4f},aresample={sr},atempo={1 / r:.4f}," + af
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", af, "-ar", "44100", "-ac", "2", out], check=True)
os.remove(tmp)
print(f"{out}: {len(s) / sr:.2f}s")
