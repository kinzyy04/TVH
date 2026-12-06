import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import {
  SeoCollectorContext,
  renderSeoHeadTags,
  type CollectedSeoData,
} from './seo/SeoHead';
import { PILLARS, SERVICES } from './data/servicesData';
import { BLOG_POSTS } from './data/blogData';

export interface PrerenderResult {
  html: string;
  headTags: string;
}

export function renderRoute(url: string): PrerenderResult {
  const collector: CollectedSeoData = {};
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <StaticRouter location={url}>
        <App isServer />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  );

  const headTags = collector.payload ? renderSeoHeadTags(collector.payload) : '';
  return { html, headTags };
}

export const PRERENDER_ROUTES: { route: string; indexable: boolean }[] = [
  { route: '/', indexable: true },
  { route: '/services/', indexable: true },
  ...PILLARS.map((p) => ({ route: p.path, indexable: true })),
  ...SERVICES.map((s) => ({ route: s.path, indexable: true })),
  { route: '/portfolio/', indexable: true },
  { route: '/about/', indexable: true },
  { route: '/contact/', indexable: true },
  { route: '/blog/', indexable: true },
  ...BLOG_POSTS.map((b) => ({ route: b.path, indexable: true })),
  { route: '/404.html', indexable: false },
];
