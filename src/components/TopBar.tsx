import { site } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'
import { FocusZone } from '../nav/FocusZone'

export function TopBar({ onOpenRemote }: { onOpenRemote: () => void }) {
  const scrolled = useScrolled()

  return (
    <header
      data-nav-fixed
      className={`fixed inset-x-0 top-0 z-40 h-topbar transition-[background-color,border-color] duration-300 ${
        scrolled
          ? 'border-b border-line/70 bg-bg/90 backdrop-blur-md'
          : 'border-b border-transparent bg-linear-to-b from-bg/80 to-transparent'
      }`}
    >
      <FocusZone
        as="nav"
        label="Primary"
        className="rail flex h-full items-center gap-0.5 overflow-x-auto px-4 text-sm sm:gap-1 sm:px-gutter"
      >
        <a
          href="#top"
          data-nav-item
          aria-label={`${site.brand}+ home`}
          className="mr-1 shrink-0 rounded-md px-1.5 py-1 font-display text-xl font-extrabold tracking-wide sm:mr-6 sm:text-2xl"
        >
          {site.brand}
          <span className="text-accent">+</span>
        </a>
        {site.sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            data-nav-item
            className="shrink-0 rounded-md px-1.5 py-1.5 text-fg-muted transition-colors hover:text-fg focus:text-fg sm:px-3"
          >
            {section.label}
          </a>
        ))}
        <button
          type="button"
          data-nav-item
          onClick={onOpenRemote}
          aria-keyshortcuts="?"
          className="ml-auto hidden shrink-0 items-center gap-2 rounded-md px-2.5 py-1.5 text-fg-muted transition-colors hover:text-fg focus:text-fg [@media(hover:hover)_and_(pointer:fine)]:inline-flex"
        >
          Remote
          <kbd className="rounded border border-line px-1.5 font-mono text-[11px]">?</kbd>
        </button>
      </FocusZone>
    </header>
  )
}
