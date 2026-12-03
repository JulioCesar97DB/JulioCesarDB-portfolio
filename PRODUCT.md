# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers at US product companies filling **frontend** roles; his backend work counts as a plus, not the headline. They arrive from a resume, LinkedIn or an application link, skim in under a minute on desktop or phone, and need to answer: what has this person actually built, how deep does it go, and how do I get the resume or reach him.

Secondary: engineers on the hiring loop who click into projects and code to judge depth.

## Product Purpose

A personal portfolio for Julio César Díaz that shows what he knows and can do through real, shipped work. Success: a US hiring manager for a frontend role leaves convinced by the evidence, downloads the resume or gets in touch.

## Positioning

The work does the talking. Julio is a software engineer specializing in frontend. He has taken several SaaS products from an empty repo to production, often as the sole frontend engineer, working on the FastAPI, Node and Postgres side when a feature needs it, and cares about the frontend craft (performance, accessibility, clean architecture) and about the product and its users, not just the ticket.

The site must **show, not sell**. The owner explicitly rejects an openly self-promotional, "hire me" tone, and boastful copy in general: no self-praise ("pixel-perfect", "comprehensive", "enterprise", "scalable, maintainable"), no figures that cannot be defended. Contact and resume must be easy to find but quiet; no hype, no sales copy, no availability banners.

## Operating Context

- Visitors usually come from a job application, resume link, LinkedIn or GitHub.
- English only, US market.
- Owner's background: Cuba (ETECSA, UCLV) → Spain (Alicante, Second Window, freelance) → Florida (Legacy BHC, ConsumrBuzz). He is willing to tell this story as part of who he is.

## Capabilities and Constraints

- Astro 7 + Tailwind CSS 4 static site; all content is data-driven from `cv.json` (aliased `@cv`). Keep that single source of truth.
- Routes: `/` (home) and `/resume` (the printable resume, `noindex`). The old `/archive` page is gone; the path redirects to `/#work`.
- Domain: juliocesardb.com.
- Resume PDF: `public/resume.pdf` is `/resume` printed to Letter (the page's own margins, background graphics on) from headless Chrome; two pages, with his phone number in the header. Reprint it whenever `cv.json` changes (last reprinted 2026-12-03).
- Decided 2026-12-03 (replaces the 2026-11-12 "Full-stack engineer" decision): the site and the resume title him a software engineer specializing in frontend (`headline` in the hero, `label` "Software Engineer, Frontend" on the resume and in metadata); his ConsumrBuzz role stays "Software Developer". The hero carries no counts or metrics and does not mention the two personal products, which are unfinished. The same plain, factual, non-boastful tone applies to the whole site and resume: counts sit in Experience and Work, never in headlines.
- The owner did **not** approve using his photo. It was removed from `public/` on 2026-11-15; do not add one unless he says so.
- The owner did **not** approve an "open to work" / availability statement. Do not add one.

## Brand Commitments

- Voice: mixed — warm, first-person and personal in the About/story; plain and factual in experience and projects, with a number only where it can be checked. Never salesy or boastful.
- Standing visual preference (chosen 2026-11-11 after two direction re-rolls): **no themed metaphor** (no museum, datasheet, poster or retro concepts). A modern, direct portfolio executed at the craft level of Linear, Vercel, Stripe and Apple, with some personality of its own. Balance: restrained but not empty; attractive but not flashy.
- The previous design is a recognizable copy of Brittany Chiang's portfolio (v4 layout and palette, v2 section copy). The redesign must not reuse her layout, palette, section titles ("Where I've Worked", "Some Things I've Built", "Other Noteworthy Projects", "Get In Touch / Say Hello") or phrasing.

## Evidence on Hand

- Shipped products with screenshots in `src/assets/projects/`: ConsumrBuzz, BookEasely, ReviewBoost, Turing Dream (Second Window client). The work projects deliberately carry no link to the live product: their `url` in `cv.json` stays empty and their cards render without a visit link.
- Other work: Cloud infrastructure designer (Balsain Almena / Second Window, drag-and-drop multi-cloud designer that deployed to AWS, Azure, or GCP through Terraform; it never reached production), BetHomeWeb (sports betting), Employee Management Suite (Legacy BHC), Telecommunications Management System (ETECSA).
- Numbers in `cv.json`: 240,000+ business listings across 5,800+ locations and 8 roles and 3 languages (ConsumrBuzz); 95% test coverage, sub-2s LCP, 90+ Lighthouse and delivery in 6 months (BetHomeWeb, built with a team, not solo); 200+ employees (Legacy BHC); 10,000+ daily users (ETECSA); a 100 Lighthouse performance score (this site). Use only these, and keep them out of the hero; do not invent metrics, testimonials, clients or logos.
- Removed 2026-12-03 as hard to defend; do not bring back: +40% team velocity (Second Window), +40% regional processing efficiency and 50% faster feedback processing (ETECSA), 60% less administrative overhead (Legacy BHC), 99.9% uptime, a zero-downtime record.
- B.Sc. Software Engineering, Universidad Central "Marta Abreu" de Las Villas (2016–2021). Spanish native, English professional.

## Product Principles

1. **Evidence over claims.** Every statement about skill should sit next to the work or number that proves it.
2. **Quiet confidence.** No hype, no "hire me" pressure; contact and resume are present and obvious, never pushy.
3. **Lead with the best work.** Depth on the flagship products beats an even list of everything.
4. **Authored, not templated.** The site itself is a frontend work sample; it must look like his, not like a known template.
5. **Fast and accessible by default.** The site has to live up to the performance and accessibility it claims.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor: keyboard navigation, visible focus, correct heading outline, 44px touch targets on mobile, reduced-motion support. Keep the existing skip link and focus styles.
