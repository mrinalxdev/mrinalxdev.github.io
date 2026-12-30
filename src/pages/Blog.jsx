import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { formatDateShort, publishedBlogs } from '../data/blogs.jsx';

export default function Blog() {
  return (
    <Layout sections={[]}>
      <section id="blog" className="scroll-mt-24">
        <h1 className="mb-14 text-[clamp(1.8rem,4vw,2.3rem)] leading-[1.15] font-medium tracking-[-0.015em]">
          Blog
        </h1>

        <div className="border-t border-line">
          {publishedBlogs.map((blog) => (
            <Link
              key={blog.slug}
              to={`/blog/${blog.slug}`}
              className="group grid grid-cols-[5.75rem_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-6 no-underline sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6"
            >
              <span className="font-mono text-[0.78rem] whitespace-nowrap text-muted">
                {formatDateShort(blog.date)}
              </span>
              <span className="text-[1.08rem] leading-snug transition-colors group-hover:text-accent">
                {blog.title}
              </span>
            </Link>
          ))}
          {publishedBlogs.length === 0 && (
            <p className="py-8 text-muted italic">Nothing published yet.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}
