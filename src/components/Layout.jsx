import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import useScrollSpy from '../hooks/useScrollSpy.js';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/mrinalxdev' },
  { label: 'X', href: 'https://x.com/Hi_Mrinal' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hi-mrinal/' },
  { label: 'Instagram', href: 'https://www.instagram.com/mrinal.kon/' },
];

/**
 * Reading layout:
 *   header — plain top bar (name left, Blog/socials right) that scrolls
 *            away with the page; nothing sticky in the chrome.
 *   left   — sticky section titles only, accent bar = current section.
 *            Pass `leftRail` to replace them (e.g. /blog keywords).
 *   mid    — the text column.
 *   overlay — optional absolutely-positioned layer over the whole grid
 *            (e.g. the /blog keyword wires, which span left rail + main).
 *   right  — optional rail. With `alignRightRail` it is a tall relative
 *            column so sidenotes can be positioned beside the paragraph
 *            that references them (see BlogArticle); otherwise sticky.
 */
export default function Layout({
  sections = [],
  leftRail = null,
  overlay = null,
  rightRail = null,
  alignRightRail = false,
  showProgress = false,
  children,
}) {
  const activeId = useScrollSpy(sections.map((s) => s.id));
  const { pathname } = useLocation();
  const onBlog =
    pathname === '/blog' || pathname.startsWith('/blog/') || pathname.startsWith('/articles/');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!showProgress) return;
    let ticking = false;
    function update() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0);
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [showProgress]);

  const hasRight = Boolean(rightRail);
  const gridCols = hasRight
    ? 'lg:grid-cols-[13rem_minmax(0,41rem)] xl:grid-cols-[13rem_minmax(0,41rem)_16.5rem] 2xl:grid-cols-[14rem_minmax(0,44rem)_18rem]'
    : 'lg:grid-cols-[13rem_minmax(0,41rem)] 2xl:grid-cols-[14rem_minmax(0,44rem)]';

  return (
    <div className="min-h-screen bg-paper font-serif text-ink">
      {showProgress && (
        <div aria-hidden="true" className="no-print pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px]">
          <span
            className="block h-full origin-left bg-accent opacity-50"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      )}

      {/* Header: name + Blog, in normal flow (scrolls away). */}
      <header className="site-header">
        <div className="mx-auto flex w-full max-w-220 items-baseline justify-between gap-6 px-5 py-6 sm:px-8 2xl:max-w-[96rem]">
          <Link to="/" className="text-[1.15rem] font-medium tracking-[-0.01em] no-underline">
            Mrinal Pramanick
          </Link>
          <nav aria-label="Elsewhere" className="flex items-baseline gap-5">
            {/* <span className="hidden items-baseline gap-5 md:flex">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.75rem] text-muted no-underline transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </span> */}
            <Link
              to="/blog"
              aria-current={onBlog ? 'true' : undefined}
              className={`font-mono text-[0.8rem] tracking-wide no-underline transition-colors ${
                onBlog ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              Blogs
            </Link>
          </nav>
        </div>

        {/* Section titles on small screens (left rail is desktop-only). */}
        {sections.length > 0 && (
          <nav
            aria-label="Sections"
            className="flex gap-5 overflow-x-auto border-t border-line/70 px-5 py-3 font-mono text-[0.75rem] whitespace-nowrap text-muted sm:px-8 lg:hidden"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={activeId === s.id ? 'true' : undefined}
                className={`no-underline ${activeId === s.id ? 'text-accent' : ''}`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <div
        className={`site-grid relative mx-auto grid w-full max-w-[88rem] grid-cols-1 justify-center gap-x-12 px-5 sm:px-8 xl:gap-x-16 2xl:max-w-[96rem] ${gridCols}`}
      >
        {/* Left rail: section titles only. */}
        <aside className="site-left sticky top-0 hidden h-screen lg:block lg:pt-24">
          {leftRail ?? (sections.length > 0 && (
            <nav aria-label="Sections">
              <ul className="space-y-0.5">
                {sections.map((s) => {
                  const active = activeId === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={active ? 'true' : undefined}
                        className={`block border-l-[3px] py-1.5 pl-4 text-[0.98rem] leading-snug no-underline transition-all duration-300 ${
                          s.level === 3 ? 'pl-7 text-[0.92rem]' : ''
                        } ${
                          active
                            ? 'border-accent font-medium text-ink'
                            : 'border-transparent text-muted hover:border-line hover:text-ink'
                        }`}
                      >
                        {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </aside>

        {/* Main column. Top padding here must match the aligned right rail. */}
        <main className="site-main mx-auto w-full max-w-[40rem] min-w-0 py-12 lg:mx-0 lg:max-w-none lg:py-24">{children}</main>

        {/* Right rail */}
        {hasRight &&
          (alignRightRail ? (
            <aside className="site-right relative hidden xl:block xl:pt-24">{rightRail}</aside>
          ) : (
            <aside className="site-right sticky top-0 hidden h-screen overflow-y-auto py-24 xl:block">
              {rightRail}
            </aside>
          ))}

        {/* Absolute layer over left rail + main (the /blog wires live here). */}
        {overlay}
      </div>
    </div>
  );
}
