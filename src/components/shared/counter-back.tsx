import type { LucideIcon } from "lucide-react";
import { Valance } from "@/components/art/counter";
import { SideStars } from "@/components/art/scenery";
import { cn } from "@/lib/utils";

/** A strip that is as wide as the window, behind one or more rows of the grid. */
const wide = "absolute inset-y-0 left-1/2 w-screen -translate-x-1/2";

/** The counter of the shop, drawn behind a grid: the night wall behind rows 1 and 2, the wood in row 3 and striped cloth in row 4. `wood` is the height of the wood. */
export const CounterBack = ({ wood = "h-25" }: { wood?: string }) => (
  <>
    <div aria-hidden className="relative col-span-full col-start-1 row-start-1 row-end-3">
      <div className={cn("night bg-stage", wide)}>
        <SideStars />
      </div>
    </div>
    <div aria-hidden className={cn("relative col-span-full col-start-1 row-start-3", wood)}>
      <div className={cn("border-t-[3px] border-char bg-[#e9b878]", wide)}>
        <div className="h-4 border-b-[3px] border-char/80 bg-[#f6d6a5]" />
      </div>
    </div>
    <div aria-hidden className="relative col-span-full col-start-1 row-start-4 h-[43px]">
      <div className={wide}>
        <Valance className="border-t-[3px] border-char bg-paper" />
      </div>
    </div>
  </>
);

export type Promised = readonly (readonly [Icon: LucideIcon, words: string])[];

/** Short promises, printed on the wood under the till. On phones they are below it. */
export const Promises = ({ list, className }: { list: Promised; className?: string }) => (
  <ul
    className={cn(
      "relative flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.95rem] font-semibold text-char max-lg:pt-6 lg:row-start-3 lg:flex-nowrap lg:items-center lg:justify-between lg:gap-x-2 lg:pt-5 lg:max-xl:text-sm xl:px-3 xl:text-base",
      className,
    )}
  >
    {list.map(([Icon, words]) => (
      <li key={words} className="flex items-center gap-1.5 whitespace-nowrap">
        <Icon aria-hidden className="size-4.5 shrink-0" /> {words}
      </li>
    ))}
  </ul>
);
