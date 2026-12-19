import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SmartImage from './SmartImage';
import { CameoScene, GaneshaArt, GoldCameoFrame } from './Artwork';
import { weddingConfig, type WeddingEvent } from '../data/weddingConfig';

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.16, duration: 0.85, ease: [0.22, 0.61, 0.36, 1] as const },
  }),
};

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
      className="flex flex-col items-center text-center"
    >
      {/* Ornate gold cameo portrait */}
      <motion.div
        whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="animate-float-gentle relative aspect-[3/4] w-[min(64vw,250px)]"
        style={{ animationDelay: `${index * 0.7}s` }}
      >
        <SmartImage
          src={event.image}
          alt={`${event.name} artwork`}
          className="absolute inset-0 rounded-[50%] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
          fallback={<CameoScene scene={event.scene} />}
        />
        <SmartImage
          src={weddingConfig.assets.goldCameoFrame}
          alt=""
          className="absolute -inset-[3%] rounded-[50%]"
          fallback={<GoldCameoFrame />}
        />
      </motion.div>

      <h3 className="font-cormorant mt-7 text-4xl leading-none font-medium text-[#F2D2A9] italic md:text-[2.6rem]">
        {event.name}
      </h3>
      <p className="font-cormorant mt-3 text-lg leading-snug text-[#F7EED8]/90 md:text-xl">
        {event.date}
        <br />
        {event.venue}
        <br />
        {event.time}
      </p>
      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="group font-cormorant mt-3 inline-flex items-center gap-1.5 text-lg text-[#E6CFA0] italic underline decoration-[#E6CFA0]/50 underline-offset-4 transition-colors hover:text-[#F7EED8] hover:decoration-[#F7EED8]"
      >
        <MapPin className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" strokeWidth={1.8} />
        See the route
      </a>
    </motion.article>
  );
}

/**
 * Section 2 — Royal purple damask invite & cameo event timeline.
 */
export default function DamaskInviteSection() {
  const c = weddingConfig;

  return (
    <section className="damask-bg relative overflow-x-clip px-6 pt-20 pb-24 md:pt-28" aria-label="Wedding invitation and events">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={0}
          className="font-devanagari text-xl text-[#E6CFA0] md:text-2xl"
        >
          {c.invocation}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
          className="mt-5 w-36 md:w-44"
        >
          <SmartImage src={c.assets.ganeshaEmblem} alt="Lord Ganesha emblem" className="aspect-square w-full" fallback={<GaneshaArt />} />
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={1}
          className="font-cormorant mt-7 text-xl text-[#F7EED8]/85 italic md:text-2xl"
        >
          {c.blessingsOf
            ? `${c.blessingsOf.charAt(0).toUpperCase()}${c.blessingsOf.slice(1)}`
            : ''}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={2}
          className="font-cormorant mt-2 space-y-0.5 text-[1.35rem] leading-snug font-medium text-[#F7EED8] md:text-3xl"
        >
          {c.grandparents.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={3}
          className="font-cormorant mt-3 text-xl text-[#F2D2A9]/80 italic"
        >
          {c.groomParentsLabel}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={4}
          className="font-cormorant mt-1 space-y-0.5 text-[1.35rem] leading-snug font-medium text-[#F7EED8] md:text-3xl"
        >
          {c.groomParents.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={5}
          className="font-cormorant mt-10 space-y-1 text-xl text-[#F7EED8]/85 md:text-2xl"
        >
          <p className="italic">
            cordially <span className="font-cinzel text-[#F2D2A9] not-italic tracking-[0.2em]">INVITE&nbsp;YOU</span>
          </p>
          <p className="italic">{c.inviteYouTo}</p>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={6}
          className="font-cinzel mt-8 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 text-[clamp(1.3rem,6vw,2.25rem)] tracking-[0.16em] text-[#F7EED8] md:text-6xl md:tracking-[0.25em]"
        >
          <span className="whitespace-nowrap">{c.couple.groomName.toUpperCase()}</span>
          <span className="text-[#F2D2A9]">&amp;</span>
          <span className="whitespace-nowrap">{c.couple.brideName.toUpperCase()}</span>
        </motion.h2>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={7}
          className="font-cormorant mt-8 space-y-1 text-xl text-[#F7EED8]/85 md:text-2xl"
        >
          <p className="text-[#F2D2A9]/75 italic">together with their parents</p>
          {c.brideParents.map((n) => (
            <p key={n} className="font-medium text-[#F7EED8]">
              {n}
            </p>
          ))}
          <p className="pt-3 italic">{c.onTheFollowingEvents}</p>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mt-10 flex items-center gap-3" aria-hidden="true"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#E6CFA0]/80 md:w-24" />
          <span className="text-[#E6CFA0]">✦</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#E6CFA0]/80 md:w-24" />
        </motion.div>
      </div>

      {/* Cameo event timeline */}
      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {c.events.map((event, i) => (
          <EventCard key={event.name} event={event} index={i} />
        ))}
      </div>
    </section>
  );
}
