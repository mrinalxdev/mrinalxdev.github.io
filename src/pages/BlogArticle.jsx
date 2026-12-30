import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import Sidenotes, { AlignedSidenotes } from '../components/Sidenotes.jsx';
import { NoteProvider } from '../components/article-ui.jsx';
import { formatDate, getBlog } from '../data/blogs.jsx';

export default function BlogArticle() {
  const { slug } = useParams();
  const blog = getBlog(slug);
  const notes = blog?.notes || [];
  const [activeNote, setActiveNote] = useState(null);
  const [positions, setPositions] = useState(null);
  const measureRef = useRef(null);

  // Pin each sidenote beside the paragraph that references it: measure the
  // superscript refs inside the article, then stack the notes in the rail
  // at those offsets (pushing a note down if it would overlap the previous
  // one). Re-measures on resize, font load and late image loads.
  useEffect(() => {
    const container = measureRef.current;
    if (!blog || notes.length === 0 || !container) return;
    let raf = 0;
    let cancelled = false;

    function compute() {
      if (cancelled || !measureRef.current) return;
      const cTop = measureRef.current.getBoundingClientRect().top;
      const raw = notes
        .map((note) => {
          const refEl = measureRef.current.querySelector(`[data-note-ref="${note.id}"]`);
          const noteEl = document.querySelector(`[data-sidenote-pos="${note.id}"]`);
          return {
            id: note.id,
            top: refEl ? refEl.getBoundingClientRect().top - cTop : 0,
            height: noteEl ? noteEl.offsetHeight : 0,
          };
        })
        .sort((a, b) => a.top - b.top);
      const next = {};
      let cursor = -Infinity;
      for (const r of raw) {
        const top = Math.max(r.top, cursor === -Infinity ? r.top : cursor + 14);
        next[r.id] = top;
        cursor = top + r.height;
      }
      setPositions((prev) =>
        prev && notes.every((n) => Math.abs((prev[n.id] ?? -9999) - next[n.id]) < 1)
          ? prev
          : next,
      );
    }

    function schedule() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => requestAnimationFrame(compute));
    }

    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    window.addEventListener('resize', schedule);
    if (document.fonts?.ready) document.fonts.ready.then(schedule).catch(() => {});
    const late = [setTimeout(schedule, 500), setTimeout(schedule, 1500)];

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      late.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blog?.slug]);

  if (!blog) return <Navigate to="/404" replace />;

  const { Body, sections } = blog;

  function selectNote(id) {
    setActiveNote(id);
    // Below xl the notes sit after the text; scroll to whichever copy is
    // visible (the aligned rail note is already beside the reference).
    if (!window.matchMedia('(min-width: 1280px)').matches) {
      requestAnimationFrame(() => {
        const el = document.getElementById(`sidenote-m-${id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  return (
    <Layout
      sections={sections}
      showProgress
      alignRightRail={notes.length > 0}
      rightRail={
        notes.length > 0 ? (
          <AlignedSidenotes notes={notes} activeId={activeNote} positions={positions} />
        ) : null
      }
    >
      <article ref={measureRef}>
        <header className="mb-16">
          <p className="mb-5 font-mono text-[0.75rem] text-muted">
            {formatDate(blog.date)} · {blog.readingMinutes} min read
            {blog.tags?.length > 0 && <> · {blog.tags.map((t) => `#${t}`).join(' ')}</>}
          </p>
          <h1 className="text-[clamp(1.85rem,4vw,2.45rem)] leading-[1.18] font-medium tracking-[-0.015em]">
            {blog.title}
          </h1>
          {blog.description && (
            <p className="mt-5 max-w-[34rem] text-[1.08rem] leading-relaxed text-muted italic">
              {blog.description}
            </p>
          )}
        </header>

        <NoteProvider notes={notes} onSelectNote={selectNote}>
          <div className="prose-article">
            <Body />
          </div>
        </NoteProvider>

        {/* Notes below the text on screens without a right rail. */}
        {notes.length > 0 && (
          <div className="article-notes-mobile mt-16 border-t border-line pt-10 xl:hidden">
            <Sidenotes notes={notes} activeId={activeNote} idPrefix="sidenote-m-" />
          </div>
        )}
      </article>

      <footer className="no-print mt-24 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-7 text-[0.92rem] text-muted">
        <Link to="/blog" className="no-underline transition-colors hover:text-accent">
          ← All writing
        </Link>
        <span>{blog.tags?.map((t) => `#${t}`).join(' ')}</span>
      </footer>

      {/* Very last element of the article. */}
      <div className="no-print mt-10 flex justify-end">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md border border-line px-5 py-2.5 font-mono text-[0.8rem] text-muted transition-all duration-200 hover:border-accent hover:text-accent active:scale-95"
        >
          Print
        </button>
      </div>
    </Layout>
  );
}
