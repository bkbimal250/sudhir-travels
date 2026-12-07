import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { FAQ_ITEMS } from '@/data/homepage';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import { FaqsPageClient, type FaqCategoryBlock } from '@/features/faqs/FaqsPageClient';

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${BRAND.name} (Ranchi, Jharkhand)`,
  description:
    'Answers to common questions about domestic Indian tours departing Ranchi, On-Request pricing, illustrative hotel stays, senior-friendly pilgrimages, and custom itineraries.',
  keywords: [
    'Ranchi tour package FAQs',
    'domestic India tour pricing On Request',
    'senior citizen pilgrimage tour Ranchi',
    'customized Indian holiday questions',
  ],
  alternates: {
    canonical: '/faqs',
  },
  openGraph: {
    title: `Travel FAQs | ${BRAND.name}`,
    description:
      'Everything you need to know before planning domestic travel across India from Ranchi, Jharkhand.',
    type: 'website',
    url: '/faqs',
    images: [
      {
        url: TOUR_ASSETS.varanasiGhats.src,
        width: TOUR_ASSETS.varanasiGhats.width,
        height: TOUR_ASSETS.varanasiGhats.height,
        alt: 'No.1 Tour & Travels travel guidance and FAQs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Travel FAQs | ${BRAND.name}`,
    description:
      'Guidance on domestic tour packages from Ranchi, permits, meals, and custom planning.',
    images: [TOUR_ASSETS.varanasiGhats.src],
  },
};

const EXTENDED_FAQ_GROUPS: FaqCategoryBlock[] = [
  {
    category: 'Ranchi Departures & All-India Scope',
    hindiCategory: 'रांची प्रस्थान एवं घरेलू यात्रा',
    items: FAQ_ITEMS,
  },
  {
    category: 'Pricing, Stays & Custom Planning',
    hindiCategory: 'मूल्य, ठहरने की सुविधा एवं कस्टम टूर',
    items: [
      {
        id: 'ext-faq-1',
        question: 'Why are tour prices shown as On Request rather than a single flat figure?',
        answer:
          'Domestic travel costs shift markedly with seasonal hotel tariffs, train/flight ticket availability, vehicle choice (Sedan vs. Innova Crysta vs. Tempo Traveller), and traveller room count. Quoting On Request guarantees accurate, honest pricing tailored to your family.',
      },
      {
        id: 'ext-faq-2',
        question: 'Are hotel names and daily timings on tour pages final?',
        answer:
          'No. Sample hotel categories, meal plans, and daily sightseeing timings shown on the website are illustrative examples. Final confirmed properties, room categories, and driver schedules are issued in writing by MSR Management upon availability.',
      },
      {
        id: 'ext-faq-3',
        question: 'Can we book a tour for an Indian state not listed in the 20 preset packages?',
        answer:
          'Yes. While our fixed catalog highlights 20 curated routes, we support all 28 Indian States and 8 Union Territories—including Bihar, Punjab, Karnataka, Andhra Pradesh, Arunachal Pradesh, and Lakshadweep—through Apni Pasand Ka India Tour.',
      },
    ],
  },
  {
    category: 'Senior Citizens, Meals & Documentation',
    hindiCategory: 'वरिष्ठ नागरिक, भोजन एवं पहचान पत्र',
    items: [
      {
        id: 'ext-faq-4',
        question: 'What documents are required for domestic Indian holidays and hill permits?',
        answer:
          'Every adult traveller should carry original government photo identification (Aadhaar Card, Voter ID, Passport, or Driving Licence) for hotel check-ins, flight/rail travel, and protected permit checks such as Sikkim Tsomgo Lake, Ladakh passes, or Arunachal ILP.',
      },
      {
        id: 'ext-faq-5',
        question: 'Can special vegetarian, satvik, or senior citizen pacing be arranged?',
        answer:
          'Yes. Share meal restrictions, ground-floor room preferences, or wheelchair requirements in your enquiry form or directly on WhatsApp (+91 91555 06500) so our Ranchi desk can plan accordingly.',
      },
    ],
  },
];

export default function FaqsPage() {
  const allFaqs = EXTENDED_FAQ_GROUPS.flatMap((group) => group.items);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'FAQs', path: '/faqs' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={buildFaqPageSchema(allFaqs)} />
      <FaqsPageClient groups={EXTENDED_FAQ_GROUPS} />
    </>
  );
}
