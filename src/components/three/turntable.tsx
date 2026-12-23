"use client";

import { invalidate, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CanvasTexture, Color, Fog, MathUtils, type Group, type MeshBasicMaterial, type PerspectiveCamera } from "three";
import type { AssetType } from "@/lib/catalog";
import { tone } from "@/theme/color";
import { AssetObject } from "./objects";
import { Scene } from "./scene";

const RADIUS = 4.3;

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

const settled = (a: Color, b: Color) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) < 0.004;

type Drag = React.RefObject<{ active: boolean; startX: number; offset: number; moved: boolean }>;

function Wheel({ items, index, onIndex, onOpen, still, drag, calm }: Omit<TurntableProps, "className" | "onReady"> & { drag: Drag; calm: boolean }) {
  const step = (Math.PI * 2) / items.length;
  const wheel = useRef<Group>(null);
  const objects = useRef<(Group | null)[]>([]);
  const disc = useRef<MeshBasicMaterial>(null);
  const turn = useRef(index);
  const target = useRef(index);
  const shadow = useMemo(() => softShadow(), []);
  const fog = useMemo(() => new Fog("#ffffff", 12.5, 24), []);
  useEffect(() => () => shadow.dispose(), [shadow]);

  useEffect(() => {
    // Turn the short way round.
    const count = items.length;
    const gap = (((index - target.current) % count) + count * 1.5) % count;
    target.current += gap - count / 2;
    invalidate();
  }, [index, items.length]);

  const colors = useMemo(
    () =>
      items.map(({ hue }) => ({ stage: new Color(tone(0.275, 0.026, hue)), disc: new Color(tone(0.74, 0.14, hue)) })),
    [items],
  );

  useFrame(({ clock, pointer }, delta) => {
    const float = calm ? 0 : 1;
    const dt = Math.min(delta, 0.05);
    const aim = target.current + drag.current.offset;
    turn.current = still ? aim : MathUtils.damp(turn.current, aim, drag.current.active ? 14 : 4.2, dt);
    if (wheel.current) {
      wheel.current.rotation.y = -turn.current * step;
    }
    fog.color.lerp(colors[index]!.stage, 1 - Math.exp(-5 * dt));
    disc.current?.color.lerp(colors[index]!.disc, 1 - Math.exp(-5 * dt));

    objects.current.forEach((object, i) => {
      if (!object) return;
      const front = Math.max(0, Math.cos((i - turn.current) * step)) ** 3;
      object.scale.setScalar(0.82 + front * 0.3);
      if (still) return;
      object.position.y = 0.06 + front * (0.12 + Math.sin(clock.elapsedTime * 1.3 + i) * 0.045 * float);
      object.rotation.y = front * float * (pointer.x * 0.4 + Math.sin(clock.elapsedTime * 0.5) * 0.08);
      object.rotation.x = front * float * -pointer.y * 0.12;
    });
    // Keep drawing until the shelf and its colours have settled.
    if (calm && (Math.abs(turn.current - aim) > 0.001 || !settled(fog.color, colors[index]!.stage))) invalidate();
  });

  const pick = (event: ThreeEvent<MouseEvent>, i: number) => {
    event.stopPropagation();
    if (drag.current.moved) return;
    if (i === index) onOpen(items[i]!);
    else onIndex(i);
  };

  return (
    <>
      <primitive object={fog} attach="fog" />
      <group ref={wheel}>
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[5.9, 6.05, 0.26, 96]} />
          <meshBasicMaterial ref={disc} color={tone(0.74, 0.14, items[0]!.hue)} />
        </mesh>
        {items.map((item, i) => {
          const angle = i * step;
          return (
            <group
              key={item.slug}
              position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
              rotation={[0, angle, 0]}
            >
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.1]}>
                <planeGeometry args={[3.7, 2.1]} />
                <meshBasicMaterial map={shadow} transparent depthWrite={false} opacity={0.42} />
              </mesh>
              <group
                ref={(node) => {
                  objects.current[i] = node;
                }}
                onClick={(event) => pick(event, i)}
                onPointerOver={() => {
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "";
                }}
              >
                <AssetObject kind={item.object} hue={item.hue} />
              </group>
            </group>
          );
        })}
      </group>
    </>
  );
}

function softShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 62);
  gradient.addColorStop(0, "rgba(10,20,30,0.9)");
  gradient.addColorStop(0.5, "rgba(10,20,30,0.38)");
  gradient.addColorStop(1, "rgba(10,20,30,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}
