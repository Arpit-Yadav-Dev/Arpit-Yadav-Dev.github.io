import type { ReactNode } from 'react'
import type { ProjectArt as ArtKey } from '../../data/projects'

const C = {
  bg: '#14161a',
  bg2: '#1e2127',
  line: '#2a2e36',
  fg: '#f4f1ea',
  muted: '#a3a7b0',
  accent: '#ffa51f',
}
const MONO = 'JetBrains Mono, monospace'

/** Several tenants side by side, walled off from each other, on one shared database. */
function Tenants() {
  const xs = [40, 122, 204]
  return (
    <>
      {xs.map((x, i) => (
        <g key={x}>
          <line x1={x + 38} y1="128" x2={x + 38} y2="138" stroke={C.line} strokeWidth="2" />
          <rect
            x={x}
            y="34"
            width="76"
            height="94"
            rx="6"
            fill={C.bg2}
            stroke={i === 0 ? C.accent : C.line}
            strokeWidth="1.5"
          />
          <rect
            x={x + 8}
            y="42"
            width="60"
            height="10"
            rx="2"
            fill={i === 0 ? C.accent : C.muted}
            opacity={i === 0 ? 0.9 : 0.35}
          />
          {[60, 72, 84].map((y, j) => (
            <rect
              key={y}
              x={x + 8}
              y={y}
              width={j === 2 ? 36 : 60}
              height="5"
              rx="2"
              fill={C.muted}
              opacity="0.3"
            />
          ))}
          <rect x={x + 8} y="98" width="24" height="20" rx="3" fill={C.muted} opacity="0.18" />
          <rect x={x + 36} y="98" width="32" height="20" rx="3" fill={C.muted} opacity="0.18" />
          <text
            x={x + 8}
            y="30"
            fill={i === 0 ? C.accent : C.muted}
            fontFamily={MONO}
            fontSize="7"
            letterSpacing="1"
          >
            T{i + 1}
          </text>
        </g>
      ))}
      {[119, 201].map((x) => (
        <line
          key={x}
          x1={x}
          y1="28"
          x2={x}
          y2="132"
          stroke={C.accent}
          strokeWidth="1.5"
          strokeDasharray="3 4"
          opacity="0.8"
        />
      ))}
      <rect x="40" y="138" width="240" height="16" rx="3" fill={C.line} />
      <text x="48" y="149" fill={C.muted} fontFamily={MONO} fontSize="7" letterSpacing="1.5">
        SHARED DATABASE
      </text>
    </>
  )
}

/** A playback timeline with an amber ad pod and the playhead entering it. */
function AdPod() {
  const pod = [138, 162, 186]
  return (
    <>
      <rect x="40" y="36" width="240" height="56" rx="6" fill={C.bg2} stroke={C.line} />
      <path d="M152 52 l18 12 l-18 12 z" fill={C.muted} opacity="0.5" />
      <text x="50" y="50" fill={C.accent} fontFamily={MONO} fontSize="7" letterSpacing="1">
        AD 1 OF 3
      </text>
      <rect
        x="226"
        y="72"
        width="44"
        height="12"
        rx="2"
        fill="none"
        stroke={C.muted}
        opacity="0.6"
      />
      <text x="232" y="81" fill={C.muted} fontFamily={MONO} fontSize="6.5">
        SKIP ›
      </text>

      <line x1="40" y1="120" x2="280" y2="120" stroke={C.line} strokeWidth="2" />
      <rect x="40" y="114" width="94" height="12" rx="2" fill={C.muted} opacity="0.35" />
      {pod.map((x, i) => (
        <rect
          key={x}
          x={x}
          y="112"
          width="20"
          height="16"
          rx="2"
          fill={C.accent}
          opacity={1 - i * 0.2}
        />
      ))}
      <rect x="212" y="114" width="68" height="12" rx="2" fill={C.muted} opacity="0.35" />
      <line x1="138" y1="104" x2="138" y2="136" stroke={C.fg} strokeWidth="2" />
      <circle cx="138" cy="104" r="4" fill={C.fg} />

      <text x="138" y="150" fill={C.muted} fontFamily={MONO} fontSize="7" letterSpacing="1">
        POD · VAST 4.0
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={252 + i * 10} cy="147" r="3" fill={i < 2 ? C.accent : C.line} />
      ))}
    </>
  )
}

/** A TV and a laptop sharing one protected stream. */
function Screens() {
  return (
    <>
      <rect
        x="44"
        y="30"
        width="170"
        height="100"
        rx="6"
        fill={C.bg2}
        stroke={C.fg}
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <path
        d="M118 130 l-10 14 h42 l-10 -14"
        fill="none"
        stroke={C.fg}
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      <rect x="54" y="40" width="150" height="80" rx="3" fill={C.accent} opacity="0.08" />

      <rect
        x="172"
        y="84"
        width="104"
        height="64"
        rx="4"
        fill={C.bg}
        stroke={C.fg}
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <rect x="180" y="92" width="88" height="48" rx="2" fill={C.accent} opacity="0.08" />
      <path d="M160 148 h128 l-8 8 h-112 z" fill={C.line} />

      {/* DRM lock */}
      <circle cx="129" cy="80" r="20" fill={C.bg} stroke={C.accent} strokeWidth="1.5" />
      <rect x="120" y="78" width="18" height="13" rx="2" fill={C.accent} />
      <path d="M123 78 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke={C.accent} strokeWidth="2" />
      <path d="M210 112 l12 8 l-12 8 z" fill={C.accent} />
      <text x="54" y="24" fill={C.muted} fontFamily={MONO} fontSize="7" letterSpacing="1">
        TV · DESKTOP
      </text>
    </>
  )
}

/** A layout canvas split into zones, with the playlist queued underneath. */
function Signage() {
  return (
    <>
      <rect
        x="60"
        y="24"
        width="200"
        height="112"
        rx="6"
        fill={C.bg2}
        stroke={C.fg}
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <rect x="68" y="32" width="116" height="96" rx="3" fill={C.accent} opacity="0.16" />
      <path d="M118 68 l16 11 l-16 11 z" fill={C.accent} />
      <rect x="190" y="32" width="62" height="56" rx="3" fill={C.muted} opacity="0.18" />
      <path d="M196 82 l16 -20 l12 12 l8 -8 l14 16 z" fill={C.muted} opacity="0.5" />
      <circle cx="238" cy="44" r="5" fill={C.muted} opacity="0.5" />
      <rect x="190" y="94" width="62" height="34" rx="3" fill={C.muted} opacity="0.1" />
      {[102, 110, 118].map((y, i) => (
        <rect
          key={y}
          x="196"
          y={y}
          width={i === 2 ? 30 : 48}
          height="4"
          rx="2"
          fill={C.muted}
          opacity="0.4"
        />
      ))}
      {/* Selection handles: it's an editor */}
      {[
        [68, 32],
        [184, 32],
        [68, 128],
        [184, 128],
      ].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 3}
          y={y - 3}
          width="6"
          height="6"
          fill={C.bg}
          stroke={C.accent}
          strokeWidth="1.2"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={84 + i * 32}
          y="146"
          width="26"
          height="15"
          rx="2"
          fill={i === 0 ? C.accent : C.line}
          opacity={i === 0 ? 0.9 : 1}
        />
      ))}
    </>
  )
}

/** A route across a street grid, ending inside a dashed geofence. */
function Route() {
  return (
    <>
      <g stroke={C.line} strokeWidth="1">
        {[40, 80, 120, 160, 200, 240, 280].map((x) => (
          <line key={`v${x}`} x1={x} y1="16" x2={x} y2="164" />
        ))}
        {[30, 70, 110, 150].map((y) => (
          <line key={`h${y}`} x1="24" y1={y} x2="296" y2={y} />
        ))}
      </g>
      <path
        d="M48 142 L48 110 L120 110 L120 70 L200 70 L200 52 L232 52"
        fill="none"
        stroke={C.accent}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="142" r="5" fill={C.bg} stroke={C.accent} strokeWidth="2" />
      <circle
        cx="236"
        cy="56"
        r="34"
        fill={C.accent}
        fillOpacity="0.08"
        stroke={C.accent}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d="M236 34 a10 10 0 0 1 10 10 c0 8 -10 18 -10 18 c0 0 -10 -10 -10 -18 a10 10 0 0 1 10 -10z"
        fill={C.fg}
      />
      <circle cx="236" cy="44" r="3.5" fill={C.bg} />
      <rect x="112" y="102" width="16" height="10" rx="2" fill={C.fg} />
      <text x="190" y="104" fill={C.accent} fontFamily={MONO} fontSize="7" letterSpacing="1">
        GEOFENCE
      </text>
    </>
  )
}

const ART: Record<ArtKey, () => ReactNode> = {
  tenants: Tenants,
  'ad-pod': AdPod,
  screens: Screens,
  signage: Signage,
  route: Route,
}

/** Original 16:9 key art for a project (no screenshots of real products). */
export function ProjectArt({ art, className }: { art: ArtKey; className?: string }) {
  const Art = ART[art]
  return (
    <svg
      className={className}
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`glow-${art}`} cx="0.7" cy="0.2" r="0.9">
          <stop offset="0" stopColor={C.accent} stopOpacity="0.16" />
          <stop offset="1" stopColor={C.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={C.bg} />
      <rect width="320" height="180" fill={`url(#glow-${art})`} />
      <Art />
    </svg>
  )
}
