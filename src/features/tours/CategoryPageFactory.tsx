import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryConfigBySlug, getToursForCategoryConfig } from '@/data/categories';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/seo';
import { getAllTours } from '@/services/tour-service';
import { JsonLd } from '@/components/shared/JsonLd';
import { CategoryToursView } from '@/features/tours/CategoryToursView';

export function createCategoryMetadata(slug: string): Metadata {
  const config = getCategoryConfigBySlug(slug);
  if (!config) {
    return {};
  }

  return {
    title: config.seo.title,
    description: config.seo.description,
    keywords: config.seo.keywords,
    alternates: {
      canonical: `/${config.slug}`,
    },
    openGraph: {
      title: config.seo.title,
      description: config.seo.description,
      type: 'website',
      url: `/${config.slug}`,
      images: [
        {
          url: config.heroImage.src,
          width: config.heroImage.width,
          height: config.heroImage.height,
          alt: config.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.seo.title,
      description: config.seo.description,
      images: [config.heroImage.src],
    },
  };
}

export function CategoryPageTemplate({ slug }: { slug: string }) {
  const config = getCategoryConfigBySlug(slug);
  if (!config) {
    notFound();
  }

  const tours = getToursForCategoryConfig(config, getAllTours());
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Explore India', path: '/explore-india' },
    { name: config.title, path: `/${config.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {config.faqs.length > 0 && <JsonLd data={buildFaqPageSchema(config.faqs)} />}
      <CategoryToursView config={config} tours={tours} />
    </>
  );
}
