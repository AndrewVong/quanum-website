# Quanum LLC — Website

A simple, static one-page website for Quanum LLC (quanumgroup.com). Plain HTML, CSS, and a small amount of vanilla JavaScript — no build step, no framework, no database, no forms, no analytics.

## Files

```
index.html      Home page — header, hero, about, focus, approach, contact, footer
privacy.html    Placeholder privacy policy page
terms.html      Placeholder terms of use page
404.html        Branded "page not found" page (Cloudflare Pages serves this automatically)
styles.css      All styling, organized with CSS variables at the top
script.js       Mobile menu behavior + footer year (no tracking, no third-party code)
favicon.svg     Simple "Q" monogram favicon
og-image.png    Social share preview image (1200x630), same design language as the site
robots.txt      Search engine crawl rules
sitemap.xml     Sitemap for search engines
_headers        Cloudflare Pages security headers (applied automatically)
CONTENT.md      A plain-language list of every piece of editable text on the site
README.md       This file
```

## Running the site locally

You don't need to install anything to look at the site — you can open `index.html` directly in a browser. To view it the way it will behave once deployed (with correct root-relative links like `/styles.css`), serve it from a local web server instead. Any of these work from inside the project folder:

**Python (already installed on most machines):**
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser.

**Node (if you have Node.js installed):**
```bash
npx serve .
```

**VS Code:** install the "Live Server" extension and click "Go Live" with `index.html` open.

Press `Ctrl+C` (or `Cmd+C`) in the terminal to stop the server.

## Editing the content

Every word of copy on the site lives directly in the HTML files (`index.html`, `privacy.html`, `terms.html`) — there is no CMS or database. `CONTENT.md` lists every editable piece of text and where to find it, so you don't have to hunt through the code.

To change wording: open the relevant `.html` file in any text editor, find the text (Ctrl+F / Cmd+F works well), and edit it directly. No build step is required — just save the file and refresh the browser.

## Editing the design

All colors, spacing, and typography are defined as CSS variables at the top of `styles.css`, under `:root`. For example:

```css
:root {
  --color-bg: #0b1220;      /* main background */
  --color-accent: #7c9cbf;  /* muted blue accent, used for links and buttons */
  --space-4: 2rem;          /* a spacing step used throughout the page */
  --fs-h1: clamp(2.25rem, 1.7rem + 2.4vw, 3.75rem); /* headline size */
}
```

Changing a variable's value updates every place it's used across the whole site. The rest of the stylesheet is organized into clearly labeled sections (header, hero, cards, footer, etc.) if you need to adjust something more specific.

## Deploying to Cloudflare Pages

This site is a plain static folder, so it deploys to Cloudflare Pages with no build command and no build output directory other than the project root itself.

**Option A — Direct upload (no Git required):**
1. Install the Cloudflare CLI: `npm install -g wrangler`
2. From inside this project folder, run:
   ```bash
   wrangler pages deploy .
   ```
3. Follow the prompts to log in and create a new Pages project.

**Option B — Connect a Git repository (recommended for ongoing edits):**
1. Push this folder to a GitHub or GitLab repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, and select the repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** (leave empty)
   - **Build output directory:** `/`
4. Deploy. Cloudflare will redeploy automatically on every push to the connected branch.

**Connecting the domain:**
Once the Pages project is live, go to the project's **Custom domains** tab and add `quanumgroup.com` (and `www.quanumgroup.com` if you want that variant too). If the domain's DNS is already on Cloudflare, this is a one-click step; otherwise Cloudflare will give you DNS records to add at your registrar.

This README stops short of actually deploying or registering anything — do that yourself (or ask for help) when you're ready to go live.

## Intentionally not included

Per the project brief, this site does not include: a database, a login system, a CMS, a payment system, analytics/tracking scripts, or a working contact form (the "Contact" section is a `mailto:` link only). It also doesn't reference any subsidiaries, clients, employees, offices, revenue figures, awards, or company history that weren't provided — the copy sticks to what's known to be true about Quanum LLC today.

## Security headers

`_headers` sets a strict Content-Security-Policy, HSTS, and a few other hardening headers on every response. The site loads nothing from third-party origins (no web fonts, no external scripts, no analytics), so the policy can be strict without breaking anything — this was verified directly, including the JSON-LD block in `index.html`'s `<head>`, before being added. If you later add something that loads from another origin (an embed, a widget, a font from a CDN), you'll need to add that origin to the matching directive in `_headers` or it will be blocked.

## Before this goes live

A few things to revisit before launch:
- `privacy.html` and `terms.html` are clearly marked placeholders — replace them with real policies before relying on them legally.
- `robots.txt`, `sitemap.xml`, and the Open Graph/canonical URLs in each page's `<head>` all assume the site is live at `https://quanumgroup.com/`; update them if the final domain differs.
- `og-image.png` was generated to match the site's own design language (not a stock photo or invented branding) — swap it for a different image if you'd prefer, keeping it at 1200×630 for best compatibility with link previews.
