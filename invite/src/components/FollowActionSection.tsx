import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Instagram } from 'lucide-react';
import SmartImage from './SmartImage';
import { InstaCabinetArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Section 7 — "Follow the action" vintage cabinet.
 * Same rose watercolour backdrop as Section 6 so there is no hard break.
 */
export default function FollowActionSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const cabinetScale = useTransform(scrollYProgress, [0.1, 0.6], [0.9, 1.05]);
  const cabinetY = useTransform(scrollYProgress, [0.1, 0.6], [36, -8]);

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip bg-[linear-gradient(180deg,#BE3568_0%,#C93B72_60%,#D92878_100%)] px-6 pt-6 pb-28 text-center"
      aria-label="Follow the action on Instagram"
    >
      <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
        <div className="absolute top-[30%] right-[-10%] h-72 w-72 rounded-full bg-[#FF8FBE] blur-3xl" />
        <div className="absolute bottom-[10%] left-[-8%] h-72 w-72 rounded-full bg-[#F2A7C9] blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-xl flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85 }}
          className="font-cinzel text-xl tracking-[0.18em] text-white whitespace-nowrap md:text-4xl md:tracking-[0.3em]"
        >
          FOLLOW THE ACTION
        </motion.h2>

        <motion.div style={{ scale: cabinetScale, y: cabinetY }} className="mt-10 w-[min(78vw,340px)] will-change-transform md:w-[380px]">
          <SmartImage
            src={weddingConfig.assets.instaCabinet}
            alt="Turquoise and gold vintage cabinet with its doors open"
            className="aspect-[340/320] w-full drop-shadow-[0_26px_30px_rgba(110,10,50,0.4)]"
            fallback={<InstaCabinetArt />}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.85 }}
          className="font-cormorant mt-8 text-xl text-white/92 italic md:text-2xl"
        >
          Click to open our Instagram page
        </motion.p>

        {/* Pulsing ripple target */}
        <motion.a
          href={weddingConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 220, damping: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Open the couple's Instagram page"
          className="relative mt-9 flex h-20 w-20 items-center justify-center"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="animate-ripple absolute inset-0 rounded-full border-2 border-white/80"
              style={{ animationDelay: `${i * 0.85}s` }}
              aria-hidden="true"
            />
          ))}
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#C93B72] shadow-[0_10px_26px_rgba(110,10,50,0.45)]">
            <Instagram className="h-7 w-7" strokeWidth={1.9} />
          </span>
        </motion.a>

        <p className="font-cormorant mt-5 text-lg text-[#FFD6E8] italic">
          Tag {weddingConfig.hashtag} — the best shots get framed.
        </p>
      </div>
    </section>
  );
}
