"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import { BackSide, MathUtils, type Group } from "three";
import { tone } from "@/theme/color";
import { AssetObject } from "./objects";
import { Scene } from "./scene";
import { LINE, Paint, Slab, Tube } from "./shapes";

/** How far along the stretch from `start` to `end` we are, from 0 to 1, with soft ends. */
const part = (progress: number, start: number, end: number) => MathUtils.smoothstep(progress, start, end);
const mix = MathUtils.lerp;

const ink = LINE;
const paper = "#fffaf0";
const yellow = "#ffd45e";
const cardboard = tone(0.83, 0.1, 62);
const cardboardDark = tone(0.72, 0.11, 58);
const green = tone(0.76, 0.15, 150);

function Lens() {
  return (
    <>
      <mesh>
        <torusGeometry args={[0.62, 0.1, 20, 64]} />
        <Paint color={yellow} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.62, 0.14, 20, 64]} />
        <meshBasicMaterial color={LINE} side={BackSide} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.57, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
      </mesh>
      <Tube size={[0.12, 0.14, 0.9]} at={[0.8, -0.8, 0]} turn={[0, 0, 0.785]} color={paper} />
    </>
  );
}

function PaymentCard() {
  return (
    <>
      <Slab size={[2.1, 1.32, 0.07]} color={tone(0.72, 0.13, 290)} round={0.14} />
      <Slab size={[2.1, 0.24, 0.02]} at={[0, 0.34, 0.034]} color={ink} round={0.005} line={0} />
      <Slab size={[0.36, 0.28, 0.03]} at={[-0.7, -0.06, 0.04]} color={yellow} />
      <Slab size={[1.1, 0.09, 0.02]} at={[-0.33, -0.42, 0.036]} color={paper} round={0.045} line={0} />
      <Slab size={[0.36, 0.09, 0.02]} at={[0.72, -0.42, 0.036]} color={paper} round={0.045} line={0} />
    </>
  );
}

function Confirmed() {
  return (
    <>
      <Tube size={[0.54, 0.54, 0.16]} turn={[Math.PI / 2, 0, 0]} color={green} />
      <Slab size={[0.14, 0.34, 0.06]} at={[-0.17, -0.08, 0.13]} turn={[0, 0, 0.78]} color={ink} line={0} />
      <Slab size={[0.14, 0.6, 0.06]} at={[0.1, 0.02, 0.13]} turn={[0, 0, -0.72]} color={ink} line={0} />
    </>
  );
}

const WIDTH = 2.7;
const HEIGHT = 1.55;
const DEPTH = 1.7;

function Box({ left, right }: { left: RefObject<Group | null>; right: RefObject<Group | null> }) {
  return (
    <group position={[0, HEIGHT / 2, 0]}>
      <Slab size={[WIDTH, HEIGHT, 0.08]} at={[0, 0, DEPTH / 2]} color={cardboard} round={0.02} />
      <Slab size={[WIDTH, HEIGHT, 0.08]} at={[0, 0, -DEPTH / 2]} color={cardboardDark} round={0.02} />
      <Slab size={[0.08, HEIGHT, DEPTH]} at={[-WIDTH / 2, 0, 0]} color={cardboardDark} round={0.02} />
      <Slab size={[0.08, HEIGHT, DEPTH]} at={[WIDTH / 2, 0, 0]} color={cardboardDark} round={0.02} />
      <Slab size={[WIDTH, 0.08, DEPTH]} at={[0, -HEIGHT / 2, 0]} color={cardboardDark} round={0.02} />
      <group ref={left} position={[-WIDTH / 2, HEIGHT / 2, 0]}>
        <Slab size={[WIDTH / 2, 0.06, DEPTH]} at={[WIDTH / 4, 0.03, 0]} color={cardboard} round={0.02} />
      </group>
      <group ref={right} position={[WIDTH / 2, HEIGHT / 2, 0]}>
        <Slab size={[WIDTH / 2, 0.06, DEPTH]} at={[-WIDTH / 4, 0.03, 0]} color={cardboard} round={0.02} />
      </group>
      {/* The download sign on the front */}
      <group position={[0, 0.04, DEPTH / 2 + 0.05]}>
        <Slab size={[0.13, 0.5, 0.04]} at={[0, 0.12, 0]} color={ink} line={0} />
        <Slab size={[0.13, 0.36, 0.04]} at={[-0.115, -0.07, 0]} turn={[0, 0, 0.78]} color={ink} line={0} />
        <Slab size={[0.13, 0.36, 0.04]} at={[0.115, -0.07, 0]} turn={[0, 0, -0.78]} color={ink} line={0} />
        <Slab size={[0.74, 0.12, 0.04]} at={[0, -0.36, 0]} color={ink} line={0} />
      </group>
    </group>
  );
}

function Play({ progress }: { progress: RefObject<number> }) {
  const now = useRef(0);
  const product = useRef<Group>(null);
  const sides = useRef<(Group | null)[]>([]);
  const lens = useRef<Group>(null);
  const card = useRef<Group>(null);
  const check = useRef<Group>(null);
  const box = useRef<Group>(null);
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    const p = (now.current = MathUtils.damp(now.current, progress.current, 7, Math.min(delta, 0.05)));
    const float = Math.sin(clock.elapsedTime * 1.4) * 0.05;

    // 1. Find it: the glass passes over the shelf and one product steps forward.
    const chosen = part(p, 0.1, 0.27);
    const paying = part(p, 0.36, 0.48) - part(p, 0.68, 0.78);
    const lifted = part(p, 0.72, 0.82);
    const packed = part(p, 0.83, 0.93);
    if (product.current) {
      const { position, rotation, scale } = product.current;
      position.set(mix(0, -1.05, paying), float + mix(0, 1.72, lifted) - packed * 1.57, mix(-0.9, 0.35, chosen) - lifted * 0.35);
      rotation.set(0, pointer.x * 0.25 + paying * 0.38 + packed * 1.4, 0);
      scale.setScalar(mix(0.78, 1, chosen) * mix(1, 0.42, packed));
    }
    sides.current.forEach((side, i) => {
      if (!side) return;
      const gone = part(p, 0.13, 0.26);
      side.position.set((i ? 1 : -1) * mix(2.45, 3.6, gone), -gone * 0.5 - float * 0.6, -1.5 - gone * 2);
      side.scale.setScalar(0.74 * (1 - gone));
      side.visible = gone < 0.9;
      side.rotation.y = (i ? -1 : 1) * 0.35;
    });
    if (lens.current) {
      const gone = part(p, 0.3, 0.42);
      lens.current.position.set(mix(-1.45, 0.75, part(p, 0, 0.17)) + gone * 5.5, 1.35 + Math.sin(p * 26) * 0.12 + gone * 1.2, 1.9);
      lens.current.rotation.z = -gone * 0.9 + float;
    }

    // 2. Pay once: the card taps, and the payment is confirmed.
    if (card.current) {
      const near = part(p, 0.37, 0.49);
      const tap = part(p, 0.5, 0.53) - part(p, 0.53, 0.58);
      const gone = part(p, 0.68, 0.77);
      card.current.position.set(mix(6.5, 1.75, near) - tap * 0.75 + gone * 5, 1.05 + float + gone * 1.6, 1.15);
      card.current.rotation.set(-0.12, -0.45 + tap * 0.3, mix(0.9, -0.14, near) - gone * 0.8);
    }
    if (check.current) {
      const shown = part(p, 0.54, 0.6) * (1 - part(p, 0.7, 0.75));
      check.current.scale.setScalar(Math.max(0.001, shown * (1 + Math.sin(Math.min(1, shown) * Math.PI) * 0.35)));
      check.current.position.set(0.32, 2.35 + float, 0.95);
      check.current.rotation.y = mix(-2.4, -0.15, shown);
    }

    // 3. Download it: the product drops into a box that closes by itself.
    if (box.current) {
      const up = part(p, 0.7, 0.82);
      const closed = part(p, 0.92, 0.985);
      box.current.position.y = mix(-7, -0.02, up) - Math.sin(closed * Math.PI) * 0.12;
      box.current.rotation.y = mix(0.7, -0.32, up) + pointer.x * 0.12;
      if (left.current) left.current.rotation.z = mix(2.2, 0, closed);
      if (right.current) right.current.rotation.z = -mix(2.2, 0, closed);
    }
  });

  return (
    <>
      <group ref={product}>
        <AssetObject kind="browser" hue={195} />
      </group>
      {(["book", "frame"] as const).map((kind, i) => (
        <group
          key={kind}
          ref={(node) => {
            sides.current[i] = node;
          }}
        >
          <AssetObject kind={kind} hue={i ? 300 : 20} />
        </group>
      ))}
      <group ref={lens}>
        <Lens />
      </group>
      <group ref={card} position={[9, 1, 1]}>
        <PaymentCard />
      </group>
      <group ref={check} scale={0.001}>
        <Confirmed />
      </group>
      <group ref={box} position={[0, -7, 0]}>
        <Box left={left} right={right} />
      </group>
    </>
  );
}

/** Finding, paying and downloading as one small play. `progress` runs from 0 to 1 while the visitor scrolls. */
export default function StoryScene({ progress, className }: { progress: RefObject<number>; className?: string }) {
  return (
    <Scene camera={{ position: [0, 2.5, 10.4], fov: 32 }} lookAt={[0, 1.15, 0]} className={className}>
      <Play progress={progress} />
    </Scene>
  );
}
