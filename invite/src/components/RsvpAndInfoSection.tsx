import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Car, Check, Minus, Plus, Shirt, Sun, X } from "lucide-react";
import weddingConfig, { WHATSAPP_RSVP_URL } from "../data/weddingConfig";
import { Reveal } from "./Reveal";
import { BellArt } from "../art/Objects";
import { ScallopHalo } from "../art/Floral";
import { Ornament } from "../art/common";
import { useLenisInstance } from "../lib/SmoothScroll";
import { cn } from "../lib/cn";

const ICONS = {
  weather: Sun,
  dress: Shirt,
  stay: Car,
} as const;

function RsvpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lenis = useLenisInstance();
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(2);
  const [selected, setSelected] = useState<string[]>(
    weddingConfig.events.map((event) => event.id),
  );
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => nameRef.current?.focus(), 350);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [open, lenis, onClose]);

  const toggleEvent = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const chosen = weddingConfig.events
      .filter((item) => selected.includes(item.id))
      .map((item) => item.name)
      .join(", ");
    const text = [
      `RSVP — ${weddingConfig.couple.groom} & ${weddingConfig.couple.bride}`,
      "",
      `Name: ${name || "—"}`,
      `Guests: ${guests}`,
      `Celebrations: ${chosen || "—"}`,
      "",
      "We can't wait to celebrate with you!",
    ].join("\n");
    window.open(`${WHATSAPP_RSVP_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    onClose();
  };

  const modal = (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center px-4 pb-4 pt-16 sm:items-center sm:pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="absolute inset-0 bg-[#1d0722]/60 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rsvp-title"
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="relative z-10 max-h-[88svh] w-full max-w-[440px] overflow-y-auto rounded-[26px] border border-white/25 bg-[linear-gradient(160deg,rgba(255,255,255,0.18),rgba(255,255,255,0.07))] p-6 text-[#FFF3F7] shadow-[0_30px_80px_-20px_rgba(20,4,26,0.75)] backdrop-blur-2xl sm:p-7"
            data-lenis-prevent
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close RSVP"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-royal text-[8px] uppercase tracking-[0.4em] text-[#ffd6e8]/70">
              Kindly reply
            </p>
            <h3 id="rsvp-title" className="mt-2 font-display text-[30px] italic leading-none">
              Will you join us?
            </h3>
            <p className="mt-2 font-display text-[13px] italic text-white/60">
              {weddingConfig.rsvp.deadline}
            </p>

            <form onSubmit={submit} className="mt-6 space-y-5">
              <label className="block">
                <span className="font-royal text-[8px] uppercase tracking-[0.3em] text-white/75">
                  Your name
                </span>
                <input
                  ref={nameRef}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  placeholder="e.g. Riya Sharma"
                  className="mt-2 w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 font-display text-[16px] text-white placeholder:text-white/35 focus:border-[#ffd6e8]/70 focus:outline-none"
                />
              </label>

              <div>
                <span className="font-royal text-[8px] uppercase tracking-[0.3em] text-white/75">
                  Number of guests
                </span>
                <div className="mt-2 flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setGuests((value) => Math.max(1, value - 1))}
                    aria-label="Fewer guests"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition hover:bg-white/10"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="tabular font-display text-[20px]">{guests}</span>
                  <button
                    type="button"
                    onClick={() => setGuests((value) => Math.min(8, value + 1))}
                    aria-label="More guests"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition hover:bg-white/10"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <fieldset>
                <legend className="font-royal text-[8px] uppercase tracking-[0.3em] text-white/75">
                  Celebrations you will attend
                </legend>
                <div className="mt-2 space-y-2">
                  {weddingConfig.events.map((event) => {
                    const checked = selected.includes(event.id);
                    return (
                      <button
                        key={event.id}
                        type="button"
                        onClick={() => toggleEvent(event.id)}
                        aria-pressed={checked}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition",
                          checked
                            ? "border-[#ffd6e8]/60 bg-white/15"
                            : "border-white/20 bg-white/5 hover:bg-white/10",
                        )}
                      >
                        <span className="font-display text-[15px]">{event.name}</span>
                        <span className="flex items-center gap-2 text-[11px] text-white/70">
                          {event.date.replace(" 2027", "")}
                          <span
                            className={cn(
                              "grid h-5 w-5 place-items-center rounded-full border",
                              checked
                                ? "border-[#ffd6e8] bg-[#ffd6e8] text-[#8a1747]"
                                : "border-white/30",
                            )}
                          >
                            {checked ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#FFF3F7] px-6 py-3 font-royal text-[10px] uppercase tracking-[0.28em] text-[#8a1747] transition hover:bg-white active:scale-[0.99]"
              >
                {weddingConfig.rsvp.submitLabel}
              </button>
              <p className="text-center font-display text-[11px] italic text-white/45">
                Opens WhatsApp with your reply ready to send.
              </p>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return createPortal(modal, document.body);
}

export function RsvpAndInfoSection() {
  const [open, setOpen] = useState(false);
  const { thingsToKnow } = weddingConfig;

  return (
    <section
      id="rsvp"
      className="relative isolate overflow-x-clip bg-[#C93B72] pb-20 pt-20 md:pb-28 md:pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#C93B72_0%,#d0437a_18%,#C93B72_46%,#b02f62_86%,#C93B72_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_20%_20%,rgba(255,190,215,0.25),transparent_60%),radial-gradient(50%_35%_at_85%_30%,rgba(120,20,70,0.25),transparent_65%)] grain" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(55%_55%_at_50%_34%,rgba(110,10,60,0.42),transparent_72%)]" />
      </div>

      <div className="relative mx-auto max-w-[640px] px-6 text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 md:h-[500px] md:w-[500px]">
          <ScallopHalo className="h-full w-full" />
        </div>

        <Reveal>
          <h2 className="font-display text-[40px] italic leading-[1.02] text-[#FFE6F0] md:text-[56px]">
            Looking forward
            <br />
            to see you
          </h2>
          <p className="mt-4 font-royal text-[8.5px] uppercase tracking-[0.34em] text-[#FFE6F0]/70 md:text-[9.5px]">
            {weddingConfig.rsvp.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-7">
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.03 }}
            className="group relative mx-auto block w-[188px] rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FFE6F0] md:w-[218px]"
            aria-label="Open the RSVP form"
          >
            <span className="pointer-events-none absolute inset-[-14%] rounded-full bg-[radial-gradient(closest-side,rgba(255,230,240,0.35),transparent_72%)]" />
            <span className="block animate-[bell-rock_3.6s_ease-in-out_infinite] transition-transform duration-500 group-hover:animate-[bell-rock_0.9s_ease-in-out_infinite]">
              <BellArt className="h-auto w-full drop-shadow-[0_18px_30px_rgba(80,10,45,0.4)]" />
            </span>
          </motion.button>
          <p className="mt-3 font-display text-[12px] italic text-[#FFE6F0]/60">
            Tap the bell to open the reply card
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 md:mt-16">
          <Ornament width={170} color="#FFE6F0" />
        </Reveal>
      </div>

      {/* things to know */}
      <div id="things-to-know" className="relative mx-auto mt-12 max-w-[980px] px-6 md:mt-16">
        <Reveal className="mx-auto max-w-[640px] text-center">
          <h3 className="font-royal text-[13px] uppercase tracking-[0.38em] text-[#FFE6F0] md:text-[15px]">
            {thingsToKnow.heading}
          </h3>
          <p className="mx-auto mt-4 max-w-[560px] text-pretty font-display text-[15px] leading-relaxed text-white/75 md:text-[17px]">
            {thingsToKnow.intro}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
          {thingsToKnow.cards.map((card, i) => {
            const Icon = card.id === "hashtag" ? null : ICONS[card.id as keyof typeof ICONS];
            return (
              <Reveal key={card.id} delay={0.05 + i * 0.06}>
                <div className="group h-full rounded-[18px] border border-white/20 bg-white/10 p-5 text-left backdrop-blur-[2px] transition-colors duration-500 hover:border-white/35 hover:bg-white/[0.14] md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0">
                      {card.id === "hashtag" ? (
                        <span className="relative grid h-11 w-11 place-items-center rounded-[13px] bg-[linear-gradient(145deg,#f9ce34,#ee2a7b_48%,#6228d7)] shadow-[0_6px_18px_-6px_rgba(40,10,40,0.7)]">
                          <span className="absolute inset-[3px] rounded-[10px] border border-white/35" />
                          <svg viewBox="0 0 24 24" className="h-5 w-5 text-white drop-shadow" fill="none" aria-hidden="true">
                            <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
                            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                            <circle cx="17" cy="7" r="1.2" fill="currentColor" />
                          </svg>
                          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-white/80 blur-[1px]" />
                        </span>
                      ) : Icon ? (
                        <span className="grid h-11 w-11 place-items-center rounded-[13px] border border-white/25 bg-white/10">
                          <Icon className="h-5 w-5 text-[#FFE6F0]" strokeWidth={1.5} />
                        </span>
                      ) : null}
                    </div>
                    <div>
                      <p className="font-royal text-[7.5px] uppercase tracking-[0.3em] text-[#FFE6F0]/55">
                        {card.label}
                      </p>
                      <h4 className="mt-1 font-display text-[20px] leading-tight text-[#FFF3F7] md:text-[22px]">
                        {card.title}
                      </h4>
                      <p className="mt-1.5 font-display text-[13.5px] leading-relaxed text-white/70 md:text-[14.5px]">
                        {card.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <RsvpModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

export default RsvpAndInfoSection;
