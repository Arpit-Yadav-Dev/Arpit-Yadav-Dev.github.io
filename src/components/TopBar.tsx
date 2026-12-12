import { site } from '../data/site'
import { FocusZone } from '../nav/FocusZone'

export function TopBar() {
  return (
    <header
      data-nav-fixed
      className="fixed inset-x-0 top-0 z-40 h-topbar bg-linear-to-b from-bg/95 to-bg/0"
    >
      <FocusZone
        as="nav"
        label="Primary"
        className="flex h-full items-center gap-1 px-gutter text-sm"
      >
        <a
          href="#top"
          data-nav-item
          className="mr-4 rounded-md px-2 py-1 font-display text-2xl font-extrabold tracking-wide"
        >
          {site.brand}
          <span className="text-accent">+</span>
        </a>
        {site.sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            data-nav-item
            className="hidden rounded-md px-3 py-1.5 text-fg-muted transition-colors hover:text-fg focus:text-fg sm:block"
          >
            {section.label}
          </a>
        ))}
      </FocusZone>
    </header>
  )
}
