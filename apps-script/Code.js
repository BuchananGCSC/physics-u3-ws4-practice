/**
 * WS4 Graph Practice: score reporting.
 *
 * The student page (GitHub Pages) POSTs a JSON submission here when a student presses
 * "Submit my score". Each submission:
 *   - updates the student's row on the "Results" sheet (one row per period + name, latest score), and
 *   - appends a row to the "Log" sheet (every submission, so nothing is overwritten silently).
 *
 * Run setup() once from the Apps Script editor to authorize the script and create the spreadsheet.
 * Student names are typed by students, so they are self-reported, as are the scores.
 */

const SHEET_NAME = "WS4 Graph Practice Results";
const RESULTS_HEADERS = ["Period", "Student", "Score", "Out of", "Percent", "Object A", "Object B", "Object C", "Object D",
  "Answered", "Submissions", "Last submitted", "Results code"];
const LOG_HEADERS = ["Received", "Period", "Student", "Score", "Out of", "Percent", "Object A", "Object B", "Object C",
  "Object D", "Answered", "Results code", "Per question (pts, tries, last answer)"];

function setup() {
  const ss = getSpreadsheet_();
  Logger.log("Results spreadsheet: " + ss.getUrl());
  return ss.getUrl();
}

function getSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SHEET_ID");
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (e) { /* deleted: make a new one */ }
  }
  const ss = SpreadsheetApp.create(SHEET_NAME);
  const results = ss.getSheets()[0].setName("Results");
  results.appendRow(RESULTS_HEADERS);
  results.setFrozenRows(1);
  results.getRange(1, 1, 1, RESULTS_HEADERS.length).setFontWeight("bold");
  const log = ss.insertSheet("Log");
  log.appendRow(LOG_HEADERS);
  log.setFrozenRows(1);
  log.getRange(1, 1, 1, LOG_HEADERS.length).setFontWeight("bold");
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

function clean_(v, max) {
  // Strip leading characters that would make a cell a formula, and cap the length.
  return String(v == null ? "" : v).replace(/^[=+\-@\t\r]+/, "").slice(0, max || 100);
}
function num_(v) {
  const n = Number(v);
  return isFinite(n) ? n : "";
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: "bad json" });
  }
  if (body.app !== "ws4-graph-practice") return json_({ ok: false, error: "unknown app" });
  const name = clean_(body.name, 40).trim();
  const period = clean_(body.period, 4).trim();
  if (name.length < 2 || !period) return json_({ ok: false, error: "missing name or period" });

  const byObj = body.byObj || {};
  const now = new Date();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getSpreadsheet_();
    const results = ss.getSheetByName("Results");
    const log = ss.getSheetByName("Log");
    const code = clean_(body.code, 300);
    const atoms = clean_(JSON.stringify(body.atoms || {}), 4000);

    log.appendRow([now, period, name, num_(body.total), num_(body.max), num_(body.pct) / 100,
      num_(byObj.A), num_(byObj.B), num_(byObj.C), num_(byObj.D), num_(body.done), code, atoms]);

    const key = (period + "|" + name).toLowerCase();
    const last = results.getLastRow();
    let row = -1, count = 0;
    if (last > 1) {
      const keys = results.getRange(2, 1, last - 1, 2).getValues();
      for (let i = 0; i < keys.length; i++) {
        if ((String(keys[i][0]) + "|" + String(keys[i][1])).toLowerCase() === key) { row = i + 2; break; }
      }
    }
    if (row > 0) count = Number(results.getRange(row, 11).getValue()) || 0;
    const values = [[period, name, num_(body.total), num_(body.max), num_(body.pct) / 100,
      num_(byObj.A), num_(byObj.B), num_(byObj.C), num_(byObj.D), num_(body.done), count + 1, now, code]];
    if (row < 0) row = last + 1;
    results.getRange(row, 1, 1, values[0].length).setValues(values);
    results.getRange(row, 5).setNumberFormat("0%");
    results.getRange(row, 12).setNumberFormat("m/d/yyyy h:mm am/pm");
    log.getRange(log.getLastRow(), 6).setNumberFormat("0%");
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true, at: now.toISOString() });
}

function doGet() {
  return json_({ ok: true, app: "ws4-graph-practice", note: "POST submissions here." });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
