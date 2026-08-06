# Nick & Stevie's Wedding Website

A static site for April 29, 2027 at Thornewood Castle (Lakewood, WA). Plain HTML/CSS/JS — no build step, no framework.

## Structure

```
index.html               Page content/sections
css/style.css             Dark black + purple theme
js/script.js              Nav toggle, countdown, gallery lightbox, RSVP submit
images/                   Placeholder SVGs — swap these for real photos
google-apps-script/Code.gs  RSVP-to-Google-Sheets backend (see setup below)
```

## Preview locally

From this folder, run a simple static server and open it in a browser:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Before you share this site — TODO

1. **Photos** — replace the files in `images/` (`hero.svg`, `venue.svg`, `gallery-1.svg` through `gallery-6.svg`) with real photos. You can keep the same filenames but switch the extension (e.g. `hero.jpg`) — just update the `src`/`background-image` references in `index.html` and the inline style to match.
2. **Ceremony/reception time** — currently listed as "TBD" in the Event Details section of `index.html`.
3. **RSVP form (Google Sheets via Apps Script)**:
   - Create a new Google Sheet (this is where RSVPs will land)
   - In the Sheet, go to **Extensions → Apps Script**, delete any starter code, and paste in the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs)
   - Click **Deploy → New deployment**, select type **Web app**, set "Execute as" to **Me** and "Who has access" to **Anyone**, then **Deploy**
   - Authorize the script when prompted (it needs permission to edit the Sheet)
   - Copy the **Web app URL** it gives you
   - In `js/script.js`, find `var SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL';` near the RSVP form logic and paste your URL in
   - The script auto-creates a sheet tab called `RSVPs` with columns: Timestamp, Name, Email, Attending, Guests, Dietary Notes
   - If you ever change the form's fields, update `Code.gs` to match (it reads `e.parameter.<field name>`)
4. **Registry links** — in the Registry section of `index.html`, replace the "TBD" placeholders and "Link Coming Soon" buttons with real links once your registries are set up.
5. **Hotel/accommodation info** — in the Travel & Accommodations section, replace the three placeholder hotel cards with real names, addresses, and room block codes.
6. **RSVP deadline** — mentioned as "TBD" in the FAQ section; update once you've decided.

## Deploying to GitHub Pages

1. Create a new repo on GitHub (public, so Pages can serve it for free)
2. From this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch → main / (root)**
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
5. (Optional) To use a custom domain, add a `CNAME` file with your domain name at the repo root and configure DNS per [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## Notes

- The countdown timer targets midnight of April 29, 2027 — update the date in `js/script.js` (`weddingDate` variable) if the date ever changes.
- Venue guidelines (no hard alcohol, nothing hung on walls, designated smoking areas) are listed in the FAQ section.
