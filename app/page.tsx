import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Footer from "@/components/system/footer";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-dvh flex-col justify-between">
      <header className="border-border border-b py-6">
        <div className="mx-4 flex items-center justify-between md:mx-auto md:max-w-2xl xl:max-w-6xl">
          <span className="font-semibold tracking-tighter">shrinked.</span>
        </div>
      </header>

      <main className="mx-4 flex items-center md:mx-auto md:w-full md:max-w-2xl xl:max-w-6xl">
        <section className="min-w-0 space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl leading-none font-bold tracking-tight md:text-7xl xl:text-8xl">
              make your
              <br />
              links less.
            </h1>
            <p className="text-muted-foreground text-base md:max-w-md md:text-lg">
              Paste a long URL. Get a short one. Share it everywhere. Simple,
              fast, and yours to manage.
            </p>
          </div>
          <div className="space-y-1">
            <div className="border-border bg-muted/30 flex min-w-0 items-center rounded-lg border px-4 py-3">
              <span className="text-muted-foreground min-w-0 truncate font-mono text-sm">
                https://very-long-url.com/with/a/very/long/path
              </span>
            </div>
            <div className="flex justify-center">
              <ArrowDown className="text-muted-foreground/50 size-4" />
            </div>
            <div className="border-primary/20 flex min-w-0 items-center rounded-lg border px-4 py-3">
              <span className="text-primary min-w-0 font-mono text-sm">
                shr.ink/x7q3g1
              </span>
            </div>
          </div>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Create Link <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </section>
      </main>

      {/* <main className="flex items-center">
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <ShrinkedLogo />
          <div className="space-y-4">
            <h1 className="text-7xl font-bold tracking-tight">
              Short links, <span className="text-primary">big impact</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Paste a long URL. Get a short one. Share it everywhere. Simple,
              fast, and yours to manage.
            </p>
          </div>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Create Link <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </section>
      </main> */}

      <Footer />
    </div>
  );
}
