/**
 * OPSIONAL: mencatat nilai peserta ke tab "Hasil" di Google Sheet bank soal.
 * Cara pasang:
 * 1. Buka Google Sheet bank soal > Ekstensi > Apps Script.
 * 2. Hapus isi Code.gs, tempel seluruh kode ini, lalu Simpan.
 * 3. Terapkan > Deployment baru > jenis "Aplikasi web".
 *    Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja.
 * 4. Salin URL Web App, tempel ke APPS_SCRIPT_URL di config.js.
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Hasil') || ss.insertSheet('Hasil');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['waktu', 'nama', 'no_peserta', 'mode', 'twk', 'tiu', 'tkp', 'total', 'status', 'durasi_menit']);
  }
  var bersih = function (v) { return String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, 100); };
  sh.appendRow([new Date(), bersih(d.nama), bersih(d.no_peserta), bersih(d.mode),
    d.twk, d.tiu, d.tkp, d.total, bersih(d.status), d.durasi_menit]);
  return ContentService.createTextOutput('ok');
}
