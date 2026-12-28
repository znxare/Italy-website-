/* Saves each name and number from the website into this Google Sheet and emails you.
   Paste into Extensions > Apps Script of a new Google Sheet. Steps are in HOW-TO.md */
function doPost(e) {
  const reply = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    // plain text only, so nobody can put a formula into your sheet
    const clean = (v, n) => String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
    const name = clean(d.name, 60), phone = clean(d.phone, 17);
    if (!name || !/^\+\d{8,15}$/.test(phone)) return reply({ ok: false });
    lock.waitLock(8000);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (!sheet.getLastRow()) sheet.appendRow(['When', 'Name', 'WhatsApp', 'Language', 'From', 'Contacted?']);
    const row = sheet.getLastRow() + 1;
    sheet.getRange(row, 2, 1, 4).setNumberFormat('@').setValues([[name, phone, clean(d.language, 20), clean(d.page, 20)]]);
    sheet.getRange(row, 1).setValue(new Date());
    SpreadsheetApp.flush();
    try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New student: ' + name, name + '\n' + phone + '\nhttps://wa.me/' + phone.slice(1)); } catch (_) {}
    return reply({ ok: true });
  } catch (_) {
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}
