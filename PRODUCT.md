# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: marketers and people sharing public links for work, who need to compare their unique audience across Links, campaigns, and content. They sign in, shrink URLs, and return to check which Links drew Visitors.

Secondary: link-clicking Visitors who follow a short Link to reach its destination without an account.

## Product Purpose

Shrinked is a link-shortening product for external users. Authenticated Users turn long URLs into short Links and inspect who visited each Link. Success means people shorten links and come back to check their Links' Visitors.

## Positioning

Visitor-first link analytics: every redirect records a unique Visitor per (Link, IP) with raw IP, first device, referrer, first-seen, and last-seen — and no click counter or click-event log exists. A neighboring shortener can copy short links; copying this model means deliberately giving up click totals and click-frequency history.

## Operating Context

- Web app built with Next.js App Router, deployed on Vercel (README links `shrinked-links.vercel.app`), backed by PostgreSQL via Drizzle ORM.
- Users sign up / sign in with email and password, paste a long URL into the dashboard form, copy the short Link, and share it.
- Visitors follow the short Link (`/[alias]`) and are redirected to the destination.
- Owners review a dashboard table of their Links (visitor count per Link) and open `/dashboard/links/[alias]` to see that Link's Visitors: IP, device, referrer, first seen, last seen.
- Domain vocabulary is fixed in `GLOSSARY.md`: **Link**, **User**, **Visitor**, **Click**.

## Capabilities and Constraints

- Email + password authentication only (Better Auth); no OAuth or magic links unless deliberately revisited.
- Maximum 5 active Links per User — a durable product cap.
- Shortcodes are 8-character nanoid IDs (DB column allows 10); unknown shortcodes render not-found.
- Duplicate URLs per User are rejected.
- On every redirect, the Visitor's IP is read from forwarded-for headers; unknown IP inserts a Visitor row, known (Link, IP) bumps `updatedAt` only. First user-agent and referrer are kept.
- Bots and the Link owner's own clicks are recorded like anyone else's; the redirect path stays stateless with no session lookup.
- Visitor-only analytics (ADR 0001): no click totals, no click frequency, no click-event log. Deleting a Link cascades its Visitor rows.
- Raw IPs are stored unhashed by choice to keep future per-IP features open; the GDPR trade-off is accepted.
- Out of scope today: bot filtering, geolocation from IPs, IP blocking, owner-click exclusion.
- Undecided: automated testing approach; current quality gates are `biome check`, `next build`, and manual verification.

## Brand Commitments

- Name: **shrinked.** (also "Shrinked Links"); lowercase wordmark with trailing period; footer credits "crusherlk".
- Voice: casual, terse, playful — existing copy includes "make your links less.", "Paste a long URL. Get a short one. Share it everywhere.", "Shrink It!", "You've already shrinked this url!", "You broke my system🥲. Try again!".
- Existing visual system is recorded in `DESIGN.md` (dark-first, minimal).

## Evidence on Hand

- Working codebase: landing page, auth pages, dashboard with Link table and creation form, Link detail Visitor table.
- `README.md` (notes the project was built while learning agentic-AI coding and is not end-to-end tested), `GLOSSARY.md`, `docs/adr/0001-visitor-rows-not-click-events.md`, `.scratch/visitor-tracking/spec.md`.
- Absent: testimonials, case studies, press, customer logos, real usage metrics. Landing-page short link and long URL examples are placeholders.

## Product Principles

1. Compare audience, not clicks — unique Visitors are the unit of truth; never reintroduce click counters or click-event logging.
2. Keep sharing friction low — Visitors need no account, and redirects stay fast and stateless.
3. Small, deliberate scope — 5 Links per User, email/password only; widen only by explicit decision.
4. Keep raw data for future insight — store raw IPs on purpose while owning the privacy trade-off.
5. Earn the return visit — success is Users coming back to see who visited their Links.
