import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BRAND } from '@/data/brand';
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildTouristTripSchema,
} from '@/lib/seo';
import { getAllTours, getTourBySlug } from '@/services/tour-service';
import { JsonLd } from '@/components/shared/JsonLd';
import { TourDetailsView } from '@/features/tours/TourDetailsView';

interface TourPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTours().map((tour) => ({
    slug: tour.slug,
  }));
}

export async function generateMetadata({
  params,
}: TourPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: `Tour Package Not Found | ${BRAND.name}`,
    };
  }

  return {
    title: tour.seo.title,
    description: tour.seo.description,
    keywords: [
      tour.title,
      `${tour.title} from Ranchi`,
      `${tour.state} domestic tour`,
      ...tour.tags,
      'No.1 Tour & Travels Ranchi',
    ],
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    openGraph: {
      title: tour.seo.title,
      description: tour.seo.description,
      type: 'article',
      url: `/tours/${tour.slug}`,
      images: [
        {
          url: tour.featuredImage.image.src,
          width: tour.featuredImage.image.width,
          height: tour.featuredImage.image.height,
          alt: tour.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: tour.seo.title,
      description: tour.seo.description,
      images: [tour.featuredImage.image.src],
    },
  };
}

export default async function TourDetailsPage({ params }: TourPageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Explore Tours', path: '/tours' },
    { name: tour.macroZone, path: `/tours?zone=${encodeURIComponent(tour.macroZone)}` },
    { name: tour.title, path: `/tours/${tour.slug}` },
  ]);

  const touristTripSchema = buildTouristTripSchema(tour);
  const faqSchema =
    tour.faqs.length > 0 ? buildFaqPageSchema(tour.faqs) : null;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={touristTripSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <TourDetailsView tour={tour} />
    </>
  );
}
