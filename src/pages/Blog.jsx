import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router";
import Layout from "../components/Layout.jsx";
import { formatDateShort, publishedBlogs } from "../data/blogs.jsx";

// Clickable keywords in the left rail. `id` is matched (case-insensitively)
// against each post's `tags` in its article meta — add the tag there and
// the post lights up here. Clicking a keyword draws a thin wire to every
// matching post; click again to clear.
const KEYWORDS = [
  { id: "technical", label: "technical" },
  { id: "20 hrs of", label: "20 hrs of" },
  { id: "self reflection", label: "self reflection" },
];

const SVG_NS = "http://www.w3.org/2000/svg";

// Wire motion timing — keep in sync with .blog-wire / .blog-wire-end in
// index.css. The end dot pops shortly before its wire finishes landing.
const WIRE_DRAW_MS = 1150;
const STAGGER_MS = 110;
const DOT_DELAY_MS = 820;

function hasKeyword(blog, id) {
  return (blog.tags ?? []).some((t) => t.toLowerCase() === id);
}

function KeywordButton({ keyword, count, active, registerRef, onToggle }) {
  return (
    <button
      ref={registerRef}
      type="button"
      aria-pressed={active}
      onClick={() => onToggle(keyword.id)}
      className={`group flex items-center gap-2.5 py-1.5 pr-2 text-left text-[0.75rem] leading-snug transition-all duration-200 active:scale-[0.97] ${
        active ? "font-medium text-ink" : "text-muted hover:text-accent"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-[7px] w-[7px] shrink-0 rounded-full border transition-colors duration-300 ${
          active
            ? "border-accent bg-accent"
            : "border-muted bg-transparent group-hover:border-accent"
        }`}
      />
      {keyword.label}
      <span className="font-mono text-[0.75rem] text-muted">{count}</span>
    </button>
  );
}

export default function Blog() {
  const [active, setActive] = useState(null);
  const svgRef = useRef(null);
  const railRefs = useRef({}); // desktop keyword buttons, by keyword id
  const mobileRefs = useRef({}); // < lg keyword row (highlight only, no wires)
  const rowRefs = useRef({}); // post rows, by slug
  const drawStartRef = useRef(0); // when the current draw-in animation began
  const drawSpanRef = useRef(0); // how long it runs (incl. stagger)

  const drawWires = useCallback(
    (animate) => {
      const svg = svgRef.current;
      if (!svg) return;
      svg.replaceChildren();
      if (!active) return;
      // Wires only span the desktop rails; below lg the svg is display:none.
      if (getComputedStyle(svg).display === "none") return;

      const tagEl = railRefs.current[active];
      if (!tagEl) return;

      if (animate) {
        const matches = publishedBlogs.filter((b) =>
          hasKeyword(b, active),
        ).length;
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        drawStartRef.current = performance.now();
        drawSpanRef.current =
          reduced || matches === 0
            ? 0
            : (matches - 1) * STAGGER_MS + WIRE_DRAW_MS;
      }

      const box = svg.getBoundingClientRect();
      const tb = tagEl.getBoundingClientRect();
      const x1 = tb.right - box.left + 8; // just right of the keyword
      const y1 = tb.top - box.top + tb.height / 2;

      let i = 0;
      for (const blog of publishedBlogs) {
        if (!hasKeyword(blog, active)) continue;
        const rowEl = rowRefs.current[blog.slug];
        if (!rowEl) continue;
        const pb = rowEl.getBoundingClientRect();
        const x2 = pb.left - box.left - 14; // just left of the post row
        const y2 = pb.top - box.top + pb.height / 2;
        const mid = (x1 + x2) / 2;
        const delay = animate ? i * STAGGER_MS : 0;

        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute(
          "d",
          `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`,
        );
        path.setAttribute("pathLength", "1");
        path.setAttribute("class", "blog-wire");
        path.style.animationDelay = `${delay}ms`;
        if (!animate) {
          path.style.animation = "none";
          path.style.strokeDashoffset = "0";
        }
        svg.appendChild(path);

        const dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("cx", x2);
        dot.setAttribute("cy", y2);
        dot.setAttribute("r", "2.5");
        dot.setAttribute("class", "blog-wire-end");
        dot.style.animationDelay = `${delay + DOT_DELAY_MS}ms`;
        if (!animate) {
          dot.style.animation = "none";
          dot.style.opacity = "0.85";
        }
        svg.appendChild(dot);
        i++;
      }
    },
    [active],
  );

  useLayoutEffect(() => {
    drawWires(true);
  }, [drawWires]);

  // The left rail is sticky, so wires move with scroll; redraw (instantly)
  // on scroll/resize/font load while a keyword is active.
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let timer = 0;
    const redraw = () => {
      // Mid draw-in, an instant redraw would snap the wires to full length.
      // Let the animation land smoothly, then catch up once at the end.
      const elapsed = performance.now() - drawStartRef.current;
      if (elapsed < drawSpanRef.current) {
        clearTimeout(timer);
        timer = setTimeout(
          () => drawWires(false),
          drawSpanRef.current - elapsed + 16,
        );
        return;
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => drawWires(false));
    };
    window.addEventListener("scroll", redraw, { passive: true });
    window.addEventListener("resize", redraw);
    if (document.fonts?.ready)
      document.fonts.ready.then(redraw).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("scroll", redraw);
      window.removeEventListener("resize", redraw);
    };
  }, [active, drawWires]);

  const toggle = (id) => setActive((cur) => (cur === id ? null : id));

  const keywordPanel = (
    <div role="group" aria-label="Highlight writing by keyword">
      <p className="mb-4 font-mono text-[0.65rem] font-medium tracking-[0.14em] text-muted uppercase">
        Keywords
      </p>
      <div className="flex flex-col items-start gap-0.5">
        {KEYWORDS.map((keyword) => (
          <KeywordButton
            key={keyword.id}
            keyword={keyword}
            count={
              publishedBlogs.filter((b) => hasKeyword(b, keyword.id)).length
            }
            active={active === keyword.id}
            registerRef={(el) => {
              railRefs.current[keyword.id] = el;
            }}
            onToggle={toggle}
          />
        ))}
      </div>
    </div>
  );

  let litIndex = -1;

  return (
    <Layout
      sections={[]}
      leftRail={keywordPanel}
      overlay={
        <svg
          ref={svgRef}
          aria-hidden="true"
          className="no-print pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
        />
      }
    >
      <section id="blog" className="scroll-mt-24">
        <h1 className="mb-10 text-[clamp(1.8rem,4vw,2.3rem)] leading-[1.15] font-medium tracking-[-0.015em]">
          Blog
        </h1>

        {/* Keyword row on small screens, where the left rail is hidden. */}
        <div
          role="group"
          aria-label="Highlight writing by keyword"
          className="no-print mb-8 flex flex-wrap items-center gap-x-5 gap-y-1 lg:hidden"
        >
          {KEYWORDS.map((keyword) => (
            <KeywordButton
              key={keyword.id}
              keyword={keyword}
              count={
                publishedBlogs.filter((b) => hasKeyword(b, keyword.id)).length
              }
              active={active === keyword.id}
              registerRef={(el) => {
                mobileRefs.current[keyword.id] = el;
              }}
              onToggle={toggle}
            />
          ))}
        </div>

        <div className="border-t border-line">
          {publishedBlogs.map((blog) => {
            const lit = Boolean(active) && hasKeyword(blog, active);
            if (lit) litIndex++;
            const dimmed = Boolean(active) && !lit;
            return (
              <Link
                key={blog.slug}
                to={`/blog/${blog.slug}`}
                ref={(el) => {
                  rowRefs.current[blog.slug] = el;
                }}
                data-lit={lit || undefined}
                className="group relative isolate grid grid-cols-[5.75rem_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-6 no-underline transition-opacity duration-500 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6"
                style={dimmed ? { opacity: 0.4 } : undefined}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 -right-2 -left-3 -z-10 origin-left rounded-md bg-accent/15 transition-transform duration-1000 ${
                    lit ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{
                    transitionDelay: lit ? `${litIndex * STAGGER_MS}ms` : "0ms",
                    // Same easeInOutQuint as the wires, so fill and line land together.
                    transitionTimingFunction: "cubic-bezier(0.83, 0, 0.17, 1)",
                  }}
                />
                <span className="font-mono text-[0.78rem] whitespace-nowrap text-muted">
                  {formatDateShort(blog.date)}
                </span>
                <span
                  className={`text-[1.08rem] leading-snug transition-colors group-hover:text-accent ${
                    lit ? "font-medium text-ink" : ""
                  }`}
                >
                  {blog.title}
                </span>
              </Link>
            );
          })}
          {publishedBlogs.length === 0 && (
            <p className="py-8 text-muted italic">Nothing published yet.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}
