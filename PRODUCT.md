# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite (JavaScript, not TypeScript — user's explicit choice), Tailwind CSS, Framer Motion for microanimations, lucide-react for icons, Google Fonts (serif/display for headings + clean sans for body). Single-page with smooth-scroll anchor navigation (content is lean enough that multi-route would add friction, not clarity).

## Users

Owners of mid-to-high-end vehicles in Belo Horizonte, MG, searching locally for premium automotive detailing (paint protection, tinting, polishing) who want proof the shop treats a car with the same precision they expect from any other high-value service.

## Product Purpose

An institutional site for Carraro Centro Automotivo that converts local search traffic into WhatsApp bookings by projecting sophistication, precision, and trust — most visitors are deciding "is this shop worth trusting with my car," not comparison-shopping features.

## Positioning

A 5.0-star / 72-review Google rating with named, dated, specific testimonials is the shop's real differentiator versus local competitors — most auto-detailing sites lean on stock photography and vague claims; this one leans on verifiable social proof as the primary trust mechanism.

## Operating Context

- Physical location: Av. João Samaha, 1109 - São João Batista, Belo Horizonte - MG, 31515-393.
- Primary conversion path: WhatsApp (31) 97119-5575, pre-filled booking message.
- Secondary presence: Instagram @carraropolimento.
- Hours (confirmed): Mon–Thu 08:00–18:00, Fri 08:00–18:30, Sat 07:00–15:00, Sun closed.
- Google Maps listing (72 reviews, 5.0): https://maps.app.goo.gl/ZYJAwBmBaBrzb33K9

## Capabilities and Constraints

- No image logo exists yet — ship a typographic wordmark ("CARRARO") with a component boundary ready for a future SVG/image swap.
- No real shop photography exists yet — use styled dark gradients / abstract automotive-adjacent visuals as placeholders, each marked with a `{/* TODO: substituir por foto real da loja */}` comment at the exact swap point.
- Single-page architecture with anchor sections: Início, Serviços, Sobre, Avaliações, Localização, Contato.
- Must be mobile-first — most local-search traffic for this business arrives on mobile.

## Brand Commitments

- Name: "Carraro Centro Automotivo" / wordmark "Carraro" (mixed case, wide rounded letters, as on the shopfront sign and the plate frames).
- Instagram handle: @carraropolimento (binding, do not alter).
- Palette (user-specified, binding): black as the base, blue as the accent, white for body text. The blue is the real cyan-blue of the logo, measured from the shopfront photos: #17A5EC (replace with the exact value once the vector logo arrives).
- The shopfront also advertises "Acessórios" and lamp replacement; not on the site until the client confirms (2026-11-28).

## Evidence on Hand

- 10 real, named, dated Google reviews (verbatim/lightly-condensed) — provided in full by the client-facing brief, must be used as-is, not fabricated or invented.
- Aggregate rating: 5.0 / 72 reviews on Google.
- Real address, phone/WhatsApp number, Instagram handle, and Google Maps share link — all provided, must not be altered or invented further.
- Client-confirmed count: 5,000+ clients served (displayed in the Hero proof pod alongside the Google rating).
- Services list (insulfilm, PPF, polimento, vitrificação, higienização interna, polimento de farol) extracted from the real reviews, confirmed by the client-facing brief.
- No case-study numbers, pricing, or before/after photo pairs on hand — do not invent any.

## Product Principles

1. Real social proof is the primary conversion asset — testimonials are load-bearing content, not decoration; never dilute them with invented ones.
2. Visual trust over spectacle — every effect (glass, gradient, motion) must read as "this shop is precise," not "this site is flashy."
3. WhatsApp is the one conversion path that matters — the CTA stays low-friction and reachable from every section, especially on mobile.
4. Mobile-first is non-negotiable — most local-search visitors are on a phone standing next to their car.
5. Structure must survive an asset swap — logo and photography are coming later; nothing should require a rebuild when they arrive.

## Accessibility & Inclusion

No product-specific requirement was raised. Follow standard practice: sufficient contrast against the black base, alt text on all imagery, visible focus states on interactive elements (WhatsApp CTA, nav, map link).
