"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "../ui/button";
import { ClipboardIcon, SquareArrowOutUpRight, TrashIcon } from "lucide-react";
import { deleteLinkById, IShortLink } from "@/lib/actions/link-service";
import { toast } from "sonner";
import { buildLink } from "@/lib/utils";

export const columns: ColumnDef<IShortLink>[] = [
  {
    accessorKey: "url",
    header: "Original Url",
  },
  {
    accessorKey: "id",
    header: "Alias",
  },
  {
    accessorKey: "clicks",
    header: () => <div className="text-right">Clicks</div>,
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
      const shortlink = row.original;

      return (
        <div className="flex justify-end gap-1">
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={async () => {
              await navigator.clipboard.writeText(buildLink(shortlink.id));
              toast.success("Shrinked-link copied to clipboard!");
            }}
          >
            <ClipboardIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer"
            onClick={() => {
              window.open(buildLink(shortlink.id), "_blank");
            }}
          >
            <SquareArrowOutUpRight />
          </Button>
          <Button
            variant="destructive"
            size="icon"
            className="cursor-pointer"
            onClick={async () => {
              const isConfirmed = confirm("Are you sure?");

              if (isConfirmed) await deleteLinkById(shortlink.id);
            }}
          >
            <TrashIcon />
          </Button>
        </div>
      );
    },
  },
];
