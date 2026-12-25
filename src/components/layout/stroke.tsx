import { cn } from "@/lib/utils";
import { STROKE } from "@/theme/brush";

export interface NavItem {
  href: string;
  label: string;
}

/** One stroke of the brush that also wrote the M. It paints itself under a link in a `.strokes` menu (see globals.css). */
export const Stroke = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden className={cn("stroke-brush pointer-events-none absolute inset-x-0 w-full fill-pop", className)}>
    <path d={STROKE} />
  </svg>
);
