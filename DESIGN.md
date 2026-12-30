# DESIGN.md

Arah visual dokumentasi PTNMu. Sumber: banner resmi dan logo PTNMu di https://github.com/PTNMu.

## Identitas

- Produk: dokumentasi REST API PTNMu untuk pelajar, peneliti, dan developer.
- Watak: tenang, terbuka, dan jelas. Halaman ini alat kerja, bukan halaman promosi.
- Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.
- Design Read: dokumentasi API untuk pengguna teknis Indonesia, dengan bahasa visual PTNMu (tinta navy di atas kertas putih, sorot cyan, aksen perunggu), dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Palet

Diambil dari banner dan avatar resmi PTNMu.

| Token | Nilai | Peran |
| --- | --- | --- |
| Navy | `#00002a` | Teks utama dan judul di mode terang |
| Perunggu | `#7a4712` | Aksen tautan dan status aktif di mode terang (kontras 7.67:1 di atas putih) |
| Cyan | `#c7ebf2` | Sorot penanda judul (motif sapuan kuas dari banner) |
| Peach | `#ffdbc4` | Sorotan lembut dan aksen di mode gelap |
| Arang | `#1d1f1c` | Latar mode gelap, diambil dari kartu logo |
| Kertas | `#ffffff` / `#f8f6f1` | Latar mode terang |

Alasan: palet mengikuti aset merek yang sudah ada, bukan bawaan AI. Perunggu dipakai sebagai satu aksen utama; cyan hanya muncul pada sorot judul dan label metode GET.

## Tipografi

- Sans sistem untuk teks dan judul. Alasan: halaman harus ringan tanpa unduhan font eksternal; identitas dibawa oleh warna, logo, dan sorotan judul.
- Mono sistem untuk kode dan path endpoint. Alasan: path dan JSON harus terbaca karakter per karakter.

## Layout dan gerak

- Sidebar referensi mengikuti urutan kerja pengguna: mulai, referensi endpoint, skema data.
- Tabel dipakai untuk daftar endpoint dan kolom response karena kontennya memang tabular.
- Tidak ada animasi selain transisi hover dan bukaan bawaan Starlight. MOTION 1.
- Mode terang dan gelap sama-sama aktif dan memakai token yang sama.

## Aset

- Logo lengkap: `src/assets/logo-ptnmu.png` (avatar resmi organisasi PTNMu).
- Mark header: `src/assets/logo-mark.png` (potongan mark dari avatar resmi).
- Favicon: `public/favicon.png` (mark yang sama).
- Tidak ada ilustrasi, avatar, atau foto buatan.
