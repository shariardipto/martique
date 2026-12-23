import { CanvasTexture, SRGBColorSpace } from "three";
import { tone } from "@/theme/color";
import { LINE } from "./shapes";

/** Every object uses only cream, one main colour with a light and a dark neighbour, and one accent. */
export function paints(hue: number) {
  return {
    main: tone(0.8, 0.145, hue),
    light: tone(0.92, 0.06, hue),
    dark: tone(0.52, 0.13, hue),
    night: tone(0.31, 0.05, hue),
    paper: "#fffaf0",
    // Yellow, except on things that are yellow themselves.
    accent: hue > 65 && hue < 125 ? "#ff7a50" : "#ffd45e",
  };
}
export type Paints = ReturnType<typeof paints>;

/** A pen that fills a shape and draws the dark line around it. One unit is a hundredth of a scene unit. */
function pen(c: CanvasRenderingContext2D) {
  const finish = (fill: string | null, line: number) => {
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (line) {
      c.lineWidth = line;
      c.stroke();
    }
  };
  c.strokeStyle = LINE;
  c.lineJoin = c.lineCap = "round";
  const styles = getComputedStyle(document.body);
  const fonts = {
    groovy: styles.getPropertyValue("--font-caprasimo") || "Georgia, serif",
    plain: styles.getPropertyValue("--font-poppins") || "sans-serif",
  };
  return {
    c,
    box(x: number, y: number, w: number, h: number, r: number, fill: string, line = 3.2) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      finish(fill, line);
    },
    dot(x: number, y: number, r: number, fill: string, line = 3.2) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      finish(fill, line);
    },
    path(d: string, fill: string | null, line = 3.2, color = LINE) {
      const path = new Path2D(d);
      if (fill) {
        c.fillStyle = fill;
        c.fill(path);
      }
      if (line) {
        c.lineWidth = line;
        c.strokeStyle = color;
        c.stroke(path);
        c.strokeStyle = LINE;
      }
    },
    text(words: string, x: number, y: number, size: number, fill = LINE, font: keyof typeof fonts = "groovy", align: CanvasTextAlign = "left") {
      c.font = `${font === "plain" ? "700 " : ""}${size}px ${fonts[font]}`;
      c.textAlign = align;
      c.fillStyle = fill;
      c.fillText(words, x, y);
    },
  };
}
type Pen = ReturnType<typeof pen>;

/** The bar at the top of a window, with its three dots. */
function bar(p: Pen, k: Paints, w: number) {
  p.box(-5, -5, w + 10, 36, 0, k.paper);
  [k.main, k.accent, k.dark].forEach((fill, i) => p.dot(19 + i * 18, 15.5, 5.6, fill, 2.6));
}

const pictures = {
  website(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.light, 0);
    p.dot(184, 112, 42, k.accent);
    p.path(`M-5 134Q70 104 140 130T${w + 5} 118V${h + 5}H-5z`, k.main);
    p.path(`M-5 164Q80 142 160 162T${w + 5} 152V${h + 5}H-5z`, k.dark);
    p.text("Hello!", 20, 88, 42);
    bar(p, k, w);
  },
  letters(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.light, 0);
    p.text("Aa", w / 2, h * 0.67, 56, LINE, "groovy", "center");
  },
  slider(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.light, 0);
    p.box(20, h / 2 - 6, w - 40, 12, 6, k.paper, 2.8);
    p.box(20, h / 2 - 6, w * 0.55, 12, 6, k.main, 2.8);
  },
  button(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.accent, 0);
    p.text("Click me", w / 2, h * 0.66, 17, LINE, "plain", "center");
  },
  cover(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.main, 0);
    p.text("Good", w / 2, 40, 34, LINE, "groovy", "center");
    p.text("ideas", w / 2, 68, 34, LINE, "groovy", "center");
    p.dot(w / 2, 118, 27, k.accent);
    p.path(`M-5 130Q34 108 70 128T${w + 5} 122V${h + 5}H-5z`, k.paper);
    p.path(`M-5 150Q44 132 80 148T${w + 5} 144V${h + 5}H-5z`, k.dark);
  },
  pages(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.paper, 0);
    for (let x = 7; x < w; x += 9) p.path(`M${x} 0V${h}`, null, 1.4, "#c4b7a2");
  },
  poster(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.main, 0);
    p.text("Pop!", w / 2, 62, 58, LINE, "groovy", "center");
    p.dot(w / 2, 134, 52, k.light);
    p.dot(w / 2, 134, 33, k.accent);
    p.path(`M-5 150Q44 128 92 148T${w + 5} 142V${h + 5}H-5z`, k.dark);
  },
  landscape(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.light, 0);
    p.dot(176, 48, 25, k.accent);
    p.path(`M-5 128L82 34l84 94z`, k.paper);
    p.path(`M-5 112Q66 78 130 106T${w + 5} 94V${h + 5}H-5z`, k.main);
    p.path(`M-5 136Q80 114 150 132T${w + 5} 124V${h + 5}H-5z`, k.dark);
  },
  code(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.night, 0);
    const lines: [number, [number, string][]][] = [
      [20, [[64, k.main], [44, k.paper]]],
      [44, [[92, k.accent], [34, k.paper]]],
      [44, [[50, k.paper], [40, k.main]]],
      [20, [[56, k.main]]],
    ];
    lines.forEach(([from, parts], row) => {
      let x = from;
      for (const [length, fill] of parts) {
        p.box(x, 48 + row * 26, length, 12, 6, fill, 0);
        x += length + 10;
      }
    });
    bar(p, k, w);
  },
  tag(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.accent, 0);
    p.text("</>", w / 2, h * 0.67, 43, LINE, "plain", "center");
  },
  slide(p: Pen, k: Paints, w: number, h: number) {
    p.box(0, 0, w, h, 0, k.paper, 0);
    p.text("Big news", 20, 42, 32);
    [26, 44, 58, 80].forEach((tall, i) => p.box(24 + i * 50, 128 - tall, 36, tall, 5, [k.light, k.main, k.dark, k.accent][i]!));
    p.path(`M16 128H${w - 16}`, null, 3.6);
  },
} satisfies Record<string, (p: Pen, k: Paints, w: number, h: number) => void>;

export type Picture = keyof typeof pictures;

/** Draws what is printed on an object, so no image files have to load. The size is in scene units. */
export function drawArt(name: Picture, hue: number, [w, h]: [number, number]) {
  const sharp = w > 1 ? 4.2 : 3;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * 100 * sharp);
  canvas.height = Math.round(h * 100 * sharp);
  const context = canvas.getContext("2d")!;
  context.scale(sharp, sharp);
  pictures[name](pen(context), paints(hue), w * 100, h * 100);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
