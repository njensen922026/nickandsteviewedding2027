// Paste this into Extensions > Apps Script on your Google Sheet.
// Deploy as a Web App (Execute as: Me, Who has access: Anyone) and
// use the resulting URL as SCRIPT_URL in js/script.js.

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('RSVPs')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('RSVPs');

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Attending', 'Guests', 'Dietary Notes']);
  }

  var p = e.parameter;

  sheet.appendRow([
    new Date(),
    p.name || '',
    p.email || '',
    p.attending || '',
    p.guests || '',
    p.dietary || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
