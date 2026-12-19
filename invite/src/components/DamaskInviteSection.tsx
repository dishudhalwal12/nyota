import { motion } from "framer-motion";
import weddingConfig from "../data/weddingConfig";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { DamaskBg } from "../art/Damask";
import { GaneshaEmblem } from "../art/Emblem";
import { CameoFrame } from "../art/CameoFrame";
import { Portrait } from "../art/Portrait";
import { Ornament } from "../art/common";
import { cn } from "../lib/cn";

function NameLine({ names }: { names: readonly string[] }) {
  return (
    <p className="font-display text-[17px] italic leading-relaxed text-champagne/80 md:text-[19px]">
      {names[0]}
      <span className="mx-2 text-gold/60">&amp;</span>
      {names[1]}
    </p>
  );
}

function EventCameo({
  event,
  index,
}: {
  event: (typeof weddingConfig.events)[number];
  index: number;
}) {
  return (
    <motion.div
      whileHover={{ y: -7, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="relative mx-auto w-full max-w-[258px] md:max-w-[290px]"
    >
      <div className="relative aspect-[3/4] w-full">
        <div className="absolute inset-x-[11.8%] bottom-[5%] top-[28.4%] overflow-hidden rounded-[50%] bg-[#2a1040] shadow-[inset_0_0_40px_rgba(20,6,32,0.65)]">
          <SmartImage
            src={event.image}
            alt={`${event.name} portrait`}
            className="h-full w-full"
            imageClassName="scale-[1.02]"
            fallback={<Portrait variant={event.art} seed={index + 2} />}
            fallbackClassName="[&>svg]:h-full [&>svg]:w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_30%,transparent_45%,rgba(30,8,40,0.55)_100%)]" />
        </div>
        <CameoFrame className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_16px_26px_rgba(20,6,30,0.35)]" />
      </div>
    </motion.div>
  );
}

export function DamaskInviteSection() {
  const { invitation, events } = weddingConfig;

  return (
    <section
      id="invitation-details"
      className="relative isolate overflow-x-clip bg-[#3E1A5C] pb-24 pt-16 md:pb-32 md:pt-20"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,#4b2170_0%,#3E1A5C_58%,#331249_100%)]" />
        <div className="absolute inset-0 opacity-[0.75]">
          <DamaskBg className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(65%_45%_at_50%_38%,rgba(255,205,235,0.07),transparent_70%)] grain" />
      </div>

      {/* top blend from the hero */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-36 bg-[linear-gradient(to_bottom,#3E1A5C,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,#3E1A5C_20%,transparent)]" />

      <div className="relative mx-auto max-w-[640px] px-6 md:max-w-[680px]">
        <Reveal>
          <p className="text-center font-hindi text-[15px] tracking-[0.12em] text-gold md:text-[17px]">
            {invitation.invocation}
          </p>
        </Reveal>

        <Reveal delay={0.15} y={18}>
          <GaneshaEmblem className="mx-auto mt-5 w-[132px] md:w-[150px]" />
        </Reveal>

        <Reveal delay={0.05} className="mt-7 text-center md:mt-9">
          <p className="font-display text-[16px] italic text-champagne/70 md:text-lg">
            {invitation.blessingLabel}
          </p>
          <div className="mt-3 flex flex-col items-center gap-0.5">
            <NameLine names={invitation.grandparents} />
            <span className="my-2 block h-px w-10 bg-gold/35" />
            <p className="font-display text-[15px] italic text-champagne/55 md:text-base">
              {invitation.parentsLabel}
            </p>
            <NameLine names={invitation.groomParents} />
            <NameLine names={invitation.brideParents} />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center md:mt-12">
          <Ornament width={190} color="#E6CFA0" />
          <h2 className="mt-5 font-royal text-[30px] uppercase leading-none tracking-[0.3em] text-champagne md:text-[44px]">
            {invitation.heading}
          </h2>
          <p className="mt-5 max-w-[420px] text-center font-display text-[16px] italic leading-relaxed text-champagne/70 md:text-[18px]">
            {invitation.requestLine}
          </p>
          <p className="mt-4 text-center font-display text-[17px] italic text-champagne/85 md:text-[19px]">
            {invitation.brideParents[0]}
            <span className="mx-2 text-gold/60">&amp;</span>
            {invitation.brideParents[1]}
          </p>
          <p className="mt-8 font-royal text-[9px] uppercase tracking-[0.38em] text-gold/70 md:text-[10px]">
            {invitation.eventsLine}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-7 text-center md:mt-9">
          <h3 className="font-display text-[52px] italic leading-[1.05] text-[#F4E3C4] drop-shadow-[0_2px_24px_rgba(255,220,180,0.2)] md:text-[76px]">
            {weddingConfig.couple.groom}
          </h3>
          <div className="my-1 flex items-center justify-center gap-4 md:my-2">
            <span className="block h-px w-12 bg-gradient-to-r from-transparent to-gold/45" />
            <span className="font-display text-2xl italic text-gold/80 md:text-3xl">&amp;</span>
            <span className="block h-px w-12 bg-gradient-to-l from-transparent to-gold/45" />
          </div>
          <h3 className="font-display text-[52px] italic leading-[1.05] text-[#F4E3C4] drop-shadow-[0_2px_24px_rgba(255,220,180,0.2)] md:text-[76px]">
            {weddingConfig.couple.bride}
          </h3>
        </Reveal>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">
          {events.map((event, i) => (
            <Reveal key={event.id} delay={0.05} className="relative">
              <div className="flex flex-col items-center">
                <EventCameo event={event} index={i} />

                <div className="mt-6 text-center">
                  <p className="mb-2 font-royal text-[8px] uppercase tracking-[0.4em] text-gold/55">
                    {event.day}
                  </p>
                  <h4 className="font-display text-[34px] leading-none text-[#F2D2A9] md:text-[42px]">
                    {event.name}
                  </h4>
                  <p className="mx-auto mt-3 max-w-[330px] font-display text-[15px] italic leading-snug text-champagne/60">
                    {event.caption}
                  </p>

                  <div className="mt-5 space-y-1 font-display text-[16px] text-champagne/85 md:text-[17px]">
                    <p>{event.date}</p>
                    <p className="text-champagne/70">{event.time}</p>
                    <p className="mt-2 font-medium text-champagne/90">{event.venue}</p>
                    <p className="text-[13px] tracking-wide text-champagne/50">{event.address}</p>
                  </div>

                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      "group mt-5 inline-flex items-center gap-2 border-b border-gold/40 pb-1",
                      "font-royal text-[9px] uppercase tracking-[0.3em] text-gold/85",
                      "transition-colors duration-300 hover:border-gold hover:text-gold-light",
                    )}
                  >
                    See the route
                    <span aria-hidden="true" className="text-[11px] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>

              {i < events.length - 1 ? (
                <div className="mx-auto mt-12 flex items-center justify-center gap-4 md:mt-16">
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/25" />
                  <span className="h-1 w-1 rotate-45 bg-gold/50" />
                  <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/25" />
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-16 text-center md:mt-20">
          <Ornament width={150} color="#E6CFA0" />
          <p className="mt-4 font-display text-[16px] italic text-champagne/55">
            {invitation.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default DamaskInviteSection;
