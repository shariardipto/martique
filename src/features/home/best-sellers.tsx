"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Art } from "@/components/art/kit";
import { Handle, HEAD, Octopus, OctopusHead, slots, TallOctopus } from "@/components/art/octopus";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/** How long the octopus shows one bag before it goes on to the next. */
const SHOW = 3200;

/**
 * An octopus holds the products that sell best, one in every arm. It looks at them in turn, and takes the colour of the one it looks at.
 * Every size is a number of `--u`, the size of one unit of the drawing, so the bags always hang on the arms.
 */
export function BestSellers({ products }: { products: Product[] }) {
  const [on, setOn] = useState(0);
  const held = useRef(false);
  const list = useRef<HTMLOListElement>(null);
  const shown = products.slice(0, slots.length);
  const count = shown.length;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || count < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry?.isIntersecting) timer = setInterval(() => !held.current && setOn((now) => (now + 1) % count), SHOW);
    });
    seen.observe(list.current!);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, [count]);

  const show = (index: number) => {
    held.current = true;
    setOn(index);
  };
  const free = () => {
    held.current = false;
  };

  const { x, y, w } = slots[on]!;
  const [dx, dy] = [x - 640, y + w / 2 - 92];
  const far = Math.sqrt(dx * dx + dy * dy);
  // In a few steps. The eye takes it for a glide, and the browser draws the arms ten times and not forty.
  const skin = { "--h": shown[on]!.hue, transition: "--h 500ms steps(10)" } as CSSProperties;

  return (
    <div className="relative z-10 [--u:calc(min(100vw,28rem)/390)] lg:[--u:calc(min(100vw-4rem,80rem)/1280)]">
      <Octopus on={on} bags={count} style={skin} className="absolute top-0 left-1/2 hidden w-[calc(var(--u)*1280)] -translate-x-1/2 lg:block" />
      <ol
        ref={list}
        onPointerLeave={free}
        onBlur={free}
        className="relative max-lg:grid max-lg:justify-center max-lg:gap-[calc(var(--u)*16)] max-lg:pt-[calc(var(--u)*668)] max-lg:pb-[calc(var(--u)*40)] lg:h-[calc(var(--u)*900)]"
      >
        {shown.map((product, index) => (
          <Bag key={product.id} product={product} index={index} on={index === on} show={() => show(index)} />
        ))}
      </ol>
      <TallOctopus on={on} rows={count - 1} style={skin} className="absolute top-0 left-1/2 w-[calc(var(--u)*390)] -translate-x-1/2 lg:hidden" />
      <OctopusHead
        on={on}
        look={[Math.round((dx / far) * 12), Math.round((dy / far) * 14)]}
        style={{ ...skin, "--x": HEAD.left - 640, "--y": HEAD.top, "--w": HEAD.width } as CSSProperties}
        className="absolute top-[calc(var(--y)*var(--u))] left-[calc(50%+var(--x)*var(--u))] w-[calc(var(--w)*var(--u))]"
      />
    </div>
  );
}

const paper = "border-[3px] border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))]";

/** A bag on an arm. On small screens only the first one is a bag, and the others are rows. */
function Bag({ product, index, on, show }: { product: Product; index: number; on: boolean; show: () => void }) {
  const { x, y, w, side } = slots[index]!;
  const first = index === 0;
  const small = index > 2;
  return (
    <li
      style={{ "--h": product.hue, "--x": x - 640, "--y": y - 13, "--w": w } as CSSProperties}
      onPointerEnter={show}
      onFocus={show}
      className={cn(
        "hued",
        first ? "absolute" : "max-lg:relative max-lg:h-[calc(var(--u)*84)] max-lg:w-[calc(var(--u)*334)] lg:absolute",
        first ? "top-[calc(var(--y)*var(--u))] left-[calc(50%+(var(--x)-var(--w)/2)*var(--u))] w-[calc(var(--w)*var(--u))]" : "lg:top-[calc(var(--y)*var(--u))] lg:left-[calc(50%+(var(--x)-var(--w)/2)*var(--u))] lg:w-[calc(var(--w)*var(--u))]",
      )}
    >
      <div className={cn("relative flow-root h-full", on && "dangle", !first && "max-lg:animate-none")}>
        <Art box="-50 0 100 46" className={cn("absolute top-0 left-1/2 w-[calc(var(--u)*100)] -translate-x-1/2", !first && "max-lg:hidden")}>
          <Handle w={w} side={-side} />
        </Art>
        <div
          className={cn(
            "relative outline-offset-4 outline-[#fff8ec] has-[a:focus-visible]:outline-4",
            paper,
            first ? "mt-[calc(var(--u)*40)] rounded-t-md rounded-b-xl p-[calc(var(--u)*13)]" : "max-lg:flex max-lg:h-full max-lg:items-center max-lg:gap-2 max-lg:rounded-2xl max-lg:px-[calc(var(--u)*22)] lg:mt-[calc(var(--u)*40)] lg:rounded-t-md lg:rounded-b-xl",
            !first && (small ? "lg:p-[calc(var(--u)*11)]" : "lg:p-[calc(var(--u)*13)]"),
          )}
        >
          <span
            aria-hidden
            className={cn(
              "font-groovy leading-none lg:absolute lg:grid lg:place-items-center lg:rounded-full lg:border-[3px] lg:border-char",
              first && "absolute -top-7 -left-3 z-1 grid size-17 place-items-center rounded-full border-[3px] border-char bg-[#ffc85c] text-4xl lg:-left-6",
              !first && "w-5 shrink-0 text-center text-3xl lg:z-1 lg:w-auto lg:bg-[#fff8ec]",
              !first && (small ? "lg:-top-5 lg:-left-4 lg:size-11 lg:text-xl" : "lg:-top-6 lg:-left-5 lg:size-14"),
            )}
          >
            {index + 1}
          </span>
          <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg border-[3px] border-char bg-stage", !first && "max-lg:w-[calc(var(--u)*78)] max-lg:shrink-0")}>
            <Image src={product.thumbnail} alt="" fill sizes={`(min-width: 64rem) ${w}px, ${first ? 340 : 90}px`} className="object-cover" />
          </div>
          <div className={cn("min-w-0", first ? "mt-2" : "max-lg:flex-1 lg:mt-2")}>
            <h3 className={cn("leading-tight font-bold", first ? "truncate text-xl" : "max-[23.9rem]:truncate max-[23.9rem]:text-[0.92rem] min-[24rem]:max-xl:line-clamp-2 xl:truncate xl:text-xl", small && "lg:max-xl:text-sm xl:text-base")}>
              <Link href={`/products/${product.slug}`} title={product.name} className="outline-none after:absolute after:inset-0">
                {product.name}
              </Link>
            </h3>
            <div className={cn("mt-1 flex flex-wrap items-center justify-between gap-x-2 font-medium", !first && "text-[0.95rem] max-[23.9rem]:[&_s]:hidden")}>
              <Price price={product.price} />
              <span className="flex items-center gap-2.5 text-sm font-semibold">
                <Rating {...product.rating} className={cn("font-normal", !first && "max-lg:hidden", small && "lg:hidden")} />
                {product.totalSales > 0 && `${product.totalSales} sold`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
