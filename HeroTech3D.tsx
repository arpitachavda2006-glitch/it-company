import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const TechSculpture: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const rootRef = useRef<THREE.Group>(null);
  const aiCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      const targetRotY = -0.35 + Math.sin(t * 0.45) * 0.16 + state.pointer.x * 0.35;
      const targetRotX = 0.16 + state.pointer.y * -0.22;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );

      const targetScale = hovered ? 1.05 : 1.0;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, Math.min(1, delta * 5))
      );

      if (aiCoreRef.current) {
        aiCoreRef.current.rotation.y = t * 0.7;
        aiCoreRef.current.rotation.z = t * 0.45;
      }
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z = t * 0.55;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.y = -t * 0.48;
      }
    }
  });

  return (
    <group
      ref={rootRef}
      position={[0, -0.1, 0]}
      rotation={[0.16, -0.35, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Floating Laptop Base */}
      <group position={[0, -0.58, 0.25]} rotation={[0.14, 0, 0]}>
        <RoundedBox args={[2.5, 0.1, 1.65]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#0F172A" metalness={0.75} roughness={0.28} />
        </RoundedBox>
        {/* Subtle Trackpad & Keyboard Glow Plate */}
        <mesh position={[0, 0.055, -0.12]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.05, 0.85]} />
          <meshStandardMaterial
            color="#1E293B"
            emissive="#2563EB"
            emissiveIntensity={0.22}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0, 0.055, 0.52]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.72, 0.36]} />
          <meshStandardMaterial color="#334155" roughness={0.35} />
        </mesh>
      </group>

      {/* Laptop Display Lid */}
      <group position={[0, 0.3, -0.52]} rotation={[-0.18, 0, 0]}>
        <RoundedBox args={[2.5, 1.62, 0.08]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#0B1220" metalness={0.8} roughness={0.24} />
        </RoundedBox>
        {/* Glowing Code/UI Screen */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.3, 1.44]} />
          <meshStandardMaterial
            color="#0B1220"
            emissive="#1D4ED8"
            emissiveIntensity={0.45}
            roughness={0.18}
          />
        </mesh>

        {/* Holographic Code & Analytics Bars Inside Screen */}
        {[
          { y: 0.42, w: 1.45, x: -0.2, color: '#06B6D4' },
          { y: 0.22, w: 1.75, x: -0.05, color: '#2563EB' },
          { y: 0.02, w: 1.15, x: -0.35, color: '#7C3AED' },
          { y: -0.18, w: 1.55, x: -0.15, color: '#06B6D4' },
          { y: -0.38, w: 0.95, x: -0.45, color: '#60A5FA' },
        ].map((bar, idx) => (
          <mesh key={idx} position={[bar.x, bar.y, 0.06]}>
            <planeGeometry args={[bar.w, 0.09]} />
            <meshBasicMaterial color={bar.color} />
          </mesh>
        ))}

        {/* Screen Dashboard Chart Accent */}
        <mesh position={[0.72, -0.26, 0.065]}>
          <circleGeometry args={[0.24, 32]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Floating Secondary Holographic UI Screen (Right) */}
      <Float speed={2.2} rotationIntensity={0.22} floatIntensity={0.45}>
        <group position={[1.55, 0.65, 0.35]} rotation={[0, -0.38, 0]}>
          <RoundedBox args={[0.92, 1.18, 0.05]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial
              color="#0B1220"
              transparent
              opacity={0.82}
              roughness={0.12}
              metalness={0.35}
            />
          </RoundedBox>
          <mesh position={[0, 0.25, 0.035]}>
            <planeGeometry args={[0.68, 0.38]} />
            <meshBasicMaterial color="#06B6D4" transparent opacity={0.85} />
          </mesh>
          <mesh position={[-0.1, -0.12, 0.035]}>
            <planeGeometry args={[0.48, 0.08]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
          <mesh position={[0, -0.28, 0.035]}>
            <planeGeometry args={[0.68, 0.08]} />
            <meshBasicMaterial color="#7C3AED" />
          </mesh>
        </group>
      </Float>

      {/* Floating AI Neural Core (Left-Top) */}
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.55}>
        <group position={[-1.48, 0.85, 0.3]}>
          <mesh ref={aiCoreRef}>
            <icosahedronGeometry args={[0.38, 1]} />
            <meshStandardMaterial
              color="#7C3AED"
              emissive="#2563EB"
              emissiveIntensity={0.65}
              wireframe
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial
              color="#06B6D4"
              emissive="#06B6D4"
              emissiveIntensity={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh ref={ring1Ref} rotation={[1.1, 0.4, 0]}>
            <torusGeometry args={[0.56, 0.018, 12, 64]} />
            <meshBasicMaterial color="#06B6D4" />
          </mesh>
          <mesh ref={ring2Ref} rotation={[0.4, 1.1, 0.3]}>
            <torusGeometry args={[0.66, 0.015, 12, 64]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
        </group>
      </Float>

      {/* Floating Data Cubes */}
      {!reducedMotion && (
        <>
          <Float speed={1.9} floatIntensity={0.5}>
            <mesh position={[-1.25, -0.45, 0.85]} rotation={[0.4, 0.5, 0]}>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
              <meshStandardMaterial
                color="#2563EB"
                emissive="#2563EB"
                emissiveIntensity={0.4}
                roughness={0.2}
              />
            </mesh>
          </Float>
          <Float speed={2.3} floatIntensity={0.45}>
            <mesh position={[1.25, -0.55, 0.95]} rotation={[0.2, 0.7, 0.3]}>
              <octahedronGeometry args={[0.19, 0]} />
              <meshStandardMaterial
                color="#06B6D4"
                emissive="#06B6D4"
                emissiveIntensity={0.45}
                roughness={0.2}
              />
            </mesh>
          </Float>
        </>
      )}
    </group>
  );
};

export const HeroTech3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div
      className={`relative w-full h-full ${className}`}
      data-cursor="Interactive 3D"
      aria-label="Interactive 3D Technology & AI Visualization"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.7} color="#FFFFFF" />
        <directionalLight position={[5, 6, 5]} intensity={1.5} color="#EFF6FF" />
        <pointLight position={[-4, 2, 3]} intensity={1.6} color="#2563EB" distance={10} />
        <pointLight position={[4, -1, 3]} intensity={1.4} color="#7C3AED" distance={10} />
        <pointLight position={[0, 3, 2]} intensity={1.2} color="#06B6D4" distance={9} />

        <Environment preset="city" environmentIntensity={0.45} />

        <Float
          speed={reducedMotion ? 0 : 1.5}
          rotationIntensity={reducedMotion ? 0 : 0.12}
          floatIntensity={reducedMotion ? 0 : 0.35}
        >
          <TechSculpture reducedMotion={reducedMotion} />
        </Float>

        {!reducedMotion && (
          <Sparkles
            count={42}
            scale={[6, 4.5, 3]}
            size={2.2}
            speed={0.4}
            opacity={0.65}
            color="#06B6D4"
          />
        )}
      </Canvas>
    </div>
  );
};
