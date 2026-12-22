"use client";

import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { MathUtils, type Group } from "three";
import type { ObjectKind } from "@/lib/catalog";
import { AssetObject } from "./objects";
import { Scene } from "./scene";

interface ObjectProps {
  kind: ObjectKind;
  hue: number;
  className?: string;
}

function Turning({ kind, hue }: ObjectProps) {
  const group = useRef<Group>(null);
  const still = useReducedMotion();
  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || still) return;
    const time = clock.elapsedTime;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, pointer.x * 0.8 + Math.sin(time * 0.6) * 0.25, 4, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -pointer.y * 0.25, 4, delta);
    group.current.position.y = Math.sin(time * 1.2) * 0.07;
  });
  return (
    <group ref={group}>
      <AssetObject kind={kind} hue={hue} />
    </group>
  );
}

function SingleObjectScene(props: ObjectProps) {
  return (
    <Scene camera={{ position: [0, 1.5, 6.2], fov: 30 }} lookAt={[0, 1.05, 0]} className={props.className}>
      <Turning {...props} />
    </Scene>
  );
}

/** One object that follows the pointer. Used on small moments like the 404 page. */
export const SingleObject = dynamic(() => Promise.resolve(SingleObjectScene), { ssr: false });
