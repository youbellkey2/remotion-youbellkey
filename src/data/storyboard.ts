import { wordTimings } from "./word-timings";

const FPS = 30;

export type Shot = {
  id: string;
  sentenceId: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  purpose: string;
  visualDescription: string;
  camera: string;
  action: string;
};

function s(sec: number): number {
  return Math.round(sec * FPS);
}

export const shots: Shot[] = [
  // S01 — Live monitor establishing
  {
    id: "shot-01",
    sentenceId: "S01",
    startFrame: s(0.0),
    endFrame: s(6.0),
    durationFrames: s(6.0) - s(0.0),
    purpose: "Mengenalkan sistem kamera pintu → TV, live feed tanpa rekaman",
    visualDescription: "Establishing shot rumah depan, kamera CCTV terpasang di atas pintu, kabel menurun ke dalam ruangan ke TV yang menampilkan live feed",
    camera: "Establishing shot, dolly-in perlahan ke TV",
    action: "Kamera CCTV pan tilt searah pintu, TV menampilkan live gerakan di luar pintu",
  },
  // S02 — Masalah TV hanya live
  {
    id: "shot-02",
    sentenceId: "S02",
    startFrame: s(6.84),
    endFrame: s(9.56),
    durationFrames: s(9.56) - s(6.84),
    purpose: "Menunjukkan keterbatasan sistem live-only",
    visualDescription: "Close-up TV layar menampilkan gerakan di luar pintu, tidak ada indikator rekaman",
    camera: "Close-up pada layar TV, rack focus dari kamera ke TV",
    action: "Teknisi menatap TV, menggelengkan kepala",
  },
  // S03 — Maling lewat saat tidur
  {
    id: "shot-03",
    sentenceId: "S03",
    startFrame: s(10.2),
    endFrame: s(12.66),
    durationFrames: s(12.66) - s(10.2),
    purpose: "Menunjukkan konsekuensi tidak ada rekaman",
    visualDescription: "Scene malam, rumah gelap, maling melintasi sisi belakang rumah yang tidak tertangkap kamera",
    camera: "Wide shot malam, top view rumah",
    action: "Siluet maling berjalan di belakang rumah, kamera CCTV tidak menangkap",
  },
  // S04 — DVR / hard disk
  {
    id: "shot-04",
    sentenceId: "S04",
    startFrame: s(13.14),
    endFrame: s(17.0),
    durationFrames: s(17.0) - s(13.14),
    purpose: "Mengenalkan DVR dan hard disk sebagai penyimpanan rekaman",
    visualDescription: "Teknisi menyambung kabel kamera ke DVR, hard disk terlihat di dalam kotak DVR, indikator rekaman nyala",
    camera: "Medium shot teknisi, close-up DVR dan hard disk",
    action: "Teknisi memasang kabel kamera ke port DVR, menutup casing DVR",
  },
  // S05 — Putar ulang rekaman
  {
    id: "shot-05",
    sentenceId: "S05",
    startFrame: s(17.36),
    endFrame: s(22.3),
    durationFrames: s(22.3) - s(17.36),
    purpose: "Menunjukkan fitur playback rekaman melalui DVR",
    visualDescription: "TV menampilkan playback rekaman dari DVR, timeline progres di layar",
    camera: "Close-up TV menampilkan playback, cut ke DVR dengan indikator berjalan",
    action: "Teknisi menekan tombol play pada DVR, TV berubah dari live menjadi playback",
  },
  // S06 — Blind spot
  {
    id: "shot-06",
    sentenceId: "S06",
    startFrame: s(22.76),
    endFrame: s(26.68),
    durationFrames: s(26.68) - s(22.76),
    purpose: "Menunjukkan blind spot di belakang rumah",
    visualDescription: "Top view rumah, area gelap di belakang tidak terjangkau cakupan kamera, maling melewati area gelap",
    camera: "Top view, orbit perlahan ke belakang rumah",
    action: "Maling berjalan di area gelap (blind spot), kamera statis tidak bergerak",
  },
  // S07 — Kamera multiple, overlap coverage
  {
    id: "shot-07",
    sentenceId: "S07",
    startFrame: s(27.62),
    endFrame: s(33.62),
    durationFrames: s(33.62) - s(27.62),
    purpose: "Solusi blind spot dengan kamera di setiap sisi, coverage overlap",
    visualDescription: "Empat kamera CCTV dipasang di setiap sudut rumah, garis cakupan berwarna saling tumpang tindih",
    camera: "Top view rumah, garis coverage dianimasikan, kamera di setiap sudut pan tilt",
    action: "Kamera di setiap sisi bergerak melingkar, garis coverage overlap di tengah",
  },
  // S08 — Kamera statis, keterlambatan
  {
    id: "shot-08",
    sentenceId: "S08",
    startFrame: s(34.12),
    endFrame: s(40.4),
    durationFrames: s(40.4) - s(34.12),
    purpose: "Keterbatasan kamera statis, pelaku sudah pergi saat rekaman ditonton",
    visualDescription: "Teknisi menonton replay di TV, maling sudah jauh, barang hilang",
    camera: "Close-up TV replay, cut ke wajah teknisi kecewa",
    action: "Teknisi menonton replay, menggeleng, menatap barang yang hilang",
  },
  // S09 — Sensor pintu magnetik
  {
    id: "shot-09",
    sentenceId: "S09",
    startFrame: s(40.84),
    endFrame: s(47.58),
    durationFrames: s(47.58) - s(40.84),
    purpose: "Mengenalkan sensor pintu magnetik, dua lempeng yang saling menempel",
    visualDescription: "Close-up daun pintu dan kusen, dua magnet (lempeng) menempel erat saat pintu tertutup",
    camera: "Macro close-up magnet pada daun pintu dan kusen",
    action: "Dua lempeng magnet berseberangan, kontak penuh saat tertutup",
  },
  // S10 — Pintu dibuka, sirene bunyi
  {
    id: "shot-10",
    sentenceId: "S10",
    startFrame: s(48.02),
    endFrame: s(53.92),
    durationFrames: s(53.92) - s(48.02),
    purpose: "Sensor pintu terpicu saat pintu dibuka, sirene nyala",
    visualDescription: "Pintu dibuka, dua lempeng magnet terpisah, sirene berala, indikator alarm merah nyala",
    camera: "Close-up magnet terpisah, cut ke sirene merah bersinar",
    action: "Magnet daun pintu melengkung menjauh dari magnet kusen, sirene nyala",
  },
  // S11 — Maling pecah jendela
  {
    id: "shot-11",
    sentenceId: "S11",
    startFrame: s(53.92),
    endFrame: s(57.74),
    durationFrames: s(57.74) - s(53.92),
    purpose: "Maling tidak buka pintu tapi pecah jendela, sensor pintu tidak terpicu",
    visualDescription: "Maling melempar batu ke jendela, kacanya pecah, sensor pintu di pintu tidak berd suara",
    camera: "Wide shot sisi rumah, focus pull dari pintu ke jendela",
    action: "Maling melempar batu, kacajendela pecah, pintu tetap tertutup",
  },
  // S12 — Sensor gerak PIR
  {
    id: "shot-12",
    sentenceId: "S12",
    startFrame: s(58.24),
    endFrame: s(66.18),
    durationFrames: s(66.18) - s(58.24),
    purpose: "Mengenalkan sensor gerak PIR dengan zona deteksi berlapis",
    visualDescription: "PIR di pojok ruangan, lensa Fresnel terlihat, zona deteksi berbentuk kerucut berlapis di ruangan",
    camera: "Close-up PIR, visualisasi zona deteksi sebagai grid berlapis",
    action: "Lensa Fresnel berputar perlahan, zona deteksi menyeluruh ruangan",
  },
  // S13 — Sumber panas melintasi zona, alarm
  {
    id: "shot-13",
    sentenceId: "S13",
    startFrame: s(66.54),
    endFrame: s(76.06),
    durationFrames: s(76.06) - s(66.54),
    purpose: "Sumber panas (badan orang) melintasi zona PIR, alarm bunyi",
    visualDescription: "Siluet orang bergerak melintasi zona deteksi PIR, zona menyala merah, alarm berbunyi",
    camera: "Medium shot ruangan, PIR di pojok, zone overlay berwarna",
    action: "Orang berjalan melintasi zona PIR, alarm nyala, indikator merah berkedip",
  },
  // S14 — Listrik padam
  {
    id: "shot-14",
    sentenceId: "S14",
    startFrame: s(76.6),
    endFrame: s(81.12),
    durationFrames: s(81.12) - s(76.6),
    purpose: "Pemadaman listrik menyebabkan kamera dan DVR mati",
    visualDescription: "Hujan deras, lampu rumah padam, kamera dan DVR mati, layar TV hitam",
    camera: "Wide shot rumah malam, dolly-in ke panel listrik yang mati",
    action: "Lampu padam, indikator kamera dan DVR padam",
  },
  // S15 — UPS
  {
    id: "shot-15",
    sentenceId: "S15",
    startFrame: s(81.86),
    endFrame: s(90.82),
    durationFrames: s(90.82) - s(81.86),
    purpose: "UPS menyimpan daya saat listrik ada, menyala saat listrik padam",
    visualDescription: "Listrik AC masuk ke UPS, baterai mengecas, saat listrik padam UPS menyuplai kamera dan DVR",
    camera: "Close-up UPS, indikator baterai dan daya, alur sinyal dari stopkontak ke UPS ke perangkat",
    action: "UPS alihkan sumber daya dari AC ke baterai, kamera dan DVR tetap nyala",
  },
  // S16 — Night vision
  {
    id: "shot-16",
    sentenceId: "S16",
    startFrame: s(91.36),
    endFrame: s(103.7),
    durationFrames: s(103.7) - s(91.36),
    purpose: "Kamera malam dengan LED inframerah, tampilan hitam putih",
    visualDescription: "Scene malam total, kamera menyala, LED IR merah reduk di sekitar lensa, layar kamera hitam putih",
    camera: "Close-up kamera malam, LED IR berkedip, cut ke tampilan night vision hitam-putih",
    action: "LED IR menyala reduk, kamera beralih ke mode night vision",
  },
  // S17 — IR lampu inframerah
  {
    id: "shot-17",
    sentenceId: "S17",
    startFrame: s(104.04),
    endFrame: s(108.82),
    durationFrames: s(108.82) - s(104.04),
    purpose: "LED inframerah membantu kamera melihat dalam gelap",
    visualDescription: "LED inframerah menyala di sekitar lensa kamera, tampilan kamera terang seperti siang",
    camera: "Close-up LED IR, split view mata manusia vs kamera",
    action: "LED IR menyala, tampilan kamera berwarna hitam-putih terang",
  },
  // S18 — IR-cut filter siang
  {
    id: "shot-18",
    sentenceId: "S18",
    startFrame: s(109.64),
    endFrame: s(114.5),
    durationFrames: s(114.5) - s(109.64),
    purpose: "Filter IR menahan cahaya inframerah pada siang hari",
    visualDescription: "Siang hari, cahaya matahari menyebabkan warna ngacok pada kamera tanpa filter, kamera dengan filter IR normal",
    camera: "Split view kamera tanpa filter vs dengan filter IR",
    action: "Filter IR bergerak menahan cahaya IR, warna gambar normal",
  },
  // S19 — IR-cut filter mekanisme
  {
    id: "shot-19",
    sentenceId: "S19",
    startFrame: s(115.06),
    endFrame: s(121.82),
    durationFrames: s(121.82) - s(115.06),
    purpose: "Filter IR bergerak di belakang lensa, siang vs malam",
    visualDescription: "Di belakang lensa kamera ada kaca filter yang geser, siang filter menahan IR, malam filter geser",
    camera: "Macro close-up di belakang lensa, filter bergerak dengan klik",
    action: "Filter IR bergeser dari jalur optik siang ke malam dengan suara klik",
  },
  // S20 — IR-click, hitam putih
  {
    id: "shot-20",
    sentenceId: "S20",
    startFrame: s(122.36),
    endFrame: s(128.14),
    durationFrames: s(128.14) - s(122.36),
    purpose: "Filter IR klik, gambar berubah menjadi hitam putih",
    visualDescription: "Kamera malam, filter IR bergeser, suara klik, layar berubah dari warna menjadi hitam putih",
    camera: "Close-up kamera, tampilan layar berubah warna → hitam putih",
    action: "Filter klik, gambar berubah mode",
  },
  // S21 — Pantulan kaca jendela
  {
    id: "shot-21",
    sentenceId: "S21",
    startFrame: s(128.46),
    endFrame: s(136.68),
    durationFrames: s(136.68) - s(128.46),
    purpose: "Jangan pasang kamera di balik kaca jendela karena pantulan",
    visualDescription: "Kamera di balik kaca jendela, pantulan lampu ruangan pada kaca, gambar putih semua, solusi: pasang di luar kaca",
    camera: "Dari dalam ruangan melihat kamera di balik kaca dengan pantulan, cut ke kamera di luar",
    action: "Pantulan cahaya pada kaca, kamera dipindahkan ke luar jendela",
  },
  // S22 — Penutup
  {
    id: "shot-22",
    sentenceId: "S22",
    startFrame: s(137.42),
    endFrame: s(141.48),
    durationFrames: s(141.48) - s(137.42),
    purpose: "Penutup, rumah sudah lengkap sistem CCTV, pertanyaan pemancing",
    visualDescription: "Rumah lengkap dengan semua perangkat: kamera, DVR, sensor pintu, PIR, sirene, UPS",
    camera: "Establishing shot rumah, zoom out perlahan",
    action: "Semua perangkat aktif, indikator normal, end card",
  },
];

export const totalFrames = shots[shots.length - 1].endFrame;
export const voEndFrame = s(141.48);
export const outroBufferFrames = s(142.29) - s(141.48);
