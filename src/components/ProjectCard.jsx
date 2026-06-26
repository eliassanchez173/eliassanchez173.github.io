import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const num = String(index + 1).padStart(2, '0')

  return (
    <div className="border border-[var(--color-line)] rounded-sm bg-[var(--color-bg-raised)]/40 hover:border-[var(--color-signal-dim)] transition-colors duration-300">
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="mono text-[12px] text-[var(--color-ink-faint)]">
                {num}
              </span>
              <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                {project.name}
              </h3>
            </div>
            <p className="mono text-[13px] text-[var(--color-signal)] mb-3">
              {project.tagline}
            </p>
          </div>
        </div>

        <p className="text-[var(--color-ink-dim)] leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="mono text-[11px] px-2 py-1 rounded-sm border border-[var(--color-line)] text-[var(--color-ink-dim)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex gap-5 mono text-[13px]">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-ink)] hover:text-[var(--color-signal)] transition-colors"
              >
                live demo ↗
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-ink-dim)] hover:text-[var(--color-signal)] transition-colors"
              >
                source ↗
              </a>
            )}
            {project.links.backend && (
              <a
                href={project.links.backend}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-ink-dim)] hover:text-[var(--color-signal)] transition-colors"
              >
                backend ↗
              </a>
            )}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="mono text-[12px] text-[var(--color-ink-faint)] hover:text-[var(--color-ink)] transition-colors flex items-center gap-1.5"
            aria-expanded={open}
          >
            {open ? 'hide architecture' : 'view architecture'}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
            >
              ▾
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--color-line)] px-6 sm:px-7 py-5 bg-[var(--color-bg)]/40">
              <ul className="space-y-2.5">
                {project.architecture.map((line, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="mono text-[var(--color-signal)] shrink-0">
                      →
                    </span>
                    <span className="text-[var(--color-ink-dim)] leading-relaxed">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
              {project.note && (
                <p className="mt-4 pt-4 border-t border-[var(--color-line-soft)] text-[13px] text-[var(--color-ink-faint)] italic leading-relaxed">
                  {project.note}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
