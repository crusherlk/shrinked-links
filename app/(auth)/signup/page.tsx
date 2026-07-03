"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signupUser } from "@/lib/actions/auth-service";

export default function SignUpPage() {
  const [signupState, dispatchSignup, isSignupPending] = useActionState(
    signupUser,
    { status: null },
  );

  return (
    <div className="w-full max-w-sm space-y-8">
      <form action={dispatchSignup} className="flex flex-col gap-4">
        <Field>
          <Input
            type="text"
            placeholder="john doe"
            name="name"
            defaultValue={signupState.values?.name}
          />
          {signupState.errors?.name && (
            <FieldError>{signupState.errors?.name[0]}</FieldError>
          )}
        </Field>

        <Field>
          <Input
            type="email"
            placeholder="johndoe@example.com"
            name="email"
            defaultValue={signupState.values?.email}
          />
          {signupState.errors?.email && (
            <FieldError>{signupState.errors?.email[0]}</FieldError>
          )}
        </Field>

        <Field>
          <Input
            type="password"
            placeholder="Password"
            name="password"
            defaultValue={signupState.values?.password}
          />
          {signupState.errors?.password && (
            <FieldError>{signupState.errors?.password[0]}</FieldError>
          )}
        </Field>

        {signupState.errors?.root && (
          <FieldError>{signupState.errors?.root[0]}</FieldError>
        )}

        <Button type="submit" disabled={isSignupPending}>
          Create account
        </Button>
      </form>
      <p className="text-muted-foreground text-center text-sm">
        Have an account already?{" "}
        <Link
          className="hover:text-foreground underline underline-offset-4"
          href="/signin"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
