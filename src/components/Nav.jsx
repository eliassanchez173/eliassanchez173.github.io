import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'work', label: 'work' },
  { id: 'stack', label: 'stack' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[var(--color-bg)]/85 backdrop-blur-md border-b border-[var(--color-line)]'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="mono text-sm text-[var(--color-ink)] tracking-tight"
        >
          elias<span className="text-[var(--color-signal)]">.</span>sanchez
        </a>

        <ul className="hidden sm:flex items-center gap-7 mono text-[13px]">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`relative py-1 transition-colors ${
                  active === link.id
                    ? 'text-[var(--color-ink)]'
                    : 'text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]'
                }`}
              >
                {active === link.id && (
                  <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[var(--color-signal)]" />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://github.com/eliassanchez173"
          target="_blank"
          rel="noreferrer"
          className="mono text-[13px] text-[var(--color-ink-dim)] hover:text-[var(--color-signal)] transition-colors"
        >
          github ↗
        </a>
      </nav>
    </header>
  )
}
