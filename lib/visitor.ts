import { sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { linkVisitors } from "@/db/schema";

type RequestHeaders = {
  get(name: string): string | null;
};

const getFirstHeaderEntry = (value: string | null) => {
  const entry = value?.split(",")[0]?.trim();
  return entry ? entry : null;
};

export const getVisitorIp = (requestHeaders: RequestHeaders) => {
  const forwardedFor = getFirstHeaderEntry(
    requestHeaders.get("x-forwarded-for"),
  );

  if (forwardedFor) {
    return forwardedFor;
  }

  const realIp = requestHeaders.get("x-real-ip")?.trim();

  return realIp || "unknown";
};

export const recordVisitor = async (
  linkId: string,
  requestHeaders: RequestHeaders,
) => {
  const ip = getVisitorIp(requestHeaders);
  const userAgent = requestHeaders.get("user-agent")?.trim() || null;
  const referrer =
    requestHeaders.get("referer")?.trim() ||
    requestHeaders.get("referrer")?.trim() ||
    null;

  await db
    .insert(linkVisitors)
    .values({
      id: nanoid(),
      linkId,
      ip,
      userAgent,
      referrer,
    })
    .onConflictDoUpdate({
      target: [linkVisitors.linkId, linkVisitors.ip],
      set: { updatedAt: sql`now()` },
    });
};
