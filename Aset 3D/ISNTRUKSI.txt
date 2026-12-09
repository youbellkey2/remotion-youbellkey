# ANTIGRAVITY MASTER INSTRUCTIONS
## Remotion Youbellkey — CCTV Home Security Storytelling

> Dokumen ini adalah brief produksi dan kontrak kerja untuk Antigravity. Ikuti urutan tahap, jangan melompati gerbang validasi, dan jangan menyatakan pekerjaan selesai tanpa bukti yang dapat diperiksa.

- Repository: `youbellkey2/remotion-youbellkey`
- Branch kerja: `integration/storytelling-3d-main-assets`
- Branch dasar: `main` (jangan ubah atau merge tanpa persetujuan pemilik)
- Format final: **vertical 9:16, 1080 × 1920, 30 fps**
- Bahasa narasi: Indonesia
- Audio narasi sumber: `public/audio/voiceover.mp3`
- Dokumen status awal: `docs/INTEGRATION_STATUS.md`

---

# 1. Misi produksi

Buat satu video storytelling edukatif tentang bagaimana sistem CCTV rumah berkembang dari kamera sederhana menjadi sistem keamanan yang lebih lengkap. Video harus terasa seperti produksi motion-design/3D explainer yang diarahkan dengan sengaja, bukan slideshow, bukan kumpulan model 3D yang hanya berputar, dan bukan demonstrasi teknis tanpa cerita.

Penonton harus memahami setiap perangkat karena melihat **masalah → solusi → cara kerja → konsekuensi**. Narasi adalah sumber kebenaran untuk urutan cerita. Visual harus memperjelas narasi, bukan sekadar mengulang kalimat dalam bentuk teks.

## Hasil akhir yang diharapkan

1. Video MP4 final 1080 × 1920, 30 fps, H.264, audio stereo yang sinkron.
2. Durasi mengikuti durasi audio asli; jangan memotong atau mempercepat voice-over hanya agar cocok dengan durasi komposisi.
3. Semua kalimat narasi memiliki rentang waktu yang dapat ditelusuri. Tersedia transkrip dan timestamp **per kata**, bukan hanya per kalimat.
4. Setiap adegan memiliki tujuan visual, staging, komposisi, gerak kamera, dan transisi yang jelas.
5. Model 3D perangkat utama benar-benar digunakan di adegan: kamera CCTV, DVR, sensor pintu magnetik, sensor gerak PIR, sirene, UPS, serta rumah/ruangan.
6. Teknisi/manusia menggunakan model ber-rig yang dapat dianimasikan. Ia dapat berjalan, berhenti, menghadap objek, meraih, memegang, memasang, dan melepas perangkat dengan kontak yang masuk akal.
7. Kamera CCTV dapat melakukan pan/tilt atau tracking secara terkontrol bila adegan memerlukannya.
8. Adegan malam, inframerah, filter IR, pantulan kaca, dan pemadaman listrik dibedakan secara visual dan mudah dipahami.
9. Ada bukti QA: hasil typecheck, render preview, contact sheet, pemeriksaan frame penting, pemeriksaan gerak, dan pemeriksaan audio.
10. Semua aset eksternal memiliki sumber dan status lisensi yang dicatat.

**Jangan mengorbankan keterbacaan cerita demi efek.** Setiap efek harus membantu penonton memahami objek, ruang, sebab-akibat, atau emosi adegan.

---

# 2. Peraturan kerja yang wajib dipatuhi

## 2.1 Lindungi repository

- Kerjakan hanya di branch `integration/storytelling-3d-main-assets`.
- Jangan push perubahan ke `main`, merge, membuat release, atau menghapus aset sumber tanpa persetujuan.
- Sebelum mengedit, periksa branch aktif, commit terakhir, status Git, dan isi dokumentasi.
- Jangan menimpa file sumber asli. Simpan hasil konversi sebagai file baru.
- Gunakan commit kecil dan deskriptif pada akhir tahap yang lolos validasi.
- Jangan melakukan refactor besar bersamaan dengan perubahan visual yang sulit ditelusuri.

## 2.2 Baca sebelum bekerja

Sebelum mengubah apa pun, baca:
- `README.md`
- `docs/INTEGRATION_STATUS.md`
- `ASSET_PIPELINE.md`
- `public/asset-manifest.json`
- `package.json`
- `src/Root.tsx`
- seluruh komponen/scene yang dipanggil oleh composition `SecurityScene`

Lalu audit struktur repository dan aset yang benar-benar tersedia. Jangan mengandalkan nama file saja untuk menyimpulkan format, rig, animasi, material, atau kualitas model.

## 2.3 Bukti, bukan klaim

Setiap tahap harus melaporkan:
- file yang dibuat/diubah;
- perintah yang benar-benar dijalankan;
- hasil perintah dan error yang tersisa;
- gambar/frame hasil render yang diperiksa;
- keterbatasan yang belum terselesaikan;
- status: `PASS`, `BLOCKED`, atau `NOT STARTED`.

Dilarang menulis “berhasil”, “sudah terintegrasi”, “sudah tervalidasi”, atau “siap final” jika hanya file yang disalin atau kode yang ditulis. Aset baru dianggap terintegrasi setelah muncul benar di render dan lulus pemeriksaan visual.

## 2.4 Jangan menebak atau mengganti sumber

- Gunakan voice-over yang sudah ada di repository. Jangan mengganti narator, audio, isi kalimat, atau urutan narasi tanpa persetujuan.
- Jangan membuat timestamp berdasarkan perkiraan durasi kalimat. Ambil dari audio aktual.
- Jangan membuat model 3D palsu dengan mengubah kubus menjadi objek yang diberi nama “DVR” atau “sensor”. Primitive hanya boleh dipakai sebagai blockout sementara.
- Jika model berlisensi tidak jelas, jangan masukkan ke hasil final sebelum lisensinya diverifikasi.
- Jangan mengunduh aset berbayar/bajakan.
- Jika satu aset tidak tersedia, laporkan dan ajukan pilihan pengganti yang memiliki lisensi jelas.

---

# 3. Standar visual dan penyutradaraan

## 3.1 Bahasa visual

Arah visual: **cinematic 3D explainer** dengan rumah yang terasa nyata, perangkat keamanan yang mudah dikenali, pencahayaan terarah, material meyakinkan, dan motion graphic yang bersih.

Karakter visual:
- realistis-stilisasi (stylized realism), bukan fotorealisme berat yang membuat proses render tidak stabil;
- bentuk dan proporsi perangkat mudah dikenali;
- material memiliki roughness, metallic, glass, emissive, dan detail sesuai fungsi;
- pencahayaan sinematik tetapi objek utama tetap terbaca di layar ponsel;
- warna aksen konsisten untuk menandai alur sinyal, area pantauan, alarm, dan status daya;
- tipografi besar, ringkas, kontras, dan aman dari area UI platform video vertikal.

Hindari:
- semua objek selalu melayang atau berputar tanpa alasan;
- gerakan kamera acak, terlalu cepat, atau membuat penonton kehilangan orientasi;
- terlalu banyak teks dalam satu frame;
- efek glow berlebihan, partikel dekoratif, transisi template yang tidak berhubungan;
- karakter meluncur tanpa pijakan, tangan menembus objek, atau perangkat terpasang tanpa kontak;
- model beresolusi rendah yang terlihat pecah pada close-up;
- perubahan posisi rumah/ruangan antar-shot yang merusak kontinuitas.

## 3.2 Komposisi vertikal 9:16

- Ukuran kerja final 1080 × 1920, 30 fps.
- Tempatkan objek utama di area tengah dengan ruang aman untuk caption/subtitle.
- Hindari menaruh informasi penting terlalu dekat tepi atas/bawah.
- Gunakan kedalaman foreground, midground, dan background untuk memberi ruang sinematik.
- Untuk adegan teknis, gunakan close-up/macro yang tetap menunjukkan konteks lokasi perangkat.
- Pastikan teks dapat dibaca pada layar ponsel tanpa zoom.

## 3.3 Kamera

Pakai gerakan kamera hanya jika punya tujuan:
- establishing shot untuk mengenalkan rumah/ruangan;
- dolly-in untuk menekankan masalah atau perangkat;
- tracking untuk mengikuti teknisi berjalan;
- orbit pendek untuk memperlihatkan bentuk perangkat;
- close-up/macro untuk mekanisme magnet, sensor, lensa, IR-cut filter, konektor, dan indikator;
- rack focus untuk mengalihkan perhatian antarobjek;
- top/side view untuk menjelaskan cakupan kamera dan blind spot.

Aturan kontinuitas:
- tentukan layout rumah dan arah mata angin/ruang sejak awal;
- pertahankan posisi pintu, jendela, kamera, DVR, dan teknisi antar-shot;
- gunakan cut, match cut, whip pan, atau transition yang memiliki hubungan spasial/tematik;
- jangan melakukan orbit panjang jika objek/ruang tidak memberi informasi baru;
- kamera virtual Remotion harus deterministik: frame yang sama selalu menghasilkan pose yang sama.

## 3.4 Animasi karakter dan interaksi

Karakter teknisi harus:
- menggunakan model humanoid dengan rig yang benar-benar dapat digerakkan;
- memiliki skeleton/armature yang terdeteksi;
- memiliki animasi atau rig control yang dapat dipakai untuk walk, idle, turn, reach, crouch bila diperlukan;
- memiliki kontak kaki yang wajar dan tidak sliding;
- memiliki arah pandang dan pose yang mendukung aksi.

Interaksi perangkat harus terlihat sebagai aksi, bukan teleportasi:
1. teknisi mendekati lokasi;
2. berhenti dan menghadap perangkat;
3. tangan bergerak menuju objek;
4. tangan menyentuh/memegang titik yang tepat;
5. objek berpindah/terpasang dengan gerak yang masuk akal;
6. teknisi melepaskan tangan dan memberi jeda visual agar penonton melihat hasil.

Gunakan rig/IK atau teknik animasi yang sesuai. Jika model tidak memiliki animasi siap pakai, buat animasi yang konsisten menggunakan rig yang ada. Jangan menyebut karakter “rigged” sebelum skeleton dan deformasi diuji.

## 3.5 Animasi perangkat

- CCTV: pan/tilt, rotasi, atau tracking harus mengikuti target/arah yang jelas. Kabel dan bracket tidak boleh tampak terputus.
- DVR: tampilkan perangkat, koneksi kamera, penyimpanan hard disk secara visual, dan playback rekaman.
- Sensor pintu: dua bagian magnet harus terpisah saat pintu dibuka; perubahan status memicu sirene/indikator.
- PIR: tampilkan lensa Fresnel dan zona deteksi berlapis; objek hangat bergerak melintasi zona sehingga alarm terpicu. Jangan menggambarkan PIR sebagai kamera.
- UPS: listrik AC masuk, baterai mengisi saat listrik tersedia, lalu UPS menyuplai perangkat saat listrik padam.
- Inframerah: tampilkan LED IR merah redup, perubahan tampilan night vision, dan perbedaan cahaya yang terlihat mata dengan respons sensor kamera.
- IR-cut filter: tampilkan filter berpindah antara jalur optik siang dan malam; transisi klik dapat disertai perubahan warna gambar.
- Pantulan kaca: tunjukkan kamera di balik kaca menghasilkan pantulan/flare, lalu bandingkan dengan pemasangan di luar kaca.

---

# 4. Narasi dan peta cerita

Gunakan audio asli `public/audio/voiceover.mp3`. Transkrip acuan isi cerita:

1. Kamera di depan pintu disambungkan ke TV: sistem hanya menampilkan kejadian secara langsung.
2. DVR dan hard disk: rekaman disimpan dan dapat diputar ulang.
3. Blind spot: maling melewati sisi rumah yang tidak terlihat; kamera dipasang di beberapa sisi dengan cakupan saling tumpang tindih.
4. Keterbatasan kamera statis dan keterlambatan melihat rekaman.
5. Sensor pintu magnetik: dua lempeng terpisah saat pintu dibuka dan sirene berbunyi.
6. Sensor gerak PIR: lensa Fresnel membagi area menjadi zona; pergerakan sumber panas memicu alarm.
7. Sistem keamanan mandiri, lalu masalah listrik padam.
8. UPS: mengisi baterai saat listrik tersedia dan memberi daya ketika listrik padam.
9. Night vision: LED inframerah membantu kamera melihat dalam gelap.
10. IR-cut filter: filter menahan IR pada siang hari dan bergeser pada malam hari.
11. Pantulan kaca: jangan memasang kamera di balik kaca jendela.
12. Penutup: rumah memiliki sistem CCTV dan pertanyaan pemancing untuk topik berikutnya.

Ini adalah **peta isi**, bukan timestamp. Antigravity harus menyalin transkrip aktual dari audio dan memeriksa apakah kalimat audio berbeda dari peta ini. Audio aktual selalu menjadi acuan.

## 4.1 Word-level alignment wajib

1. Probe durasi, sample rate, channel, dan codec audio dengan FFprobe.
2. Transkripsikan audio Bahasa Indonesia dengan model ASR yang sesuai.
3. Lakukan forced alignment/word alignment menggunakan WhisperX atau metode setara yang dapat menghasilkan timestamp per kata.
4. Periksa hasil untuk kata yang salah, tanda baca, angka, nama perangkat, dan jeda.
5. Simpan data mentah dan data yang telah dikoreksi secara terpisah.
6. Simpan hasil final di lokasi yang konsisten, misalnya:
   - `public/audio/voiceover.mp3`
   - `src/data/transcript.id.json`
   - `src/data/word-timings.json`
   - `src/data/storyboard.ts`

Skema minimum tiap kata:
```json
{
  "text": "kamera",
  "start": 1.24,
  "end": 1.61,
  "confidence": 0.97,
  "sentenceId": "S01"
}
```

Timestamp harus dalam detik dan berasal dari alignment audio. Jangan membuat confidence palsu. Jika alat tidak menyediakan confidence, hilangkan field tersebut.

## 4.2 Susun shot dari kalimat dan jeda

- Kelompokkan kata menjadi kalimat, klausa, dan jeda narasi.
- Gunakan jeda untuk reveal, reaksi visual, atau transisi; jangan mengisi setiap jeda dengan gerakan acak.
- Setiap shot harus mempunyai `startFrame`, `endFrame`, `sentenceId`, tujuan, deskripsi visual, kamera, dan aksi.
- Konversi waktu ke frame dengan `frame = round(seconds × 30)`.
- Pastikan shot tidak menutupi kata penting dan tidak memotong akhir kalimat.
- Durasi shot harus mengikuti ritme narasi. Jangan memaksa satu shot baru untuk setiap kata.

---

# 5. Struktur proyek yang dituju

Rapikan struktur secara bertahap. Jangan memindahkan semua file sekaligus sebelum import path, workflow, dan render diuji.

Struktur target yang disarankan:

```text
.
├── README.md
├── ANTIGRAVITY_MASTER_INSTRUCTIONS.md   # shortcut/entry point (jika dibuat)
├── package.json
├── remotion.config.ts
├── docs/
│   ├── INTEGRATION_STATUS.md
│   ├── PRODUCTION_ROADMAP.md
│   ├── ASSET_REGISTER.md
│   ├── STORYBOARD.md
│   └── qa/
│       ├── CHECKLIST.md
│       ├── CONTACT_SHEETS/
│       └── RENDER_REPORT.md
├── public/
│   ├── audio/
│   │   └── voiceover.mp3
│   ├── models/
│   │   ├── characters/
│   │   ├── environment/
│   │   ├── security/
│   │   └── props/
│   ├── textures/
│   └── source-assets/
├── scripts/
│   ├── blender_to_glb.py
│   ├── inspect_models.py
│   └── generate_contact_sheet.py
├── src/
│   ├── Root.tsx
│   ├── compositions/
│   │   └── SecurityStory/
│   ├── scenes/
│   │   ├── 01-live-monitor/
│   │   ├── 02-dvr-recording/
│   │   ├── 03-blind-spots/
│   │   ├── 04-door-sensor/
│   │   ├── 05-motion-sensor/
│   │   ├── 06-ups-power/
│   │   ├── 07-infrared-night/
│   │   ├── 08-ir-cut-filter/
│   │   └── 09-window-reflection/
│   ├── components/
│   │   ├── 3d/
│   │   ├── camera/
│   │   ├── typography/
│   │   ├── transitions/
│   │   └── audio/
│   ├── data/
│   │   ├── transcript.id.json
│   │   ├── word-timings.json
│   │   └── storyboard.ts
│   └── utils/
└── .github/
    └── workflows/
```

Catatan:
- Ini adalah struktur target, bukan perintah untuk membuat folder kosong tanpa fungsi.
- Pertahankan entry point Remotion yang saat ini bekerja. Pindahkan file hanya setelah semua import diperbarui dan typecheck/render lolos.
- Hindari satu file `SecurityScene.tsx` raksasa. Pecah per adegan dan komponen reusable.
- Jangan membuat abstraksi berlebihan. Komponen harus punya tanggung jawab yang jelas.
- File model final harus terpisah dari file sumber Blender/CAD.
- Catat ukuran file dan sumber aset di asset register.

---

# 6. Tahap pengerjaan — wajib berurutan

Setiap tahap memiliki gerbang kelulusan. Jika gagal, perbaiki tahap itu dahulu. Jangan melanjutkan dengan menumpuk error.

## Tahap 0 — Repository audit dan baseline

**Tujuan:** memahami kondisi nyata sebelum mengubah proyek.

Tugas:
- pastikan branch dan commit;
- baca dokumen dan kode yang disebut di bagian 2.2;
- inventaris seluruh file model/audio/texture;
- periksa versi Node, npm, Remotion, Three.js, Blender, FFmpeg;
- jalankan install bersih, typecheck, dan render/still baseline jika lingkungan mendukung;
- catat semua error awal secara terpisah.

Deliverable:
- `docs/ASSET_REGISTER.md`
- `docs/PRODUCTION_ROADMAP.md`
- pembaruan akurat pada `docs/INTEGRATION_STATUS.md`

**PASS jika:** baseline dan kendala diketahui, aset tidak diklaim sudah terintegrasi, serta tidak ada perubahan yang merusak branch.

## Tahap 1 — Rapikan fondasi dan struktur

**Tujuan:** membentuk arsitektur yang mudah dikembangkan.

Tugas:
- buat struktur folder yang diperlukan saja;
- pecah composition, scene, komponen 3D, data, dan utilitas;
- tetapkan satu konfigurasi resolusi/fps yang konsisten;
- pastikan asset path tidak bergantung pada working directory;
- pastikan render Remotion tetap deterministik;
- jangan mengubah desain visual secara besar di tahap ini.

Deliverable:
- struktur folder aktual;
- diagram singkat tanggung jawab modul;
- typecheck dan render smoke test.

**PASS jika:** proyek dapat dibuka di Remotion Studio, typecheck lolos, dan satu frame dapat dirender pada ukuran vertikal yang benar.

## Tahap 2 — Audit, konversi, dan validasi aset 3D

**Tujuan:** memastikan aset benar-benar dapat dipakai.

Aset sumber yang sudah tercatat:
- `public/source-assets/cctv.blend`
- `public/source-assets/Siren.blend`
- `public/source-assets/siren (TOA).blend`
- `public/source-assets/Minking_PTZ_MG-TC25_Camera.SLDPRT`

Tugas:
- buka/konversi setiap file Blender ke GLB dengan transform, skala, orientasi, material, dan hierarchy yang benar;
- inspeksi mesh, normals, UV, material, texture, pivot, ukuran, dan jumlah polygon;
- periksa apakah model CCTV memiliki bagian kepala, bracket, dan pivot terpisah untuk pan/tilt;
- uji GLB di scene Remotion, bukan hanya memastikan file terbentuk;
- uji model karakter: skeleton, skin weights, clip animasi, dan deformasi;
- evaluasi model rumah/ruangan, pintu, jendela, TV, DVR, UPS, sensor, dan props;
- untuk SLDPRT, pilih jalur konversi CAD yang benar-benar tersedia dan dapat diverifikasi. Jangan menganggap Blender bisa membuka SLDPRT secara native.

Sumber tambahan yang pernah disediakan:
- Quaternius Ultimate Modular Men;
- Kenney Furniture Kit;
- model/material/HDRI Poly Haven;
- paket TV dan material lingkungan yang tersedia di workspace.

Periksa file license/attribution dari masing-masing paket. Catat lisensi dan sumbernya. Jangan menebak lisensi hanya dari nama situs.

Deliverable:
- GLB hasil konversi;
- laporan inspeksi model;
- asset register dengan status `SOURCE`, `CONVERTED`, `INTEGRATED`, `VISUALLY_VALIDATED`;
- screenshot model pada viewer/scene.

**PASS jika:** setiap hero asset dapat dimuat di Remotion tanpa error dan tampil benar pada ukuran serta orientasi yang tepat. Model karakter baru PASS setelah skeleton dan animasinya benar-benar diuji.

## Tahap 3 — Audio, transkrip, dan timeline

**Tujuan:** membangun timeline berdasarkan suara asli.

Tugas:
- probe audio;
- transkrip Bahasa Indonesia;
- word-level alignment;
- koreksi manual;
- tandai jeda, tekanan kata, perubahan topik, dan akhir kalimat;
- buat storyboard berbasis kalimat dan jeda;
- buat mapping detik ke frame pada 30 fps.

Deliverable:
- transkrip final;
- JSON timestamp per kata;
- storyboard shot-by-shot;
- audio waveform/marker atau laporan sinkronisasi.

**PASS jika:** seluruh audio tercakup dari awal sampai akhir, kata-kata penting sejajar dengan suara, tidak ada timestamp negatif/terbalik, dan tidak ada shot yang memotong narasi.

## Tahap 4 — Bangun dunia 3D dan continuity

**Tujuan:** membangun satu rumah/ruangan yang konsisten sebagai panggung cerita.

Tugas:
- tetapkan denah sederhana: depan, belakang, sisi, pintu, jendela, ruang monitor;
- tetapkan skala manusia dan perangkat;
- buat exterior dan interior yang saling terhubung;
- tentukan posisi awal kamera CCTV, TV, DVR, sensor, UPS, dan teknisi;
- buat lighting setup siang, malam, dan blackout;
- buat camera rig dan titik fokus yang konsisten.

**PASS jika:** penonton dapat memahami letak objek dan hubungan antarruang; tidak ada teleportasi posisi antar-shot tanpa transisi yang jelas.

## Tahap 5 — Karakter teknisi dan interaksi nyata

**Tujuan:** mengganti placeholder karakter dengan karakter 3D ber-rig.

Tugas:
- import karakter dan verifikasi armature/skeleton;
- uji walk, idle, turn, reach, hold, install, release;
- gunakan IK/constraint atau animasi yang sesuai untuk kontak tangan;
- sinkronkan langkah kaki dengan perpindahan posisi;
- buat interaksi teknisi dengan kamera, DVR, sensor, UPS, dan perangkat terkait;
- render close-up untuk memeriksa tangan, sendi, penetrasi mesh, dan foot sliding.

**PASS jika:** karakter berjalan dengan pijakan yang meyakinkan, tangan mencapai objek yang benar, dan tidak ada penetrasi/teleportasi yang terlihat pada frame final.

## Tahap 6 — Bangun adegan storytelling

Bangun adegan modular sesuai urutan narasi. Gunakan urutan ini sebagai acuan; shot dapat dipecah/digabung mengikuti timing audio.

| Adegan | Inti visual | Detail yang harus terbaca |
|---|---|---|
| 01. Live monitor | Kamera → TV | Live feed, belum ada rekaman |
| 02. DVR | Kamera → DVR → playback | Hard disk/penyimpanan dan rekaman diputar |
| 03. Blind spot | Tampak atas rumah | Area gelap, kamera tambahan, overlap coverage |
| 04. Kamera statis | Rekaman terlambat dilihat | Teknisi/ pemilik terlambat menyadari kejadian |
| 05. Sensor pintu | Magnet pada daun pintu dan kusen | Dua bagian terpisah, status berubah, sirene aktif |
| 06. Sensor gerak | PIR di pojok ruangan | Lensa Fresnel, zona deteksi, sumber panas bergerak |
| 07. UPS | Listrik padam | Peralihan sumber daya dan perangkat tetap hidup |
| 08. Inframerah | Kamera malam | LED IR dan night vision hitam-putih |
| 09. IR-cut filter | Mekanisme filter | Filter berpindah siang/malam, warna berubah |
| 10. Pantulan kaca | Kamera di balik kaca vs di luar | Pantulan pada kaca dan solusi pemasangan luar |
| 11. Penutup | Rumah dengan sistem lengkap | Ringkasan sistem dan end card |

Adegan 04 boleh menjadi bagian dari adegan blind spot jika timing lebih alami. Jangan menambah durasi dengan shot kosong.

**PASS jika:** tiap adegan menyampaikan satu ide utama, perangkat terlihat jelas, dan visual sesuai kalimat yang sedang diucapkan.

## Tahap 7 — Kamera, motion graphics, dan polish

**Tujuan:** meningkatkan kualitas dari sekadar model 3D menjadi video yang terasa disutradarai.

Tugas:
- buat shot list dengan focal length/field of view, framing, camera move, dan durasi;
- variasikan wide, medium, close-up, macro, top view;
- gunakan easing yang halus dan konsisten;
- tambahkan motion graphics untuk alur sinyal, garis coverage, zona PIR, status daya, dan callout nama perangkat;
- animasikan label masuk/keluar berdasarkan timestamp;
- gunakan depth of field secukupnya; jangan mengaburkan informasi teknis;
- buat transisi berbasis bentuk/gerak/arah visual dari shot sebelumnya;
- gunakan sound design hanya sebagai pendukung, dengan voice-over tetap paling jelas.

**PASS jika:** gerak kamera terasa disengaja, teks terbaca, transisi tidak membingungkan, dan motion graphics menjelaskan fungsi.

## Tahap 8 — Lighting, material, render optimization

Tugas:
- cek roughness/metalness/glass dan texture scale;
- perbaiki exposure dan white balance antar-shot;
- gunakan shadow/contact shadow untuk memberi grounding;
- hindari flicker dan perubahan pencahayaan yang tidak disengaja;
- optimalkan polygon, texture size, draw calls, dan kompleksitas efek;
- uji render pendek pada kualitas final sebelum full render.

**PASS jika:** visual konsisten, tidak ada material pink/putih akibat texture hilang, tidak ada flicker yang terlihat, dan waktu render masuk akal untuk lingkungan target.

## Tahap 9 — QA visual, gerak, audio, dan final render

**Jangan langsung render video penuh sebelum tahap ini.**

Checklist wajib:
- [ ] `npm run typecheck` lolos.
- [ ] Remotion Studio membuka composition final.
- [ ] Render still berhasil untuk frame awal, tengah, akhir, dan frame kritis tiap adegan.
- [ ] Contact sheet dibuat untuk seluruh adegan.
- [ ] Frame penting diperiksa satu per satu.
- [ ] Model tidak hilang, terpotong, atau salah skala.
- [ ] Karakter tidak sliding, menembus objek, atau teleport.
- [ ] Kamera virtual tidak clipping dan fokus tidak salah.
- [ ] Perpindahan shot tidak menyebabkan jump continuity.
- [ ] Teks aman pada layar 9:16 dan tidak tertutup subtitle/UI.
- [ ] Timestamp subtitle/label sesuai narasi.
- [ ] Audio tidak clipping, tidak terpotong, dan tidak mengalami desync.
- [ ] FFprobe memverifikasi resolusi, fps, durasi, codec, dan audio stream.
- [ ] Video final ditonton dari awal sampai akhir.

Contact sheet minimum:
- satu lembar per adegan;
- ambil frame awal, 25%, tengah, 75%, dan akhir adegan;
- tambahkan frame khusus saat interaksi perangkat terjadi;
- nama file mencantumkan scene dan frame number;
- simpan di `docs/qa/CONTACT_SHEETS/` atau artifact CI yang dapat diakses.

**PASS jika:** semua checklist wajib lolos atau pengecualian dijelaskan secara eksplisit dan disetujui pemilik proyek.

---

# 7. Kualitas audio dan subtitle

- Voice-over asli adalah elemen utama; jangan menggantinya.
- Pertahankan sinkronisasi visual terhadap kata dan jeda.
- Lakukan loudness/peak check; jangan menaikkan volume sampai clipping.
- Musik dan SFX harus berada di bawah voice-over.
- Terapkan ducking ketika narator berbicara.
- SFX hanya pada momen bermakna: klik DVR, magnet terlepas, alarm, listrik padam, UPS berpindah, IR filter klik.
- Jangan menggunakan SFX generik di setiap transisi.
- Subtitle harus memiliki timing yang benar, line break yang nyaman, ukuran besar, kontras tinggi, dan animasi yang tidak mengganggu.
- Jangan tampilkan seluruh paragraf sekaligus.
- Kata yang sedang diucapkan boleh diberi emphasis, tetapi jangan sampai efek karaoke menurunkan keterbacaan.

---

# 8. Standar teknis Remotion

- Gunakan frame-based animation dan nilai deterministik.
- Hindari `Math.random()` tanpa seed deterministik.
- Hindari `Date.now()`, timer runtime, atau state yang membuat hasil render berbeda-beda.
- Semua animasi harus dapat dihitung dari `useCurrentFrame()`/nilai frame.
- Perhatikan cleanup AnimationMixer dan konsistensi seek ke frame acak.
- Hindari memuat model/texture berulang pada setiap frame atau setiap scene.
- Gunakan komponen reusable untuk model, lampu, kamera, subtitle, dan transisi.
- Periksa kompatibilitas versi React, Remotion, Three, R3F, dan `@remotion/three`; jangan menaikkan versi mayor tanpa alasan dan validasi.
- Tangani loading/error aset dengan jelas. Jangan menyembunyikan error dengan fallback primitive pada final.
- Jangan menyimpan secret/API key di repository, source code, log, atau screenshot.

Perintah baseline yang diharapkan:
```bash
npm install
npm run typecheck
npm run dev
```

Perintah render yang tersedia saat ini perlu diverifikasi terhadap composition final dan nama output yang dipakai. Jangan menganggap script lama otomatis benar setelah struktur berubah.

---

# 9. Asset register dan lisensi

Setiap aset harus memiliki:
- nama dan fungsi;
- path sumber;
- path hasil konversi;
- sumber URL/nama paket;
- lisensi yang diverifikasi;
- skala dan orientasi;
- status konversi;
- status integrasi;
- status visual QA;
- catatan masalah.

Gunakan status:
- `SOURCE`: file sumber tersedia.
- `LICENSE_VERIFIED`: lisensi dan syarat atribusi sudah diperiksa.
- `CONVERTED`: format target berhasil dibuat.
- `TECH_VALIDATED`: dapat dimuat dan struktur teknisnya benar.
- `INTEGRATED`: benar-benar dipakai dalam scene.
- `VISUALLY_VALIDATED`: sudah diperiksa pada render.
- `BLOCKED`: ada hambatan yang dijelaskan.

Status tidak boleh meloncat. Contoh: file Blender yang baru disalin tetap `SOURCE`, bukan `INTEGRATED`.

---

# 10. Format laporan setiap tahap

Gunakan format berikut setiap selesai satu tahap:

```text
TAHAP:
STATUS: PASS / BLOCKED / NOT STARTED

YANG DIKERJAKAN:
- ...

FILE BERUBAH:
- ...

VALIDASI:
- Perintah:
- Hasil:
- Bukti render/frame:

MASALAH TERSISA:
- ...

KEPUTUSAN YANG DIBUTUHKAN DARI PEMILIK:
- ...

LANGKAH BERIKUTNYA:
- ...
```

Jangan menyembunyikan error lama. Pisahkan error baseline, error baru, dan error yang sudah diperbaiki.

---

# 11. Prompt awal yang harus dijalankan Antigravity

Salin instruksi ini sebagai tugas pertama:

> Baca seluruh `docs/ANTIGRAVITY_MASTER_INSTRUCTIONS.md` sampai selesai. Baca juga `README.md`, `docs/INTEGRATION_STATUS.md`, `ASSET_PIPELINE.md`, `public/asset-manifest.json`, `package.json`, dan seluruh file yang membentuk composition Remotion saat ini.
>
> Jangan langsung membuat adegan baru. Mulai dari **Tahap 0 — Repository audit dan baseline**. Periksa branch, commit, struktur file, aset, lisensi, dependensi, audio, dan kondisi render. Jalankan hanya validasi yang aman. Jangan mengubah `main`.
>
> Setelah audit, buat `docs/ASSET_REGISTER.md` dan `docs/PRODUCTION_ROADMAP.md`, lalu perbarui `docs/INTEGRATION_STATUS.md` berdasarkan bukti aktual. Laporkan file yang benar-benar tersedia, apa yang belum tervalidasi, semua error, serta urutan pekerjaan yang paling aman.
>
> Berhenti setelah Tahap 0 dan berikan laporan dengan format bagian 10. Jangan melanjutkan Tahap 1 sebelum hasil audit ditinjau. Jangan mengklaim aset terintegrasi hanya karena file sudah ada.

---

# 12. Definisi selesai (Definition of Done)

Proyek baru dapat disebut selesai jika seluruh kondisi ini terpenuhi:

1. Video final MP4 1080 × 1920, 30 fps, durasi mengikuti audio asli.
2. Narasi asli utuh, tidak berubah, dan sinkron.
3. Transkrip dan word-level timestamps tersedia.
4. Semua adegan utama terwakili secara visual.
5. Hero assets 3D benar-benar tampil dan lulus pemeriksaan.
6. Karakter ber-rig melakukan gerakan dan interaksi yang meyakinkan.
7. Perangkat memperlihatkan mekanisme kerjanya, bukan hanya tampil sebagai properti.
8. Kamera, pencahayaan, material, dan transisi konsisten.
9. Subtitle, sound design, dan voice-over seimbang.
10. Typecheck, render, contact sheet, frame QA, dan full playback telah diperiksa.
11. Asset register, lisensi, status, dan dokumentasi diperbarui.
12. Branch kerja bersih dari perubahan yang tidak disengaja; `main` tetap tidak tersentuh.

**Prioritas tertinggi:** cerita mudah dipahami, objek terlihat benar, gerak meyakinkan, sinkronisasi tepat, lalu polish sinematik. Jangan mengejar efek mewah sebelum fondasi visual dan teknis lulus.