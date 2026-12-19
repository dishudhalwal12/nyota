import { motion } from 'framer-motion';
import SmartImage from './SmartImage';
import { GalleryArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Section 5 — "A message from the couple" & arched photo marquee.
 * Photos peek through scalloped arches cut into a magenta overlay,
 * exactly like the reference template.
 */
export default function CoupleMessageSection() {
  const gallery = weddingConfig.assets.gallery;

  const renderSet = (keyPrefix: string) => (
    <div className="flex shrink-0 items-stretch gap-5 pr-5" aria-hidden={keyPrefix === 'dup'}>
      {gallery.map((src, i) => (
        <div key={`${keyPrefix}-${i}`} className="h-[240px] w-[185px] shrink-0 overflow-hidden shadow-[0_14px_30px_rgba(120,10,55,0.35)] ring-1 ring-white/25 md:h-[300px] md:w-[232px]">
          <SmartImage
            src={src}
            alt={i === 0 ? `Photo ${i + 1} of the couple` : ''}
            className="h-full w-full"
            fallback={<GalleryArt index={i} />}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className="pink-floral-bg relative overflow-x-clip pt-20 pb-4 md:pt-24" aria-label="A message from the couple">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-cormorant text-4xl text-[#FFD6E8] italic md:text-5xl"
        >
          A message from the couple
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.18, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          className="font-cormorant mx-auto mt-7 max-w-2xl text-[1.3rem] leading-relaxed text-white/95 md:text-[1.45rem]"
        >
          {weddingConfig.coupleMessage}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="font-cormorant mt-6 text-2xl text-[#FFD6E8] italic"
        >
          — {weddingConfig.couple.groomName} &amp; {weddingConfig.couple.brideName}
        </motion.p>
      </div>

      {/* Arched photo strip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
        className="marquee-hover relative mt-14"
      >
        {/* Scalloped arch mask in section magenta */}
        <svg
          viewBox="0 0 1200 64"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 w-full md:h-16"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            fill="#D92878"
            d="M0 0 H1200 V64 H0 Z
               M70 64 A58 58 0 0 1 186 64 Z
               M270 64 A58 58 0 0 1 386 64 Z
               M470 64 A58 58 0 0 1 586 64 Z
               M670 64 A58 58 0 0 1 786 64 Z
               M870 64 A58 58 0 0 1 986 64 Z
               M1070 64 A58 58 0 0 1 1186 64 Z"
          />
        </svg>

        <div className="no-scrollbar overflow-x-auto overflow-y-hidden pb-2">
          <div className="animate-marquee flex w-max pt-2 will-change-transform">
            {renderSet('a')}
            {renderSet('dup')}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
