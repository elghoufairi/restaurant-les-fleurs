import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type Dpr } from '@react-three/fiber';
import * as THREE from 'three';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { HeroFloatingPetals } from './HeroFloatingPetals';
import { HeroFlowerFallback } from './HeroFlowerFallback';
import { createCurvedPetalGeometry } from './heroFloralGeometry';

/** Error boundary ensuring graceful fallback if WebGL context fails. */
class WebGLErrorBoundary extends Component<
  {
    children: React.ReactNode;
    fallback: React.ReactNode;
    active: boolean;
    retryOnActivation: boolean;
  },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Failed to render hero WebGL scene.', error, info.componentStack);
  }

  componentDidUpdate(previousProps: Readonly<WebGLErrorBoundary['props']>) {
    if (
      this.state.hasError &&
      this.props.retryOnActivation &&
      !previousProps.active &&
      this.props.active
    ) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface BloomSculptureProps {
  isMobile: boolean;
  reducedMotion: boolean;
  pointerRef: HeroPointerRef;
}

export interface HeroPointer {
  x: number;
  y: number;
}

export type HeroPointerRef = { current: HeroPointer };

function HeroSparkles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      const seed = index + 1;
      positions[index * 3] = ((seed * 37) % 101) / 100 - 0.5;
      positions[index * 3 + 1] = ((seed * 61) % 103) / 102 - 0.5;
      positions[index * 3 + 2] = ((seed * 83) % 107) / 106 - 0.5;
    }

    const sparkleGeometry = new THREE.BufferGeometry();
    sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return sparkleGeometry;
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#D4AF37',
        size: 0.018,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.025;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} scale={[9, 6, 4]} />;
}

function BloomSculpture({ isMobile, reducedMotion, pointerRef }: BloomSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const middleRingRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const autoRotationRef = useRef(0);
  const pointerRotationRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const innerPetalGeo = useMemo(() => createCurvedPetalGeometry(1.05, 0.55, 0.25), []);
  const middlePetalGeo = useMemo(() => createCurvedPetalGeometry(1.38, 0.72, 0.28), []);
  const outerPetalGeo = useMemo(() => createCurvedPetalGeometry(1.65, 0.86, 0.24), []);
  const centerGeo = useMemo(() => new THREE.SphereGeometry(0.2, 20, 20), []);
  const stamenGeo = useMemo(() => new THREE.SphereGeometry(0.032, 8, 8), []);

  const innerPetalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#F5F1E8',
        emissive: '#D4AF37',
        emissiveIntensity: 0.16,
        roughness: 0.28,
        metalness: 0.14,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        side: THREE.DoubleSide,
      }),
    []
  );
  const middlePetalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#E5C76B',
        emissive: '#B89425',
        emissiveIntensity: 0.16,
        roughness: 0.28,
        metalness: 0.38,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        side: THREE.DoubleSide,
      }),
    []
  );
  const outerPetalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#D4AF37',
        emissive: '#6E4F12',
        emissiveIntensity: 0.16,
        roughness: 0.28,
        metalness: 0.55,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        side: THREE.DoubleSide,
      }),
    []
  );
  const calyxMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2A2112',
        emissive: '#4A3510',
        emissiveIntensity: 0.2,
        roughness: 0.38,
        metalness: 0.62,
        side: THREE.DoubleSide,
      }),
    []
  );
  const centerMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D4AF37',
        emissive: '#E87532',
        emissiveIntensity: 0.32,
        roughness: 0.22,
        metalness: 0.85,
      }),
    []
  );
  const goldStamenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#E87532',
        emissive: '#D4AF37',
        emissiveIntensity: 0.55,
        roughness: 0.2,
        metalness: 0.88,
      }),
    []
  );
  const creamStamenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#F2DE9B',
        emissive: '#D4AF37',
        emissiveIntensity: 0.55,
        roughness: 0.2,
        metalness: 0.88,
      }),
    []
  );

  useEffect(
    () => () => {
      innerPetalGeo.dispose();
      middlePetalGeo.dispose();
      outerPetalGeo.dispose();
      centerGeo.dispose();
      stamenGeo.dispose();
      innerPetalMaterial.dispose();
      middlePetalMaterial.dispose();
      outerPetalMaterial.dispose();
      calyxMaterial.dispose();
      centerMaterial.dispose();
      goldStamenMaterial.dispose();
      creamStamenMaterial.dispose();
    },
    [
      innerPetalGeo,
      middlePetalGeo,
      outerPetalGeo,
      centerGeo,
      stamenGeo,
      innerPetalMaterial,
      middlePetalMaterial,
      outerPetalMaterial,
      calyxMaterial,
      centerMaterial,
      goldStamenMaterial,
      creamStamenMaterial,
    ]
  );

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

    const baseY = isMobile ? -0.6 : 0.1;
    const pointerX = THREE.MathUtils.clamp(pointerRef.current.x, -1, 1);

    // Keep the flower moving regardless of touch support, pointer input, or
    // the user's reduced-motion preference.
    autoRotationRef.current = (autoRotationRef.current + delta * 0.22) % (Math.PI * 2);
    pointerRotationRef.current = THREE.MathUtils.damp(
      pointerRotationRef.current,
      pointerX * 0.6,
      2.4,
      delta
    );
    rootRef.current.rotation.y = autoRotationRef.current + pointerRotationRef.current;

    if (reducedMotion) {
      rootRef.current.rotation.x = 0.38;
      rootRef.current.rotation.z = 0;
      rootRef.current.position.y = baseY;
      innerRingRef.current?.children.forEach((child) => { child.rotation.x = 0.42; });
      middleRingRef.current?.children.forEach((child) => { child.rotation.x = 0.78; });
      outerRingRef.current?.children.forEach((child) => { child.rotation.x = 1.12; });
      return;
    }

    const elapsed = state.clock.elapsedTime;
    const pointerY = THREE.MathUtils.clamp(pointerRef.current.y, -1, 1);

    const targetRotX = 0.38 + Math.sin(elapsed * 0.46) * 0.045 - pointerY * 0.14;
    const targetRotZ = Math.sin(elapsed * 0.29) * 0.025 - pointerX * 0.025;

    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 2.4, delta);
    rootRef.current.rotation.z = THREE.MathUtils.damp(rootRef.current.rotation.z, targetRotZ, 2.4, delta);
    rootRef.current.position.y = THREE.MathUtils.damp(
      rootRef.current.position.y,
      baseY + Math.sin(elapsed * 0.55) * 0.035,
      2.4,
      delta
    );

    const breath = Math.sin(elapsed * 0.9) * 0.04;
    const hoverOpen = hovered ? 0.14 : 0;

    if (innerRingRef.current) {
      innerRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.damp(child.rotation.x, 0.42 + breath + hoverOpen * 0.6, 3, delta);
      });
    }
    if (middleRingRef.current) {
      middleRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.damp(child.rotation.x, 0.78 + breath * 1.2 + hoverOpen, 3, delta);
      });
    }
    if (outerRingRef.current) {
      outerRingRef.current.children.forEach((child) => {
        child.rotation.x = THREE.MathUtils.damp(child.rotation.x, 1.12 + breath * 1.3 + hoverOpen * 1.1, 3, delta);
      });
    }
  });

  const renderRing = (
    count: number,
    geometry: THREE.BufferGeometry,
    baseTilt: number,
    offsetAngle: number,
    material: THREE.Material,
    yOffset: number
  ) =>
    Array.from({ length: count }).map((_, idx) => {
      const angle = (idx / count) * Math.PI * 2 + offsetAngle;
      return (
        <group key={idx} rotation={[0, angle, 0]} position={[0, yOffset, 0]}>
          <mesh geometry={geometry} material={material} rotation={[baseTilt, 0, 0]} />
        </group>
      );
    });

  return (
      <group
        ref={rootRef}
        position={isMobile ? [0.35, -0.6, -0.5] : [1.85, 0.1, 0]}
        scale={isMobile ? 0.65 : 0.92}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Burnished Gold & Warm Amber Heart */}
        <mesh geometry={centerGeo} material={centerMaterial} position={[0, 0.14, 0]} />

        {stamenPositions.map((stamen, i) => (
          <mesh
            key={i}
            geometry={stamenGeo}
            material={i % 4 === 0 ? goldStamenMaterial : creamStamenMaterial}
            position={[stamen.x, stamen.y, stamen.z]}
            scale={stamen.scale}
          />
        ))}

        {/* Layered Cream & Champagne-Gold Petals */}
        <group ref={innerRingRef}>
          {renderRing(6, innerPetalGeo, 0.42, 0, innerPetalMaterial, 0.04)}
        </group>
        <group ref={middleRingRef}>
          {renderRing(8, middlePetalGeo, 0.78, Math.PI / 8, middlePetalMaterial, 0)}
        </group>
        <group ref={outerRingRef}>
          {renderRing(10, outerPetalGeo, 1.12, Math.PI / 10, outerPetalMaterial, -0.04)}
        </group>

        {/* Sculpted Obsidian-Gold Calyx Leaves underneath (no green) */}
        {Array.from({ length: 5 }).map((_, idx) => {
          const leafCount = 5;
          const angle = (idx / leafCount) * Math.PI * 2 + 0.3;
          return (
            <group key={`calyx-${idx}`} rotation={[0, angle, 0]} position={[0, -0.1, 0]}>
              <mesh
                geometry={innerPetalGeo}
                material={calyxMaterial}
                rotation={[1.38, 0, 0]}
                scale={[0.85, 0.9, 1]}
              />
            </group>
          );
        })}
      </group>
  );
}

export function FloralHeroCanvas({
  isVisible,
  pointerRef,
}: {
  isVisible: boolean;
  pointerRef: HeroPointerRef;
}) {
  const { isMobile, isLowPower, prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const liteMode = isMobile || isLowPower;
  const dpr: Dpr = isMobile
    ? [1, 1.5]
    : liteMode
      ? 1
      : [1, 1.25];
  const [webGLFailed, setWebGLFailed] = useState(false);
  const contextCleanupRef = useRef<(() => void) | null>(null);

  useEffect(
    () => () => {
      contextCleanupRef.current?.();
    },
    []
  );

  const handleCanvasCreated = (state: { gl: THREE.WebGLRenderer }) => {
    contextCleanupRef.current?.();
    const canvas = state.gl.domElement;
    const handleContextLost = () => setWebGLFailed(true);
    canvas.addEventListener('webglcontextlost', handleContextLost, { once: true });
    contextCleanupRef.current = () => canvas.removeEventListener('webglcontextlost', handleContextLost);
  };

  if (!supportsWebGL || webGLFailed) {
    return <HeroFlowerFallback />;
  }

  return (
    <WebGLErrorBoundary
      fallback={<HeroFlowerFallback />}
      active={isVisible}
      retryOnActivation={isMobile}
    >
      <div
        className="pointer-events-auto absolute inset-0 z-10 opacity-100"
        aria-hidden="true"
      >
        <Canvas
          style={{ touchAction: 'pan-y' }}
          dpr={dpr}
          frameloop="always"
          onCreated={handleCanvasCreated}
          camera={{ position: [0, 0.2, 5.4], fov: isMobile ? 56 : 42 }}
          gl={{
            alpha: true,
            antialias: !liteMode,
            powerPreference: isLowPower ? 'low-power' : 'high-performance',
          }}
        >
          <ambientLight intensity={0.7} color="#F5F1E8" />
          <directionalLight position={[4, 5, 4]} intensity={2.0} color="#F2DE9B" />
          <directionalLight position={[-5, -2, 2]} intensity={0.95} color="#E87532" />
          <pointLight position={[2, 1.2, 2.5]} intensity={1.35} color="#D4AF37" />

          <BloomSculpture
            isMobile={isMobile}
            reducedMotion={prefersReducedMotion}
            pointerRef={pointerRef}
          />
          <HeroFloatingPetals
            count={isMobile ? (isLowPower ? 8 : 14) : 24}
            isMobile={isMobile}
            reducedMotion={prefersReducedMotion}
          />

          {!prefersReducedMotion && (
            <HeroSparkles count={isMobile ? 28 : 55} />
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
