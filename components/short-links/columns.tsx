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
import { deleteLinkById, type ILink } from "@/lib/actions/link-service";
import { buildLink } from "@/lib/utils";
import { Button } from "../ui/button";

export const columns: ColumnDef<ILink>[] = [
  {
    accessorKey: "url",
    header: "Original Url",
  },
  {
    accessorKey: "id",
    header: "Alias",
  },
  {
    accessorKey: "visitorCount",
    header: () => <div className="text-right">Visitors</div>,
    cell: ({ getValue }) => {
      return <div className="text-right">{getValue<number>()}</div>;
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <div className="text-right">Created At</div>,
    cell: ({ getValue }) => {
      return (
        <div className="text-right">
          {String(getValue<Date>().toLocaleDateString())}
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
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={() => {
              window.open(buildLink(link.id), "_blank");
            }}
          >
            <SquareArrowOutUpRight />
          </Button>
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
