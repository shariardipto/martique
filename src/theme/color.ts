/** OKLCH maths for places CSS can't reach: 3D materials, canvas drawings and thumbnails. */

type Rgb = [number, number, number];

function toLinear(l: number, c: number, h: number): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ];
}

const encode = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const decode = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** A colour as #rrggbb. Too-strong colours are softened until a screen can show them. */
export function tone(l: number, c: number, h: number): string {
  let rgb = toLinear(l, c, h);
  while (c > 0 && rgb.some((v) => v < -1e-4 || v > 1.0001)) {
    c -= 0.005;
    rgb = toLinear(l, Math.max(c, 0), h);
  }
  return `#${rgb
    .map((v) => Math.round(encode(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** Hue and strength of one pixel (0 to 255 per channel). */
export function hueOf(r: number, g: number, b: number) {
  const [lr, lg, lb] = [decode(r / 255), decode(g / 255), decode(b / 255)];
  const x = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const y = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const z = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const a = 1.9779984951 * x - 2.428592205 * y + 0.4505937099 * z;
  const bb = 0.0259040371 * x + 0.7827717662 * y - 0.808675766 * z;
  return { hue: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360, chroma: Math.hypot(a, bb) };
}

/** The strongest hue in a picture, or null when it is mostly grey. */
export async function hueFromImage(file: Blob): Promise<number | null> {
  const bitmap = await createImageBitmap(file);
  const size = 48;
  const canvas = new OffscreenCanvas(size, size);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.drawImage(bitmap, 0, 0, size, size);
  bitmap.close();
  const { data } = context.getImageData(0, 0, size, size);
  const buckets = new Float32Array(24);
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3]! < 128) continue;
    const { hue, chroma } = hueOf(data[i]!, data[i + 1]!, data[i + 2]!);
    if (chroma > 0.04) buckets[Math.floor(hue / 15) % 24]! += chroma;
  }
  const best = buckets.indexOf(Math.max(...buckets));
  return buckets[best]! > size * size * 0.004 ? best * 15 + 7 : null;
}
