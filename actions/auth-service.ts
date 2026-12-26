"use server";

import z from "zod";
import { auth } from "../lib/auth";
import { isAPIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

const signinSchema = z.object({
  email: z.email({ error: "Please enter a valid email address." }),
  password: z
    .string()
    .trim()
    .min(8, { error: "Must have 8 or more characters" }),
});

type AuthFormState = {
  status: "success" | "error" | null;
  message?: string;
  errors?: Record<string, string[]>;
};

export const signinUser = async (
  prevState: unknown,
  formdata: FormData,
): Promise<
  AuthFormState & {
    values?: Partial<z.infer<typeof signinSchema>>;
  }
> => {
  try {
    const validatedData = signinSchema.safeParse(Object.fromEntries(formdata));
    if (!validatedData.success) {
      return {
        status: "error",
        errors: z.flattenError(validatedData.error).fieldErrors,
        values: Object.fromEntries(formdata),
      };
    }

    await auth.api.signInEmail({
      body: {
        email: validatedData.data.email,
        password: validatedData.data.password,
      },
    });
  } catch (error) {
    console.log(error);

    if (isAPIError(error)) {
      return {
        status: "error",
        errors: {
          root: [error.message],
        },
        values: Object.fromEntries(formdata),
      };
    }
    return {
      status: "error",
      errors: {
        root: ["An unexpected error occured. Please try again."],
      },
      values: Object.fromEntries(formdata),
    };
  }
  // if success
  redirect("/dashboard");
};

const signupSchema = signinSchema.extend({
  name: z.string().min(3, { error: "Please enter a valid name." }),
});

export const signupUser = async (
  prevState: unknown,
  formdata: FormData,
): Promise<
  AuthFormState & {
    values?: Partial<z.infer<typeof signupSchema>>;
  }
> => {
  try {
    const validatedData = signupSchema.safeParse(Object.fromEntries(formdata));

    if (!validatedData.success) {
      return {
        status: "error",
        errors: z.flattenError(validatedData.error).fieldErrors,
        values: Object.fromEntries(formdata),
      };
    }

    await auth.api.signUpEmail({
      body: {
        name: validatedData.data.name,
        email: validatedData.data.email,
        password: validatedData.data.password,
      },
    });
  } catch (error) {
    console.log(error);

    if (isAPIError(error)) {
      return {
        status: "error",
        errors: {
          root: [error.message],
        },
        values: Object.fromEntries(formdata),
      };
    }
    return {
      status: "error",
      errors: {
        root: ["An unexpected error occured. Please try again."],
      },
      values: Object.fromEntries(formdata),
    };
  }
  redirect("/dashboard");
};

export const signOut = async () => {
  await auth.api.signOut({
    headers: await headers(),
  });
  redirect("/");
};

export const getCurrentSession = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("No session found");
  }

  return session;
};
