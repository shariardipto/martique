"use client";

import { Environment, Lightformer } from "@react-three/drei";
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
          <ambientLight intensity={0.95} />
          <directionalLight position={[4, 8, 6]} intensity={1.5} />
          {/* Studio lights drawn in code, so there is no environment photo to download. */}
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2.4} position={[0, 6, 4]} scale={[10, 3, 1]} />
            <Lightformer form="rect" intensity={1.3} position={[-7, 2, 3]} rotation-y={Math.PI / 2.6} scale={[6, 5, 1]} />
            <Lightformer form="rect" intensity={1} position={[7, 1, 2]} rotation-y={-Math.PI / 2.6} scale={[5, 5, 1]} />
          </Environment>
          {children}
        </Canvas>
      </Fallback>
    </div>
  );
}
