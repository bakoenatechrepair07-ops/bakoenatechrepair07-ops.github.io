/**
 * Bakoena Tech & Repair - customer review approval backend
 * 1) Run setupReviews() once from the Apps Script editor.
 * 2) Deploy as a Web app: Execute as Me; Who has access: Anyone.
 * 3) Paste the deployed /exec URL into script.js as BAKOENA_REVIEWS_API.
 */

const SHEET_NAME = "Reviews";
const HEADERS = ["Submitted At", "Customer Name", "Customer Email", "Rating", "Feedback", "Permission to Publish", "Status"];

function setupReviews() {
  const props = PropertiesService.getScriptProperties();
  let spreadsheetId = props.getProperty("REVIEWS_SPREADSHEET_ID");
  let ss;
  if (spreadsheetId) {
    ss = SpreadsheetApp.openById(spreadsheetId);
  } else {
    ss = SpreadsheetApp.create("Bakoena Tech & Repair - Customer Reviews");
    props.setProperty("REVIEWS_SPREADSHEET_ID", ss.getId());
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setColumnWidths(1, HEADERS.length, 170);
    sheet.setColumnWidth(5, 420);
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(["PENDING", "APPROVED", "REJECTED", "PRIVATE"], true)
      .setAllowInvalid(false).build();
    sheet.getRange("G2:G1000").setDataValidation(statusRule);

    // Seed the customer's first review, for which the owner has received explicit permission.
    sheet.appendRow([
      new Date(),
      "Karabo Makosha",
      "",
      "Excellent",
      "I got my 2 devices fixed at Bakoena TR and I'm happy with their services. It was fast and they are reliable. I also recommended a friend of mine and he's also happy",
      "YES",
      "APPROVED"
    ]);
  }

  Logger.log("REVIEWS SPREADSHEET: " + ss.getUrl());
  Logger.log("Next: Deploy this project as a Web app, then paste its /exec URL into script.js.");
  return ss.getUrl();
}

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    if (String(p.website || "").trim() || String(p._honey || "").trim()) {
      return jsonOutput({ ok: true });
    }

    const name = clean(p.name, 70);
    const email = clean(p.email, 120);
    const rating = clean(p.rating, 30);
    const message = clean(p.message, 1000);
    const permission = String(p.permission_to_publish || "").startsWith("YES") ? "YES" : "NO";

    if (!name || !message || !["Excellent", "Good", "Average", "Needs improvement"].includes(rating)) {
      return jsonOutput({ ok: false, error: "Please complete the required fields." });
    }

    const ss = getReviewsSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    const status = permission === "YES" ? "PENDING" : "PRIVATE";
    sheet.appendRow([new Date(), name, email, rating, message, permission, status]);
    return jsonOutput({ ok: true, status: status });
  } catch (err) {
    return jsonOutput({ ok: false, error: "Could not save review." });
  }
}

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const callback = String(params.callback || "");
  const action = String(params.action || "");

  if (action !== "approved" || !/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput("Invalid request").setMimeType(ContentService.MimeType.TEXT);
  }

  const sheet = getReviewsSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const reviews = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (String(row[5]) === "YES" && String(row[6]).toUpperCase() === "APPROVED") {
      reviews.push({
        name: String(row[1]),
        rating: String(row[3]),
        message: String(row[4])
      });
    }
  }
  const output = callback + "(" + JSON.stringify(reviews) + ");";
  return ContentService.createTextOutput(output).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function getReviewsSpreadsheet() {
  const id = PropertiesService.getScriptProperties().getProperty("REVIEWS_SPREADSHEET_ID");
  if (!id) throw new Error("Run setupReviews() first.");
  return SpreadsheetApp.openById(id);
}

function clean(value, maxLength) {
  return String(value || "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
