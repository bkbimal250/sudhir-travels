import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import { GalleryPageClient } from '@/features/gallery/GalleryPageClient';

export const metadata: Metadata = {
  title: `Domestic India Photo Gallery | ${BRAND.name}`,
  description:
    'Inspect curated travel photographs across Indian pilgrimage ghats, heritage forts, Himalayas, waterfalls, forests, and coasts by No.1 Tour & Travels, Ranchi.',
  keywords: [
    'Incredible India travel gallery',
    'Indian heritage and pilgrimage photos',
    'Jharkhand waterfalls gallery',
    'No.1 Tour & Travels photo gallery',
  ],
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: `Photo Gallery | ${BRAND.name}`,
    description:
      'Explore visual glimpses of Incredible India across North, South, East, West, Central, and Northeast circuits.',
    type: 'website',
    url: '/gallery',
    images: [
      {
        url: TOUR_ASSETS.jaipurAmer.src,
        width: TOUR_ASSETS.jaipurAmer.width,
        height: TOUR_ASSETS.jaipurAmer.height,
        alt: 'Incredible India travel photo gallery by No.1 Tour & Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Photo Gallery | ${BRAND.name}`,
    description:
      'Explore Indian pilgrimage, heritage, hill, wildlife, and coastal photographs.',
    images: [TOUR_ASSETS.jaipurAmer.src],
  },
};

export default function GalleryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Photo Gallery', path: '/gallery' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <GalleryPageClient />
    </>
  );
}
