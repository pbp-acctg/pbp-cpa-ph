PBP CPA WEBSITE -> EXISTING GOOGLE SHEETS CRM
================================================

IMPORTANT
- This package integrates the website Get a Quote form into your EXISTING CRM.
- It does NOT create a separate Website Leads tab.
- New inquiries are processed by your existing addProspect_() function and written to PROSPECTS.
- Your CRM Lead ID, duplicate-email check, lead scoring, follow-up scheduling and conversion workflow remain in place.
- The Google Sheet ID in Code.gs is already set to:
  1d-eILYgKmiwXBrFFTxEqOnsHwOTF2iozPPWDmji-4rs

FILES
- index.html, style.css, script.js: upload these website files to your existing GitHub Pages repository.
- Code.gs: merge the updated doPost(e) and notifyWebsiteLead_() function into your CURRENT Apps Script project.

DO NOT replace your entire existing Code.gs with this package file if your live Apps Script has newer changes.
The included Code.gs is based on the code you supplied, with the website webhook updated.

APPS SCRIPT SETUP
1. Open the existing Google Sheet.
2. Extensions -> Apps Script.
3. Open your existing Code.gs.
4. Keep all your current functions. Replace ONLY your current function doPost(e) with the updated doPost(e) from this package.
5. Add the new notifyWebsiteLead_(formData, leadId) function immediately after doPost(e).
6. Save.
7. Confirm CONFIG has a NOTIFICATION_EMAIL row. If it does not, the script defaults to pbpacctgandtaxservices@gmail.com.
8. Deploy -> Manage deployments. Edit your existing Web App deployment (or create a new Web App deployment).
   - Execute as: Me
   - Who has access: Anyone
   - Deploy and authorize if prompted.
9. Copy the Web App URL ending in /exec.
10. In index.html, find:
   PASTE_YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE
   Replace the entire placeholder string with your /exec URL, keeping the quotation marks.
11. Upload index.html, style.css and script.js to your GitHub repository and commit the changes.

WHAT GET A QUOTE CAPTURES
- Full name
- Email
- Phone / Viber
- Business name
- Business type
- Tax status
- Industry / nature of business
- Service needed
- Business concern / message

CRM MAPPING
- First and last name -> PROSPECTS columns B and C
- Email -> D
- Phone -> E
- Business name -> F
- Business type -> G
- Industry -> H
- Tax status -> I
- Service needed -> J
- Lead source -> K ("Website - Get a Quote")
- Lead status -> NEW (existing CRM logic)
- Lead ID, date added, score and follow-up -> existing CRM functions
- Message and other notes -> NOTES column X
- Notification -> email to CONFIG.NOTIFICATION_EMAIL, or pbpacctgandtaxservices@gmail.com fallback

TEST
1. Visit the live website.
2. Submit a test inquiry using an email address you control.
3. Check the PROSPECTS tab for a new P-xxxxx lead.
4. Check FOLLOW-UP for its scheduled follow-up.
5. Check the notification inbox.
6. Submit again using the same email: existing CRM duplicate handling updates the existing prospect rather than creating a second one.

IMPORTANT TECHNICAL NOTE
The browser uses a cross-origin no-cors POST to Apps Script. Browsers do not expose the Apps Script response to the page, so the page can show a submission confirmation after the request is sent but cannot independently verify the sheet write. Always confirm the test row and email in Google Sheets/Gmail before announcing the form is live.

SECURITY
- Do not make the spreadsheet public.
- The Web App endpoint must be accessible to website visitors ("Anyone") so the public website can submit. The script executes as your Google account; protect it from spam and review submissions.
- Never put API keys or passwords in website files.
