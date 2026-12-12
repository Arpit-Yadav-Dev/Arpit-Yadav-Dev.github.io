import type { PlatformDevice } from '../../data/platforms'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Original line drawings of device types (no brand logos). */
export function DeviceArt({ device, className }: { device: PlatformDevice; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      {device === 'tv' && (
        <>
          <rect x="6" y="4" width="84" height="48" rx="4" {...stroke} />
          <path d="M38 52l-4 8h28l-4-8" {...stroke} />
          <path d="M44 22l10 6-10 6z" fill="var(--color-accent)" />
          <circle cx="82" cy="46" r="1.5" fill="var(--color-accent)" />
        </>
      )}
      {device === 'desktop' && (
        <>
          <rect x="4" y="4" width="58" height="38" rx="3" {...stroke} />
          <path d="M28 42v8h10v-8M22 52h22" {...stroke} />
          <rect
            x="46"
            y="24"
            width="44"
            height="28"
            rx="3"
            {...stroke}
            fill="var(--color-surface)"
          />
          <path d="M40 58h56l-4-6H44z" {...stroke} />
          <path d="M64 33l8 5-8 5z" fill="var(--color-accent)" />
        </>
      )}
      {device === 'browser' && (
        <>
          <rect x="6" y="6" width="84" height="52" rx="4" {...stroke} />
          <path d="M6 18h84" {...stroke} />
          <circle cx="14" cy="12" r="1.8" fill="var(--color-accent)" />
          <circle cx="21" cy="12" r="1.8" fill="currentColor" opacity="0.5" />
          <circle cx="28" cy="12" r="1.8" fill="currentColor" opacity="0.5" />
          <rect x="14" y="26" width="40" height="24" rx="2" {...stroke} />
          <path d="M31 33l7 5-7 5z" fill="var(--color-accent)" />
          <path d="M62 28h20M62 36h20M62 44h12" {...stroke} opacity="0.6" />
        </>
      )}
    </svg>
  )
}
