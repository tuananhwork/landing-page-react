const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-stone-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <a
          href="#home"
          className="text-lg font-semibold tracking-[0.18em] text-white uppercase"
        >
          LaunchKit
        </a>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-3 text-sm font-medium text-stone-300 sm:justify-end sm:gap-6">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="transition hover:text-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300/60 focus:ring-offset-2 focus:ring-offset-stone-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
