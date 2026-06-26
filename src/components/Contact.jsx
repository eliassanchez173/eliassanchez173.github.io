import Reveal from './Reveal'

const CHANNELS = [
  {
    label: 'email',
    value: 'eliasrsanchez173@gmail.com',
    href: 'mailto:eliasrsanchez173@gmail.com',
  },
  {
    label: 'github',
    value: 'github.com/eliassanchez173',
    href: 'https://github.com/eliassanchez173',
  },
  {
    label: 'linkedin',
    value: 'linkedin.com/in/elias-r-sanchez',
    href: 'https://linkedin.com/in/elias-r-sanchez',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-28 sm:py-32">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="mono text-[13px] text-[var(--color-signal)] mb-3">
            ./contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mb-4">
            Let's talk
          </h2>
          <p className="text-[var(--color-ink-dim)] max-w-md mx-auto mb-12 leading-relaxed">
            Open to internships and new-grad roles. The fastest way to reach
            me is email.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="inline-flex flex-col gap-3 text-left">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.label === 'email' ? undefined : '_blank'}
                rel={c.label === 'email' ? undefined : 'noreferrer'}
                className="group flex items-center gap-4 px-5 py-3 border border-[var(--color-line)] rounded-sm hover:border-[var(--color-signal-dim)] transition-colors"
              >
                <span className="mono text-[12px] text-[var(--color-ink-faint)] w-16">
                  {c.label}
                </span>
                <span className="text-[var(--color-ink)] group-hover:text-[var(--color-signal)] transition-colors text-sm">
                  {c.value}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-[var(--color-line)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="mono text-[12px] text-[var(--color-ink-faint)]">
          © {new Date().getFullYear()} Elias Sanchez
        </p>
        <p className="mono text-[12px] text-[var(--color-ink-faint)]">
          built with react + tailwind
        </p>
      </div>
    </footer>
  )
}
