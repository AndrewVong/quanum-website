# Editable Content Reference

Every piece of user-facing text on the site, listed by section. Each entry names the file it lives in and the current copy, so you can find and change it quickly (search for the quoted text in that file).

## Global / metadata (`index.html`, `<head>`)

| Item | Current value |
|---|---|
| Page title | `Quanum LLC \| Building Useful Ventures for the Long Term` |
| Meta description | `Quanum LLC is a Los Angeles-based parent company developing independent ventures, with current interest in technology, security, and trade.` |
| Open Graph / Twitter title / description | Same as above, duplicated for social sharing previews |
| Open Graph / Twitter image | `og-image.png` (1200×630, generated in the site's own colors and type — not a stock photo) |
| JSON-LD organization description | `Quanum LLC is a parent and umbrella company based in Los Angeles, California, developing independent ventures, with current interest in technology, security, trade, and other focused areas.` |
| Contact email (used in JSON-LD, footer link, contact section) | `hello@quanumgroup.com` |

## Header (`index.html`)

| Item | Current value |
|---|---|
| Logo text | `QUANUM` |
| Nav links | `About`, `Focus`, `Contact` (appear twice — desktop nav and mobile nav) |

## Hero (`index.html`, `.hero` section)

| Item | Current value |
|---|---|
| Headline (H1) | `Building useful ventures for the long term.` |
| Supporting text | `Quanum LLC is a parent company developing independent businesses, with current interest in technology, security, trade, and other focused areas.` |
| Primary button | `Contact Quanum` (links to the Contact section) |
| Secondary link | `Learn more` (links to the About section) |

## About (`index.html`, `#about` section)

| Item | Current value |
|---|---|
| Eyebrow label | `About` |
| Heading (H2) | `An umbrella for independent ventures` |
| Paragraph 1 | `Quanum LLC is a parent and umbrella company based in Los Angeles, California. It exists to create, develop, operate, and support a range of independent businesses over time.` |
| Paragraph 2 | `Rather than operating as a single company built around one product or service, Quanum functions as a structure. It provides the ownership, resources, and oversight that allow separate ventures to be built, tested, and run on their own terms.` |
| Paragraph 3 | `Quanum is deliberate about what it takes on. Ventures are developed carefully rather than launched for the sake of growth, and each one is expected to stand on its own.` |

## Focus (`index.html`, `#focus` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Focus` |
| Heading (H2) | `Areas of interest` |
| Intro sentence | `Quanum is developing interest in the following areas. These are not established divisions, products, or services — they represent where attention is currently directed.` |
| Card 1 title / body | `Technology` — `Exploring technology-driven ventures where a small, independent team can move deliberately.` |
| Card 2 title / body | `Security` — `Developing interest in cybersecurity, with attention to practical, well-run approaches to protecting systems and information.` |
| Card 3 title / body | `Trade and opportunities` — `Evaluating trade-related and other opportunities as they arise, with a preference for ventures that are sound, focused, and built to last.` |

## Approach (`index.html`, `.approach` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Approach` |
| Principle 1 title / body | `Practical by design` — `Decisions are grounded in what works, not in what is fashionable.` |
| Principle 2 title / body | `Independent by nature` — `Each venture is built to operate, and to be judged, on its own merits.` |
| Principle 3 title / body | `Built for the long term` — `Quanum favors patience and durability over speed or expansion for its own sake.` |

## Contact (`index.html`, `#contact` section)

| Item | Current value |
|---|---|
| Eyebrow label | `Contact` |
| Heading (H2) | `Get in touch` |
| Invitation sentence | `Quanum welcomes serious inquiries related to business, partnership, and opportunity.` |
| Email button | `hello@quanumgroup.com` (mailto link) |

## Footer (`index.html`, `privacy.html`, `terms.html`, `404.html` — identical in all four)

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
