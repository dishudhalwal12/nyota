import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import weddingConfig from "../data/weddingConfig";
import { DamaskBg } from "../art/Damask";
import { Mandala } from "../art/Emblem";

function WaxSeal() {
  return (
    <svg viewBox="0 0 120 120" className="h-[74px] w-[74px] md:h-[86px] md:w-[86px]" aria-hidden="true">
      <defs>
        <radialGradient id="seal-face" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f6d79a" />
          <stop offset="0.45" stopColor="#d9a952" />
          <stop offset="0.8" stopColor="#a06f28" />
          <stop offset="1" stopColor="#6f4818" />
        </radialGradient>
        <linearGradient id="seal-rim" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#fff3cd" />
          <stop offset="0.5" stopColor="#c79a45" />
          <stop offset="1" stopColor="#8a5f20" />
        </linearGradient>
      </defs>
      <g>
        {Array.from({ length: 24 }).map((_, i) => (
          <ellipse
            key={i}
            cx="60"
            cy="16"
            rx="7.5"
            ry="12"
            fill="url(#seal-rim)"
            transform={`rotate(${i * 15} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="40" fill="url(#seal-face)" />
        <circle cx="60" cy="60" r="40" fill="none" stroke="#6f4818" strokeWidth="1.2" opacity="0.5" />
        <circle cx="60" cy="60" r="33" fill="none" stroke="#f8e6bb" strokeWidth="1" opacity="0.6" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={60 + Math.cos(a) * 36}
              cy={60 + Math.sin(a) * 36}
              r="1.3"
              fill="#fff3cd"
              opacity="0.8"
            />
          );
        })}
        <text
          x="60"
          y="59"
          textAnchor="middle"
          fontFamily="Cinzel, serif"
          fontSize="13"
          letterSpacing="2"
          fill="#4a2c08"
          opacity="0.9"
        >
          A · K
        </text>
        <path d="M44 72 H76" stroke="#4a2c08" strokeWidth="0.8" opacity="0.5" />
        <text
          x="60"
          y="83"
          textAnchor="middle"
          fontFamily="Cinzel, serif"
          fontSize="5"
          letterSpacing="1.6"
          fill="#4a2c08"
          opacity="0.7"
        >
          2027
        </text>
      </g>
    </svg>
  );
}

export function EnvelopeMapSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const cardY = useTransform(scrollYProgress, [0, 0.78], [0, reduce ? 0 : 302]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.78], [-1.4, 0.4]);
  const cardScale = useTransform(scrollYProgress, [0, 0.78], [1, 0.95]);
  const envelopeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -14]);
  const envelopeScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.03]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.55, 0.75]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18, 0.5], [1, 1, 0]);
  const sealOpacity = useTransform(scrollYProgress, [0, 0.55, 0.8], [1, 1, 0.35]);

  const { map } = weddingConfig;

  return (
    <section
      ref={ref}
      id="venue"
      className="relative isolate h-[152svh] overflow-x-clip bg-[#3E1A5C]"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_45%,#4d2372_0%,#3E1A5C_55%,#2f1145_100%)]" />
        <div className="absolute inset-0 opacity-[0.4]">
          <DamaskBg className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(to_bottom,#3E1A5C_8%,rgba(62,26,92,0.7)_55%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_top,#331147,transparent)]" />
      </div>

      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-x-clip px-6 py-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-royal text-[9px] uppercase tracking-[0.42em] text-gold/70"
        >
          {map.caption}
        </motion.p>

        <motion.div
          style={{ y: envelopeY, scale: envelopeScale }}
          className="relative mt-6 w-[292px] will-change-transform sm:w-[330px] md:mt-8 md:w-[430px]"
        >
          <div className="relative h-[400px] overflow-hidden rounded-[16px]">
            {/* envelope back */}
            <div className="absolute inset-x-0 bottom-0 top-[38%] rounded-[16px] bg-[linear-gradient(160deg,#f0c3c4_0%,#e3a9ae_42%,#c88c96_100%)] shadow-[0_30px_60px_-24px_rgba(20,5,30,0.65)]">
              <div className="absolute inset-x-0 top-0 h-px bg-[#ffdcda]/60" />
              <div className="absolute inset-0 rounded-[16px] bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.22),transparent_60%)]" />
              <div className="absolute inset-x-0 top-[38%] h-px bg-[#a86e79]/30" />
            </div>

            <motion.div style={{ opacity: glow }} className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,206,222,0.34),transparent_72%)] blur-2xl" />
            </motion.div>

            {/* parchment card */}
            <motion.div
              style={{ y: cardY, rotate: cardRotate, scale: cardScale }}
              className="absolute left-1/2 top-[2%] z-10 w-[78%] -translate-x-1/2 will-change-transform"
            >
              <div className="paper-grain relative overflow-hidden rounded-[3px] bg-[linear-gradient(170deg,#F8F0DF_0%,#F3E8D8_55%,#EBDCC4_100%)] px-5 pb-6 pt-7 shadow-[0_18px_40px_-14px_rgba(40,10,40,0.55)]">
                <div className="absolute inset-[6px] rounded-[2px] border border-[#b99358]/40" />
                <div className="absolute inset-[9px] rounded-[2px] border border-[#b99358]/20" />
                {[
                  "left-2 top-2",
                  "right-2 top-2",
                  "left-2 bottom-2",
                  "right-2 bottom-2",
                ].map((pos) => (
                  <span key={pos} className={`absolute ${pos} h-2 w-2 rotate-45 border border-[#a9803c]/50`} />
                ))}

                <div className="relative flex flex-col items-center text-center">
                  <p className="font-royal text-[6.5px] uppercase tracking-[0.34em] text-[#8a6a3a] md:text-[7px]">
                    The wedding of
                  </p>
                  <p className="mt-2 font-display text-[17px] italic leading-tight text-[#4c3420] md:text-[19px]">
                    {weddingConfig.couple.groom}
                    <span className="mx-1 text-[#a9803c]">&amp;</span>
                    {weddingConfig.couple.bride}
                  </p>
                  <Mandala className="mt-3 w-[54px] opacity-90 md:w-[62px]" />
                  <p className="mt-3 font-royal text-[8px] uppercase leading-[1.9] tracking-[0.24em] text-[#4c3420] md:text-[9px]">
                    Click below to
                    <br />
                    open the map
                  </p>
                  <div className="mt-3 h-px w-10 bg-[#a9803c]/50" />
                  <p className="mt-2 font-display text-[10px] italic text-[#6a4d33] md:text-[11px]">
                    {map.venue}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* envelope pocket front */}
            <div className="absolute inset-x-0 bottom-0 z-20 h-[54%] grain">
              <svg
                viewBox="0 0 400 216"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_-8px_18px_rgba(60,20,50,0.18)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="env-front" x1="0.1" y1="0" x2="0.7" y2="1">
                    <stop offset="0" stopColor="#f2c7c8" />
                    <stop offset="0.45" stopColor="#e3a9ae" />
                    <stop offset="1" stopColor="#c98d97" />
                  </linearGradient>
                  <linearGradient id="env-v" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d394a0" />
                    <stop offset="1" stopColor="#e6b0b5" />
                  </linearGradient>
                </defs>
                <path d="M0 216 V0 L200 118 L400 0 V216 Z" fill="url(#env-front)" />
                <path d="M0 0 L200 118 L400 0" fill="none" stroke="#f7d3d2" strokeWidth="3" opacity="0.9" />
                <path d="M0 0 L200 118 L400 0" fill="none" stroke="#a86e79" strokeWidth="1" opacity="0.4" />
                <path d="M0 0 L200 118 L0 216 Z" fill="#ffffff" opacity="0.06" />
                <path d="M400 0 L200 118 L400 216 Z" fill="#4b1a2a" opacity="0.06" />
                <path d="M0 0 L200 118 L400 0" fill="url(#env-v)" opacity="0.18" />
              </svg>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(120,50,80,0.18)_100%)]" />
            </div>

            {/* wax seal */}
            <motion.div
              style={{ opacity: sealOpacity }}
              className="absolute bottom-[26%] left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_8px_16px_rgba(50,15,30,0.45)]"
            >
              <WaxSeal />
            </motion.div>
          </div>

          <a
            href={map.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${map.venue} in Google Maps`}
            className="absolute inset-0 z-40 rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="sr-only">Open the venue map</span>
          </a>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="mt-7 flex flex-col items-center gap-2 md:mt-9"
        >
          <span className="font-royal text-[8px] uppercase tracking-[0.38em] text-champagne/45">
            Scroll to open
          </span>
          <span className="scroll-hint-line block h-8 w-px bg-champagne/15" />
        </motion.div>
      </div>
    </section>
  );
}

export default EnvelopeMapSection;
