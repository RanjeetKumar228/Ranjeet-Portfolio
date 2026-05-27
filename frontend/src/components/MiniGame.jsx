import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Sphere, PerspectiveCamera, Environment, Trail, Text, Sparkles, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

const LANE_WIDTH = 2;
const TECH_WORDS = [
  "Spring Boot", "JDBC", "Ranjeet", "OOPs", "PHP", "SQL",
  "MongoDB", "ReactJS", "Java", "REST API", "Hibernate", "Backend Developer"
];

const SceneryWord = ({ word, side, speed, isGameOver, initialZ }) => {
  const groupRef = useRef();

  // Static starting values so they don't jump on re-renders, wrapped in useMemo
  const { startX, startY, scale } = React.useMemo(() => ({
    startX: (side === 'left' ? -1 : 1) * (Math.random() * 15 + 8),
    startY: Math.random() * 8 + 1,
    scale: Math.random() * 0.8 + 0.8
  }), [side]);

  useFrame(() => {
    if (isGameOver || !groupRef.current) return;

    groupRef.current.position.z += speed;

    // Wrap around
    if (groupRef.current.position.z > 10) {
      groupRef.current.position.z = -120;
      groupRef.current.position.x = (side === 'left' ? -1 : 1) * (Math.random() * 15 + 8);
      groupRef.current.position.y = Math.random() * 8 + 1;
    }
  });

  const isGreen = React.useMemo(() => Math.random() > 0.5, []);

  return (
    <group ref={groupRef} position={[startX, startY, initialZ]}>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Text
          fontSize={scale}
          color={isGreen ? '#10b981' : '#38bdf8'}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.06}
          outlineColor={isGreen ? '#059669' : '#0284c7'}
          fillOpacity={0.7}
        >
          {word}
        </Text>
      </Float>
    </group>
  );
};

const Car = ({ position, isGameOver }) => {
  const carRef = useRef();

  useFrame((state) => {
    if (!carRef.current || isGameOver) return;

    // Smoothly interpolate car to target position based on user input
    carRef.current.position.x = THREE.MathUtils.lerp(
      carRef.current.position.x,
      position,
      0.15
    );

    // Add subtle hover effect
    carRef.current.position.y = Math.sin(state.clock.elapsedTime * 5) * 0.1 + 0.3;

    // Subtle tilt when moving sideways
    carRef.current.rotation.z = THREE.MathUtils.lerp(
      carRef.current.rotation.z,
      (position - carRef.current.position.x) * -0.2,
      0.1
    );
  });

  return (
    <group ref={carRef} position={[0, 0.3, 3]}>
      <Trail width={0.5} length={5} color={new THREE.Color('#38bdf8')} attenuation={(t) => t * t}>
        <Box args={[0.8, 0.3, 1.5]} castShadow>
          <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.5} />
        </Box>
      </Trail>
      {/* Headlights */}
      <pointLight position={[0.3, 0.2, -0.8]} color="#38bdf8" intensity={2} distance={10} />
      <pointLight position={[-0.3, 0.2, -0.8]} color="#38bdf8" intensity={2} distance={10} />
    </group>
  );
};

const Obstacle = ({ position, speed, onCollide, type, isGameOver, targetLane }) => {
  const ref = useRef();
  const hasCollided = useRef(false);

  useFrame(() => {
    if (isGameOver || !ref.current || hasCollided.current) return;
    ref.current.position.z += speed;

    if (type === 'collectible') {
      ref.current.rotation.y += 0.05;
      ref.current.rotation.x += 0.02;
    } else {
      ref.current.rotation.z += 0.02;
    }

    // Check collision with car (assumed at z = 3)
    if (ref.current.position.z > 2.2 && ref.current.position.z < 3.8) {
      const carX = targetLane * LANE_WIDTH;
      // If the obstacle's X is close to the car's expected X
      if (Math.abs(ref.current.position.x - carX) < 1.2) {
        hasCollided.current = true;
        onCollide(type);
        // Move it out of view immediately to avoid multiple collisions
        ref.current.position.z = 100;
      }
    }
  });

  if (type === 'collectible') {
    return (
      <Sphere ref={ref} args={[0.3, 16, 16]} position={position} castShadow>
        <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={1} wireframe={true} />
      </Sphere>
    );
  }

  return (
    <Box ref={ref} args={[1, 1, 1]} position={position} castShadow>
      <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
    </Box>
  );
};

const CyberGrid = ({ speed, isGameOver }) => {
  const gridRef = useRef();

  useFrame((state, delta) => {
    if (isGameOver || !gridRef.current) return;
    gridRef.current.position.z = (gridRef.current.position.z + speed) % 2;
  });

  return (
    <group ref={gridRef}>
      <gridHelper args={[100, 50, '#38bdf8', '#0f172a']} position={[0, 0, 0]} />
      {/* Moving side neon lines */}
      <Box args={[0.2, 0.1, 100]} position={[-3, 0, 0]}>
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
      </Box>
      <Box args={[0.2, 0.1, 100]} position={[3, 0, 0]}>
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
      </Box>
    </group>
  );
};

const GameScene = ({ gameState, setGameState, targetLane, speed }) => {
  const [objects, setObjects] = useState([]);
  const lastSpawnTime = useRef(0);

  const sceneryItems = React.useMemo(() => {
    const items = [];
    for (let i = 0; i < 30; i++) {
      items.push({
        id: `scenery-${i}`,
        word: TECH_WORDS[i % TECH_WORDS.length],
        side: i % 2 === 0 ? 'left' : 'right',
        initialZ: -(Math.random() * 120)
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (gameState.status !== 'playing') return;

    // Spawning logic scales with speed so we don't overwhelm slow mode or underwhelm fast mode
    const spawnRate = speed === 0.3 ? 1.5 : (speed === 0.8 ? 0.6 : 1.0);

    if (state.clock.elapsedTime - lastSpawnTime.current > spawnRate) {
      const lane = Math.floor(Math.random() * 3) - 1; // -1, 0, 1
      const isCollectible = Math.random() > 0.6; // 40% chance of collectible

      const newObject = {
        id: Math.random(),
        lane: lane * LANE_WIDTH,
        zPos: -40, // Start further back
        type: isCollectible ? 'collectible' : 'obstacle',
      };

      setObjects(prev => [...prev, newObject].filter(obj => obj.zPos < 10)); // keep array clean
      lastSpawnTime.current = state.clock.elapsedTime;
    }
  });

  const handleCollision = (type) => {
    if (type === 'obstacle') {
      setGameState(prev => ({ ...prev, status: 'gameover' }));
    } else {
      setGameState(prev => ({ ...prev, score: prev.score + 10 }));
    }
  };

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 3, 8]} fov={50} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 10, 5]} intensity={1.5} castShadow />
      <Environment preset="night" />
      <fog attach="fog" args={['#020617', 5, 50]} />

      {/* Ranjeet Kumar Logo/Text in Background */}
      <Text
        position={[0, 8, -45]}
        fontSize={4}
        color="#38bdf8"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.1}
        outlineColor="#0284c7"
      >
        RANJEET KUMAR
      </Text>
      <Text
        position={[0, 4, -40]}
        fontSize={1.5}
        color="#10b981"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#059669"
      >
        JAVA-FULL-STACK DEVELOPER
      </Text>

      {/* Floating Environment Particles */}
      <Sparkles count={150} scale={[50, 15, 120]} position={[0, 5, -50]} size={3} speed={0.3} opacity={0.4} color="#38bdf8" />
      <Sparkles count={150} scale={[50, 15, 120]} position={[0, 5, -50]} size={3} speed={0.3} opacity={0.4} color="#10b981" />

      {/* Floating Tech Scenery */}
      {sceneryItems.map((item) => (
        <SceneryWord
          key={item.id}
          word={item.word}
          side={item.side}
          speed={speed}
          isGameOver={gameState.status === 'gameover'}
          initialZ={item.initialZ}
        />
      ))}

      <CyberGrid speed={speed} isGameOver={gameState.status === 'gameover'} />
      <Car position={targetLane * LANE_WIDTH} isGameOver={gameState.status === 'gameover'} />

      {objects.map((obj) => (
        <Obstacle
          key={obj.id}
          position={[obj.lane, obj.type === 'collectible' ? 0.5 : 0.5, obj.zPos]}
          speed={speed}
          type={obj.type}
          onCollide={handleCollision}
          isGameOver={gameState.status === 'gameover'}
          targetLane={targetLane}
        />
      ))}
    </>
  );
};

const MiniGame = () => {
  const [gameState, setGameState] = useState({ status: 'idle', score: 0 });
  const [targetLane, setTargetLane] = useState(0); // -1, 0, 1
  const [gameSpeed, setGameSpeed] = useState(0.5); // 0.3 = slow, 0.5 = medium, 0.8 = high

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState.status !== 'playing') return;

      if (e.key === 'ArrowLeft' || e.key === 'a') {
        setTargetLane(prev => Math.max(prev - 1, -1));
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        setTargetLane(prev => Math.min(prev + 1, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.status]);

  const showInstructions = () => {
    setGameState({ status: 'instructions', score: 0 });
  };

  const startGame = () => {
    setGameState({ status: 'playing', score: 0 });
    setTargetLane(0);
  };

  return (
    <section className="relative w-full h-[60vh] min-h-[400px] max-h-[600px] bg-background border-t border-primary/20 overflow-hidden group">
      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">
        <div className="flex justify-between items-start w-full max-w-7xl mx-auto">
          <div className="pointer-events-auto">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
              CYBER RUN
            </h3>
            <p className="text-sm text-foreground/60 mt-1">Avoid Firewalls. Collect Data.</p>
          </div>

          {gameState.status === 'playing' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-mono font-bold text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
            >
              {gameState.score.toString().padStart(4, '0')}
            </motion.div>
          )}
        </div>

        {/* Controls Hint for Mobile */}
        {gameState.status === 'playing' && (
          <div className="pointer-events-auto flex justify-between w-full max-w-md mx-auto mb-4 md:hidden">
            <button
              onPointerDown={() => setTargetLane(prev => Math.max(prev - 1, -1))}
              className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-primary/80 active:bg-primary/40 transition-colors"
            >
              ←
            </button>
            <button
              onPointerDown={() => setTargetLane(prev => Math.min(prev + 1, 1))}
              className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-primary/80 active:bg-primary/40 transition-colors"
            >
              →
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {(gameState.status === 'idle' || gameState.status === 'instructions' || gameState.status === 'gameover') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center backdrop-blur-sm bg-background/60"
          >
            <div className="bg-background/90 border border-primary/40 p-8 rounded-2xl shadow-[0_0_40px_rgba(56,189,248,0.2)] text-center max-w-md w-full mx-4 relative overflow-hidden glass-panel">
              <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>

              {gameState.status === 'idle' && (
                <>
                  <h2 className="text-4xl font-bold mb-4 text-white">CYBER RUN</h2>
                  <p className="text-foreground/80 mb-8">A hidden sector of my portfolio...</p>
                  <button
                    onClick={showInstructions}
                    className="relative group px-8 py-4 bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary font-bold rounded-lg transition-all overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                    <span className="relative z-10">START ENGINE</span>
                  </button>
                </>
              )}

              {gameState.status === 'instructions' && (
                <>
                  <h2 className="text-3xl font-bold mb-4 text-white border-b border-primary/30 pb-4">HOW TO PLAY</h2>

                  {/* Speed Selector */}
                  <div className="mb-6 flex flex-col items-center">
                    <p className="text-sm text-foreground/80 mb-2 uppercase tracking-widest">Select Speed</p>
                    <div className="flex gap-2 bg-black/40 p-1 rounded-lg border border-primary/20">
                      <button
                        onClick={() => setGameSpeed(0.3)}
                        className={`px-4 py-2 rounded text-sm font-bold transition-colors ${gameSpeed === 0.3 ? 'bg-primary text-background' : 'text-primary/70 hover:bg-primary/20'}`}
                      >
                        SLOW
                      </button>
                      <button
                        onClick={() => setGameSpeed(0.5)}
                        className={`px-4 py-2 rounded text-sm font-bold transition-colors ${gameSpeed === 0.5 ? 'bg-primary text-background' : 'text-primary/70 hover:bg-primary/20'}`}
                      >
                        MEDIUM
                      </button>
                      <button
                        onClick={() => setGameSpeed(0.8)}
                        className={`px-4 py-2 rounded text-sm font-bold transition-colors ${gameSpeed === 0.8 ? 'bg-primary text-background' : 'text-primary/70 hover:bg-primary/20'}`}
                      >
                        HIGH
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4 text-left mb-8 text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        <kbd className="w-8 h-8 flex items-center justify-center bg-white/10 border border-white/20 rounded font-mono shadow-sm">A</kbd>
                        <kbd className="w-8 h-8 flex items-center justify-center bg-white/10 border border-white/20 rounded font-mono shadow-sm">D</kbd>
                      </div>
                      <span className="text-foreground/90 flex-1">Use A/D or arrows to steer.</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full border-2 border-emerald-500 bg-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                      <span className="text-foreground/90 flex-1">Collect <strong className="text-emerald-400">Green Data Packets</strong>.</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded border-2 border-red-500 bg-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                      <span className="text-foreground/90 flex-1">Avoid <strong className="text-red-400">Red Firewalls</strong>.</span>
                    </div>
                  </div>
                  <button
                    onClick={startGame}
                    className="relative group w-full py-4 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-400 font-bold rounded-lg transition-all overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                    <span className="relative z-10">GOT IT, PLAY NOW</span>
                  </button>
                </>
              )}

              {gameState.status === 'gameover' && (
                <>
                  <h2 className="text-4xl font-bold mb-4 text-white">SYSTEM CRASH</h2>
                  <div className="mb-6">
                    <p className="text-foreground/80 mb-2">Final Data Collected:</p>
                    <p className="text-5xl font-mono font-bold text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                      {gameState.score}
                    </p>
                  </div>
                  <button
                    onClick={showInstructions}
                    className="relative group px-8 py-4 bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary font-bold rounded-lg transition-all overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                    <span className="relative z-10">REBOOT SYSTEM</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full h-full cursor-crosshair">
        <Canvas shadows>
          <Suspense fallback={null}>
            <GameScene gameState={gameState} setGameState={setGameState} targetLane={targetLane} speed={gameSpeed} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default MiniGame;
