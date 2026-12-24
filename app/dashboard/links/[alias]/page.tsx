import { ArrowLeftIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DataTable } from "@/components/short-links/data-table";
import { visitorColumns } from "@/components/short-links/visitor-columns";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { getCurrentSession } from "@/lib/actions/auth-service";
import { findOwnedLinkById } from "@/lib/actions/link-service";
import { findVisitorsByLink } from "@/lib/actions/visitor-service";

type LinkDetailProps = {
  params: Promise<{
    alias: string;
  }>;
};

export default async function LinkDetail({ params }: LinkDetailProps) {
  const { alias } = await params;
  const session = await getCurrentSession();
  const link = await findOwnedLinkById(alias, session.user.id);

  if (!link) {
    notFound();
  }

  const visitors = await findVisitorsByLink(link.id);
  const visitorLabel = visitors.length === 1 ? "Visitor" : "Visitors";

  return (
    <main className="mx-4 space-y-8 md:mx-auto md:max-w-2xl xl:max-w-6xl">
      <div className="space-y-4">
        <Link
          href="/dashboard"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors"
        >
          <ArrowLeftIcon className="size-4" />
          Back to dashboard
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              Visitors
            </h1>
            <p
              className="text-muted-foreground truncate text-sm"
              title={link.url}
            >
              {link.url}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="bg-muted text-muted-foreground inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs">
              <UsersIcon className="size-3.5" />
              {visitors.length} {visitorLabel}
            </span>
            <span className="bg-muted text-muted-foreground rounded-md px-2 py-1 font-mono text-xs">
              {link.id}
            </span>
          </div>
        </div>
      </div>

      {visitors.length > 0 ? (
        <DataTable columns={visitorColumns} data={visitors} />
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UsersIcon />
            </EmptyMedia>
            <EmptyTitle>No Visitors yet</EmptyTitle>
            <EmptyDescription>
              Share this Link to start recording its Visitors.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </main>
  );
}
