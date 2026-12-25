"use client";

import { Trash2, type LucideIcon } from "lucide-react";
import { animate } from "motion/mini";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { beltImage } from "@/components/art/patterns";
import { Price } from "@/components/shared/price";
import { huedStyle } from "@/features/products/product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The boxes stand on a belt. This is the part under one place. */
export const Belt = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <span
    aria-hidden
    className={cn("pointer-events-none absolute bottom-0 -left-[100vw] h-[42px] bg-[length:56px_42px] bg-repeat-x sm:h-[66px] sm:bg-[length:88px_66px]", className)}
    style={{ backgroundImage: beltImage }}
  >
    {children}
  </span>
);

/** Where something is on the page, wherever it is scrolled to. */
const placeOf = (box: Element) => {
  const { x, y } = box.getBoundingClientRect();
  return { x: x + scrollX, y: y + scrollY };
};
/** Where all boxes stood before the last button was pressed. */
let before = new Map<string, ReturnType<typeof placeOf>>();
const rememberPlaces = () => {
  before = new Map([...document.querySelectorAll<HTMLElement>("[data-box]")].map((box) => [box.dataset.box!, placeOf(box)]));
  setTimeout((then) => before === then && before.clear(), 2000, before);
};

/** A box that has another place now glides there. That goes for the other belt too. */
function useGlide(id: string) {
  const box = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const was = before.get(id);
    if (!was || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = placeOf(box.current!);
    if (Math.abs(was.x - now.x) + Math.abs(was.y - now.y) < 2) return;
    before.delete(id);
    animate(box.current!, { transform: [`translate(${was.x - now.x}px, ${was.y - now.y}px)`, "none"] }, { duration: 0.5, ease: [0.3, 1.15, 0.5, 1] });
  });
  return box;
}

/** Runs `then` when the box has rolled off the belt. */
function roll(box: Element, then: () => void) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return then();
  box.animate([{ transform: "none" }, { transform: "translate(6%, -7%) rotate(3deg)", offset: 0.3, easing: "ease-in" }, { transform: "translate(-45%, 34%) rotate(-13deg)", opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" }).onfinish = then;
}

interface CartBoxProps {
  product: Product;
  eager?: boolean;
  /** What the word on the front does. */
  action: { words: string; Icon: LucideIcon; run: () => void };
  /** What happens after the bin is pressed and the box is gone. */
  onRemove: () => void;
  from: string;
}

/** A low box with a product in it: the picture and a label stand in the box, and the buttons are on its front. */
export function CartBox({ product, eager, action, onRemove, from }: CartBoxProps) {
  const href = `/products/${product.slug}`;
  const box = useGlide(product.id);
  /** The keyboard stays where it was: on the same button of the box that takes this place. */
  const press = (event: MouseEvent<HTMLButtonElement>, run: (done: () => void) => void) => {
    const button = event.currentTarget;
    const list = button.closest("ul");
    const place = [...(list?.querySelectorAll("[data-front]") ?? [])].indexOf(button.closest("[data-front]")!);
    const which = [...button.parentElement!.children].indexOf(button);
    const keyboard = button.matches(":focus-visible");
    if (button.closest<HTMLElement>("article")!.dataset.gone) return;
    button.closest<HTMLElement>("article")!.dataset.gone = "yes";
    run(() => {
      if (!keyboard) return;
      setTimeout(() => {
        const fronts = list?.isConnected ? list.querySelectorAll("[data-front]") : [];
        const next = fronts[Math.min(place, fronts.length - 1)]?.children[which] ?? document.querySelector("h1");
        (next as HTMLElement | null)?.focus({ preventScroll: true });
      }, 60);
    });
  };

  return (
    <article ref={box} data-box={product.id} style={huedStyle(product.hue)} className="hued group relative flex h-full flex-col">
      <div className="relative mx-3 flex flex-1 items-end sm:mx-4">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className="relative -mb-2 block w-[43%] max-w-44 shrink-0 origin-bottom rounded-t-[1.15rem] border-[3px] border-b-0 border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1.5 pb-4.5 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:-translate-y-2 group-hover:-rotate-3"
        >
          <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.8rem] border-[3px] border-outline bg-stage">
            <Image src={product.thumbnail} alt="" fill loading={eager ? "eager" : "lazy"} sizes="200px" className="object-cover" />
          </span>
        </Link>
        <div className="ml-2.5 flex min-w-0 flex-1 flex-col rounded-t-[0.9rem] border-[3px] border-b-0 border-outline bg-[#fffaf0] px-3 pt-2.5 pb-2.5 sm:px-3.5">
          <h2 className="brush-room line-clamp-2 text-[1.05rem] leading-[1.18] font-bold wrap-anywhere">
            <Link href={href} title={product.name} className="brush-hover">
              {product.name}
            </Link>
          </h2>
          <p className="mt-0.5 truncate text-sm text-dim">by {product.seller.name}</p>
          <Price price={product.price} className="mt-1.5 text-lg leading-tight [&>span]:flex-wrap [&>span]:gap-y-0" />
        </div>
      </div>
      <div className="relative rounded-b-lg border-[3px] border-outline bg-[#ecd9b4]">
        <div data-front className="flex h-12 items-stretch justify-between">
          <button
            type="button"
            onClick={(event) => press(event, (done) => (rememberPlaces(), action.run(), done()))}
            className="flex items-center gap-2 rounded-bl-[0.3rem] px-4 font-semibold -outline-offset-4 outline-char transition-colors hover:bg-[#fffaf0] focus-visible:outline-3"
          >
            <action.Icon aria-hidden className="size-4.5" strokeWidth={2.4} />
            {action.words}
            <span className="sr-only">: {product.name}</span>
          </button>
          <button
            type="button"
            aria-label={`Remove ${product.name} from your ${from}`}
            title="Remove"
            onClick={(event) => {
              const box = event.currentTarget.closest("article")!;
              press(event, (done) => roll(box, () => (rememberPlaces(), onRemove(), done())));
            }}
            className="grid w-14 place-items-center rounded-br-[0.3rem] border-l-[3px] border-outline bg-[#dcc59a] -outline-offset-4 outline-char transition-colors hover:bg-[#ff8f7a] focus-visible:outline-3"
          >
            <Trash2 aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
