"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { FoldWithTorch, HangingGlow, RoomDark, RoomLit, Torch, TORCH } from "@/components/art/notices";
import { cn } from "@/lib/utils";

const [WIDE, HIGH] = [760, 340];
/** What Fold looks at while nobody helps him: the zero, the spider, the label, the mouse, the numbers. */
const tour = [
  [380, 176],
  [128, 92],
  [560, 190],
  [334, 296],
  [628, 206],
  [230, 170],
] as const;

/** A round light with a soft second ring. */
const light = (size: string, x: number, y: number) => `radial-gradient(circle ${size} at ${x.toFixed(2)}% ${y.toFixed(2)}%, #000 90%, rgb(0 0 0 / 0.35) 90.5% 99%, transparent)`;

/**
 * A store room without light. Fold's torch follows the pointer, or looks around by itself. The light is a round mask over the lit room, so nothing
 * is drawn again while it moves, and it only works while it moves. Glow is the lamp: wake him, and the whole room is bright.
 */
export function DarkRoom({ className }: { className?: string }) {
  const room = useRef<HTMLDivElement>(null);
  const lit = useRef<HTMLDivElement>(null);
  const beam = useRef<SVGPathElement>(null);
  const torch = useRef<SVGGElement>(null);
  const now = useRef({ x: 380, y: 176, r: TORCH.reach });
  const goal = useRef({ x: 380, y: 176, r: TORCH.reach });
  const frame = useRef(0);
  const held = useRef(0);
  const [awake, setAwake] = useState(false);

  const paint = useCallback(() => {
    const { x, y, r } = now.current;
    const scale = lit.current!.offsetWidth / WIDE;
    // Written straight into the mask: a variable would be handed down to every line of the drawing, sixty times a second.
    lit.current!.style.maskImage = light(`${(r * scale).toFixed(1)}px`, (x / WIDE) * 100, (y / HIGH) * 100);
    const angle = Math.atan2(y - TORCH.y, x - TORCH.x);
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const at = (along: number, side: number) => `${(TORCH.x + cos * along - sin * side).toFixed(1)} ${(TORCH.y + sin * along + cos * side).toFixed(1)}`;
    const far = Math.hypot(x - TORCH.x, y - TORCH.y);
    beam.current!.setAttribute("d", far > 60 ? `M${at(50, -18)}L${at(far, -r)}L${at(far, r)}L${at(50, 18)}z` : "");
    torch.current!.setAttribute("transform", `translate(${TORCH.x} ${TORCH.y}) rotate(${((angle * 180) / Math.PI).toFixed(1)})`);
  }, []);

  const wake = useCallback(() => {
    if (frame.current) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => {
      const [a, b] = [now.current, goal.current];
      const pace = calm ? 1 : 0.13;
      a.x += (b.x - a.x) * pace;
      a.y += (b.y - a.y) * pace;
      a.r += (b.r - a.r) * pace * 0.7;
      const there = Math.abs(b.x - a.x) + Math.abs(b.y - a.y) + Math.abs(b.r - a.r) < 0.6;
      if (there) Object.assign(a, b);
      paint();
      frame.current = there ? 0 : requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [paint]);

  useEffect(() => {
    paint();
    const resize = new ResizeObserver(paint);
    resize.observe(room.current!);
    let stop = 0;
    const look = setInterval(() => {
      if (document.hidden || room.current!.closest("[data-away]") || Date.now() - held.current < 3500 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      stop = (stop + 1) % tour.length;
      const [x, y] = tour[stop]!;
      Object.assign(goal.current, { x, y });
      wake();
    }, 3200);
    return () => {
      resize.disconnect();
      clearInterval(look);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [paint, wake]);

  const follow = (event: PointerEvent) => {
    const box = room.current!.getBoundingClientRect();
    held.current = Date.now();
    Object.assign(goal.current, { x: ((event.clientX - box.x) / box.width) * WIDE, y: ((event.clientY - box.y) / box.height) * HIGH });
    wake();
  };

  return (
    <div ref={room} className={cn("relative aspect-[760/340] touch-pan-y select-none", className)} onPointerMove={follow} onPointerDown={follow}>
      <RoomDark className="absolute inset-0" />
      <div
        ref={lit}
        className="absolute inset-0 overflow-hidden rounded-b-[1.2rem]"
        style={{ maskImage: light("min(12vw, 5.5rem)", 50, 52) }}
      >
        <RoomLit className="absolute inset-0 size-full will-change-transform" />
      </div>
      <FoldWithTorch className="absolute inset-0 size-full">
        <path ref={beam} fill="#ffe0a3" fillOpacity={0.2} stroke="none" className={cn("transition-opacity duration-300", awake && "opacity-0")} />
        <g ref={torch} transform={`translate(${TORCH.x} ${TORCH.y}) rotate(-20)`}>
          <Torch />
        </g>
      </FoldWithTorch>
      <button
        type="button"
        aria-pressed={awake}
        aria-label="Wake up the lamp"
        title={awake ? "Let Glow sleep" : "Wake Glow"}
        className="group/lamp absolute top-0 left-[83%] w-[12.5%] min-w-12 origin-top -translate-x-1/4 rounded-b-full outline-none motion-safe:animate-[sway_5s_ease-in-out_infinite]"
        onClick={() => {
          goal.current.r = awake ? TORCH.reach : 980;
          setAwake(!awake);
          wake();
        }}
      >
        <HangingGlow awake={awake} className="w-full transition-transform duration-300 group-hover/lamp:translate-y-[4%] group-focus-visible/lamp:outline-3 group-focus-visible/lamp:outline-offset-2 group-focus-visible/lamp:outline-brand group-focus-visible/lamp:rounded-full" />
        <span aria-hidden className={cn("mt-1 block text-center text-xs leading-tight font-semibold whitespace-nowrap text-dim transition-opacity group-hover/lamp:text-ink", awake && "opacity-0")}>
          Wake me<span className="max-sm:hidden"> up</span>
        </span>
      </button>
    </div>
  );
}
