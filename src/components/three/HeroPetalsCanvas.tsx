import { Canvas } from '@react-three/fiber';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { useDocumentVisibility } from '../../hooks/useDocumentVisibility';
import { HeroFloatingPetals } from './HeroFloatingPetals';

export function HeroPetalsCanvas({ isVisible }: { isVisible: boolean }) {
  const { isLowPower, prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const pageVisible = useDocumentVisibility();
  const animationActive = isVisible && pageVisible && !prefersReducedMotion;

  if (!supportsWebGL || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      <Canvas
        dpr={isLowPower ? 1 : [1, 1.25]}
        frameloop={animationActive ? 'always' : 'demand'}
        camera={{ position: [0, 0.2, 5.4], fov: 56 }}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
        }}
      >
        <HeroFloatingPetals
          count={isLowPower ? 8 : 14}
          isMobile
          reducedMotion={prefersReducedMotion}
        />
      </Canvas>
    </div>
  );
}
