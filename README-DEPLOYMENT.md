# TBS Faculty of Computing — Complete Website

A complete multi-page microsite for the TBS Faculty of Computing, built as a fresh site package rather than a patch to the previous landing page.

## Structure
- `index.html` — faculty homepage
- `degree-programmes/index.html` — degree pathways overview and common-first-six-month structure
- `degree-programmes/*.html` — six individual degree pathway pages
- `short-programmes/index.html` — separate short-programme directory
- `short-programmes/*.html` — individual Python Mastery, Robotics/AI/Embedded, Kids Robotics and TBS Dual Diploma pages
- `research/index.html` — interactive five-project development-stage portfolio
- `register.html` — central registration/enquiry form
- `assets/css/site.css` — responsive design system
- `assets/js/site.js` — mobile navigation, filters, disclosures and registration form
- `assets/images/` — supplied TBS crest and event photographs
- `google-apps-script/Code.gs` — optional Google Sheets enquiry backend

## Local preview
Run `python -m http.server 8000` from this folder and open `http://localhost:8000`.

## Deploy
Upload the entire folder contents to the approved website path. Keep the relative directory structure. This package uses root-relative paths (`/assets/...`, `/degree-programmes/...`); deploy it at the domain root or change those paths if hosted under a subdirectory.

## Registration form setup
The registration form is ready as a front-end enquiry form, but it will not send live submissions until the Apps Script endpoint is configured:
1. Create a dedicated Google Spreadsheet.
2. Paste `google-apps-script/Code.gs` into Extensions → Apps Script.
3. Set `SPREADSHEET_ID` and optionally `NOTIFY_EMAIL`.
4. Run `setupDatabase()` and approve permissions.
5. Deploy as a Web App using the institution-approved access policy.
6. Copy the Web App URL into `data-endpoint` on the registration form in `register.html`.
7. Test from the deployed website and verify the row is written to the sheet.

The current front-end uses `fetch` to post form data. Before production, test the Apps Script deployment and browser behaviour on the actual TBS domain. If cross-origin restrictions prevent the submission, switch to a form-target/iframe or approved server-side integration.

## Programme content controls
- Python Mastery: standard fee LKR 25,000; year-end promotional fee LKR 12,500. The uploaded curriculum document also specifies 4 weeks, 30 guided hours, 8 online live sessions and no prior experience.
- Robotics, AI & Embedded Systems: Professional Certificate in Robotics, AI & Embedded Systems (Level 1). Uploaded programme document and prior supplied details should be checked against the final approved specification before launch.
- TBS Dual Diploma: 3 months, online, December 2026 intake; LKR 55,000 standard / LKR 45,000 early bird through 15 December 2026. The exact award titles and completion requirements remain unconfirmed and are not invented here.
- Degree pathways: common Software Engineering foundation for months 1–6, then specialisation. Awarding body, recognition/accreditation, entry requirements, duration and fees must be formally confirmed before advertising formal admissions or recognition claims.

## Research content integrity
All five research themes are labelled `IN DEVELOPMENT`. Their images are illustrative external references, not TBS-built prototypes. The research roadmap is proposed and does not claim all projects have reached the same milestone. The ionic propulsion page distinguishes spacecraft ion propulsion from atmospheric ionic-wind propulsion.

## Before public launch
- Verify degree titles, awarding body, recognition, entry requirements, duration and fees.
- Confirm all short-programme fees, dates, schedules and certification details.
- Obtain permission for student photographs and parent/guardian consent where required.
- Configure and test the registration backend.
- Approve privacy wording, retention period and access controls.
- Verify image licences/permissions and external reference image availability.
- Conduct accessibility, mobile, performance and security testing on the production host.
