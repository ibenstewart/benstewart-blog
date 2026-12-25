import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const SAME_AS = [
  'https://www.linkedin.com/in/ben-stewart-90944595/',
  'https://github.com/ibenstewart',
  'https://x.com/benstewart__',
];

/** One JSON-LD block. `<` is escaped so no string in it can close the script. */
function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

type ArticleJsonLdProps = {
  title: string;
  description: string;
  date: string;
  lastModified?: string;
  url: string;
  image?: string;
  /** The entry's chapter name, e.g. "Working with AI". */
  section?: string;
  /** Every theme the entry is tagged with, by name. */
  keywords?: string[];
};

export function ArticleJsonLd({ title, description, date, lastModified, url, image, section, keywords }: ArticleJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description,
    datePublished: date,
    dateModified: lastModified ?? date,
    url: url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Ben Stewart',
      url: `${SITE_URL}/bio`,
      sameAs: SAME_AS,
    },
    publisher: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Ben Stewart',
      url: SITE_URL,
    },
    isPartOf: { '@type': 'WebSite', '@id': WEBSITE_ID },
    inLanguage: 'en-GB',
    ...(image && { image: image }),
    ...(section && { articleSection: section }),
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
  };

  return <JsonLdScript data={jsonLd} />;
}

type FAQItem = { question: string; answer: string };
type FAQJsonLdProps = { faqs: FAQItem[] };

export function FAQJsonLd({ faqs }: FAQJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return <JsonLdScript data={jsonLd} />;
}

export function PersonJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Ben Stewart',
    url: SITE_URL,
    description: 'Engineering leader in Glasgow. Writes field reports on leading engineering teams through AI.',
    knowsAbout: ['Engineering leadership', 'AI adoption in engineering teams', 'Software delivery'],
    jobTitle: 'VP of Engineering',
    worksFor: {
      '@type': 'Organization',
      name: 'Skyscanner',
    },
    sameAs: SAME_AS,
  };

  return <JsonLdScript data={jsonLd} />;
}

export function WebsiteJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Ben Stewart',
    url: SITE_URL,
    inLanguage: 'en-GB',
    description: SITE_DESCRIPTION,
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Ben Stewart',
    },
  };

  return <JsonLdScript data={jsonLd} />;
}

/**
 * The bio page as a ProfilePage about the site's Person. The Person itself is
 * in the root layout on every page; this points at it by @id.
 */
export function ProfilePageJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/bio`,
    name: 'About Ben Stewart',
    mainEntity: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };

  return <JsonLdScript data={jsonLd} />;
}
