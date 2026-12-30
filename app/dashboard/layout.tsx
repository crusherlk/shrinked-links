import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type React from "react";
import Footer from "@/components/system/footer";
import Header from "@/components/system/header";
import { auth } from "@/lib/auth";

type LayoutProps = {
  children: React.ReactNode;
};

export default async function Layout({ children }: LayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signin");
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header username={session.user.name} />
      <div className="my-6 flex-1">{children}</div>
      <Footer />
    </div>
  );
}
