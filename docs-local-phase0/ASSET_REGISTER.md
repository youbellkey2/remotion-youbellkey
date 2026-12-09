# ASSET REGISTER — Remotion Youbellkey (CCTV Home Security Storytelling)

Tanggal: 2026-12-10  
Catatan: Lisensi yang tercantum di bawah ini **telah dibaca dari berkas lisensi dalam arsip** (Kenney, Quaternius). Untuk berkas yang belum ada berkas lisensi terlihat, status lisensi = `BELUM DIVERIFIKASI`; jangan menebak dari nama situs.

Status alur: `SOURCE` → `LICENSE_VERIFIED` → `CONVERTED` → `TECH_VALIDATED` → `INTEGRATED` → `VISUALLY_VALIDATED` → `BLOCKED`.

## A. Audio narasi

| # | Nama & fungsi | Path sumber | Path target | Sumber / paket | Lisensi (terverifikasi) | Skala/orientasi | Status konversi | Status integrasi | Status visual QA | Catatan masalah |
|---|---|---|---|---|---|---|---|---|---|---|
| A1 | Voice-over narasi Bahasa Indonesia (sumber kebenaran cerita) | `Aset 3D/ElevenLabs_2026-12-09T11_19_33_Alqis - Excited, Friendly and Lively_s50_v4.mp3` (dplikasikan di `/media/youbellkey/New Volume/Aset 3D/`) | `public/audio/voiceover.mp3` | ElevenLabs (berkas yang diberikan) | Belum ada berkas LICENSE dalam salinan; konfirmasi hak penggunaan dari pemilik | MP3 44.1 kHz, mono, 256 kbps, durasi 142,289 s, 4.55 MB | `SOURCE` | `-` | `-` | Durasi difprobe via ffprobe; belum disalin ke `public/`; belum dilakukan transkrip/alignment |

## B. Model 3D hero (per Tahap 2)

| # | Nama & fungsi | Path sumber | Path target | Sumber / paket | Lisensi | Skala/orientasi | Status konversi | Status integrasi | Status visual QA | Catatan masalah |
|---|---|---|---|---|---|---|---|---|---|---|
| B1 | Kamera CCTV (body, head, bracket; butuh pivot terpisah untuk pan/tilt) | `cctv.blend` (1.48 MB) di `/media/youbellkey/New Volume/` | `public/models/security/cctv.glb` | Berkas Blender yang diberikan | Belum ada berkas LICENSE terlihat | Belum diketahui (belum dibuka; Blender tidak tersedia) | `SOURCE` (tidak dapat dikonversi — Blender missing) | `-` | `-` | Blender tidak terinstal di lingkungan ini |
| B2 | Sirene | `Siren.blend` (1.80 MB) di `/media/youbellkey/New Volume/` | `public/models/security/siren.glb` | Berkas Blender yang diberikan | Belum diverifikasi | Belum diketahui | `SOURCE` | `-` | `-` | Blender tidak terinstal |
| B3 | Sirene (TOA variant) | `siren (TOA).blend` (2.00 MB) di `/media/youbellkey/New Volume/` | `public/models/security/siren-toa.glb` | Berkas Blender yang diberikan | Belum diverifikasi | Belum diketahui | `SOURCE` | `-` | `-` | Blender tidak terinstal |
| B4 | Kamera PTZ Minking MG-TC25 (CAD) | `Minking_PTZ_MG-TC25_Camera.SLDPRT` (1.29 MB) di `/media/youbellkey/New Volume/` | `public/models/security/minking-ptz.glb` | File CAD SolidWorks | Belum diverifikasi | Belum diketahui | `SOURCE` | `-` | `-` | Blender tidak buka SLDPRT natively; perlu jalur konversi CAD terpisah dan diverifikasi |

## C. Aset pendukung (lingkungan, karakter, props, tekstur)

| # | Nama & fungsi | Path sumber | Path target | Sumber / paket | Lisensi (terverifikasi dari berkas dalam arsip) | Skala/orientasi | Status konversi | Status integrasi | Status visual QA | Catatan masalah |
|---|---|---|---|---|---|---|---|---|---|---|
| C1 | Kenney Furniture Kit (furnitur interior props) | `Aset 3D/kenney_furniture-kit.zip` (5.13 MB) | `public/models/environment/` | Kenney (kenney.nl) | **CC0** (License.txt dibaca dari arsip) | Isometric PNG sprites; perlu dievaluasi untuk penggunaan 3D | `SOURCE` | `-` | `- |-` | Konten ZIP berupa sprite isometric PNG, belum dievaluasi sebagai model 3D |
| C2 | Quaternius Ultimate Modular Men (karakter humanoid) | `Aset 3D/Ultimate Modular Men- Feb 2022-20261209T154241Z-1-001.zip` (54.5 MB) | `public/models/characters/` | Quaternius | **CC0 1.0** (License.txt dibaca dari arsip) | Belum diekstraksi/diperiksa mesh dan armature | `SOURCE` | `-` | `-` | Harus diekstraksi, diperiksa skeleton/armature, dan diuji animasi di Remotion |
| C3 | HDRI lebombo_4k (pencahayaan lingkungan) | `Aset 3D/lebombo_4k.exr` (15.3 MB) | `public/textures/hdri/lebombo_4k.exr` | Poly Haven (disediakan) | Belum ada berkas LICENSE terlihat; Poly Haven biasanya CC0 — **belum diverifikasi dari berkas** | EXR 4K | `SOURCE` | `-` | `-` | Lisensi belum diverifikasi dari berkas fisik |
| C4 | Plastered wall 4k (materi dinding) | `Aset 3D/plastered_wall_04_4k.blend.zip` (38.2 MB) | `public/textures/walls/` | Paket material lingkungan | Tidak ada berkas LICENSE terlihat dalam ZIP | Blend (perlu Blender) | `SOURCE` | `-` | `-` | Blender missing; lisensi belum diverifikasi |
| C5 | Television_01 4k (model TV) | `Aset 3D/Television_01_4k.blend.zip` (15.0 MB) | `public/models/props/tv.glb` | Paket TV | Tidak ada berkas LICENSE terlihat dalam ZIP | Blend | `SOURCE` | `-` | `-` | Blender missing; lisensi belum diverifikasi |
| C6 | Wood floor 4k (lantai) | `Aset 3D/wood_floor_4k.blend.zip` (71.9 MB) | `public/textures/floors/` | Paket material lingkungan | Tidak ada berkas LICENSE terlihat dalam ZIP | Blend | `SOURCE` | `-` | `-` | Blender missing; lisensi belum diverifikasi |

## D. Dokumen instruksi

| # | Nama | Path | Sumber | Lisensi | Catatan |
|---|---|---|---|---|---|
| D1 | ISNTRUKSI.MD / ISNTRUKSI.txt (salinan instruksi utama) | `Aset 3D/ISNTRUKSI.MD`, `Aset 3D/ISNTRUKSI.txt` (identik, 30.4 kB) | Salinan `ANTIGRAVITY_MASTER_INSTRUCTIONS.md` | `-` | Dua berkas identik (`diff` sama); sebagai referensi instruksi, bukan aset video |

## Ringkasan status lisensi

- Diverifikasi (dari berkas LICENSE dalam arsip): Kenney Furniture Kit = CC0; Quaternius Ultimate Modular Men = CC0 1.0.
- Belum diverifikasi: semua berkas `.blend` (termasuk di dalam ZIP), `lebombo_4k.exr`, `.SLDPRT`, dan MP3 voice-over.
- Kebijakan: aset dengan lisensi tidak jelas **tidak** dimasukkan ke hasil final sebelum lisensi diverifikasi (Section 2.4).
