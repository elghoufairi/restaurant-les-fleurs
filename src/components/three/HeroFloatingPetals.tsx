import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createCurvedPetalGeometry } from './heroFloralGeometry';

interface PetalData {
  x: number;
  y: number;
  z: number;
  speed: number;
  swayOffset: number;
  rotSpeedX: number;
  rotSpeedY: number;
  scale: number;
  tint: string;
}

export function HeroFloatingPetals({
  count,
  isMobile,
  reducedMotion,
}: {
  count: number;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const petalGeometry = useMemo(
    () => createCurvedPetalGeometry(0.45, 0.24, 0.1),
    []
  );
  const groupRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.32,
        metalness: 0.28,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      }),
    []
  );

  const petals = useMemo<PetalData[]>(() => {
    const palette = ['#F5F1E8', '#D4AF37', '#E5C76B', '#E87532'];
    return Array.from({ length: count }).map((_, index) => ({
      x: isMobile ? ((index * 1.73) % 2.4) - 1.2 : ((index * 1.73) % 10) - 5,
      y: isMobile ? ((index * 1.37) % 4.8) - 2.4 : ((index * 2.17) % 7) - 3.5,
      z: -3.5 + (index % 5) * 0.9,
      speed: 0.16 + (index % 4) * 0.05,
      swayOffset: index * 0.9,
      rotSpeedX: 0.25 + (index % 3) * 0.15,
      rotSpeedY: 0.3 + (index % 4) * 0.12,
      scale: 0.45 + (index % 4) * 0.14,
      tint: index % 6 === 5 ? palette[3] : palette[index % 3],
    }));
  }, [count, isMobile]);

  useEffect(() => {
    const instances = groupRef.current;
    if (!instances) return;

    petals.forEach((petal, index) => {
      dummy.position.set(petal.x, petal.y, petal.z);
      dummy.rotation.set(petal.swayOffset, petal.swayOffset * 0.7, 0);
      dummy.scale.setScalar(petal.scale);
      dummy.updateMatrix();
      instances.setMatrixAt(index, dummy.matrix);
      instances.setColorAt(index, new THREE.Color(petal.tint));
    });

    instances.instanceMatrix.needsUpdate = true;
    if (instances.instanceColor) instances.instanceColor.needsUpdate = true;
  }, [dummy, petals]);

  useEffect(
    () => () => {
      petalGeometry.dispose();
      material.dispose();
    },
    [material, petalGeometry]
  );

  useFrame((state, delta) => {
    const instances = groupRef.current;
    if (!instances) return;
    const motionScale = reducedMotion ? 0.25 : 1;
    const time = state.clock.elapsedTime * motionScale;

    petals.forEach((petal, index) => {
      petal.y -= petal.speed * motionScale * delta;
      if (petal.y < -4.2) petal.y = 4.2;

      dummy.position.set(
        petal.x + Math.sin(time * 0.55 + petal.swayOffset) * 0.45 * motionScale,
        petal.y,
        petal.z
      );
      dummy.rotation.set(
        petal.swayOffset + petal.rotSpeedX * time,
        petal.swayOffset * 0.7 + petal.rotSpeedY * time,
        0
      );
      dummy.scale.setScalar(petal.scale);
      dummy.updateMatrix();
      instances.setMatrixAt(index, dummy.matrix);
    });

    instances.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={groupRef}
      args={[petalGeometry, material, count]}
      frustumCulled={false}
    />
  );
}
