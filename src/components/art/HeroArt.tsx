const RINGS = [140, 230, 320, 410, 500, 590, 680, 770, 860, 950]
/** Timeline under the screen: content segments with amber ad pods between them. */
const SEGMENTS: { x: number; w: number; ad?: boolean }[] = [
  { x: 930, w: 120 },
  { x: 1056, w: 22, ad: true },
  { x: 1082, w: 22, ad: true },
  { x: 1110, w: 150 },
  { x: 1266, w: 22, ad: true },
  { x: 1294, w: 136 },
]

/** Original hero key art: broadcast rings around a TV screen and a playback timeline. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="hero-glow" cx="1180" cy="420" r="620" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffa51f" stopOpacity="0.32" />
          <stop offset="0.45" stopColor="#ffa51f" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffa51f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1c06" />
          <stop offset="0.6" stopColor="#14161a" />
          <stop offset="1" stopColor="#0a0b0d" />
        </linearGradient>
        <pattern id="hero-scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#f4f1ea" opacity="0.06" />
        </pattern>
      </defs>

      <rect width="1600" height="1000" fill="url(#hero-glow)" />

      <g fill="none" strokeWidth="1.5">
        {RINGS.map((r, i) => (
          <circle
            key={r}
            cx="1180"
            cy="420"
            r={r}
            stroke={i % 3 === 1 ? '#ffa51f' : '#2a2e36'}
            strokeOpacity={i % 3 === 1 ? 0.35 : 0.9}
            strokeDasharray={i % 4 === 3 ? '4 10' : undefined}
          />
        ))}
      </g>

      {/* TV */}
      <rect x="930" y="270" width="500" height="300" rx="18" fill="url(#hero-screen)" />
      <rect x="930" y="270" width="500" height="300" rx="18" fill="url(#hero-scan)" />
      <rect
        x="930"
        y="270"
        width="500"
        height="300"
        rx="18"
        fill="none"
        stroke="#f4f1ea"
        strokeOpacity="0.85"
        strokeWidth="3"
      />
      <path
        d="M1150 570 l-20 34 h100 l-20 -34"
        fill="none"
        stroke="#f4f1ea"
        strokeOpacity="0.5"
        strokeWidth="3"
      />
      <path d="M1162 388 l46 32 l-46 32 z" fill="#ffa51f" />
      <text
        x="954"
        y="304"
        fill="#ffa51f"
        fontFamily="JetBrains Mono, monospace"
        fontSize="16"
        letterSpacing="3"
      >
        CH 01
      </text>

      {/* Timeline */}
      <line x1="930" y1="672" x2="1430" y2="672" stroke="#2a2e36" strokeWidth="2" />
      {SEGMENTS.map((s) => (
        <rect
          key={s.x}
          x={s.x}
          y="664"
          width={s.w}
          height="16"
          rx="3"
          fill={s.ad ? '#ffa51f' : '#a3a7b0'}
          fillOpacity={s.ad ? 0.9 : 0.35}
        />
      ))}
      <circle cx="1180" cy="672" r="9" fill="#f4f1ea" />
    </svg>
  )
}
