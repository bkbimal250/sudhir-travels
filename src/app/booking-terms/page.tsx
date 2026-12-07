import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import {
  ProvisionalPolicyLayout,
  type PolicySectionItem,
} from '@/components/shared/ProvisionalPolicyLayout';

export const metadata: Metadata = {
  title: `Provisional Booking Terms | ${BRAND.name} (Ranchi, Jharkhand)`,
  description:
    'Provisional enquiry and booking guidelines for domestic Indian tours arranged by No.1 Tour & Travels (MSR Management, Ranchi), pending final management approval.',
  alternates: {
    canonical: '/booking-terms',
  },
  openGraph: {
    title: `Provisional Booking Terms | ${BRAND.name}`,
    description:
      'Provisional enquiry and booking guidelines for domestic Indian tours arranged by No.1 Tour & Travels.',
    type: 'website',
    url: '/booking-terms',
  },
  twitter: {
    card: 'summary',
    title: `Provisional Booking Terms | ${BRAND.name}`,
    description:
      'Provisional enquiry and booking guidelines for domestic Indian tours (Ranchi, Jharkhand).',
  },
};

const SECTIONS: PolicySectionItem[] = [
  {
    heading: 'Enquiry-First Website Scope',
    body: [
      'This website operates strictly as a domestic Indian travel discovery and enquiry platform for No.1 Tour & Travels (Management: MSR, Ranchi, Jharkhand). Submitting or generating a message through forms here prepares an enquiry for WhatsApp or telephone discussion and does not confirm a reservation or collect online payment.',
    ],
  },
  {
    heading: 'All-India Domestic Tourism Only',
    body: [
      'No.1 Tour & Travels arranges tours exclusively within India (across Indian States and Union Territories). International flights, overseas visas, and foreign tour packages are not offered.',
    ],
  },
  {
    heading: 'Illustrative Itineraries, Stays & Pricing On Request',
    body: [
      'Day-wise schedules, hotel categories, meal statuses, and transport descriptions displayed on this site are illustrative samples. Actual quotes are issued On Request based on travel dates, room sharing, headcount, and seasonal hotel or rail/air availability, and only written confirmation from MSR Management finalizes an itinerary.',
    ],
  },
  {
    heading: 'Traveller Identification & Regional Permits',
    body: [
      'All guests must carry valid original government photo IDs (such as Aadhaar Card, Voter ID, Passport, or Driving Licence) during hotel check-ins, train/flight transit, national park entries, and Protected/Inner Line Permit corridors (including Ladakh, Sikkim, and Arunachal Pradesh).',
    ],
  },
  {
    heading: 'Force Majeure, Weather & Local Advisories',
    body: [
      'Mountain highways (such as Garhwal Char Dham routes, Shimla–Manali passes, Leh Ladakh, and North Sikkim), ferry sailings (Andaman or Lakshadweep), and forest safari gates remain subject to government orders, weather alerts, and safety advisories beyond operator control.',
    ],
  },
];

export default function BookingTermsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Provisional Booking Terms', path: '/booking-terms' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProvisionalPolicyLayout
        title="Booking Terms (Provisional)"
        hindiTitle="अस्थायी बुकिंग नियम एवं शर्तें — प्रबंधन अनुमोदन के अधीन"
        eyebrow="Provisional Terms · Subject to MSR Management Approval"
        summary="Draft guidelines outlining how illustrative domestic tour enquiries, written confirmations, and On-Request quotes work at No.1 Tour & Travels."
        sections={SECTIONS}
      />
    </>
  );
}
