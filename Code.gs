/**
 * Queen GV – Rider Registration Backend (Google Apps Script)
 * ----------------------------------------------------------
 * Saves every website registration as a new row in this Google Sheet.
 * Setup steps are in README.md (section "Save registrations to Google Sheets").
 *
 * Optional: put your email below to get an email for every new registration.
 */
const NOTIFY_EMAIL = "";               // e.g. "queengv@gmail.com"  (leave "" for no email)
const SHEET_NAME   = "Registrations";

const HEADERS = [
  "S.No", "Submitted", "Full Name", "Mobile", "WhatsApp", "Age", "Area",
  "Own Bike", "Driving Licence", "Shift", "Experience", "Message",
  "Consent", "Status", "Duplicate?", "Notes"
];
const STATUS_OPTIONS = ["New", "Called", "Documents Verified", "Bike Assigned", "Joined", "Not Interested"];

/* ---------- Website sends data here ---------- */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = (e && e.parameter) || {};
    if (p._gotcha) return json({ ok: true });               // spam bot – ignore

    const sheet = getSheet_();
    const mobile = clean_(p["Mobile"]).replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(mobile) || !clean_(p["Full Name"])) {
      return json({ ok: false, error: "invalid" });
    }

    // Duplicate check on mobile number
    let duplicate = "";
    const last = sheet.getLastRow();
    if (last > 1) {
      const col = HEADERS.indexOf("Mobile") + 1;
      const existing = sheet.getRange(2, col, last - 1, 1).getDisplayValues().flat();
      if (existing.indexOf(mobile) !== -1) duplicate = "Yes";
    }

    const row = [
      last,                                                       // S.No
      Utilities.formatDate(new Date(), "Asia/Kolkata", "dd-MM-yyyy hh:mm a"),
      clean_(p["Full Name"]),
      mobile,
      clean_(p["WhatsApp"]).replace(/\D/g, ""),
      clean_(p["Age"]),
      clean_(p["Area"]),
      clean_(p["Own Bike"]),
      clean_(p["Driving Licence"]),
      clean_(p["Shift"]),
      clean_(p["Experience"]),
      clean_(p["Message"]),
      clean_(p["Consent"]) ? "Yes" : "No",
      "New",
      duplicate,
      ""
    ];
    sheet.appendRow(row);
    const r = sheet.getLastRow();
    sheet.getRange(r, 4, 1, 2).setNumberFormat("@");             // keep numbers as text
    sheet.getRange(r, 14).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(STATUS_OPTIONS, true).build()
    );

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "New Queen GV rider: " + row[2] + " (" + row[6] + ")",
        body: HEADERS.slice(1, 13).map((h, i) => h + ": " + row[i + 1]).join("\n") +
              (duplicate ? "\n\n⚠ This mobile number has registered before." : "") +
              "\n\nOpen sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl()
      });
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* Open the Web App URL in a browser to check it is live */
function doGet() {
  return json({ ok: true, service: "Queen GV registrations", time: new Date().toISOString() });
}

/* Run once from the editor (▶ Run → setup) to create and format the sheet */
function setup() {
  getSheet_();
  SpreadsheetApp.getActiveSpreadsheet().toast("Queen GV sheet is ready ✔");
}

/* ---------- helpers ---------- */
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME, 0);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length)
      .setBackground("#5B2A86").setFontColor("#ffffff").setFontWeight("bold")
      .setHorizontalAlignment("center");
    sh.setFrozenRows(1);
    sh.setColumnWidths(1, HEADERS.length, 130);
    sh.setColumnWidth(1, 60);
    sh.setColumnWidth(12, 240);
    sh.getRange("D:E").setNumberFormat("@");

    // Colour rows by status
    const range = sh.getRange(2, 1, 1000, HEADERS.length);
    const statusCol = "$N2";
    const rule = (text, colour) => SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=' + statusCol + '="' + text + '"').setBackground(colour).setRanges([range]).build();
    sh.setConditionalFormatRules([
      rule("New", "#fff6d6"),
      rule("Called", "#e5efff"),
      rule("Documents Verified", "#ddf6f5"),
      rule("Bike Assigned", "#efe4fa"),
      rule("Joined", "#e1f6ea"),
      rule("Not Interested", "#f2f2f2")
    ]);
  }
  return sh;
}

function clean_(v) {
  v = String(v == null ? "" : v).trim().slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;   // stop formula injection
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
