import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { useDocumentVisibility } from '../../hooks/useDocumentVisibility';

function AmbientPetalsField({
  count,
  isMobile,
}: {
  count: number;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const petalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: 0.28,
        roughness: 0.35,
        metalness: 0.25,
        side: THREE.DoubleSide,
      }),
    []
  );

  const petalGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.14, 0.12, 0.16, 0.34, 0, 0.42);
    shape.bezierCurveTo(-0.16, 0.34, -0.14, 0.12, 0, 0);
    return new THREE.ShapeGeometry(shape, 10);
  }, []);

  const nodes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        x: isMobile
          ? (i / Math.max(count - 1, 1)) * 3 - 1.5
          : ((i * 2.1) % 10) - 5,
        y: ((i * 1.6) % 6) - 3,
        z: -2 + (i % 4) * 0.5,
        speed: 0.12 + (i % 3) * 0.04,
        phase: i * 1.1,
        scale: isMobile ? 0.4 + (i % 3) * 0.12 : 0.65 + (i % 3) * 0.22,
      })),
    [count, isMobile]
  );

  useEffect(() => {
    const instances = groupRef.current;
    if (!instances) return;

    nodes.forEach((node, index) => {
      dummy.position.set(node.x, node.y, node.z);
      dummy.scale.setScalar(node.scale);
      dummy.updateMatrix();
      instances.setMatrixAt(index, dummy.matrix);
      const color = index % 5 === 4 ? '#E87532' : index % 2 === 0 ? '#D4AF37' : '#F5F1E8';
      instances.setColorAt(index, new THREE.Color(color));
    });

    instances.instanceMatrix.needsUpdate = true;
    if (instances.instanceColor) instances.instanceColor.needsUpdate = true;
  }, [dummy, nodes]);

  useEffect(
    () => () => {
      petalGeo.dispose();
      petalMaterial.dispose();
    },
    [petalGeo, petalMaterial]
  );

  useFrame((state, delta) => {
    const instances = groupRef.current;
    if (!instances) return;
    const t = state.clock.elapsedTime;
    nodes.forEach((node, index) => {
      node.y += node.speed * delta;
      if (node.y > 3.6) node.y = -3.6;

      dummy.position.set(node.x + Math.sin(t * 0.4 + node.phase) * 0.35, node.y, node.z);
      dummy.rotation.x = t * 0.18;
      dummy.rotation.y = 0;
      dummy.rotation.z = t * 0.22;
      dummy.scale.setScalar(node.scale);
      dummy.updateMatrix();
      instances.setMatrixAt(index, dummy.matrix);
    });

    instances.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={groupRef}
      args={[petalGeo, petalMaterial, count]}
      frustumCulled={false}
    />
  );
}

export function SectionPetalsCanvas() {
  const { isMobile, isLowPower, prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const pageVisible = useDocumentVisibility();
  const liteMode = isMobile || isLowPower;

  if (prefersReducedMotion || !supportsWebGL) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-25 md:opacity-40" aria-hidden="true">
      <Canvas
        dpr={liteMode ? 1 : [1, 1.15]}
        frameloop={pageVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.7} color="#F5F1E8" />
        <directionalLight position={[3, 4, 3]} intensity={1.2} color="#D4AF37" />
        <AmbientPetalsField count={isMobile ? 4 : isLowPower ? 7 : 14} isMobile={isMobile} />
        <Sparkles
          count={isMobile ? 5 : isLowPower ? 10 : 26}
          scale={[10, 6, 3]}
          size={liteMode ? 1.1 : 1.6}
          speed={0.2}
          opacity={0.4}
          color="#D4AF37"
        />
      </Canvas>
    </div>
  );
}
