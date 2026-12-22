import { CanvasTexture, SRGBColorSpace } from "three";
import type { ObjectKind } from "@/lib/catalog";
import { tone } from "@/theme/color";

const W = 640;
const H = 440;

/** Draws what is printed on each object, so no image files have to load. */
export function drawArt(kind: ObjectKind, hue: number): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  const pale = tone(0.96, 0.03, hue);
  const mid = tone(0.8, 0.13, hue);
  const deep = tone(0.47, 0.15, hue);
  const ink = tone(0.24, 0.05, hue);
  const warm = tone(0.82, 0.14, hue + 150);

  const box = (x: number, y: number, w: number, h: number, fill: string, r = 10) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  const dot = (x: number, y: number, r: number, fill: string) => {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };

  box(0, 0, W, H, pale, 0);

  if (kind === "browser") {
    box(0, 0, W, 46, ink, 0);
    [warm, mid, pale].forEach((fill, i) => dot(28 + i * 26, 23, 8, fill));
    box(130, 13, 300, 20, tone(0.4, 0.05, hue));
    box(0, 46, W, 214, mid, 0);
    box(40, 92, 260, 30, ink, 6);
    box(40, 132, 190, 30, ink, 6);
    box(40, 186, 118, 38, deep, 8);
    dot(500, 156, 82, deep);
    dot(536, 128, 44, warm);
    [40, 236, 432].forEach((x, i) => {
      box(x, 286, 168, 118, [warm, deep, mid][i]!, 12);
    });
  } else if (kind === "slides") {
    box(44, 44, 300, 34, ink, 6);
    box(44, 92, 200, 16, mid, 6);
    [90, 150, 120, 200, 250].forEach((h, i) => box(52 + i * 72, 390 - h, 50, h, i === 4 ? warm : deep, 8));
    c.strokeStyle = mid;
    c.lineWidth = 34;
    c.beginPath();
    c.arc(520, 270, 66, 0, Math.PI * 1.35);
    c.stroke();
    c.strokeStyle = deep;
    c.beginPath();
    c.arc(520, 270, 66, Math.PI * 1.42, Math.PI * 1.93);
    c.stroke();
  } else if (kind === "frame") {
    box(0, 0, W, H, tone(0.88, 0.09, hue + 40), 0);
    dot(450, 150, 78, warm);
    const hills: [number, string][] = [[250, mid], [310, deep], [370, ink]];
    for (const [y, fill] of hills) {
      c.fillStyle = fill;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(W * 0.25, y - 120, W * 0.45, y + 60, W * 0.62, y - 30);
      c.bezierCurveTo(W * 0.78, y - 110, W * 0.9, y + 20, W, y - 50);
      c.lineTo(W, H);
      c.lineTo(0, H);
      c.fill();
    }
  } else if (kind === "poster") {
    box(0, 0, W, H, deep, 0);
    dot(W * 0.36, H * 0.5, 160, warm);
    box(W * 0.5, 0, W * 0.25, H, mid, 0);
    dot(W * 0.75, H * 0.32, 92, pale);
    box(W * 0.62, H * 0.66, W * 0.3, 62, ink, 31);
  } else if (kind === "book") {
    box(0, 0, W, H, deep, 0);
    box(60, 60, W - 120, 74, pale, 8);
    box(60, 150, 260, 26, mid, 8);
    dot(W - 190, H - 130, 88, warm);
    dot(W - 250, H - 130, 88, mid);
  } else {
    box(40, 40, W - 80, H - 80, mid, 24);
    box(80, 90, 300, 40, ink, 8);
    box(80, 160, 420, 22, deep, 8);
    box(80, 200, 360, 22, deep, 8);
    box(80, 290, 150, 60, ink, 14);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
