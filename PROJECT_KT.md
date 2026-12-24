# GoutamLabs (`goutamlabs.in`) — Project Knowledge Transfer (KT)

*Last updated: 2026-12-24*  
*Workspace: `E:\goutam-code\Personal_UI`*

---

## 1. User Intent, Positioning & Boundaries

### Core Vision
- **GoutamLabs (`goutamlabs.in`)** is an **independent AI research, engineering, and learning initiative** created on personal time.
- **Purpose:** Explore frontier GenAI scenarios, build practical solutions for real-world problems, share IP-safe reference architectures, and teach/mentor engineers.
- **Strict Boundary (Day Job vs. Personal Initiative):**
  - Keep a clear separation between Goutam's full-time role at **Fractal Analytics** and **GoutamLabs**.
  - **No consulting, freelance agency, or business-advisory pitch** on the site (e.g., use `Research / Collaboration` instead of `Architecture Advisory`).
  - **No proprietary client details, client codenames, or domain-specific client numbers** (such as the MRI Part Predictor case or `60m → 5m` / `>85%` metrics) anywhere on the site.
  - **Resume (PDF)** is the single source of truth for detailed enterprise deliverables; the website showcases generalized architectural patterns and personal credentials.

### Copy & Style Rules
- **No em-dashes (`—`)** anywhere in copy or titles (use colons, commas, or pipes).
- **No small internal awards** (such as `Client Champion` or `Engagement Champion`) in the About Me Career Path lane.
- **Beyond Work (`goutam.html`):** Keep personal, non-work-heavy, mindset-driven (*Chess & Strategy*, *Restless Until Solved*, *First-Principles Curiosity*, *Documenting Thoughts*).

---

## 2. Site Architecture & File Inventory

| File | Status | Purpose |
| :--- | :--- | :--- |
| `index.html` | **Active** | **GoutamLabs Initiative Home:** Hero (*"Applying frontier AI to solve real-world problems, reliably."*), 3-column Mission (*Explore & Innovate*, *Solve & Validate*, *Teach & Mentor*), 2-card Portal (*Architecture & AI Playground* + *About Me: Goutam Jain*), and **6-Layer Full-Stack AI Coverage** (6 tags per pillar). |
| `playground.html` | **Active** | **Architecture & Playground:** 2×2 grid of independent reference architectures & educational sandboxes (**Beacon**, **OmniReason**, **Axiom**, plus **Multimodal Audio & Vision Sandbox** marked `Planned Sandbox`), with interactive **Inspect Blueprint** modals (`Problem`, ASCII `Architecture Blueprint`, `Engineering Impact`, `Core Stack`). |
| `learning.html` | **Active** | **Learning Hub:** Minimalist empty-state (*"Deep-dive engineering guides in progress."*) linking to `playground.html` and `goutam.html` until long-form guides are ready. |
| `goutam.html` | **Active** | **About Me:** Portrait photo (`assets/profile.png` with `GJ` fallback), AI Engineer & Researcher bio, `Resume (PDF)` + `Explore Playground` + `LinkedIn ↗` CTAs, `87.5%` / `970` / `30+` highlights, `01 / Beyond Work`, `02 / Career Path` (4-step horizontal/vertical lane), `03 / Credentials` (6 verified certificates with live verification links), and `04 / Contact Goutam` form. |
| `notes.html` | **Standby** | Standalone article reader page (for when `Learning Hub` notes are published). |
| `members.html` | **Paused** | Hidden from all navbars and footers for now; kept on disk for future contributor onboarding. |
| `styles.css` | **Active** | Shared Anthropic-inspired design system, responsive layout, header non-wrapping rules, career lane, and scroll/hover animations (`?v=2`). |
| `script.js` | **Active** | Theme persistence, mobile menu, blueprint modals, `CONFIG` URLs (`GOOGLE_SHEETS_WEBAPP_URL`, `GOOGLE_DRIVE_RESUME_URL`, `PLAYGROUND_URLS`, `CERT_URLS`), Google Sheets form submit + `mailto:` fallback, and `IntersectionObserver` scroll reveals (`?v=2`). |
| `google-apps-script.js` | **Ready** | Apps Script `doPost` template to log contact form leads into Google Sheets (Google Drive). |
| `assets/profile.png` | **Active** | Portrait image copied from `E:\goutam-code\1752161654486.png`. |
| `CNAME` & `README.md` | **Ready** | Configured for `goutamlabs.in` on GitHub Pages. |

---

## 3. Global Navigation & Footer Standard
- **Top Navbar (all active pages):** `Initiative` (`index.html`) · `Architecture & Playground` (`playground.html`) · `Learning Hub` (`learning.html`) · CTA `About Me` (`goutam.html`).
- **Footer Disclaimer (all pages):** *"Reference architectures and sandboxes on GoutamLabs are independent educational blueprints built on personal time."*

---

## 4. Design System & Motion Reference
- **Palette:** Warm Alabaster `#FAF9F5` canvas, `#F0EEE6` surface, `#141413` charcoal ink, `#5E5D59` warm slate, `#D97757` terracotta accent; Dark mode `#141413` canvas, `#1C1C1A` surface, `#FAF9F5` ink.
- **Typography:** `Newsreader` (serif headings), `Inter` (UI/body), `JetBrains Mono` (tags, metrics, kickers).
- **Responsive Breakpoints (`styles.css`):**
  - `--container-max: 1100px`
  - `<= 1120px`: hides `.brand-sub` so long subtitles don't crowd desktop nav.
  - `<= 960px`: switches `.nav-links` to `.mobile-only` hamburger menu.
  - `<= 680px`: hides duplicate header `.btn-sm` (`About Me` remains in `#mobile-nav`).
  - `[hidden] { display: none !important; }` prevents `.btn` flex rules from overriding `[hidden]`.
- **Cache Busting:** HTML pages reference `styles.css?v=2` and `script.js?v=2`. Bump `?v=3` on future CSS/JS edits.

---

## 5. Pending Setup & Future Tasks (User Action Items)
1. **Google Drive Resume PDF:** Upload resume PDF to Google Drive ("Anyone with the link"), paste URL into `CONFIG.GOOGLE_DRIVE_RESUME_URL` in `script.js`.
2. **Google Sheets Contact Storage:** Deploy `google-apps-script.js` as a Web App and paste the URL into `CONFIG.GOOGLE_SHEETS_WEBAPP_URL` in `script.js`.
3. **Live Playground Demos:** When prototypes are deployed, add URLs to `CONFIG.PLAYGROUND_URLS` in `script.js` (the `Launch Live App ↗` button will automatically appear).
4. **Learning Hub Articles:** When ready to publish long-form guides, restore the filterable list in `learning.html` backed by `NOTES_DATA` in `script.js` and `notes.html`.
5. **Deploy:** Push `Personal_UI/` to GitHub and enable GitHub Pages (remove `CNAME` temporarily if using `*.github.io`, or keep `CNAME` for `goutamlabs.in`).
