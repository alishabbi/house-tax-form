# House Tax Details Form

A web form (GitHub Pages) that saves each entry to a Google Sheet.

## 1. Google Sheet
1. Create a new Google Sheet. Keep it private.
2. Open **Extensions > Apps Script**, paste in `Code.gs`, and save.
3. **Deploy > New deployment > Web app**. Set *Execute as*: **Me**, *Who has access*: **Anyone**.
4. Authorise, then copy the web app URL (ends in `/exec`).

## 2. Website
1. In `index.html`, replace `PASTE_YOUR_WEB_APP_URL_HERE` with that URL.
2. Create a GitHub repository and upload `index.html`, `Code.gs` and `README.md`.
3. **Settings > Pages > Deploy from a branch > main / (root) > Save**.
4. Your site appears at `https://<username>.github.io/<repository>/`.

After changing `Code.gs`, use **Deploy > Manage deployments > Edit > New version**.

## Privacy
Aadhaar numbers are sensitive. Collect them only if you are permitted to, limit who can open the Sheet, and never commit real data to GitHub.
