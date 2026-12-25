/** The orange of the brand. It's here, and not in hue.tsx, because server components can't read a value from a client file. */
export const BRAND_HUE = 45;

/** One stroke of the brush that wrote the M: 100 wide, 12 high. */
export const STROKE = "M1.5 6.8C16 3.6 37 2 58 2.6C75 3 90 2.2 98.5 1.2C99.6 3.4 97 5.6 91 6.6C79 8.4 62 7.4 45 8C29 8.6 16 9.2 6 11C2.6 11.4 0.4 8.6 1.5 6.8z";

/** The stroke as a picture for underlines (`brush` in globals.css). A picture can't read the colours of the page, so it brings its own. */
export const brushImage = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'><path fill='${color}' d='${STROKE}'/></svg>`)}")`;

/** Painted in the bright colour of a hue, like `--pop`. */
export const popBrush = (hue: number) => brushImage(`oklch(0.8 0.145 ${hue})`);
