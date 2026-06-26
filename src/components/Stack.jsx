import Reveal from './Reveal'

const GROUPS = [
  {
    key: 'languages',
    items: ['Java', 'Python', 'C', 'R', 'JavaScript', 'HTML/CSS'],
  },
  {
    key: 'frameworks',
    items: ['React', 'Flask', 'LangChain', 'Chart.js'],
  },
  {
    key: 'data',
    items: ['PostgreSQL', 'pgvector', 'SQLite', 'ChromaDB', 'SQL'],
  },
  {
    key: 'infra',
    items: ['AWS SAM', 'Bedrock', 'Lambda', 'CloudFront', 'Docker', 'ECR', 'Git'],
  },
  {
    key: 'concepts',
    items: [
      'RAG',
      'Vector Embeddings',
      'REST APIs',
      'JWT Auth',
      'IaC',
      'Serverless',
      'Prompt-Injection Security',
      'MCP',
    ],
  },
]

export default function Stack() {
  return (
    <section id="stack" className="px-6 py-28 sm:py-32 border-y border-[var(--color-line)] bg-[var(--color-bg-raised)]/30">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <p className="mono text-[13px] text-[var(--color-signal)] mb-3">
            ./stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mb-10">
            What I build with
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="border border-[var(--color-line)] rounded-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--color-line)] bg-[var(--color-bg)]/50">
              <span className="mono text-[12px] text-[var(--color-ink-faint)]">
                stack.manifest
              </span>
              <span className="mono text-[11px] text-[var(--color-ink-faint)]">
                {GROUPS.reduce((n, g) => n + g.items.length, 0)} entries
              </span>
            </div>
            <div className="divide-y divide-[var(--color-line)]">
              {GROUPS.map((group) => (
                <div
                  key={group.key}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-6 px-5 py-4"
                >
                  <span className="mono text-[12px] text-[var(--color-ink-faint)] sm:w-32 shrink-0 pt-0.5">
                    {group.key}:
                  </span>
                  <div className="flex flex-wrap gap-x-2 gap-y-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-[13.5px] text-[var(--color-ink)]"
                      >
                        {item}
                        <span className="text-[var(--color-ink-faint)]">,</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
