import { useEffect, useRef } from 'react';

export function useAmbientAudio(enabled) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio('./ambient.mp3');
    audio.loop = true;
    audio.volume = 0.14;
    audioRef.current = audio;

    const playOnFirstInteraction = () => {
      if (!enabled || !audioRef.current) return;
      audioRef.current.play().catch(() => {
        // Autoplay blocked is expected on many browsers.
      });
      window.removeEventListener('pointerdown', playOnFirstInteraction);
      window.removeEventListener('touchstart', playOnFirstInteraction);
    };

    window.addEventListener('pointerdown', playOnFirstInteraction, { once: true });
    window.addEventListener('touchstart', playOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', playOnFirstInteraction);
      window.removeEventListener('touchstart', playOnFirstInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [enabled]);
}
