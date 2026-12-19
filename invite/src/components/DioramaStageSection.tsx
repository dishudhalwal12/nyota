import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import weddingConfig from "../data/weddingConfig";
import { SmartImage } from "./SmartImage";
import { DomeArt } from "../art/Dome";

export function DioramaStageSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.15, 0.7], [0.94, 1.04]);
  const y = useTransform(scrollYProgress, [0.15, 0.7], [18, -18]);

  return (
    <section
      ref={ref}
      id="meet"
      className="relative isolate overflow-x-clip bg-[#f7d7e3] pb-10 md:pb-16"
    >
      {/* theatrical transition from the purple world */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-[linear-gradient(to_bottom,rgba(62,26,92,0.55),transparent)] md:h-32" />

      <div className="relative mx-auto max-w-[1320px] px-0 md:px-6 md:pt-10">
        <div className="relative h-[78svh] min-h-[520px] w-full overflow-hidden md:h-[84svh] md:rounded-[6px]">
          {/* ceiling */}
          <div
            className="absolute inset-x-0 top-0 h-[9%] bg-[linear-gradient(to_bottom,#ffd7e6,#ffb1cf)]"
            style={{ clipPath: "polygon(0 0, 100% 0, 84% 100%, 16% 100%)" }}
          />

          {/* side walls */}
          <div
            className="absolute inset-y-0 left-0 w-[27%] md:w-[24%]"
            style={{
              clipPath: "polygon(0 0, 100% 9%, 100% 87%, 0 100%)",
              background:
                "linear-gradient(105deg, #a51a63 0%, #d92a80 24%, #ff54a8 62%, #ffa8d2 100%)",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.3),transparent_34%,rgba(90,10,60,0.3))]" />
            <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_100%_30%,rgba(255,220,240,0.3),transparent_70%)]" />
            <div className="absolute inset-y-0 right-0 w-[2px] bg-white/30" />
          </div>
          <div
            className="absolute inset-y-0 right-0 w-[27%] md:w-[24%]"
            style={{
              clipPath: "polygon(0 9%, 100% 0, 100% 100%, 0 87%)",
              background:
                "linear-gradient(255deg, #a51a63 0%, #d92a80 24%, #ff54a8 62%, #ffa8d2 100%)",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.24),transparent_34%,rgba(90,10,60,0.32))]" />
            <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_0%_30%,rgba(255,220,240,0.28),transparent_70%)]" />
            <div className="absolute inset-y-0 left-0 w-[2px] bg-white/25" />
          </div>

          {/* floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-[18%]"
            style={{
              clipPath: "polygon(16% 0, 84% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(to bottom, #b7a3b1 0%, #a4919f 34%, #8d7b8a 72%, #6f5f6d 100%)",
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(255,220,235,0.35),transparent_60%)]" />
            <div className="absolute inset-x-[24%] top-0 h-px bg-white/40" />
          </div>

          {/* back wall */}
          <div className="absolute inset-x-[16%] inset-y-[9%] overflow-hidden bg-[#FAF3ED] md:inset-x-[15%]">
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_8%,#fff9f2_0%,#FAF3ED_45%,#f0dfd3_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,rgba(180,140,160,0.16))]" />
            <div className="absolute inset-y-0 left-0 w-6 bg-[linear-gradient(to_right,rgba(140,90,120,0.18),transparent)]" />
            <div className="absolute inset-y-0 right-0 w-6 bg-[linear-gradient(to_left,rgba(140,90,120,0.18),transparent)]" />

            <div className="relative flex h-full flex-col items-center px-4 pt-[5%] text-center">
              <p className="font-royal text-[8px] uppercase tracking-[0.44em] text-[#8a6a72] md:text-[10px]">
                {weddingConfig.diorama.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-[34px] leading-[0.95] text-[#D82B78] md:mt-3 md:text-[64px]">
                Bride <span className="italic">&amp;</span> Groom
              </h2>
              <p className="mt-2 max-w-[300px] font-display text-[12px] italic text-[#a2768a] md:mt-3 md:text-[15px]">
                {weddingConfig.diorama.note}
              </p>

              <div className="pointer-events-none absolute inset-x-0 bottom-[2%] h-[62%] bg-[radial-gradient(60%_50%_at_50%_80%,rgba(255,214,232,0.55),transparent_70%)]" />
            </div>
          </div>

          {/* the music box */}
          <motion.div
            style={{ scale, y }}
            className="absolute bottom-[7%] left-1/2 aspect-[320/440] w-[70%] max-w-[440px] md:w-[31%] md:max-w-[420px] -translate-x-1/2 will-change-transform md:bottom-[5%] md:w-[38%]"
          >
            <SmartImage
              src={weddingConfig.assets.dome}
              alt="A porcelain and gold music box with the bride and groom"
              className="h-full w-full"
              fallback={<DomeArt className="h-full w-full" />}
              fallbackClassName="[&>svg]:h-full [&>svg]:w-full"
            />
          </motion.div>

          {/* soft vignette on the room */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_45%,transparent_55%,rgba(90,20,60,0.22)_100%)]" />
        </div>
      </div>
    </section>
  );
}

export default DioramaStageSection;
