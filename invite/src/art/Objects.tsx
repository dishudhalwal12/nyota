import { GoldGradients, Sparkle, useArtId } from "./common";

/** Ornate temple bell in a scalloped medallion. */
export function BellArt({ className = "" }: { className?: string }) {
  const id = useArtId("bell");
  const gold = `url(#${id}-gold)`;
  const bright = `url(#${id}-bright)`;

  return (
    <svg viewBox="0 0 260 300" className={className} fill="none" aria-hidden="true">
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-bright`} x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#fff9e6" />
          <stop offset="0.32" stopColor="#f6e2b4" />
          <stop offset="0.62" stopColor="#d3a45a" />
          <stop offset="0.85" stopColor="#9c6c2a" />
          <stop offset="1" stopColor="#f2d79f" />
        </linearGradient>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#ffd9e8" stopOpacity="0.12" />
          <stop offset="1" stopColor="#ffd9e8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="130" cy="154" r="120" fill={`url(#${id}-halo)`} />

      {/* scalloped medallion */}
      {Array.from({ length: 30 }).map((_, i) => (
        <circle
          key={i}
          cx={130 + Math.cos((i / 30) * Math.PI * 2) * 104}
          cy={154 + Math.sin((i / 30) * Math.PI * 2) * 104}
          r="9"
          fill="#ffffff"
          opacity="0.22"
        />
      ))}
      <circle cx="130" cy="154" r="94" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="130" cy="154" r="86" stroke={gold} strokeWidth="1.2" opacity="0.7" strokeDasharray="2 5" />

      {/* hanging loop */}
      <path d="M130 34 C 114 34 108 46 108 58 C 108 70 118 76 130 76 C 142 76 152 70 152 58 C 152 46 146 34 130 34 Z" stroke={gold} strokeWidth="3" fill="none" />
      <path d="M130 76 V96" stroke={gold} strokeWidth="3" />
      <circle cx="130" cy="84" r="5" fill={bright} />

      {/* bell body */}
      <path
        d="M130 94 C 100 94 84 122 80 158 C 77 180 68 200 60 214 C 56 222 62 230 78 234 C 96 239 164 239 182 234 C 198 230 204 222 200 214 C 192 200 183 180 180 158 C 176 122 160 94 130 94 Z"
        fill={bright}
        stroke="#8f6427"
        strokeWidth="1"
      />
      {/* rim */}
      <path
        d="M60 214 C 56 226 78 238 130 238 C 182 238 204 226 200 214"
        stroke={gold}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M66 216 C 76 226 98 231 130 231 C 162 231 184 226 194 216"
        stroke="#fff3d0"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        fill="none"
      />

      {/* lotus engraving */}
      <g opacity="0.85" stroke="#8f6427" strokeWidth="0.9" fill="none">
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse key={i} cx="130" cy="152" rx="5" ry="18" transform={`rotate(${-64 + i * 16} 130 168)`} />
        ))}
        <circle cx="130" cy="168" r="6" fill="#8f6427" fillOpacity="0.35" />
        <path d="M92 196 C 110 188 150 188 168 196" />
        <path d="M86 206 C 106 197 154 197 174 206" opacity="0.7" />
      </g>

      {/* highlight */}
      <path d="M108 112 C 100 130 96 152 94 174" stroke="#fffdf4" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />

      {/* clapper */}
      <path d="M130 238 V248" stroke="#8f6427" strokeWidth="3" />
      <circle cx="130" cy="255" r="9" fill={bright} stroke="#8f6427" strokeWidth="1" />
      <circle cx="127" cy="252" r="3" fill="#fffdf4" opacity="0.7" />

      {/* floral accents */}
      {[
        [56, 110],
        [204, 118],
        [46, 196],
        [214, 196],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity="0.8">
          {Array.from({ length: 5 }).map((_, p) => (
            <ellipse key={p} cx="0" cy="-7" rx="3" ry="7" stroke={gold} strokeWidth="0.8" transform={`rotate(${p * 72})`} />
          ))}
          <circle r="2" fill={gold} />
        </g>
      ))}

      <Sparkle x={206} y={70} size={9} fill="#ffeccb" opacity={0.8} />
      <Sparkle x={48} y={150} size={6} fill="#ffeccb" opacity={0.6} />
      <Sparkle x={198} y={238} size={5} fill="#ffeccb" opacity={0.5} />
    </svg>
  );
}

/** Turquoise-and-gold vintage cabinet with an open, glowing interior. */
export function CabinetArt({ className = "" }: { className?: string }) {
  const id = useArtId("cabinet");
  const gold = `url(#${id}-gold)`;
  const teal = `url(#${id}-teal)`;
  const tealDeep = `url(#${id}-tealDeep)`;

  return (
    <svg viewBox="0 0 340 400" className={className} fill="none" aria-hidden="true">
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-teal`} x1="0.1" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#5fd0c6" />
          <stop offset="0.35" stopColor="#2fa8a0" />
          <stop offset="0.75" stopColor="#1a7a76" />
          <stop offset="1" stopColor="#0f5754" />
        </linearGradient>
        <linearGradient id={`${id}-tealDeep`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#1d8b85" />
          <stop offset="1" stopColor="#0c4b49" />
        </linearGradient>
        <radialGradient id={`${id}-inside`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffe6b0" />
          <stop offset="0.4" stopColor="#e7a95f" />
          <stop offset="0.8" stopColor="#a05f33" />
          <stop offset="1" stopColor="#5e2d1c" />
        </radialGradient>
        <linearGradient id={`${id}-door`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#63d6cb" />
          <stop offset="0.5" stopColor="#2fa8a0" />
          <stop offset="1" stopColor="#146c69" />
        </linearGradient>
      </defs>

      <ellipse cx="170" cy="382" rx="120" ry="14" fill="#3a1a1a" opacity="0.25" />

      {/* body */}
      <path
        d="M60 90 C60 48 96 22 170 22 C244 22 280 48 280 90 V330 C280 348 268 360 250 360 H90 C72 360 60 348 60 330 Z"
        fill={teal}
        stroke={gold}
        strokeWidth="3"
      />
      <path
        d="M72 90 C72 58 102 36 170 36 C238 36 268 58 268 90 V322 C268 334 260 344 248 344 H92 C80 344 72 334 72 322 Z"
        fill={tealDeep}
        stroke="#0a3f3d"
        strokeWidth="1"
      />

      {/* interior niche */}
      <path d="M108 320 V150 C108 108 132 86 170 86 C208 86 232 108 232 150 V320 Z" fill={`url(#${id}-inside)`} />
      <path
        d="M108 320 V150 C108 108 132 86 170 86 C208 86 232 108 232 150 V320"
        stroke={gold}
        strokeWidth="4"
      />
      <path
        d="M116 320 V152 C116 116 138 96 170 96 C202 96 224 116 224 152 V320"
        stroke="#fff0c9"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      {/* shelf */}
      <path d="M112 262 H228" stroke={gold} strokeWidth="5" />
      <path d="M112 262 H228" stroke="#fff0c9" strokeOpacity="0.4" strokeWidth="1" />

      {/* glowing screen / instagram glyph */}
      <g>
        <rect x="140" y="146" width="60" height="60" rx="16" stroke="#4a240c" strokeWidth="3.4" opacity="0.75" />
        <circle cx="170" cy="176" r="15" stroke="#4a240c" strokeWidth="3.4" opacity="0.75" />
        <circle cx="194" cy="152" r="3.4" fill="#4a240c" opacity="0.8" />
        <rect x="140" y="146" width="60" height="60" rx="16" stroke="#fff3d0" strokeWidth="1.4" opacity="0.5" />
      </g>
      <rect x="120" y="278" width="100" height="30" rx="4" fill="#0f5754" stroke={gold} strokeWidth="1.4" />
      <circle cx="170" cy="293" r="4" fill={gold} />

      {/* open doors */}
      <g>
        <path d="M60 92 L20 112 V336 L60 322 Z" fill={`url(#${id}-door)`} stroke={gold} strokeWidth="2.4" />
        <path d="M52 106 L30 118 V324 L52 314 Z" stroke="#b8863f" strokeWidth="1.2" opacity="0.7" />
        <ellipse cx="40" cy="214" rx="5" ry="9" fill={gold} />
      </g>
      <g>
        <path d="M280 92 L320 112 V336 L280 322 Z" fill={`url(#${id}-door)`} stroke={gold} strokeWidth="2.4" />
        <path d="M288 106 L310 118 V324 L288 314 Z" stroke="#b8863f" strokeWidth="1.2" opacity="0.7" />
        <ellipse cx="300" cy="214" rx="5" ry="9" fill={gold} />
      </g>

      {/* crown ornament */}
      <path d="M144 30 C 150 14 190 14 196 30 C 188 26 174 24 170 24 C 166 24 152 26 144 30 Z" fill={gold} />
      <circle cx="170" cy="18" r="5" fill={gold} />
      <path d="M170 8 V2" stroke={gold} strokeWidth="2" />
      {[
        [128, 54],
        [212, 54],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={gold} opacity="0.8" />
      ))}

      {/* legs */}
      {[84, 240].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 360 C ${x - 6} 372, ${x - 4} 382, ${x + 4} 386`} stroke={gold} strokeWidth="5" strokeLinecap="round" />
          <path d={`M${x + 16} 360 C ${x + 22} 372, ${x + 20} 382, ${x + 12} 386`} stroke={gold} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}

      {/* drawer */}
      <rect x="140" y="330" width="60" height="14" rx="3" fill="#0f5754" stroke={gold} strokeWidth="1.2" />
      <circle cx="170" cy="337" r="2.6" fill={gold} />

      {/* sparkle */}
      <Sparkle x={300} y={70} size={8} fill="#c8fff8" opacity={0.8} />
      <Sparkle x={38} y={292} size={6} fill="#c8fff8" opacity={0.6} />
    </svg>
  );
}

export default BellArt;
