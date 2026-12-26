"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { BOTTLE_HOTSPOTS, FragranceSpec } from "@/data/fragrances";

interface PerfumeBottle3DProps {
  fragrance: FragranceSpec;
  scale?: number;
  autoRotateSpeed?: number;
  scrollProgress?: number; // 0..1 optional scroll-driven animation
  showHotspots?: boolean;
  activeHotspot?: string | null;
  onSelectHotspot?: (id: string | null) => void;
  floatIntensity?: number;
  capLift?: number; // 0..1 optional exploded cap lift
}

function createLabelTexture(fragrance: FragranceSpec) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const isDark = fragrance.labelTone === "dark";
  // Background
  ctx.fillStyle = isDark ? "#0d0c0b" : "#f4f1ea";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper grain
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const alpha = Math.random() * 0.035;
    ctx.fillStyle = isDark ? `rgba(255,248,230,${alpha})` : `rgba(20,16,12,${alpha})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Outer & inner hairline borders
  const borderColor = isDark ? "#c9a96e" : "#8c7244";
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
  ctx.lineWidth = 1;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  // Top monogram mark
  ctx.textAlign = "center";
  ctx.fillStyle = borderColor;
  ctx.font = "400 22px Georgia, serif";
  ctx.fillText("É  L  I  X  I  R", canvas.width / 2, 118);

  // Fine divider
  ctx.beginPath();
  ctx.moveTo(196, 146);
  ctx.lineTo(316, 146);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Fragrance Name
  ctx.fillStyle = isDark ? "#f4f1ea" : "#12100e";
  const fontSize = fragrance.name.length > 6 ? 50 : 68;
  ctx.font = `400 ${fontSize}px Georgia, serif`;
  ctx.fillText(fragrance.name, canvas.width / 2, 290);

  // Subtitle
  ctx.fillStyle = borderColor;
  ctx.font = "400 20px Arial, sans-serif";
  ctx.fillText("EXTRAIT DE PARFUM", canvas.width / 2, 344);

  // Decorative diamond
  ctx.save();
  ctx.translate(canvas.width / 2, 410);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = borderColor;
  ctx.fillRect(-5, -5, 10, 10);
  ctx.restore();

  // Origin & Volume
  ctx.fillStyle = isDark ? "rgba(244,241,234,0.68)" : "rgba(18,16,14,0.68)";
  ctx.font = "400 18px Arial, sans-serif";
  ctx.fillText("PARIS  ·  GRASSE", canvas.width / 2, 500);
  ctx.font = "400 16px Arial, sans-serif";
  ctx.fillText("100 ML  ·  3.4 FL. OZ.", canvas.width / 2, 540);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function PerfumeBottle3D({
  fragrance,
  scale = 1,
  autoRotateSpeed = 0.22,
  scrollProgress,
  showHotspots = false,
  activeHotspot = null,
  onSelectHotspot,
  floatIntensity = 1,
  capLift = 0,
}: PerfumeBottle3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);

  const outerBodyGeo = useMemo(() => new RoundedBoxGeometry(1.56, 2.08, 0.78, 6, 0.14), []);
  const innerLiquidGeo = useMemo(() => new RoundedBoxGeometry(1.36, 1.56, 0.6, 4, 0.09), []);
  const baseSlabGeo = useMemo(() => new RoundedBoxGeometry(1.42, 0.24, 0.66, 4, 0.06), []);
  const capGeo = useMemo(() => new RoundedBoxGeometry(0.68, 0.76, 0.68, 5, 0.055), []);
  const labelGeo = useMemo(() => new THREE.PlaneGeometry(0.96, 1.2), []);
  const dipTubeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.92, 0),
      new THREE.Vector3(0.02, 0.18, 0),
      new THREE.Vector3(0.14, -0.52, -0.05),
      new THREE.Vector3(0.32, -0.78, -0.1),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.017, 10, false);
  }, []);

  const labelTexture = useMemo(() => createLabelTexture(fragrance), [fragrance]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      if (scrollProgress !== undefined) {
        const targetRotY = scrollProgress * Math.PI * 2.2 - 0.35 + Math.sin(t * 0.4) * 0.05;
        const targetRotX = Math.sin(scrollProgress * Math.PI) * 0.16;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetRotY,
          Math.min(1, delta * 5)
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetRotX,
          Math.min(1, delta * 5)
        );
      } else {
        groupRef.current.rotation.y += delta * autoRotateSpeed;
      }
      groupRef.current.position.y = Math.sin(t * 0.95) * 0.08 * floatIntensity;
    }

    if (capGroupRef.current) {
      const targetCapY = 1.48 + capLift * 0.68;
      capGroupRef.current.position.y = THREE.MathUtils.lerp(
        capGroupRef.current.position.y,
        targetCapY,
        Math.min(1, delta * 6)
      );
    }

    if (liquidRef.current) {
      liquidRef.current.rotation.z = Math.sin(t * 0.85) * 0.008;
    }
  });

  const goldMaterialProps = {
    color: fragrance.capColor,
    metalness: 0.94,
    roughness: 0.19,
    envMapIntensity: 1.5,
  };

  return (
    <group ref={groupRef} scale={scale} position={[0, -0.15, 0]}>
      {/* Outer sculpted optical crystal body */}
      <mesh geometry={outerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={fragrance.glassTint}
          transmission={0.9}
          opacity={1}
          transparent
          roughness={0.045}
          metalness={0.04}
          ior={1.52}
          thickness={1.15}
          attenuationColor={new THREE.Color(fragrance.glassTint)}
          attenuationDistance={2.8}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={1}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Thick weighted glass base refraction slab */}
      <mesh geometry={baseSlabGeo} position={[0, -0.84, 0]}>
        <meshPhysicalMaterial
          color="#dcd5c8"
          transmission={0.82}
          transparent
          roughness={0.08}
          ior={1.54}
          thickness={0.8}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* Inner liquid essence */}
      <mesh ref={liquidRef} geometry={innerLiquidGeo} position={[0, -0.02, 0]}>
        <meshPhysicalMaterial
          color={fragrance.liquidColor}
          transmission={0.62}
          transparent
          opacity={0.92}
          roughness={0.06}
          metalness={0.02}
          ior={1.36}
          thickness={1.0}
          attenuationColor={new THREE.Color(fragrance.liquidColor)}
          attenuationDistance={1.1}
          emissive={new THREE.Color(fragrance.liquidColor)}
          emissiveIntensity={0.22}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Subtle gold inner rim line at base */}
      <mesh position={[0, -0.97, 0]}>
        <boxGeometry args={[1.3, 0.018, 0.56]} />
        <meshStandardMaterial {...goldMaterialProps} roughness={0.24} />
      </mesh>

      {/* Curved internal dip tube */}
      <mesh geometry={dipTubeGeo}>
        <meshPhysicalMaterial
          color="#e8e4dc"
          transparent
          opacity={0.34}
          roughness={0.12}
          metalness={0.1}
        />
      </mesh>

      {/* Neck shoulder flange */}
      <mesh position={[0, 1.07, 0]}>
        <cylinderGeometry args={[0.31, 0.34, 0.1, 48]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>

      {/* Atomizer collar */}
      <mesh position={[0, 1.19, 0]}>
        <cylinderGeometry args={[0.23, 0.25, 0.2, 48]} />
        <meshStandardMaterial {...goldMaterialProps} roughness={0.15} />
      </mesh>

      {/* Spray nozzle tip */}
      <mesh position={[0, 1.24, 0.235]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 24]} />
        <meshStandardMaterial color="#1a1816" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* Removable / animated heavy magnetic cap */}
      <group ref={capGroupRef} position={[0, 1.48, 0]}>
        <mesh geometry={capGeo} castShadow>
          <meshStandardMaterial {...goldMaterialProps} roughness={0.17} />
        </mesh>
        {/* Fine engraved ring around lower cap */}
        <mesh position={[0, -0.26, 0]}>
          <boxGeometry args={[0.695, 0.025, 0.695]} />
          <meshStandardMaterial color="#211d18" metalness={0.85} roughness={0.28} />
        </mesh>
        {/* Subtle inset medallion on top */}
        <mesh position={[0, 0.382, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.14, 0.22, 48]} />
          <meshStandardMaterial color="#171410" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>

      {/* Embossed front label plate */}
      <mesh position={[0, -0.02, 0.412]} geometry={labelGeo}>
        <meshStandardMaterial
          map={labelTexture ?? undefined}
          roughness={fragrance.labelTone === "dark" ? 0.58 : 0.72}
          metalness={fragrance.labelTone === "dark" ? 0.28 : 0.08}
        />
      </mesh>
      {/* Thin gold plaque frame behind label */}
      <mesh position={[0, -0.02, 0.4]}>
        <boxGeometry args={[1.0, 1.24, 0.012]} />
        <meshStandardMaterial {...goldMaterialProps} roughness={0.26} />
      </mesh>

      {/* Back subtle glass embossing bar */}
      <mesh position={[0, -0.02, -0.402]}>
        <boxGeometry args={[0.88, 0.018, 0.01]} />
        <meshStandardMaterial {...goldMaterialProps} roughness={0.3} />
      </mesh>

      {/* Interactive 3D Hotspots */}
      {showHotspots &&
        BOTTLE_HOTSPOTS.map((spot) => {
          const isActive = activeHotspot === spot.id;
          return (
            <Html key={spot.id} position={spot.position} center distanceFactor={6.5}>
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onSelectHotspot?.(isActive ? null : spot.id)}
                  className={`group flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? "border-[#c9a96e] bg-[#c9a96e] text-[#050505] scale-110 shadow-[0_0_24px_rgba(201,169,110,0.7)]"
                      : "border-[#c9a96e]/70 bg-[#050505]/75 text-[#f4f1ea] backdrop-blur-md hover:border-[#c9a96e] hover:scale-110"
                  }`}
                  aria-label={spot.title}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {!isActive && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-[#c9a96e]/50 opacity-60" />
                  )}
                </button>
                {isActive && (
                  <div className="glass-panel mt-3 w-56 rounded-xl p-3.5 text-left shadow-2xl">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#c9a96e]">
                      Detail
                    </p>
                    <p className="mt-1 font-serif-display text-lg leading-tight text-[#f4f1ea]">
                      {spot.title}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#f4f1ea]/70">
                      {spot.detail}
                    </p>
                  </div>
                )}
              </div>
            </Html>
          );
        })}
    </group>
  );
}
