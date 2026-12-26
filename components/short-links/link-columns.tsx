"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
  ClipboardIcon,
  SquareArrowOutUpRight,
  TrashIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { deleteLinkById, type ILink } from "@/actions/link-service";
import { buildLink } from "@/lib/utils";
import { Button } from "../ui/button";
import { dateTimeFormat } from "@/lib/date-format";

export const linkColumns: ColumnDef<ILink>[] = [
  {
    accessorKey: "url",
    header: "Original Url",
    cell: ({ getValue }) => {
      const url = getValue<string>();

      return (
        <span className="block max-w-80 truncate" title={url}>
          {url}
        </span>
      );
    },
  },
  {
    accessorKey: "id",
    header: "Alias",
  },
  {
    accessorKey: "visitorCount",
    header: () => <div className="text-right">Visitors</div>,
    cell: ({ getValue }) => {
      return (
        <div className="text-right tabular-nums">{getValue<number>()}</div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <div className="text-right">Created At</div>,
    cell: ({ getValue }) => {
      return (
        <div className="text-right tabular-nums">
          {dateTimeFormat(getValue<Date>())}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const link = row.original;

      return (
        <div className="flex justify-end gap-1">
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={async () => {
              await navigator.clipboard.writeText(buildLink(link.id));
              toast.success("Link copied to clipboard!");
            }}
          >
            <ClipboardIcon />
          </Button>
          {/* <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={() => {
              window.open(buildLink(link.id), "_blank");
            }}
          >
            <SquareArrowOutUpRight />
          </Button> */}
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            asChild
          >
            <Link
              href={`/dashboard/links/${link.id}`}
              aria-label={`View visitors for ${link.id}`}
            >
              <UsersIcon />
            </Link>
          </Button>
          <Button
            variant="destructive"
            size="icon"
            className="cursor-pointer"
            onClick={async () => {
              const isConfirmed = confirm("Are you sure?");

              if (isConfirmed) await deleteLinkById(link.id);
            }}
          >
            <TrashIcon />
          </Button>
        </div>
      );
    },
  },
];
