import { useId, useMemo } from "react";
import { mulberry32 } from "../lib/utils";

/** Unique, CSS-safe prefix for every def in one illustration instance. */
export function useArtId(prefix = "a") {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  return `${prefix}${raw}`;
}

/** Champagne-to-bronze metal. Reference with `url(#${id}-gold)`. */
export function GoldGradients({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0.1" y1="0" x2="0.65" y2="1">
        <stop offset="0" stopColor="#fff6da" />
        <stop offset="0.18" stopColor="#f2dcab" />
        <stop offset="0.42" stopColor="#d3aa63" />
        <stop offset="0.58" stopColor="#a97a33" />
        <stop offset="0.72" stopColor="#e7c78d" />
        <stop offset="0.88" stopColor="#8f6427" />
        <stop offset="1" stopColor="#f5e3b6" />
      </linearGradient>
      <linearGradient id={`${id}-gold-h`} x1="0" y1="0" x2="1" y2="0.2">
        <stop offset="0" stopColor="#8f6427" />
        <stop offset="0.2" stopColor="#e7c78d" />
        <stop offset="0.48" stopColor="#fff6da" />
        <stop offset="0.72" stopColor="#d3aa63" />
        <stop offset="1" stopColor="#9a6f2c" />
      </linearGradient>
      <linearGradient id={`${id}-gold-dim`} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#e0c290" />
        <stop offset="0.5" stopColor="#a97f3d" />
        <stop offset="1" stopColor="#6f4a1d" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.75" />
        <stop offset="0.45" stopColor="#f2b06a" stopOpacity="0.32" />
        <stop offset="1" stopColor="#f2b06a" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** Four-point heirloom sparkle. */
export function sparklePath(size: number) {
  const s = size;
  const i = s * 0.16;
  return `M0 ${-s} Q ${i} ${-i} ${s} 0 Q ${i} ${i} 0 ${s} Q ${-i} ${i} ${-s} 0 Q ${-i} ${-i} 0 ${-s} Z`;
}

export function Sparkle({
  x,
  y,
  size,
  fill,
  opacity = 1,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
  opacity?: number;
}) {
  return (
    <path
      d={sparklePath(size)}
      fill={fill}
      opacity={opacity}
      transform={`translate(${x} ${y})`}
    />
  );
}

interface Star {
  x: number;
  y: number;
  r: number;
  o: number;
  big: boolean;
}

/**
 * Three animated layers of stars — cheap to composite, deterministic layout.
 */
export function StarField({
  width,
  height,
  count,
  seed,
  maxY = height,
  minY = 0,
  pale = "#fff6e2",
  accent = "#c9b6ff",
}: {
  width: number;
  height: number;
  count: number;
  seed: number;
  maxY?: number;
  minY?: number;
  pale?: string;
  accent?: string;
}) {
  const layers = useMemo(() => {
    const rand = mulberry32(seed);
    const buckets: Star[][] = [[], [], []];
    for (let i = 0; i < count; i += 1) {
      const star: Star = {
        x: rand() * width,
        y: minY + rand() * (maxY - minY),
        r: 0.5 + rand() * 1.35,
        o: 0.25 + rand() * 0.7,
        big: rand() > 0.965,
      };
      buckets[Math.floor(rand() * 3)].push(star);
    }
    return buckets;
  }, [count, height, maxY, minY, seed, width]);

  return (
    <g pointerEvents="none">
      {layers.map((layer, li) => (
        <g
          key={li}
          style={{
            animation: `twinkle ${6.5 + li * 2.7}s ease-in-out ${li * 1.3}s infinite`,
          }}
        >
          {layer.map((s, i) =>
            s.big ? (
              <g key={i} opacity={s.o}>
                <Sparkle x={s.x} y={s.y} size={s.r * 3.8} fill={pale} opacity={0.55} />
                <circle cx={s.x} cy={s.y} r={s.r * 0.6} fill="#fffdf6" />
              </g>
            ) : (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={i % 9 === 0 ? accent : pale}
                opacity={s.o}
              />
            ),
          )}
        </g>
      ))}
    </g>
  );
}

/** A symmetric acanthus scroll used at corners and around frames. */
export function Filigree({
  className,
  fill = "none",
  stroke = "currentColor",
  strokeWidth = 1.2,
  scale = 1,
  opacity = 1,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  scale?: number;
  opacity?: number;
}) {
  return (
    <g
      className={className}
      transform={`scale(${scale})`}
      opacity={opacity}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    >
      <path d="M0 0 C 14 -10 34 -9 44 3 C 53 14 44 27 33 23 C 24 20 26 9 35 10" />
      <path d="M10 2 C 20 0 28 4 31 10" opacity="0.6" />
      <path d="M0 0 C -2 12 4 24 15 30 C 24 35 31 31 31 25" />
      <path d="M4 6 C 7 13 12 17 18 19" opacity="0.6" />
      <path d="M24 22 C 30 26 38 25 42 19" opacity="0.5" />
      <circle cx="10" cy="4" r="1.5" fill={stroke} stroke="none" opacity="0.8" />
      <circle cx="27" cy="24" r="1.1" fill={stroke} stroke="none" opacity="0.7" />
    </g>
  );
}

/** Six-petal bloom; used in garlands, borders and garden beds. */
export function Rosette({
  cx,
  cy,
  r,
  petal,
  edge,
  core,
  petals = 6,
  rotate = 0,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  petal: string;
  edge?: string;
  core: string;
  petals?: number;
  rotate?: number;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`} opacity={opacity}>
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-r * 0.58}
          rx={r * 0.32}
          ry={r * 0.56}
          fill={petal}
          stroke={edge}
          strokeWidth={edge ? r * 0.035 : 0}
          transform={`rotate(${(360 / petals) * i})`}
        />
      ))}
      <circle r={r * 0.19} fill={core} />
    </g>
  );
}

/** Ornamental gold divider with a central lozenge. */
export function Ornament({
  width = 220,
  color = "#E6CFA0",
  diamond = true,
}: {
  width?: number;
  color?: string;
  diamond?: boolean;
}) {
  const half = width / 2;
  return (
    <svg
      width={width}
      height="22"
      viewBox={`0 0 ${width} 22`}
      fill="none"
      aria-hidden="true"
      className="block"
    >
      <path
        d={`M0 11 H${half - 18}`}
        stroke={color}
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d={`M${half + 18} 11 H${width}`}
        stroke={color}
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d={`M${half - 16} 11 C ${half - 11} 4, ${half - 5} 4, ${half} 11 C ${half - 5} 18, ${half - 11} 18, ${half - 16} 11 Z`}
        stroke={color}
        strokeWidth="0.9"
        fill="none"
      />
      <path
        d={`M${half + 16} 11 C ${half + 11} 4, ${half + 5} 4, ${half} 11 C ${half + 5} 18, ${half + 11} 18, ${half + 16} 11 Z`}
        stroke={color}
        strokeWidth="0.9"
        fill="none"
      />
      {diamond ? (
        <>
          <path d={`M${half} 5 L${half + 4} 11 L${half} 17 L${half - 4} 11 Z`} fill={color} opacity="0.9" />
          <circle cx={half - 24} cy="11" r="1.4" fill={color} opacity="0.8" />
          <circle cx={half + 24} cy="11" r="1.4" fill={color} opacity="0.8" />
        </>
      ) : null}
    </svg>
  );
}

/** Soft painterly grain + vignette overlay for illustration wrappers. */
export function ArtVignette({
  className = "",
  color = "#2a1040",
  opacity = 0.55,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 50% 42%, transparent 38%, ${color} 130%)`,
        opacity,
      }}
    />
  );
}
