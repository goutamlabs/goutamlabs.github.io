/**
 * Google Apps Script — Save GoutamLabs Inquiry Form submissions to Google Sheets
 * and email goutam.jain.tech@gmail.com on every new submission.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Simple spam guard: ignore empty or bot-honeypot submissions
    if (data.website || !data.name || !data.email || !data.message) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: 'ignored' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.intent || '',
      data.name || '',
      data.email || '',
      data.organization || '',
      data.message || '',
      data.source || '',
    ]);

    // Email notification to you on every submission
    MailApp.sendEmail({
      to: 'goutam.jain.tech@gmail.com',
      replyTo: data.email,
      subject: '[GoutamLabs · ' + (data.intent || 'Inquiry') + '] ' + data.name,
      body:
        'Topic: ' + (data.intent || 'N/A') + '\n' +
        'Name: ' + data.name + '\n' +
        'Email: ' + data.email + '\n' +
        'Organization: ' + (data.organization || 'N/A') + '\n' +
        'Source: ' + (data.source || 'goutamlabs.github.io') + '\n\n' +
        'Message:\n' + data.message
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
