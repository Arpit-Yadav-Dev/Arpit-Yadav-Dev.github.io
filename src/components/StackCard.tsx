import type { StackGroup } from '../data/stack'

export function StackCard({ group }: { group: StackGroup }) {
  const titleId = `stack-${group.id}`
  return (
    <li className="shrink-0">
      <article
        data-nav-item
        aria-labelledby={titleId}
        className="tv-card h-full w-[70vw] rounded-lg border border-line bg-surface p-5 sm:w-[clamp(15rem,22vw,26rem)]"
      >
        <h3 id={titleId} className="font-display text-2xl font-bold uppercase">
          {group.name}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded border border-line bg-surface-2 px-2 py-1 font-mono text-xs text-fg"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    </li>
  )
}
