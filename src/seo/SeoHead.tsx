import { createContext, useContext, useEffect } from 'react';
import {
  ANALYTICS_CONFIG,
  BRAND_NAME,
  DEFAULT_OG_IMAGE,
  canonicalUrl,
} from './seoConfig';

export interface SeoMetaPayload {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

export interface CollectedSeoData {
  payload?: SeoMetaPayload;
}

export const SeoCollectorContext = createContext<CollectedSeoData | null>(null);

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead(props: SeoMetaPayload) {
  const collector = useContext(SeoCollectorContext);
  if (collector) {
    collector.payload = props;
  }

  const canonical = canonicalUrl(props.path);
  const ogImage = props.ogImage || DEFAULT_OG_IMAGE;
  const ogType = props.ogType || 'website';
  const robots = props.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  useEffect(() => {
    document.title = props.title;
    upsertMeta('name', 'description', props.description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', canonical);

    upsertMeta('property', 'og:site_name', BRAND_NAME);
    upsertMeta('property', 'og:title', props.title);
    upsertMeta('property', 'og:description', props.description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:locale', 'en_IN');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', props.title);
    upsertMeta('name', 'twitter:description', props.description);
    upsertMeta('name', 'twitter:image', ogImage);

    // Replace route-specific JSON-LD scripts cleanly
    document.head
      .querySelectorAll('script[data-tvh-schema="true"]')
      .forEach((node) => node.remove());

    for (const schema of props.schemas ?? []) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-tvh-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    // Optional owner-configured verification tags
    if (ANALYTICS_CONFIG.gscVerification) {
      upsertMeta('name', 'google-site-verification', ANALYTICS_CONFIG.gscVerification);
    }
    if (ANALYTICS_CONFIG.bingVerification) {
      upsertMeta('name', 'msvalidate.01', ANALYTICS_CONFIG.bingVerification);
    }
  }, [props.title, props.description, canonical, ogImage, ogType, robots, props.schemas]);

  return null;
}

export function renderSeoHeadTags(payload: SeoMetaPayload): string {
  const escapeAttr = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const canonical = canonicalUrl(payload.path);
  const ogImage = payload.ogImage || DEFAULT_OG_IMAGE;
  const ogType = payload.ogType || 'website';
  const robots = payload.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  const tags = [
    `<title>${escapeAttr(payload.title)}</title>`,
    `<meta name="description" content="${escapeAttr(payload.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(BRAND_NAME)}" />`,
    `<meta property="og:title" content="${escapeAttr(payload.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(payload.description)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(payload.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(payload.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
  ];

  for (const schema of payload.schemas ?? []) {
    tags.push(
      `<script type="application/ld+json" data-tvh-schema="true">${JSON.stringify(schema)}</script>`
    );
  }

  return tags.join('\n    ');
}
