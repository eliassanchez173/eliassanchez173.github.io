export const PROJECTS = [
  {
    id: 'study-tutor',
    name: 'Study Tutor',
    tagline: 'AI study assistant with RAG-based Q&A over course material',
    description:
      'Ingests student PDFs and slide decks, then answers questions and generates and grades practice exam questions through a fully serverless LLM pipeline.',
    stack: ['Python', 'React', 'AWS Lambda', 'Bedrock', 'pgvector', 'SAM'],
    links: {
      github: 'https://github.com/eliassanchez173/study-tutor',
      live: 'https://d3dw3srzirbjm8.cloudfront.net/',
    },
    architecture: [
      'Serverless backend on Lambda + API Gateway, deployed with AWS SAM',
      'Bedrock (Llama 3.1 8B) for generation, Titan Embeddings V2 + pgvector on RDS for retrieval',
      'Private VPC endpoint for Lambda → Bedrock traffic, no public internet exposure',
      'OWASP LLM Top 10 controls: prompt-injection sanitization at ingestion, XML delimiter isolation, output validation before the response reaches the client',
      'Frontend on S3 + CloudFront; full infra defined as code',
    ],
    note: 'Migrated off a local Docker stack (Ollama + ChromaDB) to managed AWS services — traded local control for scale-to-zero cost and zero infra maintenance.',
  },
  {
    id: 'bible-tracker',
    name: 'Bible Reading Tracker',
    tagline: 'Full-stack reading tracker spanning 6 translations, 1,189 chapters',
    description:
      'A daily reading tracker with a built-in reader across six translations and all 66 books, with streaks and per-book progress visualized over time.',
    stack: ['React', 'Flask', 'PostgreSQL', 'JWT', 'Chart.js'],
    links: {
      github: 'https://github.com/eliassanchez173/bible-tracker-frontend',
      backend: 'https://github.com/eliassanchez173/bible-tracker-backend',
      live: 'https://bible-reader-ibrd.netlify.app/',
    },
    architecture: [
      'REST API in Python/Flask — 8 endpoints covering auth, reading logs, streaks, and per-book progress',
      'Backend proxy layer normalizing 3 external Bible APIs (ESV API, API.Bible, bible-api.com) into one chapter/book-code format',
      'JWT auth with Werkzeug password hashing, token expiration, and client-side session handling',
      'Progress visualized with Chart.js — completed vs. in-progress books as percentage bars',
      'Rate limiting on every endpoint, schema-based input validation with field whitelisting, secrets in environment variables',
    ],
  },
]
