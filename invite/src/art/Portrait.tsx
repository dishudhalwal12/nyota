import type { ArtVariant } from "../data/weddingConfig";
import { mulberry32 } from "../lib/utils";
import { GoldGradients, Rosette, useArtId } from "./common";

interface Palette {
  sky: [string, string];
  arch: string;
  archLine: string;
  ground: string;
  foliage: string;
  bloom: string;
  accent: string;
  figure: string;
  rim: string;
  moon: string;
}

const PALETTES: Record<ArtVariant, Palette> = {
  mehendi: {
    sky: ["#22301f", "#7d6a2c"],
    arch: "#c9a457",
    archLine: "#f0d79a",
    ground: "#1d2a1b",
    foliage: "#3d5a2f",
    bloom: "#e8a84a",
    accent: "#d9822b",
    figure: "#241a2a",
    rim: "#ffe2a0",
    moon: "#f6d98b",
  },
  sangeet: {
    sky: ["#1b1035", "#5c1f57"],
    arch: "#a2743a",
    archLine: "#e6cfa0",
    ground: "#180d28",
    foliage: "#3a2456",
    bloom: "#d94b8a",
    accent: "#c93b72",
    figure: "#1a0d2a",
    rim: "#ffd9a0",
    moon: "#f3d6a0",
  },
  wedding: {
    sky: ["#340c1c", "#8a2238"],
    arch: "#c79a4b",
    archLine: "#f6e2b2",
    ground: "#260a18",
    foliage: "#6b1b2f",
    bloom: "#f0b45c",
    accent: "#e08a3c",
    figure: "#200a16",
    rim: "#ffe6b0",
    moon: "#f7dfae",
  },
  haldi: {
    sky: ["#6a3a12", "#d9a13b"],
    arch: "#f0cf8a",
    archLine: "#fff0c4",
    ground: "#4a270f",
    foliage: "#8a5a1e",
    bloom: "#f7c948",
    accent: "#e58f2a",
    figure: "#3a1d12",
    rim: "#fff2c8",
    moon: "#fff0c0",
  },
  reception: {
    sky: ["#241032", "#6b2f5a"],
    arch: "#c9a06a",
    archLine: "#f4e0b8",
    ground: "#1d0c29",
    foliage: "#4a2650",
    bloom: "#e9a1b6",
    accent: "#c96b86",
    figure: "#1c0b26",
    rim: "#ffe6c0",
    moon: "#f6e2c2",
  },
};

/** Small couple portrait — ivory garments, rich accents, dark heads. */
function CoupleMark({ palette }: { palette: Palette }) {
  const ink = "#2a1410";
  return (
    <g strokeLinejoin="round">
      {/* groom */}
      <g transform="translate(28 0)">
        <path
          d="M-11 -63 C-11 -48 -10 -22 -8 0 L8 0 C10 -22 11 -48 11 -63 C4 -71 -4 -71 -11 -63 Z"
          fill="#f9efd9"
          stroke={ink}
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <path d="M-9 -63 L-9 -90 L9 -90 L9 -63 Z" fill="#fdf6e8" stroke={ink} strokeOpacity="0.4" strokeWidth="0.7" />
        <path d="M-1 -88 L-1 0" stroke={palette.accent} strokeWidth="1.4" opacity="0.55" />
        <path d="M6 -86 L0 -66" stroke={palette.accent} strokeWidth="3.2" opacity="0.9" />
        <circle cx="-5" cy="-45" r="1" fill={palette.accent} opacity="0.7" />
        <rect x="-7" y="-96" width="14" height="7" rx="2" fill="#fdf4e2" stroke={ink} strokeOpacity="0.35" strokeWidth="0.6" />
        <circle cx="0" cy="-105" r="6.6" fill="#7a4a2a" />
        <path d="M-8 -108 C-8 -119 8 -119 8 -108 C5 -113 -5 -113 -8 -108 Z" fill="#fbf3df" stroke={ink} strokeOpacity="0.3" strokeWidth="0.5" />
        <path d="M6 -116 L8 -124 L10 -115 Z" fill={palette.accent} />
        <path d="M8 -96 C14 -90 18 -84 19 -78" stroke="#f9efd9" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M9 -95 C14 -90 17 -86 18 -82" stroke={ink} strokeOpacity="0.25" strokeWidth="0.8" fill="none" />
      </g>
      {/* bride */}
      <g transform="translate(-26 0)">
        <path
          d="M-22 0 C-18 -22 -13 -44 -9 -62 L8 -62 C10 -42 13 -22 15 0 Z"
          fill="#f8ecd4"
          stroke={ink}
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <path d="M-22 0 C-16 -2 -4 -2 15 0 C2 2 -12 2 -22 0 Z" fill={palette.accent} />
        <path d="M-16 0 C-13 -22 -10 -44 -8 -62" stroke={palette.accent} strokeWidth="1" opacity="0.35" fill="none" />
        <path d="M-2 0 C-1 -22 2 -44 4 -62" stroke={palette.accent} strokeWidth="1" opacity="0.3" fill="none" />
        <path d="M-9 -62 L8 -62 L9 -78 L-10 -78 Z" fill={palette.accent} stroke={ink} strokeOpacity="0.4" strokeWidth="0.7" />
        <circle cx="0" cy="-86" r="6.8" fill="#7a4a2a" />
        <path d="M-9 -95 C-15 -110 -4 -118 4 -112 C9 -108 9 -100 5 -97 C0 -94 -5 -92 -9 -95 Z" fill={palette.accent} stroke={ink} strokeOpacity="0.3" strokeWidth="0.6" />
        <path
          d="M-7 -95 C-13 -87 -15 -74 -14 -60 L-8 -58 C-9 -72 -7 -84 0 -91 Z"
          fill={palette.accent}
          opacity="0.95"
          stroke={ink}
          strokeOpacity="0.3"
          strokeWidth="0.6"
        />
        <path d="M-10 -78 C-16 -74 -20 -74 -23 -78" stroke="#f8ecd4" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="-8" cy="-88" r="1.3" fill="#ffe2a6" />
      </g>
      {/* clasped hands */}
      <circle cx="1" cy="-78" r="3.2" fill="#8a5432" />
      <path d="M-8 -60 C-4 -58 2 -58 7 -60" stroke="#fff3d0" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />
      {/* warm rim */}
      <path d="M-8 -60 C-4 -58 2 -58 7 -60" stroke={palette.rim} strokeOpacity="0.2" strokeWidth="1" fill="none" />
    </g>
  );
}

export function Portrait({
  variant,
  className = "",
  seed = 1,
}: {
  variant: ArtVariant;
  className?: string;
  seed?: number;
}) {
  const id = useArtId(`portrait${variant}`);
  const p = PALETTES[variant];
  const gold = `url(#${id}-gold)`;

  const blossoms = (() => {
    const rand = mulberry32(seed * 991 + 17);
    return Array.from({ length: 26 }).map(() => ({
      x: 50 + rand() * 70,
      y: 250 + rand() * 120,
      r: 3 + rand() * 4.5,
      o: 0.5 + rand() * 0.5,
    }));
  })();

  const petals = (() => {
    const rand = mulberry32(seed * 311 + 7);
    return Array.from({ length: 18 }).map(() => ({
      x: 110 + rand() * 180,
      y: 435 + rand() * 70,
      r: 2 + rand() * 3,
      o: 0.25 + rand() * 0.4,
    }));
  })();

  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor={p.archLine} stopOpacity="0.35" />
          <stop offset="1" stopColor={p.archLine} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-archFill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.archLine} stopOpacity="0.5" />
          <stop offset="0.45" stopColor={p.arch} stopOpacity="0.34" />
          <stop offset="1" stopColor={p.ground} stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${id}-coupleGlow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.archLine} stopOpacity="0.42" />
          <stop offset="1" stopColor={p.archLine} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ground} stopOpacity="0.7" />
          <stop offset="1" stopColor={p.ground} />
        </linearGradient>
        <radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0.5" stopColor="#12060f" stopOpacity="0" />
          <stop offset="1" stopColor="#12060f" stopOpacity="0.5" />
        </radialGradient>
      </defs>

      <rect width="400" height="520" fill={`url(#${id}-sky)`} />
      <rect width="400" height="520" fill={`url(#${id}-light)`} />

      {/* distant skyline */}
      <g fill={p.archLine} opacity="0.16">
        <ellipse cx="200" cy="360" rx="26" ry="26" />
        <path d="M174 360 h52 v40 h-52 Z" />
        <path d="M200 326 l4 10 h-8 Z" />
        <ellipse cx="120" cy="380" rx="14" ry="14" />
        <ellipse cx="286" cy="378" rx="16" ry="16" />
        <path d="M84 392 h80 v8 h-80 Z M240 390 h84 v8 h-84 Z" />
      </g>

      {/* moon / sun */}
      <circle cx="308" cy="150" r="30" fill={p.moon} opacity="0.9" />
      <circle cx="308" cy="150" r="44" fill={p.moon} opacity="0.12" />
      <circle cx="296" cy="142" r="27" fill={p.sky[0]} opacity="0.18" />

      {/* birds */}
      <g stroke={p.archLine} strokeOpacity="0.45" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M110 150 q6 -7 12 0 q6 -7 12 0" />
        <path d="M146 176 q5 -6 10 0 q5 -6 10 0" />
        <path d="M268 196 q4 -5 8 0 q4 -5 8 0" />
      </g>

      {/* great arch */}
      <path
        d="M52 500 V218 C52 144 108 94 200 58 C292 94 348 144 348 218 V500 Z"
        fill={`url(#${id}-archFill)`}
        stroke={gold}
        strokeWidth="2.4"
      />
      <path
        d="M64 500 V222 C64 152 116 104 200 70 C284 104 336 152 336 222 V500"
        stroke={p.archLine}
        strokeWidth="0.8"
        strokeOpacity="0.5"
        fill="none"
      />
      <path
        d="M80 500 V228 C80 162 128 116 200 86 C272 116 320 162 320 228 V500"
        stroke={p.archLine}
        strokeWidth="0.6"
        strokeOpacity="0.25"
        fill="none"
      />

      {/* jali pattern inside the arch crown */}
      <g stroke={p.archLine} strokeOpacity="0.22" strokeWidth="0.8">
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M${110 + i * 30} 150 C ${120 + i * 30} 120, ${140 + i * 30} 104, ${152 + i * 30} 96`} />
        ))}
      </g>

      {/* tree */}
      <g>
        <path
          d="M96 470 C 98 420 92 372 80 330 C 92 344 104 356 112 372"
          stroke={p.foliage}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M92 392 C 78 372 66 360 52 354 M98 364 C 112 346 126 338 140 334"
          stroke={p.foliage}
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        {blossoms.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={p.bloom} opacity={b.o} />
        ))}
      </g>

      {/* hanging garlands */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path
            d={`M${138 + i * 62} 100 C ${142 + i * 62} 128, ${158 + i * 62} 140, ${170 + i * 62} 146`}
            stroke={p.archLine}
            strokeOpacity="0.4"
            strokeWidth="0.9"
            fill="none"
          />
          {[0.3, 0.55, 0.8, 1].map((t, j) => (
            <circle
              key={j}
              cx={138 + i * 62 + t * 32}
              cy={100 + t * 42}
              r={2.4}
              fill={p.bloom}
              opacity={0.9}
            />
          ))}
        </g>
      ))}

      {/* ground */}
      <path d="M0 470 C 70 440 130 458 200 452 C 270 446 330 438 400 468 V520 H0 Z" fill={`url(#${id}-ground)`} />
      <path
        d="M0 470 C 70 440 130 458 200 452 C 270 446 330 438 400 468"
        stroke={gold}
        strokeWidth="0.9"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* couple */}
      <g transform="translate(200 446) scale(1.55)">
        <ellipse cx="0" cy="-46" rx="86" ry="92" fill={`url(#${id}-coupleGlow)`} />
        <ellipse cx="0" cy="2" rx="46" ry="6" fill="#0d040c" opacity="0.4" />
        <CoupleMark palette={p} />
      </g>

      {/* floral foreground */}
      <g>
        {[
          [40, 452, 1],
          [74, 470, 0.8],
          [352, 458, 1.1],
          [320, 478, 0.75],
        ].map(([x, y, s], i) => (
          <g key={i} opacity="0.9">
            <Rosette cx={x} cy={y} r={18 * s} petal={p.bloom} core={p.archLine} petals={6} />
            <path
              d={`M${x} ${y + 6} C ${x - 8} ${y + 24}, ${x - 2} ${y + 38}, ${x + 6} ${y + 46}`}
              stroke={p.foliage}
              strokeWidth="2"
              fill="none"
            />
            <ellipse cx={x - 8} cy={y + 26} rx="7" ry="3.4" fill={p.foliage} transform={`rotate(-24 ${x - 8} ${y + 26})`} opacity="0.9" />
            <ellipse cx={x + 8} cy={y + 34} rx="7" ry="3.4" fill={p.foliage} transform={`rotate(22 ${x + 8} ${y + 34})`} opacity="0.9" />
          </g>
        ))}
      </g>

      {/* scattered petals */}
      {petals.map((pt, i) => (
        <ellipse key={i} cx={pt.x} cy={pt.y} rx={pt.r} ry={pt.r * 0.5} fill={p.bloom} opacity={pt.o} />
      ))}

      {/* lanterns */}
      <g opacity="0.9">
        {[
          [70, 104],
          [330, 112],
        ].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y - 30} V${y - 6}`} stroke={p.archLine} strokeWidth="0.8" opacity="0.5" />
            <path d={`M${x - 7} ${y - 8} h14 l3 18 h-20 Z`} fill={p.accent} />
            <circle cx={x} cy={y + 6} r={10} fill={p.bloom} opacity="0.25" />
          </g>
        ))}
      </g>

      {/* inner border + corners */}
      <rect
        x="10"
        y="10"
        width="380"
        height="500"
        stroke={gold}
        strokeWidth="1.2"
        strokeOpacity="0.55"
        fill="none"
      />
      {[
        [10, 10, 0],
        [390, 10, 90],
        [390, 510, 180],
        [10, 510, 270],
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} opacity="0.75">
          <path d="M0 0 C 22 4 34 16 38 34 C 24 26 12 22 0 22 Z" fill="none" stroke={gold} strokeWidth="1.1" />
          <circle cx="8" cy="8" r="1.8" fill={gold} />
        </g>
      ))}

      <rect width="400" height="520" fill={`url(#${id}-vig)`} />
    </svg>
  );
}

export default Portrait;
