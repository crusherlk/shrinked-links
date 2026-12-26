"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { LogOutIcon } from "lucide-react";
import { signOut } from "@/actions/auth-service";

export default function Header({ username }: { username: string }) {
  return (
    <header className="border-border border-b py-4">
      <div className="mx-4 flex items-center justify-between md:mx-auto md:max-w-2xl xl:max-w-6xl">
        <span className="font-semibold tracking-tighter">shrinked.</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer">
              {/* <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" /> */}
              <AvatarFallback>
                {username?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              variant="destructive"
              className="cursor-pointer"
              onClick={signOut}
            >
              <LogOutIcon /> Signout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
