# TBS Faculty of Computing — GitHub Pages deployment

This is the complete multi-page static website, adjusted for GitHub Pages project URLs. Internal page, stylesheet, script and image links are relative, so the site works both at a user/organisation root and at `https://USERNAME.github.io/REPOSITORY/`.

## Deploy (recommended: repository root)
1. Open the GitHub repository that is connected to GitHub Pages.
2. Download/extract this ZIP on your computer.
3. Open the extracted `TBS_Faculty_of_Computing_GitHub_Pages` folder.
4. Upload **the contents inside that folder** to the top level of your GitHub repository. Do not upload only `index.html`, and do not put the whole folder inside another folder.
5. Commit the upload to the branch configured for Pages (commonly `main`).
6. In GitHub, open **Settings → Pages**. Set **Deploy from a branch**, select the correct branch and **/(root)**, then Save. If your repository uses a GitHub Actions Pages workflow, keep that workflow and deploy the repository root instead.
7. Wait for the Pages deployment to finish, then open the published URL.

## Important
- Keep `assets/`, `degree-programmes/`, `short-programmes/`, and `research/` alongside `index.html`.
- `.nojekyll` is included. `.htaccess` is not needed on GitHub Pages.
- Do not upload only the HTML file: the CSS, JavaScript, crest, gallery photographs and subpages are essential.
- GitHub Pages is static hosting. The enquiry form will not store registrations until the Google Apps Script endpoint is configured in `register.html` and tested.
- The package's `google-apps-script/Code.gs` is an optional backend starter; follow its setup notes and use an institution-approved spreadsheet and access policy.

## Site structure
- `index.html` — faculty homepage
- `degree-programmes/` — pathway overview and six individual pathway pages
- `short-programmes/` — directory and individual programme pages
- `research/` — five development-stage research concepts
- `register.html` — enquiry/registration page
- `assets/css/` — stylesheets
- `assets/js/` — interactive navigation, gallery and form scripts
- `assets/images/` — TBS crest and six supplied photographs

## Local preview
From this folder run `python -m http.server 8000` and open `http://localhost:8000`.

## Registration form
The registration form is front-end ready but does not receive live submissions until its approved Google Apps Script endpoint is configured. Set the endpoint in the `data-endpoint` attribute on the form in `register.html`, deploy the Apps Script as a Web App, and test a submission from the published GitHub Pages URL.

## Publication checks
Confirm degree award/recognition details, programme schedules and fees, image reuse rights, parent/guardian consent for identifiable minors, privacy wording, and form data retention before public launch. Research projects are presented as `IN DEVELOPMENT`; reference images are illustrative and do not represent completed TBS prototypes.


## Navigation and pricing correction (1 December 2026)
All links to the Degree pathways and Short programmes directory pages now point explicitly to `degree-programmes/index.html` and `short-programmes/index.html`. This avoids directory-listing behaviour on local/static hosts that do not resolve folder index files consistently. The Robotics, AI & Embedded Systems programme fee is shown as LKR 50,000 standard and LKR 25,000 year-end promotional fee, including the Special Study Component pack.


## Navigation and hero refinement (1 December 2026)
- Research navigation and the homepage “Explore the research portfolio” link now open `research/index.html` explicitly (with the correct relative path from nested pages).
- Reduced desktop and mobile hero spacing, headline scale, image height and CTA margins so more of the first screen is visible without scrolling.
