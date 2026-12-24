"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LittleShop } from "@/components/art/shop";
import { Button } from "@/components/ui/button";
import { keepPlan, MAX_SHOP_NAME } from "@/lib/shop-plan";

/** A shop that opens when you reach it, with a board that shows the name you type. The name goes along to the application form. */
export function OpenShop({ children }: { children: ReactNode }) {
  const router = useRouter();
  const shop = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);

  // Somebody may have typed before this script was here.
  useEffect(() => setName(field.current!.value), []);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setOpen(entry!.isIntersecting), { threshold: 0.45 });
    seen.observe(shop.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="relative mx-auto grid max-w-[84rem] items-center gap-x-10 gap-y-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr]">
      <div className="flex flex-col items-center text-center lg:pb-14">
        {children}
        <form
          action="/become-a-seller"
          className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:rounded-full sm:border-[2.5px] sm:border-outline sm:bg-[#fffaf0] sm:p-1.5 sm:shadow-[-5px_5px_0_var(--outline)]"
          onSubmit={(event) => {
            event.preventDefault();
            if (name.trim()) keepPlan({ storeName: name.trim() });
            router.push("/become-a-seller");
          }}
        >
          {/* It has a name for whoever sends it before the script is here: then the form goes out by itself, with ?shop= */}
          <input
            ref={field}
            name="shop"
            onChange={(event) => setName(event.target.value)}
            maxLength={MAX_SHOP_NAME}
            aria-label="Name for your shop"
            placeholder="Name your shop"
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 rounded-full bg-[#fffaf0] px-6 text-lg text-char outline-none placeholder:text-char/60 focus-visible:ring-3 focus-visible:ring-brand max-sm:border-[2.5px] max-sm:border-outline max-sm:text-center sm:h-13 sm:flex-1"
          />
          <Button type="submit" className="h-14 px-7 text-lg sm:h-13">
            Become a seller
          </Button>
        </form>
      </div>
      <div ref={shop} data-turn={open ? "on" : ""} className="mx-auto w-full max-w-[36rem]">
        <LittleShop name={name.trim() || "Your shop"} className="w-full motion-safe:animate-[hover-air_9s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
