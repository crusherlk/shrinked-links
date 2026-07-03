"use server";

import { revalidatePath } from "next/cache";
import { desc, eq, sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { isValidUrl } from "../validation";
import { testTable } from "@/db/schema";
import { notFound, redirect } from "next/navigation";
import { getCurrentSession } from "./auth-service";

export type CreateActionState = {
  status: "success" | "error" | null;
  message?: string;
  errors?: { url?: string };
  values?: { url?: string };
};

const generateShortcode = async () => {
  let loopCount = 0;
  let shortcode;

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
  prevState: CreateActionState,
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

    const links = await findLinksByUser(session.user.id);
    const existingLink = links.find((link) => link.url === url);

    if (links.length >= 5) {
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

    await db.insert(testTable).values(payload);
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

export interface IShortLink {
  id: string;
  url: string;
  clicks: number;
  createdAt: Date;
}

export const findLinksByUser = async (existingId?: string) => {
  const passingId = existingId || (await getCurrentSession()).user.id;

  const foundLinks = await db
    .select()
    .from(testTable)
    .where(eq(testTable.userId, passingId))
    .orderBy(desc(testTable.createdAt));
  return foundLinks;
};

export const deleteLinkById = async (id: string) => {
  await getCurrentSession();

  await db.delete(testTable).where(eq(testTable.id, id));
  revalidatePath("/dashboard");
};

// public
export const findLinkById = async (id: string) => {
  const foundLinks = await db
    .select()
    .from(testTable)
    .where(eq(testTable.id, id));

  return foundLinks[0];
};

export const redirectToUrl = async (id: string) => {
  const existingLink = await findLinkById(id);

  if (!existingLink) {
    notFound();
  }

  await db
    .update(testTable)
    .set({ clicks: sql`${testTable.clicks}+ 1` })
    .where(eq(testTable.id, existingLink.id));

  // redirect outside
  redirect(existingLink.url);
};
