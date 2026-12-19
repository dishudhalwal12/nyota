import { GoldGradients, useArtId } from "./common";

/** Ornate gold cameo frame with a ribbon bow, drawn over the portrait. */
export function CameoFrame({ className = "" }: { className?: string }) {
  const id = useArtId("cameo");
  const gold = `url(#${id}-gold)`;
  const goldH = `url(#${id}-gold-h)`;

  const cx = 180;
  const cy = 296;
  const rx = 138;
  const ry = 160;

  const beads = Array.from({ length: 62 }).map((_, i) => {
    const a = (i / 62) * Math.PI * 2;
    return {
      x: cx + Math.cos(a) * (rx + 13),
      y: cy + Math.sin(a) * (ry + 13),
      r: i % 5 === 0 ? 2.6 : 1.45,
    };
  });

  return (
    <svg
      viewBox="0 0 360 480"
      className={className}
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-loop`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fff6da" />
          <stop offset="0.25" stopColor="#efd6a2" />
          <stop offset="0.6" stopColor="#b9853c" />
          <stop offset="0.82" stopColor="#e8c887" />
          <stop offset="1" stopColor="#8f6427" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.55" r="0.5">
          <stop offset="0.6" stopColor="#1a0a26" stopOpacity="0" />
          <stop offset="0.86" stopColor="#1a0a26" stopOpacity="0.5" />
          <stop offset="1" stopColor="#1a0a26" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={cx} cy={cy + 6} rx={rx + 34} ry={ry + 30} fill={`url(#${id}-shadow)`} />

      {/* outer beaded ring */}
      {beads.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={gold} opacity="0.9" />
      ))}

      {/* rope ring */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx + 7}
        ry={ry + 7}
        stroke={gold}
        strokeWidth="7"
        strokeDasharray="8 6"
        opacity="0.85"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx + 7}
        ry={ry + 7}
        stroke="#6f4a1d"
        strokeWidth="1"
        strokeDasharray="8 6"
        opacity="0.5"
      />

      {/* main rings */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={gold} strokeWidth="4.5" />
      <ellipse cx={cx} cy={cy} rx={rx - 6} ry={ry - 5} stroke="#f8e6bb" strokeWidth="1" opacity="0.65" />
      <ellipse cx={cx} cy={cy} rx={rx - 13} ry={ry - 11} stroke={gold} strokeWidth="1.6" opacity="0.9" />
      <ellipse cx={cx} cy={cy} rx={rx - 19} ry={ry - 16} stroke={goldH} strokeWidth="0.8" opacity="0.55" />

      {/* highlight sweep */}
      <path
        d={`M${cx - rx + 8} ${cy + 40} A ${rx - 8} ${ry - 8} 0 0 1 ${cx - 40} ${cy - ry + 6}`}
        stroke="#fffbe8"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* cardinal filigree */}
      {[0, 90, 180, 270].map((rot, i) => (
        <g key={i} transform={`rotate(${rot} ${cx} ${cy})`} opacity="0.9">
          <path
            d={`M${cx} ${cy - ry - 4} C ${cx - 16} ${cy - ry - 20}, ${cx - 34} ${cy - ry - 18}, ${cx - 38} ${cy - ry - 2} C ${cx - 24} ${cy - ry - 8}, ${cx - 12} ${cy - ry - 4}, ${cx - 4} ${cy - ry + 2}`}
            stroke={gold}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={`M${cx} ${cy - ry - 4} C ${cx + 16} ${cy - ry - 20}, ${cx + 34} ${cy - ry - 18}, ${cx + 38} ${cy - ry - 2} C ${cx + 24} ${cy - ry - 8}, ${cx + 12} ${cy - ry - 4}, ${cx + 4} ${cy - ry + 2}`}
            stroke={gold}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy - ry - 12} r="2.2" fill={gold} />
        </g>
      ))}

      {/* ── ribbon bow ── */}
      <g>
        {/* tails */}
        <path
          d="M170 104 C 160 132 152 162 157 192 C 161 188 166 186 172 188 C 168 160 175 134 184 110 Z"
          fill={`url(#${id}-loop)`}
          stroke="#7c5420"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <path
          d="M190 104 C 200 132 208 162 203 192 C 199 188 194 186 188 188 C 192 160 185 134 176 110 Z"
          fill={`url(#${id}-loop)`}
          stroke="#7c5420"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <path d="M166 116 C 174 140 170 164 165 182" stroke="#fff2cb" strokeWidth="1" opacity="0.55" />

        {/* left loop */}
        <path
          d="M180 90 C 158 56 116 46 102 70 C 90 92 112 116 146 112 C 162 110 174 102 180 90 Z"
          fill={`url(#${id}-loop)`}
          stroke="#7c5420"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <path
          d="M176 88 C 156 66 126 62 114 78 C 104 92 120 104 144 102 C 158 100 170 96 176 88 Z"
          fill="#5c3a12"
          opacity="0.16"
        />
        {/* right loop */}
        <path
          d="M180 90 C 202 56 244 46 258 70 C 270 92 248 116 214 112 C 198 110 186 102 180 90 Z"
          fill={`url(#${id}-loop)`}
          stroke="#7c5420"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <path
          d="M184 88 C 204 66 234 62 246 78 C 256 92 240 104 216 102 C 202 100 190 96 184 88 Z"
          fill="#5c3a12"
          opacity="0.12"
        />

        {/* loop shine */}
        <path d="M166 76 C 148 62 124 58 112 70" stroke="#fffbe8" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <path d="M194 76 C 212 62 236 58 248 70" stroke="#fffbe8" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />

        {/* knot */}
        <ellipse cx="180" cy="94" rx="19" ry="15" fill={`url(#${id}-gold)`} stroke="#7c5420" strokeOpacity="0.5" strokeWidth="1" />
        <ellipse cx="180" cy="94" rx="10" ry="7" fill="#8f6427" opacity="0.35" />
        <path d="M170 88 C 174 84 186 84 190 88" stroke="#fffbe8" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* bottom flourish */}
      <g opacity="0.85">
        <path
          d={`M${cx - 54} ${cy + ry + 16} C ${cx - 26} ${cy + ry + 34}, ${cx - 10} ${cy + ry + 22}, ${cx} ${cy + ry + 12}`}
          stroke={gold}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d={`M${cx + 54} ${cy + ry + 16} C ${cx + 26} ${cy + ry + 34}, ${cx + 10} ${cy + ry + 22}, ${cx} ${cy + ry + 12}`}
          stroke={gold}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy + ry + 14} r="3" fill={gold} />
      </g>
    </svg>
  );
}

export default CameoFrame;
