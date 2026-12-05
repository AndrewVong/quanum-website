# Quanum LLC — Website

A simple, static website for Quanum LLC (quanumgroup.com). Plain HTML, CSS, and a small amount of vanilla JavaScript — no build step, no framework, no database, no analytics. The homepage has no working contact form (just a `mailto:` link); the one real form on the site (`apply.html`) is front-end only until a backend is connected — see "The apply page" below.

## Files

```
index.html      Home page — header, hero, about, focus, approach, contact, footer
apply.html      "Introduce yourself" page — basic info + resume form (not yet wired to a backend)
privacy.html    Placeholder privacy policy page
terms.html      Placeholder terms of use page
404.html        Branded "page not found" page (Cloudflare Pages serves this automatically)
styles.css      All styling, organized with CSS variables at the top
script.js       Mobile menu behavior, footer year, and the apply-form submit handler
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
  --color-bg: #1a1512;      /* main background (sepia-brown) */
  --color-accent: #6b8ca8;  /* steel-blue accent, used for links and buttons */
  --space-4: 2rem;          /* a spacing step used throughout the page */
  --fs-h1: clamp(2.25rem, 1.7rem + 2.4vw, 3.75rem); /* headline size */
}
```

Changing a variable's value updates every place it's used across the whole site. The rest of the stylesheet is organized into clearly labeled sections (header, hero, cards, footer, etc.) if you need to adjust something more specific.

## The apply page

`apply.html` is linked from the main nav as "Get Involved" (desktop and mobile, on every page), where a visitor can submit their name, email, and a resume for future consideration. It's still marked `noindex`, so search engines won't surface it independently even though it's reachable by clicking through the site — remove that meta tag in its `<head>` if you'd rather it be indexed too. It's styled to match the rest of the site and passes the same HTML/accessibility checks, but **nothing is actually sent anywhere yet**:

- The CSP in `_headers` already has `form-action 'none'`, which blocks any real form submission outright — a deliberate safety net.
- `script.js` intercepts the Submit button, stops the browser's default action, and shows a visible message telling the visitor nothing was sent and to email `hello@quanumgroup.com` directly instead. That same message is also shown in the page's body copy above the form.

It also already has two pieces of security built in ahead of time, so they aren't forgotten later:
- **A required consent checkbox** above Submit, with its own short disclosure and a link to the privacy policy. (That policy is still the placeholder in `privacy.html` — write real language there, covering what's collected, why, how long it's kept, and how someone can ask for deletion, before this page actually starts collecting submissions.)
- **A honeypot field** (`companyWebsite`) — hidden from visitors and screen readers via the `.form-honeypot` CSS class, and left out of the tab order. Real visitors never see or fill it; spam bots often do. It doesn't do anything by itself yet (nothing is submitted anywhere), but once a backend exists, that backend should reject any submission where this field is non-empty.

When you're ready to make it live, you have three common options:
1. **A third-party form backend** (e.g. Formspree or similar) — sign up, point the form at the endpoint they give you, and it emails each submission (resume attached) to an address you choose. No code to write.
2. **A Cloudflare Pages Function** — add a small serverless function to this repo that receives the submission and forwards or stores it. More setup, but keeps everything on Cloudflare.
3. **Keep it mailto-only** — drop the file input and upload-handling entirely and just point visitors to an email address, closest to how the homepage's own Contact section already works.

Whichever you choose, you'll need to: give the `<form>` a real `action`/`method`, remove or adjust the `script.js` intercept so a real submission can go through, and loosen `form-action` in `_headers` to allow that one destination (e.g. `form-action 'self' https://your-form-endpoint.example`). At the same time, also close out the rest of the security checklist, since none of it works automatically just by picking a backend:
- **Re-validate everything server-side.** The `accept=".pdf,.doc,.docx"` attribute and the 10MB hint are UI-only — a bot can POST straight to the endpoint and ignore both. Whatever backend you choose needs to check file type (not just by extension — check the actual file content/MIME type) and size itself, and reject the honeypot case above.
- **Add a Cloudflare Turnstile challenge** to cut down on bot spam. It plugs into Cloudflare Pages natively and doesn't carry Google reCAPTCHA's tracking.
- **Rate-limit submissions per IP** — either via a Cloudflare WAF rate-limiting rule, or whatever your chosen form backend offers.
- **Never render the uploaded resume inline** wherever it ends up (email client, storage bucket, admin tool) — always treat it as a download, never auto-opened or previewed.
- **Lock down wherever submissions land** — if that's the `hello@quanumgroup.com` inbox, make sure 2FA is on for the account behind it.

## Pre-deployment checks

These were run against the current version of this folder before it was marked ready to deploy:

- **Build:** this site has no build step — it's served as-is. "Build success" here means every file is valid and serves correctly: `index.html`, `apply.html`, `privacy.html`, `terms.html`, and `404.html` all pass HTML + accessibility linting (`html-validate`, recommended + a11y rule sets, zero errors); `script.js` passes a Node syntax check; `styles.css` and `sitemap.xml` are well-formed; every file was served locally over HTTP and returned `200` with the correct content type.
- **Output directory:** the **repository root** (`/`) — there is no `dist/`, `build/`, or `public/` subfolder. Every internal link and asset reference (`/styles.css`, `/script.js`, `/favicon.svg`, etc.) is root-relative, which only resolves correctly if Cloudflare serves from the repo root.
- **Secrets / private files:** the folder was scanned for API keys, tokens, passwords, private key headers (`BEGIN...PRIVATE KEY`), `.env` files, and AWS-style credentials — none found. There are no hidden files, no `.git` history to leak, and no references to local file paths from the machine this site was built on. The one generated image (`og-image.png`) carries no EXIF metadata. The 15 files in this repo are exactly the ones listed above, plus `.gitignore`.

## Deploying to Cloudflare Pages

This site is a plain static folder: **no build command**, and the **build output directory is the repository root itself** (`/`).

### Option A — Connect a Git repository (recommended for ongoing edits)

This repo has already been initialized locally (`git init`) with everything committed on `main`. To finish pushing it and connect it to Cloudflare Pages:

**1. Create an empty repository on GitHub or GitLab** (via their website — don't initialize it with a README, license, or `.gitignore`, since this folder already has its own history).

**2. Point this local repo at it and push:**
```bash
cd quanum-website
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```
Replace `<YOUR_REPO_URL>` with the URL your Git host gave you, e.g. `git@github.com:your-org/quanum-website.git` or `https://github.com/your-org/quanum-website.git`.

**3. In the Cloudflare dashboard:** **Workers & Pages → Create → Pages → Connect to Git**, select the repository, and use these exact settings:

| Setting | Value |
|---|---|
| Framework preset | `None` |
| Build command | *(leave empty)* |
| Build output directory | `/` |
| Root directory | `/` |
| Environment variables | none needed |

**4. Click Deploy.** Cloudflare builds and serves the site (there's nothing to actually build, so this just publishes the files), and every future `git push` to the connected branch redeploys automatically.

For any later change: edit the files, then
```bash
git add .
git commit -m "Describe what changed"
git push
```

### Option B — Direct upload (no Git required)

1. Install the Cloudflare CLI: `npm install -g wrangler`
2. From inside this project folder, run:
   ```bash
   wrangler pages deploy .
   ```
3. Follow the prompts to log in and create a new Pages project. Wrangler uploads the current folder as-is — there's no build command or output directory setting to configure, since the CLI prompt is deploying the folder you ran it from.

### Connecting the domain

Once the Pages project is live, go to the project's **Custom domains** tab and add `quanumgroup.com` (and `www.quanumgroup.com` if you want that variant too). If the domain's DNS is already on Cloudflare, this is a one-click step; otherwise Cloudflare will give you DNS records to add at your registrar.

This README stops short of actually deploying, pushing to a real remote, or registering anything — the commands above are ready to run whenever you decide to go live.

## Intentionally not included

Per the project brief, this site does not include: a database, a login system, a CMS, a payment system, or analytics/tracking scripts. The homepage's "Contact" section is a `mailto:` link only, and `apply.html`'s form doesn't yet submit anywhere (see "The apply page" above). The site also doesn't reference any subsidiaries, clients, employees, offices, revenue figures, awards, or company history that weren't provided — the copy sticks to what's known to be true about Quanum LLC today.

## Security headers

`_headers` sets a strict Content-Security-Policy, HSTS, and a few other hardening headers on every response. The site loads nothing from third-party origins (no web fonts, no external scripts, no analytics), so the policy can be strict without breaking anything — this was verified directly, including the JSON-LD block in `index.html`'s `<head>`, before being added. If you later add something that loads from another origin (an embed, a widget, a font from a CDN), you'll need to add that origin to the matching directive in `_headers` or it will be blocked.

## Before this goes live

A few things to revisit before launch:
- `privacy.html` and `terms.html` are clearly marked placeholders — replace them with real policies before relying on them legally.
- `robots.txt`, `sitemap.xml`, and the Open Graph/canonical URLs in each page's `<head>` all assume the site is live at `https://quanumgroup.com/`; update them if the final domain differs.
- `og-image.png` was generated to match the site's own design language (not a stock photo or invented branding) — swap it for a different image if you'd prefer, keeping it at 1200×630 for best compatibility with link previews.
- `apply.html` doesn't actually deliver submissions anywhere yet — see "The apply page" above before announcing or linking to it.
