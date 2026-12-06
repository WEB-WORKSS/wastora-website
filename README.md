# Wastora website

Static multi-page site plus an in-browser demo on sample data. No framework and no dependencies: just Node 18+ for the build.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4321 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address, form endpoint. Blank fields are left off the site, never invented. |
| `src/pages/*.mjs` | One file per route. Industry statistics and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | Layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | Demo sample data and forecast rules. The product visuals on marketing pages are computed from this, so they match the demo exactly. |
| `src/assets/js/demo.js` | The `/demo` app (stock list, batch view, rescue offer, log a batch, loss dashboard). State is in `localStorage`. |
| `src/assets/css/` | `site.css` (design system) and `demo.css`. |
| `infra/contact-form/` | Optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | Source for `og-image.png` (rendered at 1200×630). |

Routes: `/`, `/product/`, `/how-it-works/`, `/solutions/` (anchors `#cold-rooms`, `#aggregators`, `#supermarkets`, `#traders`, `#rescue-buyers`), `/technology/`, `/security/`, `/pricing/`, `/about/` (`#team`), `/demo/` (hash routes `#/batch/DEMO-B101`, `#/log`, `#/dashboard`), `/contact/` (`?plan=starter|growth|enterprise|pilot|buyer`), `/privacy/`, `/terms/`, and `404.html`.

## Deploying

`dist/` is plain static files using directory URLs (`/product/` → `product/index.html`).

**AWS Amplify Hosting** (simplest on AWS): connect the repo or drag-and-drop `dist/`. Build command `node build.mjs`, output directory `dist`. Add a custom-domain for `www.<domain>` and redirect the apex to it. Add a 404 rewrite: source `/<*>`, target `/404.html`, type `404`.

**Amazon S3 + CloudFront**: upload `dist/` to a bucket; in CloudFront use a CloudFront Function to append `index.html` to directory requests, and set a custom error response for 403/404 → `/404.html` with status 404.

**Vercel**: `vercel.json` already sets the build command (`node build.mjs`) and output directory (`dist`), so importing the repo needs no extra settings. `404.html` is served automatically.

Any other static host (Netlify, Cloudflare Pages) also works with `dist/` as the publish directory; they serve `404.html` automatically.

After deploying, check that `https://www.<domain>/sitemap.xml` lists every page and submit it in Google Search Console.
