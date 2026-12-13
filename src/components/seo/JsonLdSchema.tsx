import React from 'react';
import ogManifest from '../../data/og-manifest.json'; // slug → Banner (generate-og.mjs), gleiche Quelle wie SeoHead

/** Abbildungen im Artikeltext: ![Beschreibung](/bilder/… "Legende") als volle Adressen. */
export const bilderAusText = (text: string, siteUrl: string): string[] =>
  Array.from(text.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g), (m) => `${siteUrl}${m[1]}`);

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface ArticleData {
  headline: string;
  description: string;
  authorName: string;
  publisherName: string;
  publisherLogoUrl: string;
  datePublished: string;
  dateModified: string;
  articleType?: string;   // z.B. 'TechArticle'; Default 'Article'
  // Quellenangaben als schema.org citation: ein Satz oder ein ganzer Knoten (etwa ein NewsArticle mit @id).
  citations?: Array<string | Record<string, unknown>>;
  // Abbildungen im Artikel, volle Adressen. Das Banner der Seite kommt von selbst dazu.
  images?: string[];
}

interface JsonLdSchemaProps {
  articleData: ArticleData;
  breadcrumbItems: BreadcrumbItem[];
  canonicalUrl: string;
  siteUrl: string;
}

export const JsonLdSchema: React.FC<JsonLdSchemaProps> = ({ articleData, breadcrumbItems, canonicalUrl, siteUrl }) => {
  const slug = canonicalUrl.replace(/\/+$/, '').split('/').pop() || '';
  const banner = (ogManifest as Record<string, string>)[slug];
  const images = [...(articleData.images ?? []), ...(banner ? [`${siteUrl}/og/${banner}`] : [])];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': articleData.articleType || 'Article',
    "mainEntityOfPage": {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    "headline": articleData.headline,
    "description": articleData.description,
    "author": {
      '@type': 'Person',
      "name": articleData.authorName,
    },
    "publisher": {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      "name": articleData.publisherName,
      "logo": {
        '@type': 'ImageObject',
        "url": articleData.publisherLogoUrl,
        "width": 1080,
        "height": 1080
      },
    },
    ...(images.length > 0 ? { image: images } : {}),
    "datePublished": articleData.datePublished,
    "dateModified": articleData.dateModified,
    ...(articleData.citations && articleData.citations.length > 0
      ? { citation: articleData.citations }
      : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    "itemListElement": breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      "position": index + 1,
      "name": item.name,
      "item": item.href.startsWith('http') ? item.href : new URL(item.href, siteUrl).toString(),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}; 