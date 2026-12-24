import { Postbox } from "@/components/art/office";
import { Button } from "@/components/ui/button";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Fills the free place at the end of the last shelf: the creator's letterbox, for wishes. */
export function Letterbox({ store, shown }: { store: Store; shown: number }) {
  const phone = shown % 2;
  const wide = 3 - (shown % 3);
  if (!store.contactEmail || !shown || (!phone && wide === 3)) return null;
  return (
    <li className={cn("@container flex", phone ? "max-lg:col-span-1" : "max-lg:hidden", wide === 3 ? "lg:hidden" : wide === 2 && "lg:col-span-2")}>
      <div className="flex w-full flex-col items-center justify-end gap-x-6 text-center @xl:flex-row @xl:items-end @xl:justify-center @xl:text-left">
        <div className="relative mb-3 rounded-[1.2rem] border-[3px] border-outline bg-[#fffaf0] p-3 @3xs:p-5 @xl:order-2 @xl:mb-24 @xl:max-w-80 @xl:p-7">
          <h3 className="text-lg leading-tight font-bold @3xs:text-xl @xl:text-2xl">Can&apos;t find it on the shelf?</h3>
          <p className="mt-1.5 text-sm leading-snug @3xs:text-base">Tell {store.name} what you need.</p>
          <Button asChild size="sm" className="mt-3 @xl:mt-4 @xl:h-11 @xl:px-5 @xl:text-base">
            <a href={`mailto:${store.contactEmail}`}>Write an email</a>
          </Button>
          <svg viewBox="0 0 40 26" aria-hidden className="absolute top-full left-1/2 -mt-px h-5 w-8 -translate-x-1/2 overflow-visible @xl:top-auto @xl:right-full @xl:bottom-10 @xl:left-auto @xl:-mr-2 @xl:translate-x-0 @xl:rotate-90" fill="#fffaf0" stroke="var(--outline)" strokeWidth={3.6} strokeLinejoin="round">
            <path d="M6 1.500L20 23 34 1.500" />
            <path d="M8 .5h24" strokeWidth={5} stroke="#fffaf0" />
          </svg>
        </div>
        <Postbox className="-mb-[3px] w-40 max-w-full @3xs:w-56 @xl:w-72" />
      </div>
    </li>
  );
}
