import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { linkVisitors } from "@/db/schema";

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
      id: linkVisitors.id,
      linkId: linkVisitors.linkId,
      ip: linkVisitors.ip,
      userAgent: linkVisitors.userAgent,
      referrer: linkVisitors.referrer,
      createdAt: linkVisitors.createdAt,
      updatedAt: linkVisitors.updatedAt,
    })
    .from(linkVisitors)
    .where(eq(linkVisitors.linkId, linkId))
    .orderBy(desc(linkVisitors.updatedAt), desc(linkVisitors.createdAt));
};
