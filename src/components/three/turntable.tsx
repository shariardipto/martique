"use client";

import { invalidate, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BackSide, Color, MathUtils, type Group, type Mesh, type MeshBasicMaterial, type PerspectiveCamera } from "three";
import type { AssetType } from "@/lib/catalog";
import { paints } from "./art";
import { AssetObject } from "./objects";
import { Scene } from "./scene";
import { LINE } from "./shapes";

interface TurntableProps {
  items: AssetType[];
  /** Which object faces the visitor. */
  index: number;
  onIndex: (index: number) => void;
  onOpen: (item: AssetType) => void;
  still: boolean;
  /** Called once the first picture is on the screen. */
  onReady?: () => void;
  className?: string;
}

/** The display case: drag it, or pick an object, and it turns to the front. */
export default function Turntable({ className, ...props }: TurntableProps) {
  const drag = useRef({ active: false, startX: 0, offset: 0, moved: false });
  const { items, index, onIndex, onReady } = props;
  // This component only ever runs in the browser, so the screen can be measured right away.
  const [calm] = useState(() => matchMedia("(max-width: 1023px)").matches);

  const release = () => {
    const { active, offset } = drag.current;
    if (!active) return;
    drag.current.active = false;
    drag.current.offset = 0;
    invalidate();
    const steps = Math.round(offset) || (Math.abs(offset) > 0.18 ? Math.sign(offset) : 0);
    if (steps) onIndex((((index + steps) % items.length) + items.length) % items.length);
  };

  return (
    <div
      className={className}
      style={{ touchAction: "pan-y", cursor: "grab" }}
      onPointerDown={(event) => {
        drag.current = { active: true, startX: event.clientX, offset: 0, moved: false };
      }}
      onPointerMove={(event) => {
        if (!drag.current.active) return;
        const distance = event.clientX - drag.current.startX;
        if (Math.abs(distance) > 6) drag.current.moved = true;
        drag.current.offset = -distance / 260;
        invalidate();
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
    >
      <Scene camera={{ position: [0, 2.9, 13.6], fov: 31 }} lookAt={[0, 0.95, 0]} className="size-full" calm={calm}>
        <Framing />
        <Wheel {...props} drag={drag} calm={calm} />
        <FirstFrame onReady={onReady} />
      </Scene>
    </div>
  );
}

function FirstFrame({ onReady }: { onReady?: () => void }) {
  const drawn = useRef(false);
  useFrame(() => {
    if (drawn.current) return;
    drawn.current = true;
    // This frame is about to be drawn, so the next one is a safe moment.
    requestAnimationFrame(() => onReady?.());
  });
  return null;
}

/** On wide screens the camera steps back a little, so the neighbours are in the picture too. */
function Framing() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const view = camera as PerspectiveCamera;
    const { width, height } = size;
    if (width >= 1024) view.setViewOffset(width, height, 0, -height * 0.03, width, height);
    else view.clearViewOffset();
  }, [camera, size]);
  return null;
}

type Drag = React.RefObject<{ active: boolean; startX: number; offset: number; moved: boolean }>;

/** The stage is a round floor with a dark line, a little wider than it is deep. */
const RADIUS = 7.2;
const DEEP = 0.8;

/** Where a thing stands when it is `away` places from the front. Three are on the stage, the others wait behind it. */
function place(away: number, wide: number) {
  const side = Math.sign(away);
  const far = Math.abs(away);
  const angle = far < 1 ? far * 0.72 : 0.72 + (far - 1) * 0.97;
  return {
    x: side * Math.sin(angle) * wide,
    z: Math.cos(angle) * 3.3 - 0.2,
    size: far < 1 ? MathUtils.lerp(1.42, 0.92, far) : Math.max(0, 0.92 * (1 - (far - 1) / 0.75)),
    turn: side * Math.min(far, 2) * 0.16,
  };
}

function Wheel({ items, index, onIndex, onOpen, still, drag, calm }: Omit<TurntableProps, "className" | "onReady"> & { drag: Drag; calm: boolean }) {
  const count = items.length;
  const spots = useRef<(Group | null)[]>([]);
  const things = useRef<(Group | null)[]>([]);
  const shadows = useRef<(Mesh | null)[]>([]);
  /** The floor of the stage and its side. */
  const floor = useRef<(MeshBasicMaterial | null)[]>([]);
  const turn = useRef(index);
  const target = useRef(index);

  // The three on the stage come first. The others are made a moment later, so the page never stops for long.
  const [first] = useState(index);
  const [all, setAll] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setAll(true), 900);
    return () => clearTimeout(timer);
  }, []);
  const early = (i: number) => [0, 1, count - 1].includes((i - first + count) % count);

  useEffect(() => {
    // Turn the short way round.
    const gap = (((index - target.current) % count) + count * 1.5) % count;
    target.current += gap - count / 2;
    invalidate();
  }, [index, count]);

  const colors = useMemo(
    () => items.map(({ hue }) => [new Color(paints(hue).main), new Color(paints(hue).dark)]),
    [items],
  );

  useFrame(({ clock, pointer, size: screen }, delta) => {
    const wide = screen.width < 700 ? 5.2 : 7.4;
    const dt = Math.min(delta, 0.05);
    const time = clock.elapsedTime;
    const aim = target.current + drag.current.offset;
    turn.current = still ? aim : MathUtils.damp(turn.current, aim, drag.current.active ? 14 : 4.6, dt);
    // Everything hops a little on its way to the next place.
    const hop = still ? 0 : Math.abs(Math.sin(turn.current * Math.PI)) * 0.3;

    spots.current.forEach((spot, i) => {
      const thing = things.current[i];
      if (!spot || !thing) return;
      const away = ((((i - turn.current) % count) + count * 1.5) % count) - count / 2;
      const { x, z, size, turn: yaw } = place(away, wide);
      const front = Math.max(0, 1 - Math.abs(away));
      const alive = calm || still ? 0 : front;
      spot.visible = size > 0.02;
      spot.position.set(x, 0, z);
      spot.scale.setScalar(Math.max(0.001, size));
      thing.position.y = 0.05 + hop + alive * (0.06 + Math.sin(time * 1.5) * 0.05);
      thing.rotation.set(alive * -pointer.y * 0.1, yaw + alive * (pointer.x * 0.32 + Math.sin(time * 0.6) * 0.07), 0);
      shadows.current[i]?.scale.set(1.42 - thing.position.y * 0.5, 0.52 - thing.position.y * 0.18, 1);
    });

    const ease = still ? 1 : 1 - Math.exp(-5 * dt);
    let moving = Math.abs(turn.current - aim) > 0.001;
    floor.current.forEach((material, i) => {
      if (!material) return;
      const { color } = material;
      const next = colors[index]![i]!;
      color.lerp(next, ease);
      moving ||= Math.abs(color.r - next.r) + Math.abs(color.g - next.g) + Math.abs(color.b - next.b) > 0.004;
    });
    // Keep drawing until the shelf and its colours have settled.
    if (calm && moving) invalidate();
  });

  const pick = (event: ThreeEvent<MouseEvent>, i: number) => {
    event.stopPropagation();
    if (drag.current.moved) return;
    if (i === index) onOpen(items[i]!);
    else onIndex(i);
  };

  return (
    <>
      <group scale={[1, 1, DEEP]}>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[RADIUS + 0.09, RADIUS + 0.09, 0.96, 180]} />
          <meshBasicMaterial color={LINE} side={BackSide} />
        </mesh>
        <mesh position={[0, -0.41, 0]}>
          <cylinderGeometry args={[RADIUS, RADIUS, 0.8, 180, 1, true]} />
          <meshBasicMaterial ref={(node) => void (floor.current[1] = node)} color={colors[index]![1]} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 0]}>
          <circleGeometry args={[RADIUS, 180]} />
          <meshBasicMaterial color={LINE} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[RADIUS - 0.07, 180]} />
          <meshBasicMaterial ref={(node) => void (floor.current[0] = node)} color={colors[index]![0]} />
        </mesh>
      </group>
      {items.map((item, i) => (
        <group
          key={item.slug}
          ref={(node) => {
            spots.current[i] = node;
          }}
        >
          <mesh
            ref={(node) => {
              shadows.current[i] = node;
            }}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.012, 0.12]}
          >
            <circleGeometry args={[1, 48]} />
            <meshBasicMaterial color={LINE} transparent opacity={0.24} depthWrite={false} />
          </mesh>
          <group
            ref={(node) => {
              things.current[i] = node;
            }}
            onClick={(event) => pick(event, i)}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "";
            }}
          >
            {(all || early(i)) && <AssetObject kind={item.object} hue={item.hue} />}
          </group>
        </group>
      ))}
    </>
  );
}
