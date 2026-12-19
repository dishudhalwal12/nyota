import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import weddingConfig from "../data/weddingConfig";
import { cn } from "../lib/cn";

export function FloatingMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [hintOpen, setHintOpen] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = weddingConfig.music.volume;
  }, []);

  useEffect(() => {
    if (!hintOpen) return;
    const timer = window.setTimeout(() => setHintOpen(false), 11_000);
    return () => window.clearTimeout(timer);
  }, [hintOpen]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHintOpen(false);

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setUnavailable(true);
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.music.src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />

      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 md:bottom-auto md:top-6 md:right-6">
        <div
          className={cn(
            "pointer-events-none flex items-center gap-2 rounded-full border border-white/15 bg-[#2A1040]/60 px-3 py-1.5 backdrop-blur-md transition-all duration-700",
            hintOpen && !unavailable
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-2 opacity-0",
          )}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-signal opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-signal" />
          </span>
          <span className="whitespace-nowrap font-royal text-[8.5px] uppercase tracking-[0.22em] text-champagne/80">
            {weddingConfig.music.hint}
          </span>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the wedding music" : "Play the wedding music"}
          aria-pressed={playing}
          title={unavailable ? "Music" : weddingConfig.music.title}
          className={cn(
            "relative grid h-12 w-12 place-items-center rounded-full text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out",
            "bg-[#52E028] hover:scale-[1.06] active:scale-95",
            playing && "music-pulse",
          )}
        >
          {playing ? (
            <Pause className="h-[18px] w-[18px] drop-shadow-sm" strokeWidth={2.2} fill="currentColor" />
          ) : (
            <Play
              className="ml-[2px] h-[18px] w-[18px] drop-shadow-sm"
              strokeWidth={2.2}
              fill="currentColor"
            />
          )}
        </button>
      </div>
    </>
  );
}

export default FloatingMusicPlayer;
