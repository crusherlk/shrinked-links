import {
  index,
  pgTable,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

export const links = pgTable(
  "links",
  {
    id: varchar({ length: 10 }).notNull().primaryKey(),
    url: varchar().notNull(),
    userId: varchar(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("links_userId_index").on(table.userId)],
);

export const linkVisitors = pgTable(
  "link_visitors",
  {
    id: varchar({ length: 21 }).notNull().primaryKey(),
    linkId: varchar({ length: 10 })
      .notNull()
      .references(() => links.id, { onDelete: "cascade" }),
    ip: varchar().notNull(),
    userAgent: varchar(),
    referrer: varchar(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    unique("link_visitors_linkId_ip_unique").on(table.linkId, table.ip),
  ],
);
