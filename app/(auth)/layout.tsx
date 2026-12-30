import { LinkIcon } from "lucide-react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type React from "react";
import { auth } from "@/lib/auth";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 p-4">
      <div className="flex flex-col items-center gap-2">
        <div className="bg-accent flex size-12 items-center justify-center rounded-2xl">
          <LinkIcon className="text-primary size-6" />
        </div>
        <p className="font-mono tracking-tighter">Shrinked.</p>
      </div>
      {children}
    </div>
  );
}
