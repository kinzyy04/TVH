import {
  BRAND_NAME,
  BRAND_SHORT,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  WHATSAPP_URL,
  canonicalUrl,
} from './seoConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    alternateName: BRAND_SHORT,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    image: DEFAULT_OG_IMAGE,
    description:
      'The Visual House (TVH) is a creative services studio in India offering Static Visual design, Motion Studio video editing and motion graphics, and Creative Management under one roof.',
    email: CONTACT_EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: CONTACT_EMAIL,
      url: WHATSAPP_URL,
      areaServed: ['IN', 'Worldwide'],
      availableLanguage: ['English', 'Hindi'],
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${BRAND_NAME} (${BRAND_SHORT})`,
    description:
      'One-stop destination for creative services: video editing, Instagram Reel editing, graphic design, motion graphics, and social media management.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: canonicalUrl(params.path),
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    url: canonicalUrl(params.path),
    mainEntityOfPage: canonicalUrl(params.path),
    image: DEFAULT_OG_IMAGE,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    keywords: params.keywords.join(', '),
    author: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}
