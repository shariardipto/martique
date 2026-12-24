import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
}

/** One stroke of the brush that also wrote the M. It paints itself under a link in a `.strokes` menu (see globals.css). */
export const Stroke = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden className={cn("stroke-brush pointer-events-none absolute inset-x-0 w-full fill-pop", className)}>
    <path d="M1.5 6.8C16 3.6 37 2 58 2.6C75 3 90 2.2 98.5 1.2C99.6 3.4 97 5.6 91 6.6C79 8.4 62 7.4 45 8C29 8.6 16 9.2 6 11C2.6 11.4 0.4 8.6 1.5 6.8z" />
  </svg>
);
