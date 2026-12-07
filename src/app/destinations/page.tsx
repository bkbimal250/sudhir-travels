import * as React from 'react';
import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import { DestinationsDirectory } from '@/features/destinations/DestinationsDirectory';
import { IndiaMapSection } from '@/features/map/IndiaMapSection';

export const metadata: Metadata = {
  title: `Indian Destinations, Regions & Landmarks Atlas | ${BRAND.name}`,
  description:
    'Discover spiritual temples, royal heritage forts, beaches, hill stations, and wildlife parks across North, South, East, West, Central, and Northeast India from Ranchi.',
  keywords: [
    'Indian destination guides from Ranchi',
    'spiritual tourism India',
    'heritage tourism India',
    'Jharkhand tour operators',
    'All-India domestic travel atlas',
  ],
  alternates: {
    canonical: '/destinations',
  },
  openGraph: {
    title: `Indian Destinations & Landmarks Atlas | ${BRAND.name}`,
    description:
      'Browse Indian states, heritage monuments, sacred temples, hill stations, and custom domestic tour regions curated from Ranchi, Jharkhand.',
    type: 'website',
    url: '/destinations',
    images: [
      {
        url: TOUR_ASSETS.hampiHeritage.src,
        width: TOUR_ASSETS.hampiHeritage.width,
        height: TOUR_ASSETS.hampiHeritage.height,
        alt: 'Indian destinations and landmarks directory by No.1 Tour & Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Indian Destinations & Landmarks Atlas | ${BRAND.name}`,
    description:
      'Explore all 28 Indian states and 8 union territories with temple, heritage, food, and seasonal travel guides.',
    images: [TOUR_ASSETS.hampiHeritage.src],
  },
};

export default function DestinationsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Destinations Atlas', path: '/destinations' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <React.Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 text-sm text-muted-foreground">
            Loading Indian destinations directory...
          </div>
        }
      >
        <DestinationsDirectory />
      </React.Suspense>
      <IndiaMapSection />
    </>
  );
}
