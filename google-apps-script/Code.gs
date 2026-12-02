
const CONFIG = {
  SPREADSHEET_ID: 'PASTE_APPROVED_SPREADSHEET_ID_HERE',
  SHEET_NAME: 'Computing_Enquiries',
  NOTIFY_EMAIL: '' // Optional approved admissions mailbox.
};
function setupDatabase() {
  const ss=SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  let sh=ss.getSheetByName(CONFIG.SHEET_NAME)||ss.insertSheet(CONFIG.SHEET_NAME);
  if(sh.getLastRow()===0) sh.appendRow(['Timestamp','FullName','Phone','Email','Category','Programme','Background','ContactMethod','Message','Consent','PageURL','Status']);
}
function doPost(e) {
  try {
    const p=(e&&e.parameter)||{};
    if(p.website) return htmlResponse('Thank you.'); // Honeypot.
    const required=['fullName','phone','category','programme','consent'];
    if(required.some(k=>!String(p[k]||'').trim())) return htmlResponse('Please complete required fields.');
    const ss=SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const sh=ss.getSheetByName(CONFIG.SHEET_NAME)||ss.insertSheet(CONFIG.SHEET_NAME);
    if(sh.getLastRow()===0) setupDatabase();
    sh.appendRow([new Date(),safe(p.fullName),safe(p.phone),safe(p.email),safe(p.category),safe(p.programme),safe(p.background),safe(p.contactMethod),safe(p.message),safe(p.consent),safe(p.pageUrl),'New Inquiry']);
    if(CONFIG.NOTIFY_EMAIL) MailApp.sendEmail(CONFIG.NOTIFY_EMAIL,'New Faculty of Computing enquiry',`Name: ${p.fullName}\\nPhone: ${p.phone}\\nProgramme: ${p.programme}`);
    return htmlResponse('Submitted');
  } catch(err) { return htmlResponse('Unable to submit.'); }
}
function safe(v){return String(v||'').replace(/[\\r\\n]+/g,' ').slice(0,1500);}
function htmlResponse(message){return HtmlService.createHtmlOutput(`<html><body>${message}</body></html>`);}
