/**
 * FLAWSOME 2K26 — Google Apps Script Backend (Code.gs)
 * School of Nursing Freshers Party
 *
 * Deployment settings:
 * - Execute as: Me (Spreadsheet Owner)
 * - Who has access: Anyone
 */

const CONFIG = {
  SHEET_NAME: 'Registrations',
  ANALYTICS_SHEET_NAME: 'Analytics Summary',
  NOTIFICATION_EMAIL: '1198akgupta@gmail.com',
  TIMEZONE: 'Asia/Kolkata',
  VALID_COURSES: ['B.Sc Nursing', 'GNM'],
  VALID_STATUSES: ['Coming', 'Not Coming'],
  VALID_CODES: ['FSN2026', 'FSN-2026'],
  EVENT_NAME: 'FLAWSOME 2K26',
  VENUE: 'Guru Hargobind Sahib Auditorium',
  EVENT_DATE: '21 December 2026',
  EVENT_TIME: '10:00 AM – 2:00 PM',
};

const HEADERS = [
  'Registration ID',
  'Student Name',
  'Course',
  'Invitation Code',
  'Attendance Status',
  'Registration Date',
  'Registration Time',
];

/**
 * Optional one-time setup helper. Run this from the Apps Script editor
 * to pre-build the Registrations sheet and Analytics Summary dashboard.
 */
function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const regSheet = getOrCreateRegistrationsSheet_(ss);
  getOrCreateAnalyticsSheet_(ss, regSheet.getName());
}

/**
 * Health check endpoint. Never exposes any student records.
 */
function doGet() {
  return jsonResponse_({
    success: true,
    service: 'FLAWSOME 2K26 RSVP API',
    status: 'ready',
  });
}

/**
 * Receives POST requests from the FLAWSOME 2K26 React frontend.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({
        success: false,
        error: 'Empty request payload.',
      });
    }

    if (e.postData.contents.length > 4096) {
      return jsonResponse_({
        success: false,
        error: 'Request payload is too large.',
      });
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (_err) {
      return jsonResponse_({
        success: false,
        error: 'Invalid JSON payload.',
      });
    }

    // 1. Validate Student Name
    const rawName = typeof payload.studentName === 'string' ? payload.studentName : '';
    const studentName = rawName.replace(/[\r\n\t]+/g, ' ').trim();
    if (studentName.length < 2 || studentName.length > 100) {
      return jsonResponse_({
        success: false,
        error: 'Please enter a valid full name (between 2 and 100 characters).',
      });
    }

    // 2. Validate Course
    const course = typeof payload.course === 'string' ? payload.course.trim() : '';
    if (CONFIG.VALID_COURSES.indexOf(course) === -1) {
      return jsonResponse_({
        success: false,
        error: 'Selected course must be either B.Sc Nursing or GNM.',
      });
    }

    // 3. Validate Invitation Code (case-insensitive, trimmed)
    const rawCode = typeof payload.invitationCode === 'string' ? payload.invitationCode : '';
    const normalizedCode = rawCode.trim().toUpperCase();
    if (CONFIG.VALID_CODES.indexOf(normalizedCode) === -1) {
      return jsonResponse_({
        success: false,
        error: 'Invalid invitation code. Please check your invitation key.',
      });
    }

    // 4. Validate Attendance Status
    const attendanceStatus =
      typeof payload.attendanceStatus === 'string' ? payload.attendanceStatus.trim() : '';
    if (CONFIG.VALID_STATUSES.indexOf(attendanceStatus) === -1) {
      return jsonResponse_({
        success: false,
        error: 'Attendance status must be Coming or Not Coming.',
      });
    }

    // 5. Idempotency protection against duplicate rapid clicks / network retries
    const submissionToken =
      typeof payload.submissionToken === 'string'
        ? payload.submissionToken.trim().slice(0, 64)
        : '';

    // Acquire script lock before reading/writing sheet or cache
    lock.waitLock(15000);

    const cache = CacheService.getScriptCache();
    if (submissionToken) {
      const cachedResponse = cache.get('rsvp_' + submissionToken);
      if (cachedResponse) {
        return jsonResponse_(JSON.parse(cachedResponse));
      }
    }

    // 6. Generate server-side Registration ID and Timestamp
    const now = new Date();
    const registrationId = generateRegistrationId_(now);
    const registrationDate = Utilities.formatDate(now, CONFIG.TIMEZONE, 'dd MMM yyyy');
    const registrationTime = Utilities.formatDate(now, CONFIG.TIMEZONE, 'hh:mm:ss a');

    // Neutralize leading spreadsheet formula characters if present in user text
    const safeStudentName = sanitizeCellValue_(studentName);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateRegistrationsSheet_(ss);
    getOrCreateAnalyticsSheet_(ss, sheet.getName());

    // Write exactly one row to Google Sheets
    sheet.appendRow([
      registrationId,
      safeStudentName,
      course,
      normalizedCode,
      attendanceStatus,
      registrationDate,
      registrationTime,
    ]);
    SpreadsheetApp.flush();

    // 7. Send email notification (never invalidates saved RSVP if mail fails)
    let emailSent = false;
    try {
      sendNotificationEmail_({
        registrationId: registrationId,
        studentName: studentName,
        course: course,
        invitationCode: normalizedCode,
        attendanceStatus: attendanceStatus,
        registrationDate: registrationDate,
        registrationTime: registrationTime,
      });
      emailSent = true;
    } catch (mailError) {
      Logger.log('Email notification failed (RSVP preserved): ' + mailError);
    }

    const result = {
      success: true,
      registrationId: registrationId,
      studentName: studentName,
      course: course,
      attendanceStatus: attendanceStatus,
      registrationDate: registrationDate,
      registrationTime: registrationTime,
      emailSent: emailSent,
    };

    if (submissionToken) {
      cache.put('rsvp_' + submissionToken, JSON.stringify(result), 600);
    }

    return jsonResponse_(result);
  } catch (err) {
    Logger.log('RSVP submission error: ' + err);
    return jsonResponse_({
      success: false,
      error: 'Unable to save your RSVP right now. Please try again in a moment.',
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_ignore) {
      // Lock was not held
    }
  }
}

/**
 * Ensures the Registrations sheet exists with formatted headers.
 */
function getOrCreateRegistrationsSheet_(ss) {
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#310507')
      .setFontColor('#FFF2DC')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);

    const widths = [160, 220, 150, 150, 160, 150, 150];
    widths.forEach(function (w, idx) {
      sheet.setColumnWidth(idx + 1, w);
    });
  }

  return sheet;
}

/**
 * Ensures the Analytics Summary sheet exists with live formulas.
 */
function getOrCreateAnalyticsSheet_(ss, regSheetName) {
  let analytics = ss.getSheetByName(CONFIG.ANALYTICS_SHEET_NAME);
  if (!analytics) {
    analytics = ss.insertSheet(CONFIG.ANALYTICS_SHEET_NAME);
  }

  if (analytics.getLastRow() === 0) {
    const rows = [
      ['FLAWSOME 2K26 — RSVP Analytics Summary', ''],
      ['Metric', 'Count'],
      ['Total Responses', '=COUNTA(\'' + regSheetName + '\'!A2:A)'],
      ['Total Coming', '=COUNTIF(\'' + regSheetName + '\'!E2:E, "Coming")'],
      ['Total Not Coming', '=COUNTIF(\'' + regSheetName + '\'!E2:E, "Not Coming")'],
      ['Total B.Sc Nursing Students', '=COUNTIF(\'' + regSheetName + '\'!C2:C, "B.Sc Nursing")'],
      ['Total GNM Students', '=COUNTIF(\'' + regSheetName + '\'!C2:C, "GNM")'],
    ];

    analytics.getRange(1, 1, rows.length, 2).setValues(rows);
    analytics.getRange(1, 1, 1, 2).merge().setFontWeight('bold').setFontSize(13).setBackground('#310507').setFontColor('#F4C875');
    analytics.getRange(2, 1, 1, 2).setFontWeight('bold').setBackground('#1A0306').setFontColor('#FFF2DC');
    analytics.getRange(3, 2, 5, 1).setNumberFormat('#,##0').setFontWeight('bold');
    analytics.setColumnWidth(1, 280);
    analytics.setColumnWidth(2, 140);
  }

  return analytics;
}

/**
 * Generates a unique registration ID on the server side.
 */
function generateRegistrationId_(dateObj) {
  const stamp = Utilities.formatDate(dateObj, CONFIG.TIMEZONE, 'yyMMddHHmmss');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return 'FSN26-' + stamp.slice(-6) + '-' + suffix;
}

/**
 * Neutralizes spreadsheet formula injection characters at the start of text values.
 */
function sanitizeCellValue_(value) {
  if (/^[=+\-@\t\r]/.test(value)) {
    return "'" + value;
  }
  return value;
}

/**
 * Sends a formatted RSVP notification email to the organizer.
 */
function sendNotificationEmail_(data) {
  const subject =
    '[FLAWSOME 2K26] New RSVP: ' + data.studentName + ' (' + data.attendanceStatus + ')';

  const body =
    'New RSVP received for ' + CONFIG.EVENT_NAME + ' (School of Nursing Freshers Party)\n\n' +
    '--------------------------------------------------\n' +
    'Registration ID   : ' + data.registrationId + '\n' +
    'Student Name      : ' + data.studentName + '\n' +
    'Course            : ' + data.course + '\n' +
    'Attendance Status : ' + data.attendanceStatus + '\n' +
    'Invitation Code   : ' + data.invitationCode + '\n' +
    'Registration Date : ' + data.registrationDate + '\n' +
    'Registration Time : ' + data.registrationTime + '\n' +
    '--------------------------------------------------\n\n' +
    'Event: ' + CONFIG.EVENT_NAME + '\n' +
    'Date : ' + CONFIG.EVENT_DATE + ' (' + CONFIG.EVENT_TIME + ')\n' +
    'Venue: ' + CONFIG.VENUE + '\n';

  MailApp.sendEmail({
    to: CONFIG.NOTIFICATION_EMAIL,
    subject: subject,
    body: body,
  });
}

/**
 * Returns a JSON HTTP response.
 */
function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
