import { labs, labsIntro, type LabProject } from '../../data/labs'
import { labTint } from '../../lib/tints'
import { FocusZone } from '../../nav/FocusZone'
import { CompanionArt } from './CompanionArt'
import { PipelineDiagram } from './PipelineDiagram'

/**
 * Labs as a "beta channel" of pilot episodes: wide, dashed-outline panels that alternate
 * sides, unlike the poster cards of Featured work.
 */
export function Labs() {
  return (
    <section
      id="labs"
      aria-labelledby="labs-title"
      className="scroll-mt-topbar px-gutter py-16 sm:py-24"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2
          id="labs-title"
          className="font-display text-4xl font-extrabold tracking-wide uppercase sm:text-6xl"
        >
          Labs
        </h2>
        <BetaBadge />
      </div>
      <p className="mt-2 max-w-xl text-fg-muted">{labsIntro}</p>

      <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:gap-10">
        {labs.map((lab, i) => (
          <LabPanel key={lab.id} lab={lab} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function BetaBadge() {
  return (
    <span className="rounded-sm border border-accent px-2 py-0.5 text-xs font-bold tracking-wider text-accent uppercase">
      Beta channel
    </span>
  )
}

function StatusPill({ lab }: { lab: LabProject }) {
  const live = lab.status === 'live'
  return (
    <span className="flex items-center gap-2 text-sm">
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${live ? 'animate-pulse bg-live' : 'bg-fg-muted'}`}
      />
      <span className="font-semibold">{live ? 'Live' : 'Local only'}</span>
      <span className="text-fg-muted">· {lab.statusNote}</span>
    </span>
  )
}

function LabPanel({ lab, flip }: { lab: LabProject; flip: boolean }) {
  const titleId = `lab-${lab.id}`
  // A panel with no links is itself the D-pad stop, so every pilot can be reached.
  const panelFocusable = lab.links.length === 0

  const panel = (
    <article
      aria-labelledby={titleId}
      data-tint={labTint[lab.id]}
      {...(panelFocusable && { 'data-nav-item': true })}
      className="grid gap-8 rounded-xl border border-dashed border-line bg-surface/40 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12"
    >
      <div className={flip ? 'lg:order-2' : undefined}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-xs tracking-[0.2em] text-accent">{lab.code}</span>
          <span className="rounded-sm bg-accent/15 px-1.5 py-0.5 text-[11px] font-bold tracking-wider text-accent uppercase">
            Beta
          </span>
          <StatusPill lab={lab} />
        </div>

        <h3
          id={titleId}
          className="mt-3 font-display text-3xl leading-[0.95] font-extrabold uppercase sm:text-5xl"
        >
          {lab.title}
        </h3>
        <p className="mt-4 text-lg text-fg">{lab.pitch}</p>
        <p className="mt-3 text-fg-muted">{lab.problem}</p>

        <ul className="mt-6 flex flex-col gap-2 text-sm leading-relaxed">
          {lab.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm">
          <span className="font-semibold">Built with </span>
          <span className="text-fg-muted">{lab.tech.join(' · ')}</span>
        </p>
        {lab.builtWith && <p className="mt-2 text-sm text-fg-muted italic">{lab.builtWith}</p>}

        {lab.links.length > 0 && (
          <FocusZone className="mt-7 flex flex-wrap gap-3">
            {lab.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-nav-item
                className={`tv-card inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold ${
                  i === 0 ? 'bg-accent text-accent-ink' : 'bg-fg/12 text-fg hover:bg-fg/18'
                }`}
              >
                {link.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </FocusZone>
        )}
      </div>

      <div
        className={`flex items-center justify-center self-center rounded-lg border border-line bg-bg p-5 sm:p-8 ${
          flip ? 'lg:order-1' : ''
        }`}
      >
        {lab.visual === 'companion' ? (
          <CompanionArt className="w-full max-w-md" />
        ) : (
          <PipelineDiagram className="w-full" />
        )}
      </div>
    </article>
  )

  return panelFocusable ? <FocusZone>{panel}</FocusZone> : panel
}
