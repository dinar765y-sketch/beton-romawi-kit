# Audit video 04_pinisi_kulit_dulu (sebelum render)
Urutan yang dijalankan: riset dan cek fakta -> naskah -> perbandingan dengan 19 poin, poin tambahan tema, dan video acuan -> storyboard -> bangun -> `npm run audit` (23 PASS, 1 WARN, 0 FAIL) -> cek sintaks dan tipe.

## Perbandingan dengan video acuan terdekat
| Acuan | Yang dipelajari | Diterapkan di pinisi |
|---|---|---|
| 06 Haluan bulb kapal | label dan gelembung di dunia ("NO DIP"), makro lambung, dermaga | label LUNAS / KULIT DULU / RANGKA, makro pasak, galangan pantai |
| 11 Kapal perang zebra | pekerja kocak dengan wajah ekspresif, deretan banyak kapal, sudut intip (periskop) | tiga lambung latar pada tahap berbeda, wajah ekspresif, adegan intip dari dalam lambung |
| 16 Meriam bajak laut | kamera menerus mengikuti benda, tiap "level" naik | orbit mengikuti lambung yang tumbuh; shot peluncuran lebar |
| 03 Jam seismograf | mekanisme dilihat dari dalam, cahaya hangat di adegan gelap | lampu minyak di dalam lambung, rangka naik saat gelap |
| 04 Rel gurun | garis pemandu menuju subjek | tali tarik dan garis pantai menuju lambung |
Pembeda dari semua acuan: urutan konstruksi tumbuh bertahap (lunas, papan, pasak, rangka) sebagai alur utama.

## 19 poin
| # | Kriteria | Status | Bukti / temuan |
|---|---|---|---|
| 1 | Resolusi 1080p 9:16 | OK | komposisi Video 1080x1920; render PNG crf 14; `quality.py` setelah render |
| 2 | Gerak kamera | OK | 35 kunci, 0 statis |
| 3 | Pola kamera | OK | ECU+CU 35%, WS 12%, ada adegan dari dalam |
| 4 | Suara | BELUM | narasi belum direkam |
| 5 | Caption | OK | 74 px, y=70,3%, kata kunci kuning (`HILITE`) |
| 6 | Warna | RENDER | palet: pasir, teal laut, cokelat kayu, merah passapu; emas saat senja |
| 7 | Karakter | OK | 6 tokoh baru, siluet berbeda |
| 8 | Kostum | OK, cek visual | topi passapu, peci, cap; tukang berbaju kerja, pejabat safari |
| 9 | Aksi | OK | 13 aksi berbeda |
| 10 | Latar | OK | galangan pantai, dalam lambung (gelap), laut, papan label, kapal di laut |
| 11 | Efek | SEBAGIAN | asap kapal modern, gelombang laut bergerak; percikan peluncuran belum |
| 12 | Ekspresi | OK | 7 ekspresi |
| 13 | Tokoh tambahan | OK | sambalu, pejabat, anak, kampung penarik tali (12 figur) |
| 14 | Adegan per shot | OK | 18 beat, 35 kunci, shot terpendek >= 0,75 s |
| 15 | Properti | OK | lunas, papan, pasak, rangka, mangkuk upacara, tali, perancah, papan layar, stempel |
| 16 | Komposisi | RENDER | `npm run gates` |
| 17 | HD tanpa blur | OK | `SHARP = true`, tanpa `dof:` |
| 18 | Ritme cut | OK | satu cut tiap 1,54 s |
| 19 | Grafik HD | OK | semua label digambar 3x |
Poin 20 (variasi) PASS: tokoh 0% sama, kit berbeda, tanda tangan kamera berjarak 0,97 dari video lain, 6 siluet, topi berbeda. Poin 21-29: `THEME.md`.

## Temuan saat audit dan perbaikannya
- Cek tipe menemukan baris bentuk kepala enam tokoh baru tertukar tabel (nama properti ganda): dipindahkan ke `SHAPES`.
- Audit menemukan 7 kunci kamera berdurasi 0,26-0,6 detik (FAIL) dan ritme 1,34 detik: digabung, kini 35 kunci dan minimum 0,87 detik.
- Klaim "tanpa gambar kerja" ternyata diperdebatkan (Horst Liebner menyebutnya keliru): naskah menjadikannya beat tersendiri (mitos, liebner, pola) dengan atribusi.

## Kesiapan
Kode lolos sintaks dan cek tipe; belum pernah dirender (sandbox tanpa internet). Yang paling mungkin perlu diperbaiki setelah render pertama: bentuk topi passapu dan peci, pencahayaan dalam lambung, posisi label, dan skala kampung penarik tali.
