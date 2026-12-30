# mrinalxdev.github.io

Personal site: Vite + React + Tailwind CSS (v4). Light theme only
(`#EFEEE5` background, gray-700 text; Lora + Fira Code).

## Develop / build

```bash
npm install
npm run dev     # local dev server
npm run build   # outputs dist/ (+ dist/404.html so GitHub Pages serves SPA routes)
npm run preview # preview the production build
```

## Writing a blog post (JSX page)

Every blog page is a React component in `src/pages/articles/`. Copy
`MlMathsTemplate.jsx` as a starting point — it exports `meta`, `sections`
and `notes`, renders the body, and is marked `draft: true` (routable at
`/blog/ml-maths-template`, hidden from the `/blog` list).

To publish a post:

1. Create `src/pages/articles/MyPost.jsx` exporting `meta`
   (`title`, `slug`, `date`, `description`, `tags`), `sections` (left-rail
   headings — each `<h2 id="...">` needs the matching id), `notes`
   (right-rail sidenotes), and a default component for the body.
2. Register it in `src/data/blogs.jsx`. It then appears on `/blog`
   (date + title only) and at `/blog/<slug>`.

Body components from `src/components/article-ui.jsx`:

```jsx
<p>Plain paragraphs, <strong>bold</strong> and <code>code</code> just work.</p>
<h2 id="my-heading">My heading</h2>
<Figure src="/assets/serverless/cold-start-light.png" alt="Caption becomes the figure caption" />
<Note id="ec2" />                                    {/* superscript sidenote */}
<MathToken tex="\theta \leftarrow \theta - \eta" /> {/* inline LaTeX (KaTeX) */}
<DisplayMath tex="\mathcal{L}(\theta) = \frac{1}{n}\sum_{i=1}^{n}(f_\theta(x_i)-y_i)^2" />
```

Images go in `public/assets/...`.

## Layout

`src/components/Layout.jsx` is the three-region reading layout: sticky
left nav with an accent bar marking the current section, a calm centred
text column, and an optional sticky right rail for sidenotes.
