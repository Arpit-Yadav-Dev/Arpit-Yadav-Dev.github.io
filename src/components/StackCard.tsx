import type { StackGroup } from '../data/stack'
import { pad2 } from '../lib/format'

export function StackCard({ group }: { group: StackGroup }) {
  const titleId = `stack-${group.id}`
  return (
    <li className="flex shrink-0">
      <article
        data-nav-item
        aria-labelledby={titleId}
        className="tv-card flex w-[72vw] flex-col rounded-lg border border-line bg-surface p-5 sm:w-[clamp(16rem,22vw,27rem)] sm:p-6"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h3 id={titleId} className="font-display text-2xl leading-none font-bold uppercase">
            {group.name}
          </h3>
          <span className="font-mono text-xs text-fg-muted">
            <span aria-hidden="true">{pad2(group.items.length)}</span>
            <span className="sr-only">{group.items.length} tools</span>
          </span>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    </li>
  )
}
