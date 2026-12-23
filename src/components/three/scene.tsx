"use client";

import { Canvas } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

class Fallback extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface SceneProps {
  camera: { position: [number, number, number]; fov: number };
  lookAt?: [number, number, number];
  className?: string;
  fallback?: ReactNode;
  /** Draw only when something asks for it, instead of on every frame. Saves battery on phones. */
  calm?: boolean;
  children: ReactNode;
}

/** The one WebGL canvas of a page. Stops drawing when it is off screen. */
export function Scene({ camera, lookAt = [0, 1, 0], className, fallback = null, calm = false, children }: SceneProps) {
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting), { rootMargin: "80px" });
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className={className} aria-hidden>
      <Fallback fallback={fallback}>
        <Canvas
          // Colours exactly as chosen, so the stage matches the page behind it.
          flat
          frameloop={!visible ? "never" : calm ? "demand" : "always"}
          dpr={[1, 1.75]}
          camera={camera}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          onCreated={({ camera: view }) => view.lookAt(...lookAt)}
          fallback={fallback}
        >
          <ambientLight intensity={2.05} />
          <directionalLight position={[2.5, 6, 9]} intensity={1.15} />
          {children}
        </Canvas>
      </Fallback>
    </div>
  );
}
