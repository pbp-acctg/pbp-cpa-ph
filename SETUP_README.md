# PBP CPA — Website Lead Capture Setup

This connects the current website inquiry form to the Google Spreadsheet supplied in chat.

## What happens when someone submits the form
1. The website sends the form fields to a Google Apps Script Web App.
2. Apps Script appends a row to the `Website Leads` tab.
3. Each inquiry receives a unique Lead ID and `NEW` status.
4. An email notification is sent to `pbpacctgandtaxservices@gmail.com`.
5. The email includes the sender's details and message, with the visitor's email set as Reply-To.

## Spreadsheet columns
Submitted At | Lead ID | Full Name | Email | Phone / Viber | Service Needed | Business Details / Message | Lead Status | Follow-up Date | Internal Notes | Website Source

## Setup

### 1. Create the Apps Script project
1. Sign in to the Google account that has Editor access to your spreadsheet.
2. Open https://script.google.com/ and create a project named `PBP Website Lead Capture`.
3. Replace the contents of `Code.gs` with the supplied `Code.gs`.

### 2. Authorize and create the sheet tab
1. Select `setupLeadSheet` in the function selector.
2. Click Run and approve the requested Google permissions.
3. Confirm that `Website Leads` appears in your spreadsheet.

### 3. Deploy the Web App
1. Click Deploy → New deployment.
2. Select Web app.
3. Execute as: Me.
4. Who has access: Anyone.
5. Deploy, authorize if prompted, and copy the Web App URL ending in `/exec`.

### 4. Connect the website
1. Open `script.js`.
2. Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with the copied URL, keeping the quotation marks.
3. Upload the updated `index.html`, `style.css`, and `script.js` to your GitHub Pages repository.

### 5. Test
Submit a test inquiry and verify both:
- A new row appears in `Website Leads`.
- An email arrives at `pbpacctgandtaxservices@gmail.com`.

## Important limitations and security
- The public form uses a cross-origin `no-cors` POST. The browser cannot read the Apps Script response. Its success message means the request was handed off, not independently confirmed as saved. Complete the test above before publishing.
- If notification email fails after the row is saved, the lead remains in the sheet. Check Apps Script → Executions for errors.
- The Web App must allow public access for anonymous website visitors. Keep ownership of the Apps Script project private.
- A hidden honeypot field and short repeat-submit throttle provide basic spam resistance, not full bot protection.
- Do not request passwords, government ID numbers, or other unnecessary sensitive data in the inquiry form.

The existing visual styling is retained in this integration package; the navy-and-emerald UI redesign can be applied without changing the lead-capture workflow.
