import { Check, Download, ShoppingBag, WalletCards } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
  { name: "Cart", Icon: ShoppingBag },
  { name: "Payment", Icon: WalletCards },
  { name: "Download", Icon: Download },
] as const;

/** Where you are between the cart and the download. The rainbow reaches as far as you have come. */
export function Steps({ at, className }: { at: (typeof steps)[number]["name"]; className?: string }) {
  const now = steps.findIndex(({ name }) => name === at);
  return (
    <nav aria-label="Steps" className={className}>
      <ol className="flex items-center text-sm font-semibold sm:text-[0.95rem]">
        {steps.map(({ name, Icon }, index) => {
          const done = index < now;
          const words = (
            <>
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-[2.5px] border-char", index === now ? "bg-pop text-char" : done ? "bg-[#cbdc5d] text-char" : "bg-cream/18 text-cream")}>
                {done ? <Check aria-hidden className="size-4.5" strokeWidth={3} /> : <Icon aria-hidden className="size-4" strokeWidth={2.4} />}
              </span>
              <span className={cn(index > now && "text-dim", index !== now && "max-[24rem]:sr-only")}>{name}</span>
              {done && <span className="sr-only">, done</span>}
            </>
          );
          return (
            <li key={name} aria-current={index === now ? "step" : undefined} className="flex items-center">
              {index > 0 && (
                <span
                  aria-hidden
                  className={cn("mx-1.5 h-3 w-3.5 sm:mx-3 sm:w-14", index > now && "bg-cream/14")}
                  style={index <= now ? { background: "linear-gradient(#ff8a57 0 3px, var(--char) 3px 4.5px, #ffc85c 4.5px 7.5px, var(--char) 7.5px 9px, #8f8bc8 9px)" } : undefined}
                />
              )}
              {at === "Payment" && done ? (
                <Link href="/cart" className="flex items-center gap-1.5 underline-offset-4 sm:gap-2 hover:underline">
                  {words}
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 sm:gap-2">{words}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
