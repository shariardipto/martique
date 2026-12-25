"use client";

import Link from "next/link";
import { useEffect, useRef, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { bridgeImage } from "@/components/art/patterns";
import { Engine, LastCar, Town, Wagon, type Tone } from "@/components/art/train";
import { huedStyle } from "@/features/products/product-card";
import { assetTypes } from "@/lib/catalog";
import { plural } from "@/lib/format";
import { movingIn } from "@/lib/moving";
import type { Category } from "@/lib/types";
import { BRAND_HUE, setHue } from "@/theme/hue";

/** The paints a wagon can have, with their place on the colour wheel. */
const paints: Record<Tone, number> = { pink: 5, orange: 45, yellow: 85, green: 125, blue: 235, violet: 295 };
const apart = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
const paintFor = (hue: number) => (Object.keys(paints) as Tone[]).reduce((best, tone) => (apart(paints[tone], hue) < apart(paints[best], hue) ? tone : best));

const WAGON = "w-60 sm:w-76";

/** Where the train and the town are, and how fast they go. */
type State = { x: number; way: number; speed: number; slid: number; slide: number; pause: number };
/** Seconds between two points of a way that is worked out ahead. */
const POINT = 0.04;

/** Name and number of products, written on the plate of the drawing. */
const Plate = ({ name, count }: { name: string; count?: number }) => (
  <span className="absolute top-[63.2%] left-[18.8%] flex h-[13.4%] w-[62.4%] flex-col items-center justify-center rounded-md px-1 text-center outline-offset-[0.6rem] outline-char group-focus-visible:outline-4">
    <span className="max-w-full truncate text-[0.83rem] leading-tight font-bold sm:text-[1.02rem]">{name}</span>
    {count !== undefined && <span className="text-[0.72rem] leading-tight font-semibold text-char/80 sm:text-[0.8rem]">{count ? plural(count, "product") : "Coming soon"}</span>}
  </span>
);

const Car = ({ href, name, count, children }: { href: string; name: string; count?: number; children: ReactNode }) => (
  <Link href={href} draggable={false} className="group relative block text-char outline-none">
    {children}
    <Plate name={name} count={count} />
  </Link>
);

/**
 * The product types come by train. It drives over the bridge by itself, and once the last car is out of sight it comes
 * in again from the right. The town slides past the other way. Everything waits while the mouse or the keyboard is on it, and can be pulled or swiped. The site
 * takes the colour of the wagon you point at.
 */
export function Train({ categories }: { categories: Category[] }) {
  const train = useRef<HTMLUListElement>(null);
  const town = useRef<HTMLDivElement>(null);
  const ride = useRef({ x: 0, way: 0, speed: 0, slid: 0, slide: 0, pause: 0, aim: null as number | null, near: false, held: false, pulled: false, hand: 0, at: 0, hue: BRAND_HUE });
  const wagons: (Pick<Category, "slug" | "name" | "hue" | "object"> & { productCount?: number })[] = categories.length ? categories : assetTypes;

  const move = (by: number) => {
    ride.current.x += by;
    ride.current.way += by;
  };
  const colour = (hue: number) => {
    if (ride.current.hue !== hue) setHue((ride.current.hue = hue));
  };

  /** Something else happens now than driving on. */
  const wake = useRef(() => {});

  useEffect(() => {
    const row = train.current!;
    const back = town.current!;
    const scene = row.parentElement!;
    const now = ride.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cars = [...row.querySelectorAll("li")].map((car) => ({
      car,
      wheels: [...car.querySelectorAll<SVGGElement>(".wheel")].map((wheel) => ({ wheel, r: Number(wheel.dataset.r) })),
      rod: car.querySelector<SVGGElement>(".rod"),
      moving: [] as Element[],
      parked: false,
      left: 0,
    }));
    let long = 0;
    let car = 0;
    let wide = 0;
    let round = 1;
    let scale = 1;
    let drawn = NaN;
    let turned = NaN;
    let known = false;
    let inView = false;
    const turn = (way: number, r: number) => `rotate(${way / scale / r}rad)`;
    const swing = (way: number) => `rotate(${way / scale / 28}rad) translate(12px) rotate(${-way / scale / 28}rad)`;
    // Wagons outside the window rest: no turning wheels, no waving.
    const park = (from: number, to = from) => {
      for (const one of cars) {
        const out = one.left + Math.min(from, to) > wide + 60 || one.left + Math.max(from, to) < -car - 60;
        if (out === one.parked) continue;
        one.parked = out;
        for (const part of one.moving) part.toggleAttribute("data-parked", out);
      }
    };
    // Behind the right edge, with the speed to roll in and brake.
    const arrive = () => Object.assign(now, { x: wide + 40, speed: wide * 1.2 });
    const draw = () => {
      if (now.x < -long - 40 && !calm) {
        arrive();
        now.pause = 1;
      }
      back.style.translate = `${(now.slid %= round)}px`;
      if (now.x === drawn) return;
      drawn = now.x;
      row.style.translate = `${now.x}px`;
      park(now.x);
      // Wheels are redrawn when they have visibly turned. At a slow drive that is every second frame.
      if (Math.abs(now.way - turned) < 1.5) return;
      turned = now.way;
      for (const { wheels, rod, parked } of cars) {
        if (parked) continue;
        for (const { wheel, r } of wheels) wheel.style.transform = turn(now.way, r);
        if (rod) rod.style.transform = swing(now.way);
      }
    };

    const pace = () => car * 0.012;
    // It hurries while less than half of the bridge has a train on it, so nobody waits for an empty one.
    const cruise = (x: number) => (calm || now.near ? 0 : car * (x > wide / 2 || x + long < wide / 2 ? 0.72 : 0.18));
    const waits = () => calm || now.near || now.held || now.aim !== null;
    /** What happens in so many seconds, unless a hand pulls. */
    const go = (state: State, passed: number) => {
      const from = state.x;
      state.slide += ((waits() ? 0 : pace()) - state.slide) * (1 - Math.exp(-passed / 0.3));
      state.slid += state.slide * passed;
      if (now.aim !== null) {
        state.speed = 0;
        state.x += (now.aim - from) * (1 - Math.exp(-passed * 6));
      } else if (state.pause > 0) state.pause -= passed;
      else if (!now.held) {
        state.speed += (cruise(from) - state.speed) * (1 - Math.exp(-passed / (now.near ? 0.15 : 0.7)));
        state.x -= state.speed * passed;
      }
      state.x = calm ? Math.max(Math.min(0, wide - long - 16), Math.min(0, state.x)) : Math.min(state.x, wide + 40);
      state.way += state.x - from;
    };
    const stands = ({ x, speed, slide }: State) => waits() && slide < 0.5 && (now.aim !== null ? Math.abs(now.aim - x) < 0.3 : now.held || Math.abs(speed) < 1);
    const even = ({ x, speed, slide, pause }: State) => !waits() && pause <= 0 && Math.abs(speed - cruise(x)) < cruise(x) * 0.02 && slide > pace() * 0.96;

    /*
     * What the train does next is known as long as nobody touches it: it rolls in and brakes, stops for the mouse, or drives on evenly until the next
     * wagon comes into the window or leaves it. That way is worked out at once, and the graphics card drives it alone. So the train
     * glides however busy the page is, and the page has nothing to do.
     */
    const curves = CSS.supports("animation-timing-function", "linear(0, 1)");
    let leg: { parts: Animation[]; points: State[]; every: number } | undefined;
    let soon: ReturnType<typeof setTimeout> | undefined;
    const halt = () => {
      clearTimeout(soon);
      if (!leg) return;
      const { parts, points, every } = leg;
      const at = Math.min(points.length - 1, Number(parts[0]!.currentTime ?? 0) / every);
      const [a, b] = [points[Math.floor(at)]!, points[Math.ceil(at)]!];
      for (const key of Object.keys(a) as (keyof State)[]) now[key] = a[key] + (b[key] - a[key]) * (at % 1);
      leg = undefined;
      drawn = turned = NaN;
      draw();
      for (const part of parts) part.cancel();
    };
    const drive = () => {
      if (now.held) return false;
      const { x, way, speed, slid, slide, pause } = now;
      const points: State[] = [{ x, way, speed, slid, slide, pause }];
      let every = POINT * 1000;
      if (even(now)) {
        const edges = cars.flatMap(({ left }) => [left + x - wide - 60, left + x + car + 60]);
        const far = Math.min(...[...edges, x - wide / 2, x + long - wide / 2, x + long + 41, ((round - slid) / slide) * speed].filter((far) => far > 0.5));
        every = (far / speed) * 1000;
        points.push({ x: x - far, way: way - far, speed, slid: slid + (slide * far) / speed, slide, pause });
      } else if (curves) {
        let state = points[0]!;
        while (points.length < 400 && !stands(state) && !even(state) && state.x > -long - 40 && state.slid < round) {
          state = { ...state };
          go(state, POINT);
          points.push(state);
        }
      }
      const duration = every * (points.length - 1);
      if (duration < 150) return false;
      park(Math.min(...points.map((point) => point.x)), Math.max(...points.map((point) => point.x)));
      // Everything that rolls follows the same curve, measured in thousands of pixels.
      const curve = (key: "way" | "slid") => (points.length === 2 ? "linear" : `linear(${points.map((point) => ((point[key] - points[0]![key]) / 1000).toFixed(5)).join()})`);
      const unit = (key: "way" | "slid") => (points.length === 2 ? points[1]![key] - points[0]![key] : 1000);
      const roll = { duration, fill: "forwards", easing: curve("way") } as const;
      const by = unit("way");
      const parts = [
        row.animate({ translate: [`${x}px`, `${x + by}px`] }, roll),
        back.animate({ translate: [`${slid}px`, `${slid + unit("slid")}px`] }, { ...roll, easing: curve("slid") }),
        ...cars
          .filter(({ parked }) => !parked)
          .flatMap(({ wheels, rod }) => [
            ...wheels.map(({ wheel, r }) => wheel.animate({ transform: [turn(way, r), turn(way + by, r)] }, roll)),
            ...(rod ? [rod.animate({ transform: [swing(way), swing(way + by)] }, roll)] : []),
          ]),
      ];
      parts[0]!.onfinish = () => wake.current();
      // While it goes on driving, the next way takes over a moment before this one ends.
      if (duration > 400 && !stands(points.at(-1)!)) soon = setTimeout(() => wake.current(), duration - 120);
      leg = { parts, points, every };
      return true;
    };

    let frame = 0;
    let last = 0;
    const step = (time: number) => {
      go(now, Math.max(0, Math.min(time - last, 50)) / 1000);
      last = time;
      draw();
      frame = stands(now) || drive() ? 0 : requestAnimationFrame(step);
    };
    const start = () => {
      halt();
      if (frame || !inView || !known) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    wake.current = start;

    const measure = () => {
      halt();
      long = row.offsetWidth;
      car = cars[1]!.car.offsetWidth;
      wide = scene.clientWidth;
      round = back.offsetWidth;
      scale = car / 340;
      drawn = turned = NaN;
      for (const one of cars) one.left = one.car.offsetLeft;
      if (!known) {
        known = true;
        movingIn(cars.map((one) => one.car)).forEach((moving, i) => (cars[i]!.moving = moving));
        // For people who get here from above, the train is still to come.
        if (!calm && scene.getBoundingClientRect().top > innerHeight) {
          arrive();
          draw();
        }
      }
      start();
    };
    const watch = new IntersectionObserver(
      ([seen]) => {
        inView = seen!.isIntersecting;
        halt();
        cancelAnimationFrame(frame);
        frame = 0;
        start();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    watch.observe(scene);
    // This also tells when it gets its first size: while it is far below the window, the browser leaves it out (see rest-parts.ts).
    const size = new ResizeObserver(measure);
    size.observe(row);
    size.observe(scene);
    return () => {
      halt();
      inView = false;
      cancelAnimationFrame(frame);
      watch.disconnect();
      size.disconnect();
      setHue(BRAND_HUE);
    };
  }, []);

  const press = (e: PointerEvent) => {
    if (e.button !== 0) return;
    Object.assign(ride.current, { held: true, pulled: false, hand: e.clientX, at: e.timeStamp });
    wake.current();
  };
  const pull = (e: PointerEvent) => {
    const now = ride.current;
    if (e.pointerType === "mouse") {
      const hue = (e.target as Element).closest<HTMLElement>("li")?.dataset.hue;
      if (!now.near) {
        now.near = true;
        wake.current();
      }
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
    wake.current();
  };
  const release = () => {
    ride.current.held = false;
    wake.current();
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
    ride.current.aim = (innerWidth - wagon.offsetWidth) / 2 - wagon.offsetLeft;
    wake.current();
    colour(Number(wagon.dataset.hue));
  };
  const blur = () => {
    ride.current.aim = null;
    wake.current();
    colour(BRAND_HUE);
  };

  return (
    <div className="relative">
      <div ref={town} className="absolute bottom-16 -left-140 w-[max(80rem,110%,min(130%,117rem))] will-change-transform sm:bottom-[min(6rem,calc(6rem-(100vw-106rem)*0.285))] sm:-left-40 lg:left-0">
        <Town className="w-full" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-char bg-[#86adc6] sm:h-24" />
      <ul
        ref={train}
        onPointerDown={press}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={leave}
        onClickCapture={(e) => ride.current.pulled && e.preventDefault()}
        onFocus={focus}
        onBlur={blur}
        className="relative z-10 flex w-max touch-pan-y items-end gap-3.5 pt-14 pl-4 will-change-transform select-none sm:gap-5 sm:pl-[7vw]"
      >
        <li aria-hidden className="shrink-0">
          <Engine className="w-54 sm:w-68.5" />
        </li>
        {wagons.map(({ slug, name, hue, object, productCount }, i) => (
          <li key={slug} data-hue={hue} style={huedStyle(hue)} className={`hued shrink-0 ${WAGON}`}>
            <Car href={`/explore?category=${slug}`} name={name} count={productCount}>
              <Wagon kind={object} tone={paintFor(hue)} shape={i} className="w-full" />
            </Car>
          </li>
        ))}
        <li data-hue={BRAND_HUE} className={`shrink-0 ${WAGON}`}>
          <Car href="/explore" name="All products" count={categories.length ? categories.reduce((sum, { productCount }) => sum + productCount, 0) : undefined}>
            <LastCar className="w-full" />
          </Car>
        </li>
      </ul>
      <div aria-hidden style={{ backgroundImage: bridgeImage }} className="relative -mt-0.5 h-[159px] bg-[length:270px_159px] bg-repeat-x sm:h-[212px] sm:bg-[length:360px_212px]" />
    </div>
  );
}
