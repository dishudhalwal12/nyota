import { useArtId } from "./common";

/** Large-scale tropical line-art wallpaper for the magenta chapter. */
export function PinkFloralBg({ className = "" }: { className?: string }) {
  const id = useArtId("pinkfloral");
  const stroke = "#ff9cc9";

  const frond = (
    <g>
      <path d="M0 0 C 6 -60 20 -120 48 -170 C 66 -202 84 -228 96 -248" fill="none" strokeWidth="2" />
      {Array.from({ length: 13 }).map((_, i) => {
        const t = i / 12;
        const x = 6 + t * 88;
        const y = -t * 244;
        const len = 30 + (1 - t) * 34;
        return (
          <g key={i}>
            <path d={`M${x} ${y} C ${x - len * 0.5} ${y - 8}, ${x - len * 0.85} ${y - 22}, ${x - len} ${y - 40}`} strokeWidth="1.5" />
            <path d={`M${x} ${y} C ${x + len * 0.5} ${y - 8}, ${x + len * 0.85} ${y - 22}, ${x + len} ${y - 40}`} strokeWidth="1.5" />
            <path d={`M${x - len * 0.32} ${y - 12} C ${x - len * 0.5} ${y - 26}, ${x - len * 0.55} ${y - 36}, ${x - len * 0.6} ${y - 48}`} strokeWidth="0.9" opacity="0.7" />
            <path d={`M${x + len * 0.32} ${y - 12} C ${x + len * 0.5} ${y - 26}, ${x + len * 0.55} ${y - 36}, ${x + len * 0.6} ${y - 48}`} strokeWidth="0.9" opacity="0.7" />
          </g>
        );
      })}
    </g>
  );

  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={`${id}-tile`} width="480" height="480" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
            {[
              [40, 480, -12],
              [440, 0, 168],
              [0, 0, 78],
              [480, 480, 258],
            ].map(([x, y, rot], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
                {frond}
              </g>
            ))}

            {/* lilies */}
            {[
              [240, 120, 1],
              [90, 300, 0.8],
              [380, 330, 0.9],
              [250, 440, 0.7],
            ].map(([x, y, s], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                {Array.from({ length: 5 }).map((_, p) => (
                  <ellipse
                    key={p}
                    cx="0"
                    cy="-22"
                    rx="9"
                    ry="20"
                    transform={`rotate(${p * 72})`}
                    strokeWidth="1.4"
                  />
                ))}
                <circle r="7" strokeWidth="1.2" />
                <circle r="2.4" fill={stroke} opacity="0.5" stroke="none" />
                <path d="M0 6 C -4 40 -2 70 2 96" strokeWidth="1.2" opacity="0.7" />
              </g>
            ))}

            {/* curling vines */}
            <path d="M0 180 C 80 150 140 190 190 240 C 240 290 300 300 360 280" strokeWidth="1.1" opacity="0.5" />
            <path d="M480 300 C 400 330 350 290 300 240" strokeWidth="1.1" opacity="0.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-tile)`} />
    </svg>
  );
}

/** Concentric scalloped petal halo behind the RSVP block. */
export function ScallopHalo({ className = "" }: { className?: string }) {
  const rings = [
    { r: 236, n: 36, rx: 30, ry: 42, o: 0.028 },
    { r: 208, n: 32, rx: 27, ry: 38, o: 0.034 },
    { r: 180, n: 28, rx: 24, ry: 34, o: 0.03 },
    { r: 152, n: 24, rx: 21, ry: 30, o: 0.026 },
  ];
  return (
    <svg viewBox="0 0 520 520" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="halo-fill" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="0.72" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="245" fill="url(#halo-fill)" />
      {rings.map((ring, ri) => (
        <g key={ri}>
          {Array.from({ length: ring.n }).map((_, i) => {
            const a = (i / ring.n) * Math.PI * 2;
            const cx = 260 + Math.cos(a) * ring.r;
            const cy = 260 + Math.sin(a) * ring.r;
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx={ring.rx}
                ry={ring.ry}
                fill="#ffffff"
                fillOpacity={ring.o}
                stroke="#ffffff"
                strokeOpacity={ring.o + 0.03}
                strokeWidth="0.8"
                transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
              />
            );
          })}
        </g>
      ))}
      <circle cx="260" cy="260" r="126" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
      <circle cx="260" cy="260" r="118" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.7" strokeDasharray="2 6" />
    </svg>
  );
}

export default PinkFloralBg;
