import { GoldGradients, useArtId } from "./common";

/** Ornate gold emblem: temple arch, lotus mandala and the invocation glyph. */
export function GaneshaEmblem({
  className = "",
  glyph = "ॐ",
  small = false,
}: {
  className?: string;
  glyph?: string;
  small?: boolean;
}) {
  const id = useArtId("emblem");
  const gold = `url(#${id}-gold)`;

  return (
    <svg
      viewBox="0 0 260 300"
      className={className}
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <GoldGradients id={id} />
      <defs>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#e6cfa0" stopOpacity="0.08" />
          <stop offset="1" stopColor="#e6cfa0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="130" cy="158" rx="128" ry="142" fill={`url(#${id}-halo)`} />

      {/* temple arch */}
      <path
        d="M30 246 L30 148 C30 82 74 34 130 12 C186 34 230 82 230 148 L230 246"
        stroke={gold}
        strokeWidth="1.6"
        opacity="0.75"
      />
      <path
        d="M38 242 L38 150 C38 88 79 42 130 22 C181 42 222 88 222 150 L222 242"
        stroke={gold}
        strokeWidth="0.8"
        opacity="0.4"
      />

      {/* arch apex lotus */}
      <g transform="translate(130 14)">
        {Array.from({ length: 7 }).map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-10"
            rx="3.4"
            ry="9"
            stroke={gold}
            strokeWidth="0.9"
            transform={`rotate(${-54 + i * 18})`}
            opacity="0.8"
          />
        ))}
        <circle r="2.4" fill={gold} />
      </g>

      {/* outer beaded ring */}
      {Array.from({ length: 52 }).map((_, i) => {
        const a = (i / 52) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={130 + Math.cos(a) * 104}
            cy={158 + Math.sin(a) * 104}
            r={i % 4 === 0 ? 2.2 : 1.25}
            fill={gold}
            opacity={i % 4 === 0 ? 0.9 : 0.55}
          />
        );
      })}

      <circle cx="130" cy="158" r="94" stroke={gold} strokeWidth="1.1" opacity="0.8" />
      <circle cx="130" cy="158" r="88" stroke={gold} strokeWidth="0.6" strokeDasharray="1 5" opacity="0.7" />

      {/* lotus petals */}
      {Array.from({ length: 24 }).map((_, i) => (
        <ellipse
          key={i}
          cx="130"
          cy="74"
          rx="7"
          ry="21"
          stroke={gold}
          strokeWidth="0.9"
          transform={`rotate(${i * 15} 130 158)`}
          opacity={i % 2 === 0 ? 0.75 : 0.4}
        />
      ))}

      <circle cx="130" cy="158" r="58" stroke={gold} strokeWidth="1.3" opacity="0.85" />
      <circle cx="130" cy="158" r="52" stroke={gold} strokeWidth="0.5" opacity="0.4" />

      {/* filigree scrolls inside the ring */}
      {[0, 90, 180, 270].map((rot, i) => (
        <g key={i} transform={`rotate(${rot} 130 158)`} opacity="0.55">
          <path d="M130 106 C 118 112 112 124 114 136" stroke={gold} strokeWidth="0.9" />
          <path d="M130 106 C 142 112 148 124 146 136" stroke={gold} strokeWidth="0.9" />
          <circle cx="130" cy="104" r="1.6" fill={gold} />
        </g>
      ))}

      {/* the glyph */}
      <text
        x="130"
        y={small ? 178 : 184}
        textAnchor="middle"
        fontFamily='"Noto Serif Devanagari", "Kohinoor Devanagari", serif'
        fontSize={small ? 58 : 72}
        fill={gold}
        style={{ filter: "drop-shadow(0 0 10px rgba(255,231,180,0.35))" }}
      >
        {glyph}
      </text>

      {/* lotus base */}
      <g transform="translate(130 262)" opacity="0.85">
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="9"
            rx="4.2"
            ry="9"
            stroke={gold}
            strokeWidth="0.9"
            transform={`rotate(${-80 + i * 20})`}
          />
        ))}
        <path d="M-24 16 H24" stroke={gold} strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* side bells */}
      {[-1, 1].map((dir) => (
        <g key={dir} transform={`translate(${130 + dir * 96} 214)`} opacity="0.65">
          <path d="M0 -18 V0" stroke={gold} strokeWidth="0.8" />
          <path d="M-5 0 C-5 8 5 8 5 0 Z" stroke={gold} strokeWidth="0.8" />
          <circle cx="0" cy="10" r="1.4" fill={gold} />
        </g>
      ))}
    </svg>
  );
}

/** Compact mandala used on the parchment map card. */
export function Mandala({ className = "" }: { className?: string }) {
  const id = useArtId("mandala");
  const gold = `url(#${id}-gold)`;

  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
      <GoldGradients id={id} />
      <circle cx="80" cy="80" r="62" stroke={gold} strokeWidth="1.1" opacity="0.8" />
      <circle cx="80" cy="80" r="55" stroke={gold} strokeWidth="0.5" strokeDasharray="1 4" opacity="0.6" />
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse
          key={i}
          cx="80"
          cy="36"
          rx="4.6"
          ry="14"
          stroke={gold}
          strokeWidth="0.8"
          transform={`rotate(${i * 22.5} 80 80)`}
          opacity={i % 2 === 0 ? 0.85 : 0.45}
        />
      ))}
      <circle cx="80" cy="80" r="30" stroke={gold} strokeWidth="1" opacity="0.8" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 80 80)`}>
          <path d="M80 52 C73 60 73 70 80 78 C87 70 87 60 80 52 Z" stroke={gold} strokeWidth="0.8" opacity="0.7" />
        </g>
      ))}
      <circle cx="80" cy="80" r="5.5" fill={gold} opacity="0.85" />
      <circle cx="80" cy="80" r="2" fill="#3E1A5C" />
    </svg>
  );
}

export default GaneshaEmblem;
