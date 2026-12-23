"use client";

import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { Flap } from "@/components/art/till";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";

const arrow = "absolute top-1/2 z-10 -mt-5.5 size-11 border-[2.5px] border-outline bg-[#fffaf0] text-char opacity-0 shadow-none transition-[opacity,scale] hover:scale-110 hover:bg-[#fffaf0] focus-visible:opacity-100 group-hover/frame:opacity-100 pointer-coarse:hidden";

/** The pictures come out of an open box. `children` is printed on the box. The small pictures are the second child of the page's grid: they lie in the wood of the counter. */
export function Gallery({ product, sticker, children }: { product: ProductDetail; sticker?: ReactNode; children: ReactNode }) {
  const pictures = [product.thumbnail, ...product.previews.filter((src) => src !== product.thumbnail)];
  const [view, setView] = useState(0);
  const [shown, setShown] = useState(0);
  const [close, setClose] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const touch = useRef(0);
  const nameOf = (index: number) => (index ? `${product.name}, preview ${index}` : product.name);

  /** The frame goes down into the box and comes up with another picture. */
  const pick = (next: number) => {
    const index = (next + pictures.length) % pictures.length;
    if (index === view) return;
    setView(index);
    if (close || matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(index);
    setTimeout(() => setShown(index), 170);
    frame.current?.animate(
      [
        { transform: "none", easing: "ease-in" },
        { transform: "translateY(15%) rotate(-2deg)", offset: 0.34, easing: "ease-out" },
        { transform: "translateY(-1.8%) rotate(0.7deg)", offset: 0.76, easing: "ease-in-out" },
        { transform: "none" },
      ],
      { duration: 520 },
    );
  };
  const keys = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") pick(view + 1);
    if (event.key === "ArrowLeft") pick(view - 1);
  };
  const swipe = {
    onTouchStart: (event: TouchEvent) => void (touch.current = event.changedTouches[0]!.clientX),
    onTouchEnd: (event: TouchEvent) => {
      const way = event.changedTouches[0]!.clientX - touch.current;
      if (Math.abs(way) > 45) pick(view + (way < 0 ? 1 : -1));
    },
  };

  return (
    <>
      <div className="relative col-start-1 row-start-2 mt-3 self-end lg:mt-0">
        <div className="relative z-10 mx-auto -mb-2.5 w-[calc(100%-1.6rem)] max-w-[43rem] sm:w-[calc(100%-5.5rem)] lg:w-[calc(100%-4.5rem)]">
          {/* A lamp behind it, the same as on the Products page. */}
          <span aria-hidden className="absolute -inset-x-[7%] -top-7 bottom-2.5 rounded-[50%_50%_0_0/78%_78%_0_0] bg-[#ffc85c]/9 shadow-[0_0_0_2.4rem_rgb(255_200_92/0.05)] [clip-path:inset(-3rem_-3rem_0_-3rem)] sm:-top-10" />
          <div ref={frame} className="relative mx-5 -mb-9 origin-bottom lg:max-xl:mx-7 motion-safe:animate-[unbox_850ms_120ms_cubic-bezier(0.3,0.7,0.3,1)_backwards] sm:mx-10">
            <div className="group/frame relative rounded-[1.4rem] border-[3px] border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-2 pb-13 sm:rounded-[1.9rem] sm:p-3.5 sm:pb-14">
              <div data-picture className="relative aspect-[4/3] overflow-hidden rounded-[0.95rem] border-[3px] border-char bg-char sm:rounded-[1.25rem]" {...swipe}>
                {pictures.map((src, index) => (
                  <Image
                    key={src}
                    src={src}
                    alt={index === shown ? nameOf(index) : ""}
                    aria-hidden={index !== shown}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 620px, 90vw"
                    className={cn("object-cover", index !== shown && "invisible")}
                  />
                ))}
                <button ref={closer} type="button" aria-label="Look closer" onClick={() => setClose(true)} className="absolute inset-0 cursor-zoom-in rounded-[inherit] -outline-offset-4">
                  <span className="absolute right-2.5 bottom-2.5 grid size-9 place-items-center sm:right-3 sm:bottom-3 sm:size-10 rounded-full border-[2.5px] border-char bg-[#fffaf0] text-char transition-[scale] duration-300 group-hover/frame:scale-110">
                    <Maximize2 className="size-4.5" />
                  </span>
                </button>
                {pictures.length > 1 && (
                  <>
                    <Button variant="ghost" size="icon" aria-label="Previous picture" className={cn(arrow, "left-3")} onClick={() => pick(view - 1)}>
                      <ChevronLeft />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Next picture" className={cn(arrow, "right-3")} onClick={() => pick(view + 1)}>
                      <ChevronRight />
                    </Button>
                  </>
                )}
              </div>
              {sticker}
            </div>
          </div>
          <div className="relative [--flap:2.7rem] sm:[--flap:4.5rem]">
            <Flap className="absolute right-[calc(100%-var(--flap)*0.37)] bottom-[calc(100%-4px)] w-(--flap)" />
            <Flap className="absolute bottom-[calc(100%-4px)] left-[calc(100%-var(--flap)*0.37)] w-(--flap) -scale-x-100" />
            <div className="relative flex rounded-b-lg border-[3px] border-char bg-surface text-ink">{children}</div>
          </div>
        </div>
      </div>

      <div onKeyDown={keys} className="relative col-start-1 row-start-3 -mx-5 flex items-end gap-3 overflow-x-auto px-5 pt-6 pb-3 [scrollbar-width:none] sm:-mx-8 sm:justify-center sm:px-8 lg:mx-0 lg:px-1">
        {pictures.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-current={view === index}
            aria-label={index ? `Show preview ${index}` : "Show the main picture"}
            onClick={() => pick(index)}
            className="relative aspect-[4/3] h-15 shrink-0 overflow-hidden rounded-lg border-[2.5px] border-char bg-[oklch(0.8_0.11_var(--h))] transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-char aria-[current=true]:-translate-y-1 aria-[current=true]:shadow-[0_0_0_3px_#fffaf0,0_0_0_5.5px_var(--char)]"
          >
            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      <Dialog open={close} onOpenChange={setClose}>
        <DialogContent
          onKeyDown={keys}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            closer.current?.focus({ preventScroll: true });
          }}
          className="block w-[min(94vw,calc((100svh-9rem)*4/3))] max-w-none rounded-[1.6rem] border-[3px] border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-2.5 text-char ring-0 sm:max-w-none sm:p-4 [&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4 [&>[data-slot=dialog-close]]:z-10 [&>[data-slot=dialog-close]]:size-11 [&>[data-slot=dialog-close]]:border-[2.5px] [&>[data-slot=dialog-close]]:border-char [&>[data-slot=dialog-close]]:bg-[#fffaf0] sm:[&>[data-slot=dialog-close]]:top-7 sm:[&>[data-slot=dialog-close]]:right-7"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] border-[3px] border-char bg-char" {...swipe}>
            <Image key={pictures[view]} src={pictures[view]!} alt={nameOf(view)} fill sizes="94vw" className="object-contain" />
          </div>
          <div className="flex items-center justify-between gap-3 px-1 pt-2.5 sm:pt-3.5">
            <DialogTitle className="truncate font-groovy text-lg tracking-normal sm:text-xl">{product.name}</DialogTitle>
            <DialogDescription className="sr-only">Use the arrow keys to see the other pictures.</DialogDescription>
            {pictures.length > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <Button variant="outline" size="icon" aria-label="Previous picture" onClick={() => pick(view - 1)}>
                  <ChevronLeft />
                </Button>
                <span className="min-w-12 text-center font-semibold tabular-nums">
                  {view + 1} of {pictures.length}
                </span>
                <Button variant="outline" size="icon" aria-label="Next picture" onClick={() => pick(view + 1)}>
                  <ChevronRight />
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
