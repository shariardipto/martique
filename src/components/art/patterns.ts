/* Drawings that repeat as a background. */

/** One slice of conveyor belt, repeated sideways. */
export const beltImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='88' height='66' fill='none' stroke='#2e2c2f' stroke-width='3'><path d='M0 5h88M0 61h88' stroke-width='5' stroke-dasharray='5 6'/><path d='M-3 9h94v48h-94z' fill='#d3cabb'/><path d='M0 17h88M0 49h88' stroke-width='2' stroke='#b4aa99'/><circle cx='44' cy='33' r='16' fill='#f6ebd8'/><circle cx='44' cy='33' r='8' fill='#2e2c2f' stroke='none'/><path d='M44 21v4M44 41v4M32 33h4M52 33h4' stroke-width='2.500'/></svg>`,
)}")`;

/** Rails on a bridge, with water below. Repeats sideways every 360. */
export const bridgeImage = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='190' fill='none' stroke='#2e2c2f' stroke-width='3'><path d='M-4 14h368' stroke='#b4aa99' stroke-width='9' stroke-dasharray='14 16'/><path d='M-4 5h368v6h-368z' fill='#d3cabb'/><path d='M-4 20h368v172h-54v-34q0-76-126-76t-126 76v34h-62z' fill='#ffb07c'/><path d='M-4 20h368v18h-368z' fill='#ffe1a3'/><path d='M12 62h26M24 86h22M8 110h24M322 62h26M330 92h22M318 116h20M96 52h22M250 52h22' stroke-width='2.500'/></svg>`,
)}")`;
