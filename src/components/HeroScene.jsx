import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Torus } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Rotating 3D luminous glass orb + orbital gold rings inside the Hero section.
 * Scales segment counts and sparkle particles down on mobile for 60fps performance.
 */
function OrbitalGlassCore({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  // Subtle pointer parallax + continuous slow rotation
  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const step = Math.min(delta, 0.05);
    groupRef.current.rotation.y += step * 0.28;

    if (!isMobile) {
      const targetX = state.pointer.y * 0.18;
      const targetZ = -state.pointer.x * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.05);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += step * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= step * 0.25;
    }
  });

  const sphereArgs = useMemo(() => (isMobile ? [1.35, 28, 28] : [1.45, 48, 48]), [isMobile]);

  return (
    <Float
      speed={reducedMotion ? 0 : isMobile ? 1.1 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.25}
      floatIntensity={reducedMotion ? 0 : 0.55}
    >
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Outer translucent glass orb */}
        <mesh>
          <sphereGeometry args={sphereArgs} />
          <meshPhysicalMaterial
            color="#2b558a"
            roughness={0.14}
            metalness={0.12}
            transmission={isMobile ? 0.35 : 0.55}
            thickness={1.2}
            ior={1.38}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Inner glowing warm-gold core representing academic guidance & milestones */}
        <mesh>
          <icosahedronGeometry args={[0.72, isMobile ? 0 : 1]} />
          <meshStandardMaterial
            color="#E5A93B"
            emissive="#D99B26"
            emissiveIntensity={0.55}
            roughness={0.28}
            metalness={0.72}
            wireframe
          />
        </mesh>

        {/* Orbital Gold Ring A */}
        <Torus
          ref={ringARef}
          args={[1.95, 0.032, isMobile ? 10 : 16, isMobile ? 48 : 84]}
          rotation={[Math.PI / 3.1, 0.35, 0]}
        >
          <meshStandardMaterial color="#F5B041" metalness={0.85} roughness={0.2} />
        </Torus>

        {/* Orbital Silver-Navy Ring B */}
        <Torus
          ref={ringBRef}
          args={[2.28, 0.022, isMobile ? 8 : 14, isMobile ? 44 : 84]}
          rotation={[-Math.PI / 4, -0.4, 0.5]}
        >
          <meshStandardMaterial color="#93C5FD" metalness={0.65} roughness={0.28} />
        </Torus>

        {/* Ambient floating sparkles (kept low on mobile for battery & Lighthouse) */}
        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 18 : 48}
            scale={5.4}
            size={isMobile ? 2.2 : 2.8}
            speed={0.35}
            color="#FCD34D"
            opacity={0.75}
          />
        )}
      </group>
    </Float>
  );
}

/**
 * Lazy-loaded Three.js WebGL Hero Canvas.
 * Pauses frame loop when scrolled out of view (`isInView` prop).
 */
export default function HeroScene({ isMobile, reducedMotion, dpr, isInView = true }) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      frameloop={isInView ? 'always' : 'never'}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.2} color="#F5B041" />
      <pointLight position={[3, 2, -4]} intensity={0.9} color="#60A5FA" />
      <OrbitalGlassCore isMobile={isMobile} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
