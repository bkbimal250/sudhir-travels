import type { Metadata } from 'next';
import { BRAND } from '@/data/brand';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/shared/JsonLd';
import {
  ProvisionalPolicyLayout,
  type PolicySectionItem,
} from '@/components/shared/ProvisionalPolicyLayout';

export const metadata: Metadata = {
  title: `Provisional Privacy Policy | ${BRAND.name} (Ranchi, Jharkhand)`,
  description:
    'Provisional privacy overview explaining how browser enquiries, session data, and WhatsApp/telephone conversations are handled by No.1 Tour & Travels.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: `Provisional Privacy Policy | ${BRAND.name}`,
    description:
      'Provisional privacy overview for browser enquiries and WhatsApp/telephone conversations.',
    type: 'website',
    url: '/privacy-policy',
  },
  twitter: {
    card: 'summary',
    title: `Provisional Privacy Policy | ${BRAND.name}`,
    description:
      'Provisional privacy overview for No.1 Tour & Travels (Ranchi, Jharkhand).',
  },
};

const SECTIONS: PolicySectionItem[] = [
  {
    heading: 'Zero Server Database or Background Form Collection',
    body: [
      'This website runs entirely as a frontend travel showcase without a server database, user account system, or automated payment processor. Details typed into our General Enquiry Form or 4-Step Custom Tour Planner stay strictly inside your browser session until you choose to open WhatsApp or call +91 91555 06500 directly.',
    ],
  },
  {
    heading: 'No Advertising Trackers or Persistent Accounts',
    body: [
      'No third-party advertising networks, behavioral tracking profiles, or persistent user login cookies are loaded on this website. Details entered into enquiry or custom-tour forms are transmitted only when you explicitly click submit or open WhatsApp.',
    ],
  },
  {
    heading: 'Third-Party Communication Channels',
    body: [
      'When you tap a WhatsApp enquiry link, you choose to transmit your composed trip message through WhatsApp directly to our Ranchi number (+91 91555 06500). Please avoid sharing sensitive banking PINs, card numbers, or confidential medical documents inside general web forms.',
    ],
  },
  {
    heading: 'Provisional Status Until Final Management Approval',
    body: [
      'This privacy overview is provisional pending formal review and approval by MSR Management of No.1 Tour & Travels, Ranchi, Jharkhand. Questions may be directed to +91 91555 06500.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Provisional Privacy Policy', path: '/privacy-policy' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProvisionalPolicyLayout
        title="Privacy Policy (Provisional)"
        hindiTitle="अस्थायी गोपनीयता नीति — प्रबंधन अनुमोदन के अधीन"
        eyebrow="Provisional Privacy Overview · Subject to MSR Management Approval"
        summary="Transparent explanation of how frontend enquiry forms, browser privacy, and direct WhatsApp/phone conversations work on this website."
        sections={SECTIONS}
      />
    </>
  );
}
