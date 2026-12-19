import { GoldGradients, useArtId } from "./common";

/**
 * Porcelain-and-gold music-box gazebo with the couple inside.
 * Placeholder for /assets/bride-groom-dome.png.
 */
export function DomeArt({ className = "" }: { className?: string }) {
  const id = useArtId("dome");
  const gold = `url(#${id}-gold)`;
  const ivory = `url(#${id}-ivory)`;

  const scallops = Array.from({ length: 13 }).map((_, i) => ({
    x: 40 + i * 20,
    y: 206,
  }));

  return (
    <svg viewBox="0 0 320 440" className={className} aria-hidden="true" fill="none">
      <GoldGradients id={id} />
      <defs>
        <linearGradient id={`${id}-ivory`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="0.45" stopColor="#f6ecd9" />
          <stop offset="0.8" stopColor="#e7d6ba" />
          <stop offset="1" stopColor="#fbf4e6" />
        </linearGradient>
        <linearGradient id={`${id}-dome`} x1="0.1" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#fff8e2" />
          <stop offset="0.28" stopColor="#f3dfb4" />
          <stop offset="0.58" stopColor="#cfa967" />
          <stop offset="0.78" stopColor="#9c6f2f" />
          <stop offset="1" stopColor="#e8cd95" />
        </linearGradient>
        <radialGradient id={`${id}-inner`} cx="0.5" cy="0.36" r="0.7">
          <stop offset="0" stopColor="#ffe1a8" />
          <stop offset="0.45" stopColor="#d99447" />
          <stop offset="0.8" stopColor="#8a4c1d" />
          <stop offset="1" stopColor="#5b2c10" />
        </radialGradient>
        <radialGradient id={`${id}-floor`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7a3f14" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7a3f14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-veil`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#ecdcc4" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="160" cy="424" rx="122" ry="14" fill="#7d4a4a" opacity="0.22" />
      <ellipse cx="160" cy="424" rx="70" ry="7" fill="#7d4a4a" opacity="0.2" />

      {/* ── plinth ── */}
      <path d="M42 398 H278 L262 426 H58 Z" fill={`url(#${id}-gold-dim)`} />
      <path d="M42 398 H278" stroke="#f9e8bd" strokeOpacity="0.5" strokeWidth="1.2" />
      <rect x="52" y="370" width="216" height="30" rx="9" fill={ivory} stroke={gold} strokeWidth="2.4" />
      <rect x="62" y="378" width="196" height="3" rx="1.5" fill={gold} opacity="0.7" />
      {[-1, 1].map((dir) => (
        <g key={dir} transform={`translate(${160 + dir * 88} 385)`} opacity="0.9">
          <path d="M0 0 C -10 -8 -10 -18 0 -22 C 10 -18 10 -8 0 0 Z" stroke={gold} strokeWidth="1.2" />
          <circle cx="0" cy="-26" r="2.2" fill={gold} />
        </g>
      ))}

      {/* ── oval chamber ── */}
      <ellipse cx="160" cy="296" rx="92" ry="102" fill="#2a1206" opacity="0.35" />
      <ellipse cx="160" cy="292" rx="88" ry="98" fill={`url(#${id}-inner)`} />
      <ellipse cx="160" cy="292" rx="88" ry="98" stroke={gold} strokeWidth="7" />
      <ellipse cx="160" cy="292" rx="78" ry="88" stroke="#fff3d0" strokeOpacity="0.35" strokeWidth="1.2" />
      <ellipse cx="160" cy="292" rx="110" ry="120" stroke={gold} strokeWidth="1.2" opacity="0.5" strokeDasharray="2 5" />

      {/* chamber floor */}
      <ellipse cx="160" cy="372" rx="74" ry="18" fill={`url(#${id}-floor)`} />
      <ellipse cx="160" cy="366" rx="64" ry="8" fill="#b97a3a" opacity="0.45" />

      {/* ── the couple figurines ── */}
      <g>
        {/* groom */}
        <g transform="translate(178 366)">
          <path d="M-10 0 L-10 -46 L10 -46 L10 0 Z" fill="#fdf7e9" stroke="#b8863f" strokeWidth="0.7" />
          <path d="M-10 -46 L10 -46 L9 -60 L-9 -60 Z" fill="#f5e8d2" />
          <path d="M2 -58 L8 -44" stroke="#a8792f" strokeWidth="2" opacity="0.75" />
          <circle cx="0" cy="-68" r="7.4" fill="#e9c9a6" />
          <path d="M-8 -70 C-8 -81 8 -81 8 -70 C5 -75 -5 -75 -8 -70 Z" fill="#fdf7e9" stroke="#c79a45" strokeWidth="0.6" />
          <path d="M7 -78 L9 -88 L11 -77 Z" fill="#f3e3c6" />
          <path d="M8 -82 C13 -88 17 -86 16 -82 C13 -79 10 -79 9 -79 Z" fill="#c98a8a" />
          <path d="M-8 -52 C-14 -48 -16 -44 -16 -40" stroke="#fdf7e9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="-16" cy="-39" r="2.2" fill="#e9c9a6" />
        </g>
        {/* bride */}
        <g transform="translate(140 366)">
          <path d="M-16 0 C-12 -18 -8 -34 -6 -48 L6 -48 C8 -32 12 -16 16 0 Z" fill="#fdfaf1" stroke="#c9a06a" strokeWidth="0.7" />
          <path d="M-16 0 C-8 -3 8 -3 16 0 C4 2 -6 2 -16 0 Z" fill="#e8d3b0" opacity="0.8" />
          <path d="M-6 -48 L6 -48 L7 -62 L-7 -62 Z" fill="#fbf6ea" />
          <circle cx="0" cy="-70" r="7" fill="#efcfae" />
          <path d="M-8 -74 C-10 -88 0 -94 8 -88 C13 -83 12 -74 7 -71 C2 -69 -4 -70 -8 -74 Z" fill="#fdfbf4" opacity="0.95" />
          <path d="M-7 -70 C-14 -58 -18 -40 -20 -22 L-12 -20 C-10 -40 -7 -58 0 -68 Z" fill="#fdfbf4" opacity="0.65" />
          <path d="M7 -48 C13 -44 15 -40 15 -36" stroke="#fbf6ea" strokeWidth="4" strokeLinecap="round" />
          <circle cx="15" cy="-35" r="2.2" fill="#efcfae" />
          <circle cx="0" cy="-74" r="1.4" fill="#ffe2a6" />
        </g>
        <ellipse cx="160" cy="372" rx="44" ry="7" fill="#5b2c10" opacity="0.4" />
      </g>

      {/* ── canopy rim ── */}
      <path d="M66 208 H254" stroke={gold} strokeWidth="9" strokeLinecap="round" />
      <path d="M66 208 H254" stroke="#fff3d0" strokeWidth="1.6" strokeOpacity="0.55" />
      {scallops.map((sp, i) => (
        <g key={i}>
          <path d={`M${sp.x - 10} 210 A 10 10 0 0 0 ${sp.x + 10} 210`} stroke={gold} strokeWidth="2.2" />
          <line x1={sp.x} y1="220" x2={sp.x} y2="228" stroke={gold} strokeWidth="0.9" opacity="0.7" />
          <circle cx={sp.x} cy="231" r={i % 2 === 0 ? 2.6 : 2} fill={gold} opacity="0.9" />
        </g>
      ))}

      {/* ── columns ── */}
      {[-1, 1].map((dir) => (
        <g key={dir}>
          <rect x={dir > 0 ? 238 : 66} y="216" width="16" height="156" rx="5" fill={ivory} stroke={gold} strokeWidth="1.6" />
          <rect x={dir > 0 ? 234 : 62} y="208" width="24" height="12" rx="4" fill={gold} />
          <rect x={dir > 0 ? 234 : 62} y="366" width="24" height="10" rx="4" fill={gold} />
          <path
            d={`M${dir > 0 ? 246 : 74} 226 C ${dir > 0 ? 252 : 68} 244, ${dir > 0 ? 240 : 80} 260, ${dir > 0 ? 246 : 74} 278`}
            stroke={gold}
            strokeWidth="0.8"
            opacity="0.55"
          />
          <circle cx={dir > 0 ? 246 : 74} cy="292" r="2" fill={gold} opacity="0.7" />
        </g>
      ))}

      {/* ── crown / dome ── */}
      <path
        d="M58 208 C58 176 74 152 96 136 C124 116 150 100 160 58 C170 100 196 116 224 136 C246 152 262 176 262 208 Z"
        fill={`url(#${id}-dome)`}
        stroke="#fff0c9"
        strokeWidth="0.8"
      />
      {[-0.72, -0.4, 0, 0.4, 0.72].map((k, i) => (
        <path
          key={i}
          d={`M${160 + k * 92} 208 C ${160 + k * 88} 172, ${160 + k * 54} 128, ${160 + k * 6} 62`}
          stroke="#7d5320"
          strokeOpacity="0.25"
          strokeWidth="1.1"
          fill="none"
        />
      ))}
      <path d="M58 208 C 78 190 120 178 160 178 C 200 178 242 190 262 208" stroke="#fff4d2" strokeOpacity="0.4" strokeWidth="2" fill="none" />
      {/* filigree on the dome */}
      {[
        [96, 178],
        [224, 178],
        [124, 150],
        [196, 150],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity="0.8">
          <path d="M0 0 C -10 -8 -10 -18 0 -22 C 10 -18 10 -8 0 0 Z" stroke="#8f6427" strokeWidth="1.1" fill="none" />
          <circle cx="0" cy="-10" r="2" fill="#a97a33" opacity="0.7" />
        </g>
      ))}

      {/* finial */}
      <g transform="translate(160 58)">
        <path d="M0 0 V-14" stroke={gold} strokeWidth="2.4" />
        <circle cx="0" cy="-18" r="4" fill={gold} />
        <path d="M-9 -24 C -4 -38 4 -38 9 -24 C 4 -28 -4 -28 -9 -24 Z" fill={gold} />
        <circle cx="0" cy="-42" r="3" fill={gold} />
        <path d="M-6 -8 C -2 -12 2 -12 6 -8" stroke={gold} strokeWidth="1.4" fill="none" />
      </g>
    </svg>
  );
}

export default DomeArt;
