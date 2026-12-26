"use client";

import React, { Component, ReactNode, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import PerfumeBottle3D from "./PerfumeBottle3D";
import { FragranceSpec } from "@/data/fragrances";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PerfumeSceneProps {
  fragrance: FragranceSpec;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  scale?: number;
  autoRotateSpeed?: number;
  scrollProgress?: number;
  interactive?: boolean;
  showSparkles?: boolean;
  showHotspots?: boolean;
  activeHotspot?: string | null;
  onSelectHotspot?: (id: string | null) => void;
  floatIntensity?: number;
  capLift?: number;
}

export default function PerfumeScene({
  fragrance,
  className = "h-full w-full",
  cameraPosition = [0, 0.25, 5.2],
  fov = 34,
  scale = 1,
  autoRotateSpeed = 0.24,
  scrollProgress,
  interactive = true,
  showSparkles = true,
  showHotspots = false,
  activeHotspot = null,
  onSelectHotspot,
  floatIntensity = 1,
  capLift = 0,
}: PerfumeSceneProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fallback = (
    <div className="flex h-full w-full items-center justify-center bg-[#050505]">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-24 w-16 rounded-lg border border-[#c9a96e]/30 bg-gradient-to-b from-[#1a1611] to-[#080706]" />
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#c9a96e]/70">
          {fragrance.name}
        </p>
      </div>
    </div>
  );

  if (!mounted) return fallback;

  return (
    <div className={className}>
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: cameraPosition, fov }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={null}>
            {/* Ambient & architectural studio key/rim lighting */}
            <ambientLight intensity={0.28} color="#f4ece0" />
            <directionalLight
              position={[4.5, 6, 5]}
              intensity={2.2}
              color="#fff6e6"
              castShadow
            />
            <directionalLight
              position={[-5, 2.5, -3.5]}
              intensity={1.6}
              color="#c9a96e"
            />
            <pointLight
              position={[0, -2.5, 2.5]}
              intensity={1.1}
              color={fragrance.accentColor}
              distance={8}
            />

            {/* Custom studio softbox reflections */}
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={3.2}
                color="#fff9ee"
                scale={[6, 12, 1]}
                position={[5, 2, 4]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#c9a96e"
                scale={[4, 12, 1]}
                position={[-5, 1, 2]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#f4f1ea"
                scale={6}
                position={[0, 6, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.4}
                color="#a8adb5"
                scale={[10, 3, 1]}
                position={[0, -4, -3]}
                target={[0, 0, 0]}
              />
            </Environment>

            <PerfumeBottle3D
              fragrance={fragrance}
              scale={scale}
              autoRotateSpeed={autoRotateSpeed}
              scrollProgress={scrollProgress}
              showHotspots={showHotspots}
              activeHotspot={activeHotspot}
              onSelectHotspot={onSelectHotspot}
              floatIntensity={floatIntensity}
              capLift={capLift}
            />

            {showSparkles && (
              <Sparkles
                count={42}
                scale={[5.5, 4.5, 4]}
                size={1.6}
                speed={0.28}
                opacity={0.36}
                color="#e2c896"
              />
            )}

            <ContactShadows
              position={[0, -1.35, 0]}
              opacity={0.42}
              scale={7}
              blur={2.8}
              far={3.5}
              color="#000000"
            />

            {interactive && (
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                minPolarAngle={Math.PI / 2.6}
                maxPolarAngle={Math.PI / 1.7}
                dampingFactor={0.05}
                enableDamping
              />
            )}
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
