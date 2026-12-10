# Musik latar (saluang + talempong) dan efek suara gempa, disintesis; waktunya dari timeline.ts.
# Jalankan dari folder code:  python3 src/videos/03_rumah_gadang_v1/audio.py   (butuh numpy dan ffmpeg)
import re, json, subprocess, wave, numpy as np
D = 'src/videos/03_rumah_gadang_v1/'; SR = 44100
s = open(D + 'timeline.ts').read()
W = json.loads(re.search(r'WORDS: .*? = (\[.*\]);', s).group(1)); R = json.loads(re.search(r'SHOT_REAL: .*? = (\{.*\});', s).group(1))
dur = W[-1][2] + 1.2; out = np.zeros(int(dur * SR)); rng = np.random.default_rng(11); names = list(R)
def at(shot, word):
    i = names.index(shot); a = R[shot] - 0.05; b = R[names[i + 1]] if i + 1 < len(names) else dur
    for w, t0, _ in W:
        if a <= t0 < b and re.sub(r'[^a-z0-9]', '', w.lower()) == re.sub(r'[^a-z0-9]', '', word.lower()): return t0
    raise SystemExit(f'kata tidak ada: {shot} {word}')
def put(t, x, g=1.0):
    i = int(t * SR); n = min(len(x), len(out) - i)
    if n > 0 and i >= 0: out[i:i + n] += g * x[:n]
tt = lambda d: np.arange(int(d * SR)) / SR
env = lambda d, a=0.01, k=3: np.minimum(1, tt(d) / a) * np.exp(-k * tt(d))
def lp(x, n): return np.convolve(x, np.ones(n) / n, 'same')
def noise(d, k=0, sm=1): x = rng.standard_normal(len(tt(d))); x = lp(x, sm) * sm ** 0.5 if sm > 1 else x; return x * (np.exp(-k * tt(d)) if k else 1)
def flute(f, d):  # saluang: sinus + harmonik + getar + napas
    t = tt(d); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.3 * t) * np.minimum(1, t / 0.15)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; x = np.sin(ph) + 0.28 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    return (x + 0.05 * noise(d, 0, 6)) * np.minimum(1, t / 0.06) * np.minimum(1, (d - t) / 0.12) * 0.55
def bell(f, d=0.5, k=7):  # talempong: bunyi gong kecil (partial tidak harmonik)
    t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.41 * t) + 0.25 * np.sin(2 * np.pi * f * 3.9 * t)) * env(d, 0.002, k)
def sweep(f0, f1, d, k=3): return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(tt(d)))) / SR) * env(d, 0.01, k)
thud = lambda: sweep(150, 38, 0.45, 9) + 0.5 * noise(0.45, 30, 6)
crash = lambda d=1.4: noise(d, 2.6, 3) + 0.6 * noise(d, 4, 14) + 0.5 * sweep(110, 40, d, 3)
crack = lambda: noise(0.2, 22, 2) + 0.5 * sweep(1800, 400, 0.2, 22)
rumble = lambda d: lp(noise(d, 0, 40), 60) * (np.minimum(1, tt(d) / 0.8) * np.minimum(1, (d - tt(d)) / 1.2)) * 3.0
creak = lambda d=0.5: (np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(180, 90, len(tt(d)))) / SR)) * 0.4 + 0.2 * noise(d, 0, 20)) * np.minimum(1, tt(d) / 0.05) * np.minimum(1, (d - tt(d)) / 0.1)
step = lambda: noise(0.09, 45, 10)
pop = lambda: sweep(300, 900, 0.1, 25)
ding = lambda: bell(1320, 0.7, 6)
# ---- musik: pentatonik minor A, 92 bpm
beat = 60 / 92; A = 220.0; sc = [0, 3, 5, 7, 10, 12, 15]
mel = [0, 2, 3, 2, 4, 3, 2, 0, 1, 2, 4, 5, 4, 2, 1, 0]
for k in range(int(dur / (beat * 2))):
    t = k * beat * 2; n = mel[k % 16]
    if k % 4 != 3: put(t, flute(A * 2 ** (sc[n] / 12), beat * 1.9), 0.20)
for k in range(int(dur / (beat / 2))):
    t = k * beat / 2
    if (k % 8) in (0, 3, 5, 6): put(t, bell(A * 2 * 2 ** (sc[(k * 3) % 5] / 12), 0.4, 8), 0.10)
    if k % 4 == 0: put(t, thud(), 0.16 if k % 8 == 0 else 0.1)
# ---- efek suara
for n in names[1:]: put(R[n] - 0.12, noise(0.22, 0, 12) * np.sin(np.pi * tt(0.22) / 0.22) ** 2, 0.1)
t0 = R['hook'] + 0.15; put(t0, rumble(3.6), 0.5); put(at('hook', 'meruntuhkan') + 0.1, crash(1.3), 0.7); put(at('hook', 'kayu'), creak(0.5), 0.25)
put(at('rizal', 'bangga'), ding(), 0.25); put(at('ejek', 'roboh'), pop(), 0.35)
put(at('nenek', 'bertumpu'), pop(), 0.25); put(at('nenek', 'tiangnya'), pop(), 0.25); put(at('tetangga', 'Disenggol'), pop(), 0.3)
for i in range(4): put(R['gempa'] + 0.05 + i * 0.45, tone := (np.sin(2 * np.pi * 880 * tt(0.14)) + np.sin(2 * np.pi * 1320 * tt(0.14))) * env(0.14, 0.004, 20), 0.35)
q0 = R['gempa'] + 0.5; q1 = R['reda'] + 1.0; put(q0, rumble(q1 - q0), 0.6)
put(at('beton', 'retak'), crack(), 0.7); put(at('beton', 'ambruk'), crash(1.6), 0.9)
for i in range(12): put(R['lari'] + 0.1 + i * 0.3, step(), 0.28)
for i in range(4): put(R['goyang'] + 0.3 + i * 0.8, creak(0.6), 0.3)
put(R['reda'] + 0.9, thud(), 0.2)
for i in range(5): put(R['reda'] + 1.5 + i * 0.18, sweep(2600 + 200 * (i % 2), 3400, 0.09, 30), 0.1)
put(at('geser', 'bergeser'), lp(noise(0.7, 3, 30), 30) * 4, 0.35)
put(at('tukang', 'pasak'), bell(520, 0.2, 40) * 0.8 + noise(0.2, 60, 4), 0.5); put(at('tukang', 'paku'), bell(2100, 0.5, 9), 0.3)
put(at('akhir', 'menyodorkan'), bell(2400, 0.45, 12), 0.3)
t = at('akhir', 'roboh') + 0.35
for i, f in enumerate([440, 392, 330]): put(t + i * 0.25, flute(f, 0.35), 0.3)
out *= 0.8 / np.abs(out).max()
with wave.open('/tmp/bed3.wav', 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype('<i2').tobytes())
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/bed3.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
gain = -24 - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1])   # -24 LUFS: 10 dB di bawah narator (-14)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/bed3.wav', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.89:level=disabled', '-b:a', '160k', 'public/03/bed.mp3'], check=True)
print('ok', round(dur, 2), 'detik')
