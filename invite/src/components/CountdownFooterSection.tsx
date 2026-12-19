import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SmartImage from './SmartImage';
import { FooterForestArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

function useCountdown(targetISO: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, new Date(targetISO).getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor(diff / 3_600_000) % 24;
  const minutes = Math.floor(diff / 60_000) % 60;
  const seconds = Math.floor(diff / 1_000) % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return { days, hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds), done: diff === 0 };
  /* Displayed as "33D 07H 34M" per spec; seconds tick internally so the minute flips on time. */
}

/**
 * Section 8 — Live countdown & enchanted fairytale footer.
 * Rose pink melts into a starry twilight aurora sky; the illustrated
 * forest-and-palace artwork is feather-blended into its bottom.
 */
export default function CountdownFooterSection() {
  const { days, hours, minutes, done } = useCountdown(weddingConfig.weddingDateISO);

  return (
    <footer className="relative overflow-x-clip bg-[linear-gradient(180deg,#D92878_0%,#8E2A63_34%,#4B2168_68%,#2C1647_100%)]" aria-label="Countdown and closing">
      <div className="relative mx-auto max-w-3xl px-6 pt-24 text-center md:pt-32">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9 }}
          className="font-cormorant text-4xl text-white italic [text-shadow:0_0_24px_rgba(255,214,232,0.65)] md:text-5xl"
        >
          {done ? 'Just married!' : 'The countdown begins'}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.18, duration: 0.9 }}
          className="font-cinzel mt-6 text-[clamp(1.7rem,7vw,3.4rem)] font-medium tracking-[0.14em] text-[#F7EED8] tabular-nums [text-shadow:0_0_28px_rgba(247,220,160,0.55)]"
          aria-live="off"
        >
          {days}D&nbsp;&nbsp;{hours}H&nbsp;&nbsp;{minutes}M
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="font-cormorant mt-4 text-xl text-[#FFD6E8]/90 italic"
        >
          until {weddingConfig.couple.groomName} &amp; {weddingConfig.couple.brideName} say “forever”
        </motion.p>
      </div>

      {/* Fairytale forest & palace artwork, top edge feather-blended into the sky */}
      <div className="relative mt-16 h-[58vh] min-h-[420px] md:h-[72vh]">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_28%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_28%)]">
          <SmartImage
            src={weddingConfig.assets.footerPalace}
            alt="Enchanted forest with blossom trees, a palace and the couple on a white horse"
            className="absolute inset-0 md:hidden"
            fallback={<FooterForestArt mobile />}
          />
          <SmartImage
            src={weddingConfig.assets.footerPalace}
            alt=""
            className="absolute inset-0 hidden md:block"
            fallback={<FooterForestArt />}
          />
        </div>
        {/* Darken the ground so the closing line stays legible over the artwork */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,transparent,rgba(22,10,41,0.55)_55%,rgba(22,10,41,0.92))]"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-9 text-center">
          <p className="font-cormorant text-2xl text-[#F7EED8] italic [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] md:text-3xl">
            {weddingConfig.closingLine}
          </p>
          <div
            className="font-cinzel mt-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E6CFA0]/80 bg-[#2C1647]/55 text-base tracking-widest text-[#E6CFA0] shadow-[0_0_22px_rgba(230,207,160,0.35)] backdrop-blur-sm"
            aria-label={weddingConfig.couple.monogram}
          >
            A·K
          </div>
          <p className="font-cormorant mt-3 max-w-full text-[0.95rem] leading-snug text-[#F7EED8]/75 italic">
            {weddingConfig.couple.groomName} &amp; {weddingConfig.couple.brideName} · Udaipur · 20.11.2027
          </p>
        </div>
      </div>
    </footer>
  );
}
