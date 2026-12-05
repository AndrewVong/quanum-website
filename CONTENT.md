# Editable Content Reference

Every piece of user-facing text on the site, listed by section. Each entry names the file it lives in and the current copy, so you can find and change it quickly (search for the quoted text in that file).

## Global / metadata (`index.html`, `<head>`)

| Item | Current value |
|---|---|
| Page title | `Quanum LLC \| Building Useful Ventures for the Long Term` |
| Meta description | `Quanum LLC is an independent parent company exploring and developing focused opportunities across technology, security, trade, and other areas.` |
| Open Graph / Twitter title / description | Same as above, duplicated for social sharing previews |
| Open Graph / Twitter image | `og-image.png` (1200×630, generated in the site's own colors and type — not a stock photo) |
| JSON-LD organization description | `Quanum LLC is an independent parent and umbrella company based in Los Angeles, California, exploring and developing focused opportunities across technology, security, trade, and other areas.` |
| Contact email (used in JSON-LD, footer link, contact section) | `hello@quanumgroup.com` |

## Header (`index.html`)

| Item | Current value |
|---|---|
| Logo text | `QUANUM` |
| Nav links | `About`, `Focus`, `Get Involved`, `Contact` (appear twice — desktop nav and mobile nav). `Get Involved` links to `/apply.html`; the rest are same-page anchors. |

## Hero (`index.html`, `.hero` section)

| Item | Current value |
|---|---|
| Headline (H1) | `Building useful ventures for the long term.` |
| Supporting text | `Quanum LLC is an independent parent company exploring and developing focused opportunities across technology, security, trade, and other areas.` |
| Primary button | `Contact Quanum` (links to the Contact section) |
| Secondary link | `Learn more` (links to the About section) |

## About (`index.html`, `#about` section)

| Item | Current value |
|---|---|
| Eyebrow label | `About` |
| Heading (H2) | `A foundation for practical ventures` |
| Paragraph 1 | `Quanum LLC is a parent and umbrella company based in Los Angeles, California. It exists to provide a foundation for developing practical businesses and projects over time.` |
| Paragraph 2 | `Each opportunity is evaluated on its own merits, with attention to usefulness, responsible execution, and long-term potential. Rather than operating around a single product or market, Quanum functions as a structure — one built to support independent ventures as they take shape.` |
| Paragraph 3 | `Quanum is deliberate about what it takes on. This is early-stage work, approached with patience: each venture is expected to prove itself on its own terms before it grows.` |

## Focus (`index.html`, `#focus` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Focus` |
| Heading (H2) | `Areas of interest` |
| Intro sentence | `Quanum is developing interest in the following areas. These are not established divisions or current service offerings — they represent where attention is currently focused.` |
| Card 1 title / body | `Technology` — `Exploring tools and services that make complex work simpler.` |
| Card 2 title / body | `Security` — `Developing practical ways to help organizations operate more securely.` |
| Card 3 title / body | `Trade` — `Considering opportunities that connect useful products, businesses, and markets.` |

## Approach (`index.html`, `.approach` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Approach` |
| Principle 1 title / body | `Start with the problem` — `Good ventures begin with a clear understanding of what people need.` |
| Principle 2 title / body | `Build carefully` — `Practical progress matters more than unnecessary complexity.` |
| Principle 3 title / body | `Grow with purpose` — `Long-term value matters more than short-term attention.` |

## Contact (`index.html`, `#contact` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Contact` |
| Heading (H2) | `Have an opportunity worth discussing?` |
| Invitation sentence | `Quanum welcomes thoughtful conversations about potential ventures, partnerships, and practical ideas.` |
| Email button | `hello@quanumgroup.com` (mailto link) |

## Apply page (`apply.html`)

This page is linked from the main nav as "Get Involved" (desktop and mobile, on every page) but still marked `noindex`, so search engines won't surface it independently — it's reachable by navigating the site, just not indexed. Its form doesn't submit anywhere yet — see the README's "The apply page" section. Its own header has the same full nav as the homepage (Home/About/Focus/Contact, since About/Focus/Contact are sections on the homepage, not separate pages).

| Item | Current value |
|---|---|
| Eyebrow label | `Get involved` |
| Heading (H1) | `Introduce yourself` |
| Intro sentence | `Quanum occasionally connects with people whose background fits its areas of interest — technology, security, trade, and other focused areas. If you'd like to be considered for future opportunities, share some basic information and a resume below.` |
| Not-yet-connected notice | `This form is not yet connected to a review process — submissions aren't being received automatically. If you'd like to reach Quanum directly in the meantime, email hello@quanumgroup.com with your information and resume attached.` |
| Form fields | Full name (required), Email (required), Phone (optional), Area of interest (optional — Technology/Security/Trade/Other, matching the homepage Focus section), a free-text note (optional), Resume upload (required, PDF/Word, 10MB hinted), a consent checkbox (required) |
| Consent checkbox | `I agree that Quanum may use this information, including my resume, to evaluate potential opportunities, and may retain it for that purpose. See the privacy policy.` |
| Footnote under the form | `Information submitted here would be used only to evaluate interest in potential opportunities with Quanum. See the privacy policy for more.` |
| Honeypot field (`companyWebsite`) | Not real content — a hidden decoy field for spam bots, invisible to visitors and screen readers. Leave it in place; don't delete it as "unused." |
| Submit-time message (shown by `script.js` instead of actually sending anything) | `This form is not yet connected to a review process, so nothing was sent. Please email hello@quanumgroup.com directly in the meantime with your information and resume attached.` |

## Footer (`index.html`, `apply.html`, `privacy.html`, `terms.html`, `404.html` — identical in all five)

| Item | Current value |
|---|---|
| Company name | `Quanum LLC` |
| Location | `Los Angeles, California` |
| Copyright line | `© 2021–[current year, end year filled in automatically by script.js] Quanum LLC. All rights reserved.` |
| Legal links | `Privacy`, `Terms` |

The footer links just read "Privacy" and "Terms" — the placeholder notice lives on the destination pages themselves (see below), so the footer doesn't need to say it twice.

## Placeholder pages

`privacy.html` and `terms.html` each contain a short, clearly-labeled placeholder notice explaining that the real policy hasn't been written yet, plus a link back to the home page. Edit the text directly in those files once real policies are ready — nothing else on the site needs to change.

## 404 page (`404.html`)

A small branded "page not found" page, styled the same as the rest of the site, with a link back home. Cloudflare Pages serves this automatically for any URL that doesn't match a real page — no configuration needed.

## What is intentionally *not* on the site

To avoid overstating the company, the site does not mention: subsidiaries, clients, employees, office locations beyond Los Angeles, revenue, funding, awards, press mentions, or company history/founding date. If any of these become true and public, add them deliberately rather than restoring generic placeholder language.
