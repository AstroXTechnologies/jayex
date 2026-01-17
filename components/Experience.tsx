'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

function GoldDust() {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
  });

  return (
    <group ref={meshRef}>
      {/* Golden particles */}
      <Sparkles 
        count={200} 
        scale={12} 
        size={4} 
        speed={0.4} 
        opacity={0.8} 
        color="#D4AF37" 
      />
      {/* White accent particles */}
      <Sparkles 
        count={100} 
        scale={10} 
        size={2} 
        speed={0.2} 
        opacity={0.5} 
        color="#ffffff" 
      />
    </group>
  );
}

export default function Experience() {
  return (
    <div className="absolute inset-0 z-0 h-screen w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true }}>
        <fog attach="fog" args={['#050505', 5, 15]} />
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <GoldDust />
        </Float>
      </Canvas>
    </div>
  );
}