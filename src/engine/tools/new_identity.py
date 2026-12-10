#!/usr/bin/env python3
"""Usulkan identitas visual baru yang belum dipakai video terakhir.
Pakai:  python3 src/engine/tools/new_identity.py nama_video [--save] [--seed 7]
Membaca/menulis src/videos/_registry.json. Aturan: beda dari 3 video terakhir di >= 5 dari 8 sumbu."""
import json, os, random, sys
POOL = {
  'A_siluet': ['bola', 'lonjong tinggi', 'lebar-kotak', 'kepala besar badan kecil', 'gempal'],
  'B_rambut_topi': ['botak+kumis', 'afro+kaus', 'spiky+bandana', 'pigtail+topi helm', 'bun+caping', 'wave+tophat', 'slick+peci', 'bob+cloche', 'kid+cap'],
  'C_pola_baju': ['polos', 'dots', 'stripes', 'checks', 'batik', 'floral'],
  'D_set': ['pasar', 'pelabuhan', 'hutan', 'istana', 'tambang', 'kota malam', 'gurun', 'pabrik', 'sekolah', 'kampung'],
  'E_palet': ['teal-oranye siang', 'merah-krem sore', 'biru-kuning malam', 'hijau-cokelat pagi', 'ungu-emas senja', 'pink-abu-abu', 'putih-biru dingin'],
  'F_kamera': ['sudut rendah pahlawan', 'dari atas', 'berputar', 'mengikuti jalan', 'miring (roll)', 'dorong-tarik'],
  'G_sisipan': ['layar HP', 'koran', 'kalender', 'karcis/struk', 'papan hitung', 'CCTV', 'peta', 'surat', 'jam'],
  'H_suara': ['pentatonik mayor 108 bpm marimba', 'minor 96 bpm bas+gesek', 'blues 112 bpm gitar', 'kromatik 124 bpm synth', 'pentatonik 90 bpm gamelan', 'mayor 120 bpm ukulele'],
}
here = os.path.join(os.path.dirname(__file__), '..', '..', 'videos', '_registry.json'); here = os.path.abspath(here)
reg = json.load(open(here)) if os.path.exists(here) else []
name = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'video_baru'
seed = int(sys.argv[sys.argv.index('--seed') + 1]) if '--seed' in sys.argv else sum(map(ord, name))
rnd = random.Random(seed); recent = reg[-3:]
for attempt in range(500):
    pick = {}
    for ax, opts in POOL.items():
        used = {r.get(ax) for r in recent}; fresh = [o for o in opts if o not in used] or opts
        pick[ax] = rnd.choice(fresh)
    diff = sum(all(pick[ax] != r.get(ax) for r in recent) for ax in POOL) if recent else len(POOL)
    if diff >= 5: break
print(f'Identitas usulan untuk {name} (beda di {diff}/8 sumbu dari {len(recent)} video terakhir):')
for ax, v in pick.items(): print(f'  {ax}: {v}')
if '--save' in sys.argv:
    reg.append({'video': name, **pick}); json.dump(reg, open(here, 'w'), ensure_ascii=False, indent=1); print('tersimpan di', here)
else: print('(tambahkan --save untuk mencatatnya ke registri)')
