import Layout from '../components/Layout.jsx';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
];

// Curated from github.com/mrinalxdev — descriptions trimmed from the repos.
const PROJECTS = [
  {
    name: 'tiny-llamacpp',
    description: 'An attempt to replicate llama.cpp’s inference engine from scratch, for CPU.',
    language: 'C++',
    href: 'https://github.com/mrinalxdev/tiny-llamacpp',
  },
  {
    name: 'shadowstream',
    description:
      'Change-data-capture with the outbox pattern — Postgres WAL, Redis Streams and gRPC.',
    language: 'Python',
    href: 'https://github.com/mrinalxdev/shadowstream',
  },
  {
    name: 'flink-autoscalar',
    description: 'My implementation of a Flink autoscaler, from scratch.',
    language: 'Python',
    href: 'https://github.com/mrinalxdev/flink-autoscalar',
  },
  {
    name: 'multi-tenant-kv-store',
    description: 'A key-value database built from scratch.',
    language: 'Go',
    href: 'https://github.com/mrinalxdev/multi-tenant-kv-store',
  },
  {
    name: 'semantic-code-search',
    description:
      'A local-first semantic code searching tool using local models, built from first principles.',
    language: 'C++',
    href: 'https://github.com/mrinalxdev/semantic-code-search',
  },
  {
    name: 'stiffer',
    description:
      'Pipelines as DAGs over NATS — each stage is a separate consumer with its own concurrency.',
    language: 'Go',
    href: 'https://github.com/mrinalxdev/stiffer',
  },
];

export default function Home() {
  return (
    <Layout sections={SECTIONS}>
      <section id="about" className="scroll-mt-24">
        
        <div className="mt-8 max-w-136 space-y-5 text-[1.075rem] leading-[1.75]">
          <p>Grew up in Varanasi, India. On the Internet since 2015 — which is my actual “home town”.</p>
          <p>
            Started building software because I was curious about how things worked. I work primarily on{' '}
            <a
              href="https://en.wikipedia.org/wiki/Software-defined_infrastructure"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              backend and infrastructure
            </a>
            .
          </p>
          <p>
            <strong>Currently building distributed systems and backend infrastructure.</strong> Working
            remotely with startups.
          </p>
        </div>
      </section>

      <section id="projects" className="mt-28 scroll-mt-24">
        <h2 className="mb-7 font-mono text-[0.8rem] font-medium tracking-[0.14em] text-muted uppercase">
          Projects
        </h2>
        <div className="border-t border-line">
          {PROJECTS.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative isolate block border-b border-line py-7 no-underline"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-md bg-accent/10 transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="text-[1.12rem] leading-snug font-medium">
                  {project.name}
                  <span className="ml-2 font-mono text-[0.8rem] font-normal text-muted transition-colors group-hover:text-accent">
                    ↗
                  </span>
                </span>
                <span className="font-mono text-[0.78rem] text-muted">{project.language}</span>
              </span>
              <span className="mt-2 block max-w-xl text-[0.98rem] leading-relaxed text-muted">
                {project.description}
              </span>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}
