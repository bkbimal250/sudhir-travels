import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { FAQ_ITEMS } from '@/data/homepage';
import { TOUR_ASSETS } from '@/data/tours';
import { buildFaqPageSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import { HomePageClient } from '@/features/home/HomePageClient';

export const metadata: Metadata = {
  title: `${BRAND.name} | Domestic Tour Packages from Ranchi, Jharkhand`,
  description:
    'Discover All-India domestic tour packages from Ranchi with No.1 Tour & Travels (MSR Desk). Char Dham Yatra, Kashi Ayodhya, Kashmir, Rajasthan heritage, and custom family holidays.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${BRAND.name} | Domestic Tour Packages from Ranchi`,
    description:
      'Trusted Jharkhand tour operator planning All-India domestic pilgrimages, heritage trails, Himalayan retreats, and custom Indian holidays.',
    type: 'website',
    images: [
      {
        url: TOUR_ASSETS.heroIndia.src,
        width: TOUR_ASSETS.heroIndia.width,
        height: TOUR_ASSETS.heroIndia.height,
        alt: 'Curated Indian domestic holidays departing from Ranchi',
      },
    ],
  },
};

export default function HomePage() {
  const faqSchema = buildFaqPageSchema(FAQ_ITEMS);

  return (
    <>
      <JsonLd data={faqSchema} />
      <HomePageClient />
    </>
  );
}
