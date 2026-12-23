"use client";

import { useMemo, type ReactNode } from "react";
import {
  BackSide,
  CylinderGeometry,
  DataTexture,
  ExtrudeGeometry,
  RedFormat,
  Shape,
  ShapeGeometry,
  type BufferGeometry,
  type Texture,
} from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

type Vec = [number, number, number];

/** The dark line around everything, the same as in the drawings on the page. */
export const LINE = "#2b272a";

/** Flat cartoon shading: lit, half lit or in the shade, with nothing in between. */
const steps = new DataTexture(new Uint8Array([20, 20, 40, 70, 130, 200, 255, 255]), 8, 1, RedFormat);
steps.needsUpdate = true;

export const Paint = ({ color }: { color: string }) => <meshToonMaterial color={color} gradientMap={steps} />;

/** Shapes are the same in every scene, so each one is made only once. */
const made = new Map<string, BufferGeometry>();
function once(key: string, make: () => BufferGeometry) {
  let geometry = made.get(key);
  if (!geometry) made.set(key, (geometry = make()));
  return geometry;
}

export function roundedRect(w: number, h: number, r: number) {
  const [x, y, q] = [w / 2 - r, h / 2 - r, Math.PI / 2];
  return new Shape()
    .absarc(x, y, r, 0, q, false)
    .absarc(-x, y, r, q, q * 2, false)
    .absarc(-x, -y, r, q * 2, q * 3, false)
    .absarc(x, -y, r, q * 3, q * 4, false);
}

function extrude(shape: Shape, depth: number, bevel: number, grow = 0) {
  const inner = Math.max(0.001, depth - bevel * 2);
  const geometry = new ExtrudeGeometry(shape, {
    depth: inner,
    bevelThickness: bevel + grow,
    bevelSize: bevel + grow,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -inner / 2);
  return toCreasedNormals(geometry, 0.7);
}

interface SolidProps {
  /** Names the shape, so that it is made only once. */
  name: string;
  shape: () => Shape;
  depth: number;
  bevel?: number;
  line?: number;
  color: string;
  at?: Vec;
  turn?: Vec;
  scale?: number;
  children?: ReactNode;
}

/** Any flat shape as a thick piece with soft edges and a dark line around it. */
export function Solid({ name, shape, depth, bevel = 0.05, line = 0.04, color, at, turn, scale, children }: SolidProps) {
  const edge = Math.min(bevel, depth / 2.05);
  const key = `${name} ${depth} ${edge}`;
  return (
    <group position={at} rotation={turn} scale={scale}>
      <mesh geometry={once(key, () => extrude(shape(), depth, edge))}>
        <Paint color={color} />
      </mesh>
      {line > 0 && (
        <mesh geometry={once(`${key} ${line}`, () => extrude(shape(), depth, edge, line))}>
          <meshBasicMaterial color={LINE} side={BackSide} />
        </mesh>
      )}
      {children}
    </group>
  );
}

interface SlabProps extends Pick<SolidProps, "at" | "turn" | "color" | "line" | "children"> {
  size: Vec;
  round?: number;
}

/** A block with round corners. Small ones get a thinner line. */
export function Slab({ size: [w, h, d], round = 0.06, line, ...rest }: SlabProps) {
  const short = Math.min(w, h);
  const bevel = Math.min(round, 0.06, d / 2.05, short / 2.05);
  const corner = Math.max(0.002, Math.min(round, short / 2) - bevel);
  return (
    <Solid
      name={`slab ${w} ${h} ${round}`}
      shape={() => roundedRect(w - bevel * 2, h - bevel * 2, corner)}
      depth={d}
      bevel={bevel}
      line={line ?? Math.min(0.04, short * 0.18)}
      {...rest}
    />
  );
}

interface TubeProps {
  /** Top radius, bottom radius and length. */
  size: Vec;
  color: string;
  at?: Vec;
  turn?: Vec;
  line?: number;
}

/** A round bar or a cone. */
export function Tube({ size: [top, bottom, length], color, at, turn, line = 0.04 }: TubeProps) {
  const tube = (grow: number) =>
    once(`tube ${top} ${bottom} ${length} ${grow}`, () => new CylinderGeometry(top + grow, bottom + grow, length + grow * 2, 40));
  return (
    <group position={at} rotation={turn}>
      <mesh geometry={tube(0)}>
        <Paint color={color} />
      </mesh>
      <mesh geometry={tube(line)}>
        <meshBasicMaterial color={LINE} side={BackSide} />
      </mesh>
    </group>
  );
}

interface PrintProps {
  map: Texture;
  size: [number, number];
  at?: Vec;
  turn?: Vec;
  round?: number;
}

/** A picture stuck on the front of something. Its colours stay exactly as drawn. */
export function Print({ map, size: [w, h], at, turn, round = 0.08 }: PrintProps) {
  const geometry = useMemo(
    () =>
      once(`print ${w} ${h} ${round}`, () => {
        const flat = new ShapeGeometry(roundedRect(w, h, round), 14);
        const uv = flat.getAttribute("uv");
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5);
        return flat;
      }),
    [w, h, round],
  );
  return (
    <mesh geometry={geometry} position={at} rotation={turn}>
      <meshBasicMaterial map={map} />
    </mesh>
  );
}
