# Audit video 05_beton_romawi (sebelum render)
Urutan yang dijalankan: riset dan cek fakta (Science Advances 2023, MIT) -> naskah -> perbandingan dengan 19 poin, poin tambahan tema, dan video acuan -> storyboard + peta tokoh -> bangun -> `npm run audit` (23 PASS, 1 WARN, 0 FAIL) -> cek sintaks dan tipe.

## Perbandingan dengan video acuan terdekat
| Acuan | Yang dipelajari | Diterapkan di beton Romawi |
|---|---|---|
| 03 Jam seismograf kuno | mekanisme dilihat dari dalam, cahaya hangat di adegan gelap, benda fantasi | adegan gelap DI DALAM retakan: bongkahan putih bercahaya, tetes air, kalsium mengendap |
| 12 Garam tambang | cerita "tipuan" dengan topi-topi khas, makro batu | topi laurel, pileus, helm; makro bongkahan putih pada beton |
| 11 Kapal perang zebra | ahli vs pekerja yang kocak, wajah ekspresif | mandor modern menuduh tukang batu "ceroboh" |
| 06 Haluan bulb kapal | label dan plat di dunia, angka besar | plat ADMIR MASIC, 2 MINGGU, 8%, DENGAN/TANPA KAPUR TOHOR |
| 04 Rel gurun | kamera terbang menyusuri struktur besar | crane naik-turun di depan Pantheon |
Pembeda: tiga dunia (halaman Romawi, dalam retakan, laboratorium) dalam satu video, dan perbandingan lab berdampingan.

## 19 poin
| # | Kriteria | Status | Bukti / temuan |
|---|---|---|---|
| 1 | Resolusi 1080p 9:16 | OK | komposisi Video 1080x1920; render PNG crf 14; `quality.py` setelah render |
| 2 | Gerak kamera | OK | 32 kunci, 0 statis; crane, roll, zoom-in |
| 3 | Pola kamera | OK | ECU+CU 38%, WS 9%, ada adegan dari dalam retakan |
| 4 | Suara | BELUM | narasi belum direkam |
| 5 | Caption | OK | 74 px, y=70,3%, kata kunci kuning |
| 6 | Warna | RENDER | terakota, marmer krem, biru Mediterania, putih lab; emas saat senja |
| 7 | Karakter | OK | 5 tokoh baru, siluet berbeda |
| 8 | Kostum | OK, cek visual | laurel, pileus, helm kuning, jas lab, tunik |
| 9 | Aksi | OK | 13 aksi berbeda |
| 10 | Latar | OK | halaman Romawi + Pantheon, dalam retakan (gelap), laboratorium, bangunan modern retak, pabrik semen |
| 11 | Efek | OK | uap kolam panas, asap pabrik dan gunung, tetes air, kalsium mengendap, debu, serpihan jatuh |
| 12 | Ekspresi | OK | 7 ekspresi |
| 13 | Tokoh tambahan | OK | arsitek dan kuli sebagai figuran cerita Romawi |
| 14 | Adegan per shot | OK | 17 beat, 32 kunci, shot terpendek 0,8 s |
| 15 | Properti | OK | dinding beton berbongkahan, retakan yang menutup, kolam, kantong, sampel lab, plat, stempel, papan 8% |
| 16 | Komposisi | RENDER | `npm run gates` |
| 17 | HD tanpa blur | OK | `SHARP = true`, tanpa `dof:` |
| 18 | Ritme cut | OK | satu cut tiap 1,77 s |
| 19 | Grafik HD | OK | semua label digambar 3x |
Poin 20 (variasi) PASS: tokoh 0% sama dengan video lain, kit `romawi` baru, tanda tangan kamera berjarak 1,37 dari video terdekat, 5 siluet, topi berbeda. Poin 21-29: `THEME.md`.

## Temuan saat audit dan perbaikannya
- Insert makro awalnya 50% (ECU+CU), di atas batas 45%: empat kunci diubah ke MS/MCU, sekarang 38%.
- Naskah memakai klaim yang masih hipotesis: ditandai stempel HIPOTESIS dan satu beat khusus; bukti terkuat disebut berasal dari uji laboratorium pada beton modern.

## Kesiapan
Kode lolos sintaks dan cek tipe TypeScript; belum pernah dirender (sandbox tanpa internet). Yang paling mungkin perlu diperbaiki setelah render pertama: bentuk topi laurel, pileus, dan helm; pencahayaan adegan retakan; skala Pantheon di latar; posisi plat di laboratorium.
