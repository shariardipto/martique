import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** The orange lens of the search on top of the page. It tilts when somebody points at its button (`group/find`). */
export const Lens = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "grid size-7.5 shrink-0 place-items-center rounded-full border-[2.5px] border-char bg-pop text-char transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/find:scale-108 group-hover/find:-rotate-15",
      className,
    )}
  >
    <Search className="size-[56%]" strokeWidth={3} aria-hidden />
  </span>
);
