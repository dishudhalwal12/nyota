# Heirloom — a storybook Indian wedding invitation

A single-page, scroll-driven wedding invitation built to feel like a hand-bound
storybook: an aurora palace, an engraved damask invitation, a wax-sealed map
card, a porcelain music box, an arched photo reel, a bell to RSVP, and an
enchanted palace footer.

Built with **Vite + React + TypeScript + Tailwind CSS v4**, animated with
**framer-motion**, smoothed with **lenis**, and illustrated entirely in
hand-authored SVG/CSS so it ships complete before the couple's own photographs
arrive.

---

## Run it

```bash
cd invite
npm install
npm run dev      # http://127.0.0.1:5183
npm run build    # type-checks then builds to dist/
npm run preview
```

Requires Node 20+.

---

## Edit everything in two minutes

All copy, dates, names, links and artwork paths live in:

```
src/data/weddingConfig.ts
```

| What | Where |
| --- | --- |
| Bride, groom, monogram, hashtag | `couple` |
| Hero eyebrow, date, place, scroll hint | `hero` |
| Invocation, grandparents, parents, invitation wording | `invitation` |
| Mehendi / Sangeet / Wedding details, venues, Maps links | `events` |
| Venue map link | `map` |
| Diorama heading + note | `diorama` |
| Couple's message + photo strip | `message`, `gallery` |
| WhatsApp RSVP number + deadline | `rsvp` |
| Hashtag, weather, dress code, stay cards | `thingsToKnow` |
| Instagram URL + handle | `instagram` |
| Countdown target (ISO with timezone) | `countdown.targetISO` |
| Music file + volume | `music` |
| Artwork paths | `assets` |

The RSVP form pre-fills a WhatsApp message to `rsvp.whatsappNumber` (digits with
country code, no `+`).

---

## Artwork

Drop files into `public/assets/` using the names below and they are picked up
automatically. Until a file exists, `SmartImage` renders a finished, illustrated
placeholder underneath — there is never a broken image or an empty box.

See `public/assets/README.md` for recommended crops and sizes.

| Asset | Used by |
| --- | --- |
| `hero-mobile.jpg` / `hero-desktop.jpg` | Hero scene |
| `bg-purple-damask.png` | Invitation wallpaper |
| `ganesha-emblem.png` | Invocation emblem |
| `gold-cameo-frame.png` | Event portraits frame |
| `event-mehendi.jpg`, `event-sangeet.jpg`, `event-wedding.jpg` | Event cameos |
| `map-mandala.png` / `envelope-pocket.png` | Map card (built in CSS/SVG) |
| `bride-groom-dome.png` | Music-box centrepiece |
| `bg-pink-floral.png` | Message chapter wallpaper |
| `gallery-1.jpg` … `gallery-6.jpg` | Arched photo reel |
| `bg-rose-watercolor.jpg` | RSVP watercolour |
| `rsvp-bell.png` | RSVP bell |
| `insta-cabinet.png` | Instagram cabinet |
| `footer-palace.jpg` | Enchanted footer |
| `wedding-theme.mp3` | Background music (included) |

`public/assets/wedding-theme.mp3` is an original 32-second seamless loop
generated for this project — replace it with the couple's own track whenever
they choose one.

---

## Craft notes

- **Mobile-first** at `390 × 844`, scaling to a 1440-wide desktop composition.
  The hero swaps artwork and layout at `768px`.
- **Sticky envelope**: the map card slides into the envelope pocket on a
  `152svh` scroll track. Ancestors use `overflow-x-clip` (never `overflow-hidden`)
  so `position: sticky` is never broken.
- **Motion**: scroll-linked transforms use `transform`/`opacity` only; aurora,
  stars, marquee and ripples are CSS keyframes. `prefers-reduced-motion` disables
  Lenis, reveals, marquees and decorative animation.
- **Accessibility**: semantic sections and heading order, a full RSVP dialog
  (`role="dialog"`, `aria-modal`, Escape to close, focus on open), labelled icon
  buttons, visible focus rings, and text contrast checked against the cream and
  magenta grounds.
- **Zero horizontal overflow**: verified at 390px and 1425px
  (`documentElement.scrollWidth === clientWidth`).
- Illustrations are original SVG (the hero, damask, cameo, portraits, dome,
  cabinet, bell and footer) with no external imagery.

---

## Structure

```
src/
  App.tsx
  data/weddingConfig.ts
  lib/            SmoothScroll (lenis), helpers, countdown
  components/     Hero, Damask, Envelope, Diorama, Message,
                  RSVP & Info, Follow, Countdown/Footer, SmartImage,
                  FloatingMusicPlayer, Reveal
  art/            HeroArt, Damask, Emblem, CameoFrame, Portrait,
                  Dome, Objects (bell/cabinet), Floral, FooterArt, common
public/assets/    drop-in artwork + generated wedding-theme.mp3
```
