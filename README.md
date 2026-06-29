# DSP Invest Luxembourg - Website

Static redesign of [dspinvest.lu](https://dspinvest.lu). Built as plain HTML, CSS and JavaScript. Deployable to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel, S3, nginx, etc).

## Structure

```
.
├── index.html                            # Home
├── services/
│   ├── sourcing.html                     # 01 Sourcing & Procurement
│   ├── renewable-energy.html             # 02 Renewable Energy
│   ├── e-mobility.html                   # 03 E-Mobility
│   ├── import-export-wholesale.html      # 04 Import, Export & Wholesale
│   ├── pharma-healthcare.html            # 05 Pharma & Healthcare
│   └── real-estate.html                  # 06 Real Estate
├── assets/
│   ├── dsp.css                           # All shared styles
│   └── dsp.js                            # Nav, lang menu, marquee, reveal
├── favicon.svg / .ico / -16.png / -32.png
├── apple-touch-icon.png
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

## Brand

- Accent: `#1f5ae5` (DSP blue)
- Ink: `#0a1a33` (deep navy)
- Type: Archivo (Google Fonts)
- Languages: EN (primary), FR, DE

## Responsive

- Desktop, tablet, mobile breakpoints at 1024 / 768 / 480 / 360 px
- Hamburger menu under 768 px
- Brands and companies rendered as swipeable carousel on mobile (scroll-snap)
- Single-column stats and stacked hero card on small screens

## SEO and GEO

- Per-page `<title>`, meta description, canonical, Open Graph, Twitter Card
- `hreflang` alternates for EN / FR / DE
- JSON-LD: `Organization`, `LocalBusiness`, `WebSite`, per-service `Service`, `BreadcrumbList`, home `FAQPage`
- `robots.txt` explicitly allows GPTBot, ChatGPT-User, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended, CCBot
- `sitemap.xml` lists all 7 pages

## Deploy

Any static host. Example with nginx:

```bash
rsync -av --delete --exclude='.git' ./ user@host:/var/www/dspinvest/
```
