# ukrainespa.ae

React (Vite) site for ukrainespa.ae, migrated from WordPress. Every page is
prerendered to static HTML at build time, so it can be hosted on Cloudflare Pages.

- Build command: `npm run build`
- Output directory: `dist`

## Where things live

- `src/site.js` — phones, WhatsApp, address, opening hours
- `src/data/services.js` — services, prices, texts and SEO titles
- `src/data/legal.js` — Privacy Policy, Terms of Use, Cookie Policy
- `public/_redirects` — 301 redirects carried over from WordPress
- `public/wp-content/uploads/` — images, same paths as on the old site
