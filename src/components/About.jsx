import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="px-6 py-28 sm:py-32">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <p className="mono text-[13px] text-[var(--color-signal)] mb-3">
            ./about
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mb-8">
            A bit about me
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-[1fr_auto] gap-10 sm:gap-16">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-[var(--color-ink-dim)] leading-relaxed">
              <p>
                I'm a Computer Science student at Rutgers University,
                graduating December 2027. Most of what I build starts on the
                backend — I like understanding how a system actually works
                before I worry about how it looks.
              </p>
              <p>
                That's shown up as a serverless RAG pipeline on AWS with
                proper VPC isolation and OWASP-grade prompt-injection
                defenses, and a full-stack reading tracker with its own
                authentication and a backend layer that normalizes three
                different external APIs into one consistent format.
              </p>
              <p>
                I'm drawn to the parts of engineering that don't show up in a
                demo — security, infrastructure, the decisions that make a
                system reliable instead of just functional.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-[var(--color-line)] rounded-sm p-5 bg-[var(--color-bg-raised)]/40 sm:w-56">
              <p className="mono text-[11px] text-[var(--color-ink-faint)] uppercase tracking-wider mb-3">
                education
              </p>
              <p className="text-[var(--color-ink)] font-medium text-[15px]">
                Rutgers University
              </p>
              <p className="text-[var(--color-ink-dim)] text-sm mt-1">
                B.S. Computer Science
              </p>
              <p className="mono text-[12px] text-[var(--color-ink-faint)] mt-3">
                New Brunswick, NJ
              </p>
              <p className="mono text-[12px] text-[var(--color-ink-faint)]">
                Expected Dec 2027
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
