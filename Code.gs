const FIELDS = ["name","fatherName","gender","phone","address","email","aadhaar","houseTaxId"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const p = e.parameter;
    if (FIELDS.some(f => !p[f]) || !/^\d{12}$/.test(p.aadhaar) || !/^[6-9]\d{9}$/.test(p.phone)) {
      return reply({ ok: false, error: "Invalid data" });
    }
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Time","Name","Father Name","Gender","Phone","Address","Email","Aadhaar","House Tax ID"]);
    }
    // The leading apostrophe stores input as text, never as a formula
    sheet.appendRow([new Date(), ...FIELDS.map(f => "'" + p[f])]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
