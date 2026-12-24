"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { Scales } from "@/components/art/compare";
import { Crate } from "@/components/art/counter";
import { ProductArt } from "@/components/art/objects";
import { Tube } from "@/components/art/people";
import { assetTypes } from "@/lib/catalog";
import { huedStyle } from "@/features/products/product-card";

/** Every product type with its drawing, and the crate with everything. The one on show is marked. */
export const typeLinks = [
  ...assetTypes.map(({ slug, name, hue, object }) => ({ slug, name, hue, art: <ProductArt kind={object} className="size-full" /> })),
  { slug: null, name: "Everything", hue: 45, art: <Crate className="size-full" /> },
];
export const typeHref = (slug: string | null) => (slug ? `/explore?category=${slug}` : "/explore");

/** Which type the Products page shows right now. */
export function useShownType() {
  const category = useSearchParams().get("category");
  return usePathname() === "/explore" ? category : undefined;
}

const Helper = ({ href, title, text, art, onPick }: { href: string; title: string; text: string; art: ReactNode; onPick: () => void }) => (
  <Link href={href} onClick={onPick} className="group/help flex flex-1 items-center gap-2.5 rounded-[1rem] px-2 py-2 transition-colors hover:bg-ink/10">
    <span className="grid h-20 w-24 shrink-0 place-items-center transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/help:scale-110 group-hover/help:-rotate-4 *:size-full">{art}</span>
    <span className="min-w-0">
      <span className="block leading-tight font-bold">{title}</span>
      <span className="mt-1 block text-sm leading-snug text-dim">{text}</span>
    </span>
  </Link>
);

/** What opens under "Products" on computers. */
export default function ProductsPanel({ onPick }: { onPick: () => void }) {
  const shown = useShownType();
  return (
    <div className="day sticker flex w-[53rem] gap-2.5 rounded-[1.6rem] bg-[#fffaf0] p-2.5">
      <ul className="grid flex-1 grid-cols-4 gap-1">
        {typeLinks.map(({ slug, name, hue, art }) => (
          <li key={name}>
            <Link
              href={typeHref(slug)}
              onClick={onPick}
              aria-current={shown === slug ? "true" : undefined}
              style={huedStyle(hue)}
              className="group/type flex h-full flex-col items-center rounded-[1.05rem] p-1.75 pb-2.5 text-center transition-colors hover:bg-[#ffefc4] aria-[current=true]:bg-[#ffc85c]"
            >
              <span className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-[0.8rem] border-[2.5px] border-outline bg-[oklch(0.88_0.085_var(--h))]">
                <span className="block h-[72%] w-[72%] transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/type:scale-114 group-hover/type:-rotate-5">{art}</span>
              </span>
              <span className="mt-2 text-[0.92rem] leading-tight font-semibold text-balance">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="night flex w-70 shrink-0 flex-col gap-1 rounded-[1.05rem] bg-stage p-1.5">
        <Helper href="/finder" title="Product finder" text="Say what you need and get three picks" art={<Tube />} onPick={onPick} />
        <Helper href="/compare" title="Compare products" text="Put your favourites side by side" art={<Scales />} onPick={onPick} />
      </div>
    </div>
  );
}
