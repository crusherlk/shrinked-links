# shrinked.

make your links less.

A visitor-first link shortener. Shrink long `https://` URLs and see who visited them. Visitors don't need an account.

**Live:** https://shrinked-links.vercel.app/

## Features

- Sign up with email and password
- Create 8-character short links and copy them in one click
- Keep up to 5 active links, with no duplicates
- See each link's visitor count and created date
- View each visitor's IP, device, referrer and last seen time
- Delete a link along with its visitor data

## Tracking

- A visitor is one unique IP per link. Repeat clicks only update "last seen".
- Device and referrer come from the first visit.
- Bots and your own clicks are counted too.
- IP addresses are stored unhashed, a deliberate privacy trade-off.

## Tech stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS v4, shadcn/ui, Radix UI, TanStack Table
- PostgreSQL (Neon), Drizzle ORM and drizzle-kit
- Better Auth, Zod
- pnpm, Biome