import { useMemo, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Instagram, CloudSun, Shirt, CarFront, Send } from 'lucide-react';
import SmartImage from './SmartImage';
import { BellArt } from './Artwork';
import { weddingConfig } from '../data/weddingConfig';

/** Concentric scalloped-petal halo behind the RSVP block */
function ScallopHalo() {
  const petals = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      {[168, 140, 112, 84].map((r, ri) => (
        <g key={r} opacity={0.5 - ri * 0.09}>
          {petals.map((a) => (
            <circle key={a} cx={200 + r} cy="200" r="17" fill="none" stroke="#FFD6E8" strokeWidth="1.6" transform={`rotate(${a} 200 200)`} />
          ))}
          <circle cx="200" cy="200" r={r - 12} fill="none" stroke="#FFD6E8" strokeWidth="1" strokeDasharray="2 7" opacity="0.7" />
        </g>
      ))}
      <circle cx="200" cy="200" r="66" fill="#FFFFFF" opacity="0.08" />
    </svg>
  );
}

interface InfoCard {
  icon: typeof Instagram;
  title: string;
  body: React.ReactNode;
}

function RsvpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [events, setEvents] = useState<string[]>([weddingConfig.events[2].name]);

  const toggleEvent = (n: string) =>
    setEvents((prev) => (prev.includes(n) ? prev.filter((e) => e !== n) : [...prev, n]));

  const whatsappUrl = useMemo(() => {
    const text = [
      `Hello! I'm ${name || '…'}, happily accepting the invitation to the wedding of Abhishek & Kanika.`,
      `Guests: ${guests}`,
      `Attending: ${events.length ? events.join(', ') : '— (please advise)'}`,
      'Can’t wait to celebrate with you!',
    ].join('\n');
    return `https://wa.me/${weddingConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [name, guests, events]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noreferrer');
    onClose();
  };

  const inputCls =
    'w-full rounded-xl border border-white/30 bg-white/15 px-4 py-3 font-cormorant text-lg text-white placeholder:text-white/60 outline-none backdrop-blur transition focus:border-white/70 focus:bg-white/25';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#2C1647]/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="RSVP form"
        >
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[28px] border border-white/35 bg-white/15 p-7 shadow-2xl backdrop-blur-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close RSVP form"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/35"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <h3 className="font-cormorant text-3xl text-white italic">Répondez S’il Vous Plaît</h3>
            <p className="font-cormorant mt-1 text-lg text-[#FFD6E8]/90">
              Tell us you’re coming — we’ll save you a dance.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="rsvp-name" className="font-cinzel mb-1.5 block text-[11px] tracking-[0.25em] text-[#FFD6E8]">
                  YOUR NAME
                </label>
                <input id="rsvp-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya Sharma" className={inputCls} />
              </div>

              <div>
                <label htmlFor="rsvp-guests" className="font-cinzel mb-1.5 block text-[11px] tracking-[0.25em] text-[#FFD6E8]">
                  NUMBER OF GUESTS
                </label>
                <select id="rsvp-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className={`${inputCls} [&>option]:text-[#3E1A5C]`}>
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="font-cinzel mb-2 text-[11px] tracking-[0.25em] text-[#FFD6E8]">
                  EVENTS YOU’LL ATTEND
                </legend>
                <div className="flex flex-wrap gap-2">
                  {weddingConfig.events.map((ev) => {
                    const active = events.includes(ev.name);
                    return (
                      <button
                        key={ev.name}
                        type="button"
                        onClick={() => toggleEvent(ev.name)}
                        aria-pressed={active}
                        className={`font-cormorant rounded-full px-4 py-2 text-lg transition ${
                          active
                            ? 'bg-white text-[#C93B72] shadow'
                            : 'border border-white/40 bg-white/10 text-white hover:bg-white/25'
                        }`}
                      >
                        {ev.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <button
              type="submit"
              className="font-cinzel mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-semibold tracking-[0.2em] text-[#C93B72] shadow-lg transition hover:scale-[1.02]"
            >
              <Send className="h-4 w-4" />
              RSVP ON WHATSAPP
            </button>
            <p className="font-cormorant mt-3 text-center text-base text-white/70 italic">
              Opens WhatsApp with your reply ready to send.
            </p>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Section 6 — RSVP bell & "Things to know".
 */
export default function RsvpAndInfoSection() {
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const c = weddingConfig;

  const cards: InfoCard[] = [
    {
      icon: Instagram,
      title: 'Hashtag',
      body: (
        <>
          <span className="font-cormorant text-2xl text-white italic">{c.hashtag}</span>
          <br />
          Tag your photos so we never miss a moment.
        </>
      ),
    },
    { icon: CloudSun, title: 'Weather', body: c.weather },
    { icon: Shirt, title: 'Dress Code', body: c.dressCode },
    { icon: CarFront, title: 'Stay & Parking', body: c.accommodation },
  ];

  return (
    <section
      className="relative overflow-x-clip bg-[linear-gradient(180deg,#D92878_0%,#C93B72_55%,#BE3568_100%)] px-6 pt-24 pb-20"
      aria-label="RSVP and things to know"
    >
      {/* Watercolour wash blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <div className="absolute top-[8%] left-[-10%] h-72 w-72 rounded-full bg-[#FF8FBE] blur-3xl" />
        <div className="absolute right-[-12%] bottom-[18%] h-80 w-80 rounded-full bg-[#F2A7C9] blur-3xl" />
      </div>

      {/* RSVP block */}
      <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85 }}
          className="font-cormorant relative text-4xl text-white italic md:text-5xl"
        >
          Looking forward to see you
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-cormorant relative mt-3 text-xl text-[#FFD6E8]"
        >
          Click the bell to RSVP
        </motion.p>

        <div className="relative mt-8 flex items-center justify-center">
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true">
            <ScallopHalo />
          </div>
          <motion.button
            type="button"
            onClick={() => setRsvpOpen(true)}
            whileHover={{ rotate: [-8, 8, -5, 5, 0] }}
            whileTap={{ rotate: [-10, 10, -6, 6, 0], scale: 0.96 }}
            transition={{ duration: 0.55 }}
            aria-label="Open the RSVP form"
            className="relative z-10 h-40 w-40 cursor-pointer drop-shadow-[0_18px_24px_rgba(110,10,50,0.4)] md:h-48 md:w-48"
          >
            <SmartImage src={c.assets.rsvpBell} alt="Golden RSVP bell" className="h-full w-full" fallback={<BellArt />} />
          </motion.button>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-cormorant relative mt-5 max-w-sm text-lg text-white/85 italic"
        >
          Ring it once for us — no plus-ones were ever easier to add.
        </motion.p>
      </div>

      {/* Things to know */}
      <div className="relative mx-auto mt-24 max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85 }}
          className="font-cinzel text-2xl tracking-[0.35em] text-white md:text-[2rem]"
        >
          THINGS TO KNOW
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15, duration: 0.85 }}
          className="font-cormorant mx-auto mt-5 max-w-2xl text-xl leading-relaxed text-white/90"
        >
          To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details
          we’d love for you to know before the big day.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-5 text-left sm:grid-cols-2">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="flex gap-4 rounded-3xl border border-white/30 bg-white/12 p-6 shadow-lg backdrop-blur-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFD6E8] to-white text-[#C93B72] shadow-inner">
                <card.icon className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="font-cinzel text-sm tracking-[0.28em] text-white">{card.title.toUpperCase()}</h3>
                <p className="font-cormorant mt-2 text-[1.15rem] leading-relaxed text-white/90">{card.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </section>
  );
}
