/**
 * Google Apps Script — Save GoutamLabs Inquiry Form submissions to Google Sheets (Google Drive)
 *
 * Setup:
 * 1. Create a Google Sheet in Google Drive (e.g. "GoutamLabs Inquiries").
 * 2. Add headers in Row 1: Timestamp | Intent | Name | Email | Organization | Message | Source
 * 3. Open Extensions -> Apps Script, paste this code, and save.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into CONFIG.GOOGLE_SHEETS_WEBAPP_URL in script.js.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.intent || '',
      data.name || '',
      data.email || '',
      data.organization || '',
      data.message || '',
      data.source || '',
    ]);

    // Optional: send yourself an email notification on every new lead
    // MailApp.sendEmail({
    //   to: 'goutam.jain.tech@gmail.com',
    //   subject: '[GoutamLabs] New ' + (data.intent || 'Inquiry') + ' from ' + (data.name || 'Visitor'),
    //   body: 'Name: ' + data.name + '\nEmail: ' + data.email + '\nOrg: ' + data.organization + '\n\n' + data.message
    // });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
