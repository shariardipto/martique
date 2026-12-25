/* Drawings that repeat as a background. */

/** One slice of conveyor belt, repeated sideways. */
export const beltImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='88' height='66' fill='none' stroke='#2e2c2f' stroke-width='3'><path d='M0 5h88M0 61h88' stroke-width='5' stroke-dasharray='5 6'/><path d='M-3 9h94v48h-94z' fill='#d3cabb'/><path d='M0 17h88M0 49h88' stroke-width='2' stroke='#b4aa99'/><circle cx='44' cy='33' r='16' fill='#f6ebd8'/><circle cx='44' cy='33' r='8' fill='#2e2c2f' stroke='none'/><path d='M44 21v4M44 41v4M32 33h4M52 33h4' stroke-width='2.500'/></svg>`,
)}")`;

const picture = (width: number, height: number, drawing: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' fill='none' stroke='#2e2c2f' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'>${drawing}</svg>`)}")`;

/** The frame of the packing line: a rail with rollers. The moving belt goes on top of it. */
export const railImage = picture(88, 58, "<path d='M0 54h88' stroke-width='5' stroke-dasharray='5 6' stroke-linecap='butt'/><path d='M-4 9.5h96v41h-96z' fill='#d3cabb'/><path d='M0 16.5h88' stroke-width='2' stroke='#f3ecdf'/><circle cx='44' cy='30' r='12.5' fill='#f6ebd8'/><circle cx='44' cy='30' r='4.5' fill='#2e2c2f' stroke='none'/><path d='M0 23v.1M0 37v.1M88 23v.1M88 37v.1' stroke-width='5'/>");
/** The belt itself: a black band with cleats. */
export const cleatImage = picture(22, 10, "<path d='M0 8h22' stroke-width='5' stroke-linecap='butt'/><path d='M5 3h8' stroke-width='6' stroke-linecap='butt'/>");
/** A small parcel behind the glass of the lift. */
export const parcelImage = picture(52, 120, "<path d='M9 52h34v30H9z' fill='#ffc65c'/><path d='M9 52h34l-5-8H14z' fill='#fff8ec'/><path d='M22 44h8v14l-4-3-4 3z' fill='#f191b3' stroke-width='2.4'/><path d='M4 85h44' stroke-width='4'/><path d='M4 85V0M48 85V0M4 120V88M48 120V88' stroke='#b9c6d2' stroke-width='2'/>");

/** One slice of a wooden shelf with its bracket, as high as the belt. */
export const shelfImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='264' height='66' fill='none' stroke='#2e2c2f' stroke-width='3' stroke-linejoin='round' stroke-linecap='round'><path d='M118 24h28v32q0 5-5 5h-18q-5 0-5-5z' fill='#cbc2b3'/><path d='M132 34v.1M132 50v.1' stroke-width='5'/><path d='M-4 1.500h272v23H-4z' fill='#e9b878'/><path d='M22 9h46M84 9h12M40 16.500h70M176 9h58M160 16.500h34M210 16.500h30' stroke-width='2' stroke='#c08f52'/></svg>`,
)}")`;

/** Rails on a bridge that stands in the water. Repeats sideways every 360. */
export const bridgeImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='212' fill='none' stroke='#2e2c2f' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><linearGradient id='a' x2='0' y2='1'><stop stop-color='#ffbb8c'/><stop offset='1' stop-color='#ff9160'/></linearGradient><path d='M-4 15h368' stroke='#b4aa99' stroke-width='10' stroke-dasharray='14 16' stroke-linecap='butt'/><path d='M-4 4h368v7h-368z' fill='#d3cabb'/><path d='M-4 42h368v154h-54v-14q0-88-126-88t-126 88v14h-62z' fill='url(#a)'/><path d='M46 182q2-104 142-104t142 104' stroke-width='2.500'/><path d='M66 108l-12-12M100 88l-8-13M142 80l-4-15M188 78v-15M234 80l4-15M276 88l8-13M310 108l12-12M48 142l-14-6M328 142l14-6' stroke-width='2.500'/><path d='M-4 21h368v22h-368z' fill='#ffe1a3'/><path d='M8 32h.1M68 32h.1M128 32h.1M188 32h.1M248 32h.1M308 32h.1' stroke-width='6'/><path d='M8 70h22M2 120h16M10 158h26M344 96h14M334 166h18' stroke-width='2.500'/><path d='M-4 180h72q6 0 6 6v8q0 6-6 6h-72zM364 180h-60q-6 0-6 6v8q0 6 6 6h60z' fill='#efe6d5'/><path d='M96 196q9 7 18 0t18 0 18 0M212 188q9 7 18 0t18 0 18 0' stroke-width='2.500'/></svg>`,
)}")`;

/** The top of the water: cups that meet in points, with a white line of foam. Repeats sideways every `wide`. */
export const waveImage = (wide: number, water: string) => {
  const cup = (x: number, y: number, deep: number, gap: number) => `M${x + gap} ${y}q${wide / 2 - gap} ${deep} ${wide - 2 * gap} 0`;
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${wide}' height='56' fill='none' stroke-linecap='round' stroke-linejoin='round'><path d='M${-wide} 5q${wide / 2} 44 ${wide} 0q${wide / 2} 44 ${wide} 0q${wide / 2} 44 ${wide} 0V60H${-wide}z' fill='${water}' stroke='#2e2c2f' stroke-width='3'/><path d='${cup(0, 19, 33, wide * 0.16)}' stroke='#fff' stroke-width='5' opacity='.75'/></svg>`,
  )}")`;
};

/** Small waves on open water. */
export const rippleImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='520' height='150' fill='none' stroke='#2e2c2f' stroke-width='2.5' stroke-linecap='round'><path d='M60 36q10 8 20 0t20 0 20 0M330 74q10 8 20 0t20 0M190 122q10 8 20 0t20 0 20 0M442 18q10 8 20 0t20 0'/></svg>`,
)}")`;

const flags = ["#ffc85c", "#cbdc5d", "#eca3bd", "#a19ed8", "#ffa679", "#ffc85c"].map((color, i, all) => {
  const t = 0.14 + (i * 0.72) / (all.length - 1);
  const turn = (Math.atan(((1 - 2 * t) * 176) / 328) * 180) / Math.PI;
  return `<path transform='translate(${(t * 328).toFixed(1)} ${(4 + 176 * t * (1 - t)).toFixed(1)}) rotate(${turn.toFixed(1)})' d='M-14 0h28L0 31z' fill='${color}'/>`;
});
/** Little flags on a string, hung up at both ends. Repeats sideways, so one end meets the next. */
export const buntingImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 328 84' fill='none' stroke='#2e2c2f' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'>${flags.join("")}<path d='M0 4Q164 92 328 4'/></svg>`,
)}")`;

/** The torn upper edge of a receipt. Use it with `repeat: round`, so it always ends with a whole tooth. The first and last row are only a margin: a resized tile takes some colour from the other side there. */
export const receiptImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='22' height='16' fill='none' stroke='#2e2c2f' stroke-width='3' stroke-linejoin='round'><path d='M-11 3L0 14 11 3 22 14 33 3V22H-11z' fill='#fffaf0'/></svg>`,
)}")`;

/** The cloth over a shop window. Used with `round`, so it always ends with a whole stripe. */
export const awningImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="84" preserveAspectRatio="none" viewBox="0 0 112 84" fill="none" stroke="#2e2c2f" stroke-width="3" stroke-linejoin="round"><path d="M0-4h56v58q0 26-28 26T0 54z" fill="#ff8a57"/><path d="M56-4h56v58q0 26-28 26T56 54z" fill="#fff8ec"/><path d="M0 54V-4M112 54V-4"/></svg>`,
)}")`;
