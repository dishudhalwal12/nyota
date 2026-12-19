/**
 * Original illustrated SVG artwork used as SmartImage fallbacks.
 * Every scene mirrors the composition in the reference video —
 * aurora palace hero, gold cameo frames, gazebo dome, enchanted
 * forest footer — so the invite looks finished before real
 * artwork is dropped into /public/assets.
 */

/* ── Couple seen from behind (bride's lehenga, groom's sherwani) ─────────── */
export function CoupleFigures() {
  return (
    <g>
      {/* Bride — dupatta veil flowing down her back */}
      <path d="M-6 -4 Q-40 50 -36 128 L-18 126 Q-26 58 -4 8 Z" fill="#F3D3E0" opacity="0.85" />
      <circle cx="0" cy="0" r="14" fill="#2B1B16" />
      <path d="M0 -14 Q16 -8 14 8 Q6 0 0 2 Q-8 0 -14 6 Q-14 -8 0 -14Z" fill="#3A241B" />
      <path d="M-14 12 Q-12 44 -26 96 L-54 190 Q0 206 54 190 L26 96 Q12 44 14 12 Q0 20 -14 12Z" fill="#D9A7BD" />
      <g stroke="#B57E99" strokeWidth="2" fill="none" opacity="0.7">
        <path d="M-6 60 Q-16 120 -26 186" />
        <path d="M2 62 Q-2 124 0 192" />
        <path d="M10 60 Q18 120 26 186" />
        <path d="M-12 58 Q-30 116 -42 182" />
        <path d="M16 58 Q32 114 42 182" />
      </g>
      <path d="M-16 52 Q0 60 16 52 L18 66 Q0 74 -18 66Z" fill="#C9A24B" />
      {/* Bride's arm reaching to hold his hand */}
      <path d="M12 24 Q30 44 38 62" stroke="#D9A7BD" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="65" r="6" fill="#E8B98F" />

      {/* Groom */}
      <circle cx="74" cy="0" r="14" fill="#2B1B16" />
      <path d="M74 -14 Q90 -8 88 8 Q80 0 74 2 Q66 0 60 6 Q60 -8 74 -14Z" fill="#3A241B" />
      <path d="M54 12 L94 12 L102 112 L46 112Z" fill="#A99BC4" />
      <path d="M60 10 L96 58 L88 70 L52 22Z" fill="#CFC2DF" opacity="0.8" />
      <g fill="#E9C46A">
        <circle cx="74" cy="34" r="2.6" />
        <circle cx="74" cy="50" r="2.6" />
        <circle cx="74" cy="66" r="2.6" />
        <circle cx="74" cy="82" r="2.6" />
      </g>
      <path d="M56 22 Q44 44 40 62" stroke="#A99BC4" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M94 24 Q104 60 100 96" stroke="#A99BC4" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="56" y="110" width="15" height="70" fill="#EDE6DA" />
      <rect x="79" y="110" width="15" height="70" fill="#EDE6DA" />
      <ellipse cx="62" cy="186" rx="13" ry="6" fill="#2A1B16" />
      <ellipse cx="88" cy="186" rx="13" ry="6" fill="#2A1B16" />
    </g>
  );
}

/* ── Palace silhouette with lit windows (local coords, base at y=0) ──────── */
export function PalaceSilhouette() {
  return (
    <g>
      <ellipse cx="0" cy="8" rx="132" ry="11" fill="#22113F" />
      <rect x="-126" y="-96" width="24" height="96" fill="#22113F" />
      <rect x="102" y="-96" width="24" height="96" fill="#22113F" />
      <path d="M-126 -96 L-114 -122 L-102 -96Z" fill="#22113F" />
      <path d="M102 -96 L114 -122 L126 -96Z" fill="#22113F" />
      <rect x="-98" y="-72" width="196" height="72" fill="#22113F" />
      <path d="M-58 -72 Q0 -215 58 -72Z" fill="#22113F" />
      <path d="M-98 -72 Q-74 -108 -50 -72Z" fill="#22113F" />
      <path d="M50 -72 Q74 -108 98 -72Z" fill="#22113F" />
      <rect x="-3" y="-158" width="6" height="20" fill="#22113F" />
      <circle cx="0" cy="-162" r="5" fill="#E9C46A" />
      <path d="M3 -158 L24 -153 L3 -147Z" fill="#FF54A8" />
      <g fill="#22113F">
        {[-90, -70, -50, -30, -10, 10, 30, 50, 70].map((x) => (
          <rect key={x} x={x} y={-82} width="7" height="10" />
        ))}
      </g>
      <g fill="#FFCF87">
        <rect x="-84" y="-48" width="7" height="12" rx="3" />
        <rect x="-58" y="-48" width="7" height="12" rx="3" />
        <rect x="-32" y="-48" width="7" height="12" rx="3" />
        <rect x="26" y="-48" width="7" height="12" rx="3" />
        <rect x="52" y="-48" width="7" height="12" rx="3" />
        <rect x="78" y="-48" width="7" height="12" rx="3" />
        <rect x="-71" y="-22" width="7" height="12" rx="3" />
        <rect x="-20" y="-22" width="7" height="12" rx="3" />
        <rect x="38" y="-22" width="7" height="12" rx="3" />
        <rect x="-120" y="-70" width="6" height="11" rx="3" />
        <rect x="110" y="-70" width="6" height="11" rx="3" />
      </g>
      <path d="M-13 0 V-30 Q0 -42 13 -30 V0Z" fill="#FFD98F" />
    </g>
  );
}

/* ── Hero scene: mountains, palace and the couple walking away ───────────── */
export function HeroPalaceArt({ wide = false }: { wide?: boolean }) {
  if (wide) {
    return (
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
        <polygon points="0,560 150,430 300,530 470,410 660,540 820,440 980,540 1120,450 1280,560 1280,720 0,720" fill="#6D4A96" opacity="0.5" />
        <polygon points="0,630 200,520 420,615 640,505 880,620 1080,525 1280,630 1280,720 0,720" fill="#3B2264" opacity="0.85" />
        <path d="M745 660 Q900 478 1055 660 L1055 720 L745 720Z" fill="#2A1749" />
        <g transform="translate(900,520) scale(1.25)">
          <PalaceSilhouette />
        </g>
        <path d="M0 660 Q420 620 1280 665 L1280 720 L0 720Z" fill="#1B0B33" />
        <g fill="#1B0B33">
          <path d="M40 660 L78 540 L116 660Z" />
          <path d="M1180 665 L1218 545 L1256 665Z" />
        </g>
        <g transform="translate(430,386) scale(1.15)">
          <CoupleFigures />
        </g>
        <ellipse cx="500" cy="685" rx="240" ry="20" fill="#8E7BB0" opacity="0.18" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 760" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
      <polygon points="0,640 70,555 140,625 210,540 285,620 340,565 400,640 400,760 0,760" fill="#6D4A96" opacity="0.55" />
      <polygon points="0,690 90,605 200,675 310,610 400,685 400,760 0,760" fill="#3B2264" opacity="0.9" />
      <path d="M60 684 Q200 545 340 684 L340 760 L60 760Z" fill="#241243" />
      <g transform="translate(200,585) scale(1.02)">
        <PalaceSilhouette />
      </g>
      <path d="M0 712 Q200 688 400 714 L400 760 L0 760Z" fill="#1B0B33" />
      <g fill="#8E7BB0" opacity="0.35">
        <ellipse cx="120" cy="724" rx="26" ry="7" />
        <ellipse cx="200" cy="732" rx="32" ry="8" />
        <ellipse cx="285" cy="724" rx="26" ry="7" />
        <ellipse cx="160" cy="742" rx="24" ry="6" />
        <ellipse cx="245" cy="744" rx="24" ry="6" />
      </g>
      <g transform="translate(168,522) scale(0.92)">
        <CoupleFigures />
      </g>
    </svg>
  );
}

/* ── Gold line-art Ganesha emblem ─────────────────────────────────────────── */
export function GaneshaArt() {
  const gold = '#E6CFA0';
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="110" cy="14" r="5" fill={gold} stroke="none" />
      <path d="M110 22 L132 58 H88Z" />
      <path d="M110 34 L124 58 H96Z" opacity="0.8" />
      <path d="M84 60 H136" />
      <path d="M82 68 Q110 54 138 68" />
      <path d="M82 68 Q80 94 94 106" />
      <path d="M138 68 Q140 94 126 106" />
      <path d="M82 72 Q52 78 56 108 Q60 136 88 128" />
      <path d="M138 72 Q168 78 164 108 Q160 136 132 128" />
      <path d="M84 84 Q66 90 69 106 Q72 122 88 118" opacity="0.8" />
      <path d="M136 84 Q154 90 151 106 Q148 122 132 118" opacity="0.8" />
      <path d="M110 66 V78" />
      <circle cx="96" cy="86" r="3" fill={gold} stroke="none" />
      <circle cx="124" cy="86" r="3" fill={gold} stroke="none" />
      <path d="M110 106 Q108 132 94 144 Q80 156 88 168 Q96 178 108 170 Q116 164 112 156" />
      <path d="M92 118 Q84 130 86 140" />
      <path d="M128 118 Q136 130 134 140" />
      <path d="M74 130 Q62 172 110 182 Q158 172 146 130" />
      <path d="M86 152 Q110 164 134 152" opacity="0.8" />
      <path d="M74 136 Q52 150 54 170" />
      <path d="M146 136 Q168 150 166 170" />
      <circle cx="56" cy="172" r="3.5" fill={gold} stroke="none" />
      <circle cx="164" cy="172" r="3.5" fill={gold} stroke="none" />
      <path d="M58 186 Q110 204 162 186" />
      <path d="M72 190 Q92 178 100 192 Q86 202 72 190Z" />
      <path d="M148 190 Q128 178 120 192 Q134 202 148 190Z" />
      <path d="M96 196 Q110 186 124 196 Q110 206 96 196Z" />
      <circle cx="46" cy="70" r="2.5" fill={gold} stroke="none" />
      <circle cx="174" cy="70" r="2.5" fill={gold} stroke="none" />
      <circle cx="52" cy="96" r="2.5" fill={gold} stroke="none" />
      <circle cx="168" cy="96" r="2.5" fill={gold} stroke="none" />
    </svg>
  );
}

/* ── Mandala emblem for the parchment map card ───────────────────────────── */
export function MandalaArt() {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" stroke="#B98A4B" strokeWidth="1.6" aria-hidden="true">
      <circle cx="60" cy="60" r="55" />
      <circle cx="60" cy="60" r="47" strokeDasharray="3 4" />
      {petals.map((a) => (
        <ellipse key={a} cx="60" cy="24" rx="7" ry="14" transform={`rotate(${a} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="20" />
      {petals.map((a) => (
        <circle key={`d${a}`} cx="60" cy="10" r="1.8" fill="#B98A4B" stroke="none" transform={`rotate(${a + 15} 60 60)`} />
      ))}
      <path d="M60 48 L64 60 L60 72 L56 60Z" fill="#D92878" stroke="none" opacity="0.75" />
      <circle cx="60" cy="60" r="3" fill="#B98A4B" stroke="none" />
    </svg>
  );
}

/* ── Illustrated scene inside each gold cameo ────────────────────────────── */
export function CameoScene({ scene }: { scene: 'mehendi' | 'sangeet' | 'wedding' }) {
  if (scene === 'sangeet') {
    return (
      <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sg-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A0A2E" />
            <stop offset="55%" stopColor="#8E1E63" />
            <stop offset="100%" stopColor="#FF54A8" />
          </linearGradient>
        </defs>
        <rect width="300" height="400" fill="url(#sg-bg)" />
        <polygon points="30,0 90,0 170,400 60,400" fill="#FFFFFF" opacity="0.14" />
        <polygon points="210,0 270,0 240,400 130,400" fill="#FFFFFF" opacity="0.14" />
        <g fill="#FFD6E8">
          <circle cx="60" cy="90" r="9" opacity="0.7" />
          <circle cx="240" cy="70" r="12" opacity="0.55" />
          <circle cx="200" cy="140" r="7" opacity="0.7" />
          <circle cx="95" cy="160" r="6" opacity="0.6" />
        </g>
        <g fill="#F2D2A9">
          <circle cx="150" cy="60" r="6" opacity="0.8" />
          <circle cx="40" cy="200" r="5" opacity="0.5" />
          <circle cx="265" cy="190" r="5" opacity="0.5" />
        </g>
        <g transform="translate(150,238) scale(0.62)">
          <CoupleFigures />
        </g>
        <ellipse cx="150" cy="392" rx="120" ry="14" fill="#2A0A2E" opacity="0.35" />
      </svg>
    );
  }
  if (scene === 'wedding') {
    return (
      <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="wd-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2C1647" />
            <stop offset="55%" stopColor="#6B3FA0" />
            <stop offset="100%" stopColor="#E8A0BF" />
          </linearGradient>
        </defs>
        <rect width="300" height="400" fill="url(#wd-bg)" />
        <g fill="#FFFFFF">
          <circle cx="50" cy="60" r="2" />
          <circle cx="120" cy="40" r="1.6" />
          <circle cx="210" cy="55" r="2" />
          <circle cx="260" cy="110" r="1.6" />
          <circle cx="80" cy="120" r="1.5" />
        </g>
        <g transform="translate(150,235) scale(0.72)">
          <PalaceSilhouette />
        </g>
        <path d="M0 318 Q150 295 300 320 L300 400 L0 400Z" fill="#1B0B33" />
        <g transform="translate(118,262) scale(0.5)">
          <CoupleFigures />
        </g>
      </svg>
    );
  }
  /* mehendi */
  const strings = [30, 75, 120, 165, 210, 255];
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mh-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#17522F" />
          <stop offset="60%" stopColor="#2E7D4F" />
          <stop offset="100%" stopColor="#C9922E" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#mh-bg)" />
      <path d="M55 400 V180 Q55 90 150 70 Q245 90 245 180 V400" fill="none" stroke="#F2D2A9" strokeWidth="5" />
      <path d="M72 400 V190 Q72 105 150 88 Q228 105 228 190 V400" fill="#F7E3B0" opacity="0.16" />
      {strings.map((x, i) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2={52 + (i % 3) * 16} stroke="#F2C14E" strokeWidth="1.4" />
          {[0, 1, 2].map((j) => (
            <circle key={j} cx={x} cy={30 + j * 16 + (i % 3) * 6} r="6" fill={j % 2 ? '#F6B73C' : '#E8734A'} stroke="#B97E1E" strokeWidth="1" />
          ))}
        </g>
      ))}
      <g transform="translate(150,352)" fill="none" stroke="#F2D2A9" strokeWidth="2.4">
        <circle r="34" />
        <circle r="24" strokeDasharray="4 4" />
        <circle r="10" />
        {Array.from({ length: 8 }, (_, i) => i * 45).map((a) => (
          <ellipse key={a} cx="0" cy="-28" rx="5" ry="9" transform={`rotate(${a})`} />
        ))}
      </g>
      <g transform="translate(124,268) scale(0.42)">
        <CoupleFigures />
      </g>
    </svg>
  );
}

/* ── Ornate gold cameo frame overlay (oval ring + ribbon bow) ────────────── */
export function GoldCameoFrame() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="gold-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8A6A2F" />
            <stop offset="28%" stopColor="#F7E08B" />
            <stop offset="52%" stopColor="#C9A24B" />
            <stop offset="76%" stopColor="#F3D27A" />
            <stop offset="100%" stopColor="#8A6A2F" />
          </linearGradient>
        </defs>
        <ellipse cx="150" cy="200" rx="147" ry="196" fill="none" stroke="url(#gold-frame)" strokeWidth="2" opacity="0.65" />
        <ellipse cx="150" cy="200" rx="137" ry="187" fill="none" stroke="url(#gold-frame)" strokeWidth="8" />
        <ellipse cx="150" cy="200" rx="122" ry="172" fill="none" stroke="url(#gold-frame)" strokeWidth="1.8" opacity="0.85" />
        <g fill="#FFF3C4" stroke="#8A6A2F" strokeWidth="1">
          <circle cx="150" cy="16" r="5" />
          <circle cx="66" cy="52" r="4" />
          <circle cx="234" cy="52" r="4" />
          <circle cx="20" cy="200" r="4.5" />
          <circle cx="280" cy="200" r="4.5" />
          <circle cx="66" cy="348" r="4" />
          <circle cx="234" cy="348" r="4" />
          <circle cx="150" cy="384" r="5" />
        </g>
      </svg>
      {/* Ribbon bow at the top */}
      <svg viewBox="0 0 72 40" className="absolute -top-4 left-1/2 h-10 w-[72px] -translate-x-1/2 drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" aria-hidden="true">
        <defs>
          <linearGradient id="gold-bow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7E08B" />
            <stop offset="100%" stopColor="#B98A2F" />
          </linearGradient>
        </defs>
        <path d="M34 20 L8 6 Q2 20 8 34 Z" fill="url(#gold-bow)" stroke="#8A6A2F" strokeWidth="1.4" />
        <path d="M38 20 L64 6 Q70 20 64 34 Z" fill="url(#gold-bow)" stroke="#8A6A2F" strokeWidth="1.4" />
        <path d="M30 26 L24 40 L32 36 L36 40 L36 27Z" fill="url(#gold-bow)" stroke="#8A6A2F" strokeWidth="1.2" />
        <circle cx="36" cy="20" r="7" fill="url(#gold-bow)" stroke="#8A6A2F" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

/* ── Ivory & gold porcelain gazebo dome (music-box figurines) ─────────────── */
export function DomeGazeboArt() {
  return (
    <svg viewBox="0 0 320 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dome-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF6" />
          <stop offset="100%" stopColor="#F1DFC6" />
        </linearGradient>
        <linearGradient id="dome-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7E08B" />
          <stop offset="100%" stopColor="#B98A2F" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="334" rx="132" ry="12" fill="#D8C2A4" />
      <path d="M60 330 L260 330 L282 300 H38Z" fill="#E9D9C3" stroke="#C9A24B" strokeWidth="2" />
      <path d="M74 302 V202 Q160 122 246 202 V302" fill="#FBE9D2" />
      <path d="M92 302 V212 Q160 146 228 212 V302" fill="#F7D9AE" opacity="0.85" />
      <path d="M74 202 Q96 244 90 302 H74Z" fill="#F2A7C9" opacity="0.9" />
      <path d="M246 202 Q224 244 230 302 H246Z" fill="#F2A7C9" opacity="0.9" />
      {/* Couple figurines */}
      <g>
        <circle cx="146" cy="241" r="10" fill="#3A241B" />
        <circle cx="146" cy="245" r="6.5" fill="#F1C6A5" />
        <path d="M146 251 L128 300 Q146 310 164 300Z" fill="#FFFFFF" stroke="#E7548C" strokeWidth="2" />
        <circle cx="174" cy="241" r="10" fill="#2B1B16" />
        <circle cx="174" cy="245" r="6.5" fill="#E8B98F" />
        <rect x="163" y="250" width="22" height="37" rx="4" fill="#F3E8D8" stroke="#C9A24B" strokeWidth="2" />
        <path d="M168 287 L166 300 M180 287 L182 300" stroke="#8A6A2F" strokeWidth="4" strokeLinecap="round" />
      </g>
      <rect x="56" y="188" width="16" height="114" fill="#FFF3E2" stroke="#C9A24B" strokeWidth="2" />
      <rect x="248" y="188" width="16" height="114" fill="#FFF3E2" stroke="#C9A24B" strokeWidth="2" />
      {/* Scalloped canopy */}
      <path
        d="M28 196 Q160 28 292 196 Q252 174 226 196 Q200 174 160 196 Q120 174 94 196 Q68 174 28 196Z"
        fill="url(#dome-ivory)"
        stroke="#C9A24B"
        strokeWidth="2.4"
      />
      <g stroke="#C9A24B" strokeWidth="1.6" fill="none" opacity="0.55">
        <path d="M160 114 Q104 140 64 186" />
        <path d="M160 114 Q216 140 256 186" />
        <path d="M160 114 Q132 142 112 190" />
        <path d="M160 114 Q188 142 208 190" />
      </g>
      {/* Finial — stem and ball land exactly on the canopy peak (y≈112) */}
      <path d="M160 18 Q175 44 160 64 Q145 44 160 18Z" fill="url(#dome-gold)" stroke="#8A6A2F" strokeWidth="1.4" />
      <rect x="156" y="62" width="8" height="30" fill="url(#dome-gold)" stroke="#8A6A2F" strokeWidth="1.2" />
      <circle cx="160" cy="102" r="8" fill="url(#dome-gold)" stroke="#8A6A2F" strokeWidth="1.2" />
      {/* Garland + hanging crystals */}
      <path d="M86 218 Q160 168 234 218" fill="none" stroke="#D92878" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <g fill="#FFF6EC" stroke="#C9A24B" strokeWidth="1">
        <circle cx="86" cy="226" r="4" />
        <circle cx="122" cy="210" r="4" />
        <circle cx="160" cy="202" r="4.5" />
        <circle cx="198" cy="210" r="4" />
        <circle cx="234" cy="226" r="4" />
      </g>
      <path d="M52 120 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#F2D2A9" />
      <path d="M268 100 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#F2D2A9" />
    </svg>
  );
}

/* ── Golden RSVP bell ─────────────────────────────────────────────────────── */
export function BellArt() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="bell-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9E79A" />
          <stop offset="45%" stopColor="#E9C46A" />
          <stop offset="100%" stopColor="#B98A2F" />
        </linearGradient>
      </defs>
      <g fill="#FF8FBE">
        <path d="M100 34 Q68 10 56 28 Q48 44 74 46 Q92 47 100 34Z" />
        <path d="M100 34 Q132 10 144 28 Q152 44 126 46 Q108 47 100 34Z" />
      </g>
      <circle cx="100" cy="36" r="9" fill="url(#bell-gold)" stroke="#9A742A" strokeWidth="2" />
      <rect x="91" y="42" width="18" height="14" rx="3" fill="url(#bell-gold)" stroke="#9A742A" strokeWidth="2" />
      <path
        d="M100 54 C70 58 58 92 60 126 L52 152 Q100 170 148 152 L140 126 C142 92 130 58 100 54Z"
        fill="url(#bell-gold)"
        stroke="#9A742A"
        strokeWidth="2.4"
      />
      <path d="M80 72 Q68 100 74 128" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
      <path d="M56 144 Q100 160 144 144" fill="none" stroke="#9A742A" strokeWidth="2.4" />
      <circle cx="100" cy="168" r="10" fill="#B57E2E" stroke="#9A742A" strokeWidth="2" />
      <g fill="none" stroke="#FFD6E8" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M34 84 Q24 110 34 136" />
        <path d="M166 84 Q176 110 166 136" />
      </g>
      <path d="M36 52 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#F7E08B" />
      <path d="M164 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#F7E08B" />
    </svg>
  );
}

/* ── Turquoise vintage Instagram cabinet with open doors ──────────────────── */
export function InstaCabinetArt() {
  return (
    <svg viewBox="0 0 340 320" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="cab-teal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2BB3A8" />
          <stop offset="100%" stopColor="#178079" />
        </linearGradient>
        <linearGradient id="cab-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7E08B" />
          <stop offset="100%" stopColor="#B98A2F" />
        </linearGradient>
      </defs>
      {/* Open doors */}
      <polygon points="98,98 40,120 40,266 98,270" fill="#14665F" stroke="#E9C46A" strokeWidth="2.4" />
      <polygon points="242,98 300,120 300,266 242,270" fill="#14665F" stroke="#E9C46A" strokeWidth="2.4" />
      <polygon points="56,136 84,126 84,252 56,250" fill="none" stroke="#E9C46A" strokeWidth="1.6" opacity="0.75" />
      <polygon points="284,136 256,126 256,252 284,250" fill="none" stroke="#E9C46A" strokeWidth="1.6" opacity="0.75" />
      <circle cx="88" cy="188" r="4" fill="url(#cab-gold)" />
      <circle cx="252" cy="188" r="4" fill="url(#cab-gold)" />
      {/* Body */}
      <path d="M98 92 Q170 34 242 92 V270 H98Z" fill="url(#cab-teal)" stroke="#0F524C" strokeWidth="2.4" />
      <path d="M110 98 Q170 52 230 98 V258 H110Z" fill="#0E6E66" opacity="0.55" />
      <path d="M110 98 Q170 52 230 98 V258 H110Z" fill="none" stroke="#E9C46A" strokeWidth="2" />
      {/* Shelf with favour boxes */}
      <line x1="118" y1="212" x2="222" y2="212" stroke="#E9C46A" strokeWidth="3" />
      <g>
        <rect x="126" y="192" width="18" height="20" rx="2" fill="#FF8FBE" />
        <rect x="150" y="198" width="14" height="14" rx="2" fill="#F7E08B" />
        <rect x="196" y="194" width="16" height="18" rx="2" fill="#FFD6E8" />
        <circle cx="180" cy="202" r="7" fill="#F2D2A9" />
      </g>
      {/* Instagram medallion */}
      <circle cx="170" cy="148" r="34" fill="none" stroke="url(#cab-gold)" strokeWidth="3" />
      <rect x="150" y="128" width="40" height="40" rx="11" fill="none" stroke="#FFFFFF" strokeWidth="3.4" />
      <circle cx="170" cy="148" r="9" fill="none" stroke="#FFFFFF" strokeWidth="3.4" />
      <circle cx="184" cy="134" r="3" fill="#FFFFFF" />
      <circle cx="170" cy="57" r="6" fill="url(#cab-gold)" stroke="#8A6A2F" strokeWidth="1.4" />
      <rect x="106" y="270" width="15" height="20" fill="#0F524C" />
      <rect x="219" y="270" width="15" height="20" fill="#0F524C" />
      <g fill="#FFD6E8">
        <circle cx="132" cy="112" r="3.4" />
        <circle cx="150" cy="104" r="3.4" />
        <circle cx="170" cy="100" r="3.4" />
        <circle cx="190" cy="104" r="3.4" />
        <circle cx="208" cy="112" r="3.4" />
      </g>
    </svg>
  );
}

/* ── Enchanted forest + palace footer scene ──────────────────────────────── */
function ForestTree({ canopy, blossom, dotted = false }: { canopy: string; blossom: string; dotted?: boolean }) {
  const blobs: Array<[number, number, number]> = [
    [0, -235, 58],
    [-52, -205, 42],
    [54, -208, 44],
    [-26, -258, 40],
    [30, -256, 38],
    [0, -185, 46],
  ];
  const dots: Array<[number, number]> = [
    [-40, -240], [-8, -252], [28, -238], [-58, -196], [62, -200], [-20, -212],
    [16, -218], [44, -252], [-34, -268], [4, -272], [70, -228], [-70, -224],
    [0, -196], [36, -184], [-48, -180],
  ];
  return (
    <g>
      <path d="M-15 0 Q-7 -90 1 -158 L9 -202 L18 -158 Q15 -80 22 0Z" fill="#BFA98C" />
      <path d="M4 -140 Q-34 -168 -52 -196 M8 -160 Q40 -184 62 -206 M6 -120 Q-30 -134 -48 -152" stroke="#A68F6E" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M-2 -40 Q-6 -90 -1 -140 M8 -60 Q12 -100 8 -140" stroke="#7A6A56" strokeWidth="4" fill="none" opacity="0.85" />
      {blobs.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={canopy} />
      ))}
      {dotted
        ? dots.map(([cx, cy], i) => (
            <g key={i} fill="#F5E9DC">
              <circle cx={cx} cy={cy} r="3" />
              <circle cx={cx + 12} cy={cy + 14} r="2.2" />
              <circle cx={cx - 12} cy={cy + 12} r="2.2" />
            </g>
          ))
        : dots.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="4.5" fill={blossom} opacity="0.9" />)}
    </g>
  );
}

function CoupleOnHorse() {
  return (
    <g>
      <path d="M-70 4 Q-78 -28 -30 -34 L26 -36 Q50 -38 64 -52 L88 -63 Q99 -65 97 -52 L79 -25 Q74 -13 60 -11 L38 -7 L43 40 L32 40 L20 4 L-18 6 L-24 40 L-35 40 L-38 4 Q-58 2 -70 4Z" fill="#F3E9DB" />
      <path d="M64 -52 L86 -66 Q94 -60 88 -44 L74 -24 Q66 -30 64 -52Z" fill="#B98A6B" />
      <path d="M-70 0 Q-94 20 -87 52 Q-75 30 -62 12Z" fill="#B98A6B" />
      <circle cx="84" cy="-54" r="2.6" fill="#3A2A1E" />
      <path d="M-8 -37 L34 -38 L26 -12 L-14 -11Z" fill="#E85D8F" />
      <g>
        <path d="M-9 -86 Q-22 -62 -17 -38 L-4 -40 Q-9 -64 -3 -82Z" fill="#F3D3E0" opacity="0.85" />
        <circle cx="1" cy="-81" r="9.5" fill="#3A241B" />
        <circle cx="3" cy="-78" r="5.5" fill="#E8B98F" />
        <path d="M-4 -70 Q-15 -48 -11 -36 L15 -36 Q17 -54 10 -70 Q3 -63 -4 -70Z" fill="#E7548C" />
        <path d="M8 -58 Q16 -52 21 -47" stroke="#E7548C" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="23" cy="-83" r="9.5" fill="#2B1B16" />
        <circle cx="25" cy="-80" r="5.5" fill="#E8B98F" />
        <path d="M12 -72 L34 -72 L32 -38 L14 -38Z" fill="#8FA3C7" />
        <path d="M30 -62 Q38 -56 44 -50" stroke="#8FA3C7" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="45" cy="-49" r="3.5" fill="#E8B98F" />
        <path d="M16 -38 L31 -38 L36 -16 L21 -16Z" fill="#3A3A5E" />
      </g>
    </g>
  );
}

export function FooterForestArt({ mobile = false }: { mobile?: boolean }) {
  const stars: Array<[number, number, number]> = [
    [80, 60, 2.4], [170, 34, 1.8], [260, 78, 2.2], [350, 44, 1.7], [440, 66, 2.4],
    [520, 36, 1.8], [600, 84, 2.2], [700, 48, 1.7], [800, 72, 2.4], [860, 40, 1.8],
    [120, 140, 1.7], [300, 126, 2], [480, 140, 1.7], [640, 130, 2], [760, 150, 1.7],
    [210, 180, 1.6], [560, 180, 1.6], [820, 190, 1.6], [400, 110, 1.8],
  ];
  const scene = (
    <>
      {stars.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.75" />
      ))}
      <ellipse cx="665" cy="215" rx="200" ry="125" fill="#34D399" opacity="0.3" filter="url(#forest-soft)" />
      <ellipse cx="460" cy="150" rx="220" ry="110" fill="#EC4899" opacity="0.22" filter="url(#forest-soft)" />
      <ellipse cx="300" cy="110" rx="160" ry="80" fill="#A855F7" opacity="0.2" filter="url(#forest-soft)" />

      <g transform="translate(668,318) scale(1.08)">
        <PalaceSilhouette />
      </g>

      <path d="M0 432 Q280 402 540 436 T900 428 L900 520 L0 520Z" fill="#221038" />

      <g transform="translate(118,472) scale(1.12)">
        <ForestTree canopy="#3A2340" blossom="#FF8FBE" />
      </g>
      <g transform="translate(292,462) scale(0.72)">
        <ForestTree canopy="#5B3A5E" blossom="#FFD6E8" dotted />
      </g>
      <g transform="translate(468,470) scale(0.92)">
        <ForestTree canopy="#7A5A7E" blossom="#F5E9DC" dotted />
      </g>
      <g transform="translate(552,458) scale(0.6)">
        <ForestTree canopy="#4A2C52" blossom="#FF8FBE" />
      </g>
      <g transform="translate(812,478) scale(1.02)">
        <ForestTree canopy="#2E1B3D" blossom="#FF8FBE" />
      </g>

      <g transform="translate(215,398) scale(0.95)">
        <CoupleOnHorse />
      </g>

      <path d="M0 484 Q450 454 900 488 L900 520 L0 520Z" fill="#160A29" opacity="0.9" />
      <g fill="#C97B9A">
        <ellipse cx="90" cy="492" rx="34" ry="12" />
        <ellipse cx="410" cy="486" rx="42" ry="13" />
        <ellipse cx="640" cy="494" rx="38" ry="12" />
        <ellipse cx="780" cy="488" rx="44" ry="13" />
      </g>
      <g fill="#F5E9DC" opacity="0.85">
        <circle cx="84" cy="488" r="2.4" />
        <circle cx="104" cy="494" r="2" />
        <circle cx="402" cy="482" r="2.4" />
        <circle cx="428" cy="488" r="2" />
        <circle cx="636" cy="490" r="2.4" />
        <circle cx="786" cy="484" r="2.4" />
        <circle cx="806" cy="492" r="2" />
        <circle cx="200" cy="498" r="2.2" />
        <circle cx="540" cy="500" r="2.2" />
      </g>
    </>
  );
  return (
    <svg
      viewBox={mobile ? '90 -50 560 700' : '0 0 900 520'}
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id="forest-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>
      {mobile ? <g transform="translate(-85,0)">{scene}</g> : scene}
    </svg>
  );
}

/* ── Gallery photo fallbacks (one illustrated palette per photo) ─────────── */
const GALLERY_PALETTES: Array<[string, string, string]> = [
  ['#3E1A5C', '#D92878', '#FFD6E8'],
  ['#7A2E5E', '#F2A65A', '#FFE8C7'],
  ['#1F4D4A', '#3E9C8C', '#CDEFE6'],
  ['#2C1647', '#6B3FA0', '#E4D4FF'],
  ['#8E2A4E', '#E85D8F', '#FFD6E8'],
  ['#274B2E', '#C9922E', '#F7E3B0'],
];

export function GalleryArt({ index }: { index: number }) {
  const [a, b, glow] = GALLERY_PALETTES[index % GALLERY_PALETTES.length];
  return (
    <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`gal-${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill={`url(#gal-${index})`} />
      <circle cx="150" cy="130" r="62" fill={glow} opacity="0.35" />
      <path d="M60 340 V150 Q60 70 150 58 Q240 70 240 150 V340" fill="none" stroke="#F2D2A9" strokeWidth="3" opacity="0.8" />
      <path d="M0 318 Q150 296 300 320 L300 380 L0 380Z" fill="#1B0B33" opacity="0.75" />
      <g transform="translate(118,248) scale(0.48)">
        <CoupleFigures />
      </g>
      <g fill={glow}>
        <circle cx="42" cy="52" r="4" opacity="0.8" />
        <circle cx="258" cy="66" r="4" opacity="0.8" />
        <circle cx="70" cy="300" r="3.4" opacity="0.7" />
        <circle cx="238" cy="292" r="3.4" opacity="0.7" />
      </g>
    </svg>
  );
}
