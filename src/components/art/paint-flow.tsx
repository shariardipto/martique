"use client";

import { useEffect, useRef } from "react";
import { onHue } from "@/theme/hue";
import { brushwork, type RibbonProps } from "./ribbon";

/** New paint needs this long from one end of a ribbon to the other, in seconds. The lines start one after the other. */
const FLOW = 1.3;
const LATE = 0.055;
/** After this, what lies behind the ribbon gets the new colour too. */
export const FLOWN = FLOW - 0.2;

/** The last piece of a ribbon, where it may fade. */
const TAIL = 130;

/** Quick at first, and calm at the end. */
const ease = (t: number) => 1 - (1 - t) ** 1.7;

interface PaintFlowProps {
  /** The ribbons of the drawing below, just as they are drawn there. */
  ribbons: RibbonProps[];
  /** How wide the drawing is, in its own units. */
  wide: number;
  /** The part of the drawing with the ribbons in it. */
  area: [x: number, y: number, width: number, height: number];
}

/**
 * When the page gets another colour, the new paint runs through the lines of the ribbons, from the first end to the last.
 *
 * The drawing below keeps its old colours meanwhile. What is painted here stays, so every frame only adds the next few drops. To draw the
 * whole ribbon again for each of them is far too much work for a graphics card.
 */
export function PaintFlow({ ribbons, wide, area }: PaintFlowProps) {
  const sheet = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = sheet.current!;
    const below = ribbons.map(({ id }) => document.getElementById(id)!);
    /** The colours that are running at the moment, the oldest first. */
    let runs: { went: number; step: (from: number, to: number) => void; tail: ((to: number) => void)[] }[] = [];
    let [frame, last] = [0, 0];
    let clean: ReturnType<typeof setTimeout>;
    /** Good screens show stronger colours than a sheet has by itself. */
    const brush = (on: HTMLCanvasElement) => on.getContext("2d", { colorSpace: matchMedia("(color-gamut: p3)").matches ? "display-p3" : "srgb" })!;

    const clear = () => {
      cancelAnimationFrame(frame);
      clearTimeout(clean);
      [runs, frame] = [[], 0];
      below.forEach((ribbon) => ribbon.style.removeProperty("--h"));
      canvas.hidden = true;
      canvas.width = canvas.height = 0;
    };

    /** Lays an empty sheet over the ribbons. The browser puts a drawing on whole pixels of the screen, so the sheet does the same. */
    const lay = () => {
      const dots = devicePixelRatio;
      const { left, top, width, height } = canvas.parentElement!.getBoundingClientRect();
      const [x, y] = [left + scrollX, top + scrollY];
      const on = (value: number) => Math.round(value * dots);
      const across = (on(x + width) - on(x)) / wide;
      const down = (on(y + height) - on(y)) / ((height / width) * wide);
      const from = [on(x) + Math.round(area[0] * across), on(y) + Math.round(area[1] * down)] as const;
      canvas.width = Math.round(area[2] * across);
      canvas.height = Math.round(area[3] * down);
      Object.assign(canvas.style, { left: `${from[0] / dots - x}px`, top: `${from[1] / dots - y}px`, width: `${canvas.width / dots}px`, height: `${canvas.height / dots}px` });
      canvas.hidden = false;
      return new DOMMatrix([across, 0, 0, down, on(x) - from[0], on(y) - from[1]]);
    };
    let place: DOMMatrix;

    /** Mixes a colour: the finished ribbons on a sheet of their own, and the brush that brings them over. */
    const mix = (hue: number) => {
      const done = document.createElement("canvas");
      [done.width, done.height] = [canvas.width, canvas.height];
      const picture = brush(done);
      const pen = brush(canvas);
      const ink = getComputedStyle(canvas).color;
      const strokes = ribbons.flatMap((ribbon) => {
        const work = brushwork(ribbon);
        picture.setTransform(place);
        Object.assign(picture, { strokeStyle: ink, lineWidth: 3, lineJoin: "round" });
        for (const { shape, colours } of work) {
          const fill = picture.createLinearGradient(...ribbon.shade);
          colours(hue).forEach((colour, end) => fill.addColorStop(end, colour));
          picture.fillStyle = fill;
          const outline = new Path2D(shape);
          picture.fill(outline);
          picture.stroke(outline);
        }
        if (ribbon.fade) {
          const [x1, y1, x2, y2] = ribbon.fade;
          const gone = picture.createLinearGradient(x1, y1, x2, y2);
          gone.addColorStop(0, "#0000");
          gone.addColorStop(1, "#000");
          picture.globalCompositeOperation = "destination-out";
          picture.fillStyle = gone;
          picture.fillRect(...area);
          picture.globalCompositeOperation = "source-over";
        }
        return work.map(({ shape, middle, wide }, i) => {
          const way = document.createElementNS("http://www.w3.org/2000/svg", "path");
          way.setAttribute("d", middle);
          const length = way.getTotalLength();
          const at = (seconds: number) => ease(Math.max(0, Math.min(1, (seconds - i * LATE) / FLOW))) * length;
          return { path: new Path2D(middle), outline: new Path2D(shape), length, wide, at, fades: Boolean(ribbon.fade) };
        });
      });
      const paint = pen.createPattern(done, "no-repeat")!;
      paint.setTransform(place.inverse());
      const step = (from: number, to: number) => {
        pen.setTransform(place);
        Object.assign(pen, { strokeStyle: paint, lineCap: "round" });
        for (const { path, length, wide, at } of strokes) {
          const end = at(to);
          // In short strokes: the ribbon gets thinner on its way.
          for (let start = at(from); start < end; start += 12) {
            const next = Math.min(end, start + 12);
            pen.lineWidth = wide(next / length);
            pen.setLineDash([next - start + 1, length * 2]);
            pen.lineDashOffset = 1 - start;
            pen.stroke(path);
          }
        }
      };
      const tail = strokes.filter(({ fades }) => fades).map(({ path, outline, length, at }) => (to: number) => {
        const from = length - TAIL;
        if (at(to) < from) return;
        pen.save();
        pen.setTransform(place);
        pen.clip(outline);
        Object.assign(pen, { strokeStyle: paint, lineCap: "round", lineWidth: 40, lineDashOffset: -from });
        pen.setLineDash([at(to) - from, length * 2]);
        pen.stroke(path);
        pen.restore();
      });
      return { step, tail };
    };

    /** Where a ribbon fades, paint on paint would get too thick. So this little piece is painted anew every time. */
    const ends = () => {
      const pen = brush(canvas);
      for (const { fade } of ribbons) {
        if (!fade) continue;
        const [x1, y1, x2, y2] = fade;
        const [dx, dy] = Math.abs(x2 - x1) > Math.abs(y2 - y1) ? [0, 60] : [60, 0];
        const [a, b] = [new DOMPoint(x1 - dx, y1 - dy), new DOMPoint(x2 + dx, y2 + dy)].map((point) => point.matrixTransform(place)) as [DOMPoint, DOMPoint];
        const box = [Math.round(a.x), Math.round(a.y), Math.round(b.x - a.x), Math.round(b.y - a.y)] as const;
        pen.save();
        pen.resetTransform();
        pen.clearRect(...box);
        pen.beginPath();
        pen.rect(...box);
        pen.clip();
        for (const { tail, went } of runs) tail.forEach((stroke) => stroke(went));
        pen.restore();
      }
    };

    const run = (now: number) => {
      // After a hitch it goes on where it was, it doesn't jump.
      const passed = last ? Math.min(0.034, (now - last) / 1000) : 0;
      last = now;
      for (const one of runs) one.step(one.went, (one.went += passed));
      if (runs[0]!.went > FLOW / 2) ends();
      const newest = runs.at(-1)!;
      if (newest.went < FLOW + LATE * 3) {
        frame = requestAnimationFrame(run);
        return;
      }
      // Now the drawing itself takes the new colour, and the sheet goes.
      frame = 0;
      runs = [];
      below.forEach((ribbon) => ribbon.style.removeProperty("--h"));
      canvas.style.opacity = "0";
      clean = setTimeout(clear, 300);
    };

    const stop = onHue((hue, before) => {
      if (!canvas.parentElement!.checkVisibility() || canvas.closest("[data-away]") || matchMedia("(prefers-reduced-motion: reduce)").matches) return clear();
      clearTimeout(clean);
      if (!runs.length) {
        if (canvas.hidden) place = lay();
        canvas.style.opacity = "1";
        below.forEach((ribbon) => ribbon.style.setProperty("--h", String(before)));
      }
      runs.push({ went: 0, ...mix(hue) });
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(run);
      }
    });
    // Turning a phone, for example. On a scroll only the height changes.
    let width = innerWidth;
    const resize = () => innerWidth !== width && ((width = innerWidth), clear());
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      stop();
      clear();
    };
  }, [ribbons, wide, area]);

  return <canvas ref={sheet} width={0} height={0} hidden aria-hidden className="pointer-events-none absolute text-char transition-opacity duration-300" />;
}
