"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { describeDevice } from "@/lib/user-agent";
import type { IVisitor } from "@/lib/visitor-service";

const formatTimestamp = (value: Date | string) =>
  new Date(value).toLocaleString();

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
    accessorKey: "createdAt",
    header: () => <div className="text-right">First Seen</div>,
    cell: ({ getValue }) => (
      <div className="text-right">{formatTimestamp(getValue<Date>())}</div>
    ),
  },
  {
    accessorKey: "updatedAt",
    header: () => <div className="text-right">Last Seen</div>,
    cell: ({ getValue }) => (
      <div className="text-right">{formatTimestamp(getValue<Date>())}</div>
    ),
  },
];
