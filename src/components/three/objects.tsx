"use client";

import { Outlines, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import type { ObjectKind } from "@/lib/catalog";
import { tone } from "@/theme/color";
import { drawArt } from "./art";

interface PartProps {
  size: [number, number, number];
  at?: [number, number, number];
  turn?: [number, number, number];
  color: string;
  round?: number;
}

/** The thick dark line around every piece, like in a cartoon. */
const Line = () => <Outlines thickness={0.028} color="#2b272a" />;

/** A solid piece with soft corners. Everything in the display case is made of these. */
export function Slab({ size, at = [0, 0, 0], turn = [0, 0, 0], color, round = 0.06 }: PartProps) {
  const radius = Math.min(round, Math.min(...size) / 2.05);
  return (
    <RoundedBox args={size} radius={radius} smoothness={3} position={at} rotation={turn}>
      <meshToonMaterial color={color} />
      <Line />
    </RoundedBox>
  );
}

function Print({ map, size, at }: { map: Texture; size: [number, number]; at: [number, number, number] }) {
  return (
    <mesh position={at}>
      <planeGeometry args={size} />
      <meshToonMaterial map={map} />
    </mesh>
  );
}

/** One of the seven asset types as a physical thing. Stands on y = 0 and is about 2 units tall. */
export function AssetObject({ kind, hue }: { kind: ObjectKind; hue: number }) {
  const art = useMemo(() => drawArt(kind, hue), [kind, hue]);
  useEffect(() => () => art.dispose(), [art]);

  const pale = tone(0.96, 0.025, hue);
  const mid = tone(0.8, 0.15, hue);
  const deep = tone(0.6, 0.17, hue);
  const ink = tone(0.25, 0.05, hue);
  const warm = tone(0.82, 0.14, hue + 150);

  switch (kind) {
    case "browser":
      return (
        <group position={[0, 1.06, 0]}>
          <Slab size={[2.7, 1.9, 0.18]} color={ink} />
          <Print map={art} size={[2.56, 1.76]} at={[0, 0, 0.0915]} />
          <Slab size={[0.74, 1.3, 0.14]} at={[1.24, -0.38, 0.42]} color={ink} round={0.1} />
          <Slab size={[0.62, 0.62, 0.03]} at={[1.24, -0.12, 0.5]} color={mid} />
          <Slab size={[0.62, 0.16, 0.03]} at={[1.24, -0.58, 0.5]} color={warm} />
          <Slab size={[0.62, 0.16, 0.03]} at={[1.24, -0.82, 0.5]} color={pale} />
        </group>
      );
    case "tiles":
      return (
        <group position={[0, 1.08, 0]}>
          <Slab size={[1.5, 1.1, 0.16]} at={[-0.5, 0.42, 0]} color={pale} round={0.12} />
          <Slab size={[1.1, 0.14, 0.05]} at={[-0.5, 0.62, 0.1]} color={ink} />
          <Slab size={[0.8, 0.1, 0.05]} at={[-0.65, 0.4, 0.1]} color={mid} />
          <Slab size={[0.6, 0.24, 0.12]} at={[-0.75, 0.12, 0.13]} color={deep} round={0.1} />
          <Slab size={[1.05, 0.5, 0.26]} at={[0.92, 0.66, 0.22]} color={deep} round={0.24} />
          <mesh position={[1.17, 0.66, 0.4]}>
            <sphereGeometry args={[0.21, 32, 24]} />
            <meshToonMaterial color={pale} />
            <Line />
          </mesh>
          <Slab size={[0.98, 0.98, 0.2]} at={[0.88, -0.24, 0.1]} color={warm} round={0.16} />
          <mesh position={[0.88, -0.24, 0.24]} rotation={[0.4, 0.5, 0]}>
            <torusGeometry args={[0.22, 0.09, 16, 40]} />
            <meshToonMaterial color={ink} />
            <Line />
          </mesh>
          <Slab size={[1.7, 0.62, 0.18]} at={[-0.44, -0.66, 0.2]} color={ink} round={0.14} />
          <Slab size={[1.3, 0.09, 0.05]} at={[-0.44, -0.66, 0.31]} color={mid} />
          <mesh position={[-0.2, -0.66, 0.36]}>
            <sphereGeometry args={[0.13, 24, 20]} />
            <meshToonMaterial color={pale} />
            <Line />
          </mesh>
        </group>
      );
    case "brackets":
      return (
        <group position={[0, 1.08, 0]}>
          {([-1, 1] as const).map((side) => (
            <group key={side} position={[side * 0.98, 0, 0]}>
              <Slab size={[1.14, 0.36, 0.5]} at={[0, 0.36, 0]} turn={[0, 0, -side * 0.72]} color={deep} round={0.12} />
              <Slab size={[1.14, 0.36, 0.5]} at={[0, -0.36, 0]} turn={[0, 0, side * 0.72]} color={mid} round={0.12} />
            </group>
          ))}
          <Slab size={[0.32, 1.95, 0.5]} turn={[0, 0, -0.3]} color={warm} round={0.12} />
        </group>
      );
    case "poster": {
      const width = 0.68;
      const lean = 0.42;
      return (
        <group position={[0, 1.12, 0]}>
          {[0, 1, 2, 3].map((i) => (
            <group
              key={i}
              position={[(i - 1.5) * width * Math.cos(lean), 0, 0]}
              rotation={[0, i % 2 ? -lean : lean, 0]}
            >
              <mesh>
                <boxGeometry args={[width, 2.1, 0.035]} />
                <meshToonMaterial color={pale} />
              </mesh>
              <mesh position={[0, 0, 0.019]}>
                <PanelGeometry index={i} count={4} width={width - 0.01} height={2.08} />
                <meshToonMaterial map={art} />
              </mesh>
            </group>
          ))}
        </group>
      );
    }
    case "frame":
      return (
        <group position={[0, 1.1, 0]}>
          <Slab size={[2.7, 0.2, 0.3]} at={[0, 0.92, 0]} color={ink} />
          <Slab size={[2.7, 0.2, 0.3]} at={[0, -0.92, 0]} color={ink} />
          <Slab size={[0.2, 2.04, 0.3]} at={[-1.25, 0, 0]} color={ink} />
          <Slab size={[0.2, 2.04, 0.3]} at={[1.25, 0, 0]} color={ink} />
          <Slab size={[2.4, 1.74, 0.06]} color={pale} />
          <Print map={art} size={[2.1, 1.44]} at={[0, 0, 0.035]} />
        </group>
      );
    case "book":
      return (
        <group position={[0, 1.08, 0]} rotation={[0, -0.32, 0]}>
          <Slab size={[1.56, 2.06, 0.07]} at={[0, 0, -0.2]} color={deep} />
          <Slab size={[1.46, 1.94, 0.3]} at={[-0.02, 0, 0]} color={pale} round={0.02} />
          <Slab size={[0.09, 2.06, 0.46]} at={[-0.78, 0, 0]} color={ink} />
          <group position={[-0.78, 0, 0.2]} rotation={[0, -0.42, 0]}>
            <Slab size={[1.56, 2.06, 0.07]} at={[0.78, 0, 0]} color={deep} />
            <mesh position={[0.78, 0, 0.037]}>
              <planeGeometry args={[1.5, 2]} />
              <meshToonMaterial map={art} />
            </mesh>
          </group>
          <Slab size={[0.16, 0.7, 0.02]} at={[0.36, -0.98, 0.08]} color={warm} round={0.01} />
        </group>
      );
    case "slides":
      return (
        <group position={[0, 0.96, 0]}>
          {[3, 2, 1].map((i) => (
            <Slab
              key={i}
              size={[2.4, 1.62, 0.09]}
              at={[i * 0.17, i * 0.13, -i * 0.26]}
              turn={[0, 0, -i * 0.075]}
              color={[warm, mid, deep][i - 1]!}
            />
          ))}
          <Slab size={[2.4, 1.62, 0.1]} color={ink} />
          <Print map={art} size={[2.28, 1.5]} at={[0, 0, 0.0515]} />
        </group>
      );
  }
}

/** One fold of the poster: a plane that shows only its own strip of the picture. */
function PanelGeometry({ index, count, width, height }: { index: number; count: number; width: number; height: number }) {
  const uvs = useMemo(() => {
    const [a, b] = [index / count, (index + 1) / count];
    return new Float32Array([a, 1, b, 1, a, 0, b, 0]);
  }, [index, count]);
  return (
    <planeGeometry args={[width, height]}>
      <bufferAttribute attach="attributes-uv" args={[uvs, 2]} />
    </planeGeometry>
  );
}
