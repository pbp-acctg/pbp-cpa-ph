# PBP Website — Premium Redesign + Lead Automation

## Website design update
This package applies the agreed premium corporate direction:
- Deep navy foundation
- Emerald-green accents
- White and soft-gray surfaces
- Cleaner cards, buttons, spacing, and typography
- Responsive mobile layout retained

Existing service descriptions, process, contact details, and contact form fields are retained. Unverified business counts, fabricated testimonials, and temporary stock-photo placeholders were removed.

## Files to upload to the GitHub Pages repository
Upload/replace these three website files in the same folder:
- `index.html`
- `style.css`
- `script.js`

Keep `Code.gs` in Google Apps Script only. Do not upload it as a website page.

## Lead automation setup
1. Open Google Apps Script and create a project.
2. Paste the contents of `Code.gs`.
3. Run `setupLeadSheet()` once and approve the requested Google permissions.
4. Deploy as a Web App: Execute as **Me**, access **Anyone**.
5. Copy the deployed Web App URL ending in `/exec`.
6. Open `script.js` and replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `LEAD_ENDPOINT` with that URL.
7. Commit the updated `script.js` to GitHub.

The spreadsheet ID and notification email are configured in `Code.gs` using the details supplied in the conversation. The form is not live until the Web App is deployed and the endpoint is inserted.

## Publish
Replace the existing repository files with the three website files. After committing, allow GitHub Pages a short time to rebuild. On mobile, refresh the page; if the old design remains, open the site in a private/incognito tab to bypass cached files.

## Important
The form uses a browser `no-cors` request, so the browser cannot verify the Apps Script response. After deployment, submit a test inquiry and confirm that it appears in the `Website Leads` sheet and that the notification email arrives.
