import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** The orange lens of the search fields on top of the page. It tilts when somebody points at the field (`group/find`) or uses it (`on`). */
export const Lens = ({ on }: { on?: boolean }) => (
  <span
    className={cn(
      "grid size-7.5 shrink-0 place-items-center rounded-full border-[2.5px] border-char bg-pop text-char transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/find:scale-108 group-hover/find:-rotate-15",
      on && "scale-108 -rotate-15",
    )}
  >
    <Search className="size-3.75" strokeWidth={3} aria-hidden />
  </span>
);
