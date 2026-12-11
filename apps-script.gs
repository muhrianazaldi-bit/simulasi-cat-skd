/**
 * OPSIONAL: mencatat nilai peserta ke tab "Hasil" dan komentar/saran ke tab "Komentar"
 * di Google Sheet bank soal.
 * Cara pasang (pertama kali):
 * 1. Buka Google Sheet bank soal > Ekstensi > Apps Script.
 * 2. Hapus isi Code.gs, tempel seluruh kode ini, lalu Simpan.
 * 3. Terapkan > Deployment baru > jenis "Aplikasi web".
 *    Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja.
 * 4. Salin URL Web App, tempel ke APPS_SCRIPT_URL di config.js.
 * Cara memperbarui (URL tetap sama):
 *    Tempel kode baru > Simpan > Terapkan > Kelola deployment > ikon pensil >
 *    Versi: "Versi baru" > Terapkan.
 *
 * Moderasi komentar: isi kolom "sembunyikan" dengan "ya" agar komentar tidak tampil di web,
 * dan isi kolom "balasan" untuk menampilkan balasan admin di bawah komentar.
 * Peserta yang tidak mau tampil di Papan Peringkat tercatat "tidak" di kolom "peringkat".
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var bersih = function (v, n) { return String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, n || 100); };
  var angka = function (v) { return v === '' || v == null || isNaN(+v) ? '' : +v; };

  if (d.tipe === 'komentar') {
    var isi = String(d.isi || '').trim();
    if (!isi || d.situs) return ContentService.createTextOutput('abaikan'); // kosong atau bot (honeypot)
    var kom = ss.getSheetByName('Komentar') || ss.insertSheet('Komentar');
    if (kom.getLastRow() === 0) kom.appendRow(['waktu', 'nama', 'jenis', 'isi', 'balasan', 'sembunyikan']);
    var jenis = d.jenis === 'Saran' ? 'Saran' : 'Komentar';
    kom.appendRow([new Date(), bersih(d.nama || 'Anonim', 40), jenis, bersih(isi, 600), '', '']);
    return ContentService.createTextOutput('ok');
  }

  var sh = ss.getSheetByName('Hasil') || ss.insertSheet('Hasil');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['waktu', 'nama', 'no_peserta', 'mode', 'twk', 'tiu', 'tkp', 'total', 'status', 'durasi_menit', 'peringkat']);
  } else if (sh.getRange(1, 11).getValue() === '') {
    sh.getRange(1, 11).setValue('peringkat');
  }
  sh.appendRow([new Date(), bersih(d.nama), bersih(d.no_peserta), bersih(d.mode),
    angka(d.twk), angka(d.tiu), angka(d.tkp), angka(d.total), bersih(d.status), angka(d.durasi_menit),
    d.peringkat === 'tidak' ? 'tidak' : 'ya']);
  return ContentService.createTextOutput('ok');
}
