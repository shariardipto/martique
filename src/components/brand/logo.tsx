import Link from "next/link";
import { cn } from "@/lib/utils";

/** One brush stroke. The same shape is in `src/app/icon.svg`. */
const STROKE =
  "M27 89C15 93 5 88 6 73C7.5 49 27 11 44 10C55 9.4 57 20 56 33C55 45 52.5 57 55 62C62 58 69 28 81 27C90 26.4 90.5 36 89.5 46C88.5 56 87 67 91 68.5C95 69.5 100 65.5 105 60C100 70.5 93 78 86.5 78C77.5 78 77.5 66 78.5 56C79.5 47 81 40 78.5 39C72 42 64.5 85 50.5 85C39.5 85 39.5 70 40.5 57C41.5 45 43 34 39.5 33C31 36 17.5 67 20 80C21 85 23 88 27 89z";

/** The M of Martique, written with a brush. Takes the text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="4 8 103 84" fill="currentColor" aria-hidden className={cn("h-7 w-auto", className)}>
      <path d={STROKE} />
    </svg>
  );
}

/** `stacked` puts the M above the name on computers. Phones keep them side by side. */
export function Logo({ className, stacked }: { className?: string; stacked?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("group/logo inline-flex items-center gap-2.5 rounded-sm", stacked && "lg:flex-col lg:gap-1", className)}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-[0.7rem] bg-[oklch(0.5_0.16_var(--h))] text-white transition-transform duration-300 group-hover/logo:-rotate-6 sm:size-10">
        <LogoMark className="h-5 sm:h-[1.4rem]" />
      </span>
      <span className={cn("font-groovy text-[1.3rem] leading-none sm:text-[1.65rem]", stacked && "lg:text-[1.35rem]")}>
        Martique
      </span>
    </Link>
  );
}
