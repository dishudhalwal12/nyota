import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SmartImage from './SmartImage';
import { HeroPalaceArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/** Deterministic pseudo-random star field */
function seededStars(count: number) {
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    top: rand() * 62,
    size: 1 + rand() * 2.2,
    delay: rand() * 3,
    duration: 2.4 + rand() * 2.4,
  }));
}

/**
 * Section 1 — Enchanted Aurora Palace Hero.
 * Tall mobile stage: starry aurora sky with the couple's names up top,
 * palace + couple walking away revealed at the bottom as you scroll.
 */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const stars = useMemo(() => seededStars(80), []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={ref}
      className="relative min-h-[135vh] overflow-hidden bg-[#24103F] md:min-h-screen"
      aria-label="Wedding hero"
    >
      {/* Aurora sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#2E1A52_0%,#4A2A6E_34%,#7A3E80_58%,#3A1658_100%)]" />
      <div className="pointer-events-none absolute inset-0 mix-blend-screen" aria-hidden="true">
        <div className="animate-drift-slow absolute -top-[10%] left-[8%] h-[46vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.5),transparent)] blur-3xl" />
        <div className="animate-drift-slow absolute top-[6%] right-[4%] h-[40vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(236,72,153,0.45),transparent)] blur-3xl [animation-delay:-6s]" />
        <div className="animate-drift-slow absolute top-[30%] left-[30%] h-[34vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.32),transparent)] blur-3xl [animation-delay:-11s]" />
      </div>

      {/* Twinkling stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full bg-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Names floating in the sky (parallax slower than the ground) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex flex-col items-center px-6 pt-[16vh] text-center md:pt-[13vh]"
      >
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-cinzel pl-[0.18em] text-[clamp(1.55rem,7vw,4.5rem)] font-medium tracking-[0.18em] text-[#F7EED8] [text-shadow:0_0_26px_rgba(247,220,160,0.55),0_2px_10px_rgba(0,0,0,0.45)] md:pl-[0.32em] md:text-7xl md:tracking-[0.32em]"
        >
          {weddingConfig.couple.groomNameCaps}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-cinzel mt-3 text-[clamp(0.7rem,2.6vw,1rem)] tracking-[0.65em] text-[#F2D2A9]/90 [text-shadow:0_0_14px_rgba(242,210,169,0.6)] md:mt-4"
        >
          W E D S
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-cinzel mt-3 pl-[0.18em] text-[clamp(1.55rem,7vw,4.5rem)] font-medium tracking-[0.18em] text-[#F7EED8] [text-shadow:0_0_26px_rgba(247,220,160,0.55),0_2px_10px_rgba(0,0,0,0.45)] md:mt-4 md:pl-[0.32em] md:text-7xl md:tracking-[0.32em]"
        >
          {weddingConfig.couple.brideNameCaps}
        </motion.h1>
      </motion.div>

      {/* Palace + couple artwork, anchored to the bottom (mobile / desktop crops) */}
      <motion.div style={{ y: artY, scale: artScale }} className="absolute inset-x-0 bottom-0 h-[62vh] md:h-[78vh]">
        <SmartImage
          src={weddingConfig.assets.heroMobile}
          alt="Abhishek and Kanika walking towards a palace under an aurora sky"
          eager
          className="absolute inset-0 md:hidden"
          fallback={<HeroPalaceArt />}
        />
        <SmartImage
          src={weddingConfig.assets.heroDesktop}
          alt="Abhishek and Kanika walking towards a palace under an aurora sky"
          eager
          className="absolute inset-0 hidden md:block"
          fallback={<HeroPalaceArt wide />}
        />
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute inset-x-0 bottom-[38vh] z-10 flex flex-col items-center gap-1 text-[#F7EED8]/80 md:bottom-[24vh]"
        aria-hidden="true"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown className="h-6 w-6" strokeWidth={1.5} />
        </motion.span>
      </motion.div>

      {/* Seamless blend into Section 2 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,#3A1658)]" aria-hidden="true" />
    </section>
  );
}
