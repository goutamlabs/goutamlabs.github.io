# GoutamLabs — Personal Profile & AI Architecture Practice (`goutamlabs.in`)

Zero-build, Anthropic-inspired minimal portfolio & AI architecture practice site for **Goutam Jain**.

## Local Preview
From `E:\goutam-code\Personal_UI`:
```powershell
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Connecting Google Drive & Google Sheets (Free Storage)
1. **Inquiry Form → Google Sheets (Google Drive):**
   - Create a Google Sheet in your Drive with Row 1 headers: `Timestamp | Intent | Name | Email | Organization | Message | Source`.
   - Open **Extensions → Apps Script**, paste the contents of `google-apps-script.js`, and deploy as a **Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Paste the Web App URL into `CONFIG.GOOGLE_SHEETS_WEBAPP_URL` inside `script.js`.
2. **Resume PDF → Google Drive:**
   - Upload your Resume PDF to Google Drive, set sharing to **Anyone with the link (Viewer)**, and paste the link into `CONFIG.GOOGLE_DRIVE_RESUME_URL` inside `script.js`.

## Deploying to GitHub Pages (`*.github.io` or `goutamlabs.in`)
1. Push the contents of `Personal_UI/` to a GitHub repository (e.g. `goutamlabs` or `<username>.github.io`).
2. In **Repository Settings → Pages**, set Source to `Deploy from a branch` (`main` / `/ (root)`).
3. **If using a `*.github.io` subdomain first:** temporarily delete or rename `CNAME`.
4. **When connecting `goutamlabs.in`:** keep `CNAME` (`goutamlabs.in`), add your domain in **Settings → Pages → Custom domain**, and point your DNS `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) plus a `CNAME` record for `www` → `<username>.github.io`.
