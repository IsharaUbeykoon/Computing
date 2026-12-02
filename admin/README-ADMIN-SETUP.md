# TBS Faculty of Computing — Website Admin Panel

This folder is an add-on to the latest supplied website project. The original website files are preserved; the admin panel is added at `/admin/`.

## What the admin panel manages

- All existing HTML pages: homepage, degree overview and six degree pathways, short-programme overview and four programme pages, research portfolio, and registration page.
- Visible text elements: headings, paragraphs, labels, buttons, navigation labels, FAQ summaries and other common content elements.
- Page title and meta description for each page.
- Link destinations.
- Image source paths and alternative text.
- Replace existing local images and upload new image files to `assets/images/uploads/`.
- Shared website CSS colour variables.
- Orange degree specialisation-title accent colour.
- Add, edit and remove homepage FAQ entries.
- Review pending file changes and publish them to GitHub.

## Important: how publishing works

GitHub Pages is static hosting. The admin panel uses the GitHub REST API to commit approved edits to the repository. GitHub Pages then rebuilds the website.

The admin panel does not run a separate database or server. It uses the authenticated GitHub account's repository permissions.

## Installation

1. Keep the website's existing directory structure.
2. Copy the new `admin/` folder into the root of the GitHub Pages repository, alongside `index.html`, `assets/`, `degree-programmes/`, `short-programmes/` and `research/`.
3. Commit and push the `admin/` folder.
4. Open `https://YOUR-WEBSITE-DOMAIN/admin/` or `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/admin/`.

## Create a restricted GitHub token

Use a **fine-grained personal access token**:

1. Open https://github.com/settings/personal-access-tokens/new
2. Give it a clear name, such as `TBS Website Admin`.
3. Set the resource owner to the account or organisation that owns the website repository.
4. Restrict repository access to the TBS Faculty of Computing website repository only.
5. Under Repository permissions, set:
   - **Contents: Read and write**
   - **Metadata: Read-only** (GitHub normally requires this).
6. Set an expiry date according to TBS IT policy.
7. Generate and copy the token.

In the admin login screen, enter the GitHub owner, repository name, branch (normally `main`) and token.

**Never paste the token into HTML, JavaScript, a GitHub file, a public document or a message.** The panel keeps it in `sessionStorage` for the current browser tab/session and clears it when Disconnect is used. Use a dedicated account with only the required repository access. Anyone who obtains the token can write to the repository within its permissions.

## Recommended staff access practice

- Prefer a dedicated TBS-managed GitHub account or a TBS-managed organisation.
- Give repository write access only to staff who are authorised to publish.
- Do not share one person's personal token among multiple staff.
- Revoke a token immediately if it is exposed or a staff member no longer requires access.
- Keep GitHub branch protection / pull-request review enabled if the institution requires approval before public changes.
- Consider placing `/admin/` behind an organisation-approved access control or using a managed CMS if the admin URL must not be publicly reachable.

## Editing workflow

1. Connect to the correct repository and branch.
2. Open Page content and select the page.
3. Edit headings, paragraphs, labels and button text in the content fields.
4. Update link destinations in the Links & destinations section.
5. Change image paths or alternative text in the Images used on this page section.
6. Use Media library to replace an existing local image or upload a new one.
7. Use Site appearance to change the shared palette or degree title accent.
8. Use FAQs to add, edit or remove homepage FAQ entries.
9. Review the pending file list under Publishing.
10. Enter a meaningful commit message and publish.

Edits are queued in the browser until Publish is selected. A successful GitHub commit is not the same as a completed Pages deployment; allow GitHub Pages a few minutes to deploy, then check the live site.

## Image handling

- Supported upload formats: JPG/JPEG, PNG and WebP.
- Maximum upload size in the panel: 8 MB per image.
- Replacing an existing local image overwrites that repository asset, so every page using the same asset will display the replacement.
- Uploading a new image places it in `assets/images/uploads/`. To display it, copy its generated path into the relevant image source field in Page content.
- External image URLs cannot be overwritten through this panel. Change the image source to a new URL or upload a local replacement and set the new path.
- Use images that TBS owns or is licensed to publish, and obtain consent for identifiable students where required.

## Scope and limitations

- The panel edits the existing pages and their existing content blocks; it does not generate entirely new page layouts, create a new degree/short-programme page, or change the underlying site architecture.
- New FAQs can be added to the existing homepage FAQ accordion.
- New images can be uploaded, but adding a new gallery tile or a new research/project card still requires a website structure change by a developer.
- Rich text editing is deliberately restricted to basic inline formatting to protect the website markup.
- The registration form's Google Apps Script endpoint is configured separately. This admin panel does not configure the enquiry spreadsheet or change its deployment permissions.
- The admin panel is a client-side GitHub editor, not a substitute for a server-side CMS with role-based permissions and audit controls.

## Troubleshooting

- **Authentication failed:** check owner, repository, branch, token expiry and Contents write permission.
- **Not Found:** confirm repository name and branch, and that the account can access the repository.
- **Resource not accessible by personal access token:** update the fine-grained token's repository selection and Contents permission. For organisation repositories, organisation approval may be required.
- **Image preview missing:** the repository asset may be external, renamed or not yet committed.
- **Changes are queued but not live:** open Publishing and publish; then check the repository commit and GitHub Pages deployment status.
- **A commit failed after some files were published:** successfully committed files remain live/queued as committed; remaining files stay in the pending queue. Review the repository before retrying.
