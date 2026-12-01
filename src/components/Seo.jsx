import { Helmet } from 'react-helmet-async';

// Sets the browser-tab title during in-app navigation.
// Description, canonical and social-share tags are written into each route's
// HTML at build time by scripts/prerender-meta.mjs. Crawlers and link previews
// read those. They are not repeated here because, with React 19,
// react-helmet-async adds tags beside the static ones instead of replacing
// them, which would leave duplicate canonical and share tags in the page.
export default function Seo({ title }) {
  return (
    <Helmet>
      <title>{title}</title>
    </Helmet>
  );
}
