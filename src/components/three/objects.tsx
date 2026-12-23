"use client";

import { useEffect, useMemo, type ReactElement } from "react";
import { Path, Shape } from "three";
import type { ObjectKind } from "@/lib/catalog";
import { drawArt, paints, type Paints, type Picture } from "./art";
import { Print, Slab, Solid, Tube } from "./shapes";

type Size = [number, number];
type Vec = [number, number, number];

const arrow = () => {
  const s = new Shape();
  s.moveTo(0, 0);
  s.lineTo(0.62, -0.42).lineTo(0.35, -0.47).lineTo(0.5, -0.78).lineTo(0.35, -0.85).lineTo(0.2, -0.54).lineTo(0, -0.74);
  s.closePath();
  return s;
};

const palette = () => {
  const s = new Shape();
  s.moveTo(-0.5, 0);
  s.bezierCurveTo(-0.5, 0.36, -0.22, 0.46, 0.04, 0.44);
  s.bezierCurveTo(0.4, 0.42, 0.56, 0.14, 0.5, -0.06);
  s.bezierCurveTo(0.45, -0.22, 0.24, -0.08, 0.16, -0.18);
  s.bezierCurveTo(0.08, -0.29, 0.22, -0.4, 0, -0.42);
  s.bezierCurveTo(-0.3, -0.44, -0.5, -0.28, -0.5, 0);
  s.holes.push(new Path().absarc(-0.14, -0.2, 0.08, 0, Math.PI * 2, true));
  return s;
};

/** Where to put a part so that it lies on a surface with its dark line in full view. */
const on = (surface: number, depth: number, line = 0.04) => surface + line + depth / 2 + 0.006;

/** The pictures of one object. They are drawn once and thrown away with it. */
function useArt<Name extends Picture>(hue: number, sizes: Record<Name, Size>) {
  const art = useMemo(
    () =>
      Object.fromEntries(Object.entries<Size>(sizes).map(([name, size]) => [name, drawArt(name as Picture, hue, size)])) as Record<
        Name,
        ReturnType<typeof drawArt>
      >,
    [hue, sizes],
  );
  useEffect(() => () => Object.values<ReturnType<typeof drawArt>>(art).forEach((texture) => texture.dispose()), [art]);
  return art;
}

interface ObjectProps {
  hue: number;
  k: Paints;
}

const siteArt = { website: [2.62, 1.82] } satisfies Partial<Record<Picture, Size>>;

/** A website in its window, and the pointer that opens it. */
function Website({ hue, k }: ObjectProps) {
  const art = useArt(hue, siteArt);
  return (
    <group position={[0, 1.1, 0]}>
      <Slab size={[2.9, 2.1, 0.34]} color={k.paper} round={0.22} />
      <Print map={art.website} size={siteArt.website} at={[0, 0, 0.174]} round={0.13} />
      <Solid name="arrow" shape={arrow} depth={0.18} bevel={0.05} color={k.paper} at={[0.62, -0.18, 0.44]} turn={[0, 0.1, 0.12]} />
    </group>
  );
}

const kitArt = { letters: [1, 1], slider: [2.24, 0.42], button: [1, 0.42] } satisfies Partial<Record<Picture, Size>>;

/** A board with four parts of an app: type, a switch, a button and a slider. */
function Kit({ hue, k }: ObjectProps) {
  const art = useArt(hue, kitArt);
  const part = on(0.15, 0.18);
  const front = part + 0.094;
  const knob = on(front, 0.1);
  return (
    <group position={[0, 1.1, 0]}>
      <Slab size={[2.9, 2.1, 0.3]} color={k.paper} round={0.24} />
      <Slab size={[1.1, 1.1, 0.18]} at={[-0.65, 0.3, part]} color={k.light} round={0.18} />
      <Print map={art.letters} size={kitArt.letters} at={[-0.65, 0.3, front]} round={0.13} />
      <Slab size={[1.1, 0.48, 0.18]} at={[0.65, 0.61, part]} color={k.main} round={0.24} />
      <Slab size={[0.33, 0.33, 0.1]} at={[0.96, 0.61, knob]} color={k.paper} round={0.165} />
      <Slab size={[1.1, 0.48, 0.18]} at={[0.65, -0.01, part]} color={k.accent} round={0.16} />
      <Print map={art.button} size={kitArt.button} at={[0.65, -0.01, front]} round={0.12} />
      <Slab size={[2.4, 0.48, 0.18]} at={[0, -0.65, part]} color={k.light} round={0.24} />
      <Print map={art.slider} size={kitArt.slider} at={[0, -0.65, front]} round={0.2} />
      <Slab size={[0.33, 0.33, 0.1]} at={[0.22, -0.65, knob]} color={k.accent} round={0.165} />
    </group>
  );
}

const bookArt = { cover: [1.38, 1.76], pages: [0.36, 1.68] } satisfies Partial<Record<Picture, Size>>;

/** One book standing on another. */
function Books({ hue, k }: ObjectProps) {
  const art = useArt(hue, bookArt);
  return (
    <group>
      <group position={[0, 0.17, 0.05]} rotation={[0, -0.08, 0]}>
        <Slab size={[2.3, 0.32, 1.25]} color={k.dark} round={0.07} />
        <Slab size={[0.2, 0.34, 1.27]} at={[-0.78, 0, 0.01]} color={k.paper} round={0.02} line={0.02} />
      </group>
      <group position={[0, 1.32, 0]} rotation={[0, -0.42, 0]}>
        <Slab size={[1.52, 1.9, 0.1]} at={[0, 0, -0.22]} color={k.main} round={0.08} />
        <Slab size={[1.38, 1.74, 0.38]} at={[-0.02, 0, 0]} color={k.paper} round={0.03} />
        <Print map={art.pages} size={bookArt.pages} at={[0.674, 0, 0]} turn={[0, Math.PI / 2, 0]} round={0.01} />
        <Slab size={[0.14, 1.9, 0.54]} at={[-0.72, 0, 0]} color={k.dark} round={0.06} />
        <Slab size={[1.52, 1.9, 0.1]} at={[0, 0, 0.22]} color={k.main} round={0.08} />
        <Print map={art.cover} size={bookArt.cover} at={[0.02, 0, 0.274]} round={0.05} />
      </group>
    </group>
  );
}

const posterArt = { poster: [1.74, 1.9] } satisfies Partial<Record<Picture, Size>>;

/** A poster between two rails, with the pencil that drew it. */
function Poster({ hue, k }: ObjectProps) {
  const art = useArt(hue, posterArt);
  return (
    <group position={[-0.1, 1.16, 0]}>
      <Slab size={[1.92, 2.1, 0.08]} color={k.paper} round={0.03} />
      <Print map={art.poster} size={posterArt.poster} at={[0, 0, 0.044]} round={0.04} />
      {[1.06, -1.06].map((y) => (
        <Slab key={y} size={[2.24, 0.2, 0.24]} at={[0, y, 0.02]} color={k.paper} round={0.1} />
      ))}
      <group position={[1.26, -0.26, 0.36]} rotation={[0, 0, -0.18]}>
        <Tube size={[0.16, 0.16, 1.05]} color={k.accent} />
        <Tube size={[0.16, 0.16, 0.2]} at={[0, 0.66, 0]} color={k.dark} />
        <Tube size={[0.16, 0.03, 0.36]} at={[0, -0.7, 0]} color={k.paper} />
      </group>
    </group>
  );
}

const easelArt = { landscape: [2.36, 1.52] } satisfies Partial<Record<Picture, Size>>;

/** A painting on its easel, with the palette next to it. */
function Easel({ hue, k }: ObjectProps) {
  const art = useArt(hue, easelArt);
  return (
    <group>
      {[-1, 1].map((side) => (
        <Slab key={side} size={[0.16, 2.1, 0.14]} at={[side * 0.6, 1.03, -0.06]} turn={[0, 0, side * 0.2]} color={k.dark} round={0.05} />
      ))}
      <Slab size={[2.62, 1.78, 0.22]} at={[0, 1.4, 0.12]} color={k.paper} round={0.1} />
      <Print map={art.landscape} size={easelArt.landscape} at={[0, 1.4, 0.234]} round={0.05} />
      <Slab size={[2.02, 0.17, 0.44]} at={[0, 0.42, 0.14]} color={k.dark} round={0.06} />
      <group position={[1.02, 0.5, 0.6]} rotation={[-0.25, -0.1, 0.1]}>
        <Solid name="palette" shape={palette} depth={0.14} bevel={0.04} color={k.paper} />
        {(
          [
            [-0.3, 0.1, k.main],
            [-0.02, 0.27, k.accent],
            [0.28, 0.16, k.dark],
          ] as const
        ).map(([x, y, color]) => (
          <Slab key={color} size={[0.2, 0.2, 0.08]} at={[x, y, on(0.07, 0.08, 0.03)]} color={color} round={0.1} line={0.03} />
        ))}
      </group>
    </group>
  );
}

const codeArt = { code: [2.62, 1.76], tag: [1.02, 0.8] } satisfies Partial<Record<Picture, Size>>;

/** An editor window with one big key in front. */
function Code({ hue, k }: ObjectProps) {
  const art = useArt(hue, codeArt);
  return (
    <group>
      <group position={[0, 1.18, 0]}>
        <Slab size={[2.9, 2.04, 0.34]} color={k.paper} round={0.22} />
        <Print map={art.code} size={codeArt.code} at={[0, 0, 0.174]} round={0.13} />
      </group>
      <group position={[1.02, 0.54, 0.54]} rotation={[0, -0.12, -0.05]}>
        <Slab size={[1.24, 1.02, 0.42]} color={k.accent} round={0.24} />
        <Print map={art.tag} size={codeArt.tag} at={[0, 0, 0.214]} round={0.14} />
      </group>
    </group>
  );
}

const slideArt = { slide: [2.42, 1.5] } satisfies Partial<Record<Picture, Size>>;

/** A slide on a stand, with the next one behind it. */
function Slides({ hue, k }: ObjectProps) {
  const art = useArt(hue, slideArt);
  return (
    <group>
      <Slab size={[1.3, 0.17, 0.76]} at={[0, 0.085, -0.1]} color={k.dark} round={0.08} />
      <Slab size={[0.26, 0.6, 0.2]} at={[0, 0.42, -0.14]} color={k.dark} round={0.06} />
      <group position={[0, 1.42, 0]}>
        <Slab size={[2.66, 1.74, 0.12]} at={[0.17, 0.12, -0.28]} turn={[0, 0, -0.07]} color={k.main} round={0.16} />
        <Slab size={[2.66, 1.74, 0.2]} color={k.paper} round={0.16} />
        <Print map={art.slide} size={slideArt.slide} at={[0, 0, 0.104]} round={0.08} />
      </group>
    </group>
  );
}

const objects: Record<ObjectKind, (props: ObjectProps) => ReactElement> = {
  browser: Website,
  tiles: Kit,
  book: Books,
  poster: Poster,
  frame: Easel,
  brackets: Code,
  slides: Slides,
};

/** One of the seven product types as a physical thing. Stands on y = 0 and is about 2.3 units tall. */
export function AssetObject({ kind, hue, at }: { kind: ObjectKind; hue: number; at?: Vec }) {
  const Thing = objects[kind];
  const k = useMemo(() => paints(hue), [hue]);
  return (
    <group position={at}>
      <Thing hue={hue} k={k} />
    </group>
  );
}
