import type { Platform } from '../data/platforms'

export function PlatformCard({ platform }: { platform: Platform }) {
  const titleId = `platform-${platform.id}`
  return (
    <li className="shrink-0">
      <article
        data-nav-item
        aria-labelledby={titleId}
        className="tv-card flex h-full w-[70vw] flex-col justify-between rounded-lg border border-line bg-surface p-5 sm:w-[clamp(14rem,20vw,24rem)]"
      >
        <p className="font-mono text-xs tracking-wider text-accent uppercase">{platform.kind}</p>
        <div className="mt-8">
          <h3 id={titleId} className="font-display text-3xl font-bold uppercase">
            {platform.name}
          </h3>
          <p className="mt-1 text-sm text-fg-muted">{platform.detail}</p>
        </div>
      </article>
    </li>
  )
}
