import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Floating lime-green music controller (Section 2 spec).
 * Bottom-right on mobile, top-right on desktop. Starts on first toggle,
 * which keeps it inside browser autoplay policies.
 */
export default function FloatingMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setShowHint(false), 9000);
    return () => window.clearTimeout(t);
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setShowHint(false);
    } catch {
      /* Autoplay policy / missing track — stay paused, icon stays honest. */
      setPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 md:bottom-auto md:top-6 md:right-6">
      <AnimatePresence>
        {showHint && !playing && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="pointer-events-none rounded-full border border-white/25 bg-[#2C1647]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#F7EED8] shadow-lg backdrop-blur-md"
          >
            Tap for music
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}
        whileTap={{ scale: 0.9 }}
        className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-[#52E028] text-white shadow-[0_6px_20px_rgba(82,224,40,0.45)] transition-transform hover:scale-105 ${
          playing ? 'animate-music-pulse' : ''
        }`}
      >
        {playing ? (
          <Pause className="h-5 w-5 fill-white" strokeWidth={0} />
        ) : (
          <Play className="ml-0.5 h-5 w-5 fill-white" strokeWidth={0} />
        )}
      </motion.button>

      <audio ref={audioRef} src={weddingConfig.musicSrc} loop preload="none" />
    </div>
  );
}
