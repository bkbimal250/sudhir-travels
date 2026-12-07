import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import {
  ProvisionalPolicyLayout,
  type PolicySectionItem,
} from '@/components/shared/ProvisionalPolicyLayout';

export const metadata: Metadata = {
  title: `Provisional Cancellation Information | ${BRAND.name} (Ranchi, Jharkhand)`,
  description:
    'Provisional cancellation, rescheduling, and hotel/rail/ferry supplier guidelines for domestic tours arranged by No.1 Tour & Travels (MSR Management, Ranchi).',
  alternates: {
    canonical: '/cancellation-policy',
  },
  openGraph: {
    title: `Provisional Cancellation Information | ${BRAND.name}`,
    description:
      'Provisional cancellation and rescheduling guidelines for domestic tours arranged by No.1 Tour & Travels.',
    type: 'website',
    url: '/cancellation-policy',
  },
  twitter: {
    card: 'summary',
    title: `Provisional Cancellation Information | ${BRAND.name}`,
    description:
      'Provisional cancellation and rescheduling guidelines for domestic Indian tours.',
  },
};

const SECTIONS: PolicySectionItem[] = [
  {
    heading: 'Provisional Cancellation & Date-Change Framework',
    body: [
      'Because every itinerary is arranged around custom family travel dates, specific cancellation or rescheduling percentages vary by hotel, airline, railway, ferry, or forest-permit rules active on your booking date. Exact cancellation slabs are provided in writing on your formal quotation prior to any advance confirmation.',
    ],
  },
  {
    heading: 'Non-Refundable Third-Party Permits & Transit Bookings',
    body: [
      'Government national park safari permits, temple/shrine darshan registrations, domestic airfares, IRCTC railway tickets, and Andaman/Lakshadweep ferry tickets carry independent third-party supplier cancellation rules that cannot be waived by the tour desk.',
    ],
  },
  {
    heading: 'Weather, Landslide & Safety Disruptions',
    body: [
      'In Himalayan belts (Uttarakhand Char Dham, Himachal, Ladakh, Sikkim), coastal islands, or tiger reserves, abrupt roadblocks or weather advisories may require route adjustments. Unspent recoverable services are coordinated transparently in line with supplier policies.',
    ],
  },
  {
    heading: 'How to Request Written Cancellation Terms',
    body: [
      'Do not rely on generic estimates—contact No.1 Tour & Travels (MSR Management, Ranchi, Jharkhand) directly on +91 91555 06500 by phone or WhatsApp to receive the finalized booking and cancellation policy approved for your exact itinerary.',
    ],
  },
];

export default function CancellationPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Provisional Cancellation Information', path: '/cancellation-policy' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProvisionalPolicyLayout
        title="Cancellation Information (Provisional)"
        hindiTitle="अस्थायी निरस्तीकरण एवं संशोधन जानकारी — प्रबंधन अनुमोदन के अधीन"
        eyebrow="Provisional Policy · Subject to MSR Management Approval"
        summary="General guidelines on rescheduling, supplier tickets, permits, and weather adjustments pending final written policy terms issued by MSR Management."
        sections={SECTIONS}
      />
    </>
  );
}
