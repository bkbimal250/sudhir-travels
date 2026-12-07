import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { BRAND } from '@/data/brand';
import {
  buildBreadcrumbSchema,
  buildDestinationSchema,
  truncateMetaDescription,
} from '@/lib/seo';
import {
  getAllDestinationGuides,
  getDestinationGuideBySlug,
  getRelatedDestinationGuides,
} from '@/services/destination-service';
import { getTourBySlug } from '@/services/tour-service';
import { JsonLd } from '@/components/shared/JsonLd';
import { DestinationDetailsView } from '@/features/destinations/DestinationDetailsView';

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllDestinationGuides().map((dest) => ({
    slug: dest.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationGuideBySlug(slug);

  if (!destination) {
    const legacyTour = getTourBySlug(slug);
    if (legacyTour) {
      return {
        title: legacyTour.seo.title,
        alternates: { canonical: `/tours/${legacyTour.slug}` },
      };
    }
    return {
      title: `Destination Guide Not Found | ${BRAND.name}`,
    };
  }

  const description = truncateMetaDescription(
    `${destination.introduction} Explore domestic tours from Ranchi with ${BRAND.name}.`,
    158
  );
  const title = `${destination.name} Travel Guide & Tours from Ranchi | ${BRAND.name}`;

  return {
    title,
    description,
    keywords: [
      `${destination.name} tour from Ranchi`,
      `domestic tour packages from Ranchi to ${destination.name}`,
      `${destination.name} travel guide`,
      `${destination.name} temples and heritage`,
      'Jharkhand tour operators',
      BRAND.name,
    ],
    alternates: {
      canonical: `/destinations/${destination.slug}`,
    },
    openGraph: {
      title: `${destination.name} Travel Guide | ${BRAND.name}`,
      description: destination.headline,
      type: 'article',
      url: `/destinations/${destination.slug}`,
      images: [
        {
          url: destination.heroImage.src,
          width: destination.heroImage.width,
          height: destination.heroImage.height,
          alt: destination.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${destination.name} Travel Guide | ${BRAND.name}`,
      description,
      images: [destination.heroImage.src],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: DestinationDetailPageProps) {
  const { slug } = await params;
  const destination = getDestinationGuideBySlug(slug);

  if (!destination) {
    // Graceful redirect if someone visits a tour slug under /destinations/[tourSlug]
    const matchingTour = getTourBySlug(slug);
    if (matchingTour) {
      redirect(`/tours/${matchingTour.slug}`);
    }
    notFound();
  }

  const relatedDestinations = getRelatedDestinationGuides(destination.slug, 4);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Destinations Atlas', path: '/destinations' },
    { name: destination.name, path: `/destinations/${destination.slug}` },
  ]);
  const destinationSchema = buildDestinationSchema(destination);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={destinationSchema} />
      <DestinationDetailsView
        destination={destination}
        relatedDestinations={relatedDestinations}
      />
    </>
  );
}
