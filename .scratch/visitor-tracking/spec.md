# Visitor tracking

Status: ready-for-agent

## Problem Statement

A link owner sees only a raw **Click** counter per **Link**. That number can't answer the only question they have: *how many different people actually visited my link?* One person clicking ten times looks identical to ten people clicking once, and there is no record of who those people were, when they came, or what device they used.

## Solution

Replace click counting with **Visitor** tracking. Every redirect of a Link records the visitor's IP address: a first-time IP creates a Visitor record; a repeat IP only refreshes when that Visitor was last seen. The dashboard's headline metric becomes unique visitors per Link, and each Link gets a detail page listing its Visitors — IP, device, first seen, last seen.

This is a deliberate architectural choice, recorded in `docs/adr/0001-visitor-rows-not-click-events.md`. Read that ADR and `GLOSSARY.md` before implementing.

## User Stories

1. As a link owner, I want to see how many unique visitors each of my links has, so that I know my real audience size instead of an inflated click count.
2. As a link owner, I want each redirect of my link to record the visitor's IP address, so that repeat visits don't create duplicate visitor records.
3. As a link owner, I want a repeat visit from a known IP to update only that visitor's last-seen time, so that my visitor list stays one row per visitor.
4. As a link owner, I want visitors counted per link, so that the same IP on two different links is two visitors and each link's stats stand alone.
5. As a link owner, I want the first device a visitor used recorded, so that I can understand my audience without reading raw user-agent strings.
6. As a link owner, I want the referrer of a visitor's first visit recorded, so that I can see where my traffic originates.
7. As a link owner, I want each visitor row to show when that visitor was first seen, so that I can tell when traffic to my link started.
8. As a link owner, I want each visitor row to show when that visitor was last seen, so that I can tell whether my traffic is recent.
9. As a link owner, I want to open a detail page for each of my links, so that I can inspect who visited it.
10. As a link owner, I want the detail page to list every visitor with their IP, device, first-seen and last-seen times, so that I have a complete picture of my audience for that link.
11. As a link owner, I want my dashboard to show the visitor count per link, so that I can compare links at a glance.
12. As a link owner, I want deleting a link to delete its visitor records too, so that no orphaned data remains.
13. As a visitor, I want clicking a short link to redirect me just as fast as before, so that tracking adds no noticeable delay.
14. As a visitor, I want to reach a short link without signing in, so that tracking never requires an account.

## Implementation Decisions

- **Entity rename**: the link table is renamed from its current placeholder name to `links`; the code-level identifier follows. All queries update accordingly.
- **Column removal**: the `clicks` counter column is dropped. Historical click totals are accepted as lost — existing links start at zero visitors. This was an explicit decision, not an accident.
- **New `link_visitors` table** — one row per (Link, IP):
  - `id`
  - `linkId` — foreign key to `links`, cascade on delete
  - `ip` — raw IP address (not hashed, not truncated)
  - `userAgent` — from the visitor's first visit only
  - `referrer` — from the visitor's first visit only
  - `createdAt` — first seen
  - `updatedAt` — last seen
  - unique constraint on `(linkId, ip)`
- **Redirect flow**: on every redirect of a Link, read the visitor's IP from the request's forwarded-for header (the app is deployed on Vercel, so the proxy-supplied header is trusted), then upsert: unknown IP → insert a Visitor row; known IP → bump `updatedAt` only. No click counting anywhere.
- **Owner clicks count**: the link owner's own clicks are recorded like anyone else's. No session lookup happens on the redirect path — it stays stateless and fast.
- **Bots are recorded**: bot traffic lands in the table like human traffic. The stored user-agent makes bot filtering a query-time concern for the future, not a migration.
- **Dashboard change**: the per-link headline metric changes from click count to visitor count. No total-clicks number is displayed anywhere.
- **New detail page**: `/dashboard/links/[id]` — lists a Link's Visitors: IP, device (derived from the stored user-agent), first seen, last seen. Accessible from the dashboard's link row. It must follow the project's design system (see `DESIGN.md`).
- **Schema changes** go through `drizzle generate` followed by `drizzle migrate`. Never `drizzle push` (project rule).
- **Domain vocabulary** is defined in `GLOSSARY.md`: Link, User, Visitor, Click. Use these terms in code and UI copy.

## Testing Decisions

- No automated tests for this update — the project has no test framework and the decision (grilling Q9-a) was to skip setting one up. Verification is manual plus the existing quality gates: `biome check` and `next build`.
- A good verification observes external behavior only, never query internals. The highest seam is the public redirect route, end-to-end:
  1. Click a short link from a new IP → a Visitor row exists for that link, with correct first-seen time; the dashboard count is 1.
  2. Click the same link again from the same IP → no new row; only last-seen moves; the dashboard count stays 1.
  3. Click from a different IP → a second row; the dashboard count is 2.
  4. Open `/dashboard/links/[id]` → both visitors listed with IP, device, first seen, last seen.
  5. Delete the link → its visitor rows are gone.
- Modules that would be under test if tests existed: the redirect/recording service and the dashboard/detail queries. There is no prior art — this would be the project's first tested behaviour.

## Out of Scope

- Total clicks and per-visitor click frequency — unrecorded by design (ADR 0001: a visitor who clicked twice is indistinguishable from one who clicked five hundred times).
- Bot filtering, geo-location from IPs, and IP blocking — possible future query-time features; raw data is already captured to support them.
- Owner-click exclusion — deliberately skipped to keep the redirect path stateless.
- Automated test setup.
- Any change to link limits, auth, or the link creation flow beyond the rename's ripple effects.

## Further Notes

- Read `GLOSSARY.md` and `docs/adr/0001-visitor-rows-not-click-events.md` before starting; the ADR explains why there is no click-event table and why that must not be "fixed".
- Acceptance gates per project AGENTS.md: implementation via sub-agents with a coordinator; after implementation run `biome check` and `next build`, then the manual verification sequence above.
- The visitor list on the detail page shows the *first* device per visitor — an IP that later returns on a different device still shows the first one. Accepted consequence of the Visitor-row model.
- Raw IPs are personal data under GDPR; storing them unhashed is a recorded trade-off (ADR 0001). If this project goes publicly live in the EU, revisit.
