"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { IVisitor } from "@/lib/actions/visitor-service";
import { describeDevice } from "@/lib/user-agent";

const pad = (value: number) => value.toString().padStart(2, "0");

// Format in UTC with a fixed shape so SSR and client output always match.
const formatTimestamp = (value: Date | string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(
    date.getUTCDate(),
  )} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
};

const timestampColumn = (
  accessorKey: "createdAt" | "updatedAt",
  header: string,
): ColumnDef<IVisitor> => ({
  accessorKey,
  header: () => <div className="text-right">{header}</div>,
  cell: ({ getValue }) => (
    <div className="text-right">{formatTimestamp(getValue<Date>())}</div>
  ),
});

export const visitorColumns: ColumnDef<IVisitor>[] = [
  {
    accessorKey: "ip",
    header: "IP",
    cell: ({ getValue }) => (
      <span className="font-mono text-xs">{getValue<string>()}</span>
    ),
  },
  {
    id: "device",
    accessorFn: (visitor) => describeDevice(visitor.userAgent),
    header: "Device",
    cell: ({ getValue, row }) => (
      <span title={row.original.userAgent ?? undefined}>
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "referrer",
    header: "Referrer",
    cell: ({ getValue }) => {
      const referrer = getValue<string | null>();

      if (!referrer?.trim()) {
        return <span className="text-muted-foreground">Direct</span>;
      }

      return (
        <span className="block max-w-48 truncate" title={referrer}>
          {referrer}
        </span>
      );
    },
  },
  timestampColumn("createdAt", "First Seen"),
  timestampColumn("updatedAt", "Last Seen"),
];
