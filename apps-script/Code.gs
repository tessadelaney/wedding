// Tessa & Delaney wedding RSVP backend.
// Lives in the guest-list Google Sheet: Extensions -> Apps Script.
// Deploy: New deployment -> Web app -> Execute as Me -> Access: Anyone.
function doGet(e) {
  var name = (e.parameter.name || '').trim().toLowerCase();
  var out = { found: false };
  if (name) {
    var rows = SpreadsheetApp.getActive().getSheetByName('Guests').getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][1]).trim().toLowerCase() == name) {
        var house = String(rows[i][0]);
        var guests = [];
        for (var j = 1; j < rows.length; j++) {
          if (String(rows[j][0]) == house) guests.push(String(rows[j][1]));
        }
        out = { found: true, household: house, guests: guests };
        break;
      }
    }
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName('Responses') || ss.insertSheet('Responses');
  if (sh.getLastRow() == 0) sh.appendRow(['Timestamp','Household','Event','Guest','Attending','Meal','Allergies','Song']);
  (d.rows || []).forEach(function(r) {
    sh.appendRow([new Date(), d.household, d.event, r.guest, r.attending, r.meal || '', r.allergies || '', d.song || '']);
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
