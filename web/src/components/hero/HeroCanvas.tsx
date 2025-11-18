"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Stars } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type PolyProps = {
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
};

function FloatingPoly({ position, color, scale, speed }: PolyProps) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime() * speed;
    mesh.current.rotation.x = t * 0.6;
    mesh.current.rotation.y = t * 0.45;
  });

  return (
    <Float speed={speed * 0.8} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.2}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

type ParticleCluster = {
  positions: Float32Array;
  colors: Float32Array;
};

function Particles() {
  const { positions, colors } = useMemo<ParticleCluster>(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();
    let seed = 42;
    const pseudoRandom = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (pseudoRandom() - 0.5) * 18;
      positions[i3 + 1] = (pseudoRandom() - 0.5) * 18;
      positions[i3 + 2] = (pseudoRandom() - 0.5) * 18;

      const hue = 195 + pseudoRandom() * 25;
      color.setHSL(hue / 360, 0.8, 0.6);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, colors };
  }, []);

  const points = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.getElapsedTime() * 0.08;
    points.current.rotation.x = t;
    points.current.rotation.y = t * 0.6;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.7}
      />
    </points>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 2]}
      className="absolute inset-0"
      camera={{ position: [0, 0, 8], fov: 42 }}
    >
      <color attach="background" args={["#050a1a"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#60a5fa" />
      <directionalLight position={[-5, -3, 5]} intensity={0.6} color="#38bdf8" />
      <Suspense fallback={<Html center>Loading…</Html>}>
        <Particles />
        <Stars radius={24} depth={40} count={8000} factor={3} fade speed={0.4} />
        <FloatingPoly
          position={[-2.2, 0.8, 0]}
          color="#38bdf8"
          scale={1.8}
          speed={0.6}
        />
        <FloatingPoly
          position={[2.2, -0.4, -1]}
          color="#a855f7"
          scale={1.4}
          speed={0.9}
        />
        <FloatingPoly
          position={[0.2, -1.6, 0.6]}
          color="#f97316"
          scale={1}
          speed={0.75}
        />
      </Suspense>
    </Canvas>
  );
}
