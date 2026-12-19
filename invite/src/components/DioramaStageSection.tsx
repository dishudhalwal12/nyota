import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SmartImage from './SmartImage';
import { DomeGazeboArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Section 4 — 3D perspective stage, "Meet the Bride & Groom".
 * CSS clip-path trapezoidal walls/floor build a genuine diorama room;
 * the porcelain gazebo dome sits on the floor plane and scales up
 * subtly as you scroll past it.
 */
export default function DioramaStageSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const domeScale = useTransform(scrollYProgress, [0.15, 0.75], [0.94, 1.03]);
  const domeY = useTransform(scrollYProgress, [0.15, 0.75], [24, -10]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#FAF3ED]"
      aria-label="Meet the bride and groom"
    >
      {/* Ceiling trapezoid */}
      <div
        className="absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b from-[#FF7DBE] to-[#FF54A8]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)' }}
        aria-hidden="true"
      />
      {/* Left perspective wall */}
      <div
        className="absolute inset-y-0 left-0 w-[17%] bg-gradient-to-r from-[#E6398C] via-[#FF54A8] to-[#FF7DBE] md:w-[23%]"
        style={{ clipPath: 'polygon(0 0, 100% 13%, 100% 87%, 0 100%)' }}
        aria-hidden="true"
      />
      {/* Right perspective wall */}
      <div
        className="absolute inset-y-0 right-0 w-[17%] bg-gradient-to-l from-[#E6398C] via-[#FF54A8] to-[#FF7DBE] md:w-[23%]"
        style={{ clipPath: 'polygon(0 13%, 100% 0, 100% 100%, 0 87%)' }}
        aria-hidden="true"
      />
      {/* Floor plane */}
      <div
        className="absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,#B49CAE_0%,#9E8C99_45%,#7E6E7E_100%)]"
        style={{ clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />
      {/* Soft corner shadows where walls meet */}
      <div
        className="pointer-events-none absolute inset-y-0 left-[17%] w-10 bg-gradient-to-r from-black/15 to-transparent md:left-[23%]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-[17%] w-10 bg-gradient-to-l from-black/15 to-transparent md:right-[23%]"
        aria-hidden="true"
      />

      <div className="relative flex min-h-[92svh] flex-col items-center px-6 pt-[clamp(120px,18svh,190px)] md:min-h-[100svh]">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="font-cinzel text-[0.72rem] tracking-[0.55em] text-[#9A7A6E] md:text-sm"
        >
          MEET THE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-cormorant mt-3 text-center leading-[0.95]"
        >
          <span className="block text-6xl font-medium text-[#D82B78] italic md:text-7xl">Bride</span>
          <span className="my-1 block text-3xl text-[#E9A13B] italic md:text-4xl">&amp;</span>
          <span className="block text-6xl font-medium text-[#E7548C] italic md:text-7xl">Groom</span>
        </motion.h2>

        {/* Porcelain gazebo dome centerpiece on the floor plane */}
        <motion.div style={{ scale: domeScale, y: domeY }} className="relative z-10 mt-auto w-[min(76vw,340px)] pb-[clamp(28px,7svh,80px)] will-change-transform md:w-[400px]">
          <SmartImage
            src={weddingConfig.assets.brideGroomDome}
            alt="Ivory and gold porcelain gazebo music box with the couple's figurines"
            className="aspect-[320/360] w-full drop-shadow-[0_24px_28px_rgba(90,40,70,0.35)]"
            fallback={<DomeGazeboArt />}
          />
        </motion.div>
      </div>

      {/* Feather into Section 5's magenta */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(180deg,transparent,rgba(217,40,120,0.35))]" aria-hidden="true" />
    </section>
  );
}
