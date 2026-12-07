import * as React from 'react';
import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import { ExploreToursClient } from '@/features/tours/ExploreToursClient';

export const metadata: Metadata = {
  title: `Domestic Tour Packages from Ranchi (All 20 Circuits) | ${BRAND.name}`,
  description:
    'Filter and compare 20 All-India domestic tour packages from Ranchi — Char Dham Yatra, Rajasthan heritage tours, Kashmir paradise, Kerala backwaters, and customized India plans.',
  keywords: [
    'domestic tour packages from Ranchi',
    'Char Dham Yatra from Ranchi',
    'Rajasthan tours from Ranchi',
    'Kashmir tours from Ranchi',
    'customized Indian holiday packages',
  ],
  alternates: {
    canonical: '/tours',
  },
  openGraph: {
    title: `Explore 20 Domestic Tour Packages from Ranchi | ${BRAND.name}`,
    description:
      'Browse Indian spiritual, heritage, mountain, wildlife, beach, and custom tour circuits departing Ranchi, Jharkhand.',
    type: 'website',
    url: '/tours',
    images: [
      {
        url: TOUR_ASSETS.darjeelingHills.src,
        width: TOUR_ASSETS.darjeelingHills.width,
        height: TOUR_ASSETS.darjeelingHills.height,
        alt: 'Explore 20 domestic India tour packages with No.1 Tour & Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Explore 20 Domestic Tour Packages from Ranchi | ${BRAND.name}`,
    description:
      'Filter 20 curated Indian domestic tour packages departing Ranchi across spiritual, heritage, hill station, beach, and custom themes.',
    images: [TOUR_ASSETS.darjeelingHills.src],
  },
};

export default function ExploreToursPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Explore Domestic Tours', path: '/tours' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <React.Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 text-sm text-muted-foreground">
            Loading curated domestic tour catalog...
          </div>
        }
      >
        <ExploreToursClient />
      </React.Suspense>
    </>
  );
}
