/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE WEDDING CONFIG
 *  Everything a couple needs to change lives in this one file.
 *  Drop real artwork into /public/assets/ using the paths below and it will be
 *  picked up automatically — until then, hand-illustrated placeholders render.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type ArtVariant = "mehendi" | "sangeet" | "wedding" | "haldi" | "reception";

export interface WeddingEvent {
  id: string;
  name: string;
  /** Short line under the event name. */
  caption: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  /** Portrait shown inside the gold cameo. */
  image: string;
  art: ArtVariant;
}

export interface InfoCard {
  id: "hashtag" | "weather" | "dress" | "stay";
  label: string;
  title: string;
  body: string;
}

const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const weddingConfig = {
  /** Browser tab + social preview. */
  site: {
    title: "Abhishek & Kanika · Wedding Invitation",
    description:
      "Together with our families, Abhishek and Kanika invite you to celebrate their wedding in Jaipur.",
  },

  couple: {
    bride: "Kanika",
    groom: "Abhishek",
    brideFull: "Kanika Mehra",
    groomFull: "Abhishek Kapoor",
    monogram: "A · K",
    hashtag: "#AbhiKani",
    signature: "Abhishek & Kanika",
  },

  hero: {
    eyebrow: "Together with our families",
    weds: "Weds",
    date: "14 · 02 · 2027",
    place: "Jaipur, Rajasthan",
    scrollHint: "Scroll to begin",
  },

  /** The formal damask invitation. */
  invitation: {
    invocation: "ॐ श्री गणेशाय नमः",
    blessingLabel: "With the heavenly blessings of",
    grandparents: ["Late Smt. Lata Devi", "Shri Kamal Kapoor"],
    parentsLabel: "and the boundless love of",
    groomParents: ["Mrs. Reena Kapoor", "Mr. Rajiv Kapoor"],
    brideParents: ["Mrs. Anjali Mehra", "Mr. Vikram Mehra"],
    heading: "Invite",
    requestLine: "You to join us in the wedding celebrations of",
    eventsLine: "On the following events",
    closing: "Your presence is the blessing we seek.",
  },

  events: <WeddingEvent[]>[
    {
      id: "mehendi",
      name: "Mehendi",
      caption: "An afternoon of henna, chai and old songs",
      day: "Friday",
      date: "12 February 2027",
      time: "4:00 PM onwards",
      venue: "The Courtyard, Kapoor Haveli",
      address: "Civil Lines, Jaipur",
      mapsUrl: maps("Kapoor Haveli, Civil Lines, Jaipur"),
      image: "/assets/event-mehendi.jpg",
      art: "mehendi",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      caption: "Dhol, dancing and the family talent show",
      day: "Saturday",
      date: "13 February 2027",
      time: "7:30 PM onwards",
      venue: "The Grand Ballroom, Rambagh Palace",
      address: "Bhawani Singh Road, Jaipur",
      mapsUrl: maps("Rambagh Palace, Jaipur"),
      image: "/assets/event-sangeet.jpg",
      art: "sangeet",
    },
    {
      id: "wedding",
      name: "The Wedding",
      caption: "Baraat, pheras and a sky full of stars",
      day: "Sunday",
      date: "14 February 2027",
      time: "6:30 PM onwards",
      venue: "Mughal Garden, Rambagh Palace",
      address: "Bhawani Singh Road, Jaipur",
      mapsUrl: maps("Mughal Garden, Rambagh Palace, Jaipur"),
      image: "/assets/event-wedding.jpg",
      art: "wedding",
    },
  ],

  /** Section 3 — the envelope + parchment map. */
  map: {
    kicker: "Click below to open the map",
    caption: "The wedding venue",
    venue: "Rambagh Palace, Jaipur",
    url: maps("Rambagh Palace, Jaipur"),
  },

  /** Section 4 — theatrical diorama. */
  diorama: {
    eyebrow: "Meet the",
    title: "Bride & Groom",
    note: "Scroll gently — a little music-box world is waiting.",
  },

  /** Section 5 — the couple's note + arched photo strip. */
  message: {
    heading: "A message from the couple",
    body: "We are both so delighted that you are able to join us in celebrating what will be one of the happiest days of our lives. The afternoon promises to be a joyous one as we gather with the people who have loved and shaped us — our families, our oldest friends, and the ones who travelled far to be here. We would like to take a moment to thank you, from the bottom of our hearts, for your love, your blessings, and for being part of our story. We are looking forward to seeing you at the wedding.",
    signature: "With all our love,",
  },

  gallery: [
    { image: "/assets/gallery-1.jpg", art: "haldi", alt: "The couple beneath a marigold arch" },
    { image: "/assets/gallery-2.jpg", art: "wedding", alt: "An embrace at the mandap" },
    { image: "/assets/gallery-3.jpg", art: "reception", alt: "A quiet moment at the palace" },
    { image: "/assets/gallery-4.jpg", art: "mehendi", alt: "Henna and laughter" },
    { image: "/assets/gallery-5.jpg", art: "sangeet", alt: "The first dance" },
    { image: "/assets/gallery-6.jpg", art: "wedding", alt: "Under a sky of fireworks" },
  ] as { image: string; art: ArtVariant; alt: string }[],

  /** Section 6 — RSVP. */
  rsvp: {
    heading: "Looking forward to see you",
    subtitle: "Click the bell to RSVP",
    /** Digits only, with country code. */
    whatsappNumber: "919876543210",
    submitLabel: "Send RSVP on WhatsApp",
    deadline: "Kindly respond by 10 January 2027",
    intro:
      "Tell us who is coming and which celebrations you will join — we will take care of the rest.",
  },

  thingsToKnow: {
    heading: "Things to know",
    intro:
      "To help you feel at ease and enjoy every moment of the celebrations, we've gathered a few thoughtful details we'd love for you to know before the big day.",
    cards: <InfoCard[]>[
      {
        id: "hashtag",
        label: "The hashtag",
        title: "#AbhiKani",
        body: "Tag your photographs and stories so we can keep every candid forever. @abhikani.wedding",
      },
      {
        id: "weather",
        label: "Weather",
        title: "Warm days, cool evenings",
        body: "February in Jaipur is 24°C by day and 11°C after sunset. Carry a light shawl for the pheras.",
      },
      {
        id: "dress",
        label: "Dress code",
        title: "Indian festive",
        body: "Silks, bandhgalas, lehengas and your best jewels. Avoid stilettos on the lawns — block heels are kinder.",
      },
      {
        id: "stay",
        label: "Stay & parking",
        title: "On the palace grounds",
        body: "Rooms are held at Rambagh Palace and Hotel Narain Niwas. Valet parking is available at Gate 2.",
      },
    ],
  },

  /** Section 7 — Instagram. */
  instagram: {
    heading: "Follow the action",
    subtitle: "Click to open our Instagram page",
    url: "https://www.instagram.com/explore/tags/abhikani/",
    handle: "@abhikani.wedding",
  },

  /** Section 8 — countdown + footer. */
  countdown: {
    heading: "The countdown begins",
    /** ISO timestamp with timezone. */
    targetISO: "2027-02-14T18:30:00+05:30",
    note: "We can't wait to celebrate with you",
  },

  music: {
    src: "/assets/wedding-theme.mp3",
    title: "Wedding theme",
    hint: "Tap for music",
    volume: 0.55,
  },

  /** All artwork paths. Missing files fall back to illustrations. */
  assets: {
    heroMobile: "/assets/hero-mobile.jpg",
    heroDesktop: "/assets/hero-desktop.jpg",
    damask: "/assets/bg-purple-damask.png",
    ganeshaEmblem: "/assets/ganesha-emblem.png",
    cameoFrame: "/assets/gold-cameo-frame.png",
    mapMandala: "/assets/map-mandala.png",
    envelope: "/assets/envelope-pocket.png",
    dome: "/assets/bride-groom-dome.png",
    pinkFloral: "/assets/bg-pink-floral.png",
    roseWatercolor: "/assets/bg-rose-watercolor.jpg",
    rsvpBell: "/assets/rsvp-bell.png",
    instaCabinet: "/assets/insta-cabinet.png",
    footerPalace: "/assets/footer-palace.jpg",
  },
} as const;

export const WHATSAPP_RSVP_URL = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}`;

export default weddingConfig;
