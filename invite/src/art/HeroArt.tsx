import { useMemo } from "react";
import { mulberry32 } from "../lib/utils";
import { GoldGradients, Sparkle, StarField, useArtId } from "./common";

type Pt = [number, number];

interface HeroLayout {
  w: number;
  h: number;
  palace: { cx: number; base: number; scale: number };
  path: { top: number; bottom: number; topHalf: number; bottomHalf: number };
  couple: { x: number; y: number; scale: number };
  crowd: { y: number; spread: number; count: number; scale: number }[];
  mountains: { horizon: number; seed: number; layers: { rise: number; light: string; dark: string }[] };
  trees: { y: number; count: number; scale: number };
  stars: { count: number; maxY: number };
  birds: number;
}

const MOBILE: HeroLayout = {
  w: 720,
  h: 1280,
  palace: { cx: 360, base: 1128, scale: 0.78 },
  path: { top: 1110, bottom: 1282, topHalf: 46, bottomHalf: 168 },
  couple: { x: 360, y: 1264, scale: 1.48 },
  crowd: [
    { y: 1132, spread: 236, count: 10, scale: 0.28 },
    { y: 1176, spread: 300, count: 9, scale: 0.36 },
    { y: 1240, spread: 352, count: 8, scale: 0.5 },
  ],
  mountains: {
    horizon: 1112,
    seed: 4417,
    layers: [
      { rise: 430, light: "#b7a4d6", dark: "#5b4477" },
      { rise: 300, light: "#8d76ad", dark: "#33204b" },
    ],
  },
  trees: { y: 1116, count: 40, scale: 1.0 },
  stars: { count: 170, maxY: 760 },
  birds: 6,
};

const DESKTOP: HeroLayout = {
  w: 1600,
  h: 1000,
  palace: { cx: 800, base: 906, scale: 1.02 },
  path: { top: 892, bottom: 1002, topHalf: 74, bottomHalf: 400 },
  couple: { x: 800, y: 962, scale: 1.0 },
  crowd: [
    { y: 910, spread: 360, count: 14, scale: 0.3 },
    { y: 944, spread: 540, count: 12, scale: 0.38 },
    { y: 982, spread: 690, count: 11, scale: 0.5 },
  ],
  mountains: {
    horizon: 900,
    seed: 8821,
    layers: [
      { rise: 360, light: "#b7a4d6", dark: "#5b4477" },
      { rise: 260, light: "#8d76ad", dark: "#2f1d45" },
    ],
  },
  trees: { y: 902, count: 64, scale: 1.2 },
  stars: { count: 230, maxY: 560 },
  birds: 8,
};

/* ── terrain ─────────────────────────────────────────────────────────────── */

const RANGE_FAR: Pt[] = [
  [0, 0.52], [0.05, 0.62], [0.09, 0.48], [0.14, 0.72], [0.19, 0.55],
  [0.24, 0.86], [0.28, 0.62], [0.33, 0.78], [0.38, 0.52], [0.44, 0.14],
  [0.49, 0.44], [0.55, 0.3], [0.6, 0.58], [0.65, 0.38], [0.7, 0.66],
  [0.75, 0.46], [0.8, 0.88], [0.85, 0.6], [0.9, 0.76], [0.95, 0.58], [1, 0.7],
];

const RANGE_NEAR: Pt[] = [
  [0, 0.36], [0.07, 0.5], [0.13, 0.34], [0.2, 0.62], [0.27, 0.4],
  [0.34, 0.56], [0.4, 0.36], [0.47, 0.6], [0.54, 0.42], [0.61, 0.58],
  [0.68, 0.38], [0.75, 0.62], [0.82, 0.44], [0.89, 0.56], [0.95, 0.4], [1, 0.5],
];

function rangePoints(norm: Pt[], w: number, horizon: number, rise: number): Pt[] {
  return norm.map(([x, h]) => [x * w, horizon - h * rise] as Pt);
}

function jaggedPath(pts: Pt[], closeAt: number) {
  return (
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") +
    ` L${pts[pts.length - 1][0].toFixed(1)} ${closeAt} L${pts[0][0].toFixed(1)} ${closeAt} Z`
  );
}

function Mountains({ layout, id }: { layout: HeroLayout; id: string }) {
  const ranges = useMemo(() => {
    const base = layout.mountains.horizon;
    const far = rangePoints(RANGE_FAR, layout.w, base - 16, layout.mountains.layers[0].rise);
    const near = rangePoints(RANGE_NEAR, layout.w, base + 22, layout.mountains.layers[1].rise);
    return [
      { pts: far, d: jaggedPath(far, layout.h + 80), grad: "range-0" },
      { pts: near, d: jaggedPath(near, layout.h + 80), grad: "range-2" },
    ];
  }, [layout]);

  return (
    <g>
      {ranges.map((range, i) => (
        <g key={i}>
          <path d={range.d} fill={`url(#${id}-${range.grad})`} />
          {i === 0
            ? RANGE_FAR.map(([nx, nh], j) => {
                if (nh < 0.72) return null;
                const px = nx * layout.w;
                const py = layout.mountains.horizon - 16 - nh * layout.mountains.layers[0].rise;
                const u = layout.w * 0.026;
                return (
                  <path
                    key={`snow-${j}`}
                    d={`M${px - u * 1.1} ${py + u * 1.6} L${px} ${py} L${px + u} ${py + u * 1.35} L${px + u * 0.42} ${py + u * 2.2} L${px - u * 0.2} ${py + u * 1.9} Z`}
                    fill="#cfc0e8"
                    opacity="0.28"
                  />
                );
              })
            : null}
          {/* sunlit crest on the far peaks only */}
          {i === 0 ? (
            <path
              d={range.pts.map((p, j) => `${j === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ")}
              fill="none"
              stroke="#d9c9f2"
              strokeOpacity="0.24"
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
          ) : null}
        </g>
      ))}

      {/* valley haze so the ranges dissolve into the forest */}
      <rect
        x="0"
        y={layout.mountains.horizon - 170}
        width={layout.w}
        height="230"
        fill={`url(#${id}-haze)`}
      />

      {/* auroral light spilling across the ridges */}
      <ellipse
        cx={layout.w * 0.58}
        cy={layout.mountains.horizon - 70}
        rx={layout.w * 0.4}
        ry={150}
        fill={`url(#${id}-aurora-green)`}
        style={{ mixBlendMode: "screen" }}
      />
    </g>
  );
}

function Pine({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      d={`M${x} ${y - 82 * s} L${x + 10 * s} ${y - 50 * s} L${x + 4 * s} ${y - 52 * s} L${x + 16 * s} ${y - 20 * s} L${x + 6 * s} ${y - 22 * s} L${x + 20 * s} ${y} L${x - 20 * s} ${y} L${x - 6 * s} ${y - 22 * s} L${x - 16 * s} ${y - 20 * s} L${x - 4 * s} ${y - 52 * s} L${x - 10 * s} ${y - 50 * s} Z`}
      fill={fill}
    />
  );
}

function Forest({ layout, id }: { layout: HeroLayout; id: string }) {
  const { trees } = layout;
  const items = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 991);
    return Array.from({ length: trees.count }).map((_, i) => ({
      x: -40 + (i / (trees.count - 1)) * (layout.w + 80) + (rand() - 0.5) * 24,
      s: (0.55 + rand() * 0.9) * trees.scale,
      o: 0.55 + rand() * 0.45,
    }));
  }, [layout, trees]);

  return (
    <g>
      {items.map((t, i) => (
        <g key={i} opacity={t.o}>
          <Pine x={t.x} y={trees.y + 10} s={t.s} fill={`url(#${id}-tree)`} />
        </g>
      ))}
      <rect
        x="0"
        y={trees.y - 30}
        width={layout.w}
        height="46"
        fill={`url(#${id}-fog)`}
        opacity="0.7"
      />
    </g>
  );
}

/* ── palace ─────────────────────────────────────────────────────────────── */

function OnionDome({
  cx,
  base,
  half,
  height,
  fill,
  stroke,
  strokeWidth = 1,
}: {
  cx: number;
  base: number;
  half: number;
  height: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const d = `M${cx - half} ${base}
    C${cx - half} ${base - height * 0.34}, ${cx - half * 0.8} ${base - height * 0.54}, ${cx - half * 0.56} ${base - height * 0.7}
    C${cx - half * 0.3} ${base - height * 0.87}, ${cx - half * 0.2} ${base - height * 0.92}, ${cx} ${base - height}
    C${cx + half * 0.2} ${base - height * 0.92}, ${cx + half * 0.3} ${base - height * 0.87}, ${cx + half * 0.56} ${base - height * 0.7}
    C${cx + half * 0.8} ${base - height * 0.54}, ${cx + half} ${base - height * 0.34}, ${cx + half} ${base}
    Z`;
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
}

function Finial({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 2 V-14" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="-17" r="2.4" fill={color} />
      <path d="M-4 -21 Q0 -30 4 -21 Q0 -24 -4 -21 Z" fill={color} />
      <path d="M-3 -7 Q0 -10 3 -7" fill="none" stroke={color} strokeWidth="1.1" />
    </g>
  );
}

function Arch({
  x,
  y,
  w,
  h,
  fill,
  stroke,
  id,
  lattice = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  stroke?: string;
  id: string;
  lattice?: boolean;
}) {
  const path = `M${x} ${y + h} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} Z`;
  return (
    <g>
      <path d={path} fill={fill} />
      {stroke ? <path d={path} fill="none" stroke={stroke} strokeWidth={1.1} /> : null}
      {lattice ? (
        <>
          <clipPath id={`${id}-archclip`}>
            <path d={path} />
          </clipPath>
          <g clipPath={`url(#${id}-archclip)`} stroke={stroke ?? "#e6cfa0"} strokeWidth="1" opacity="0.45">
            <path d={`M${x - 4} ${y + h * 0.62} H${x + w + 4}`} />
            <path d={`M${x - 4} ${y + h * 0.78} H${x + w + 4}`} />
            <path d={`M${x + w * 0.25} ${y} V${y + h}`} />
            <path d={`M${x + w * 0.5} ${y} V${y + h}`} />
            <path d={`M${x + w * 0.75} ${y} V${y + h}`} />
          </g>
        </>
      ) : null}
    </g>
  );
}

function Palace({ layout, id }: { layout: HeroLayout; id: string }) {
  const { cx, base, scale: s } = layout.palace;
  const g = `url(#${id}-gold)`;
  const wall = `url(#${id}-palace)`;
  const wallLit = `url(#${id}-palace-lit)`;
  const warm = `url(#${id}-window)`;
  const trim = "#e6cfa0";

  const mainArches = [-88, -46, 0, 46, 88].map((dx, i) => {
    const center = i === 2;
    return {
      x: cx + (dx - (center ? 23 : 16)) * s,
      y: base - (center ? 164 : 148) * s,
      w: (center ? 46 : 32) * s,
      h: (center ? 122 : 92) * s,
      lit: i === 2,
    };
  });

  const marigold = (x: number, y: number, r: number, key: string) => (
    <g key={key}>
      <circle cx={x} cy={y} r={r} fill="#e9913a" />
      <circle cx={x} cy={y} r={r * 0.55} fill="#f7cd7a" />
    </g>
  );

  return (
    <g>
      <ellipse cx={cx} cy={base - 108 * s} rx={250 * s} ry={170 * s} fill={`url(#${id}-glow)`} />

      {/* ── terrace & steps ── */}
      <path
        d={`M${cx - 348 * s} ${base} L${cx - 314 * s} ${base - 30 * s} L${cx + 314 * s} ${base - 30 * s} L${cx + 348 * s} ${base} Z`}
        fill={`url(#${id}-terrace)`}
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${cx - (348 - i * 8) * s} ${base} L${cx - (340 - i * 8) * s} ${base - 9 * s} L${cx + (340 - i * 8) * s} ${base - 9 * s} L${cx + (348 - i * 8) * s} ${base} Z`}
          fill={i % 2 ? "#2a123e" : "#361a49"}
          opacity={0.9}
        />
      ))}
      {/* side stairways */}
      {[-1, 1].map((dir) => (
        <g key={`stair-${dir}`}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${cx + dir * (196 + i * 14) * s} ${base - 30 * s} h${14 * s} v${10 * s} h${-14 * s} Z`}
              fill="#4a2a56"
            />
          ))}
        </g>
      ))}

      {/* ── corner towers ── */}
      {[-1, 1].map((dir) => {
        const inner = 254;
        const width = 54;
        return (
          <g key={`tower-${dir}`}>
            <rect
              x={dir > 0 ? cx + inner * s : cx - (inner + width) * s}
              y={base - 146 * s}
              width={width * s}
              height={116 * s}
              fill={dir > 0 ? wallLit : wall}
            />
            <path
              d={`M${dir > 0 ? cx + inner * s : cx - (inner + width) * s} ${base - 146 * s} h${width * s} l${-7 * s} ${-10 * s} h${-(width - 14) * s} Z`}
              fill={g}
              opacity="0.8"
            />
            <OnionDome
              cx={cx + dir * (inner + width / 2) * s}
              base={base - 155 * s}
              half={27 * s}
              height={44 * s}
              fill={`url(#${id}-dome)`}
              stroke="#f7e5b8"
              strokeWidth={0.6}
            />
            <Finial x={cx + dir * (inner + width / 2) * s} y={base - 199 * s} s={s * 0.78} color="#f8e5b2" />
            <Arch
              x={cx + dir * (inner + width / 2) * s - 9 * s}
              y={base - 96 * s}
              w={18 * s}
              h={40 * s}
              fill={warm}
              stroke={g}
              id={`${id}-tw${dir}`}
            />
          </g>
        );
      })}

      {/* ── side wings ── */}
      {[-1, 1].map((dir) => (
        <g key={`wing-${dir}`}>
          <rect
            x={dir > 0 ? cx + 120 * s : cx - 254 * s}
            y={base - 166 * s}
            width={134 * s}
            height={136 * s}
            fill={dir > 0 ? wallLit : wall}
          />
          {/* roof cornice + merlons */}
          <rect
            x={dir > 0 ? cx + 114 * s : cx - 254 * s}
            y={base - 172 * s}
            width={140 * s}
            height={8 * s}
            fill={g}
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${cx + dir * (122 + i * 22) * s} ${base - 172 * s} v${-9 * s} h${10 * s} v${9 * s} Z`}
              fill={dir > 0 ? wallLit : wall}
              stroke={trim}
              strokeOpacity="0.28"
              strokeWidth={0.6}
            />
          ))}
          {/* arcade */}
          {[-1, 0, 1].map((k) => (
            <Arch
              key={k}
              x={cx + dir * (152 + k * 38) * s - 13 * s}
              y={base - 130 * s}
              w={26 * s}
              h={76 * s}
              fill={k === 0 ? warm : "#311647"}
              stroke={g}
              id={`${id}-wa${dir}${k}`}
              lattice={k !== 0}
            />
          ))}
          {/* frieze of small jharokhas */}
          {[-1, 0, 1].map((k) => (
            <Arch
              key={`jh-${k}`}
              x={cx + dir * (152 + k * 38) * s - 7 * s}
              y={base - 158 * s}
              w={14 * s}
              h={20 * s}
              fill="#4a2560"
              stroke={trim}
              id={`${id}-jh${dir}${k}`}
              lattice
            />
          ))}
          {/* wing dome */}
          <OnionDome
            cx={cx + dir * 187 * s}
            base={base - 172 * s}
            half={42 * s}
            height={58 * s}
            fill={`url(#${id}-dome)`}
            stroke="#f7e5b8"
            strokeWidth={0.6}
          />
          <path
            d={`M${cx + dir * 187 * s} ${base - 230 * s} V${base - 168 * s}`}
            stroke="#7d5320"
            strokeOpacity="0.3"
            strokeWidth={1}
          />
          <Finial x={cx + dir * 187 * s} y={base - 230 * s} s={s * 0.75} color="#f8e5b2" />

          {/* garland swags on the wing */}
          {[-1, 0].map((k) => {
            const x1 = cx + dir * (152 + k * 38) * s;
            const x2 = cx + dir * (152 + (k + 1) * 38) * s;
            return (
              <path
                key={`sw-${k}`}
                d={`M${x1} ${base - 150 * s} Q${(x1 + x2) / 2} ${base - 130 * s} ${x2} ${base - 150 * s}`}
                fill="none"
                stroke="#c9762c"
                strokeWidth={1.4 * s}
                opacity="0.75"
              />
            );
          })}
        </g>
      ))}

      {/* ── central block ── */}
      <rect x={cx - 122 * s} y={base - 200 * s} width={244 * s} height={170 * s} fill={wallLit} />

      {/* frieze band */}
      <rect x={cx - 122 * s} y={base - 200 * s} width={244 * s} height={40 * s} fill="#3b1c52" />
      {[-96, -64, -32, 0, 32, 64, 96].map((dx, i) => (
        <Arch
          key={`cj-${i}`}
          x={cx + (dx - 9) * s}
          y={base - 192 * s}
          w={18 * s}
          h={26 * s}
          fill="#4a2560"
          stroke={trim}
          id={`${id}-cj${i}`}
          lattice
        />
      ))}
      <rect x={cx - 126 * s} y={base - 162 * s} width={252 * s} height={5 * s} fill={g} opacity="0.9" />

      {/* pilasters */}
      {[-122, -112, -66, -22, 22, 66, 112, 122].map((dx, i) => (
        <path
          key={i}
          d={`M${cx + dx * s} ${base - 158 * s} V${base - 30 * s}`}
          stroke="#6b3d78"
          strokeOpacity="0.5"
          strokeWidth={1.5 * s}
        />
      ))}

      {/* arcade */}
      {mainArches.map((a, i) => (
        <g key={i}>
          <Arch
            x={a.x}
            y={a.y}
            w={a.w}
            h={a.h}
            fill={a.lit ? warm : "#331747"}
            stroke={g}
            id={`${id}-ma${i}`}
            lattice={!a.lit}
          />
          {a.lit ? (
            <path
              d={`M${a.x + a.w * 0.12} ${a.y + a.h * 0.9} V${a.y + a.h * 0.45}`}
              stroke="#fff3d0"
              strokeOpacity="0.35"
              strokeWidth={2 * s}
            />
          ) : null}
        </g>
      ))}

      {/* garlands strung between the arches */}
      {[-67, -23, 23, 67].map((dx, i) => {
        const x1 = cx + (dx - 24) * s;
        const x2 = cx + (dx + 24) * s;
        return (
          <g key={`msw-${i}`}>
            <path
              d={`M${x1} ${base - 158 * s} Q${cx + dx * s} ${base - 130 * s} ${x2} ${base - 158 * s}`}
              fill="none"
              stroke="#b56a26"
              strokeWidth={1.6 * s}
              opacity="0.8"
            />
            {[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((t, j) => {
              const mx = x1 + (x2 - x1) * t;
              const my = base - 158 * s + Math.sin(t * Math.PI) * 24 * s;
              return marigold(mx, my, (2.6 + (j % 2) * 0.8) * s, `mg-${i}-${j}`);
            })}
          </g>
        );
      })}

      {/* plinth */}
      <rect x={cx - 126 * s} y={base - 56 * s} width={252 * s} height={26 * s} fill="#2c1440" />
      <path d={`M${cx - 126 * s} ${base - 56 * s} h${252 * s}`} stroke={g} strokeWidth={2 * s} />
      <path d={`M${cx - 126 * s} ${base - 38 * s} h${252 * s}`} stroke="#8f6427" strokeOpacity="0.45" strokeWidth={1.2 * s} />

      {/* roof cornice + merlons */}
      <rect x={cx - 128 * s} y={base - 204 * s} width={256 * s} height={7 * s} fill={g} />
      {[-108, -84, -60, -36, -12, 12, 36, 60, 84, 108].map((dx, i) => (
        <path
          key={i}
          d={`M${cx + dx * s - 5 * s} ${base - 204 * s} v${-10 * s} h${10 * s} v${10 * s} Z`}
          fill={wallLit}
          stroke={trim}
          strokeOpacity="0.32"
          strokeWidth={0.6}
        />
      ))}

      {/* ── main dome ── */}
      <ellipse cx={cx} cy={base - 244 * s} rx={130 * s} ry={124 * s} fill={`url(#${id}-glow)`} opacity="0.85" />
      <rect x={cx - 84 * s} y={base - 210 * s} width={168 * s} height={10 * s} fill={g} />
      <OnionDome
        cx={cx}
        base={base - 208 * s}
        half={74 * s}
        height={118 * s}
        fill={`url(#${id}-dome)`}
        stroke="#fff0c9"
        strokeWidth={0.9}
      />
      {[-0.74, -0.46, -0.18, 0.18, 0.46, 0.74].map((k, i) => (
        <path
          key={i}
          d={`M${cx + k * 70 * s} ${base - 208 * s} C${cx + k * 66 * s} ${base - 250 * s}, ${cx + k * 38 * s} ${base - 292 * s}, ${cx + k * 5 * s} ${base - 318 * s}`}
          stroke="#7d5320"
          strokeOpacity={0.26}
          strokeWidth={1.2 * s}
          fill="none"
        />
      ))}
      <path
        d={`M${cx - 78 * s} ${base - 206 * s} q${78 * s} ${22 * s} ${156 * s} 0`}
        fill="none"
        stroke="#fff4d2"
        strokeOpacity="0.5"
        strokeWidth={2 * s}
      />
      <Finial x={cx} y={base - 326 * s} s={s * 1.2} color="#ffedc2" />

      {/* pennants */}
      <path
        d={`M${cx + 5 * s} ${base - 324 * s} q${20 * s} ${3 * s} ${30 * s} ${18 * s} l${-30 * s} ${-4 * s} Z`}
        fill="#c93b72"
        opacity="0.9"
      />
      <path
        d={`M${cx - 3 * s} ${base - 214 * s} q${-18 * s} ${7 * s} ${-26 * s} ${19 * s} l${26 * s} ${-4 * s} Z`}
        fill="#e6cfa0"
        opacity="0.6"
      />

      {/* lanterns on the terrace */}
      {[-1, 1].map((dir) => (
        <g key={`lamp-${dir}`}>
          <path
            d={`M${cx + dir * 232 * s} ${base - 30 * s} v${-26 * s} M${cx + dir * 232 * s - 5 * s} ${base - 56 * s} h${10 * s}`}
            stroke="#e6cfa0"
            strokeWidth={1.1 * s}
            opacity="0.65"
          />
          <circle cx={cx + dir * 232 * s} cy={base - 24 * s} r={5 * s} fill="#ffd79a" />
          <circle cx={cx + dir * 232 * s} cy={base - 24 * s} r={22 * s} fill={`url(#${id}-glow)`} />
        </g>
      ))}
    </g>
  );
}

/* ── people ─────────────────────────────────────────────────────────────── */

function Guest({
  x,
  y,
  s,
  robe,
  veil,
  turban,
  flip = 1,
}: {
  x: number;
  y: number;
  s: number;
  robe: string;
  veil?: string;
  turban?: string;
  flip?: 1 | -1;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * s} ${s})`}>
      <ellipse cx={0} cy={1} rx={12} ry={3} fill="#170a24" opacity="0.4" />
      <path d="M-8 -4 C-10 -20 -9 -36 -5 -46 L5 -46 C9 -36 10 -20 8 -4 Z" fill={robe} />
      {veil ? (
        <path
          d="M-7 -44 C-13 -28 -13 -8 -10 0 L-4 -2 C-7 -16 -7 -30 -4 -44 Z"
          fill={veil}
          opacity="0.9"
        />
      ) : null}
      <path d="M-4 -46 C-4 -53 4 -53 4 -46 L3 -42 L-3 -42 Z" fill="#e0b793" />
      <circle cx={0} cy={-53} r={4.6} fill="#d9a97f" />
      <path
        d={turban ? "M-5.4 -56 Q0 -63 5.4 -56 Q0 -58 -5.4 -56 Z" : "M-5 -55 Q0 -61 5 -55 Q0 -57 -5 -55 Z"}
        fill={turban ?? "#241226"}
      />
      {turban ? <circle cx={0} cy={-60} r={2} fill="#e6cfa0" /> : null}
      <path d="M-8 -33 L-11 -14" stroke={robe} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M8 -33 L11 -14" stroke={robe} strokeWidth={3.6} strokeLinecap="round" />
    </g>
  );
}

function Crowd({ layout }: { layout: HeroLayout }) {
  const guests = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 5);
    const palette = [
      "#7d2145",
      "#1f5d55",
      "#a8442c",
      "#402a6e",
      "#8c6a1f",
      "#63264f",
      "#2b566e",
      "#8a2f24",
      "#4a3468",
    ];
    const list: {
      x: number;
      y: number;
      s: number;
      robe: string;
      veil?: string;
      turban?: string;
      flip: 1 | -1;
    }[] = [];
    layout.crowd.forEach((row) => {
      for (let i = 0; i < row.count; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const rank = Math.floor(i / 2) / Math.max(1, Math.floor(row.count / 2) - 1);
        const offset =
          layout.path.topHalf + (row.spread - layout.path.topHalf) * (0.25 + rank * 0.75) + rand() * 16;
        list.push({
          x: layout.palace.cx + side * offset,
          y: row.y + (rand() - 0.5) * 5,
          s: row.scale * (0.9 + rand() * 0.22),
          robe: palette[Math.floor(rand() * palette.length)],
          veil: rand() > 0.6 ? "#f4ddc2" : undefined,
          turban: rand() > 0.68 ? "#efdcb4" : undefined,
          flip: side === 1 ? -1 : 1,
        });
      }
    });
    return list;
  }, [layout]);

  return (
    <g>
      {guests.map((g, i) => (
        <Guest key={i} {...g} />
      ))}
    </g>
  );
}

/** The couple, seen from behind, walking toward the palace. */
function Couple({ x, y, s, gid }: { x: number; y: number; s: number; gid: string }) {
  const ink = "#3b162f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={64} ry={8} fill="#1a0b2a" opacity="0.5" />
      <ellipse cx={0} cy={-10} rx={92} ry={44} fill={`url(#${gid}-glow)`} opacity="0.18" />
      <ellipse cx={0} cy={-46} rx={78} ry={78} fill="#2a1030" opacity="0.1" />

      {/* ─────────────── the bride ─────────────── */}
      <g strokeLinejoin="round">
        {/* lehenga */}
        <path
          d="M-50 0 C-46 -28 -37 -60 -33 -94 L-7 -94 C-4 -62 0 -28 2 0 Z"
          fill={`url(#${gid}-bride-lehenga)`}
          stroke={ink}
          strokeOpacity="0.45"
          strokeWidth="1.1"
        />
        {/* skirt folds */}
        <path d="M-42 0 C-39 -30 -35 -62 -30 -93" stroke="#c9974e" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
        <path d="M-30 0 C-28 -32 -24 -64 -21 -94" stroke="#c9974e" strokeOpacity="0.3" strokeWidth="1" fill="none" />
        <path d="M-17 0 C-16 -32 -13 -64 -12 -94" stroke="#c9974e" strokeOpacity="0.26" strokeWidth="1" fill="none" />
        {/* maroon hem + gold edge */}
        <path d="M-50 0 C-32 -5 -12 -5 2 0 C-10 4 -34 4 -50 0 Z" fill="#8f1c3f" />
        <path d="M-50 -3 C-32 -8 -12 -8 2 -3" stroke="#e8c07c" strokeWidth="1.5" fill="none" opacity="0.9" />

        {/* choli */}
        <path d="M-33 -94 L-7 -94 L-5 -114 L-31 -114 Z" fill="#8f1c3f" stroke={ink} strokeOpacity="0.4" strokeWidth="1" />
        <path d="M-33 -96 L-7 -96" stroke="#e8c07c" strokeWidth="2" />
        <path d="M-30 -110 C-24 -108 -14 -108 -8 -110" stroke="#e8c07c" strokeWidth="1.2" fill="none" opacity="0.8" />

        {/* shoulders + neck */}
        <path d="M-31 -114 C-27 -122 -12 -123 -7 -116 L-7 -112 L-31 -112 Z" fill="#d9a982" />
        {/* head */}
        <ellipse cx={-19} cy={-126} rx={7.6} ry={8.6} fill="#d9a982" />
        <path d="M-28 -128 C-27 -138 -20 -142 -14 -138 C-10 -135 -10 -128 -13 -125 C-18 -122 -24 -123 -28 -128 Z" fill="#2a1220" />
        <circle cx={-19} cy={-135} r={4} fill="#24101f" />
        <circle cx={-22} cy={-131} r="1.3" fill="#ffe2a6" />
        {/* maang tikka */}
        <circle cx={-19} cy={-133} r="1.7" fill="#ffe2a6" />

        {/* dupatta over the head, trailing down the left */}
        <path
          d="M-27 -136 C-36 -125 -39 -104 -38 -82 C-40 -58 -44 -32 -47 -12 L-38 -9 C-35 -30 -31 -54 -30 -78 C-29 -100 -26 -118 -20 -130 Z"
          fill={`url(#${gid}-bride-veil)`}
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
        <path
          d="M-27 -135 C-32 -145 -22 -152 -13 -147 C-8 -143 -8 -135 -13 -131 C-19 -128 -24 -129 -27 -135 Z"
          fill={`url(#${gid}-bride-veil)`}
          stroke={ink}
          strokeOpacity="0.3"
          strokeWidth="0.9"
        />
        <path d="M-46 -14 C-43 -36 -39 -60 -38 -82" stroke="#f3cd84" strokeWidth="1.5" fill="none" opacity="0.75" />

        {/* arm & hand reaching for the groom */}
        <path d="M-10 -110 C0 -107 8 -104 14 -101" stroke="#d9a982" strokeWidth="5.6" strokeLinecap="round" fill="none" />
        <path d="M-9 -113 C-3 -111 3 -108 8 -106" stroke="#fdf2dd" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.9" />
        <circle cx="15" cy="-100" r="2.8" fill="#c98a5f" />
        <circle cx="17" cy="-99" r="1.3" fill="#ffe2a6" />
      </g>

      {/* ─────────────── the groom ─────────────── */}
      <g strokeLinejoin="round">
        {/* churidar + mojari */}
        <path d="M17 -24 L17 0 L26 0 L26 -24 Z" fill="#f6e8ca" />
        <path d="M33 -24 L33 0 L42 0 L42 -24 Z" fill="#f6e8ca" />
        <path d="M16 0 h11 v-5 h-11 Z" fill="#6d4322" />
        <path d="M32 0 h11 v-5 h-11 Z" fill="#6d4322" />
        {/* sherwani */}
        <path
          d="M8 -98 C7 -78 9 -46 12 -20 L44 -20 C47 -46 48 -78 47 -98 C40 -108 15 -108 8 -98 Z"
          fill={`url(#${gid}-groom-sherwani)`}
          stroke={ink}
          strokeOpacity="0.45"
          strokeWidth="1.1"
        />
        <path d="M12 -21 L44 -21" stroke="#c79a45" strokeWidth="2.2" />
        <path d="M28 -110 V-22" stroke="#c79a45" strokeWidth="1.4" opacity="0.65" />
        {[-100, -86, -72, -58, -44].map((dy, i) => (
          <circle key={i} cx="28" cy={dy} r="1.8" fill="#b8863f" />
        ))}
        {/* stole */}
        <path d="M42 -106 L17 -58 L23 -54 L46 -101 Z" fill="#8f1c3f" stroke={ink} strokeOpacity="0.3" strokeWidth="0.8" />
        <path d="M42 -106 L19 -60" stroke="#e8c07c" strokeWidth="1" opacity="0.6" />
        {/* neck + head */}
        <path d="M20 -114 C23 -122 36 -122 40 -114 L40 -112 L20 -112 Z" fill="#c98a5f" />
        <ellipse cx={29} cy={-126} rx={8.2} ry={9.2} fill="#c98a5f" />
        {/* safa */}
        <path
          d="M19 -128 C19 -142 41 -144 42 -129 C42 -121 36 -117 30 -117 C23 -117 19 -121 19 -128 Z"
          fill="#f8e9c9"
          stroke={ink}
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path d="M19 -126 C26 -132 36 -132 42 -126" stroke="#c79a45" strokeWidth="1.5" fill="none" />
        <path d="M19 -133 C26 -138 36 -138 42 -133" stroke="#c79a45" strokeWidth="0.9" fill="none" opacity="0.55" />
        {/* kalgi */}
        <path d="M38 -138 L41 -155 L44 -137 Z" fill="#f8e9c9" />
        <path d="M39 -142 C46 -152 52 -150 51 -144 C47 -140 44 -139 41 -138 Z" fill="#8f1c3f" />
        <circle cx="42" cy="-143" r="1.5" fill="#ffe2a6" />
        {/* arm reaching back to the bride */}
        <path d="M19 -112 C12 -109 5 -104 0 -101" stroke="#f7ecd8" strokeWidth="5.6" strokeLinecap="round" fill="none" />
        <path d="M19 -115 C14 -112 10 -108 6 -105" stroke="#e6cfa0" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.65" />
        <circle cx="0" cy="-101" r="2.7" fill="#b97a4f" />
        {/* rim light */}
        <path d="M45 -95 C47 -72 46 -44 44 -23" stroke="#ffe6b0" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
      </g>
    </g>
  );
}

/* ── aisle ──────────────────────────────────────────────────────────────── */

function Aisle({ layout, id }: { layout: HeroLayout; id: string }) {
  const { cx } = layout.palace;
  const { top, bottom, topHalf, bottomHalf } = layout.path;

  const petals = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 77);
    return Array.from({ length: 34 }).map((_, i) => {
      const t = rand();
      const half = topHalf + (bottomHalf - topHalf) * t;
      return {
        x: cx + (rand() * 2 - 1) * half * 0.96,
        y: top + (bottom - top) * t,
        r: (1.2 + t * 3.4) * 0.8,
        c: i % 3 === 0 ? "#f0a7bd" : i % 3 === 1 ? "#f3cd84" : "#e07c9c",
        o: 0.35 + rand() * 0.4,
      };
    });
  }, [cx, layout, top, bottom, topHalf, bottomHalf]);

  return (
    <g>
      <path
        d={`M${cx - topHalf} ${top} L${cx - bottomHalf} ${bottom} L${cx + bottomHalf} ${bottom} L${cx + topHalf} ${top} Z`}
        fill={`url(#${id}-path)`}
      />
      <path
        d={`M${cx - topHalf * 0.62} ${top + 6} L${cx - bottomHalf * 0.58} ${bottom} L${cx + bottomHalf * 0.58} ${bottom} L${cx + topHalf * 0.62} ${top + 6} Z`}
        fill="#e2bda6"
        opacity="0.4"
      />
      {[0.16, 0.34, 0.52, 0.7, 0.86].map((t, i) => {
        const y = top + (bottom - top) * t;
        const half = topHalf + (bottomHalf - topHalf) * t;
        return (
          <path
            key={i}
            d={`M${cx - half} ${y} Q${cx} ${y + 5} ${cx + half} ${y}`}
            stroke="#f6dfc8"
            strokeOpacity="0.16"
            strokeWidth={1.1}
            fill="none"
          />
        );
      })}
      {[-0.78, -0.44, 0.44, 0.78].map((k, i) => (
        <path
          key={i}
          d={`M${cx + k * topHalf} ${top + 6} L${cx + k * (bottomHalf - 26)} ${bottom}`}
          stroke="#f3e0c0"
          strokeOpacity="0.12"
          strokeWidth={1.2}
        />
      ))}
      {petals.map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={p.r} ry={p.r * 0.5} fill={p.c} opacity={p.o} />
      ))}
      {/* glowing lanterns lining the walk */}
      {[0.34, 0.62, 0.88].map((t, i) => {
        const y = top + (bottom - top) * t;
        const half = topHalf + (bottomHalf - topHalf) * t;
        return [-1, 1].map((side) => (
          <g key={`${i}-${side}`}>
            <path
              d={`M${cx + side * (half + 16)} ${y} v${-26 - t * 16}`}
              stroke="#f5d9a4"
              strokeWidth={1.1}
              opacity="0.4"
            />
            <circle
              cx={cx + side * (half + 16)}
              cy={y - 30 - t * 16}
              r={2.4 + t * 1.8}
              fill="#ffe4ae"
              opacity="0.9"
            />
            <circle
              cx={cx + side * (half + 16)}
              cy={y - 30 - t * 16}
              r={12 + t * 8}
              fill={`url(#${id}-glow)`}
            />
          </g>
        ));
      })}
    </g>
  );
}

function FlowerBeds({ layout, id }: { layout: HeroLayout; id: string }) {
  const { cx } = layout.palace;
  const { top, bottom, topHalf, bottomHalf } = layout.path;

  const blooms = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 311);
    const list: { x: number; y: number; r: number; petal: string; core: string; o: number }[] = [];
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 26; i += 1) {
        const t = i / 25;
        const y = top + (bottom - top) * (0.12 + t * 0.92);
        const half = topHalf + (bottomHalf - topHalf) * (0.12 + t * 0.92);
        list.push({
          x: cx + side * (half + 10 + rand() * (48 + t * 60)),
          y: y + (rand() - 0.5) * 18,
          r: 4 + t * 9 + rand() * 3,
          petal: ["#e4728f", "#d95f87", "#f0a95f", "#e8b45c", "#c93b72"][Math.floor(rand() * 5)],
          core: "#f7e2b0",
          o: 0.75 + rand() * 0.25,
        });
      }
    }
    return list;
  }, [cx, layout, top, bottom, topHalf, bottomHalf]);

  return (
    <g>
      {blooms.map((b, i) => (
        <g key={i} opacity={b.o}>
          <circle cx={b.x} cy={b.y + 2} r={b.r * 1.2} fill="#280d26" opacity="0.3" />
          {Array.from({ length: 5 }).map((_, p) => (
            <ellipse
              key={p}
              cx={b.x}
              cy={b.y - b.r * 0.42}
              rx={b.r * 0.36}
              ry={b.r * 0.5}
              fill={b.petal}
              transform={`rotate(${p * 72} ${b.x} ${b.y})`}
            />
          ))}
          <circle cx={b.x} cy={b.y} r={b.r * 0.22} fill={b.core} />
        </g>
      ))}
    </g>
  );
}

function ForegroundFlora({ layout, id }: { layout: HeroLayout; id: string }) {
  const { w, h } = layout;
  const blooms = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 731);
    return Array.from({ length: 22 }).map((_, i) => {
      const left = i < 11;
      const t = (i % 11) / 11;
      return {
        x: left ? -8 + t * 150 + rand() * 24 : w + 8 - t * 150 - rand() * 24,
        y: h + 16 - rand() * 44 - t * 34,
        r: 14 + rand() * 18,
        petal: ["#c9305e", "#e4728f", "#d95f87", "#e8a24f"][Math.floor(rand() * 4)],
        core: "#f7e2b0",
        o: 0.9,
      };
    });
  }, [layout, w, h]);

  return (
    <g filter={`url(#${id}-blur)`}>
      {blooms.map((b, i) => (
        <g key={i}>
          <ellipse cx={b.x} cy={b.y + 10} rx={b.r * 1.4} ry={b.r * 0.7} fill="#2c0f2a" opacity="0.55" />
          {Array.from({ length: 6 }).map((_, p) => (
            <ellipse
              key={p}
              cx={b.x}
              cy={b.y - b.r * 0.5}
              rx={b.r * 0.4}
              ry={b.r * 0.56}
              fill={b.petal}
              transform={`rotate(${p * 60} ${b.x} ${b.y})`}
            />
          ))}
          <circle cx={b.x} cy={b.y} r={b.r * 0.24} fill={b.core} />
        </g>
      ))}
    </g>
  );
}

function Birds({ layout }: { layout: HeroLayout }) {
  const birds = useMemo(() => {
    const rand = mulberry32(layout.mountains.seed + 19);
    return Array.from({ length: layout.birds }).map(() => ({
      x: layout.w * (0.14 + rand() * 0.72),
      y: layout.mountains.horizon - 280 - rand() * 220,
      s: 0.7 + rand() * 1,
    }));
  }, [layout]);

  return (
    <g stroke="#f4e6cf" strokeOpacity="0.32" fill="none" strokeWidth="1.2" strokeLinecap="round">
      {birds.map((b, i) => (
        <path
          key={i}
          d={`M${b.x - 8 * b.s} ${b.y} q${4 * b.s} ${-4 * b.s} ${8 * b.s} 0 q${4 * b.s} ${-4 * b.s} ${8 * b.s} 0`}
        />
      ))}
    </g>
  );
}

/* ── atmosphere ─────────────────────────────────────────────────────────── */

function AuroraCurtains({ layout, id }: { layout: HeroLayout; id: string }) {
  const { w } = layout;
  const top = layout.stars.maxY * 0.08;
  const bottom = layout.stars.maxY * 0.94;

  const curtains = [
    { x: 0.72, w: 0.12, hue: 0, o: 0.5, from: 0.14, to: 0.72 },
    { x: 0.86, w: 0.07, hue: 1, o: 0.28, from: 0.06, to: 0.5 },
    { x: 0.02, w: 0.08, hue: 2, o: 0.16, from: 0.32, to: 0.7 },
    { x: 0.86, w: 0.09, hue: 1, o: 0.3, from: 0.1, to: 0.44 },
  ];

  return (
    <g style={{ mixBlendMode: "screen" }}>
      {/* broad soft auroral haze */}
      <g filter={`url(#${id}-auroraHaze)`} opacity="0.42">
        <ellipse cx={w * 0.72} cy={top + (bottom - top) * 0.5} rx={w * 0.2} ry={layout.stars.maxY * 0.3} fill="#34d399" opacity="0.42" />
        <ellipse cx={w * 0.88} cy={top + (bottom - top) * 0.24} rx={w * 0.18} ry={layout.stars.maxY * 0.22} fill="#a855f7" opacity="0.4" />
        <ellipse cx={w * 0.06} cy={top + (bottom - top) * 0.6} rx={w * 0.14} ry={layout.stars.maxY * 0.2} fill="#ec4899" opacity="0.3" />
      </g>

      <g filter={`url(#${id}-auroraBlur)`} mask={`url(#${id}-auroraMask)`}>
        {curtains.map((c, ci) =>
          Array.from({ length: 9 }).map((_, i) => {
            const t = i / 8;
            const x = w * (c.x + c.w * t);
            const y1 = top + (bottom - top) * c.from + Math.sin(ci * 2.1 + i * 1.6) * 34;
            const y2 = top + (bottom - top) * c.to + Math.cos(ci * 1.3 + i) * 26;
            const sway = w * 0.022 * (i % 2 === 0 ? 1 : -1);
            return (
              <path
                key={`${ci}-${i}`}
                d={`M${x} ${y1} C${x + sway} ${y1 + (y2 - y1) * 0.34}, ${x - sway} ${y1 + (y2 - y1) * 0.68}, ${x + sway * 0.5} ${y2}`}
                stroke={["#3ee6a0", "#6ee7b7", "#f472b6"][c.hue]}
                strokeWidth={(1.2 + Math.abs(Math.sin(i * 2.3)) * 3.4) * (w / 720) * (w > 1000 ? 2.9 : 4.0)}
                strokeLinecap="round"
                fill="none"
                opacity={c.o * (0.25 + 0.6 * Math.abs(Math.sin(i * 1.9 + ci)))}
              />
            );
          }),
        )}
      </g>
    </g>
  );
}

function SceneDefs({ id }: { id: string }) {
  return (
    <>
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-sky`} x1="0.15" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor="#0d0619" />
          <stop offset="0.16" stopColor="#170c2b" />
          <stop offset="0.34" stopColor="#291441" />
          <stop offset="0.52" stopColor="#422054" />
          <stop offset="0.68" stopColor="#5d3163" />
          <stop offset="0.8" stopColor="#77446d" />
          <stop offset="0.9" stopColor="#8e5a75" />
          <stop offset="1" stopColor="#9d6a7d" />
        </linearGradient>
        <radialGradient id={`${id}-aurora-green`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#62f0b0" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#34d399" stopOpacity="0.13" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-aurora-0`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34d399" stopOpacity="0" />
          <stop offset="0.25" stopColor="#4ade80" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#34d399" stopOpacity="0.55" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-aurora-1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="0.3" stopColor="#c084fc" stopOpacity="0.7" />
          <stop offset="0.7" stopColor="#a855f7" stopOpacity="0.45" />
          <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-aurora-2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ec4899" stopOpacity="0" />
          <stop offset="0.35" stopColor="#f472b6" stopOpacity="0.6" />
          <stop offset="0.75" stopColor="#ec4899" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-range-0`} x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor="#9c86bf" />
          <stop offset="0.14" stopColor="#77609a" />
          <stop offset="0.42" stopColor="#4a3266" />
          <stop offset="1" stopColor="#2b183f" />
        </linearGradient>
        <linearGradient id={`${id}-range-1`} x1="0" y1="0" x2="0.16" y2="1">
          <stop offset="0" stopColor="#7d67a0" />
          <stop offset="0.16" stopColor="#594077" />
          <stop offset="0.5" stopColor="#3a2457" />
          <stop offset="1" stopColor="#241237" />
        </linearGradient>
        <linearGradient id={`${id}-range-2`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#5a4479" />
          <stop offset="0.26" stopColor="#35204d" />
          <stop offset="1" stopColor="#170a26" />
        </linearGradient>
        <linearGradient id={`${id}-tree`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1742" />
          <stop offset="1" stopColor="#100820" />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e5a75" stopOpacity="0" />
          <stop offset="0.55" stopColor="#a06a83" stopOpacity="0.12" />
          <stop offset="1" stopColor="#b07b86" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`${id}-fog`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c08a95" stopOpacity="0.32" />
          <stop offset="1" stopColor="#c08a95" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-palace`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#3b1c52" />
          <stop offset="0.55" stopColor="#29123f" />
          <stop offset="1" stopColor="#1a0a2c" />
        </linearGradient>
        <linearGradient id={`${id}-palace-lit`} x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#4d2765" />
          <stop offset="0.5" stopColor="#351848" />
          <stop offset="1" stopColor="#221033" />
        </linearGradient>
        <linearGradient id={`${id}-dome`} x1="0.15" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#fff2cc" />
          <stop offset="0.2" stopColor="#f0d49b" />
          <stop offset="0.48" stopColor="#c99a52" />
          <stop offset="0.7" stopColor="#96672a" />
          <stop offset="0.88" stopColor="#d8b075" />
          <stop offset="1" stopColor="#f7e3b6" />
        </linearGradient>
        <linearGradient id={`${id}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe8b4" />
          <stop offset="0.7" stopColor="#f4bf78" />
          <stop offset="1" stopColor="#d4914f" />
        </linearGradient>
        <linearGradient id={`${id}-terrace`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f3a63" />
          <stop offset="0.5" stopColor="#3d2248" />
          <stop offset="1" stopColor="#251132" />
        </linearGradient>
        <linearGradient id={`${id}-path`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a87578" />
          <stop offset="0.35" stopColor="#bb8b80" />
          <stop offset="0.72" stopColor="#9f6d70" />
          <stop offset="1" stopColor="#875a62" />
        </linearGradient>
        <linearGradient id={`${id}-fg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#220d24" stopOpacity="0" />
          <stop offset="1" stopColor="#160818" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${id}-bride-lehenga`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8ea" />
          <stop offset="0.42" stopColor="#f7e6c8" />
          <stop offset="0.72" stopColor="#d9a04e" />
          <stop offset="1" stopColor="#b1762c" />
        </linearGradient>
        <linearGradient id={`${id}-bride-veil`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#c3305c" />
          <stop offset="0.6" stopColor="#a01f47" />
          <stop offset="1" stopColor="#74112f" />
        </linearGradient>
        <linearGradient id={`${id}-groom-sherwani`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf4" />
          <stop offset="0.55" stopColor="#f2e5cb" />
          <stop offset="1" stopColor="#d9c19a" />
        </linearGradient>
        <radialGradient id={`${id}-vignette`} cx="0.5" cy="0.44" r="0.72">
          <stop offset="0.55" stopColor="#120620" stopOpacity="0" />
          <stop offset="1" stopColor="#120620" stopOpacity="0.4" />
        </radialGradient>
        <filter id={`${id}-auroraBlur`} x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id={`${id}-auroraHaze`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
        <linearGradient id={`${id}-auroraMaskGrad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.72" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-auroraMask`} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
          <rect x="0" y="0" width="1" height="1" fill={`url(#${id}-auroraMaskGrad)`} />
        </mask>
        <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
      </defs>
    </>
  );
}

export function HeroArt({ variant }: { variant: "mobile" | "desktop" }) {
  const id = useArtId(`hero${variant}`);
  const layout = variant === "mobile" ? MOBILE : DESKTOP;

  return (
    <svg
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <SceneDefs id={id} />
      <rect width={layout.w} height={layout.h} fill={`url(#${id}-sky)`} />
      <AuroraCurtains layout={layout} id={id} />
      <StarField
        width={layout.w}
        height={layout.h}
        count={layout.stars.count}
        maxY={layout.stars.maxY}
        seed={layout.mountains.seed + 3}
      />
      <Sparkle
        x={layout.w * 0.2}
        y={layout.stars.maxY * 0.3}
        size={6}
        fill="#fff4d6"
        opacity={0.55}
      />
      <Sparkle
        x={layout.w * 0.82}
        y={layout.stars.maxY * 0.46}
        size={5}
        fill="#ffe6f2"
        opacity={0.5}
      />
      <Birds layout={layout} />
      <Mountains layout={layout} id={id} />
      <Forest layout={layout} id={id} />
      <Palace layout={layout} id={id} />
      <Aisle layout={layout} id={id} />
      <rect x="0" y={layout.path.bottom - 84} width={layout.w} height="84" fill={`url(#${id}-fg)`} opacity="0.45" />
      <Crowd layout={layout} />
      <Couple x={layout.couple.x} y={layout.couple.y} s={layout.couple.scale} gid={id} />
      <FlowerBeds layout={layout} id={id} />
      <ForegroundFlora layout={layout} id={id} />
      <rect width={layout.w} height={layout.h} fill={`url(#${id}-vignette)`} />
    </svg>
  );
}

export default HeroArt;
