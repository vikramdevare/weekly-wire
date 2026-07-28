# The Daybreak Wire

A simple static site for publishing a daily news digest. No build step, no
server — just HTML, CSS, JS, and a JSON file holding the dispatches.

## Files

- `index.html` — the page itself
- `styles.css` — the design
- `script.js` — loads `digests.json` and renders each dispatch
- `digests.json` — your content, one object per edition
- `add_digest.py` — a helper to append a new edition without hand-editing JSON

## Deploy it (free, ~5 minutes) — GitHub Pages

1. Create a new GitHub repo (public), e.g. `daybreak-wire`.
2. Push these files to the repo root:
   ```
   cd digest-site
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/daybreak-wire.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Source → Deploy from branch →
   `main` / root**. Save.
4. Your site goes live at `https://<your-username>.github.io/daybreak-wire/`
   within a minute or two.

Any other static host (Netlify, Vercel, Cloudflare Pages) works the same way —
just point it at this folder, no build command needed.

## Daily publishing workflow

This matches how you said you want to work: Claude drafts the digest, you
review and edit, then it goes live.

1. Ask Claude for the day's digest in chat. Review the draft, ask for edits.
2. Once you're happy with it, either:
   - **Let Claude write it in for you** — Claude edits `digests.json`
     directly (it already knows the format), or
   - **Add it yourself** with the helper script:
     ```
     cd digest-site
     python3 add_digest.py
     ```
     It'll prompt you for title, one-line summary, body paragraphs, and tags,
     and append a new edition automatically (with the edition number and
     filed-at timestamp handled for you).
3. Commit and push:
   ```
   git add digests.json
   git commit -m "Edition N — <date>"
   git push
   ```
4. GitHub Pages redeploys automatically within a minute. No rebuild step.

## Content format

Each entry in `digests.json` looks like:

```json
{
  "edition": 2,
  "date": "2026-07-28",
  "filedAt": "07:20 IST",
  "title": "Headline for the day",
  "tags": ["Markets", "Sports"],
  "summary": "One-line summary shown on the card before it's expanded.",
  "body": [
    "First paragraph of the full digest.",
    "Second paragraph, and so on — each string is its own paragraph."
  ]
}
```

Delete the placeholder "Sample edition" entry once you publish your first
real one.

## Customizing

- Site name, tagline: edit the `<h1>` and `<p class="masthead-sub">` in
  `index.html`.
- Colors/fonts: all defined as CSS variables at the top of `styles.css`
  (`:root { ... }`) — change once, applies everywhere.
- Want a custom domain instead of `github.io`? Add a `CNAME` file with your
  domain to the repo root and point your DNS at GitHub Pages (GitHub's docs
  cover the exact records).
