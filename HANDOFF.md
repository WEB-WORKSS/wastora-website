# Wastora website: handoff

Built from *Wastora: Business Concept and Strategy* (6 Dec 2026). Everything below needs a real fact, a decision or a check from you before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

All of these are edited in `src/config.json`. Then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `wastora.site` | Taken from the concept doc, where it is only an *example*. It must be a domain you own. AWS checks that it matches your application email. |
| **Business email** | `bello@wastora.site` | Must be a working mailbox on the same domain. It appears on every page and in the structured data. |
| **Founders** | Bello Khalil, Founder & CEO | Shown on `/about/#team` and in the structured data. Still missing: a **LinkedIn URL** and a **photo** (put it in `src/assets/img/team/`). Until a photo is added the card shows initials. AWS reviewers look for founders they can verify, so the LinkedIn link matters. Add any co-founders to the same list. |
| **Legal entity name and country** | none | Shown in the footer, About page, Privacy Policy and structured data when provided. Without a country, the Terms have no governing-law clause. |
| **Address / HQ** | none | Optional. Shown on About, Contact, the footer and the legal pages when provided. |
| **Company LinkedIn page** | `https://www.linkedin.com/company/wastora` | Shown as the company page in the footer, Company facts on Home and About, Contact sidebar, and structured data. |

## 2. Decisions and checks

- **Contact form delivery.** With no `formEndpoint` set, the form opens the visitor's email app pre-filled to your address. This works, but some visitors won't send the email. For direct delivery, deploy `infra/contact-form` (AWS Lambda + Amazon SES) and set `formEndpoint` to its function URL. If you do, the Lambda and SES become *deployed* AWS services, and you can update the Technology page accordingly.
- **AWS status.** The Technology page says no AWS service is deployed or configured yet, and labels all of them *Proposed*. That matches the concept doc. As you build, move each service into "Deployed and tested" or "Configured, not yet tested" (`src/pages/technology.mjs`), and make sure your AWS Activate application says the same thing. If you host the site on AWS Amplify or S3 + CloudFront, that is a true *deployed* claim you can add.
- **Legal review.** The Privacy Policy and Terms are written for what the site actually does today (contact form, no cookies or analytics, Google Fonts, the demo in local storage). They mention the Nigeria Data Protection Act 2023 and the Nigeria Data Protection Commission. Have a lawyer review them, especially once you have a registered entity.
- **Google Fonts.** Fonts load from Google, and the Privacy Policy says so. If you would rather avoid that, self-host the three fonts and remove that paragraph.
- **Company size.** Not shown anywhere on the site. The brief's default was "2–10 employees (verify)". Add it only if it's true.
- **Pricing.** Shown as *proposed, not yet confirmed*, exactly as in the concept doc. The Growth plan's batch allowance isn't defined in the doc, so the site says it would be agreed per customer.

## 3. Content choices made for accuracy

- **Industry figures.** Three figures, each linked to a source checked on 6 Dec 2026:
  - 30–40M tonnes lost and ₦3.5–5 trillion value in 2025, an OTACCWA estimate reported by Nairametrics (23 Feb 2026).
  - 30–40% post-harvest loss for many commodities, from the NESG as reported by Daily Trust (14 Sep 2026).
  The site says these describe the industry, not Wastora's results.
- **Left out because they couldn't be verified:** the doc's Vanguard "preservation, not production" quote. The Guardian copy of a similar headline refused automated access.
- **Left out on purpose:** the CB Insights figures and competitor names (Winnow, Leanpath). The comparison table compares ways of working, not named products.
- **Feature stages, everywhere:** Batch Log, Spoilage Forecast, alerts, sensor connection and the Loss Dashboard are *in development*. Rescue Market is *roadmap*. Only the website and the in-browser demo are *available now*. The status pill reads "In development · pilot sites wanted in Lagos".
- **The demo.** Every screen carries a "Demo · Sample data" label. All sites, batches (DEMO-B101 to DEMO-B120), buyers and naira values are fictional. The forecast rules are simplified for illustration, and explanations come from calculated values in the browser, not from live AI.

## 4. Cross-page audit (as built)

Every page and the metadata read the same values from `config.json`:

- name: Wastora
- domain: www.wastora.site
- email: bello@wastora.site
- founded: 2026
- stage: building initial product
- first market: Lagos, Nigeria
- AWS: proposed only
- pricing: proposed

The build fails if a page has a broken internal link, a missing anchor, more than one `<h1>`, or placeholder text.

## 5. Before applying to AWS Activate

- The site is live on your own domain, over HTTPS, at `https://www.<domain>`.
- Your application email is on that same domain.
- The founder names on the site match the application and LinkedIn.
- The AWS services described on the site match what you say in the application.
- You have a separate AWS account on a paid plan, opened with the domain email, as the concept doc notes.
- No website guarantees credits. A consistent, honest company on a matching domain is what helps.
