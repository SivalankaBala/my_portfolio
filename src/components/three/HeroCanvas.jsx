import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralCore({ isLight }) {
  const groupRef = useRef(null);
  const outerWireRef = useRef(null);
  const accentColor = isLight ? '#4D8B11' : '#B9F36B';

  const particlePositions = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.1 + (i % 5) * 0.22;
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.35;
    const targetY = state.pointer.x * 0.45;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.12,
      0.05
    );

    if (outerWireRef.current) {
      outerWireRef.current.rotation.z -= delta * 0.14;
      outerWireRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer neon lime wireframe shell framing the central portrait */}
      <mesh ref={outerWireRef} scale={1.58}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe
          transparent
          opacity={isLight ? 0.35 : 0.28}
        />
      </mesh>

      {/* Primary orbital accent ring */}
      <mesh rotation={[Math.PI / 3, 0.25, 0]}>
        <torusGeometry args={[1.92, 0.015, 12, 96]} />
        <meshBasicMaterial color={accentColor} transparent opacity={isLight ? 0.45 : 0.42} />
      </mesh>

      {/* Secondary counter-tilted orbital ring */}
      <mesh rotation={[-Math.PI / 4, -0.35, 0.2]}>
        <torusGeometry args={[2.12, 0.01, 12, 96]} />
        <meshBasicMaterial
          color={isLight ? '#2563EB' : '#60A5FA'}
          transparent
          opacity={isLight ? 0.3 : 0.25}
        />
      </mesh>

      {/* Lightweight procedural node cloud */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color={accentColor} size={0.05} transparent opacity={0.8} sizeAttenuation />
      </points>
    </group>
  );
}

/**
 * Lazy-loaded procedural 3D hero scene.
 * Zero external .glb downloads for fast initial page performance.
 */
export default function HeroCanvas({ theme = 'dark' }) {
  const isLight = theme === 'light';

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 4, 4]} intensity={1.8} color={isLight ? '#4D8B11' : '#B9F36B'} />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#60A5FA" />
        <NeuralCore isLight={isLight} />
      </Canvas>
    </div>
  );
}
