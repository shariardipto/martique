import { cn } from "@/lib/utils";

/**
 * The orange lens of the search on top of the page. It grows a little when somebody points at its button (`group/find`).
 * The ring and the glass are one drawing on a layer of its own. As two parts, the browser would round each one to whole pixels of the screen, and the
 * glass would jump in its ring whenever a movement ends.
 */
export const Lens = ({ className }: { className?: string }) => (
  <span className={cn("block size-7.5 shrink-0 text-char transition-[scale] duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] will-change-[scale] group-hover/find:scale-108", className)}>
    <svg viewBox="0 0 36 36" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" className="block size-full">
      <circle cx={18} cy={18} r={16.75} fill="var(--pop)" />
      <circle cx={17.6} cy={17.6} r={6} />
      <path d="M22 22l3.1 3.1" />
    </svg>
  </span>
);
