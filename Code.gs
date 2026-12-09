/** Bakoena Tech & Repair public customer reviews. */
const SHEET_NAME = "Reviews";
const HEADERS = ["Submitted At", "Customer Name", "Customer Email", "Rating", "Feedback", "Permission to Publish", "Status", "Experience"];
const SEED_REVIEWS = [
  ["Busisiwe Mahlangu", "", "Excellent", "It's been six months since I got my screen protector. No dent, scratch or crack. They have quality products. I normally recommend them to my friends and family.", "YES", "APPROVED", "Product purchase"],
  ["Phindile", "", "Excellent", "They fixed my screens and I’ve never encountered problems after.", "YES", "APPROVED", "Phone repair"],
  ["Kamogelo Shongwane", "", "Excellent", "Samsung Galaxy A16 screen replacement at an affordable price of R350.", "YES", "APPROVED", "Repairs"],
  ["Kgomotso Shongwane", "", "Excellent", "Same-day delivery. I got my 3 phones fixed at Bakoena Tech & Repair and they are all working fine, including the screen protectors and SIM tray.", "YES", "APPROVED", "LCD repair"],
  ["Yolanda Shongwane", "", "Excellent", "My Samsung A04 got a new screen replacement for R350. It was same-day delivery.", "YES", "APPROVED", "LCD repair"]
];

function setupReviews() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("REVIEWS_SPREADSHEET_ID");
  let ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.create("Bakoena Tech & Repair - Customer Reviews");
  if (!id) props.setProperty("REVIEWS_SPREADSHEET_ID", ss.getId());
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  // Safely add the Experience column to an existing seven-column sheet.
  if (sheet.getLastColumn() < HEADERS.length) sheet.getRange(1, HEADERS.length).setValue("Experience");
  if (sheet.getLastRow() === 1) {
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  // Seed these five reviews once; do not duplicate them if setupReviews is run again.
  const existing = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow()-1, 1).getValues().flat().map(String) : [];
  SEED_REVIEWS.forEach(r => {
    if (!existing.includes(r[0])) sheet.appendRow([new Date(), ...r]);
  });
  Logger.log("REVIEWS SPREADSHEET: " + ss.getUrl());
  return ss.getUrl();
}

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    if (String(p.website || "").trim() || String(p._honey || "").trim()) return jsonOutput({ok:true});
    const name = clean(p.name, 70), email = clean(p.email, 120);
    const rating = clean(p.rating, 30), message = clean(p.message, 1000);
    const experience = clean(p.experience, 80);
    const permission = String(p.permission_to_publish || "").startsWith("YES") ? "YES" : "NO";
    if (!name || !message || !["Excellent","Good","Average","Needs improvement"].includes(rating)) return jsonOutput({ok:false,error:"Please complete required fields."});
    const sheet = getReviewsSpreadsheet().getSheetByName(SHEET_NAME);
    if (sheet.getLastColumn() < HEADERS.length) sheet.getRange(1, HEADERS.length).setValue("Experience");
    const status = permission === "YES" ? "APPROVED" : "PRIVATE";
    sheet.appendRow([new Date(), name, email, rating, message, permission, status, experience]);
    return jsonOutput({ok:true,status:status});
  } catch (err) {
    console.error(err);
    return jsonOutput({ok:false,error:"Could not save review."});
  }
}

function doGet(e) {
  const q = (e && e.parameter) ? e.parameter : {};
  const callback = String(q.callback || "");
  if (q.action !== "approved" || !/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) return ContentService.createTextOutput("Invalid request");
  const rows = getReviewsSpreadsheet().getSheetByName(SHEET_NAME).getDataRange().getValues();
  const reviews = [];
  for (let i=1; i<rows.length; i++) {
    const row=rows[i];
    if (String(row[5]) === "YES" && String(row[6]).toUpperCase() === "APPROVED") reviews.push({name:String(row[1]),rating:String(row[3]),message:String(row[4]),experience:String(row[7] || "Customer experience")});
  }
  return ContentService.createTextOutput(callback+"("+JSON.stringify(reviews)+");").setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function getReviewsSpreadsheet() {
  const id=PropertiesService.getScriptProperties().getProperty("REVIEWS_SPREADSHEET_ID");
  if (!id) throw new Error("Run setupReviews() first.");
  return SpreadsheetApp.openById(id);
}
function clean(v,n) { return String(v || "").replace(/[<>]/g,"").trim().slice(0,n); }
function jsonOutput(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
