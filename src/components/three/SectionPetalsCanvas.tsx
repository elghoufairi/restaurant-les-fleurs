import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

function AmbientPetalsField() {
  const groupRef = useRef<THREE.Group>(null);

  const petalGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.14, 0.12, 0.16, 0.34, 0, 0.42);
    shape.bezierCurveTo(-0.16, 0.34, -0.14, 0.12, 0, 0);
    return new THREE.ShapeGeometry(shape, 10);
  }, []);

  const nodes = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        x: ((i * 2.1) % 10) - 5,
        y: ((i * 1.6) % 6) - 3,
        z: -2 + (i % 4) * 0.5,
        speed: 0.12 + (i % 3) * 0.04,
        phase: i * 1.1,
        scale: 0.65 + (i % 3) * 0.22,
      })),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const n = nodes[idx];
      if (!n) return;
      child.position.y += n.speed * delta;
      child.position.x = n.x + Math.sin(t * 0.4 + n.phase) * 0.35;
      child.rotation.z += 0.22 * delta;
      child.rotation.x += 0.18 * delta;
      if (child.position.y > 3.6) child.position.y = -3.6;
    });
  });

  return (
    <group ref={groupRef}>
      {nodes.map((n, idx) => (
        <mesh
          key={idx}
          geometry={petalGeo}
          position={[n.x, n.y, n.z]}
          scale={n.scale}
        >
          <meshStandardMaterial
            color={idx % 5 === 4 ? '#E87532' : idx % 2 === 0 ? '#D4AF37' : '#F5F1E8'}
            transparent
            opacity={0.28}
            roughness={0.35}
            metalness={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export function SectionPetalsCanvas() {
  const { isMobile, prefersReducedMotion, supportsWebGL } = useMediaPreferences();

  if (isMobile || prefersReducedMotion || !supportsWebGL) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 opacity-75" aria-hidden="true">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.7} color="#F5F1E8" />
        <directionalLight position={[3, 4, 3]} intensity={1.2} color="#D4AF37" />
        <AmbientPetalsField />
        <Sparkles
          count={26}
          scale={[10, 6, 3]}
          size={1.6}
          speed={0.2}
          opacity={0.4}
          color="#D4AF37"
        />
      </Canvas>
    </div>
  );
}
