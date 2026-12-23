# Track Visitors, not click events

When a Link is clicked, we need to know which IPs visited it. We decided to store one row per **(Link, IP)** — a Visitor record upserted on every redirect — instead of appending an immutable click event per click. Unique visitors are the only metric the product needs, and one row per visitor answers it directly, without an event log to prune.

## Considered Options

- *Click event log* (one row per click, uniques via `COUNT(DISTINCT ip)`): more queryable, but records revisit detail nobody asked for. Dropped deliberately — a Visitor who clicked twice is indistinguishable from one who clicked five hundred times, and we keep it that way.
- *Keep the `clicks` counter alongside either option*: dropped; the counter was the pre-feature model and its historical totals were accepted as lost.

## Consequences

- Only the first user-agent and referrer per Visitor is kept; later visits on the same IP just bump `updatedAt`.
- Bots land in the table too; they can be filtered at query time via the stored user-agent.
- Raw IPs (GDPR personal data) are stored by choice, to keep future per-IP features open.
