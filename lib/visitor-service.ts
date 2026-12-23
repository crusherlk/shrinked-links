import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { visitors } from "@/db/schema";

export interface IVisitor {
  id: string;
  linkId: string;
  ip: string;
  userAgent: string | null;
  referrer: string | null;
  createdAt: Date;
  updatedAt: Date;
}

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
