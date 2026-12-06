"""Sound-effects-only track for Plair videos (no music).
usage: python sfx.py out.wav seconds name@time[:arg] ...
names: whoosh, swoosh, pop:n (pitch step), key, enter, tick, thud, ding, chime:n, boing, glitch, riser:len, sparkle"""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
out, dur = sys.argv[1], float(sys.argv[2])
rng = np.random.default_rng(7)
N = int(SR * (dur + 2)); B = np.zeros((N, 2))
T = lambda s: np.arange(int(s * SR)) / SR
def filt(x, kind, c):
    c = np.array(c, float) / (SR / 2); c = c[0] if c.size == 1 else c
    return sosfilt(butter(2, c, kind, output='sos'), x)
def put(sig, t0, g=1.0, pan=0.0):
    i = int(t0 * SR)
    if i < 0: sig = sig[-i:]; i = 0
    if i >= N: return
    s = sig[: N - i] * g; B[i:i + len(s), 0] += s * (1 - pan); B[i:i + len(s), 1] += s * (1 + pan)

def whoosh(length=0.55, lo=400, hi=3500):
    n = int(length * SR); e = np.sin(np.linspace(0, np.pi, n)) ** 2.5
    x = rng.standard_normal(n) * e
    # sweep: blend low->high band
    a = filt(x, 'band', [lo, lo * 3]); b = filt(x, 'band', [hi / 3, hi])
    w = np.linspace(0, 1, n); return a * (1 - w) + b * w
def pop(step=0):
    t = T(0.11); f0 = 380 * 2 ** (min(step, 7) / 12)
    return np.sin(2 * np.pi * (f0 + f0 * 1.2 * np.exp(-t * 45)) * t) * np.exp(-t * 38)
def key():
    t = T(0.04); return filt(rng.standard_normal(len(t)), 'band', [900, 3000]) * np.exp(-t * 120) + np.sin(2 * np.pi * 300 * t) * np.exp(-t * 90) * 0.4
def enter():
    t = T(0.12); return filt(rng.standard_normal(len(t)), 'band', [500, 3000]) * np.exp(-t * 60) + np.sin(2 * np.pi * 160 * t) * np.exp(-t * 40)
def tick():
    t = T(0.05); return np.sin(2 * np.pi * 850 * t) * np.exp(-t * 110)
def thud():
    t = T(0.4); return np.sin(2 * np.pi * (55 + 110 * np.exp(-t * 25)) * t) * np.exp(-t * 9) + filt(rng.standard_normal(len(t)), 'low', [900]) * np.exp(-t * 30) * 0.5
def ding(f=660):
    t = T(1.0); return (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 1.5 * t) ) * np.exp(-t * 4.5) * np.minimum(1, t / 0.003)
def chime(step=0): return ding(523 * 2 ** (step / 12)) * 0.8
def boing():
    t = T(0.35); f = 220 + 500 * (1 - np.exp(-t * 12)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph + 2 * np.sin(2 * np.pi * 9 * t)) * np.exp(-t * 7)
def glitch():
    t = T(0.25); sq = np.sign(np.sin(2 * np.pi * 95 * t)) * (np.sin(2 * np.pi * 31 * t) > 0)
    return filt(sq + rng.standard_normal(len(t)) * 0.3, 'band', [200, 2500]) * np.exp(-t * 6)
def riser(length=0.7):
    t = T(length); f = 200 * 2 ** (t / length * 3); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * 0.4 + filt(rng.standard_normal(len(t)), 'band', [500, 2500]) * 0.5) * (t / length) ** 2
def sparkle():
    s = np.zeros(int(0.9 * SR))
    for k, st in enumerate([0, 4, 7, 12]):
        d = ding(784 * 2 ** (st / 12)) * 0.5; i = int(k * 0.055 * SR); n = min(len(d), len(s) - i); s[i:i + n] += d[:n]
    return s

G = {'whoosh': (lambda a: whoosh(), 0.35), 'swoosh': (lambda a: whoosh(0.35, 500, 3000), 0.25), 'pop': (lambda a: pop(int(a or 0)), 0.30),
     'key': (lambda a: key(), 0.22), 'enter': (lambda a: enter(), 0.35), 'tick': (lambda a: tick(), 0.10), 'thud': (lambda a: thud(), 0.55),
     'ding': (lambda a: ding(), 0.20), 'chime': (lambda a: chime(int(a or 0)), 0.18), 'boing': (lambda a: boing(), 0.25),
     'glitch': (lambda a: glitch(), 0.16), 'riser': (lambda a: riser(float(a or 0.7)), 0.25), 'sparkle': (lambda a: sparkle(), 0.22)}
for k, s in enumerate(sys.argv[3:]):
    name, rest = s.split('@'); at, _, arg = rest.partition(':')
    fn, g = G[name]; put(fn(arg), float(at), g, ((k * 37) % 7 - 3) * 0.04)

# small room so it doesn't sound dry
ir = rng.standard_normal(int(0.5 * SR)) * np.exp(-T(0.5) * 12); ir = filt(ir, 'low', [5000]); ir /= np.abs(ir).sum() ** 0.5 * 6
B = B + np.stack([fftconvolve(B[:, c], ir)[:N] for c in range(2)], 1) * 0.3
B = np.stack([filt(B[:, c], 'low', [4500]) for c in range(2)], 1)
B = B[: int(dur * SR)]
pk = np.abs(B).max(); B = B / pk * 0.6 if pk > 0.6 else B
wavfile.write(out, SR, (np.clip(B, -1, 1) * 32767).astype(np.int16))
