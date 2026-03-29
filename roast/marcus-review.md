# Marcus Tan — Product Designer Review
*Reviewing: logisticsguru.ai — Freight Invoice Verification*

---

## Summary

Visually, this is better than 90% of what I see from solo consultants. The dark industrial aesthetic is deliberate and coherent. The typography pairing works. The invoice widget is the kind of design decision that comes from actually thinking about the product, not just the page.

But there are real functional issues. Some are cosmetic. Two are actual problems.

---

## Visual Hierarchy

**Hero:** Strong. H1 is dominant, invoice widget earns its size on the right. The eyebrow / H1 / subheadline / CTA stack is clean. The ghost secondary CTA ("See how the audit works →") is appropriately subordinate.

**Stats bar:** Good conceptually but the 4-column grid breaks at tablet widths in a way that leaves orphaned single stats. The "23%" stat repeats the hero subheadline content — same stat, same proximity. Either cut it from the hero sub or the stats bar.

**About section:** The left/right split works. The right-column cards are doing a good job of translating narrative into scannable structure. However, the pull quote disappears into the background — it needs slightly more visual weight to read as a quote vs. body text.

**Services:** The 2×2 grid is clean. The hover border-left animation with the teal gradient sweep is a nice touch. The "tag" labels (Core Service, Recovery, Intelligence, Retainer) lack visual differentiation — they're all the same teal text. One glance and they all look the same. The tags should help visitors self-sort; they're not doing that job.

**How It Works / Why Us:** These two sections are nearly identical in visual structure (same `why` class, same grid, same card style). The only difference is the icon. They blur together on scroll. The page needs more visual rhythm variation between sections.

---

## CTA Effectiveness

**Primary CTA ("Send Me Your Last Invoice"):** Good label — specific and action-oriented. Color is correct. Hover state works.

**Problem:** The primary CTA in the CTA block section links to `#contact` — which is the *next* section, just below. So clicking the big CTA block button scrolls the user down by about 200px. This is a micro-UX failure. The button should either open a modal, go directly to the form, or the CTA block and contact section should be merged. Right now the user clicks a CTA and ends up at a form that's almost already visible. It feels broken.

**The "Book a 20-minute call" link:** Links to `#contact` as well. Same problem, and the link is a generic anchor with `href="#"` in one case — it goes nowhere. Two different secondary CTAs both pointing to the same place, one of which is a dead link (`<a href="#">schedule 20 minutes here</a>`). Dead links on a site selling precision is embarrassing.

---

## Critical Functional Issue: The Contact Form Has No File Upload

The contact section copy says: *"Fill in the form and attach your invoice."*

There is no file attachment field in the form.

The primary ask — "send me your invoice" — is the entire value proposition of this site. The contact form has fields for name, email, carrier, service, and message. No file upload. The user is told to attach their invoice to something that has no attachment capability.

This is the single most damaging UX flaw on the page. The CTA is "Send Me Your Last Invoice" and when you get to the form, there's nowhere to put the invoice.

---

## Critical Functional Issue: Form Submits Nowhere

The form JS shows a success state client-side. No data goes anywhere. There's no Formspree endpoint, no Netlify Forms attribute, no action URL, no mailto fallback. A visitor fills out the form, hits submit, sees "Received." — and the data evaporates.

This is a launch blocker. The form cannot be non-functional on a live site.

---

## Mobile

**Nav:** Mobile hamburger works correctly. Logo scales down gracefully.

**Hero:** On mobile, the invoice widget stacks below the hero copy. Acceptable, but the widget is quite long and pushes content very far down. On a 375px screen, the visitor likely never sees the primary CTA without significant scrolling. Consider hiding 2-3 invoice rows on mobile to reduce widget height, or collapsing the widget to show just the total.

**Stats bar:** At 480px, the 2-column grid works. The stat numbers are readable.

**Services:** Stacks to single column correctly. Fine.

**Testimonials:** Single column on mobile is fine, but the `testi-placeholder` badge is positioned absolute and clips oddly at small widths.

**Form:** `form-row` collapses to single column correctly. Good.

---

## Performance Concerns

Three Google Font families loaded: Cormorant Garamond (3 weights), IBM Plex Mono (5 weights), Syne (4 weights). That's 12 font variant requests on load. For a site targeting B2B operations/finance folks who may be on corporate networks, this is a real LCP concern. Consider:

- Drop Syne (body font) and use IBM Plex Mono for all UI text — consistent with the "terminal" aesthetic
- Or limit to 2 families, 2-3 weights each

---

## Score: 6/10

Strong aesthetics, real functional blockers. The form not accepting file uploads when "send me your invoice" is the entire product promise is the most critical issue on the page.
