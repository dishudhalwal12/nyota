import { useMemo } from "react";
import { mulberry32 } from "../lib/utils";
import { GoldGradients, Sparkle, StarField, useArtId } from "./common";

type Pt = [number, number];

interface Layout {
  w: number;
  h: number;
  palace: { cx: number; base: number; scale: number };
  trees: { x: number; y: number; s: number; canopy: number }[];
  skyTop: number;
  path: { cx: number; base: number };
}

const MOBILE: Layout = {
  w: 720,
  h: 900,
  palace: { cx: 372, base: 742, scale: 0.62 },
  trees: [
    { x: 66, y: 700, s: 1.5, canopy: 1.25 },
    { x: 200, y: 724, s: 1.05, canopy: 0.9 },
    { x: 640, y: 706, s: 1.45, canopy: 1.18 },
    { x: 520, y: 736, s: 0.95, canopy: 0.8 },
  ],
  skyTop: 0,
  path: { cx: 360, base: 806 },
};

const DESKTOP: Layout = {
  w: 1600,
  h: 820,
  palace: { cx: 800, base: 704, scale: 0.8 },
  trees: [
    { x: 130, y: 660, s: 1.85, canopy: 1.5 },
    { x: 330, y: 690, s: 1.2, canopy: 1 },
    { x: 1470, y: 654, s: 1.9, canopy: 1.55 },
    { x: 1268, y: 686, s: 1.15, canopy: 0.95 },
    { x: 500, y: 700, s: 0.8, canopy: 0.7 },
    { x: 1100, y: 702, s: 0.78, canopy: 0.68 },
  ],
  skyTop: 0,
  path: { cx: 800, base: 760 },
};

function OnionDome({
  cx,
  base,
  half,
  height,
  fill,
}: {
  cx: number;
  base: number;
  half: number;
  height: number;
  fill: string;
}) {
  return (
    <path
      d={`M${cx - half} ${base}
        C${cx - half} ${base - height * 0.34}, ${cx - half * 0.8} ${base - height * 0.54}, ${cx - half * 0.56} ${base - height * 0.7}
        C${cx - half * 0.3} ${base - height * 0.87}, ${cx - half * 0.2} ${base - height * 0.92}, ${cx} ${base - height}
        C${cx + half * 0.2} ${base - height * 0.92}, ${cx + half * 0.3} ${base - height * 0.87}, ${cx + half * 0.56} ${base - height * 0.7}
        C${cx + half * 0.8} ${base - height * 0.54}, ${cx + half} ${base - height * 0.34}, ${cx + half} ${base}
        Z`}
      fill={fill}
    />
  );
}

function FinialMark({ cx, y, s }: { cx: number; y: number; s: number }) {
  return (
    <g>
      <path d={`M${cx} ${y} V${y - 16 * s}`} stroke="#e6cfa0" strokeWidth={1.8 * s} />
      <circle cx={cx} cy={y - 20 * s} r={2.6 * s} fill="#ffe9b8" />
      <path d={`M${cx - 4 * s} ${y - 24 * s} Q${cx} ${y - 34 * s} ${cx + 4 * s} ${y - 24 * s} Q${cx} ${y - 27 * s} ${cx - 4 * s} ${y - 24 * s} Z`} fill="#ffe9b8" />
    </g>
  );
}

function PalaceMark({ layout, id }: { layout: Layout; id: string }) {
  const { cx, base, scale: s } = layout.palace;
  const gold = `url(#${id}-gold)`;
  const cs = `url(#${id}-castle)`;

  return (
    <g>
      <ellipse cx={cx} cy={base - 40 * s} rx={250 * s} ry={150 * s} fill={`url(#${id}-glow)`} opacity="0.8" />

      {/* central mass */}
      <rect x={cx - 150 * s} y={base - 190 * s} width={300 * s} height={190 * s} fill={cs} />
      <rect x={cx - 160 * s} y={base - 196 * s} width={320 * s} height={8 * s} fill={gold} opacity="0.6" />

      {/* side towers */}
      {[-1, 1].map((dir) => (
        <g key={dir}>
          <rect
            x={dir > 0 ? cx + 150 * s : cx - 196 * s}
            y={base - 150 * s}
            width={46 * s}
            height={150 * s}
            fill={cs}
          />
          <OnionDome
            cx={cx + dir * 173 * s}
            base={base - 150 * s}
            half={24 * s}
            height={42 * s}
            fill={`url(#${id}-dome)`}
          />
          <path d={`M${cx + dir * 173 * s} ${base - 192 * s} V${base - 206 * s}`} stroke={gold} strokeWidth={1.5 * s} />
        </g>
      ))}

      {/* corner kiosks */}
      {[-1, 1].map((dir) => (
        <g key={`k-${dir}`}>
          <rect
            x={dir > 0 ? cx + 196 * s : cx - 238 * s}
            y={base - 112 * s}
            width={42 * s}
            height={112 * s}
            fill={cs}
          />
          <OnionDome
            cx={cx + dir * 217 * s}
            base={base - 112 * s}
            half={22 * s}
            height={34 * s}
            fill={`url(#${id}-dome)`}
          />
          <circle cx={cx + dir * 217 * s} cy={base - 150 * s} r={2.4 * s} fill="#ffe2a0" />
        </g>
      ))}

      {/* central dome */}
      <OnionDome
        cx={cx}
        base={base - 190 * s}
        half={82 * s}
        height={120 * s}
        fill={`url(#${id}-dome)`}
      />
      {[-0.7, -0.42, -0.14, 0.14, 0.42, 0.7].map((k, i) => (
        <path
          key={i}
          d={`M${cx + k * 78 * s} ${base - 190 * s} C ${cx + k * 74 * s} ${base - 232 * s}, ${cx + k * 40 * s} ${base - 280 * s}, ${cx} ${base - 308 * s}`}
          stroke="#7d5320"
          strokeOpacity="0.3"
          strokeWidth={1.3 * s}
          fill="none"
        />
      ))}
      <path
        d={`M${cx - 86 * s} ${base - 190 * s} q${86 * s} ${24 * s} ${172 * s} 0`}
        fill="none"
        stroke="#fff1c8"
        strokeOpacity="0.45"
        strokeWidth={2 * s}
      />
      <rect x={cx - 88 * s} y={base - 192 * s} width={176 * s} height={6 * s} fill={gold} />
      <FinialMark cx={cx} y={base - 314 * s} s={s} />
      <path d={`M${cx} ${base - 318 * s} V${base - 340 * s}`} stroke={gold} strokeWidth={2 * s} />
      <circle cx={cx} cy={base - 345 * s} r={3.4 * s} fill="#ffe9b8" />
      <path
        d={`M${cx - 4 * s} ${base - 330 * s} q${22 * s} ${4 * s} ${32 * s} ${18 * s} l${-32 * s} ${-4 * s} Z`}
        fill="#c93b72"
        opacity="0.85"
      />

      {/* windows */}
      {[-112, -76, -40, 0, 40, 76, 112].map((dx, i) => (
        <g key={i}>
          <path
            d={`M${cx + dx * s - 7 * s} ${base - 44 * s} v${-46 * s} a${7 * s} ${7 * s} 0 0 1 ${14 * s} 0 v${46 * s} Z`}
            fill={`url(#${id}-window)`}
            opacity={i % 2 === 0 ? 0.95 : 0.7}
          />
          <circle cx={cx + dx * s} cy={base - 70 * s} r={20 * s} fill={`url(#${id}-glow)`} opacity="0.5" />
        </g>
      ))}
      {[-196, -173, 173, 196].map((dx, i) => (
        <circle key={`t-${i}`} cx={cx + dx * s} cy={base - 60 * s} r={3.4 * s} fill="#ffd79a" />
      ))}

      {/* base steps */}
      <path
        d={`M${cx - 200 * s} ${base} L${cx - 180 * s} ${base - 24 * s} H${cx + 180 * s} L${cx + 200 * s} ${base} Z`}
        fill="#241235"
      />
      <path d={`M${cx - 186 * s} ${base - 24 * s} H${cx + 186 * s}`} stroke={gold} strokeWidth={1.2 * s} opacity="0.5" />
    </g>
  );
}

function MagicalTree({
  x,
  y,
  s,
  canopy,
  id,
  seed,
}: {
  x: number;
  y: number;
  s: number;
  canopy: number;
  id: string;
  seed: number;
}) {
  const blossoms = useMemo(() => {
    const rand = mulberry32(seed * 137 + 11);
    return Array.from({ length: 11 }).map((_, i) => {
      const t = i / 10;
      return {
        cx: (rand() * 2 - 1) * 70 * canopy,
        cy: -150 * s - rand() * 120 * canopy,
        r: (22 + rand() * 24) * canopy,
        glow: 0.2 + rand() * 0.3,
        dots: Array.from({ length: 5 }).map(() => ({
          dx: (rand() * 2 - 1) * 22 * canopy,
          dy: (rand() * 2 - 1) * 18 * canopy,
          r: 1 + rand() * 1.6,
        })),
      };
    });
  }, [canopy, s, seed]);

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* trunk */}
      <path
        d={`M0 0 C ${-6 * s} ${-40 * s} ${-14 * s} ${-80 * s} ${-8 * s} ${-130 * s} C ${-4 * s} ${-170 * s} ${4 * s} ${-196 * s} ${10 * s} ${-210 * s}`}
        stroke={`url(#${id}-trunk)`}
        strokeWidth={9 * s}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M-6 -110 C ${-40 * s} ${-140 * s} ${-70 * s} ${-160 * s} ${-96 * s} ${-180 * s} M4 -150 C ${34 * s} ${-172 * s} ${58 * s} ${-186 * s} ${78 * s} ${-200 * s}`}
        stroke={`url(#${id}-trunk)`}
        strokeWidth={4 * s}
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* glowing canopies */}
      <g filter={`url(#${id}-treeBlur)`}>
        {blossoms.map((b, i) => (
          <circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill="#ff86bd"
            opacity={b.glow}
          />
        ))}
      </g>
      <g>
        {blossoms.map((b, i) => (
          <circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r={b.r * 0.72}
            fill="#3a1c46"
            stroke="#d98cb4"
            strokeWidth={0.8}
            strokeOpacity="0.35"
            opacity="0.55"
          />
        ))}
        {blossoms.flatMap((b, i) =>
          b.dots.map((d, j) => (
            <circle
              key={`${i}-${j}`}
              cx={b.cx + d.dx}
              cy={b.cy + d.dy}
              r={d.r}
              fill="#ffd6e8"
              opacity={0.5 + (j % 3) * 0.14}
            />
          )),
        )}
      </g>
      {/* trunk line highlight */}
      <path
        d={`M0 0 C ${-6 * s} ${-40 * s} ${-14 * s} ${-80 * s} ${-8 * s} ${-130 * s}`}
        stroke="#e3d2f2"
        strokeOpacity="0.25"
        strokeWidth={2 * s}
        fill="none"
      />
    </g>
  );
}

function SceneDefs({ id }: { id: string }) {
  return (
    <>
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#1d0d33" stopOpacity="0" />
          <stop offset="0.18" stopColor="#241039" stopOpacity="0.7" />
          <stop offset="0.45" stopColor="#2C1647" />
          <stop offset="0.78" stopColor="#321a4c" />
          <stop offset="1" stopColor="#241031" />
        </linearGradient>
        <linearGradient id={`${id}-castle`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#4a2860" />
          <stop offset="0.5" stopColor="#301a44" />
          <stop offset="1" stopColor="#1d0e2c" />
        </linearGradient>
        <linearGradient id={`${id}-dome`} x1="0.15" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#fff1c8" />
          <stop offset="0.4" stopColor="#e2bb79" />
          <stop offset="0.75" stopColor="#a87a3a" />
          <stop offset="1" stopColor="#efd8a4" />
        </linearGradient>
        <linearGradient id={`${id}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6ae" />
          <stop offset="1" stopColor="#eda85f" />
        </linearGradient>
        <linearGradient id={`${id}-trunk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cbb8dd" />
          <stop offset="0.5" stopColor="#9d87b5" />
          <stop offset="1" stopColor="#6c567f" />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c1440" />
          <stop offset="1" stopColor="#150823" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd79a" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffd79a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-aurora`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4ade80" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#34d399" stopOpacity="0.08" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-treeBlur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${id}-flyBlur`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
    </>
  );
}

function Wanderers({ layout, id }: { layout: Layout; id: string }) {
  const { cx, base } = layout.path;
  const s = layout.w > 1000 ? 1.05 : 0.92;
  return (
    <g transform={`translate(${cx} ${base}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="46" ry="7" fill="#0d0414" opacity="0.5" />
      <ellipse cx="0" cy="-8" rx="66" ry="30" fill={`url(#${id}-glow)`} opacity="0.5" />
      {/* bride */}
      <g>
        <path d="M-30 0 C-26 -18 -20 -38 -16 -54 L-2 -54 C0 -38 4 -18 8 0 Z" fill="#f4e6cd" />
        <path d="M-30 0 C-20 -4 -6 -4 8 0 C-4 3 -18 3 -30 0 Z" fill="#9c2a52" />
        <path d="M-16 -54 L-2 -54 L-1 -66 L-17 -66 Z" fill="#9c2a52" />
        <circle cx="-9" cy="-74" r="6" fill="#d9a982" />
        <path d="M-17 -82 C-18 -94 -6 -99 0 -93 C4 -88 2 -81 -2 -78 C-8 -75 -14 -76 -17 -82 Z" fill="#9c2a52" />
        <path d="M-14 -82 C-20 -74 -22 -60 -21 -48 L-15 -47 C-16 -60 -14 -72 -8 -79 Z" fill="#9c2a52" />
        <path d="M-3 -66 C4 -63 9 -60 12 -57" stroke="#d9a982" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* groom */}
      <g>
        <path d="M10 -62 C9 -44 10 -20 12 0 L34 0 C36 -20 36 -44 35 -62 C28 -70 16 -70 10 -62 Z" fill="#f8ecd6" />
        <path d="M27 -66 L14 -40 L18 -38 L31 -62 Z" fill="#7d2145" />
        <circle cx="23" cy="-74" r="6" fill="#c98a5f" />
        <path d="M15 -78 C15 -90 31 -90 31 -78 C27 -83 19 -83 15 -78 Z" fill="#f8ecd6" />
        <path d="M16 -88 L18 -98 L20 -87 Z" fill="#f8ecd6" />
        <path d="M29 -90 C34 -97 39 -95 38 -91 C35 -88 32 -88 30 -87 Z" fill="#9c2a52" />
        <path d="M13 -64 C8 -62 4 -60 1 -58" stroke="#f8ecd6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function FooterArt({ variant = "desktop" }: { variant?: "mobile" | "desktop" }) {
  const id = useArtId(`footer${variant}`);
  const layout = variant === "mobile" ? MOBILE : DESKTOP;

  const fliers = useMemo(() => {
    const rand = mulberry32(4242);
    return Array.from({ length: 26 }).map(() => ({
      x: rand() * layout.w,
      y: layout.h * 0.5 + rand() * layout.h * 0.45,
      r: 1.2 + rand() * 2.2,
      o: 0.3 + rand() * 0.6,
    }));
  }, [layout]);

  return (
    <svg
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <SceneDefs id={id} />
      <rect width={layout.w} height={layout.h} fill={`url(#${id}-sky)`} />

      <StarField
        width={layout.w}
        height={layout.h}
        count={variant === "mobile" ? 150 : 240}
        maxY={layout.h * 0.55}
        seed={727}
      />

      {/* aurora */}
      <ellipse
        cx={layout.w * 0.62}
        cy={layout.h * 0.28}
        rx={layout.w * 0.36}
        ry={layout.h * 0.26}
        fill={`url(#${id}-aurora)`}
        style={{ mixBlendMode: "screen" }}
      />
      <ellipse
        cx={layout.w * 0.28}
        cy={layout.h * 0.32}
        rx={layout.w * 0.22}
        ry={layout.h * 0.2}
        fill={`url(#${id}-aurora)`}
        opacity="0.6"
        style={{ mixBlendMode: "screen" }}
      />

      {/* distant tree line */}
      <path
        d={`M0 ${layout.h * 0.72} C ${layout.w * 0.15} ${layout.h * 0.66} ${layout.w * 0.28} ${layout.h * 0.74} ${layout.w * 0.42} ${layout.h * 0.69} C ${layout.w * 0.58} ${layout.h * 0.64} ${layout.w * 0.72} ${layout.h * 0.72} ${layout.w} ${layout.h * 0.67} V${layout.h} H0 Z`}
        fill="#1c0d2b"
        opacity="0.7"
      />

      <PalaceMark layout={layout} id={id} />

      {/* enchanted trees, behind and in front */}
      {layout.trees.map((t, i) => (
        <g key={i} opacity={i < 2 ? 0.9 : 1}>
          <MagicalTree x={t.x} y={t.y} s={t.s} canopy={t.canopy} id={id} seed={i + 3} />
        </g>
      ))}

      {/* ground */}
      <path
        d={`M0 ${layout.h * 0.82} C ${layout.w * 0.2} ${layout.h * 0.78} ${layout.w * 0.36} ${layout.h * 0.86} ${layout.w * 0.52} ${layout.h * 0.83} C ${layout.w * 0.72} ${layout.h * 0.79} ${layout.w * 0.88} ${layout.h * 0.85} ${layout.w} ${layout.h * 0.81} V${layout.h} H0 Z`}
        fill={`url(#${id}-ground)`}
      />
      <path
        d={`M0 ${layout.h * 0.82} C ${layout.w * 0.2} ${layout.h * 0.78} ${layout.w * 0.36} ${layout.h * 0.86} ${layout.w * 0.52} ${layout.h * 0.83} C ${layout.w * 0.72} ${layout.h * 0.79} ${layout.w * 0.88} ${layout.h * 0.85} ${layout.w} ${layout.h * 0.81}`}
        stroke="#9d7fb8"
        strokeOpacity="0.22"
        strokeWidth="1.4"
        fill="none"
      />

      {/* grass + floral sparkle */}
      {Array.from({ length: variant === "mobile" ? 34 : 60 }).map((_, i) => {
        const x = (i / (variant === "mobile" ? 34 : 60)) * layout.w + (i % 3) * 8;
        return (
          <path
            key={i}
            d={`M${x} ${layout.h} v${-8 - (i % 4) * 5}`}
            stroke="#8c6ba8"
            strokeOpacity={0.2 + (i % 3) * 0.1}
            strokeWidth="1.2"
          />
        );
      })}

      <Wanderers layout={layout} id={id} />

      {/* drifting fireflies */}
      <g filter={`url(#${id}-flyBlur)`}>
        {fliers.map((f, i) => (
          <circle key={i} cx={f.x} cy={f.y} r={f.r * 2} fill="#ffd79a" opacity={f.o * 0.5} />
        ))}
      </g>
      {fliers.map((f, i) => (
        <circle key={`c-${i}`} cx={f.x} cy={f.y} r={f.r} fill="#fff0c8" opacity={f.o} />
      ))}

      <Sparkle x={layout.w * 0.14} y={layout.h * 0.2} size={7} fill="#fff2cf" opacity={0.6} />
      <Sparkle x={layout.w * 0.86} y={layout.h * 0.3} size={5} fill="#ffe4f0" opacity={0.55} />
    </svg>
  );
}

export default FooterArt;
