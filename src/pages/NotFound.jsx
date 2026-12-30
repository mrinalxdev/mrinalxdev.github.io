import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

const STAGES = [
  { label: 'Research', state: 'done' },
  { label: 'Outline', state: 'done' },
  { label: 'Draft', state: 'current' },
  { label: 'Edit', state: 'todo' },
];

export default function NotFound() {
  return (
    <Layout>
      <div className="meta mb-5 font-mono text-[0.8rem] text-muted">404 · Not published yet</div>
      <h1 className="text-[clamp(1.85rem,4vw,2.4rem)] leading-[1.15] font-medium">
        I’m still writing this one.
      </h1>
      <p className="mt-6 max-w-[36rem] text-[1.08rem] leading-relaxed text-muted italic">
        The article you’re looking for isn’t out yet. It’s somewhere between a rough draft and a
        final edit.
      </p>

      <section className="mt-16 max-w-[38rem]">
        <h2 className="text-[1.35rem] font-medium">Reinforce from first principles</h2>
        <p className="mt-2 leading-relaxed text-muted">
          A small deep dive into my recent project which I built and showcased.
        </p>
        <ol aria-label="Writing progress" className="mt-7 grid grid-cols-4 gap-2">
          {STAGES.map((s) => (
            <li
              key={s.label}
              aria-current={s.state === 'current' ? 'step' : undefined}
              className={`border-t-2 pt-3 font-mono text-[0.74rem] ${
                s.state === 'done'
                  ? 'border-accent text-muted'
                  : s.state === 'current'
                    ? 'border-accent/50 text-ink'
                    : 'border-line text-muted'
              }`}
            >
              {s.label}
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-24 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-7 text-[0.95rem] text-muted">
        <Link to="/" className="no-underline transition-colors hover:text-accent">
          ← Back home
        </Link>
        <a
          href="https://github.com/mrinalxdev?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="no-underline transition-colors hover:text-accent"
        >
          What else I’m working on
        </a>
      </footer>
    </Layout>
  );
}
