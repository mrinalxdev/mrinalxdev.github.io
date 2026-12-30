import { createContext, useContext, useMemo } from 'react';
import katex from 'katex';

// Building blocks for JSX blog posts (see src/pages/articles/).
// A post component renders inside <NoteProvider> (see BlogArticle shell)
// and a .prose-article wrapper, so plain <p>, <h2 id>, <pre> etc. just work.

const NoteContext = createContext({ notes: [], onSelectNote: null });

export function NoteProvider({ notes, onSelectNote, children }) {
  const value = useMemo(() => ({ notes, onSelectNote }), [notes, onSelectNote]);
  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}

/** Superscript sidenote reference: <Note id="ec2" /> — matches an entry in the post's `notes`. */
export function Note({ id }) {
  const { notes, onSelectNote } = useContext(NoteContext);
  const note = notes.find((n) => n.id === id);
  if (!note) return null;
  return (
    <sup className="ml-0.5 align-super text-[0.68em] leading-none">
      <button
        type="button"
        data-note-ref={id}
        onClick={() => onSelectNote && onSelectNote(id)}
        aria-label={`Show note ${note.index}`}
        className="font-mono text-accent underline decoration-line underline-offset-2 transition-colors hover:text-ink"
      >
        {note.index}
      </button>
    </sup>
  );
}

/**
 * <Figure src="/assets/x/architecture-light.png" alt="Caption text" />
 * Alt text renders as the caption. Light theme only: a `-light.` src is
 * shown as-is.
 */
export function Figure({ src, alt = '', caption }) {
  const text = caption || alt;
  return (
    <figure>
      <img src={src} alt={text} loading="lazy" />
      {text && <figcaption>{text}</figcaption>}
    </figure>
  );
}

/** Inline maths: <MathToken tex="\theta \leftarrow \theta - \eta" /> */
export function MathToken({ tex }) {
  const html = useMemo(
    () => katex.renderToString(tex, { throwOnError: false, displayMode: false }),
    [tex],
  );
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Display maths on its own line: <DisplayMath tex="\mathcal{L}(\theta) = ..." /> */
export function DisplayMath({ tex }) {
  const html = useMemo(
    () => katex.renderToString(tex, { throwOnError: false, displayMode: true }),
    [tex],
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
