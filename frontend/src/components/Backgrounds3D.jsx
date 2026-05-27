import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Float, Sphere, MeshDistortMaterial, Stars, Torus, Box, Octahedron, Icosahedron, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

// --- Hero Background (Highly Attractive Stars) ---
const HeroScene = () => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if(groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 10]} intensity={0.4} color="#38bdf8" />
      
      {/* Dense magical star fields with different colors - reduced count */}
      <Stars radius={50} depth={50} count={300} factor={3} saturation={1} fade speed={0.5} color="#ffffff" />
      <Stars radius={80} depth={30} count={200} factor={4} saturation={1} fade speed={1} color="#38bdf8" />
      <Stars radius={100} depth={20} count={100} factor={4} saturation={1} fade speed={0.5} color="#10b981" />
      
      {/* Dynamic drifting light orbs - reduced count */}
      <Sparkles count={20} scale={60} size={3} speed={0.2} opacity={0.4} color="#38bdf8" position={[0, 0, -10]} />
      <Sparkles count={20} scale={60} size={3} speed={0.2} opacity={0.4} color="#10b981" position={[0, 0, -10]} />
    </group>
  );
};
export const HeroBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <HeroScene />
    </Canvas>
  </div>
);

// --- About Background (Floating Geometries) ---
const AboutScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[-4, 2, -10]}>
        <Octahedron args={[1.5]}>
          <meshStandardMaterial color="#10b981" emissive="#059669" wireframe />
        </Octahedron>
      </Float>
      
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[5, -2, -12]}>
        <Box args={[2, 2, 2]}>
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" wireframe />
        </Box>
      </Float>
      
      <Float speed={2.5} rotationIntensity={1} floatIntensity={3} position={[0, -4, -8]}>
        <Icosahedron args={[1]}>
          <MeshWobbleMaterial factor={1} speed={2} color="#0ea5e9" wireframe />
        </Icosahedron>
      </Float>
      
      <Sparkles count={150} scale={20} size={3} speed={0.2} opacity={0.4} color="#10b981" />
    </>
  );
};
export const AboutBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <AboutScene />
    </Canvas>
  </div>
);

// --- Skills Background (Constellation / Tech Nodes) ---
const SkillsScene = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1.5} />
      <Sparkles count={250} scale={[40, 20, 20]} size={6} speed={0.6} opacity={0.6} color="#38bdf8" position={[0,0,-15]} />
      <Sparkles count={250} scale={[40, 20, 20]} size={6} speed={0.6} opacity={0.6} color="#10b981" position={[0,0,-15]} />
    </>
  );
};
export const SkillsBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <SkillsScene />
    </Canvas>
  </div>
);

// --- Projects Background (Moving Rings) ---
const ProjectsScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      
      <Float speed={1} rotationIntensity={1} floatIntensity={1} position={[0, 5, -20]}>
        <Torus args={[15, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={2} />
        </Torus>
      </Float>
      
      <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.5} position={[0, -5, -20]}>
        <Torus args={[12, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={2} />
        </Torus>
      </Float>
      
      <Sparkles count={200} scale={40} size={4} speed={0.4} opacity={0.4} color="#ffffff" />
    </>
  );
};
export const ProjectsBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ProjectsScene />
    </Canvas>
  </div>
);

// --- Contact Background (Liquid Spheres) ---
const ContactScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} color="#38bdf8" />
      <directionalLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
      
      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <Sphere args={[2, 64, 64]} position={[4, 0, -5]}>
          <MeshDistortMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.5} clearcoat={1} clearcoatRoughness={0.1} metalness={0.9} roughness={0.1} distort={0.4} speed={2} wireframe={true} />
        </Sphere>
      </Float>

      <Float speed={3} rotationIntensity={1} floatIntensity={3}>
        <Sphere args={[1.5, 64, 64]} position={[-4, 1, -8]}>
          <MeshDistortMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.5} clearcoat={1} clearcoatRoughness={0.1} metalness={0.9} roughness={0.1} distort={0.5} speed={3} wireframe={true} />
        </Sphere>
      </Float>

      <Sparkles count={200} scale={20} size={5} speed={0.4} opacity={0.6} color="#38bdf8" />
      <Sparkles count={200} scale={20} size={5} speed={0.4} opacity={0.6} color="#10b981" />
    </>
  );
};
export const ContactBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ContactScene />
    </Canvas>
  </div>
);

// --- Footer Background (Attractive Moving Grid & Data Wave) ---
const FooterScene = () => {
  const gridRef = useRef();
  
  useFrame((state) => {
    if(gridRef.current) {
      // Create an endless forward movement effect
      gridRef.current.position.z = (state.clock.elapsedTime * 1.5) % 5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 10, 5]} intensity={2} color="#38bdf8" />
      
      {/* Moving Cyber Grid Floor */}
      <group ref={gridRef}>
        <gridHelper args={[100, 40, '#10b981', '#0f172a']} position={[0, -2.5, -20]} />
        <gridHelper args={[100, 40, '#38bdf8', '#0f172a']} position={[0, -2.5, -20]} rotation={[0, 0, 0.01]} opacity={0.2} transparent />
      </group>

      {/* Magical rising light data streams */}
      <Sparkles count={150} scale={[60, 10, 30]} size={8} speed={1.5} opacity={0.6} color="#38bdf8" position={[0, -2, -10]} />
      <Sparkles count={150} scale={[60, 10, 30]} size={8} speed={1.5} opacity={0.6} color="#10b981" position={[0, -2, -10]} />
      
      {/* Central Glowing Core Orbiting */}
      <Float speed={2} rotationIntensity={2} floatIntensity={1.5} position={[0, 0, -15]}>
        <Torus args={[4, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={3} />
        </Torus>
      </Float>
    </>
  );
};
export const FooterBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-60 overflow-hidden">
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <FooterScene />
    </Canvas>
  </div>
);
