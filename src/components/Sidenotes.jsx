import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

function NoteBody({ note }) {
  return (
    <div className="text-[0.88rem] leading-relaxed text-muted [&_p]:m-0 [&_p+p]:mt-2 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-ink">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
        {note.text}
      </ReactMarkdown>
    </div>
  );
}

function noteClasses(active) {
  return `border-l-[3px] pl-4 transition-colors duration-300 ${
    active ? 'border-accent' : 'border-line'
  }`;
}

/**
 * Stacked notes list — used below the article on narrow screens.
 * `activeId` is the last clicked superscript.
 */
export default function Sidenotes({ notes, activeId, className = '', idPrefix = 'sidenote-' }) {
  if (!notes || notes.length === 0) return null;
  return (
    <div className={className}>
      <h2 className="font-mono text-[0.7rem] font-medium tracking-[0.14em] text-muted uppercase">
        Notes
      </h2>
      <ol className="mt-4 space-y-5">
        {notes.map((note) => (
          <li
            key={note.id}
            id={`${idPrefix}${note.id}`}
            className={`scroll-mt-24 ${noteClasses(activeId === note.id)}`}
          >
            <span className="font-mono text-[0.7rem] text-accent">{note.index}.</span>
            <div className="mt-1">
              <NoteBody note={note} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Sidenotes pinned beside the paragraph that references them.
 * `positions` maps note id -> top offset (px) within the relative rail,
 * measured from the article body by BlogArticle. Notes that would overlap
 * are pushed down so they never cover each other.
 */
export function AlignedSidenotes({ notes, activeId, positions }) {
  if (!notes || notes.length === 0 || !positions) return null;
  return (
    <div className="relative h-full">
      {notes.map((note) => (
        <div
          key={note.id}
          id={`sidenote-${note.id}`}
          data-sidenote-pos={note.id}
          style={{ top: positions[note.id] ?? 0 }}
          className={`absolute inset-x-0 scroll-mt-24 transition-[top] duration-300 ease-out ${noteClasses(activeId === note.id)}`}
        >
          <span className="font-mono text-[0.7rem] text-accent">{note.index}.</span>
          <div className="mt-1">
            <NoteBody note={note} />
          </div>
        </div>
      ))}
    </div>
  );
}
