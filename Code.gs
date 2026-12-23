/**
 * PBP CPA — Website Lead Capture
 * Saves inquiries to the supplied spreadsheet and emails a notification.
 */
const SPREADSHEET_ID = '1d-eILYgKmiwXBrFFTxEqOnsHwOTF2iozPPWDmji-4rs';
const SHEET_NAME = 'Website Leads';
const NOTIFICATION_EMAIL = 'pbpacctgandtaxservices@gmail.com';

const HEADERS = [
  'Submitted At', 'Lead ID', 'Full Name', 'Email', 'Phone / Viber',
  'Service Needed', 'Business Details / Message', 'Lead Status',
  'Follow-up Date', 'Internal Notes', 'Website Source'
];

function doPost(e) {
  try {
    const data = (e && e.parameter) ? e.parameter : {};

    // Ignore spam submissions caught by the hidden honeypot field.
    if (String(data.website || '').trim() !== '') {
      return jsonOutput_({ ok: true });
    }

    const name = clean_(data.name, 150);
    const email = clean_(data.email, 254);
    const phone = clean_(data.phone, 60);
    const service = clean_(data.service, 120);
    const message = clean_(data.message, 5000);
    const source = clean_(data.source, 500);

    if (!name || !service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonOutput_({ ok: false, error: 'Invalid required fields.' });
    }

    // Basic repeat-submit throttling by email address.
    const cache = CacheService.getScriptCache();
    const throttleKey = 'lead_' + email.toLowerCase().replace(/[^a-z0-9]/g, '_');
    if (cache.get(throttleKey)) {
      return jsonOutput_({ ok: false, error: 'Recent inquiry already received.' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(15000);

    let submittedAt;
    let leadId;
    try {
      const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

      if (sheet.getLastRow() === 0) {
        sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, HEADERS.length)
          .setBackground('#0B2545')
          .setFontColor('#FFFFFF')
          .setFontWeight('bold');
        sheet.autoResizeColumns(1, HEADERS.length);
      }

      submittedAt = new Date();
      leadId = Utilities.getUuid();
      sheet.appendRow([
        submittedAt, leadId, safeCell_(name), safeCell_(email),
        safeCell_(phone), safeCell_(service), safeCell_(message),
        'NEW', '', '', safeCell_(source)
      ]);
    } finally {
      lock.releaseLock();
    }

    cache.put(throttleKey, '1', 45);

    const subject = 'New PBP Website Inquiry — ' + service;
    const body =
      'A new inquiry was submitted through the PBP CPA website.\n\n' +
      'Lead ID: ' + leadId + '\n' +
      'Submitted: ' + Utilities.formatDate(submittedAt, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss') + '\n\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Phone / Viber: ' + (phone || 'Not provided') + '\n' +
      'Service: ' + service + '\n\n' +
      'Business details / message:\n' + (message || 'No message provided') + '\n\n' +
      'Source: ' + (source || 'PBP website') + '\n\n' +
      'The inquiry has been saved in the "' + SHEET_NAME + '" tab.';

    let notificationSent = true;
    try {
      MailApp.sendEmail({
        to: NOTIFICATION_EMAIL,
        subject: subject,
        body: body,
        replyTo: email,
        name: 'PBP Website Inquiry'
      });
    } catch (mailError) {
      notificationSent = false;
      console.error('Lead saved, but email notification failed: ' + mailError);
    }

    return jsonOutput_({
      ok: true, leadId: leadId, saved: true,
      notificationSent: notificationSent
    });
  } catch (error) {
    console.error(error);
    return jsonOutput_({ ok: false, error: 'Unable to process inquiry.' });
  }
}

function clean_(value, maxLength) {
  return String(value || '').replace(/\u0000/g, '').trim().slice(0, maxLength);
}

// Prevent user-provided values from being interpreted as spreadsheet formulas.
function safeCell_(value) {
  const text = String(value || '');
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonOutput_(object) {
  return ContentService.createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}

// Run once manually to create and format the destination tab.
function setupLeadSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setBackground('#0B2545')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  sheet.autoResizeColumns(1, HEADERS.length);
}
