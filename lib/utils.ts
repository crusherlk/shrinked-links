import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const buildLink = (alias: string) => {
  return `${process.env.NEXT_PUBLIC_LIVE_DEPLOYMENT}/${alias}`;
};
