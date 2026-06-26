import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="px-6 py-28 sm:py-32">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <p className="mono text-[13px] text-[var(--color-signal)] mb-3">
            ./work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mb-4">
            Things I've shipped
          </h2>
          <p className="text-[var(--color-ink-dim)] max-w-xl mb-12 leading-relaxed">
            Two full-stack systems, end to end — from infrastructure and
            security to the interface on top of it.
          </p>
        </Reveal>

        <div className="space-y-5">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
