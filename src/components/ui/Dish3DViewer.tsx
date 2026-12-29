import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  RotateCcw,
  ScanLine,
  X,
} from 'lucide-react';
import type { ModelViewerElement } from '@google/model-viewer';
import type { Language } from '../../types/restaurant';
import { useLanguage } from '../../context/LanguageContext';

import '@google/model-viewer';

interface Dish3DViewerProps {
  modelSrc: string | null;
  iosSrc: string | null;
  poster: string;
  dishName: string;
  price: string;
  description: string;
  language: Language;
  onClose: () => void;
}

const INITIAL_ORBIT = '0deg 75deg 105%';

export function Dish3DViewer({
  modelSrc,
  iosSrc,
  poster,
  dishName,
  price,
  description,
  language,
  onClose,
}: Dish3DViewerProps) {
  const { t } = useLanguage();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modelRef = useRef<ModelViewerElement>(null);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);
  const [arAvailable, setArAvailable] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const copy = t.dishViewer;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = closeButtonRef.current?.closest('[role="dialog"]');
      const focusableElements = dialog?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusableElements?.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  useEffect(() => {
    const model = modelRef.current;
    if (!model || !modelSrc) return;

    const handleLoad = () => {
      setModelLoaded(true);
      setArAvailable(model.canActivateAR);
    };
    const handleError = () => setModelFailed(true);
    model.addEventListener('load', handleLoad);
    model.addEventListener('error', handleError);
    if (model.loaded) handleLoad();
    return () => {
      model.removeEventListener('load', handleLoad);
      model.removeEventListener('error', handleError);
    };
  }, [modelSrc]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement !== null);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const rotate = (direction: -1 | 1) => {
    if (!modelRef.current) return;
    const orbit = modelRef.current.getCameraOrbit();
    const nextTheta = orbit.theta + direction * (Math.PI / 4);
    modelRef.current.cameraOrbit = `${(nextTheta * 180) / Math.PI}deg ${(
      (orbit.phi * 180) /
      Math.PI
    ).toFixed(1)}deg ${orbit.radius.toFixed(2)}m`;
  };

  const zoom = (direction: -1 | 1) => {
    if (!modelRef.current) return;
    const orbit = modelRef.current.getCameraOrbit();
    const nextRadius = Math.min(
      Math.max(orbit.radius * (direction > 0 ? 0.8 : 1.25), 0.2),
      20
    );
    modelRef.current.cameraOrbit = `${(orbit.theta * 180) / Math.PI}deg ${(
      (orbit.phi * 180) /
      Math.PI
    ).toFixed(1)}deg ${nextRadius.toFixed(2)}m`;
  };

  const toggleFullscreen = async () => {
    const panel = closeButtonRef.current?.closest<HTMLElement>('[role="dialog"]');
    if (!panel) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (panel.requestFullscreen) await panel.requestFullscreen();
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      onClick={onClose}
      className="safe-area-modal-backdrop fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-noir-950/95 p-3 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      lang={language}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={prefersReducedMotion ? undefined : { scale: 0.97, opacity: 0 }}
        onClick={(event) => event.stopPropagation()}
        className="dish-3d-panel relative grid w-full max-w-6xl overflow-hidden rounded-2xl border border-gold-400/35 bg-noir-900 text-white shadow-luxury sm:rounded-3xl lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-noir-950/85 text-white backdrop-blur-md transition hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="relative flex min-h-[min(56vh,32rem)] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,rgba(212,175,55,0.12),transparent_58%),linear-gradient(145deg,#191714,#090909)] sm:min-h-[25rem] lg:min-h-[38rem]">
          {modelSrc || iosSrc ? (
            <>
              <model-viewer
                ref={modelRef}
                src={modelSrc ?? undefined}
                ios-src={iosSrc ?? undefined}
                poster={poster}
                alt={`${dishName} — ${copy.imageAlt}`}
                camera-controls
                touch-action="pan-y"
                camera-orbit={INITIAL_ORBIT}
                min-camera-orbit="auto auto 0.2m"
                max-camera-orbit="auto auto 20m"
                orbit-sensitivity="0.5"
                shadow-intensity="0.8"
                exposure="1"
                ar
                ar-modes="webxr scene-viewer quick-look"
                ar-scale="fixed"
                ar-placement="floor"
                loading="eager"
                reveal="auto"
                auto-rotate={isAutoRotating && !prefersReducedMotion ? '' : undefined}
                className="dish-3d-model h-full min-h-[min(56vh,32rem)] w-full sm:min-h-[25rem] lg:min-h-[38rem]"
              >
                <button
                  type="button"
                  slot="ar-button"
                  className="absolute bottom-4 left-1/2 z-20 inline-flex min-h-12 -translate-x-1/2 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-noir-900/20 bg-gold-400 px-5 py-3 text-xs font-bold tracking-[0.08em] text-noir-900 shadow-lg transition hover:bg-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6"
                >
                  <ScanLine className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  {copy.viewOnTable}
                </button>
              </model-viewer>
              {!modelSrc && iosSrc && (
                <p className="pointer-events-none absolute inset-x-4 top-4 z-10 mx-auto max-w-md rounded-xl border border-gold-400/25 bg-noir-950/85 px-4 py-3 text-center text-xs leading-relaxed text-warmgray backdrop-blur-md">
                  {copy.arOnlyModel}
                </p>
              )}
              {modelSrc && !modelLoaded && !modelFailed && (
                <div
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-noir-950/20"
                  role="status"
                >
                  <span className="rounded-full border border-gold-400/35 bg-noir-950/75 px-5 py-3 text-sm text-gold-200 backdrop-blur-md">
                    {copy.loading}
                  </span>
                </div>
              )}
              {modelFailed && (
                <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-flame-400/40 bg-noir-950/90 p-4 text-center text-sm text-white sm:inset-x-8 sm:bottom-6">
                  {copy.modelLoadError}
                </div>
              )}
              {modelLoaded && !arAvailable && (
                <p className="absolute inset-x-4 bottom-4 z-10 mx-auto max-w-md text-center text-xs leading-relaxed text-warmgray sm:bottom-6">
                  {copy.arUnavailable}
                </p>
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
              <img
                src={poster}
                alt={copy.imageAlt + ` — ${dishName}`}
                className="h-full max-h-[min(56vh,32rem)] w-full rounded-xl object-contain sm:max-h-[32rem]"
              />
              <div className="absolute inset-x-4 bottom-4 mx-auto max-w-lg rounded-xl border border-gold-400/30 bg-noir-950/90 px-5 py-4 text-center shadow-lg backdrop-blur-md sm:bottom-6">
                <Box className="mx-auto mb-2 h-5 w-5 text-gold-400" strokeWidth={1.5} aria-hidden="true" />
                <p className="font-serif text-lg text-gold-200">{copy.modelUnavailableTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-warmgray">
                  {copy.modelUnavailableDescription}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center border-t border-gold-400/20 p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-9">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
            {copy.title}
          </span>
          <h2 id={titleId} className="mt-3 pr-10 font-serif text-3xl leading-tight text-white sm:text-4xl">
            {dishName}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-warmgray">{description}</p>
          <div className="mt-5 flex items-center justify-between border-y border-gold-400/20 py-3">
            <span className="text-xs uppercase tracking-[0.18em] text-warmgray">{copy.priceLabel}</span>
            <span className="font-serif text-xl font-semibold text-gold-300">{price}</span>
          </div>

          {modelSrc && (
            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
              <button
                type="button"
                onClick={() => rotate(-1)}
                aria-label={copy.rotateLeft}
                title={copy.rotateLeft}
                className="dish-3d-control"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => rotate(1)}
                aria-label={copy.rotateRight}
                title={copy.rotateRight}
                className="dish-3d-control"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => zoom(1)}
                aria-label={copy.zoomIn}
                title={copy.zoomIn}
                className="dish-3d-control"
              >
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => zoom(-1)}
                aria-label={copy.zoomOut}
                title={copy.zoomOut}
                className="dish-3d-control"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (modelRef.current) modelRef.current.cameraOrbit = INITIAL_ORBIT;
                }}
                aria-label={copy.resetView}
                title={copy.resetView}
                className="dish-3d-control"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoRotating((rotating) => !rotating)}
                aria-label={copy.autoRotate}
                aria-pressed={isAutoRotating && !prefersReducedMotion}
                title={copy.autoRotate}
                className={`dish-3d-control ${
                  isAutoRotating && !prefersReducedMotion ? 'border-gold-400 bg-gold-400/15 text-gold-200' : ''
                }`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? copy.exitFullscreen : copy.fullscreen}
            className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold-400/25 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-warmgray transition hover:border-gold-400/70 hover:text-gold-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {isFullscreen ? copy.exitFullscreen : copy.fullscreen}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
