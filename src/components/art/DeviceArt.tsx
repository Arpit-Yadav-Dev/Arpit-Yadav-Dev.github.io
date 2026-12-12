import type { DeviceId } from '../../data/platforms'

/** Small original line icons for device types (no brand logos), drawn for ~14–24px. */
export function DeviceArt({ device, className }: { device: DeviceId; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {device === 'tv' && (
        <>
          <rect x="1.5" y="1" width="21" height="11.5" rx="1.5" />
          <path d="M9 15h6M12 12.5V15" />
        </>
      )}
      {device === 'desktop' && (
        <>
          <rect x="4" y="1" width="16" height="10.5" rx="1.2" />
          <path d="M1.5 14.5h21l-1.5-3H3z" />
        </>
      )}
      {device === 'web' && (
        <>
          <rect x="1.5" y="1" width="21" height="14" rx="1.5" />
          <path d="M1.5 5h21" />
          <path d="M4.2 3h.01M6.4 3h.01" strokeWidth="2" />
        </>
      )}
    </svg>
  )
}
