import { LinkIcon } from "lucide-react";
import { findLinksByUser } from "@/actions/link-service";
import { DataTable } from "@/components/short-links/data-table";
import { linkColumns } from "@/components/short-links/link-columns";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import LinkForm from "./link-form";

export default async function Dashboard() {
  const shortLinks = await findLinksByUser();

  return (
    <main className="mx-4 space-y-8 md:mx-auto md:max-w-2xl xl:max-w-6xl">
      <LinkForm />

      {shortLinks && shortLinks.length > 0 ? (
        <DataTable columns={linkColumns} data={shortLinks} />
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LinkIcon />
            </EmptyMedia>
            <EmptyTitle>No shrinked-links</EmptyTitle>
            <EmptyDescription>
              We didn't find any shrinked-links to show.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </main>
  );
}
