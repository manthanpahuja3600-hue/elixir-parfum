"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { INGREDIENT_NOTES, IngredientNote } from "@/data/fragrances";

function IngredientMesh({
  note,
  isSelected,
  onSelect,
}: {
  note: IngredientNote;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (isSelected ? 0.85 : 0.28);
    ref.current.rotation.x += delta * 0.1;
    const targetScale = isSelected ? 1.38 : hovered ? 1.18 : 1;
    ref.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 7)
    );
  });

  const matProps = {
    color: note.color,
    emissive: new THREE.Color(note.emissive),
    emissiveIntensity: isSelected ? 0.65 : hovered ? 0.45 : 0.25,
    roughness: note.shape === "crystal" ? 0.08 : 0.36,
    metalness: note.shape === "crystal" ? 0.15 : 0.25,
    clearcoat: note.shape === "crystal" || note.shape === "sphere" ? 0.9 : 0.3,
    transmission: note.shape === "crystal" ? 0.55 : 0,
    thickness: note.shape === "crystal" ? 0.9 : 0,
    ior: 1.5,
  };

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.55}>
      <mesh
        ref={ref}
        position={note.position}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(note.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        castShadow
      >
        {note.shape === "sphere" && <icosahedronGeometry args={[0.42, 4]} />}
        {note.shape === "petal" && <torusKnotGeometry args={[0.26, 0.09, 64, 16]} />}
        {note.shape === "pod" && <capsuleGeometry args={[0.16, 0.56, 12, 24]} />}
        {note.shape === "wood" && <dodecahedronGeometry args={[0.42, 1]} />}
        {note.shape === "torus" && <torusGeometry args={[0.32, 0.12, 24, 64]} />}
        {note.shape === "crystal" && <octahedronGeometry args={[0.46, 0]} />}
        <meshPhysicalMaterial {...matProps} />
      </mesh>
    </Float>
  );
}

function OrbitalRing({ radius, speed }: { radius: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.2, 0.25, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 128]} />
      <meshStandardMaterial color="#c9a96e" opacity={0.28} transparent metalness={0.9} roughness={0.25} />
    </mesh>
  );
}

export default function NotesScene({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-[420px] w-full bg-[#050505]" />;
  }

  return (
    <div className="h-[420px] w-full md:h-[520px]">
      <Canvas camera={{ position: [0, 0.2, 6.2], fov: 40 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.32} />
          <directionalLight position={[5, 5, 4]} intensity={2} color="#fff6e6" />
          <directionalLight position={[-5, -2, -3]} intensity={1.1} color="#c9a96e" />
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={3} color="#fff8eb" scale={[8, 8, 1]} position={[4, 4, 4]} />
            <Lightformer form="rect" intensity={2.4} color="#c9a96e" scale={[6, 6, 1]} position={[-4, 1, 2]} />
          </Environment>

          <OrbitalRing radius={2.6} speed={0.04} />
          <OrbitalRing radius={3.1} speed={-0.03} />

          {INGREDIENT_NOTES.map((note) => (
            <IngredientMesh
              key={note.id}
              note={note}
              isSelected={note.id === selectedId}
              onSelect={onSelect}
            />
          ))}

          <Sparkles count={60} scale={[8, 4.5, 4]} size={1.5} speed={0.22} opacity={0.38} color="#c9a96e" />
        </Suspense>
      </Canvas>
    </div>
  );
}
