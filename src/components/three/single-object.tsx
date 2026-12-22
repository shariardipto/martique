"use client";

import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import type { ObjectProps } from "./single-object-scene";

const SingleObjectScene = dynamic(() => import("./single-object-scene"), { ssr: false });

/** One object that follows the pointer. Used on small moments like the 404 page. Nothing loads while it is hidden or far away. */
export function SingleObject({ className, ...props }: ObjectProps) {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { once: true, margin: "200px 0px" });
  return (
    <div ref={box} className={className}>
      {near && <SingleObjectScene {...props} className="size-full" />}
    </div>
  );
}
