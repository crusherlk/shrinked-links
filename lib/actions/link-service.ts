"use server";

import { and, desc, eq, sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { db } from "@/db";
import { links, linkVisitors } from "@/db/schema";
import { isValidUrl } from "../validation";
import { recordVisitor } from "../visitor";
import { getCurrentSession } from "./auth-service";

export type CreateActionState = {
  status: "success" | "error" | null;
  message?: string;
  errors?: { url?: string };
  values?: { url?: string };
};

const generateShortcode = async () => {
  let loopCount = 0;
  let shortcode: string | undefined;

  while (loopCount < 10) {
    const tempId = nanoid(8);
    const existingLink = await findLinkById(tempId);

    if (!existingLink) {
      shortcode = tempId;
      break;
    }
    loopCount++;
  }

  return shortcode;
};

export const createLink = async (
  _prevState: CreateActionState,
  formdata: FormData,
): Promise<CreateActionState> => {
  try {
    const session = await getCurrentSession();

    const url = formdata.get("url")?.toString().trim() || "";

    if (!isValidUrl(url)) {
      return {
        status: "error",
        errors: {
          url: "Please enter a valid url to continue",
        },
        values: {
          url,
        },
      };
    }

    const userLinks = await findLinksByUser(session.user.id);
    const existingLink = userLinks.find((link) => link.url === url);

    if (userLinks.length >= 5) {
      return {
        status: "error",
        errors: {
          url: "You can't have more than 5 active shrinked-links! (for now).",
        },
        values: {
          url,
        },
      };
    }

    if (existingLink) {
      return {
        status: "error",
        errors: {
          url: "You've already shrinked this url!",
        },
        values: {
          url,
        },
      };
    }

    const generatedId = await generateShortcode();

    if (!generatedId) {
      return {
        status: "error",
        errors: {
          url: "You broke my system🥲. Try again!",
        },
      };
    }

    const payload = {
      id: generatedId,
      url,
      userId: session.user.id,
    };

    await db.insert(links).values(payload);
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Shrinked url successfully!",
    };
  } catch (error) {
    console.log(error);
    return {
      status: "error",
      errors: {
        url: "Something went wrong. Try again!",
      },
    };
  }
};

export interface ILink {
  id: string;
  url: string;
  visitorCount: number;
  createdAt: Date;
}

export const findLinksByUser = async (
  existingId?: string,
): Promise<ILink[]> => {
  const passingId = existingId || (await getCurrentSession()).user.id;

  return db
    .select({
      id: links.id,
      url: links.url,
      createdAt: links.createdAt,
      visitorCount: sql<number>`count(${linkVisitors.id})::int`,
    })
    .from(links)
    .leftJoin(linkVisitors, eq(linkVisitors.linkId, links.id))
    .where(eq(links.userId, passingId))
    .groupBy(links.id, links.url, links.createdAt)
    .orderBy(desc(links.createdAt));
};

export const deleteLinkById = async (id: string) => {
  await getCurrentSession();

  await db.delete(links).where(eq(links.id, id));
  revalidatePath("/dashboard");
};

export const findOwnedLinkById = async (id: string, userId: string) => {
  const [link] = await db
    .select({
      id: links.id,
      url: links.url,
      createdAt: links.createdAt,
    })
    .from(links)
    .where(and(eq(links.id, id), eq(links.userId, userId)))
    .limit(1);

  return link;
};

// public
export const findLinkById = async (id: string) => {
  const foundLinks = await db.select().from(links).where(eq(links.id, id));

  return foundLinks[0];
};

export const redirectToUrl = async (id: string) => {
  const existingLink = await findLinkById(id);

  if (!existingLink) {
    notFound();
  }

  try {
    const requestHeaders = await headers();
    await recordVisitor(existingLink.id, requestHeaders);
  } catch (error) {
    console.error("Failed to record visitor", error);
  }

  // redirect outside
  redirect(existingLink.url);
};
