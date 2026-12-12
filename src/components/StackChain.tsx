import type { CSSProperties } from 'react'
import { chainSupport, signalChain } from '../data/stack'
import { defaultTint } from '../lib/tints'
import { FocusZone } from '../nav/FocusZone'

/**
 * Tech stack as a signal chain: screen → player → CDN → API → queue → database, joined by
 * a line that an amber pulse runs along. Left to right on wide screens, top to bottom on
 * narrow ones. Related tech sits in small rows under the stage it belongs to.
 */
export function StackChain() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      data-tint={defaultTint}
      className="scroll-mt-topbar border-y border-line/60 bg-surface/40 px-gutter py-16 sm:py-24"
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="stack-title"
          className="font-display text-4xl font-extrabold tracking-wide uppercase sm:text-6xl"
        >
          Tech stack
        </h2>
        <p className="max-w-md text-fg-muted lg:text-right">
          The path a stream takes, from the screen to the database.
        </p>
      </div>

      <FocusZone
        as="ol"
        kind="grid"
        label="Signal chain"
        className="mt-12 grid lg:mt-16 lg:grid-cols-6"
      >
        {signalChain.map((node, i) => {
          const titleId = `chain-${node.id}`
          const last = i === signalChain.length - 1
          return (
            <li
              key={node.id}
              className="chain-node relative flex flex-col pb-8 pl-9 lg:pt-9 lg:pr-8 lg:pb-0 lg:pl-0"
              style={{ '--i': i } as CSSProperties}
            >
              <span aria-hidden="true" className="chain-dot" />
              {!last && <span aria-hidden="true" className="chain-seg" />}
              <article
                data-nav-item
                aria-labelledby={titleId}
                className="tv-card -m-3 flex-1 rounded-lg p-3 hover:bg-surface-2/60 focus:bg-surface-2/60"
              >
                <p className="text-sm text-fg-muted">{node.role}</p>
                <h3
                  id={titleId}
                  className="mt-1 font-display text-2xl leading-[0.95] font-bold uppercase xl:text-3xl"
                >
                  {node.name}
                </h3>
                {node.tools.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {node.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-sm bg-fg/[0.06] px-2 py-0.5 text-xs text-fg-muted"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          )
        })}
      </FocusZone>

      <dl className="mt-10 flex flex-col gap-3 border-t border-line/60 pt-6 text-sm lg:mt-14 lg:flex-row lg:gap-12">
        {chainSupport.map((group) => (
          <div key={group.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <dt className="font-semibold text-fg">{group.label}</dt>
            <dd className="text-fg-muted">{group.tools.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
