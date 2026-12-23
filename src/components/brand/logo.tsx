import Link from "next/link";
import { cn } from "@/lib/utils";

/** An M made of a folding screen, the kind that stands in a shop window. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden className={cn("h-6 w-auto sm:h-7", className)}>
      <path d="M2 4l9 5v21l-9-5z" className="fill-ink" />
      <path d="M11 9l9 8v13l-9-8z" className="fill-brand" />
      <path d="M29 9l-9 8v13l9-8z" className="fill-ink" />
      <path d="M38 4l-9 5v21l9-5z" className="fill-brand" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 rounded-sm sm:gap-2.5", className)}>
      <LogoMark />
      <span className="font-groovy text-[1.3rem] leading-none sm:text-[1.65rem]">Martique</span>
    </Link>
  );
}
