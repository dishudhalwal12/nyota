import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SmartImage from './SmartImage';
import { MandalaArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Section 3 — Scroll-animated envelope & map card (signature interaction).
 * Tall sticky stage: as you scroll, the parchment card slides down and
 * tucks behind the blush envelope's front pocket. Whole assembly is
 * clickable and opens the main venue on Google Maps.
 *
 * NOTE: no ancestor may use overflow-hidden (use overflow-x-clip only),
 * or position:sticky breaks.
 */
export default function EnvelopeMapSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  /* Card starts peeking above the pocket, tucks in by 75% of the scroll */
  const cardY = useTransform(scrollYProgress, [0, 0.75], ['-3%', '24%']);
  const cardScale = useTransform(scrollYProgress, [0, 0.75], [1, 0.965]);
  const sealScale = useTransform(scrollYProgress, [0.55, 0.8], [1, 1.12]);
  const hintOpacity = useTransform(scrollYProgress, [0.7, 0.95], [0.55, 1]);

  return (
    <section ref={ref} className="damask-bg relative h-[160vh]" aria-label="Open the venue map">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6">
        <a
          href={weddingConfig.mainVenueMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="group relative block w-[min(80vw,330px)] cursor-pointer select-none md:w-[360px]"
          aria-label="Open the wedding venue in Google Maps"
        >
          {/* Envelope assembly */}
          <div className="relative aspect-[3/4.1] w-full">
            {/* Envelope back wall (behind the card) */}
            <div className="absolute inset-x-0 bottom-0 h-[80%] rounded-b-2xl bg-gradient-to-b from-[#DFA3A9] to-[#E8B4B8] shadow-[0_24px_50px_rgba(0,0,0,0.4)]" />
            <div
              className="absolute inset-x-0 bottom-0 h-[80%] rounded-b-2xl opacity-60"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1.4px), radial-gradient(rgba(160,80,90,0.25) 1px, transparent 1.4px)',
                backgroundSize: '14px 14px, 22px 22px',
                backgroundPosition: '0 0, 7px 9px',
              }}
              aria-hidden="true"
            />

            {/* Flap peak peeking behind the card */}
            <div
              className="absolute left-1/2 top-[1%] h-[10%] w-[46%] -translate-x-1/2 bg-[#DFA3A9] shadow-md"
              style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
              aria-hidden="true"
            />

            {/* Parchment map card (z-10) — slides into the pocket */}
            <motion.div
              style={{ y: cardY, scale: cardScale }}
              className="absolute left-1/2 top-[4%] z-10 w-[80%] -translate-x-1/2 will-change-transform"
            >
              <div className="flex aspect-[3/3.5] flex-col items-center justify-center gap-3.5 rounded-[4px] bg-[#F3E8D8] px-6 py-5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ring-[#D9C3A3]">
                <div className="h-16 w-16 opacity-90 md:h-20 md:w-20" aria-hidden="true">
                  <SmartImage src={weddingConfig.assets.mapMandala} alt="" className="h-full w-full" fallback={<MandalaArt />} />
                </div>
                <p className="font-cinzel text-[0.95rem] leading-relaxed tracking-[0.18em] text-[#7A5A33] md:text-lg">
                  CLICK BELOW
                  <br />
                  TO OPEN
                  <br />
                  THE MAP
                </p>
                <p className="font-cormorant text-base text-[#9A7A52] italic">The Leela Palace Courtyard, Udaipur</p>
              </div>
            </motion.div>

            {/* Envelope front pocket (z-20) with V-flap lip */}
            <div className="absolute inset-x-0 bottom-0 z-20 h-[64%]">
              <SmartImage
                src={weddingConfig.assets.envelopePocket}
                alt="Blush pink envelope with a gold wax seal"
                className="absolute inset-0"
                fallback={
                  <div
                    className="h-full w-full bg-gradient-to-b from-[#F0C0C6] via-[#E8B4B8] to-[#DBA0A6] shadow-[0_-6px_24px_rgba(120,40,60,0.25),inset_0_0_0_1px_rgba(255,255,255,0.35)]"
                    style={{ clipPath: 'polygon(0 26%, 50% 54%, 100% 26%, 100% 100%, 0 100%)' }}
                    aria-hidden="true"
                  />
                }
              />
              {/* Pocket paper texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                  clipPath: 'polygon(0 26%, 50% 54%, 100% 26%, 100% 100%, 0 100%)',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1.4px), radial-gradient(rgba(160,80,90,0.22) 1px, transparent 1.4px)',
                  backgroundSize: '13px 13px, 21px 21px',
                  backgroundPosition: '0 0, 6px 8px',
                }}
                aria-hidden="true"
              />
              {/* Gold wax seal medallion */}
              <motion.div
                style={{ scale: sealScale }}
                className="absolute left-1/2 top-[42%] z-30 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full shadow-[0_4px_14px_rgba(120,80,20,0.45)] ring-2 ring-[#8A6A2F]/70 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              >
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#F9E79A,#E9C46A_45%,#B98A2F)]" />
                <span className="font-cinzel relative text-sm font-bold tracking-widest text-[#7A5514]">A·K</span>
              </motion.div>
            </div>
          </div>
        </a>

        <motion.p
          style={{ opacity: hintOpacity }}
          className="font-cormorant mt-10 text-center text-lg text-[#F7EED8]/85 italic"
        >
          Keep scrolling — watch the letter slip inside, then tap to open the map
        </motion.p>
      </div>
    </section>
  );
}
