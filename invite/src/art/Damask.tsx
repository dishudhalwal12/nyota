import { useArtId } from "./common";

/**
 * Tone-on-tone botanical damask, drawn as a seamless SVG pattern.
 */
export function DamaskBg({ className = "" }: { className?: string }) {
  const id = useArtId("damask");
  const stroke = "#8348ab";
  const fill = "#5d2a80";

  const sprig = (
    <g>
      <path d="M0 0 C 6 -42 4 -86 0 -128" fill="none" strokeWidth="1.7" />
      <path
        d="M0 -28 C -34 -34 -62 -58 -70 -92 C -36 -86 -10 -62 0 -32 Z"
        fill={fill}
        fillOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M0 -48 C 34 -54 62 -78 70 -112 C 36 -106 10 -82 0 -52 Z"
        fill={fill}
        fillOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M0 -74 C -26 -80 -48 -98 -54 -126 C -28 -120 -8 -102 0 -78 Z"
        fill={fill}
        fillOpacity="0.2"
        strokeWidth="1.3"
      />
      <path d="M0 -128 C -14 -140 -14 -158 0 -168 C 14 -158 14 -140 0 -128 Z" fill={fill} fillOpacity="0.24" />
      <path d="M0 -150 C -12 -156 -18 -170 -14 -182 C -4 -176 0 -164 0 -152 Z" fill={fill} fillOpacity="0.18" />
      <path d="M0 -150 C 12 -156 18 -170 14 -182 C 4 -176 0 -164 0 -152 Z" fill={fill} fillOpacity="0.18" />
      <circle cx="0" cy="-128" r="5" fill={fill} fillOpacity="0.28" />
      {/* vein work */}
      <path d="M-6 -40 C -28 -50 -46 -68 -58 -88" strokeWidth="0.8" opacity="0.8" />
      <path d="M6 -60 C 28 -70 46 -88 58 -108" strokeWidth="0.8" opacity="0.8" />
      <path d="M-4 -82 C -20 -90 -34 -104 -42 -122" strokeWidth="0.7" opacity="0.7" />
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
        <pattern id={`${id}-tile`} width="420" height="420" patternUnits="userSpaceOnUse">
          <g
            fill="none"
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.22"
          >
            {/* four large sprigs fill the tile */}
            {[0, 90, 180, 270].map((rot) => (
              <g key={rot} transform={`translate(210 210) rotate(${rot})`}>
                {sprig}
              </g>
            ))}

            {/* small four-point blooms in the gaps */}
            {[45, 135, 225, 315].map((rot) => (
              <g key={rot} transform={`translate(210 210) rotate(${rot})`}>
                <g transform="translate(0 -196)">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <ellipse
                      key={i}
                      cx="0"
                      cy="-10"
                      rx="4.5"
                      ry="10"
                      transform={`rotate(${i * 60})`}
                    />
                  ))}
                  <circle r="3.2" fill={fill} fillOpacity="0.5" />
                </g>
              </g>
            ))}

            {/* corner leaves for a continuous field */}
            {[
              [0, 0],
              [420, 0],
              [0, 420],
              [420, 420],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${i * 90 + 45})`}>
                <path d="M0 0 C 26 18 42 46 44 78 C 18 62 4 34 0 0 Z" fill={fill} fillOpacity="0.2" />
                <path d="M0 0 C -26 18 -42 46 -44 78 C -18 62 -4 34 0 0 Z" fill={fill} fillOpacity="0.2" />
                <circle r="4" fill={fill} fillOpacity="0.28" />
              </g>
            ))}

            {/* fine connecting vines */}
            <path d="M0 210 C 70 196 100 160 112 100" strokeWidth="1.1" opacity="0.7" />
            <path d="M420 210 C 350 196 320 160 308 100" strokeWidth="1.1" opacity="0.7" />
            <path d="M210 0 C 196 70 160 100 100 112" strokeWidth="1.1" opacity="0.7" />
            <path d="M210 420 C 196 350 160 320 100 308" strokeWidth="1.1" opacity="0.7" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-tile)`} />
    </svg>
  );
}

export default DamaskBg;
