import { motion } from 'framer-motion'

const METRICS = [
  { label: 'services deployed', value: '2' },
  { label: 'cloud', value: 'AWS-native' },
  { label: 'focus', value: 'RAG + serverless' },
  { label: 'status', value: 'building', live: true },
]

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
    >
      <NetworkBackground />

      <div className="relative max-w-5xl mx-auto w-full pt-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mono text-[13px] text-[var(--color-signal)] mb-5 flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-ok)] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-ok)]" />
          </span>
          available for internships &amp; new-grad roles
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="text-[13vw] sm:text-6xl md:text-7xl font-[800] leading-[1.02] tracking-tight text-[var(--color-ink)]"
        >
          Elias Sanchez
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-5 max-w-xl text-lg text-[var(--color-ink-dim)] leading-relaxed"
        >
          CS student at Rutgers who builds backend systems first and makes
          them look easy after.{' '}
          <span className="text-[var(--color-ink)]">
            Serverless AI pipelines, secure-by-default APIs, infrastructure as
            code.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <a
            href="#work"
            className="px-5 py-2.5 bg-[var(--color-signal)] text-[#0b0e11] text-sm font-semibold rounded-sm hover:brightness-110 transition"
          >
            View the work
          </a>
          <a
            href="mailto:eliasrsanchez173@gmail.com"
            className="px-5 py-2.5 border border-[var(--color-line)] text-[var(--color-ink)] text-sm font-medium rounded-sm hover:border-[var(--color-signal)] hover:text-[var(--color-signal)] transition"
          >
            Get in touch
          </a>
        </motion.div>

        {/* Signature element: system status strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-16 border border-[var(--color-line)] rounded-sm bg-[var(--color-bg-raised)]/60 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--color-line)]">
            <span className="mono text-[11px] text-[var(--color-ink-faint)] tracking-wider uppercase">
              system status
            </span>
            <span className="mono text-[11px] text-[var(--color-ok)]">
              ● all systems operational
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[var(--color-line)]">
            {METRICS.map((m) => (
              <div key={m.label} className="px-4 py-3.5">
                <div className="mono text-[15px] text-[var(--color-ink)]">
                  {m.value}
                </div>
                <div className="mono text-[11px] text-[var(--color-ink-faint)] mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function NetworkBackground() {
  // A handful of nodes connected by faint lines that drift slowly —
  // a quiet nod to the distributed/serverless systems this person builds.
  const nodes = [
    { x: 12, y: 18 },
    { x: 32, y: 8 },
    { x: 58, y: 22 },
    { x: 78, y: 10 },
    { x: 90, y: 30 },
    { x: 70, y: 42 },
    { x: 45, y: 38 },
    { x: 20, y: 46 },
  ]
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 6], [2, 5],
  ]

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 grain opacity-40" />
      <svg
        viewBox="0 0 100 50"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.35]"
      >
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="var(--color-signal)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 + i * 0.06, ease: 'easeOut' }}
          />
        ))}
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="0.6"
            fill="var(--color-signal)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 + i * 0.05 }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]" />
    </div>
  )
}
