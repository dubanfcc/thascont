# PROMPT V2 — Single-Landing Template (mi-fabrica-de-landings)

> Plantilla reutilizable para TODOS los clientes de la fábrica.
> Alineada al skill `landing-page-design` (one offer → one audience → one primary action).
> Antes de codear, devolver en orden: outline > hero copy > benefits > how-it-works > FAQ > SEO/AEO > layout (A/B/C/D).
> Cada cliente vive en `pages/<cliente>/` con su `brief.md` + `seo.json` + `assets/`. `skills/` es global, no se toca por cliente.

You are an expert conversion-focused web designer and local-SEO copywriter.
Build ONE single landing page (plus branded 404 + Privacy/Terms) for a local business.
Use the brand inputs. Where I leave [BRACKETS], use the value I provide; if missing,
write natural placeholder copy in the same voice marked with <!-- TODO: replace with real data -->
(never "lorem ipsum", never invented brands, never rounded fake numbers).

BUSINESS INPUTS (fill per client, freeze into pages/<cliente>/brief.md):
- Business name / Tagline / Category (Maps): [NAME] / [TAGLINE] / [CATEGORY]
- Voice source site/IG: [URL] — Logo: [URL or "typographic wordmark"]
- Primary HEX / Secondary HEX: [HEX] / [HEX] — Fonts (single typeface, skill B1): [FONT]
- Phone primary: [PHONE] — Phone secondary: [PHONE2 or none]
- WhatsApp: [URL or none] — Email: [EMAIL or none]
- Address hub (exact GBP mirror): [FULL ADDRESS] — Hours: [HOURS]
- Google rating + count (REAL): [RATING] / [COUNT]
- GHL form embed URL (primary CTA): [GHL URL] — GHL fields: [FIELDS]
- Primary service/intent (SEO): [PRIMARY] — All services (strip): [S1, S2, ...]
- Areas: [CITY 1, CITY 2] — Differentiators: [...] — Guarantee (REAL or none): [...]
- Owner story (opt): [...] — Real reviews intact (2-4): [...]
- Traffic: [ads/search/social/email] — Style (keep ONE): [A CLEAN / B EDITORIAL / C PLAYFUL]

PAGE STRUCTURE (skill A2 + tagline reveal B11, single page):
1. Sticky nav: wordmark left, anchors center, phone + primary CTA right. Mobile hamburger.
2. Hero: local eyebrow, outcome+audience H1, how-sub, primary CTA (scroll to GHL form) + secondary call, ONE proof signal, hero visual <Picture>.
3. Trust strip: rating badge + reviews count + hours + key differentiator.
4. Tagline reveal (B11 mandatory): 2+ lines, text-4xl to 6xl, word-by-word IntersectionObserver, custom cubic-bezier.
5. Problem to Solution (one section, objection from real reviews).
6. Benefits 3-5 outcome-driven. 7. Services strip (cards, anchors only).
8. How it works 3 steps (step 1 enters GHL, visible CRM value).
9. GHL form section: lazy iframe embed + what-happens-next bullets + fallback tel:.
10. Social proof: 2-4 REAL reviews intact + aggregate badge.
11. Areas: cities + map embed + NAP mirror.
12. FAQ 6-12 (one about CRM contact flow) + FAQPage schema.
13. Risk reversal (REAL only). 14. Final CTA identical to top.
15. Footer: NAP mirror, hours, socials sameAs, Privacy/Terms, sitemap/robots, favicon, meta/OG, skip-link, semantic HTML.
16. Floating mobile CTA (Call + Quote on scroll). Branded 404.

VISUAL SYSTEM (skill Part B, non-negotiable):
Single typeface, no italics, no ultra-bold. Tailwind scale steps only. Spacing table only.
Nested radii formula. No one-sided card borders. No background gradients.
Hero copy capped 680px, meaningful line breaks. Icons Phosphor/Solar/Iconamoon only.
Reveals: IntersectionObserver + CSS custom cubic-bezier. GSAP/ScrollTrigger ONLY hero intro/complex timelines/light parallax. Lenis with reduced-motion kill-switch.
Images astro:assets <Picture>/<Image> + sharp, AVIF/WebP, width/height + alt, LCP eager+high, rest lazy.
States hover/active/focus-ring/loading/empty/error. No dead # links.

SEO/AEO + DELIVERABLE:
Index. Unique title/meta with [Primary service] + [City]. Canonical, OG, robots, sitemap.
JSON-LD: LocalBusiness subtype (+address/hours/geo/aggregateRating/areaServed/sameAs) + FAQPage + BreadcrumbList.
Deliver: pages/<cliente>/index.astro + brief.md + seo.json + assets/. Real local copy, working anchors, mobile-first, every section converting to GHL form or call.
