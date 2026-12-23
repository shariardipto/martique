"use client";

import Link from "next/link";
import { useEffect, useRef, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { bridgeImage } from "@/components/art/patterns";
import { Engine, LastCar, Town, Wagon, type Tone } from "@/components/art/train";
import { huedStyle } from "@/features/products/product-card";
import { assetTypes } from "@/lib/catalog";
import { plural } from "@/lib/format";
import type { Category } from "@/lib/types";
import { BRAND_HUE, setHue } from "@/theme/hue";

/** The paints a wagon can have, with their place on the colour wheel. */
const paints: Record<Tone, number> = { pink: 5, orange: 45, yellow: 85, green: 125, blue: 235, violet: 295 };
const apart = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
const paintFor = (hue: number) => (Object.keys(paints) as Tone[]).reduce((best, tone) => (apart(paints[tone], hue) < apart(paints[best], hue) ? tone : best));

const WAGON = "w-60 sm:w-76";

/** Name and number of products, written on the plate of the drawing. */
const Plate = ({ name, count }: { name: string; count?: number }) => (
  <span className="absolute top-[63.2%] left-[18.8%] flex h-[13.4%] w-[62.4%] flex-col items-center justify-center rounded-md px-1 text-center outline-offset-[0.6rem] outline-char group-focus-visible:outline-4">
    <span className="max-w-full truncate text-[0.83rem] leading-tight font-bold sm:text-[1.02rem]">{name}</span>
    {count !== undefined && <span className="text-[0.68rem] leading-tight font-semibold text-char/70 sm:text-[0.8rem]">{count ? plural(count, "product") : "Coming soon"}</span>}
  </span>
);

const Car = ({ href, name, count, copy, children }: { href: string; name: string; count?: number; copy: boolean; children: ReactNode }) => (
  <Link href={href} draggable={false} tabIndex={copy ? -1 : undefined} className="group relative block text-char outline-none">
    {children}
    <Plate name={name} count={count} />
  </Link>
);

/**
 * The product types come by train. It drives over the bridge by itself, round and round: a copy follows right behind,
 * and once the first train is gone the two change places. It waits while the mouse or the keyboard is on it, and
 * can be pulled or swiped. The site takes the colour of the wagon you point at.
 */
export function Train({ categories }: { categories: Category[] }) {
  const train = useRef<HTMLDivElement>(null);
  const ride = useRef({ x: 0, way: 0, speed: 0, aim: null as number | null, entering: false, near: false, held: false, pulled: false, hand: 0, at: 0, hue: BRAND_HUE });
  const wagons: (Pick<Category, "slug" | "name" | "hue" | "object"> & { productCount?: number })[] = categories.length ? categories : assetTypes;

  const move = (by: number) => {
    ride.current.x += by;
    ride.current.way += by;
  };
  const colour = (hue: number) => {
    if (ride.current.hue !== hue) setHue((ride.current.hue = hue));
  };

  useEffect(() => {
    const row = train.current!;
    const scene = row.parentElement!;
    const now = ride.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cars = [...row.querySelectorAll("li")].map((car) => ({
      car,
      wheels: [...car.querySelectorAll<SVGGElement>(".wheel")].map((wheel) => ({ wheel, r: Number(wheel.dataset.r) })),
      rod: car.querySelector<SVGGElement>(".rod"),
      left: 0,
    }));
    let loop = 0; // from the front of one train to the front of the next
    let car = 0;
    let wide = 0;
    let scale = 1;
    let drawn = NaN;
    let turned = NaN;
    const measure = () => {
      loop = (row.firstElementChild as HTMLElement).offsetWidth;
      car = cars[1]!.car.offsetWidth;
      wide = scene.clientWidth;
      scale = car / 340;
      drawn = turned = NaN;
      for (const one of cars) one.left = one.car.offsetLeft;
    };
    const draw = () => {
      if (now.x <= 0) now.entering = false;
      if (now.x <= -loop) now.x += loop;
      else if (now.x > 0 && !now.entering) now.x -= loop;
      if (now.x === drawn) return;
      drawn = now.x;
      row.style.translate = `${now.x}px`;
      // Wheels are redrawn when they have visibly turned. At a slow drive that is every second frame.
      const turn = !(Math.abs(now.way - turned) < 1.5);
      if (turn) turned = now.way;
      for (const { car: { dataset }, wheels, rod, left } of cars) {
        // Wagons outside the window rest: no turning wheels, no waving.
        const out = left + now.x > wide + 60 || left + now.x < -car - 60;
        if (out !== "resting" in dataset) {
          if (out) dataset.resting = "";
          else delete dataset.resting;
        }
        if (out || !turn) continue;
        for (const { wheel, r } of wheels) wheel.style.rotate = `${now.way / scale / r}rad`;
        if (rod) rod.style.translate = `${12 * Math.cos(now.way / scale / 28)}px ${12 * Math.sin(now.way / scale / 28)}px`;
      }
    };
    let frame = 0;
    let last = 0;
    const step = (time: number) => {
      const passed = Math.min(time - last, 50) / 1000;
      last = time;
      if (now.aim !== null) {
        now.speed = 0;
        move((now.aim - now.x) * (1 - Math.exp(-passed * 6)));
      } else if (!now.held) {
        const cruise = calm || now.near ? 0 : car * 0.18;
        now.speed += (cruise - now.speed) * (1 - Math.exp(-passed / (now.near ? 0.15 : 0.7)));
        move(-now.speed * passed);
      }
      draw();
      frame = requestAnimationFrame(step);
    };
    measure();
    // For people who get here from above, the train comes in from the right and brakes.
    if (!calm && scene.getBoundingClientRect().top > innerHeight) {
      Object.assign(now, { x: innerWidth, entering: true, speed: innerWidth * 1.2 });
      draw();
    }
    const watch = new IntersectionObserver(
      ([seen]) => {
        cancelAnimationFrame(frame);
        if (!seen!.isIntersecting) return;
        last = performance.now();
        frame = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    watch.observe(scene);
    const size = new ResizeObserver(measure);
    size.observe(row);
    size.observe(scene);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      size.disconnect();
      setHue(BRAND_HUE);
    };
  }, []);

  const press = (e: PointerEvent) => {
    if (e.button === 0) Object.assign(ride.current, { held: true, pulled: false, hand: e.clientX, at: e.timeStamp });
  };
  const pull = (e: PointerEvent) => {
    const now = ride.current;
    if (e.pointerType === "mouse") {
      const hue = (e.target as Element).closest<HTMLElement>("li")?.dataset.hue;
      now.near = e.target !== train.current;
      if (hue) colour(Number(hue));
    }
    if (!now.held) return;
    const by = e.clientX - now.hand;
    if (!now.pulled) {
      if (Math.abs(by) < 6) return;
      now.pulled = true;
      train.current!.setPointerCapture(e.pointerId);
    }
    move(by);
    now.speed = Math.max(-2500, Math.min(2500, (-by / Math.max(4, e.timeStamp - now.at)) * 1000));
    Object.assign(now, { hand: e.clientX, at: e.timeStamp });
  };
  const release = () => {
    ride.current.held = false;
    // The click that ends a pull comes right after this, and must not open a wagon.
    setTimeout(() => (ride.current.pulled = false));
  };
  const leave = () => {
    ride.current.near = false;
    release();
    colour(BRAND_HUE);
  };
  // The keyboard brings a wagon to the middle and holds it there.
  const focus = (e: FocusEvent) => {
    const wagon = e.target.closest("li");
    if (!wagon || !e.target.matches(":focus-visible")) return;
    ride.current.aim = Math.min(0, (innerWidth - wagon.offsetWidth) / 2 - wagon.offsetLeft);
    colour(Number(wagon.dataset.hue));
  };
  const blur = () => {
    ride.current.aim = null;
    colour(BRAND_HUE);
  };

  return (
    <div className="relative">
      <Town className="absolute bottom-16 -left-140 w-[max(80rem,110%,min(130%,117rem))] sm:bottom-[min(6rem,calc(6rem-(100vw-125rem)*0.33))] sm:-left-40 lg:left-0" />
      <div className="absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-char bg-[#86adc6] sm:h-24" />
      <div
        ref={train}
        onPointerDown={press}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={leave}
        onClickCapture={(e) => ride.current.pulled && e.preventDefault()}
        onFocus={focus}
        onBlur={blur}
        className="relative z-10 flex w-max touch-pan-y pt-14 pl-4 will-change-transform select-none sm:pl-[7vw]"
      >
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-end gap-3.5 pr-40 sm:gap-5 sm:pr-[max(14rem,8vw)]">
            <li aria-hidden className="shrink-0">
              <Engine className="w-54 sm:w-68.5" />
            </li>
            {wagons.map(({ slug, name, hue, object, productCount }, i) => (
              <li key={slug} data-hue={hue} style={huedStyle(hue)} className={`hued shrink-0 ${WAGON}`}>
                <Car href={`/explore?category=${slug}`} name={name} count={productCount} copy={copy}>
                  <Wagon kind={object} tone={paintFor(hue)} shape={i} className="w-full" />
                </Car>
              </li>
            ))}
            <li data-hue={BRAND_HUE} className={`shrink-0 ${WAGON}`}>
              <Car href="/explore" name="All products" count={categories.length ? categories.reduce((sum, { productCount }) => sum + productCount, 0) : undefined} copy={copy}>
                <LastCar className="w-full" />
              </Car>
            </li>
          </ul>
        ))}
      </div>
      <div aria-hidden style={{ backgroundImage: bridgeImage }} className="relative -mt-0.5 h-[159px] bg-[length:270px_159px] bg-repeat-x sm:h-[212px] sm:bg-[length:360px_212px]" />
    </div>
  );
}
