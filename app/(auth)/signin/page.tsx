"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signinUser } from "@/lib/actions/auth-service";
import Link from "next/link";
import { useActionState } from "react";

export default function SignInPage() {
  const [signinState, dispatchSignin, isSigninPending] = useActionState(
    signinUser,
    { status: null },
  );

  return (
    <div className="w-full max-w-sm space-y-8">
      <form action={dispatchSignin} className="flex flex-col gap-4">
        <Field>
          <Input
            type="email"
            placeholder="johndoe@example.com"
            name="email"
            defaultValue={signinState.values?.email}
          />
          {signinState.errors?.email && (
            <FieldError>{signinState.errors?.email[0]}</FieldError>
          )}
        </Field>

        <Field>
          <Input
            type="password"
            placeholder="Password"
            name="password"
            defaultValue={signinState.values?.password}
          />
          {signinState.errors?.password && (
            <FieldError>{signinState.errors?.password[0]}</FieldError>
          )}
        </Field>

        {signinState.errors?.root && (
          <FieldError>{signinState.errors?.root[0]}</FieldError>
        )}

        <Button type="submit" disabled={isSigninPending}>
          Sign in
        </Button>
      </form>
      <p className="text-muted-foreground text-center text-sm">
        Don't have an account?{" "}
        <Link
          className="hover:text-foreground underline underline-offset-4"
          href="/signup"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
