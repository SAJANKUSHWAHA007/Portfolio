'use client';
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function RotatingKnot() {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.35;
    meshRef.current.rotation.y = t * 0.28;
    const scale = 1 + Math.sin(t * 1.8) * 0.04;
    meshRef.current.scale.set(scale, scale, scale);

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.25 + Math.sin(t * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.15, 0.38, 180, 24]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color="#6366F1"
        roughness={0.08}
        metalness={0.85}
        emissive="#8B5CF6"
        emissiveIntensity={0.25}
        clearcoat={1}
        clearcoatRoughness={0.1}
        reflectivity={1}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function AccentOrb({ position, color, speed = 1 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * speed) * 0.15;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} />
    </mesh>
  );
}

export default function ContactScene() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '320px', position: 'relative' }}>
      <Canvas camera={{ position: [0, 0, 4.8], fov: 55 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#A5B4FC" />
        <directionalLight position={[-5, -2, 3]} intensity={0.6} color="#06B6D4" />
        <pointLight position={[-4, 2, 2]} intensity={1.2} color="#8B5CF6" />
        <pointLight position={[4, -3, -2]} intensity={0.8} color="#6366F1" />
        <spotLight position={[0, 5, 0]} intensity={0.5} angle={0.4} penumbra={1} color="#C4B5FD" />

        <AccentOrb position={[-2.2, 1.2, -1]} color="#06B6D4" speed={1.2} />
        <AccentOrb position={[2, -0.8, 0.5]} color="#8B5CF6" speed={0.9} />
        <AccentOrb position={[1.5, 1.5, -0.5]} color="#6366F1" speed={1.5} />

        <Float speed={2} rotationIntensity={1.2} floatIntensity={1.8}>
          <RotatingKnot />
        </Float>
      </Canvas>
    </div>
  );
}
