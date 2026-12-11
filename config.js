// ===== PENGATURAN SIMULASI CAT SKD =====
window.CAT_CONFIG = {
  // ID Google Sheet bank soal (bagian di antara /d/ dan /edit pada link Sheet).
  // Sheet harus dibagikan "Siapa saja yang memiliki link: Pelihat".
  // Kosongkan ('') untuk memakai bank soal bawaan (soal-bawaan.js).
  SHEET_ID: '1RzO2S_5eLLulT7TqrVV_oWCEFIJvkWaWS9aoaTFpZ-Y',
  SHEET_TAB: 'Soal',
  // gid tab "Soal" (angka setelah #gid= di link Sheet saat tab Soal dibuka).
  SHEET_GID: '1919067366',
  // gid tab "Hasil" (untuk Papan Peringkat) dan tab "Komentar" (untuk Komentar & Saran).
  HASIL_GID: '1580769263',
  KOMENTAR_GID: '724336718',
  // Zona waktu Google Sheet (File > Setelan > Zona waktu), untuk menampilkan waktu komentar dengan benar.
  ZONA_SHEET: 'Asia/Jakarta',

  // Opsional: URL Web App Google Apps Script (lihat apps-script.gs) untuk
  // menyimpan nilai peserta ke tab "Hasil". Kosongkan jika tidak dipakai.
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzb7Md-QMTpNYrnqtJ34m6p8K-Q8bZkhxkO2Kx1TQGvbP23NsvsUdujQHa_ie5ebXOHQA/exec',

  // Link donasi (Saweria, Trakteer, Sociabuzz, dll). Kosongkan untuk menyembunyikan tombol donasi.
  DONASI_URL: 'https://saweria.co/appreciation',
  DONASI_TEKS: 'Traktir kopi',

  // Aturan SKD (Kepmenpan RB): jumlah soal, waktu, dan nilai ambang batas.
  JUMLAH: { TWK: 30, TIU: 35, TKP: 45 },
  DURASI_MENIT: 100,
  PASSING_GRADE: { TWK: 65, TIU: 80, TKP: 166 }
};
