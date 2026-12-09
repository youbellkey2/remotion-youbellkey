# PRODUCTION ROADMAP — Remotion Youbellkey (CCTV Home Security Storytelling)

Tanggal: 2026-12-10  
Format final: 1080 × 1920, 30 fps, vertical 9:16, H.264 + stereo audio, durasi menikuti voice-over asli (142,289 s)  
Narasi: Bahasa Indonesia; audio sumber `public/audio/voiceover.mp3` (belum disalin ke working directory)

## Urutan tahap (wajib berurutan, gerjak kelulusan per tahap)

| Tahap | Tujuan | Status | Gerak kelulusan (PASS jika) |
|---|---|---|---|
| 0 | Repository audit dan baseline | `PASS` (baseline diketahui) | Baseline dan kendala diketahui; aset tidak diklaim terintegrasi; tidak ada perubahan yang merusak branch |
| 1 | Rapikan fondasi dan struktur | `NOT STARTED` | Remotion Studio bisa dibuka, `npm run typecheck` lolos, satu frame 1080×1920 dapat dirender |
| 2 | Audit, konversi, validasi aset 3D | `BLOCKED` (Blender missing) | Setiap hero asset dimuat di Remotion tanpa error, tampil benar skala/orientasi; karakter diuji skeleton+animasi |
| 3 | Audio, transkrip, timeline | `NOT STARTED` | Seluruh audio tercakup awal–akhir, word timestamps valid, tidak ada shot memotong narasi |
| 4 | Bangun dunia 3D dan continuity | `NOT STARTED` | Penonton paham letak objek/hubungan ruang; tidak ada teleportasi tanpa transisi |
| 5 | Karakter teknisi dan interaksi nyata | `NOT STARTED` | Karakter berjalan pijakan meyakinkan, tangan mencapai objek, tidak ada penetrasi/teleportasi |
| 6 | Bangun adegan storytelling (11 adegan) | `NOT STARTED` | Setiap adegan satu ide utama, perangkat jelas, visual sesuai kalimat yang diucapkan |
| 7 | Kamera, motion graphics, polish | `NOT STARTED` | Gerak kamera disengaja, teks terbaca, transisi tidak membingungkan, motion graphics menjelaskan fungsi |
| 8 | Lighting, material, render optimization | `NOT STARTED` | Visual konsisten, tidak ada material pink/putih, tidak ada flicker, waktu render masuk akal |
| 9 | QA visual, gerak, audio, final render | `NOT STARTED` | Semua checklist wajib lolos atau pengecualian dijelaskan dan disetujui pemilik |

## Kendala yang harus diatasi sebelum Tahap 1 dilanjutkan

1. **Tidak ada repositori git di working directory.** Perlu inisialisasi git, branch `main`, dan branch kerja `integration/storytelling-3d-main-assets` (butuh persetujuan pemilik untuk inisialisasi repo lokal, atau klon dari `youbellkey2/remotion-youbellkey` jika sudah ada).
2. **Tidak ada proyek Remotion.** Belum ada `package.json`, `remotion.config.ts`, `src/Root.tsx`. Harus diinisialisasi (Remotion 4.0.548 + React 19 cocok dengan Node v26).
3. **Blender tidak terinstal.** Blokir Tahap 2 (konversi `.blend` → GLB dan pemeriksaan `.SLDPRL`). Solusi: pasang Blender di lingkungan ini, atau konversi di mesin lain lalu salin hasil GLB.

## Catatan referensi proyek uji di volume eksternal (bukan target)

- `/media/youbellkey/New Volume/remotion-validation-test` (git, `main`): Remotion 4.0.548, pola `TransitionSeries`, `<Audio>` track, caption, komposisi 9:16 @30fps. Bisa digunakan sebagai pola referensi untuk struktur dan sinkronisasi audio.
- `/media/youbellkey/New Volume/my-video` (git): proyek YouTube Shorts 9:16 dengan aset karakter/grafik/font; konten berbeda, tidak ada hubungan langsung dengan cerita CCTV.

## Definisi selesai (Definition of Done)

Video MP4 final 1080×1920 @30fps, durasi mengikuti audio asli, narasi utuh sinkron, transkrip + word-level timestamps, semua adegan terwakili visual, hero asset lulus pemeriksaan, karakter ber-rig interaksi meyakinkan, kamera/pencahayaan/material/transisi konsisten, subtitle/SFX seimbang dengan VO, typecheck/render/contact sheet/frame QA/full playback diperiksa, asset register dan lisensi diperbarui, branch kerja bersih, `main` tidak tersentuh.
