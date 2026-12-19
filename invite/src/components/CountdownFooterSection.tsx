import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { FooterArt } from "../art/FooterArt";
import weddingConfig from "../data/weddingConfig";
import { diffToParts, useMediaQuery, type Remaining } from "../lib/utils";

function useCountdown(targetISO: string): Remaining {
  const [time, setTime] = useState<Remaining>(() => diffToParts(targetISO));

  useEffect(() => {
    const tick = () => setTime(diffToParts(targetISO));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetISO]);

  return time;
}

function CountUnit({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex items-baseline gap-1.5 md:gap-2">
      <span className="tabular font-display text-[42px] leading-none text-[#FFF4FA] drop-shadow-[0_0_26px_rgba(255,220,240,0.35)] md:text-[58px]">
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-royal text-[10px] uppercase tracking-[0.18em] text-[#FFD6E8]/70 md:text-[12px]">
        {label}
      </span>
    </span>
  );
}

export function CountdownFooterSection() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const time = useCountdown(weddingConfig.countdown.targetISO);

  return (
    <section
      id="countdown"
      className="relative isolate min-h-[100svh] overflow-x-clip bg-[#2C1647]"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#C93B72_0%,#b03567_10%,#7c3162_26%,#4a2155_44%,#2C1647_62%,#241038_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_34%,rgba(255,210,230,0.12),transparent_70%)] grain" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-20 bg-[linear-gradient(to_bottom,#C93B72_30%,rgba(201,59,114,0)_100%)]" />

      {/* enchanted palace footer, anchored to the base of the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[88svh] min-h-[560px]">
        <div
          className="absolute inset-0"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 4%, #000 40%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 4%, #000 40%)",
          }}
        >
          <SmartImage
            src={weddingConfig.assets.footerPalace}
            alt="An enchanted palace and glowing forest beneath the stars"
            className="h-full w-full"
            fallback={<FooterArt variant={isDesktop ? "desktop" : "mobile"} />}
            fallbackClassName="[&>svg]:h-full [&>svg]:w-full"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[720px] px-6 pb-[34svh] pt-20 text-center md:pt-28">
        <Reveal>
          <p className="font-royal text-[8.5px] uppercase tracking-[0.42em] text-[#FFD6E8]/60">
            {weddingConfig.couple.hashtag}
          </p>
          <h2 className="mt-4 font-display text-[38px] italic leading-[1.05] text-[#FFF4FA] drop-shadow-[0_0_30px_rgba(255,220,240,0.3)] md:text-[52px]">
            {weddingConfig.countdown.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="mt-7 md:mt-9">
          {time.done ? (
            <p className="font-display text-3xl italic text-[#FFF4FA]">Today is the day.</p>
          ) : (
            <div className="flex items-baseline justify-center gap-4 md:gap-7">
              <CountUnit value={time.days} label="D" />
              <span className="mb-1 h-6 w-px bg-[#FFD6E8]/25 md:h-8" />
              <CountUnit value={time.hours} label="H" />
              <span className="mb-1 h-6 w-px bg-[#FFD6E8]/25 md:h-8" />
              <CountUnit value={time.minutes} label="M" />
            </div>
          )}
          <p className="mt-5 font-display text-[13px] italic text-[#FFD6E8]/55 md:text-[15px]">
            {weddingConfig.events[weddingConfig.events.length - 1]?.date} · {weddingConfig.map.venue}
          </p>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-[linear-gradient(to_top,#12061c_8%,rgba(18,6,28,0.7)_48%,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 px-16 pb-[max(22px,env(safe-area-inset-bottom))] text-center">
        <span className="block h-px w-20 bg-gradient-to-r from-transparent via-[#FFD6E8]/35 to-transparent" />
        <p className="font-display text-[15px] italic text-[#FFE6F0]/85 md:text-[17px]">
          {weddingConfig.countdown.note}
        </p>
        <p className="font-royal text-[8.5px] uppercase tracking-[0.4em] text-[#FFD6E8]/50">
          {weddingConfig.couple.monogram} · 2027
        </p>
      </div>
    </section>
  );
}

export default CountdownFooterSection;
