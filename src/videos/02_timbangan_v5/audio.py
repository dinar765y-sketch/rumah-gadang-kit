# Musik latar + efek suara asli (disintesis), waktunya diambil dari timeline.ts.
# Jalankan dari folder code:  python3 src/videos/02_timbangan_v5/audio.py   (butuh numpy dan ffmpeg)
import re, json, subprocess, wave, numpy as np
D = 'src/videos/02_timbangan_v5/'; SR = 44100
s = open(D + 'timeline.ts').read()
W = json.loads(re.search(r'WORDS: .*? = (\[.*\]);', s).group(1)); R = json.loads(re.search(r'SHOT_REAL: .*? = (\{.*\});', s).group(1))
dur = W[-1][2] + 1.2; out = np.zeros(int(dur * SR)); rng = np.random.default_rng(7)
names = list(R)
def at(shot, word):
    i = names.index(shot); a = R[shot] - 0.05; b = R[names[i + 1]] if i + 1 < len(names) else dur
    for w, t0, _ in W:
        if a <= t0 < b and re.sub(r'[^a-z0-9]', '', w.lower()) == re.sub(r'[^a-z0-9]', '', word.lower()): return t0
    raise SystemExit(f'kata tidak ada: {shot} {word}')
def put(t, x, g=1.0):
    i = int(t * SR); n = min(len(x), len(out) - i)
    if n > 0: out[i:i + n] += g * x[:n]
tt = lambda d: np.arange(int(d * SR)) / SR
tone = lambda f, d, k=8.0: np.sin(2 * np.pi * f * tt(d)) * np.exp(-k * tt(d)) * np.minimum(1, tt(d) / 0.004)
sweep = lambda f0, f1, d, k=3.0: np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(tt(d)))) / SR) * np.exp(-k * tt(d)) * np.minimum(1, tt(d) / 0.01)
def noise(d, k, smooth=1):
    x = rng.standard_normal(len(tt(d)))
    if smooth > 1: x = np.convolve(x, np.ones(smooth) / smooth, 'same') * smooth ** 0.5
    return x * np.exp(-k * tt(d))
whoosh = lambda: noise(0.28, 0, 14) * np.sin(np.pi * tt(0.28) / 0.28) ** 2
pop = lambda: sweep(300, 900, 0.1, 25)
ding = lambda: tone(1320, 0.7, 6) + 0.5 * tone(1980, 0.7, 9)
thud = lambda: sweep(160, 45, 0.35, 11) + 0.4 * noise(0.35, 40, 6)
tick = lambda: tone(2400, 0.03, 140)
flutter = lambda d: noise(d, 1.5, 3) * (np.sin(2 * np.pi * 17 * tt(d)) > 0.2)
step = lambda: noise(0.09, 45, 10)
# musik: marimba pentatonik ringan, bas, shaker
beat = 60 / 108
mel = [0, 2, 4, 2, 7, 4, 2, 0, 2, 4, 7, 9, 7, 4, 2, -1]
for k in range(int(dur / (beat / 2))):
    t = k * beat / 2
    n = mel[k % 16]
    if k % 8 != 7 and n >= 0: f0 = 523.25 * 2 ** (n / 12); put(t, tone(f0, 0.3, 12) + 0.25 * tone(2 * f0, 0.3, 22), 0.16)
    put(t, noise(0.05, 80), 0.025 if k % 2 else 0.012)
    if k % 4 == 0: put(t, tone([130.8, 110.0, 87.3, 98.0][(k // 16) % 4], 0.5, 5), 0.3)
# efek per kejadian
for n in names[1:]: put(R[n] - 0.14, whoosh(), 0.16)
for i in range(7): put(at('santai', 'kipasan') + i * 0.17, flutter(0.14), 0.12)
put(at('teriak', 'Lima'), pop(), 0.5); put(at('curiga', 'curiga'), sweep(500, 760, 0.25, 6), 0.3)
put(at('curiga', 'kempes'), sweep(520, 170, 0.6, 3), 0.4)
put(at('rumah', 'Suaminya'), pop(), 0.4); put(at('rumah', 'Anaknya'), pop(), 0.4)
put(at('rumah', 'Kucingnya') + 0.15, sweep(620, 960, 0.18, 2) , 0.3); put(at('rumah', 'Kucingnya') + 0.33, sweep(960, 560, 0.3, 5), 0.3)
put(at('protes', 'Lima'), ding(), 0.25)
for w in ['Emak-emak', 'ikut', 'nimbang']: put(at('grup', w), tone(1568, 0.14, 30) + tone(2093, 0.14, 24), 0.4)
for i in range(7): put(at('petugas', 'ngecek') + i * 0.045, tick(), 0.35)
put(at('petugas', 'Sah'), thud(), 0.8); put(at('petugas', 'Sah') + 0.08, ding(), 0.22)
for i in range(8): put(R['balik'] + 0.1 + i * 0.22, step(), 0.2)
put(at('polisi', 'polisi'), np.sign(np.sin(2 * np.pi * 150 * tt(0.28))) * np.exp(-4 * tt(0.28)), 0.14)
put(at('polisi', 'anaknya'), ding(), 0.3); put(at('posyandu', 'dua'), tone(1760, 0.12, 12), 0.35); put(at('posyandu', 'dua') + 0.16, tone(1760, 0.12, 12), 0.35)
t = at('jarum', 'nunjuk')
for i in range(14): put(t + i * 0.022, tone(700 + i * 90, 0.04, 90), 0.35)
put(at('jarum', 'empat'), thud(), 1.0)
for w in ['Satu', 'Dua', 'Semuanya']: put(at('emak', w), ding(), 0.28); put(at('emak', w), pop(), 0.3)
put(at('ganjal', 'ganjalan'), pop(), 0.6); put(at('ganjal', 'ganjalan') + 0.06, ding(), 0.25)
put(at('copot', 'dicopot'), tick(), 0.7); put(at('copot', 'dicopot') + 0.03, sweep(900, 320, 0.35, 4), 0.3)
for i in range(6): put(at('copot', 'tiap') + 0.1 + i * 0.2, step(), 0.22)
put(R['kaget'] + 0.05, thud(), 0.9); put(R['kaget'] + 0.1, flutter(1.5), 0.14)
for i in range(9): put(R['ganti'] + 0.15 + i * 0.3, step(), 0.22)
put(at('ganti', 'Dan'), thud(), 0.5)
put(at('ganti', 'Juragan') + 0.45, sweep(440, 415, 0.2, 2), 0.3); put(at('ganti', 'Juragan') + 0.68, sweep(370, 250, 0.5, 2), 0.32)
out *= 0.8 / np.abs(out).max()
with wave.open('/tmp/bed.wav', 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype('<i2').tobytes())
# -24 LUFS: cukup di bawah narator (-14 LUFS) supaya suara tetap jelas
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/bed.wav' , '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
gain = -24 - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/bed.wav', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.89:level=disabled', '-b:a', '160k', 'public/02/bed.mp3'], check=True)
print('ok', round(dur, 2), 'detik')
