"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { IVisitor } from "@/actions/visitor-service";
import { describeDevice } from "@/lib/user-agent";
import { dateTimeFormat } from "@/lib/date-format";

export const visitorColumns: ColumnDef<IVisitor>[] = [
  {
    accessorKey: "ip",
    header: "IP Address",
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
        <span className="block max-w-80 truncate" title={referrer}>
          {referrer}
        </span>
      );
    },
  },
  {
    accessorKey: "updatedAt",
    header: () => <div className="text-right">Last Seen</div>,
    cell: ({ getValue }) => {
      return (
        <div className="text-right tabular-nums">
          {dateTimeFormat(getValue<Date>())}
        </div>
      );
    },
  },
];
