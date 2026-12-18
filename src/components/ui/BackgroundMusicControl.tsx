import { useEffect, useRef, useState } from 'react';
import { Music2, VolumeX } from 'lucide-react';

const STORAGE_KEY = 'les-fleurs-background-music';
const MUSIC_URL = '/audio/les-fleurs-background.mp3';

function getInitialPreference() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

interface BackgroundMusicControlProps {
  playLabel: string;
  pauseLabel: string;
}

export function BackgroundMusicControl({
  playLabel,
  pauseLabel,
}: BackgroundMusicControlProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [enabled, setEnabled] = useState(getInitialPreference);
  const [started, setStarted] = useState(false);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.12;
    audioRef.current = audio;

    const startOnFirstGesture = () => {
      if (!enabledRef.current || !audio.paused) return;
      if (!audio.src) audio.src = MUSIC_URL;
      void audio.play()
        .then(() => setStarted(true))
        .catch(() => undefined);
    };

    document.addEventListener('pointerdown', startOnFirstGesture, { passive: true });
    document.addEventListener('keydown', startOnFirstGesture);

    return () => {
      document.removeEventListener('pointerdown', startOnFirstGesture);
      document.removeEventListener('keydown', startOnFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    const nextEnabled = !enabled;

    setEnabled(nextEnabled);
    enabledRef.current = nextEnabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextEnabled ? 'on' : 'off');
    } catch {
      // Playback remains available for this session without persistent storage.
    }

    if (!audio) return;

    if (nextEnabled) {
      if (!audio.src) audio.src = MUSIC_URL;
      void audio.play()
        .then(() => setStarted(true))
        .catch(() => setStarted(false));
    } else {
      audio.pause();
      setStarted(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={enabled ? pauseLabel : playLabel}
      aria-pressed={enabled}
      title={enabled ? pauseLabel : playLabel}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/35 bg-noir-800/90 text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300 focus:outline-none focus:ring-1 focus:ring-gold-400/50"
    >
      {enabled ? (
        <Music2
          className={`h-4 w-4 ${started ? 'animate-pulse' : ''}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ) : (
        <VolumeX className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}
