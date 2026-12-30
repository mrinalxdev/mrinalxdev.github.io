import AwsArticle, {
  meta as awsMeta,
  notes as awsNotes,
  sections as awsSections,
} from '../pages/articles/Aws.jsx';
import ServerlessArticle, {
  meta as serverlessMeta,
  notes as serverlessNotes,
  sections as serverlessSections,
} from '../pages/articles/Serverless.jsx';
import MlMathsTemplate, {
  meta as templateMeta,
  notes as templateNotes,
  sections as templateSections,
} from '../pages/articles/MlMathsTemplate.jsx';

// Every blog page is a JSX component in src/pages/articles/ exporting
// `meta`, `sections`, `notes` and a default component. Register it here
// and it appears on /blog (date + title) and at /blog/<slug>.
export const BLOGS = [
  {
    ...awsMeta,
    sections: awsSections,
    notes: awsNotes,
    Body: AwsArticle,
    readingMinutes: 10,
  },
  {
    ...serverlessMeta,
    sections: serverlessSections,
    notes: serverlessNotes,
    Body: ServerlessArticle,
    readingMinutes: 30,
  },
  {
    ...templateMeta,
    sections: templateSections,
    notes: templateNotes,
    Body: MlMathsTemplate,
    readingMinutes: 2,
  },
].sort((a, b) => b.date.localeCompare(a.date));

export const publishedBlogs = BLOGS.filter((b) => !b.draft);

export function getBlog(slug) {
  const clean = slug && slug.replace(/\.html$/, '');
  return BLOGS.find((b) => b.slug === clean) || null;
}

export function formatDateShort(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
