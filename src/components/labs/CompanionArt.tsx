/**
 * Original illustration for the Companion pilot: a little droplet character walks onto a
 * screen, asks its question and walks off again. Decorative; the panel text says it all.
 */
export function CompanionArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="companion-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e2127" />
          <stop offset="1" stopColor="#121418" />
        </linearGradient>
      </defs>

      {/* Desktop with a menu bar and the tray icon's countdown */}
      <rect
        x="12"
        y="12"
        width="296"
        height="176"
        rx="10"
        fill="url(#companion-screen)"
        stroke="#2a2e36"
      />
      <rect x="12" y="12" width="296" height="16" rx="8" fill="#2a2e36" />
      <circle cx="268" cy="20" r="3.5" fill="#2fc4b2" />
      <rect x="276" y="17.5" width="22" height="5" rx="2.5" fill="#a3a7b0" opacity=".6" />
      {/* Faint "work" windows */}
      <rect x="30" y="44" width="150" height="88" rx="6" fill="#14161a" stroke="#2a2e36" />
      <rect x="42" y="58" width="90" height="6" rx="3" fill="#2a2e36" />
      <rect x="42" y="72" width="120" height="6" rx="3" fill="#2a2e36" />
      <rect x="42" y="86" width="70" height="6" rx="3" fill="#2a2e36" />

      <g className="companion-walker">
        {/* Speech bubble with yes / later pills */}
        <g className="companion-bubble">
          <rect x="150" y="70" width="104" height="52" rx="12" fill="#f4f1ea" />
          <path d="M226 122l8 10 2-10z" fill="#f4f1ea" />
          <text
            x="202"
            y="91"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#14161a"
            fontFamily="var(--font-sans)"
          >
            Water break?
          </text>
          <rect x="160" y="100" width="40" height="14" rx="7" fill="#ffa51f" />
          <text
            x="180"
            y="110.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#1a1000"
            fontFamily="var(--font-sans)"
          >
            Yes
          </text>
          <rect
            x="206"
            y="100"
            width="40"
            height="14"
            rx="7"
            fill="none"
            stroke="#14161a"
            strokeOpacity=".35"
          />
          <text
            x="226"
            y="110.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            fill="#14161a"
            fontFamily="var(--font-sans)"
          >
            Later
          </text>
        </g>

        {/* The droplet */}
        <g className="companion-bob" transform="translate(262 150)">
          <ellipse cx="0" cy="34" rx="16" ry="3" fill="#000" opacity=".35" />
          <path d="M0-30C10-14 19-4 19 9A19 19 0 0 1-19 9C-19-4-10-14 0-30Z" fill="#7cc4ff" />
          <path
            d="M-9-6c-3 4-5 8-5 13"
            stroke="#fff"
            strokeOpacity=".6"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="-6" cy="6" r="2.4" fill="#14161a" />
          <circle cx="7" cy="6" r="2.4" fill="#14161a" />
          <path
            d="M-4 14q4 4 8 0"
            stroke="#14161a"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="-10" y="27" width="7" height="5" rx="2.5" fill="#5aa9ea" />
          <rect x="3" y="27" width="7" height="5" rx="2.5" fill="#5aa9ea" />
        </g>
      </g>
    </svg>
  )
}
