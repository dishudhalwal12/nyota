import { useState } from "react";
import weddingConfig from "../data/weddingConfig";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { PinkFloralBg } from "../art/Floral";
import { Portrait } from "../art/Portrait";
import { cn } from "../lib/cn";

function GalleryCard({
  item,
  index,
}: {
  item: (typeof weddingConfig.gallery)[number];
  index: number;
}) {
  return (
    <figure className="group relative w-[168px] shrink-0 sm:w-[208px] md:w-[236px]">
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[10px] border border-[#ffd6e8]/40 bg-[#b91f63] shadow-[0_18px_40px_-18px_rgba(80,10,45,0.7)]">
        <SmartImage
          src={item.image}
          alt={item.alt}
          className="h-full w-full"
          imageClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          fallback={<Portrait variant={item.art} seed={index + 11} />}
          fallbackClassName="[&>svg]:h-full [&>svg]:w-full"
        />
        <div className="pointer-events-none absolute inset-0 rounded-t-[999px] bg-[linear-gradient(to_bottom,rgba(60,10,40,0.25),transparent_35%,rgba(60,10,40,0.18))]" />
        <div className="pointer-events-none absolute inset-[6px] rounded-t-[999px] rounded-b-[7px] border border-[#ffe6f0]/25" />
      </div>
      <figcaption className="sr-only">{item.alt}</figcaption>
    </figure>
  );
}

export function CoupleMessageSection() {
  const [paused, setPaused] = useState(false);
  const gallery = weddingConfig.gallery;

  return (
    <section
      id="message"
      className="relative isolate overflow-x-clip bg-[#D92878] pb-16 pt-20 md:pb-24 md:pt-28"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#f7d7e3_0%,#ee4a8b_4%,#D92878_9%,#D92878_82%,#C93B72_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_45%_at_50%_25%,rgba(255,120,175,0.35),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.42]">
          <PinkFloralBg className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_45%,rgba(255,235,245,0.12),transparent_70%)] grain" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[12%] z-0 h-[52%] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(140,10,75,0.55),transparent_72%)]" />

      <div className="relative mx-auto max-w-[680px] px-6 text-center">
        <Reveal>
          <p className="font-royal text-[9px] uppercase tracking-[0.4em] text-[#ffd6e8]/70">
            From us, to you
          </p>
          <h2 className="mt-4 font-display text-[38px] italic leading-[1.05] text-[#FFD6E8] md:text-[54px]">
            {weddingConfig.message.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="mt-8 md:mt-10">
          <p className="text-pretty font-display text-[17px] leading-[1.8] text-white/90 md:text-[19px] md:leading-[1.85]">
            {weddingConfig.message.body}
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-9">
          <p className="font-display text-[15px] italic text-[#ffd6e8]/70">
            {weddingConfig.message.signature}
          </p>
          <p className="mt-1 font-display text-[27px] italic text-[#fff0f6] md:text-[32px]">
            {weddingConfig.couple.groom}{" "}
            <span className="text-[#ffd6e8]/70">&amp;</span> {weddingConfig.couple.bride}
          </p>
        </Reveal>
      </div>

      {/* arched photo strip */}
      <div className="relative mt-14 md:mt-20">
        <div className="relative">
          <div
            className={cn("relative overflow-hidden py-1", paused && "marquee-paused")}
            onPointerDown={() => setPaused(true)}
            onPointerUp={() => setPaused(false)}
            onPointerLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div className="marquee-track items-end gap-4 md:gap-6">
              {[...gallery, ...gallery].map((item, i) => (
                <GalleryCard key={`${item.image}-${i}`} item={item} index={i} />
              ))}
            </div>
          </div>

          {/* scalloped arch band along the top edge */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[26px] w-full md:h-[34px]"
            viewBox="0 0 1600 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 H1600 V22 H0 Z" fill="#C9246E" />
            <path
              d={Array.from({ length: 16 })
                .map((_, i) => `M${i * 100} 22 A50 50 0 0 0 ${i * 100 + 100} 22`)
                .join(" ")}
              stroke="#C9246E"
              strokeWidth="7"
              fill="none"
            />
            <path d="M0 0 H1600" stroke="#FFD6E8" strokeOpacity="0.28" strokeWidth="1" />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-[linear-gradient(to_right,#D92878,transparent)] md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-[linear-gradient(to_left,#D92878,transparent)] md:w-24" />
      </div>

      <Reveal className="relative mx-auto mt-12 max-w-lg px-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#ffd6e8]/30" />
          <span className="font-display text-[13px] italic text-[#ffd6e8]/60">
            {weddingConfig.couple.hashtag}
          </span>
          <span className="h-px w-8 bg-[#ffd6e8]/30" />
        </div>
      </Reveal>
    </section>
  );
}

export default CoupleMessageSection;
