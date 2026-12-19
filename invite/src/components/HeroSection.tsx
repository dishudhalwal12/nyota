import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import weddingConfig from "../data/weddingConfig";
import { useMediaQuery } from "../lib/utils";
import { SmartImage } from "../components/SmartImage";
import { HeroArt } from "../art/HeroArt";

function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[82%] overflow-hidden">
      <div
        className="absolute -left-[18%] top-[2%] h-[46%] w-[86%] opacity-70 blur-[70px] will-change-transform md:left-[6%] md:h-[52%] md:w-[54%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(168,85,247,0.75), rgba(168,85,247,0.18) 55%, transparent 78%)",
          mixBlendMode: "screen",
          animation: "aurora-a 30s ease-in-out infinite",
        }}
      />
      <div
        className="absolute left-[26%] top-[12%] h-[38%] w-[78%] opacity-80 blur-[64px] will-change-transform md:left-[40%] md:top-[6%] md:h-[46%] md:w-[52%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,211,153,0.62), rgba(52,211,153,0.16) 58%, transparent 80%)",
          mixBlendMode: "screen",
          animation: "aurora-b 24s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -right-[16%] top-[30%] h-[30%] w-[72%] opacity-60 blur-[70px] will-change-transform md:right-[2%] md:top-[22%] md:h-[34%] md:w-[40%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(236,72,153,0.55), rgba(236,72,153,0.14) 60%, transparent 82%)",
          mixBlendMode: "screen",
          animation: "aurora-c 36s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-x-0 top-[52%] h-[36%] opacity-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(84,230,164,0.18) 45%, transparent)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "26%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.48], [1, 0.15]);
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "7%"]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const { hero } = weddingConfig;

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="relative isolate min-h-[136svh] overflow-x-clip bg-[#160b28] md:min-h-[100svh]"
    >
      <motion.div
        style={{ y: artY, scale: artScale }}
        className="absolute inset-0 -z-10 origin-bottom will-change-transform"
      >
        <SmartImage
          src={isDesktop ? weddingConfig.assets.heroDesktop : weddingConfig.assets.heroMobile}
          alt=""
          eager
          className="absolute inset-0 h-full w-full"
          fallback={<HeroArt variant={isDesktop ? "desktop" : "mobile"} />}
        />
        <Aurora />
        {/* horizon haze + blend into the royal purple invitation */}
        <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(to_bottom,transparent,rgba(62,26,92,0.55)_58%,#3E1A5C_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(to_bottom,rgba(10,4,20,0.55),transparent)]" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex min-h-[136svh] flex-col items-center px-6 pt-[15svh] text-center md:min-h-[100svh] md:pt-[13vh]"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-royal text-[10px] uppercase tracking-[0.44em] text-gold/80 md:text-[11px]"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.45, ease: [0.19, 0.61, 0.3, 1] }}
          className="mt-6 flex flex-col items-center md:mt-8"
        >
          <h1 className="sr-only">
            {weddingConfig.couple.groom} weds {weddingConfig.couple.bride}
          </h1>

          <span
            aria-hidden="true"
            className="gold-text font-royal text-[clamp(2.55rem,12.5vw,4.6rem)] uppercase leading-[0.92] tracking-[0.16em] drop-shadow-[0_0_26px_rgba(255,231,190,0.28)] md:text-[clamp(3.4rem,6.4vw,6rem)]"
          >
            {weddingConfig.couple.groom}
          </span>

          <span
            aria-hidden="true"
            className="my-3 flex items-center gap-4 text-[#F2DFB4]/85 md:my-4"
          >
            <span className="block h-px w-10 bg-gradient-to-r from-transparent to-[#E6CFA0]/60 md:w-16" />
            <span className="font-royal text-[10px] uppercase tracking-[0.6em] md:text-xs">
              {hero.weds}
            </span>
            <span className="block h-px w-10 bg-gradient-to-l from-transparent to-[#E6CFA0]/60 md:w-16" />
          </span>

          <span
            aria-hidden="true"
            className="gold-text font-royal text-[clamp(2.55rem,12.5vw,4.6rem)] uppercase leading-[0.92] tracking-[0.16em] drop-shadow-[0_0_26px_rgba(255,231,190,0.28)] md:text-[clamp(3.4rem,6.4vw,6rem)]"
          >
            {weddingConfig.couple.bride}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.35 }}
          className="mt-7 flex flex-col items-center gap-2 md:mt-9"
        >
          <div className="flex items-center gap-3 text-gold/85">
            <span className="h-px w-6 bg-gold/40" />
            <span className="font-royal text-[10px] uppercase tracking-[0.36em] md:text-[11px]">
              {hero.date}
            </span>
            <span className="h-px w-6 bg-gold/40" />
          </div>
          <p className="font-display text-[15px] italic tracking-wide text-champagne/70 md:text-base">
            {hero.place}
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="mt-[6svh] flex flex-col items-center gap-3 md:mt-[3.5vh]"
        >
          <span className="font-royal text-[8.5px] uppercase tracking-[0.42em] text-champagne/50 md:text-[9px]">
            {hero.scrollHint}
          </span>
          <span className="scroll-hint-line block h-10 w-px bg-champagne/15" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
