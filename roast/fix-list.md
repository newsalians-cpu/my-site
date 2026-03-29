# Fix List — LogisticsGuru.ai
*Prioritized output from 5-person expert panel review*

---

## P0 — Launch Blockers
*Do not ship until these are resolved.*

---

### P0-1: Remove the testimonials section entirely
**File:** `index.html` — testimonials section (`id="results"`)
**Problem:** Testimonials have visible "Placeholder" badges. Subheadline reads "Early engagements. Real outcomes." — a contradiction that any sharp prospect will screenshot.
**Fix:** Delete the entire testimonials section and the `id="results"` nav link. Add it back only when you have 2–3 real quotes with names and companies. Do not replace with "coming soon."
**Reviewers:** All 5 unanimously.

---

### P0-2: Fix the contact form — add file upload or explain the real process
**File:** `index.html` — contact form (`id="contact-form"`)
**Problem:** The primary CTA across the entire site is "Send me your invoice." The contact form has no file attachment field. The mechanism for the core service action is missing.
**Fix option A:** Add `<input type="file" accept=".pdf,.csv,.xlsx">` to the form.
**Fix option B:** If file upload isn't practical (no backend storage), change contact section copy to say explicitly: "Fill in the form below. After submitting, email your invoice to [email address]. We'll confirm receipt within 24 hours." Then show an email address.
**Reviewers:** Marcus, Ankit, Meera.

---

### P0-3: Connect the form to a real endpoint
**File:** `index.html` — form JS at bottom
**Problem:** The form JS shows a success state client-side. No data is sent anywhere. A prospect who submits will never be contacted because the data disappears.
**Fix:** Integrate with Formspree (`action="https://formspree.io/f/[id]" method="POST"`), Netlify Forms (`netlify` attribute), or a mailto fallback. At minimum, add `action="mailto:nav@logisticsguru.ai" enctype="text/plain"` as a temporary fallback.
**Reviewers:** Marcus, Ankit.

---

### P0-4: Fix the dead "Book a call" secondary CTA
**File:** `index.html` — CTA block and contact section
**Problem:** `<a href="#">schedule 20 minutes here</a>` — this link goes nowhere. It's the only lower-commitment conversion path for visitors not ready to submit an invoice.
**Fix:** Replace `href="#"` with a real Calendly link, a mailto, or a WhatsApp link. Until you have a scheduling link, use `href="mailto:nav@logisticsguru.ai?subject=20-minute call request"`.
**Reviewers:** Ankit, Marcus.

---

## P1 — Important
*Fix before serious outreach or paid traffic.*

---

### P1-1: Add Nav's name to the About section
**File:** `index.html` — about section
**Problem:** The site is selling one person's domain expertise. That person is never named. "I got tired of watching this happen" from an unnamed person is weaker than the same sentence from a named person with 2 lines of background.
**Fix:** Add after the first paragraph of About: *"I'm Nav [surname], and I've spent [X] years in freight and logistics..."* or similar. Even a single sentence. This is the trust anchor the page is missing.
**Reviewers:** Shreya, Meera, Rohit, Ankit.

---

### P1-2: Add a pricing signal
**File:** `index.html` — services section or contact section
**Problem:** No price anywhere. Not a range, not "starting from." B2B ops and finance leads self-qualify against price before submitting forms. Absence of pricing reads as "probably expensive" or "figuring it out."
**Fix:** Add a line to the services section header or contact section: *"Single invoice audits from S$[X]. Monthly monitoring from S$[Y]/month. Contact for batch and retainer pricing."* Even rough ballparks reduce friction significantly.
**Reviewers:** Ankit, Meera, Shreya (majority — Rohit disagrees).

---

### P1-3: Resolve the "I" vs "We" pronoun inconsistency
**File:** `index.html` — services, CTA, contact sections
**Problem:** About section uses "I" throughout (correct — this is the differentiator). Services, CTA block, and contact section switch to "We." The whole brand positioning is "one person." Using "We" undermines it.
**Fix:** Do a find-replace for "We'll" → "I'll", "We run" → "I run", "We benchmark" → "I benchmark", "We arm you" → "I arm you" across services and CTA copy. Takes 10 minutes.
**Reviewers:** Shreya, Meera.

---

### P1-4: Source or remove the "23%" stat
**File:** `index.html` — hero subheadline and stats bar
**Problem:** "23% of freight invoices contain billing errors" appears twice with no source. Ops and finance people will Google it. If it's unsourced or fabricated, it damages credibility on a site built around verified numbers.
**Fix option A:** Find the original source (AFMS, Audit Highway, or similar industry report) and add a footnote or tooltip.
**Fix option B:** Remove from the hero subheadline (it appears immediately after in the stats bar anyway — the repetition adds nothing). Keep in stats bar with a `title` attribute linking to source.
**Fix option C:** Replace with a stat you can verify from your own work: "In our audits, X% of invoices contained at least one billing error."
**Reviewers:** Shreya, Ankit.

---

### P1-5: Add a data handling / confidentiality statement
**File:** `index.html` — contact section or new short section
**Problem:** Prospects are being asked to share freight invoices that contain shipment volumes, contracted rates, carrier account data — commercially sensitive. The only mention of data handling is one sentence buried in the form. This creates a question Meera specifically raised: who sees my data, and is there any protection?
**Fix:** Add a short statement near the form or as a separate "Privacy" section: "Your invoice data is used exclusively for the audit. I work alone — no offshore team, no third-party tools that retain your data. Data is deleted after report delivery. I'll sign an NDA on request."
**Reviewers:** Meera, Rohit.

---

### P1-6: Replace "How It Works" section with "What You Receive"
**File:** `index.html` — how-it-works section
**Problem:** The 3-step "How It Works" (Send → Audit → Report) covers the same ground as the About section's right-column cards. It adds no new information for a visitor who's read this far.
**Fix:** Replace this section with a "What the report looks like" section — even a mock-up of the report structure, or a screenshot with a description. The most common follow-up question from prospects is "what do I actually receive?" This section can answer it.
**Reviewers:** Ankit, Meera, Marcus.

---

## P2 — Nice to Have
*Improvements for after launch, when you have time.*

---

### P2-1: Tighten the hero subheadline — remove the hedge
**Current:** "Your last freight invoice was *probably* wrong."
**Problem:** "Probably" hedges the strongest possible opening. It's slightly weaker than it could be.
**Alternative:** "Your last freight invoice contains errors. Here's how to find them." or keep as is — it's a minor issue.
**Reviewer:** Meera (mild concern).

---

### P2-2: Reduce Google Font load
**File:** `index.html` `<head>`, `styles.css`
**Problem:** 3 font families, 12 variant requests. Real load time concern on corporate/shared networks.
**Fix:** Drop Syne (body text) and use IBM Plex Mono for all UI labels. Reduces requests to 2 families, ~7 variants. Or add `&display=swap` to font URL (already present) and preload the 2 most-used variants.
**Reviewer:** Marcus.

---

### P2-3: Reduce invoice widget height on mobile
**File:** `styles.css` — mobile breakpoint for `.invoice-widget`
**Problem:** On 375px screens, the invoice widget is tall enough to push the primary CTA below the fold.
**Fix:** At `max-width: 600px`, hide 2 of the 6 invoice rows (the two with `—` deltas) to shorten the widget. Or add a "show more" toggle.
**Reviewer:** Marcus.

---

### P2-4: Add OG / social meta tags
**File:** `index.html` `<head>`
**Problem:** No `og:title`, `og:description`, `og:image`, `twitter:card`. When this URL is shared on LinkedIn or WhatsApp (likely the primary distribution channel for a Singapore B2B consultant), the preview will be blank or use the `<title>` tag only.
**Fix:** Add standard OG tags. Use the invoice widget screenshot as `og:image` if possible — it's the most compelling visual on the page.
**Reviewer:** Panel consensus (minor).

---

### P2-5: Make service tags visually distinct for faster scanning
**File:** `styles.css`, `index.html` — service cards
**Problem:** Service tags (Core Service, Recovery, Intelligence, Retainer) all look identical — same teal color, same size. Visitors can't quickly scan to find the service relevant to them.
**Fix:** Give each tag a different subtle background or a distinct left-border color. Or use icons. The goal is for "Core Service" vs "Retainer" to be visually distinguishable at a glance.
**Reviewer:** Marcus.

---

## Summary Table

| ID | Issue | Effort | Impact | Priority |
|---|---|---|---|---|
| P0-1 | Remove placeholder testimonials | Low | Critical | P0 |
| P0-2 | Add file upload or explain email process | Low | Critical | P0 |
| P0-3 | Connect form to real endpoint | Low | Critical | P0 |
| P0-4 | Fix dead "Book a call" CTA link | Low | High | P0 |
| P1-1 | Add founder name to About | Low | High | P1 |
| P1-2 | Add pricing signal | Low | High | P1 |
| P1-3 | Fix I vs We throughout | Low | Medium | P1 |
| P1-4 | Source or remove 23% stat | Low | Medium | P1 |
| P1-5 | Add data handling statement | Low | Medium | P1 |
| P1-6 | Replace How It Works with What You Receive | Medium | Medium | P1 |
| P2-1 | Remove "probably" hedge in hero | Low | Low | P2 |
| P2-2 | Reduce font variants loaded | Low | Low | P2 |
| P2-3 | Shorten invoice widget on mobile | Low | Low | P2 |
| P2-4 | Add OG/social meta tags | Low | Low–Medium | P2 |
| P2-5 | Differentiate service tags visually | Low | Low | P2 |

---

## Minimum Viable Fix to Ship

Fix P0-1 through P0-4 and P1-1. That's 5 changes, all low-effort, and the site goes from "do not ship" to "credible and ready."

Everything else can be done post-launch.
