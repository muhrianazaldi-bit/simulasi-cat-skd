# Simulasi CAT SKD CPNS (web + Google Sheet)

## Isi folder
- `index.html` – aplikasi web CAT (buka langsung di browser).
- `config.js` – pengaturan: ID Google Sheet, jumlah soal, waktu, passing grade.
- `soal-bawaan.js` + `soal-tambahan-twk.js` / `-tiu.js` / `-tkp.js` – 300 soal cadangan (TWK 80, TIU 100, TKP 120), dipakai bila Sheet tidak terbaca. Soal tambahan disusun mengikuti kisi-kisi SKD KepmenPANRB dan pola materi 2023–2025 (bukan soal asli BKN, yang bersifat rahasia).
- `bank-soal.csv` – salinan 300 soal untuk di-impor ke Google Sheet lain.
- 15 soal TIU figural bergambar (deret, analogi, ketidaksamaan); gambarnya ada di folder `gambar/` dan berkas `soal-figural.js`.
- `apps-script.gs` – opsional, untuk mencatat nilai peserta ke tab **Hasil**.

## Format Google Sheet (tab "Soal")
| kolom | isi |
|---|---|
| kategori | TWK / TIU / TKP |
| subtes | misalnya Pancasila, Deret, Pelayanan Publik |
| pertanyaan | teks soal |
| opsi_a … opsi_e | lima pilihan jawaban |
| kunci | huruf jawaban benar (khusus TWK & TIU) |
| skor_a … skor_e | skor 1–5 tiap pilihan (khusus TKP) |
| pembahasan | penjelasan (boleh kosong) |
| gambar | gambar soal (boleh kosong), lihat "Soal bergambar" di bawah |

## Soal bergambar

- Kolom **gambar** (P) berisi gambar yang tampil di bawah pertanyaan.
- Kolom **opsi_a..opsi_e** juga boleh berisi gambar; pilihan jawaban akan tampil sebagai gambar.
- Isi sel dengan salah satu:
  - nama file di folder web, mis. `gambar/f01-soal.svg` (file diunggah ke repo GitHub, folder `gambar/`);
  - link Google Drive ke file gambar yang dibagikan "Siapa saja yang memiliki link";
  - link `https://` langsung ke file .png/.jpg/.svg/.webp/.gif.

Tambah soal cukup dengan menambah baris. Bila bank lebih besar dari jumlah soal ujian, soal diambil acak tiap sesi. Urutan pilihan juga diacak.

## Agar web membaca Sheet
Bagikan Sheet: **Bagikan > Akses umum > Siapa saja yang memiliki link > Pelihat**.
Tanpa itu web otomatis memakai bank soal bawaan.

## Menambah soal dengan Claude
Minta Claude: "Buatkan 20 soal TIU deret angka sesuai format kolom Sheet bank soal CAT", lalu tempel hasilnya ke Sheet (atau minta Claude langsung menulis ke Sheet lewat konektor Google Sheets).

## Online
- Web: https://cpnscat.my.id (domain Hostinger, aktif s.d. 12-12-2029; DNS: 4 record A @ ke 185.199.108-111.153 + CNAME www ke muhrianazaldi-bit.github.io)
- Alamat lama https://muhrianazaldi-bit.github.io/simulasi-cat-skd/ otomatis dialihkan ke domain.
- Repo: https://github.com/muhrianazaldi-bit/simulasi-cat-skd (GitHub Pages dari branch `main`)
- Mengubah soal di Google Sheet tidak perlu unggah ulang (setelah Sheet dibagikan publik).
- Mengubah kode: commit lalu `git push`; GitHub Pages memperbarui web dalam ±1 menit.

## Menu, Papan Peringkat, dan Komentar & Saran
- Menu atas: Home, Papan Peringkat (`#peringkat`), Aturan BKN (`#aturan`), Komentar & Saran (`#komentar`).
- Papan Peringkat dibaca dari tab **Hasil** (`HASIL_GID` di config.js). Peserta yang menghapus centang "Tampilkan nama saya" tercatat `tidak` di kolom `peringkat` dan tidak ditampilkan.
- Komentar dikirim lewat Apps Script ke tab **Komentar** (`KOMENTAR_GID`) dan dibaca kembali dari sana.
  - Sembunyikan komentar: isi kolom `sembunyikan` dengan `ya`.
  - Balas komentar: isi kolom `balasan`; teksnya tampil sebagai "Admin: …".
- Setelah mengganti kode apps-script.gs: Terapkan > Kelola deployment > pensil > Versi baru > Terapkan (URL tetap sama).
