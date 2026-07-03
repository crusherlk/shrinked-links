import {
  index,
  integer,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const testTable = pgTable(
  "test1",
  {
    id: varchar({ length: 10 }).notNull().primaryKey(),
    url: varchar().notNull(),
    clicks: integer().notNull().default(0),
    userId: varchar(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("test1_userId_index").on(table.userId)],
);
