# Praveen Isukapalli Portfolio

Personal portfolio for a Backend Developer, built with vanilla HTML, CSS and JavaScript modules and served by a small Node.js server with **zero dependencies**.

## Run locally

```bash
npm start      # http://localhost:3000 (set PORT to change it)
```

## Features

- **Hero intro** with the full company summary and small floating badges (company, degree, location) placed around the portrait.
- **"How I build" system explorer**: animated, keyboard-accessible diagrams of the web backend, automated batch processing and delivery flows.
- Light/dark theme with a View Transitions circular reveal, saved per visitor and applied before first paint (no flash).
- Scroll progress bar, scroll-spy navigation, reveal animations, animated counters and cursor spotlight cards.
- Contact form with inline validation, a character counter, toasts and a honeypot. It sends messages to your email through [Formspree](https://formspree.io) (set the form ID in `contactEndpoint` in `src/js/profile.js`).
- Accessibility: skip link, focus-visible styles, ARIA tabs/listbox/dialog patterns, `prefers-reduced-motion` support, and a page that stays fully readable without JavaScript.
- SEO: canonical URL, meta/Open Graph tags with a 1200×630 share image (`assets/og-image.jpg`), JSON-LD `Person` schema, `robots.txt` and `sitemap.xml`, all pointing at `https://ipraveen.in`. The browser-tab icon is the "PI" monogram in `assets/favicon.svg`.

## Deployment

The site is live at **https://ipraveen.in**, hosted on [Vercel](https://vercel.com). Every push to `main` redeploys it.

- `vercel.json` publishes the `src/` folder as-is (no build step) and sends the same security headers (CSP and others) as `server.js`. If you change one, update the other.
- Caching: `src/assets/*` is cached for 1 day (then refreshed in the background), and `src/fonts/*` for 1 year. Changes to the resume or photos can take up to a day to reach returning visitors. Never change a font file in place; give it a new file name instead.
- Vercel serves `src/404.html` for unknown paths.
- The domain is registered at GoDaddy. In GoDaddy DNS, `@` has an `A` record and `www` has a `CNAME` record, using the values shown in Vercel under **Project → Settings → Domains**. `www.ipraveen.in` redirects to `ipraveen.in`.

## Project structure

```
portfolio/
├── package.json            # npm start (no dependencies)
├── server.js               # Static server (gzip, ETag/304, CSP, 404 page)
├── vercel.json             # Production hosting: publish src/, security + cache headers
├── src/
│   ├── index.html          # All page content (static, crawlable)
│   ├── 404.html            # Custom not-found page
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── assets/
│   │   ├── icons.svg                       # SVG sprite, used via <use href="assets/icons.svg#i-name">
│   │   ├── profile-{240,480,720}.webp      # Hero portrait in 3 widths; the browser picks one via srcset
│   │   ├── favicon.svg                     # "PI" monogram browser-tab icon
│   │   ├── og-image.jpg                    # Link preview image for LinkedIn, WhatsApp, etc.
│   │   ├── certificates/                   # Certificate images (WebP), loaded only when "View" is clicked
│   │   └── Praveen_Isukapalli_Resume.pdf   # Served by every "Resume" button
│   ├── fonts/              # Self-hosted Latin variable fonts (WOFF2), declared in tokens.css
│   ├── css/                # Loaded in this order
│   │   ├── tokens.css      # Design tokens (colors, fonts, spacing, motion) for both themes
│   │   ├── base.css        # Reset, typography, a11y helpers, reveal + reduced-motion rules
│   │   ├── layout.css      # Backdrop, navbar, section scaffolding, footer
│   │   ├── components.css  # Buttons, cards, chips, terminal, toasts, form fields
│   │   └── sections.css    # Section-specific styles in page order
│   └── js/
│       ├── theme-init.js   # Tiny blocking script: applies the saved theme before paint
│       ├── main.js         # Entry module: boots each feature in isolation
│       ├── profile.js      # Data: system flows, typing phrases, contact endpoint, experience start date
│       ├── dom.js          # Helpers: $, el(), icon()
│       ├── ui.js           # Theme, navigation, typing, scroll reveal, spotlight, toasts, clipboard, certificate viewer
│       ├── flows.js        # "How I build" system diagrams
│       └── contact.js      # Contact form (Formspree)
```

### Editing content

- **Page copy** (about, experience, projects, awards…) lives in `src/index.html`.
- **Interactive content** (system flow diagrams, typing phrases, Formspree endpoint) lives in `src/js/profile.js`.
- **Resume**: replace `src/assets/Praveen_Isukapalli_Resume.pdf`, keeping the same file name.

## Design system

All tokens live in `src/css/tokens.css` as CSS variables. Change them there and the whole site follows.

### Typography

| Role     | Font                                                               | Weights       | Usage                                       |
| -------- | ------------------------------------------------------------------ | ------------- | ------------------------------------------- |
| Headings | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)   | 500, 600, 700 | Titles, section headings, metrics           |
| Body     | [Inter](https://fonts.google.com/specimen/Inter)                   | 400, 500, 600 | Paragraphs, buttons, form fields            |
| Mono     | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | 400, 500      | Photo labels, eyebrows, tags, 404 terminal  |

Type scale: hero `clamp(2.2rem, 4.6vw, 3.6rem)`, section title `clamp(1.6rem, 3.2vw, 2.25rem)`, body `1rem` at line-height `1.7`.

The fonts are self-hosted from `src/fonts/` (Latin subset, one variable WOFF2 per family), not loaded from Google Fonts. This avoids extra connections before text can render.

### Color palette

**Brand (shared across themes)**

| Token        | Value                        | Usage                                  |
| ------------ | ---------------------------- | -------------------------------------- |
| `--primary`  | `#7C5CFF`                    | Primary actions, highlights, focus     |
| `--accent`   | `#22D3EE`                    | Secondary highlights, flow packets     |
| `--gradient` | `#7C5CFF → #22D3EE` (135deg) | Buttons, logo, active tabs             |
| `--success`  | `#34D399`                    | Status dot, pills, success messages    |
| `--warning`  | `#FBBF24`                    | Warnings                               |
| `--danger`   | `#F87171`                    | Validation errors                      |

The terminal box on the 404 page (`--term-*` tokens) stays dark in both themes.

**Themes**

| Token          | Dark (default) | Light     |
| -------------- | -------------- | --------- |
| `--bg`         | `#07090E`      | `#F7F8FC` |
| `--surface`    | `#0D121B`      | `#FFFFFF` |
| `--surface-2`  | `#131A26`      | `#F2F4F9` |
| `--text`       | `#C8D0DD`      | `#3B4659` |
| `--text-muted` | `#8A94A7`      | `#5B677C` |
| `--heading`    | `#F5F7FB`      | `#0B1220` |

`--primary-text` and `--accent-text` are contrast-safe text variants of the brand colors for each theme.

### Layout and shape

| Token             | Value                                  |
| ----------------- | -------------------------------------- |
| `--container`     | `1200px` max width                     |
| `--nav-height`    | `72px`                                 |
| `--section-space` | `clamp(3rem, 5vw, 4rem)`               |
| `--radius-sm`     | `10px` (buttons, inputs, chips)        |
| `--radius`        | `16px` (cards)                         |
| `--radius-lg`     | `24px` (terminal, contact panel)       |
| `--ease-out`      | `cubic-bezier(0.16, 1, 0.3, 1)`        |

Breakpoints: `1240px` (compact logo), `1024px` (bento reflow), `960px` (mobile menu, stacked hero), `900px` (vertical flows, stacked projects), `640px`/`520px` (single column).

### Page sections

1. Hero: typing headline, company intro, portrait with detail labels and impact metrics
2. Systems: interactive web backend, batch processing and delivery flow diagrams
3. Skills: bento grid of tool categories (AWS, backend, languages, databases, DevOps, tools)
4. Experience: impact metrics and grouped achievements
5. Projects: case-study cards with illustrative mockups
6. Achievements: education timeline with highlighted grades beside awards, then a full-width row of certifications (each opens the full certificate in a pop-up)
7. Contact: email (with copy button) and phone, social icon links and a validated form
8. Footer
