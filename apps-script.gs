/**
 * Google Apps Script - penerima data formulir Roti Pagi
 * Dipasang di: Google Sheets > Extensions > Apps Script (file Code.gs)
 *
 * Dua formulir mengirim data ke dua sheet (tab) berbeda pada satu spreadsheet:
 *   - "Kue Custom"        <- formulir Pemesanan Kue Custom
 *   - "Pemesanan Online"  <- formulir Pemesanan Online
 */
const KONFIGURASI = {
  "Kue Custom": {
    header: ["Timestamp", "Nama Lengkap", "Jenis Kue", "Tanggal Pengambilan", "Jumlah Pesanan", "Nomor WhatsApp"],
    field:  ["nama", "jenis_kue", "tanggal", "jumlah", "whatsapp"]
  },
  "Pemesanan Online": {
    header: ["Timestamp", "Nama Lengkap", "Pilihan Produk", "Jumlah", "Metode Pengambilan", "Nomor WhatsApp"],
    field:  ["nama", "produk", "jumlah", "metode", "whatsapp"]
  }
};

// Jalankan sekali dari editor (pilih fungsi initialSetup > Run) untuk membuat sheet dan judul kolom
function initialSetup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(KONFIGURASI).forEach(function (nama) {
    let sh = ss.getSheetByName(nama) || ss.insertSheet(nama);
    if (sh.getLastRow() === 0) {
      sh.appendRow(KONFIGURASI[nama].header);
      sh.getRange(1, 1, 1, KONFIGURASI[nama].header.length).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
  });
}

function doPost(e) {
  const kunci = LockService.getScriptLock();
  try {
    kunci.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const namaSheet = e.parameter.sheet;
    const konfig = KONFIGURASI[namaSheet];
    if (!konfig) { throw new Error("Sheet tidak dikenal: " + namaSheet); }

    const sh = ss.getSheetByName(namaSheet);
    const baris = [new Date()].concat(konfig.field.map(function (f) { return e.parameter[f] || ""; }));
    sh.appendRow(baris);
    // kolom Nomor WhatsApp (kolom terakhir) disimpan sebagai teks agar angka 0 di depan tidak hilang
    const kolomWA = konfig.header.length;
    sh.getRange(sh.getLastRow(), kolomWA).setNumberFormat("@").setValue(e.parameter.whatsapp || "");

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    kunci.releaseLock();
  }
}
