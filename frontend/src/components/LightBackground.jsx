import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

const AnimatedLights = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} color="#38bdf8" />
      <directionalLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
      
      {/* Distorted glowing sphere 1 (Blue) */}
      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <Sphere args={[2, 64, 64]} position={[4, 0, -5]}>
          <MeshDistortMaterial 
            color="#0ea5e9" 
            emissive="#0284c7"
            emissiveIntensity={0.5}
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.9} 
            roughness={0.1}
            distort={0.4}
            speed={2}
            wireframe={true}
          />
        </Sphere>
      </Float>

      {/* Distorted glowing sphere 2 (Green) */}
      <Float speed={3} rotationIntensity={1} floatIntensity={3}>
        <Sphere args={[1.5, 64, 64]} position={[-4, 1, -8]}>
          <MeshDistortMaterial 
            color="#10b981" 
            emissive="#059669"
            emissiveIntensity={0.5}
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.9} 
            roughness={0.1}
            distort={0.5}
            speed={3}
            wireframe={true}
          />
        </Sphere>
      </Float>

      {/* Floating particles/lights */}
      <Sparkles count={200} scale={20} size={5} speed={0.4} opacity={0.6} color="#38bdf8" />
      <Sparkles count={200} scale={20} size={5} speed={0.4} opacity={0.6} color="#10b981" />
    </>
  );
};

const LightBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <AnimatedLights />
      </Canvas>
    </div>
  );
};

export default LightBackground;
