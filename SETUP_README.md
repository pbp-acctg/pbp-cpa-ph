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


## New content sections: testimonials, gallery, and videos
The revised website now includes three additional sections in the navigation:
- **Testimonials:** three clearly marked placeholder cards. Replace them only with genuine client feedback and obtain permission before publishing names, business names, logos, or quotes. Remove unused cards.
- **Gallery:** three illustrative graphic panels for bookkeeping, financial reporting, and tax compliance. They are not actual client work. Replace the panels with your own approved images if desired. Sanitize screenshots and remove client names, TINs, bank details, balances, and other confidential information.
- **Marketing videos:** three non-playable video placeholders for an introduction, bookkeeping explainer, and tax-compliance tips.

### Add YouTube videos
When you have a YouTube video, copy its video ID from the URL. For example, in `https://www.youtube.com/watch?v=AbCd1234`, the ID is `AbCd1234`. In `index.html`, replace each `.video-placeholder` block with an iframe using your own ID, for example:

```html
<div class="video-embed">
  <iframe src="https://www.youtube-nocookie.com/embed/AbCd1234"
    title="PBP CPA video" loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen></iframe>
</div>
```

Add this CSS if you use the iframe:

```css
.video-embed{aspect-ratio:16/9;background:#0B1F35;}
.video-embed iframe{width:100%;height:100%;border:0;display:block;}
```

The placeholders are intentionally not presented as real testimonials, photos, or videos. The website lead automation setup remains unchanged and still requires Apps Script deployment and the `/exec` URL.
