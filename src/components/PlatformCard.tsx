import type { Platform } from '../data/platforms'
import { DeviceArt } from './art/DeviceArt'

export function PlatformCard({ platform }: { platform: Platform }) {
  const titleId = `platform-${platform.id}`
  return (
    <li className="flex shrink-0">
      <article
        data-nav-item
        aria-labelledby={titleId}
        className="tv-card flex w-[72vw] flex-col rounded-lg border border-line bg-surface p-5 sm:w-[clamp(15rem,21vw,26rem)] sm:p-6"
      >
        <DeviceArt device={platform.device} className="h-14 w-auto self-start text-fg-muted" />
        <p className="mt-6 font-mono text-[11px] leading-relaxed tracking-wider text-accent uppercase">
          {platform.kind}
        </p>
        <h3 id={titleId} className="mt-1 font-display text-3xl leading-none font-bold uppercase">
          {platform.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{platform.detail}</p>
      </article>
    </li>
  )
}
