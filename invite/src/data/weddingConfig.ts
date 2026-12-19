/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIG — edit everything about the invite here.
 *  Names, parents, events, links, dates, artwork paths.
 *  Nothing else in the codebase needs to change.
 * ─────────────────────────────────────────────────────────────
 */

export interface WeddingEvent {
  /** Display name, e.g. "Mehendi" */
  name: string;
  /** e.g. "Thursday, 18 November 2027" */
  date: string;
  venue: string;
  time: string;
  /** Google Maps directions link opened by "See the route" */
  mapsUrl: string;
  /** Artwork shown inside the gold cameo frame (drop the file in /public/assets) */
  image: string;
  /** Which illustrated fallback scene to use until real artwork is dropped in */
  scene: 'mehendi' | 'sangeet' | 'wedding';
}

const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** Asset path relative to the deployment base, so the invite works both at the
 *  domain root (/assets/…) and from a sub-path (/invite/dist/assets/…). */
const A = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const weddingConfig = {
  couple: {
    groomName: 'Abhishek',
    brideName: 'Kanika',
    groomNameCaps: 'ABHISHEK',
    brideNameCaps: 'KANIKA',
    monogram: 'A & K',
  },

  /** Formal invite block (Section 2) */
  invocation: 'ॐ श्री गणेशाय नमः',
  blessingsOf: 'With the heavenly blessings of',
  grandparents: ['Late Shri Ramesh Chandra Sharma', 'Late Smt. Shanti Devi Sharma'],
  groomParentsLabel: 'and',
  groomParents: ['Mr. Rajesh Sharma', 'Mrs. Sunita Sharma'],
  inviteYouTo: 'invite you to join us in the wedding celebrations of',
  brideParents: ['Mr. Anil Kapoor', 'Mrs. Priya Kapoor'],
  onTheFollowingEvents: 'on the following events',

  events: [
    {
      name: 'Mehendi',
      date: 'Thursday, 18 November 2027',
      venue: 'The Rose Courtyard, Udaipur',
      time: '4:00 PM onwards',
      mapsUrl: maps('Fateh Garh Palace Udaipur'),
      image: A('event-mehendi.jpg'),
      scene: 'mehendi',
    },
    {
      name: 'Sangeet',
      date: 'Friday, 19 November 2027',
      venue: 'The Lakeview Lawns, Udaipur',
      time: '7:00 PM onwards',
      mapsUrl: maps('Lake Pichola Udaipur'),
      image: A('event-sangeet.jpg'),
      scene: 'sangeet',
    },
    {
      name: 'Wedding',
      date: 'Saturday, 20 November 2027',
      venue: 'The Leela Palace Courtyard, Udaipur',
      time: 'Shubh Muhurat · 9:41 AM',
      mapsUrl: maps('The Leela Palace Udaipur'),
      image: A('event-wedding.jpg'),
      scene: 'wedding',
    },
  ] as WeddingEvent[],

  /** Envelope map card (Section 3) — opens the main venue */
  mainVenueMapsUrl: maps('The Leela Palace Udaipur'),

  /** Message from the couple (Section 5) */
  coupleMessage:
    'Two strangers, one shared playlist, and a thousand little conversations later — here we are. Thank you for being part of our favourite story so far. We would love for you to stand beside us as we begin this beautiful new chapter, surrounded by the people we love most. Come hungry, come dancing, and come ready to celebrate with us.',

  /** RSVP + info (Section 6) */
  /** WhatsApp number in international format, digits only. RSVP form submits here. */
  whatsappNumber: '919876543210',
  rsvpDirectUrl: `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello! We would love to join the wedding celebrations of Abhishek & Kanika.',
  )}`,
  hashtag: '#AbhiKani',
  weather: 'Pleasant November evenings in Udaipur — around 18–26°C. Bring a light shawl for the lakeside sangeet.',
  dressCode: 'Festive Indian attire. Bright colours encouraged — just steer clear of white and ivory, the couple’s colours of the day.',
  accommodation:
    'Rooms have been reserved at the venue hotel. Mention “Abhishek–Kanika” while booking. Complimentary parking is available at the main gate.',

  /** Follow the action (Section 7) */
  instagramUrl: 'https://www.instagram.com/',

  /** Countdown (Section 8) — ISO timestamp of the wedding ceremony */
  weddingDateISO: '2027-11-20T09:41:00+05:30',

  /** Floating music player */
  musicSrc: A('wedding-theme.mp3'),

  closingLine: 'We can’t wait to celebrate with you',

  /** Artwork paths — drop real files into /public/assets and they take over automatically */
  assets: {
    heroMobile: A('hero-mobile.jpg'),
    heroDesktop: A('hero-desktop.jpg'),
    ganeshaEmblem: A('ganesha-emblem.png'),
    goldCameoFrame: A('gold-cameo-frame.png'),
    mapMandala: A('map-mandala.png'),
    envelopePocket: A('envelope-pocket.png'),
    brideGroomDome: A('bride-groom-dome.png'),
    rsvpBell: A('rsvp-bell.png'),
    instaCabinet: A('insta-cabinet.png'),
    footerPalace: A('footer-palace.jpg'),
    gallery: [
      A('gallery-1.jpg'),
      A('gallery-2.jpg'),
      A('gallery-3.jpg'),
      A('gallery-4.jpg'),
      A('gallery-5.jpg'),
      A('gallery-6.jpg'),
    ],
  },
} as const;
