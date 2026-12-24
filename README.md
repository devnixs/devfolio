# thera-engineering.com

Source of [www.thera-engineering.com](https://www.thera-engineering.com/) — the
personal site of Raphael ATALLAH (Thera Engineering).

Static site built with [Astro](https://astro.build): the pages are plain HTML
at build time, with one tiny external script for the contact email reveal.
No framework runtime is shipped.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321 with hot reload
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

## Structure

| Path                   | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `src/data/site.js`     | **Edit this.** All content: projects, skills, links |
| `src/pages/`           | `index.astro`, `404.astro`                          |
| `src/pages/openclaw/`  | Unlisted privacy policy and terms for the OpenClaw Google OAuth app (used by the Hermes agent) (`noindex`, not in sitemap) |
| `src/components/`      | Header, Section, SummaryItem, SectionContact        |
| `src/layouts/Layout.astro` | HTML shell: SEO/OG/JSON-LD head, footer       |
| `src/styles/global.css`| The entire design (plain CSS, no framework)         |
| `public/`              | Favicons, manifest, logo, `og.png`, `robots.txt`, `reveal.js` |
| `src/images/`          | Original brand assets (not served directly)         |

## Deploy

`astro build` produces `dist/`, which any static file server can serve.
`deploy/Caddyfile` is the reference config for Caddy: compression, immutable
caching for fingerprinted assets, security headers (HSTS/CSP), apex → `www`
308 redirect, and the built `404.html` for missing pages. Adjust the `root`
path, then:

```sh
caddy run --config deploy/Caddyfile
```

## Before deploying

- Fill the legal placeholders ("mentions légales", LCEN) in the footer of
  `src/layouts/Layout.astro`: SIRET, registered address, hosting provider.
- `og.png` (the social sharing image) is generated from the logo; regenerate
  it if the brand changes.
