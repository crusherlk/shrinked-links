"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createLink } from "@/lib/actions/link-service";
import { LoaderCircleIcon, LoaderIcon } from "lucide-react";

function LinkForm() {
  const [state, dispatchAction, isPending] = useActionState(createLink, {
    status: null,
  });

  return (
    <form action={dispatchAction} className="flex gap-4">
      <Field data-invalid={state.status === "error"}>
        <Input
          className="h-9 px-2.5"
          name="url"
          defaultValue={state.values?.url}
          placeholder="Enter your url"
          aria-invalid={state.status === "error"}
        />
        {state.status === "error" && (
          <FieldError>{state.errors?.url}</FieldError>
        )}
        {state.status === "success" && (
          <p className="text-sm text-green-400">{state.message}</p>
        )}
      </Field>
      <Button
        size="lg"
        data-icon="inline-start"
        type="submit"
        disabled={isPending}
      >
        {isPending && <LoaderCircleIcon className="animate-spin" />}
        Shrink It!
      </Button>
    </form>
  );
}

export default LinkForm;
