"use server";

import { desc, eq, sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { visitors } from "@/db/schema";

type RequestHeaders = {
  get(name: string): string | null;
};

const getFirstHeaderEntry = (value: string | null) => {
  const entry = value?.split(",")[0]?.trim();
  return entry ? entry : null;
};

const getVisitorIp = (requestHeaders: RequestHeaders) => {
  const forwardedFor = getFirstHeaderEntry(
    requestHeaders.get("x-forwarded-for"),
  );

  if (forwardedFor) {
    return forwardedFor;
  }

  const realIp = requestHeaders.get("x-real-ip")?.trim();

  return realIp || null;
};

export interface IVisitor {
  id: string;
  linkId: string;
  ip: string;
  userAgent: string | null;
  referrer: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const recordVisitor = async (
  linkId: string,
  requestHeaders: RequestHeaders,
) => {
  const ip = getVisitorIp(requestHeaders);

  // Without an IP there is no way to attribute the visit to a Visitor.
  if (!ip) {
    return;
  }

  const userAgent = requestHeaders.get("user-agent")?.trim() || null;
  const referrer =
    requestHeaders.get("referer")?.trim() ||
    requestHeaders.get("referrer")?.trim() ||
    null;

  await db
    .insert(visitors)
    .values({
      id: nanoid(),
      linkId,
      ip,
      userAgent,
      referrer,
    })
    .onConflictDoUpdate({
      target: [visitors.linkId, visitors.ip],
      set: { updatedAt: sql`now()` },
    });
};

export const findVisitorsByLink = async (
  linkId: string,
): Promise<IVisitor[]> => {
  return db
    .select({
      id: visitors.id,
      linkId: visitors.linkId,
      ip: visitors.ip,
      userAgent: visitors.userAgent,
      referrer: visitors.referrer,
      createdAt: visitors.createdAt,
      updatedAt: visitors.updatedAt,
    })
    .from(visitors)
    .where(eq(visitors.linkId, linkId))
    .orderBy(desc(visitors.updatedAt), desc(visitors.createdAt));
};
