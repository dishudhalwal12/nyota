import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import weddingConfig from "../data/weddingConfig";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { CabinetArt } from "../art/Objects";

export function FollowActionSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0.1, 0.8], [0.94, 1.05]);
  const y = useTransform(scrollYProgress, [0.1, 0.8], [14, -14]);
  const { instagram } = weddingConfig;

  return (
    <section
      ref={ref}
      id="instagram"
      className="relative isolate overflow-x-clip bg-[#C93B72] py-16 md:py-20"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#C93B72_0%,#cd3f76_30%,#b02f62_80%,#C93B72_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(45%_35%_at_80%_20%,rgba(255,190,215,0.22),transparent_65%),radial-gradient(40%_30%_at_15%_30%,rgba(120,20,70,0.25),transparent_70%)] grain" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(to_top,#C93B72_30%,rgba(201,59,114,0)_100%)]" />
      </div>

      <div className="relative mx-auto flex max-w-[560px] flex-col items-center px-6 text-center">
        <Reveal>
          <h2 className="font-royal text-[17px] uppercase tracking-[0.34em] text-[#FFE6F0] md:text-[22px]">
            {instagram.heading}
          </h2>
        </Reveal>

        <motion.div
          style={{ scale, y }}
          className="relative mt-7 w-[190px] will-change-transform md:mt-9 md:w-[268px]"
        >
          <span className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(closest-side,rgba(255,235,245,0.28),transparent_72%)]" />
          <SmartImage
            src={weddingConfig.assets.instaCabinet}
            alt="A turquoise and gold cabinet, open to our Instagram"
            className="aspect-[340/400] w-full"
            fallback={<CabinetArt className="h-full w-full" />}
            fallbackClassName="[&>svg]:h-full [&>svg]:w-full"
          />
        </motion.div>

        <Reveal delay={0.1} className="mt-6 md:mt-8">
          <p className="font-display text-[14px] italic text-[#FFE6F0]/75 md:text-[16px]">
            {instagram.subtitle}
          </p>

          <a
            href={instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${instagram.handle} on Instagram`}
            className="group relative mx-auto mt-5 grid h-[74px] w-[74px] place-items-center rounded-full md:h-[86px] md:w-[86px]"
          >
            <span className="absolute inset-0 rounded-full border border-white/70" />
            <span className="absolute inset-[9px] rounded-full border border-white/40" />
            <span className="ripple-ring" />
            <span className="ripple-ring" style={{ animationDelay: "1.1s" }} />
            <span className="ripple-ring" style={{ animationDelay: "2.2s" }} />
            <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white/95 text-[#C93B72] shadow-[0_10px_24px_-8px_rgba(60,10,40,0.6)] transition-transform duration-500 group-hover:scale-110 md:h-12 md:w-12">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17" cy="7" r="1.2" fill="currentColor" />
              </svg>
            </span>
          </a>

          <p className="mt-4 font-royal text-[8px] uppercase tracking-[0.34em] text-[#FFE6F0]/55">
            {instagram.handle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default FollowActionSection;
