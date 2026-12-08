import React, { Component, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

/** Error boundary ensuring graceful fallback if WebGL context fails. */
class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Generates an organically cupped 3D petal BufferGeometry with smooth curvature
 * so petals catch gold and warm amber highlights like sculpted porcelain & silk.
 */
function createCurvedPetalGeometry(length = 1.45, width = 0.72, cup = 0.28): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.55, length * 0.25, width * 0.65, length * 0.78, 0, length);
  shape.bezierCurveTo(-width * 0.65, length * 0.78, -width * 0.55, length * 0.25, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 18);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp(y / length, 0, 1);
    const normalizedX = width > 0 ? x / (width * 0.55) : 0;

    const bowl = (1 - Math.min(1, normalizedX * normalizedX)) * Math.sin(t * Math.PI) * cup;
    const arch = Math.sin(t * Math.PI * 0.85) * 0.22 - Math.pow(t, 2.2) * 0.28;
    pos.setZ(i, bowl + arch);
  }

  geo.computeVertexNormals();
  return geo;
}

interface BloomSculptureProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function BloomSculpture({ isMobile, reducedMotion }: BloomSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const middleRingRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const innerPetalGeo = useMemo(() => createCurvedPetalGeometry(1.05, 0.55, 0.25), []);
  const middlePetalGeo = useMemo(() => createCurvedPetalGeometry(1.38, 0.72, 0.28), []);
  const outerPetalGeo = useMemo(() => createCurvedPetalGeometry(1.65, 0.86, 0.24), []);

  const stamenPositions = useMemo(() => {
    const items: Array<{ x: number; y: number; z: number; scale: number }> = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.2;
      const radius = 0.08 + (i % 3) * 0.065;
      items.push({
        x: Math.cos(angle) * radius,
        y: 0.14 + (i % 3) * 0.05,
        z: Math.sin(angle) * radius,
        scale: 0.85 + (i % 3) * 0.2,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const elapsed = state.clock.elapsedTime;
    const pointerX = reducedMotion || isMobile ? 0 : state.pointer.x;
    const pointerY = reducedMotion || isMobile ? 0 : state.pointer.y;

    const targetRotY = pointerX * 0.35 + (reducedMotion ? 0 : elapsed * 0.12);
    const targetRotX = 0.38 - pointerY * 0.22;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, delta * 2.4);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, delta * 2.4);

    const breath = reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.04;
    const hoverOpen = hovered ? 0.14 : 0;

    if (innerRingRef.current) {
      innerRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.lerp(child.rotation.x, 0.42 + breath + hoverOpen * 0.6, delta * 3);
      });
    }
    if (middleRingRef.current) {
      middleRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.lerp(child.rotation.x, 0.78 + breath * 1.2 + hoverOpen, delta * 3);
      });
    }
    if (outerRingRef.current) {
      outerRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.lerp(child.rotation.x, 1.12 + breath * 1.3 + hoverOpen * 1.1, delta * 3);
      });
    }
  });

  const renderRing = (
    count: number,
    geometry: THREE.BufferGeometry,
    baseTilt: number,
    offsetAngle: number,
    color: string,
    emissive: string,
    yOffset: number,
    metalness = 0.18
  ) =>
    Array.from({ length: count }).map((_, idx) => {
      const angle = (idx / count) * Math.PI * 2 + offsetAngle;
      return (
        <group key={idx} rotation={[0, angle, 0]} position={[0, yOffset, 0]}>
          <mesh geometry={geometry} rotation={[baseTilt, 0, 0]} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={color}
              emissive={emissive}
              emissiveIntensity={0.16}
              roughness={0.28}
              metalness={metalness}
              clearcoat={0.55}
              clearcoatRoughness={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      );
    });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.18}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group
        ref={rootRef}
        position={isMobile ? [0, 0.25, -0.4] : [1.85, 0.1, 0]}
        scale={isMobile ? 0.68 : 0.92}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Burnished Gold & Warm Amber Heart */}
        <mesh position={[0, 0.14, 0]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#E87532"
            emissiveIntensity={0.32}
            roughness={0.22}
            metalness={0.85}
          />
        </mesh>

        {stamenPositions.map((stamen, i) => (
          <mesh key={i} position={[stamen.x, stamen.y, stamen.z]} scale={stamen.scale}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial
              color={i % 4 === 0 ? '#E87532' : '#F2DE9B'}
              emissive="#D4AF37"
              emissiveIntensity={0.55}
              roughness={0.2}
              metalness={0.88}
            />
          </mesh>
        ))}

        {/* Layered Cream & Champagne-Gold Petals */}
        <group ref={innerRingRef}>
          {renderRing(6, innerPetalGeo, 0.42, 0, '#F5F1E8', '#D4AF37', 0.04, 0.14)}
        </group>
        <group ref={middleRingRef}>
          {renderRing(8, middlePetalGeo, 0.78, Math.PI / 8, '#E5C76B', '#B89425', 0, 0.38)}
        </group>
        <group ref={outerRingRef}>
          {renderRing(10, outerPetalGeo, 1.12, Math.PI / 10, '#D4AF37', '#6E4F12', -0.04, 0.55)}
        </group>

        {/* Sculpted Obsidian-Gold Calyx Leaves underneath (no green) */}
        {Array.from({ length: 5 }).map((_, idx) => {
          const angle = (idx / 5) * Math.PI * 2 + 0.3;
          return (
            <group key={`calyx-${idx}`} rotation={[0, angle, 0]} position={[0, -0.1, 0]}>
              <mesh geometry={innerPetalGeo} rotation={[1.38, 0, 0]} scale={[0.85, 0.9, 1]}>
                <meshStandardMaterial
                  color="#2A2112"
                  emissive="#4A3510"
                  emissiveIntensity={0.2}
                  roughness={0.38}
                  metalness={0.62}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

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

function FloatingPetals({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const petalGeo = useMemo(() => createCurvedPetalGeometry(0.45, 0.24, 0.1), []);
  const groupRef = useRef<THREE.Group>(null);

  const petals = useMemo<PetalData[]>(() => {
    const palette = ['#F5F1E8', '#D4AF37', '#E5C76B', '#E87532'];
    return Array.from({ length: count }).map((_, i) => ({
      x: ((i * 1.73) % 10) - 5,
      y: ((i * 2.17) % 7) - 3.5,
      z: -3.5 + (i % 5) * 0.9,
      speed: 0.16 + (i % 4) * 0.05,
      swayOffset: i * 0.9,
      rotSpeedX: 0.25 + (i % 3) * 0.15,
      rotSpeedY: 0.3 + (i % 4) * 0.12,
      scale: 0.45 + (i % 4) * 0.14,
      tint: i % 6 === 5 ? palette[3] : palette[i % 3],
    }));
  }, [count]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;

    groupRef.current.children.forEach((mesh, idx) => {
      const p = petals[idx];
      if (!p) return;
      mesh.position.y -= p.speed * delta;
      mesh.position.x = p.x + Math.sin(t * 0.55 + p.swayOffset) * 0.45;
      mesh.rotation.x += p.rotSpeedX * delta;
      mesh.rotation.y += p.rotSpeedY * delta;

      if (mesh.position.y < -4.2) {
        mesh.position.y = 4.2;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {petals.map((p, i) => (
        <mesh
          key={i}
          geometry={petalGeo}
          position={[p.x, p.y, p.z]}
          scale={p.scale}
          rotation={[p.swayOffset, p.swayOffset * 0.7, 0]}
        >
          <meshStandardMaterial
            color={p.tint}
            roughness={0.32}
            metalness={0.28}
            transparent
            opacity={0.72}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export function FloralHeroCanvas() {
  const { isMobile, prefersReducedMotion, supportsWebGL } = useMediaPreferences();

  if (!supportsWebGL) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        className="pointer-events-none absolute inset-0 z-10 md:pointer-events-auto"
        aria-hidden="true"
      >
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0.2, 5.4], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} color="#F5F1E8" />
          <directionalLight position={[4, 5, 4]} intensity={2.0} color="#F2DE9B" />
          <directionalLight position={[-5, -2, 2]} intensity={0.95} color="#E87532" />
          <pointLight position={[2, 1.2, 2.5]} intensity={1.35} color="#D4AF37" />

          <BloomSculpture isMobile={isMobile} reducedMotion={prefersReducedMotion} />
          <FloatingPetals
            count={isMobile ? 10 : 24}
            reducedMotion={prefersReducedMotion}
          />

          {!prefersReducedMotion && (
            <Sparkles
              count={isMobile ? 22 : 55}
              scale={[9, 6, 4]}
              size={isMobile ? 1.4 : 2.1}
              speed={0.28}
              opacity={0.5}
              color="#D4AF37"
            />
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
