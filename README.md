# GoutamLabs

Independent AI research, engineering, and learning initiative by **Goutam Jain**.

**Live Site:** [https://goutam-labs.github.io/](https://goutam-labs.github.io/)

---

## Pages

- **`index.html` (Initiative):** Overview of GoutamLabs' mission (*Explore & Innovate*, *Solve & Validate*, *Teach & Mentor*) and 6-layer full-stack AI coverage.
- **`playground.html` (Architecture & Playground):** Reference architectures and educational sandboxes (**Beacon**, **OmniReason**, **Axiom**) with interactive blueprint modals.
- **`learning.html` (Learning Hub):** Placeholder for upcoming long-form field notes and engineering guides.
- **`goutam.html` (About Me):** Personal bio, mindset & interests, career path, verified certifications, downloadable Resume (PDF), and contact form.

---

## Repository Structure

```text
.
├── index.html                  # GoutamLabs Initiative home
├── playground.html             # Reference architectures & sandboxes
├── learning.html               # Learning Hub (in progress)
├── goutam.html                 # About Me, credentials & contact
├── notes.html                  # Standalone article reader (standby)
├── members.html                # Contributors directory (paused from nav)
├── assets/
│   ├── css/
│   │   └── styles.css          # Warm editorial design system & motion
│   ├── js/
│   │   └── script.js           # Modals, theme toggle, config & scroll reveals
│   └── images/
│       └── profile.png         # Portrait photo
├── scripts/
│   └── google-apps-script.js   # Apps Script webhook for Google Sheets form storage
├── docs/
│   └── PROJECT_KT.md           # Project knowledge transfer & design guidelines
└── README.md
```

---

## Local Preview

Zero build step required. Run any static HTTP server from the repository root:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

---

## Configuration (`assets/js/script.js`)

- **Resume PDF (`GOOGLE_DRIVE_RESUME_URL`):** Points to the public Google Drive viewer link for Goutam's Resume PDF.
- **Contact Form (`GOOGLE_SHEETS_WEBAPP_URL`):**
  1. Open the **GoutamLabs Inquiries** Google Sheet (`Timestamp | Intent | Name | Email | Organization | Message | Source`).
  2. Go to **Extensions → Apps Script**, paste `scripts/google-apps-script.js`, and deploy as a **Web app** (*Execute as: Me*, *Who has access: Anyone*).
  3. Paste the Web App URL into `CONFIG.GOOGLE_SHEETS_WEBAPP_URL` in `assets/js/script.js`.
- **Live Playground Demos (`PLAYGROUND_URLS`):** Add deployed app URLs for `beacon`, `omnireason`, or `axiom` to automatically reveal `Launch Live App ↗` buttons.

---

## Deployment

Hosted on **GitHub Pages** from the `main` branch (`https://goutam-labs.github.io/`).  
To attach a custom domain (e.g., `goutamlabs.in`) later, add a `CNAME` file at the root and configure DNS `A` records (`185.199.108.153`–`185.199.111.153`) plus `www` `CNAME`.
