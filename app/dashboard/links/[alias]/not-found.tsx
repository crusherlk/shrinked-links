import Link from "next/link";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl items-center px-4">
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>404 - Link Not Found</EmptyTitle>
          <EmptyDescription>
            This Link doesn't exist or isn't yours to view.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="text-muted-foreground [&>a:hover]:text-primary block text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4">
          <Link href="/dashboard">Back to dashboard</Link>
        </EmptyContent>
      </Empty>
    </div>
  );
}
