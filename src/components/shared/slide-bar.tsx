"use client";

import { memo, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** While the bar leaves, it keeps what it had in it. */
const Kept = memo(
  ({ children }: { children: ReactNode; keep: boolean }) => children,
  (_, { keep }) => keep,
);
Kept.displayName = "Kept";

/** A bar at the bottom of the window. It slides in when `show` turns on, and out again. */
export function SlideBar({ show, className, children, ...props }: ComponentProps<"aside"> & { show: boolean }) {
  const [here, setHere] = useState(show);
  if (show && !here) setHere(true);
  if (!show && !here) return null;
  return (
    <aside
      {...props}
      inert={!show}
      onAnimationEnd={(event) => event.target === event.currentTarget && !show && setHere(false)}
      className={cn("sticker fixed inset-x-3 z-30 mx-auto flex items-center gap-3 rounded-[1.3rem]", show ? "animate-[bar-in_300ms_cubic-bezier(0.2,0.7,0.2,1)]" : "animate-[bar-out_240ms_ease-in_forwards]", className)}
    >
      <Kept keep={!show}>{children}</Kept>
    </aside>
  );
}
