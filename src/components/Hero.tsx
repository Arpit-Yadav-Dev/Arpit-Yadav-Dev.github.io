import { profile } from '../data/profile'
import { site } from '../data/site'
import { defaultTint } from '../lib/tints'
import { FocusZone } from '../nav/FocusZone'
import { MiniPlayer } from './player/MiniPlayer'

/** "Featured title" banner, like the top of a streaming app's home screen. */
export function Hero() {
  const [badge, ...meta] = profile.meta

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-tint={defaultTint}
      className="relative isolate grid min-h-[92svh] items-end gap-12 overflow-hidden px-gutter pt-[calc(var(--spacing-topbar)+3rem)] pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:gap-16"
    >
      {/* Warm glow behind the player, fading into the page. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_75%_45%,rgb(255_165_31/0.10),transparent_70%)]"
      />

      {profile.headshot && (
        <img
          src={profile.headshot.src}
          alt={profile.headshot.alt}
          width={640}
          height={800}
          fetchPriority="high"
          className="absolute right-[6vw] bottom-0 -z-10 hidden h-[78%] w-auto object-cover [mask-image:linear-gradient(to_top,transparent,black_30%)] md:block"
        />
      )}

      <div className="max-w-3xl">
        <p className="flex items-baseline gap-1.5 font-display text-lg font-bold tracking-wide uppercase">
          <span className="font-extrabold">
            {site.brand}
            <span className="text-accent">+</span>
          </span>
          <span className="text-fg-muted">Original</span>
        </p>

        <h1
          id="hero-title"
          className="mt-2 font-display text-[clamp(4rem,14vw,13rem)] leading-[0.82] font-extrabold tracking-[-0.01em] uppercase"
        >
          {profile.name}
        </h1>

        <p className="mt-5 text-lg font-medium text-fg sm:text-2xl">{profile.subtitle}</p>

        <ul
          aria-label="Details"
          className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-fg-muted"
        >
          <li className="rounded-sm border border-fg-muted/60 px-1.5 py-px text-xs text-fg">
            {badge}
          </li>
          {meta.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span aria-hidden="true" className="text-accent">
                ·
              </span>
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-base text-fg-muted sm:text-lg">{profile.tagline}</p>

        <FocusZone className="mt-9 flex flex-wrap gap-3">
          <a
            href="#work"
            data-nav-item
            className="tv-card inline-flex items-center gap-2.5 rounded-md bg-accent px-7 py-3.5 text-base font-semibold text-accent-ink"
          >
            <svg viewBox="0 0 12 14" className="size-3.5 fill-current" aria-hidden="true">
              <path d="M0 0l12 7-12 7z" />
            </svg>
            View my work
          </a>
          <a
            href={profile.resumeUrl}
            download
            data-nav-item
            className="tv-card inline-flex items-center gap-2.5 rounded-md bg-fg/12 px-7 py-3.5 text-base font-semibold text-fg backdrop-blur-sm hover:bg-fg/18"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-4 fill-none stroke-current stroke-2"
              aria-hidden="true"
            >
              <path d="M8 1v10m-4-4 4 4 4-4M2 14h12" />
            </svg>
            Download resume
          </a>
        </FocusZone>
      </div>

      <MiniPlayer />
    </section>
  )
}
